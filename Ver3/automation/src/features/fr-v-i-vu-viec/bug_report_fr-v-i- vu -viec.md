# Bug Report — FR-05 / FR-V.I (Quản lý Vụ việc HTPL)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-02
**Tester:** QA Automation
**Account dùng:** `cb_nv_dp_01` (DP-AG, 34 VV) + `cb_nv_tw_01` (TW, 100 VV toàn quốc)
**SRS source:** `input/srs/srs-v3/srs-fr-05-vu-viec.md`
**Cross-verify:** NotebookLM notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` query 2026-05-02 — tất cả 5 bug đều CONFIRMED theo spec
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed)

---

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR05-001 | **Critical** | FR-V.I-06 / SCR-V.I-03 Acc.4 | Modal "Kiểm tra hồ sơ" thiếu radio outcome — chỉ submit được ĐẠT, không nhập được lý do YCBS/KHÔNG ĐẠT trong modal |
| BUG-FR05-002 | **High** | FR-V.I-08 / SCR-V.I-01 | Filter `Lĩnh vực PL` + `Trạng thái` không apply — table không refresh dù URL query params đã update |
| BUG-FR05-003 | **High** | FR-V.I-09 / SCR-V.I-03 Modal Phân công | Modal Phân công TVV cross-lĩnh vực: listbox rỗng, không hiện cảnh báo WRN-PC-01, không có search thủ công |
| BUG-FR05-004 | **Medium** | SCR-V.I-01 filter-bar | Dropdown filter "Trạng thái" chỉ render 10/12 state SM-VUVIEC (thiếu `TU_CHOI` và `DA_DANH_GIA`) |
| BUG-FR05-005 | **Medium** | FR-V.I-02/04 / SCR-V.I-02 | Form footer chỉ render 2 nút `[Hủy] [Lưu]` thay vì 3 nút `[Hủy] [Lưu nháp] [Lưu & Gửi duyệt]` theo spec |

---

## BUG-FR05-001 — Modal Kiểm tra HS thiếu radio outcome (Critical)

**Module:** FR-V.I-06 (UC56) — Kiểm tra hồ sơ yêu cầu
**Màn hình:** SCR-V.I-03 → click `[Kiểm tra hồ sơ]` action button khi VV ở `DA_TIEP_NHAN`
**URL repro:** `http://103.172.236.130:3000/vu-viec/e2000000-0000-4000-8000-000000000020`

### Steps to Reproduce

1. Login `cb_nv_tw_01` (Secret@123, OTP=666666)
2. Mở VV ở trạng thái `Đã tiếp nhận` (vd VV000020)
3. Click button `[verified Kiểm tra hồ sơ]` ở header
4. Quan sát modal "Kiểm tra hồ sơ"

### Actual Behavior

Modal render:
- Tiêu đề: "Kiểm tra hồ sơ"
- Text fixed: "Xác nhận hồ sơ đã kiểm tra **ĐẠT** các điều kiện:"
- Checklist 6 hạng mục read-only (không tick được)
- 2 nút footer: `[Hủy] [Xác nhận]`

→ User CHỈ có thể submit outcome `ĐẠT`. Để chọn `YEU_CAU_BO_SUNG` hoặc `KHONG_DAT`, phải đóng modal, click "Xác nhận" để chuyển sang `DANG_KIEM_TRA`, sau đó mới hiện 3 nút action bar `[Phân công] [Yêu cầu bổ sung] [Không đạt]`. Không có chỗ nhập `ly_do` trong modal.

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-V.I-06 Inputs:
> - Field #3 `ket_luan` (text, **bắt buộc**): 1 trong 3 giá trị `DAT / KHONG_DAT / YEU_CAU_BO_SUNG`
> - Field #4 `ly_do` (text, **Cond**): Bắt buộc nếu KHONG_DAT hoặc YEU_CAU_BO_SUNG
>
> SRS SCR-V.I-03 Accordion 4 component #9: "Radio group 3 giá trị: Đạt / Yêu cầu bổ sung / Không đạt"
> + component #12: nút "Xác nhận kiểm tra" (`btn_xac_nhan`)
>
> Error E2 ERR-KT-02: "Lý do là bắt buộc" khi thiếu lý do bổ sung/từ chối

Modal phải có:
- 1 **Radio group 3 outcome** Đạt / YCBS / Không đạt
- 1 textarea `ly_do` bắt buộc khi chọn YCBS hoặc Không đạt (validate min length theo spec)
- 1 nút "Xác nhận kiểm tra" duy nhất (không tách 3 nút submit riêng)

### Evidence

![BUG-001 Modal Kiểm tra HS thiếu radio outcome](_smoke/bug-001-modal-kiem-tra-thieu-radio.png)

---

## BUG-FR05-002 — Filter Lĩnh vực + Trạng thái không apply (High)

**Module:** FR-V.I-08 (UC58) — Tìm kiếm hồ sơ
**Màn hình:** SCR-V.I-01 (`/vu-viec/danh-sach`)

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/vu-viec/danh-sach` (hiển thị 1-20/100 mục)
3. Chọn dropdown "Lĩnh vực PL" = **Lao động**
4. Chọn dropdown "Trạng thái" = **Đã tiếp nhận**
5. Click nút `[search Tìm kiếm]`

### Actual Behavior

- URL update đúng: `?linhVucId=bbbbbbbb-0000-4000-8000-000000000013&trangThai=DA_TIEP_NHAN&page=1`
- Table **KHÔNG refresh** — vẫn hiển thị "1-20 / 100 mục" với nhiều lĩnh vực khác nhau (Hình sự / Hành chính / Dân sự / Đất đai) và nhiều trạng thái khác (Đã phân công / Đang xử lý / Chờ phê duyệt / Yêu cầu bổ sung)
- Total count = 100 không đổi → không có filter nào được áp dụng phía BE

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-V.I-08 Processing bước 2: "Kết hợp tất cả điều kiện lọc (AND)"
> Acceptance: "Given CB NV kết hợp nhiều điều kiện When tìm kiếm Then áp dụng AND"
>
> SCR-V.I-01 row #5,6: filter "Lĩnh vực PL" + "Trạng thái" đều có hành vi `change → filter`
> Row #10: nút Tìm kiếm `click → query`

Table phải refresh và chỉ trả VV thoả mãn `linh_vuc_id=Lao động AND trang_thai=DA_TIEP_NHAN AND don_vi_id IN scope`.
### Evidence

![BUG-002 Filter Lĩnh vực + Trạng thái không apply](_smoke/bug-002-filter-khong-apply.png)


## BUG-FR05-003 — Modal Phân công TVV thiếu cảnh báo + manual search (High)

**Module:** FR-V.I-09 (UC59) — Lựa chọn người hỗ trợ
**Màn hình:** SCR-V.I-03 → action `[team Phân công]` khi VV ở `DANG_KIEM_TRA`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở VV lĩnh vực **Dân sự** ở trạng thái `DANG_KIEM_TRA` (vd VV000020 sau khi click "Kiểm tra hồ sơ → Xác nhận")
3. Click `[Phân công]`
4. Modal "Phân công tư vấn viên" mở, click combobox "Chọn tư vấn viên"

### Actual Behavior

- Listbox gợi ý **rỗng hoàn toàn** (0 item)
- KHÔNG hiển thị warning text/cảnh báo nào
- KHÔNG có ô search/keyword cho phép tìm TVV thủ công bypass filter `lĩnh vực + địa bàn`
- User bị stuck — không thể phân công bất kỳ TVV nào

(Pool TVV hiện có 2 TVV công khai: TVV-BTP-TW-0001 lĩnh vực Lao động/Hợp đồng + TVV-BTP-TW-0006 lĩnh vực Lao động/Đất đai — không match Dân sự)

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-V.I-09 Error Handling E3:
> `WRN-PC-01 | "Không tìm thấy TVV phù hợp lĩnh vực + địa bàn" | WARNING`
>
> Acceptance: "Given không có TVV phù hợp When hiển thị Then **cảnh báo + cho phép tìm thủ công**"

Modal phải:
1. Hiển thị warning text `WRN-PC-01` ngay khi listbox gợi ý empty
2. Cung cấp ô search keyword cho phép user tìm TVV thủ công (bypass filter lĩnh vực+địa bàn)
3. Cho phép phân công TVV cross-lĩnh vực với confirmation/note
### Evidence

![BUG-003 Modal Phân công TVV listbox rỗng](_smoke/bug-003-modal-phan-cong-tvv-empty.png)


## BUG-FR05-004 — Filter Trạng thái dropdown thiếu 2 state (Medium)

**Module:** SCR-V.I-01 — filter-bar
**Màn hình:** `/vu-viec/danh-sach` → click dropdown "Trạng thái"

### Steps to Reproduce

1. Login bất kỳ CB NV
2. Mở `/vu-viec/danh-sach`
3. Click dropdown "Trạng thái"

### Actual Behavior

Dropdown render đúng **10 option**:
1. Mới tạo
2. Chờ tiếp nhận
3. Đã tiếp nhận
4. Đang kiểm tra
5. Yêu cầu bổ sung
6. Đã phân công
7. Đang xử lý
8. Chờ phê duyệt
9. Đã duyệt
10. Hoàn thành

**Thiếu 2 trạng thái:** `TU_CHOI` (Từ chối) và `DA_DANH_GIA` (Đã đánh giá)

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-V.I-01 row #6: "Trạng thái — C10 dropdown — **12 trạng thái SM-VUVIEC**"
>
> SM-VUVIEC §1 (line 35-53): 12 state — `MOI_TAO, CHO_TIEP_NHAN, DA_TIEP_NHAN, DANG_KIEM_TRA, YEU_CAU_BO_SUNG, DA_PHAN_CONG, TU_CHOI, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET, HOAN_THANH, DA_DANH_GIA`

Dropdown phải liệt kê đủ 12 trạng thái.
### Evidence

![BUG-004 Dropdown Trạng thái thiếu TU_CHOI + DA_DANH_GIA](_smoke/bug-004-dropdown-trang-thai-thieu-2.png)

## BUG-FR05-005 — Form footer thiếu nút Lưu nháp + Lưu & Gửi duyệt (Medium)

**Module:** FR-V.I-02 (UC52) + FR-V.I-04 (UC54) — SCR-V.I-02
**Màn hình:** `/vu-viec/tao-moi` (mở qua nút `[+ Nhập thủ công]`)

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/vu-viec/danh-sach`
3. Click `[+ Nhập thủ công]` ở toolbar
4. Quan sát action-bar footer của form

### Actual Behavior

Footer render **chỉ 2 nút**:
- `[Hủy]`
- `[Lưu]`

→ Không có lựa chọn lưu nháp (giữ ở `MOI_TAO`) hay submit thẳng để gửi duyệt (`CHO_TIEP_NHAN`).

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-V.I-02 row #34 (action-bar):
> `[Hủy] [Lưu nháp] (→ MOI_TAO) [Lưu & Gửi duyệt] (→ CHO_TIEP_NHAN)` — **3 nút bắt buộc**
>
> Quy tắc tương tác:
> - Nhập thủ công UC54: trang_thai mặc định `DA_TIEP_NHAN` (bỏ qua MOI_TAO + CHO_TIEP_NHAN)
> - Từ chuyên trang UC52 (DN): trang_thai = `MOI_TAO` qua nút Lưu nháp, hoặc `CHO_TIEP_NHAN` qua Lưu & Gửi duyệt

Footer cần đủ 3 nút để cover cả 2 use case (CB NV nhập thủ công + DN gửi qua chuyên trang).
### Evidence

![BUG-005 Form footer chỉ 2 nút Hủy + Lưu](_smoke/bug-005-form-footer-thieu-nut.png)

**Account dùng để repro:** `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (fixed)
**App URL:** `http://103.172.236.130:3000`

