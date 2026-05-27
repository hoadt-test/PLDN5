# Bug Report — FR-06 / FR-V.II (Chi trả Chi phí Tư vấn)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-03
**Tester:** QA Automation
**Account dùng:** `cb_nv_tw_01` (TW) + `cb_pd_tw_01` (TW PD) + `cb_nv_dp_01` (STP-AG) + `cb_pd_dp_01` (STP-AG PD) + `tvv_01`
**SRS source:** `input/srs/srs-v3/srs-fr-06-chi-tra.md`
**Cross-verify:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` query 2026-05-03 — confirm 8/9 bug + loại 1 false positive (BR-AUTH-08 hành vi 404 đúng spec)
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed)

---

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR06-001 | **Critical** | FR-V.II-05 / BR-CALC-02 | `so_tien_duoc_duyet` vượt trần năm — không enforce `tran_ho_tro_nam` và tính trên `so_tien_de_nghi` thay vì `phi_tu_van × %` |
| BUG-FR06-002 | **High** | FR-V.II-05 / BR-CALC-01 | Mức hỗ trợ % render 80/60/40 thay vì 100/30/10 — không khớp NĐ18/2026 lẫn NĐ55/2019 |
| BUG-FR06-003 | **High** | FR-V.II-05 / SCR-V.II-02 row #14, #17 | Section "Đánh giá mức hỗ trợ" KHÔNG auto-calc 4 trường (muc_ho_tro / so_tien_duoc_duyet hiển thị "—") |
| BUG-FR06-004 | **Medium** | FR-V.II-01 / BR-DATA-04 | Mã hồ sơ format `HSCT000050` thay vì pattern bắt buộc `CT-{YYYYMMDD}-{SEQ}` |
| BUG-FR06-005 | **Medium** | SCR-V.II-02 row #17 | Text công thức ghi chú section Đánh giá thiếu thành phần `so_tien_de_nghi` (chỉ ghi 2/3 thành phần MIN) |
| BUG-FR06-006 | **Medium** | SCR-V.II-01 row #9 + thừa cột | Bảng danh sách thiếu cột Checkbox + thừa cột "Mức HT %" không có trong SRS |
| BUG-FR06-007 | **Low** | SCR-V.II-02 row #3 | Header card chi tiết thiếu badge SLA (C07) |
| BUG-FR06-008 | **Low** | SCR-V.II-02 row #5, #6 | Accordion I (DN) render 6/9 fields, Accordion II (TVV) render 4/9 fields — thiếu nhiều thông tin từ DVC |
| BUG-FR06-009 | **Low** | SCR-V.II-02 row #35-37 | Section 8 Common Approval Fields + Timeline + File đính kèm chưa render |

**Withdrawn / False positive:**
- ~~BUG-FR06-AUTH08~~ (cb_pd_dp_01 truy cập HS TW → "Không tìm thấy") — NotebookLM xác nhận đây là hành vi đúng theo BR-AUTH-08 data scoping pattern (DB query thêm điều kiện `don_vi_id` → 0 record → frontend xử lý như not found). Cùng pattern với module Hỏi đáp.
- ~~BUG-FR06-SPINNER~~ (spinbutton "Số tiền thực trả" valuemax=0) — quirk metadata; vẫn nhập được số (verify thực tế 1.000.000 → value update OK). Cần test submit để verify max validation, nhưng UI accept input.

---

## BUG-FR06-001 — Số tiền duyệt vượt trần năm + tính sai base (Critical)

**Module:** FR-V.II-05 (UC72) — Đánh giá hồ sơ + FR-V.II-12 phê duyệt
**Business Rule:** BR-CALC-02 (`srs-fr-06-chi-tra.md` line 1196) — `Số tiền được duyệt = MIN(so_tien_de_nghi, phi_tu_van × muc_ho_tro_%, tran_ho_tro_nam − da_chi_trong_nam)`
**Màn hình:** SCR-V.II-01 (cột "Số tiền được duyệt") + SCR-V.II-02 section 6 (summary phê duyệt)
**URL repro:** `http://103.172.236.130:3000/chi-tra/e3000000-0000-4000-8000-000000000098`

### Steps to Reproduce

1. Login `cb_nv_tw_01` (Secret@123, OTP=666666)
2. Mở `/chi-tra/danh-sach`, scope filter Quy mô = "Siêu nhỏ"
3. Mở chi tiết HSCT000098 (Hộ kinh doanh An Khang 48 — Siêu nhỏ — DA_DUYET)
4. Đọc giá trị "Số tiền được duyệt" trong header info

### Actual Behavior

| Field | Value |
|---|---|
| Quy mô DN | Siêu nhỏ |
| Phí tư vấn | 5.900.000 ₫ |
| Số tiền đề nghị | 9.840.000 ₫ |
| **Số tiền được duyệt (app)** | **7.872.000 ₫** |

App pattern: `7.872.000 = 9.840.000 × 80%` → tính trên `so_tien_de_nghi` × app's % (80%).

### Expected Behavior (per SRS + NotebookLM)

> SRS line 1196 BR-CALC-02:
> `Số tiền được duyệt = MIN(so_tien_de_nghi, phi_tu_van × muc_ho_tro_%, tran_ho_tro_nam − da_chi_trong_nam)`
>
> SRS line 1190 BR-CALC-01: DN siêu nhỏ = 100%, **trần 3 triệu/năm**.
> NotebookLM: "Công thức này BẮT BUỘC phải có đủ 3 thành phần trong hàm MIN. Bạn không được phép bỏ qua thành phần `so_tien_de_nghi`."

Tính đúng (giả định da_chi_trong_nam = 0, mức Siêu nhỏ = 100% theo NĐ18/2026):
```
MIN(so_tien_de_nghi=9.840.000, phi_tu_van × 100% = 5.900.000, trần 3.000.000 − 0)
= MIN(9.840.000, 5.900.000, 3.000.000)
= 3.000.000 ₫
```

App đang trả **7.872.000 ₫ → vượt trần năm 2.62× cho DN siêu nhỏ**. Đây là rủi ro pháp lý nghiêm trọng (chi vượt trần NĐ18/2026 → có thể bị cơ quan kiểm toán bắt thu hồi).

Tương tự HSCT000099 (Nhỏ): app 5.952.000 vs trần 5.000.000 → vượt 952K.
Tương tự HSCT000093 (Nhỏ): app 5.664.000 vs trần 5.000.000 → vượt 664K.

### Evidence

![BUG-001 Detail DA_DUYET Siêu nhỏ vượt trần](S4-detail-da-duyet-HSCT000098.png)
![BUG-001 List view %  + amount sai chuẩn](S1-list-tab-tat-ca.png)

---

## BUG-FR06-002 — Mức hỗ trợ % không khớp NĐ18/2026 (High)

**Module:** FR-V.II-05 + BR-CALC-01
**Màn hình:** SCR-V.II-01 cột "Mức HT %"
**Repro:** mọi HS trong `/chi-tra/danh-sach`

### Actual Behavior

| App quy mô | App "Mức HT %" |
|---|---|
| Siêu nhỏ | **80.00%** |
| Nhỏ | **60.00%** |
| Vừa | **40.00%** |

### Expected Behavior (per SRS + NotebookLM)

> SRS line 33-39 + 1190 (BR-CALC-01):
> | Quy mô DN | Mức hỗ trợ | Trần/năm |
> |---|---|---|
> | Siêu nhỏ | **100%** | 3.000.000 ₫ |
> | Nhỏ | tối đa **30%** | 5.000.000 ₫ |
> | Vừa | tối đa **10%** | 10.000.000 ₫ |

Mức 80/60/40 không match bất kỳ quy định nào: NĐ55/2019, NĐ18/2026, TT64/2021/TT-BTC.

NotebookLM lưu ý: mức NĐ18/2026 đang trạng thái "🟡 Đề xuất — Chờ CĐT xác nhận" + cấu hình lấy từ CAU_HINH_SLA + DANH_MUC, **ĐP có thể có biến thể trần riêng**. Tuy nhiên 80/60/40 vẫn không khớp pattern hiện tại (Siêu nhỏ phải 100% theo NĐ55).

→ Cần **CĐT/PO xác nhận** mức % chuẩn rồi sửa cấu hình.

### Evidence

![BUG-002 List percent column 80/60/40](S1-list-tab-tat-ca.png)

---

## BUG-FR06-003 — Section Đánh giá không auto-calc (High)

**Module:** FR-V.II-05 (UC72)
**Màn hình:** SCR-V.II-02 section 4 (Đánh giá mức hỗ trợ)
**URL repro:** `http://103.172.236.130:3000/chi-tra/e3000000-0000-4000-8000-000000000003` (HSCT000003 Siêu nhỏ DANG_DANH_GIA)

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở /chi-tra/danh-sach, tab "Đang đánh giá"
3. Click HSCT000003 (Hộ kinh doanh Đại Việt 3 — Siêu nhỏ — Đang đánh giá)
4. Scroll đến section "Đánh giá mức hỗ trợ"

### Actual Behavior

| Field | Render | Expected |
|---|---|---|
| Mức hỗ trợ (%) | **—** | Auto-calc 100% (Siêu nhỏ) |
| Trần hỗ trợ năm | 3.000.000 ₫ ✅ | 3.000.000 ₫ |
| Đã chi trong năm | 0 ₫ ✅ | 0 ₫ |
| **Số tiền được duyệt** | **—** | Auto-calc MIN(2.24M, 1.15M×100%, 3M−0) = **1.150.000 ₫** |

→ User CB NV không có info để ra quyết định "Xác nhận đánh giá" — workflow bị block effective.

### Expected Behavior (per SRS + NotebookLM)

> SCR-V.II-02 row #14: `muc_ho_tro` — **Auto-calc readonly** — Siêu nhỏ → 100%, Nhỏ → tối đa 30%, Vừa → tối đa 10% (NĐ18/2026)
>
> SCR-V.II-02 row #17: `so_tien_duoc_duyet` — **Auto-calc readonly** — Công thức MIN(...). **"Hiển thị rõ 3 thành phần + kết quả MIN"**
>
> NotebookLM: "Đặc tả màn hình SCR-V.II-02 (Thành phần số 17) ghi rất rõ yêu cầu UI là phải: 'Hiển thị rõ 3 thành phần + kết quả MIN' để Cán bộ dễ dàng đối chiếu."

App phải auto-tính ngay khi render section, hiển thị 4 trường readonly + công thức rõ ràng.

### Evidence

![BUG-003 Section Đánh giá Mức HT và Số tiền duyệt rỗng](S3-detail-dang-danh-gia-HSCT000003.png)

---

## BUG-FR06-004 — Mã hồ sơ format sai (Medium)

**Module:** FR-V.II-01 / BR-DATA-04
**Màn hình:** Mọi nơi hiển thị mã HS

### Actual Behavior

App generate mã HS theo pattern `HSCT000xxx` (HSCT + 6 số sequential):
- HSCT000001, HSCT000050, HSCT000098, HSCT000100

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-V.II-01 Processing bước 5: "Tự động sinh mã hồ sơ: **CT-{YYYYMMDD}-{SEQ}**"
> SRS line 1218 BR-DATA-04: "Format: **CT-{YYYYMMDD}-{SEQ}**"
>
> NotebookLM: "Quy tắc BR-DATA-04 quy định mọi entity nghiệp vụ phải tuân thủ format chung PREFIX-YYYYMMDD-SEQ. Việc app dùng format HSCT000050 là VI PHẠM SRS do sai tiền tố (Prefix) và thiếu thành phần ngày tháng (YYYYMMDD)."

Mã đúng phải dạng: `CT-20260207-100`, `CT-20260125-50`, ...

### Evidence

![BUG-004 List view all codes start with HSCT not CT-date-seq](S1-list-tab-tat-ca.png)

---

## BUG-FR06-005 — Text công thức ghi chú thiếu thành phần (Medium)

**Module:** SCR-V.II-02 section 4 row #17 (helper text)
**Màn hình:** Detail HS DANG_DANH_GIA

### Actual Behavior

App hiển thị (HSCT000003 section Đánh giá):
```
Số tiền được duyệt = MIN(phí tư vấn × mức hỗ trợ, trần hỗ trợ năm − đã chi trong năm)
```

→ Chỉ 2 thành phần MIN.

### Expected Behavior (per SRS)

> SRS row #17 + line 1196 BR-CALC-02:
> ```
> Số tiền được duyệt = MIN(so_tien_de_nghi, phi_tu_van × muc_ho_tro%, tran_ho_tro_nam − da_chi_trong_nam)
> ```
> "Hiển thị rõ **3 thành phần** + kết quả MIN"

App thiếu thành phần `so_tien_de_nghi` (số tiền DN đề nghị) trong text → user dễ hiểu nhầm công thức.

### Evidence

![BUG-005 Helper text formula missing component](S3-detail-dang-danh-gia-HSCT000003.png)

---

## BUG-FR06-006 — Bảng danh sách lệch SRS column spec (Medium)

**Module:** SCR-V.II-01 row #9-#17

### Actual Behavior

App render 10 cột:
1. Mã HS
2. Tên DN
3. Quy mô DN
4. Số tiền đề nghị
5. Số tiền được duyệt
6. **Mức HT %** ← thừa
7. Trạng thái
8. SLA
9. Ngày nộp
10. Hành động

### Expected Behavior (per SRS)

> SRS row #9-#17:
> 1. **Checkbox** (40px) — chọn dòng ← thiếu
> 2. Mã HS
> 3. Tên DN
> 4. Quy mô DN
> 5. Số tiền đề nghị
> 6. Số tiền được duyệt
> 7. Trạng thái
> 8. SLA
> 9. Ngày nộp
> 10. Hành động

→ Thiếu **Checkbox** (chặn batch action) + Thừa **"Mức HT %"** (không có trong spec).

### Evidence

![BUG-006 List columns mismatch](S1-list-tab-tat-ca.png)

---

## BUG-FR06-007 — Header card thiếu badge SLA (Low)

**Module:** SCR-V.II-02 row #3

### Actual Behavior

Header card chi tiết HSCT000050 render: Mã HS, Tên DN, Quy mô DN (text), Trạng thái (text). **KHÔNG có badge SLA**.

### Expected Behavior (per SRS)

> SRS row #3: "Header info — Card — Mã HS (CT-{YYYYMMDD}-{SEQ}), Tên DN, Quy mô DN (badge), Trạng thái (C06 badge lớn), **SLA (C07)**"

Bảng danh sách có cột SLA ("Quá hạn 48 ngày LV") nhưng detail page không hiển thị → mất context cho CB NV.

### Evidence

![BUG-007 Detail header missing SLA badge](S2-detail-dang-kiem-tra-HSCT000050.png)

---

## BUG-FR06-008 — Accordion I + II render thiếu fields (Low)

**Module:** SCR-V.II-02 row #5, #6
**Màn hình:** Detail mọi HS

### Actual Behavior

| Section | App render | SRS yêu cầu |
|---|---|---|
| Accordion I (DN) | 6 fields: ten_dn, ma_so_thue, quy_mo, so_tien_de_nghi, phi_tu_van, so_tien_duoc_duyet | 9 fields: ten_doanh_nghiep, **dia_chi**, **sdt_fax_email**, ma_so_doanh_nghiep, **giay_cndkkd**, **nganh_nghe**, **nguoi_dai_dien**, **loai_hinh_dn**, quy_mo_dn |
| Accordion II (TVV) | 4 fields: ho_ten_tvv, ma_tvv, ma_vu_viec, tieu_de_vu_viec | 9 fields: **vu_viec_vuong_mac**, **thoi_diem_phat_sinh**, ten_tu_van_vien, **to_chuc_hanh_nghe**, **dia_chi_tvv**, **sdt_tvv**, **so_ngay_hd_tvpl**, phi_tu_van, so_tien_de_nghi |

→ App thiếu đa số metadata Mẫu 01 NĐ55 — CB NV thẩm định không có đủ context để verify HS.

Cũng note: SRS dùng Accordion (C23 collapsible) nhưng app render flat (không expand/collapse). Departure UI nhỏ.

### Evidence

![BUG-008 Accordion I + II missing fields](S2-detail-dang-kiem-tra-HSCT000050.png)

---

## BUG-FR06-009 — Section 8 Common + Timeline chưa render (Low)

**Module:** SCR-V.II-02 row #35-#37
**Màn hình:** Detail mọi HS

### Actual Behavior

Cuối page chỉ render: **"Lịch sử xử lý — Chưa có lịch sử xử lý"** (placeholder). KHÔNG có:
- Common Approval Fields (ngay_tiep_nhan, nguoi_tiep_nhan, thoi_gian_duyet, nguoi_duyet, thoi_gian_tu_choi, nguoi_tu_choi, ly_do_tu_choi)
- Timeline C18 (lịch sử xử lý từ AUDIT_LOG)
- File đính kèm C15 readonly

→ Áp dụng cho cả HS đã DA_DUYET / DA_THANH_TOAN (đáng lẽ có metadata phê duyệt, file QĐ duyệt).

### Expected Behavior (per SRS)

> SRS row #35: "Common Approval Fields + Lịch sử — Accordion — ngay_tiep_nhan, nguoi_tiep_nhan, thoi_gian_duyet, nguoi_duyet, thoi_gian_tu_choi, nguoi_tu_choi, ly_do_tu_choi (§3.2.0.8) — Luôn"
> SRS row #36: "Timeline — C18 — Lịch sử xử lý từ AUDIT_LOG: tiếp nhận → kiểm tra → bổ sung (nếu có) → đánh giá → thẩm định → phê duyệt → thanh toán — Luôn"
> SRS row #37: "File đính kèm — C15 readonly — File từ DVC (nếu có) — Xem / Tải"

Cả 3 section "Luôn" hiển thị → ưu tiên render càng sớm càng tốt.

### Evidence

![BUG-009 Detail bottom missing common+timeline+files](S4-detail-da-duyet-HSCT000098.png)

---

## Observations (không phải bug — chờ PO clarify)

### OBS-FR06-A01 — Header banner không update theo đơn vị user
- DP user (`cb_nv_dp_01` từ STP-AG) đăng nhập vẫn thấy banner header `"Bộ Tư pháp — Cục Bổ trợ tư pháp"` (đơn vị TW), không phải "Sở Tư pháp An Giang". Có thể là bug layout cross-cutting (không phải FR-V.II), hoặc design intentional. Recommend PO clarify.

### OBS-FR06-A02 — Dropdown Trạng thái: "Từ chối TT" vs "Hủy"
- App dropdown render 10 trạng thái có "Từ chối TT" (TU_CHOI_THANH_TOAN) nhưng KHÔNG có "Hủy" (HUY).
- SRS SM-CHITRA bảng trạng thái (line 1129-1142) liệt kê 10 trạng thái có HUY nhưng KHÔNG có TU_CHOI_THANH_TOAN.
- SRS FR-V.II-13 input #2 ket_qua_cuoi accept `TU_CHOI_THANH_TOAN`.
- → SRS internal inconsistency. App theo FR-V.II-13. Recommend BA update SM-CHITRA bổ sung TU_CHOI_THANH_TOAN.

### OBS-FR06-A03 — Spinbutton "Số tiền thực trả" valuemax="0"
- Aria attribute valuemax=0 nhưng UI vẫn nhập được số (verify: nhập 1.000.000 → value update OK). Likely Ant InputNumber metadata default trước khi load so_tien_duoc_duyet bound. Cần test submit để confirm validation max ≤ so_tien_duoc_duyet enforce.

---

**Account dùng để repro:**
- `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (CB NV TW — tiếp nhận/kiểm tra/đánh giá/thẩm định/trình PD/cập nhật TT)
- `cb_pd_tw_01` / `Secret@123` / OTP=`666666` (CB PD TW — phê duyệt/từ chối)
- `cb_nv_dp_01` / `cb_pd_dp_01` (STP-AG, scope DP)
- `tvv_01` (verify chặn /chi-tra/*)

**App URL:** `http://103.172.236.130:3000`
