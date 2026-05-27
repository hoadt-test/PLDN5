# Bug Report Tổng Hợp — W3.2 Vụ việc TGPL Phase B

> **Ngày:** 2026-05-10 · **Tester:** cb_nv_tw_01 (Playwright MCP)
> **Module:** FR-V.I (Vụ việc TGPL) — SCR-V.I-01 Danh sách + SCR-V.I-02 Form + SCR-V.I-03 Chi tiết
> **Verify nguồn:** SRS local `Ver3.1/input/srs-v3/srs-fr-05-vu-viec-v3.1.md` (NotebookLM MCP "Failed to reconnect")
> **Total BUG VALID:** **7** (4 Critical + 2 Major + 1 Medium)

## Bug Index

| Bug ID | Severity | Module | Title | Block ship? |
|--------|----------|--------|-------|:-----------:|
| BUG-VV-DS-003 | **Critical** | SCR-V.I-01 | Tab "Đang xử lý" filter sai composite states | ✅ |
| BUG-VV-DS-004 | **Critical** | SCR-V.I-01 | Tab "Hoàn thành" filter sai composite states | ✅ |
| BUG-VV-NH-002 | **Critical** | SCR-V.I-02 | Form Nhập thủ công thiếu `uu_tien` + `ly_do_uu_tien` | ✅ |
| BUG-VV-KT-001 | **Critical** | UC56 modal | Modal Kiểm tra HS thiếu checklist tương tác per-item | ✅ |
| BUG-VV-DS-001 | Major | SCR-V.I-01 | Toolbar thiếu nút [+ Thêm mới] | ⚠️ |
| BUG-VV-NH-001 | Major | SCR-V.I-02 | Action-bar 2 nút [Hủy][Lưu] thay 3 nút | ⚠️ |
| BUG-VV-DS-002 | Medium | SCR-V.I-01 | Tab DS không hiển thị số đếm realtime |  |

**Khuyến nghị:** 4 Critical phải fix trước khi go-live UAT. 2 Major nên fix cùng đợt. Medium có thể defer round 2.

---

## BUG-VV-DS-003 — Tab "Đang xử lý" filter sai composite states (Critical)

### Mô tả
Tab "Đang xử lý" trên `/vu-viec/danh-sach?tab=DANG_XU_LY` hiển thị **0 record** ("Không có dữ liệu") trong khi DS "Tất cả" có **14 VV** thuộc composite group spec define cho tab này. UI thực tế chỉ filter `trang_thai='DANG_XU_LY'` (single value bằng đúng key `data-node-key`) → bỏ sót **4 states**.

### Bước tái hiện
1. Login `cb_nv_tw_01` / `Secret@123` (OTP `666666`).
2. Vào `/vu-viec/danh-sach`.
3. Tab "Tất cả": ghi nhận state distribution của 17 VV (6 DA_TIEP_NHAN + 7 DA_PHAN_CONG + 1 YEU_CAU_BO_SUNG + 1 HOAN_THANH + 1 DA_DANH_GIA + 1 TU_CHOI).
4. Click tab "Đang xử lý" (URL `?tab=DANG_XU_LY`).

### Kết quả mong đợi
Hiển thị **14 VV** = 6 DA_TIEP_NHAN + 7 DA_PHAN_CONG + 1 YEU_CAU_BO_SUNG (+ 0 DANG_KIEM_TRA + 0 DANG_XU_LY trong env).

### Kết quả thực tế
0 record, button [Xuất Excel] disabled.

### So sánh SRS
- SRS line 1664: `Đang xử lý (DA_TIEP_NHAN → DANG_XU_LY)` ← chuỗi 5 states
- TC-VV-DS-102 expected: `trang_thai IN ('DA_TIEP_NHAN','DANG_KIEM_TRA','YEU_CAU_BO_SUNG','DA_PHAN_CONG','DANG_XU_LY')`

### Impact
CB nghiệp vụ không thấy 99% VV active trong vòng đời xử lý → mất visibility nghiệp vụ.

### Bằng chứng
`.playwright-mcp/page-2026-05-10T09-04-34-852Z.yml`

---

## BUG-VV-DS-004 — Tab "Hoàn thành" filter sai composite states (Critical)

### Mô tả
Tab "Hoàn thành" hiển thị **1 record** (chỉ HOAN_THANH) trong khi spec yêu cầu map **3 composite states**. Bỏ sót DA_DUYET + DA_DANH_GIA.

### Bước tái hiện
1. Login `cb_nv_tw_01`.
2. Tab "Tất cả": ghi nhận VV-509-009 state "Đã đánh giá" + VV-509-008 state "Hoàn thành".
3. Click tab "Hoàn thành" (URL `?tab=HOAN_THANH`).

### Kết quả mong đợi
2 records: VV-509-008 (HOAN_THANH) + VV-509-009 (DA_DANH_GIA).

### Kết quả thực tế
1 record VV-509-008. VV-509-009 (DA_DANH_GIA) bị filter ra.

### So sánh SRS
- SRS line 1664: `Hoàn thành (DA_DUYET + HOAN_THANH + DA_DANH_GIA)`
- TC-VV-DS-107: `trang_thai IN ('DA_DUYET','HOAN_THANH','DA_DANH_GIA')`

### Impact
Miss VV evaluated → ảnh hưởng báo cáo + tracking SLA + audit closeout.

### Bằng chứng
Evaluate result 2026-05-10: `{rowCount: 1, states: ["Hoàn thành"]}`

---

## BUG-VV-NH-002 — Form Nhập thủ công thiếu `uu_tien` + `ly_do_uu_tien` (Critical)

### Mô tả
Form `/vu-viec/tao-moi` (UC54 nhập thủ công) **hoàn toàn không có** 2 field mandatory: `uu_tien` (dropdown 1-5, default theo BR-CALC-04) và `ly_do_uu_tien` (textarea conditional khi override). UC54 step 6 "Auto-calc uu_tien" không có UI feedback, CB NV không thể override priority.

### Bước tái hiện
1. Login `cb_nv_tw_01`.
2. Vào `/vu-viec/danh-sach` → Click [+ Nhập thủ công] → `/vu-viec/tao-moi`.
3. Quan sát Accordion-2 "Nội dung Yêu cầu".

### Kết quả mong đợi (SRS line 318-319 + 1722-1728)
Accordion-2 chứa 8 field: tieu_de + linh_vuc_id + loai_hinh_ht_id + noi_dung_yeu_cau + vu_viec_vuong_mac + ghi_chu + **uu_tien** + **ly_do_uu_tien**.

### Kết quả thực tế
Chỉ **6 field**: Tiêu đề / Nội dung / Lĩnh vực / Loại hình / Vướng mắc / Ghi chú. Không có `uu_tien` hay `ly_do_uu_tien` ở bất kỳ Accordion nào.

### So sánh SRS
- SRS line 318: `uu_tien | int | N | Default theo BR-CALC-04. CB NV có thể override 1-5`
- SRS line 319: `ly_do_uu_tien | text | N | Required khi uu_tien override khác BR-CALC-04. Max 500 ký tự`
- SRS line 332: `Auto-calc uu_tien theo BR-CALC-04. Nếu CB NV override → require ly_do_uu_tien`

### Impact
BR-CALC-04 priority logic là cốt lõi nghiệp vụ TGPL (DN nữ làm chủ + KT ≥30% + lao động nữ + ngành ưu tiên). Thiếu UI = CB NV không manage priority = mọi VV đều dùng default → ảnh hưởng SLA + phân công logic + entire BR-CALC-04 policy.

### Bằng chứng
`evaluate_script` 2026-05-10 09:54: labels = ["Tiêu đề vụ việc", "Nội dung yêu cầu", "Lĩnh vực pháp luật", "Loại hình hỗ trợ", "Vướng mắc", "Ghi chú", "Kênh tiếp nhận", "Người tiếp nhận"]. `hasUuTien: false`.

---

## BUG-VV-KT-001 — Modal Kiểm tra HS thiếu checklist tương tác per-item (Critical)

### Mô tả
Modal "Kiểm tra hồ sơ" (UC56) chỉ hiển thị 6 hạng mục Mẫu 01 NĐ55 dạng `<ul>` text **tĩnh** + 1 nút [Xác nhận] mặc định toàn bộ "ĐẠT". Không cho mark từng item Đạt/Không đạt + ghi_chu, không có dropdown ket_luan (3 enum), không có counter "Lần bổ sung".

### Bước tái hiện
1. Login `cb_nv_tw_01`. Vào VV-BTP-TW-20260510-002 (state DA_TIEP_NHAN).
2. Click [Kiểm tra hồ sơ] action-bar.
3. Quan sát modal.

### Kết quả mong đợi (SRS line 516-522 + 1765)
Modal có 4 nhóm input:
1. Checklist 6 hạng mục với mỗi item: 2 radio (Đạt/Không đạt) + ô `ghi_chu`
2. Dropdown `ket_luan` 3 option: DAT / KHONG_DAT / YEU_CAU_BO_SUNG
3. Field `ly_do` textarea (bắt buộc khi YCBS hoặc KHONG_DAT)
4. Counter "Lần bổ sung: {n}/3" (highlight đỏ khi n≥2 — BR-EC-15)

### Kết quả thực tế
Modal chỉ chứa:
```
"Xác nhận hồ sơ đã kiểm tra ĐẠT các điều kiện:"
- Văn bản đề nghị hỗ trợ (Mẫu 01 NĐ55)
- Bản chụp Giấy CNĐKKD
- Tờ khai xác định quy mô DN (NĐ39/2018)
- Hợp đồng dịch vụ TVPL
- Văn bản TVPL (bản đầy đủ)
- Văn bản TVPL (bản loại bỏ bí mật KD)
[Hủy] [Xác nhận]
```
Click [Xác nhận] → ket_luan='DAT' default → CB NV không bao giờ mark được Không đạt hoặc YCBS từ modal này. (Sau Xác nhận VV chuyển DANG_KIEM_TRA, action-bar có 3 nút riêng [Phân công]/[YCBS]/[Không đạt] — nhưng vẫn vi phạm spec yêu cầu per-item checklist trong cùng modal.)

### So sánh SRS
- SRS line 516-522: `Inputs: vu_viec_id + checklist[6_items] + ket_luan(DAT/KHONG_DAT/YEU_CAU_BO_SUNG) + ly_do + bo_sung_count. Mỗi item: dat (boolean) + ghi_chu (text)`
- SRS line 1765: `Checklist 6 hạng mục Mẫu 01 NĐ55 với radio/checkbox + dropdown ket_luan + counter "Lần bổ sung: {n}/3"`
- BR-EC-15 line 2487: `bo_sung_count tăng mỗi lần YEU_CAU_BO_SUNG. Lần thứ 4 KHONG_DAT → tự động TỪ CHỐI`

### Impact
- Không track per-item kết quả → mất audit trail cụ thể hạng mục nào hỏng
- Counter "Lần bổ sung" không hiển thị → CB NV không biết VV ở lần bổ sung mấy/3
- BR-EC-15 auto-reject lần 4 KHONG_DAT không có trigger UI → CB NV không nhận cảnh báo

### Bằng chứng
Modal snapshot `.playwright-mcp/page-2026-05-10T10-12-55-346Z.yml`. 0 radio/textbox trong dialog (`evaluate` 2026-05-10 10:12:55).

---

## BUG-VV-DS-001 — Toolbar SCR-V.I-01 thiếu nút [+ Thêm mới] (Major)

### Mô tả
Toolbar `/vu-viec/danh-sach` chỉ hiển thị **3 nút**: `[+ Nhập thủ công]` `[Xuất Excel]` `[Làm mới]`. Spec yêu cầu **4 nút** bao gồm `[+ Thêm mới]` (UC52 entry point — tạo VV qua kênh chính).

### Bước tái hiện
1. Login `cb_nv_tw_01`.
2. Click sidebar "Quản lý vụ việc hỗ trợ pháp lý".
3. Quan sát toolbar cạnh tiêu đề "Quản lý Vụ việc HTPL".

### Kết quả mong đợi (SRS line 1663 + 1691)
```
[+ Thêm mới] [+ Nhập thủ công] [Xuất Excel] [Làm mới]
```
- `[+ Thêm mới]` → MH-05.2 chế độ thường (UC52)
- `[+ Nhập thủ công]` → MH-05.2 chế độ nhập tay (UC54)

### Kết quả thực tế
Chỉ `[+ Nhập thủ công]` `[Xuất Excel]` `[Làm mới]`. Thiếu hoàn toàn `[+ Thêm mới]`.

### Impact
CB NV TW/BN/ĐP không có entry-point UI tạo VV mới qua kênh chính UC52, chỉ có thể qua UC54 nhập thủ công.

### Bằng chứng
`evaluate_script` 2026-05-10: `visible buttons (toolbar): "Nhập thủ công", "Xuất Excel", "Làm mới"`.

---

## BUG-VV-NH-001 — Action-bar SCR-V.I-02 chỉ 2 nút thay 3 (Major)

### Mô tả
Action-bar `/vu-viec/tao-moi` chỉ có `[Hủy]` `[Lưu]`. Spec yêu cầu 3 nút phân biệt 2 hành động: drafting (MOI_TAO) vs tiếp nhận (DA_TIEP_NHAN).

### Bước tái hiện
1. Login `cb_nv_tw_01` → DS VV → Click [+ Nhập thủ công].
2. Quan sát action-bar dưới cùng form.

### Kết quả mong đợi (SRS line 1738)
```
[Hủy] [Lưu nháp] [Lưu & Tiếp nhận]
```
- `[Lưu nháp]` → INSERT VU_VIEC trang_thai='MOI_TAO' (validate tối thiểu)
- `[Lưu & Tiếp nhận]` → INSERT trang_thai='DA_TIEP_NHAN' + tính deadline_sla (validate full BR-CALC-04)

### Kết quả thực tế
2 nút: `[Hủy]` `[Lưu]`. Không rõ click [Lưu] → MOI_TAO hay DA_TIEP_NHAN.

### Impact
CB NV không kiểm soát được trạng thái VV mới tạo. UC54 spec line 333 yêu cầu state DA_TIEP_NHAN trực tiếp; drafting cần MOI_TAO.

### Bằng chứng
`evaluate_script` 2026-05-10 09:53: `visible buttons (action-bar): "Tìm doanh nghiệp", "Hủy", "Lưu"`.

---

## BUG-VV-DS-002 — Tab DS không hiển thị số đếm realtime (Medium)

### Mô tả
6 tab trên `/vu-viec/danh-sach` chỉ hiển thị tên tab, **không có badge/counter** số lượng record realtime.

### Bước tái hiện
1. Login `cb_nv_tw_01` → `/vu-viec/danh-sach`.
2. Quan sát 6 tab.

### Kết quả mong đợi (SRS line 1664)
```
Tất cả (17) | Chờ tiếp nhận (0) | Đang xử lý (14) | Chờ phê duyệt (0) | Hoàn thành (2) | Từ chối (1)
```
Cập nhật realtime sau action.

### Kết quả thực tế
```
Tất cả | Chờ tiếp nhận | Đang xử lý | Chờ phê duyệt | Hoàn thành | Từ chối
```

### So sánh SRS
- SRS line 1664: `6 tab phân loại trạng thái... Mỗi tab hiển thị số đếm realtime`

### Impact
CB NV phải click từng tab mới biết count → giảm UX hiệu quả.

### Bằng chứng
HTML snippet 2026-05-10 09:04: `<div data-node-key="TAT_CA"><div role="tab">Tất cả</div></div>` — không có element số count.

---

## Pattern phân tích

### Pattern 1: Tab UI bind single enum thay vì composite (BUG-002 + 003 + 004)

3/7 bug cùng root cause: FE tab UI bind `data-node-key=ENUM_NAME` đơn lẻ vào URL `?tab=`, BE filter single value. Không support composite states đa-trạng-thái cho 2 tab phức + thiếu count realtime.

**Recommend dev fix:**
- Sửa mapping FE: `data-node-key=DANG_XU_LY` → BE filter array `['DA_TIEP_NHAN','DANG_KIEM_TRA','YEU_CAU_BO_SUNG','DA_PHAN_CONG','DANG_XU_LY']`
- Sửa mapping FE: `data-node-key=HOAN_THANH` → BE filter array `['DA_DUYET','HOAN_THANH','DA_DANH_GIA']`
- Thêm count realtime cho mỗi tab (polling hoặc websocket)

### Pattern 2: UI gap implement theo spec (BUG-001 + NH-001 + NH-002 + KT-001)

4/7 bug do FE chỉ implement 1 phần của SCR spec, miss feature/element. Đặc biệt nghiêm trọng với:
- Form thiếu field mandatory (uu_tien)
- Modal thiếu tương tác (checklist)
- Action-bar thiếu phân biệt action

**Recommend dev review:**
- Re-audit SCR-V.I-01 (DS) và SCR-V.I-02 (Form) và Modal Kiểm tra HS từng row spec một
- Bổ sung field/button/component đã miss
- Test lại với checklist element so với spec

---

## Priority fix recommend

### Đợt 1 — Block UAT (4 Critical)
1. BUG-VV-DS-003 — Tab "Đang xử lý" filter
2. BUG-VV-DS-004 — Tab "Hoàn thành" filter
3. BUG-VV-NH-002 — Form thiếu uu_tien (block UC54 priority entire flow)
4. BUG-VV-KT-001 — Modal Kiểm tra HS checklist

### Đợt 2 — Pre-UAT (2 Major)
5. BUG-VV-DS-001 — Toolbar [+ Thêm mới]
6. BUG-VV-NH-001 — Action-bar 3 nút

### Đợt 3 — Polish (1 Medium)
7. BUG-VV-DS-002 — Tab count realtime

---

## OBS bổ sung (chưa log thành BUG)

| OBS ID | Mô tả |
|--------|-------|
| OBS-VV-DS-01 | Pagination "1-17 / 17 mục" thay spec "Hiển thị 1-20 / N kết quả" — minor wording |
| OBS-VV-DS-02 | Cột header "Deadline thời hạn"/"Cảnh báo thời hạn" thay spec "Deadline SLA"/"Cảnh báo SLA" — minor wording |
| OBS-VV-NH-01 | File accept thêm `.gif` không match SRS UC54 line 317 (PDF/DOC/DOCX/JPG/PNG) — Minor |
| OBS-VV-NH-02 | SRS conflict UC52 vs UC54 vs SCR-V.I-02 về file accept format không nhất quán — escalate BA |
| OBS-VV-CT-01 | Session reset 5-10 phút khi navigate cross-page (sessionStorage-only auth, anti-pattern) — cross-cutting cross-FR, candidate BUG riêng cần BA review |

---

## Verify nguồn

Tất cả 7 BUG đã verify:
- ✅ **SRS local**: `Ver3.1/input/srs-v3/srs-fr-05-vu-viec-v3.1.md` — quote line cụ thể
- ❌ **NotebookLM MCP**: server reconnect failed lúc `/mcp` reconnect attempt 2026-05-10. Cần restart Claude Code session để load lại NotebookLM tools, sau đó re-verify 2-source theo memory rule `feedback_verify_spec_before_bug.md`

**Lưu ý:** Bug có severity Critical chỉ verify 1-source SRS local. Khi NotebookLM available phải re-verify để loại false-positive theo rule. Khả năng false-positive thấp vì cả 7 BUG đều có quote SRS rõ ràng + verify thực tế UI khác xa spec.
