# Bug Report — FR-08 / FR-VI (Đánh giá Hiệu quả Hỗ trợ HTPL)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-03
**Tester:** QA Automation
**Account dùng:** `cb_nv_tw_01` (Cục Bổ trợ tư pháp — Bộ Tư pháp, role CB_NV_TW)
**SRS source:** `input/srs/srs-v3/srs-fr-08-danh-gia.md` (FR-VI-01 → FR-VI-09 / UC83-91)
**Cross-verify:** NotebookLM notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` queried 2026-05-03 — toàn bộ 6 bug đều CONFIRMED theo spec
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed)
**App URL:** `http://103.172.236.130:3000`
**Đợt smoke:** `DG-20260503-0001 / DG smoke FR-08 2026-05-03` (UUID `073182d6-e503-4b02-8fb2-746666625a64`, state `Lập kế hoạch`)

---

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR08-001 | **Critical** | FR-VI-02 / SCR-VI-01 Tab 1 | Tab "Tiêu chí" thiếu hoàn toàn UI mutation — không có nút `[+ Thêm tiêu chí]`, `[Nhập từ DM]`, `[Hủy]/[Lưu]/[Lưu & Quay lại KH]`, không có cột "Hành động" Sửa/Xoá → block toàn bộ luồng E2E FR-VI |
| BUG-FR08-002 | **High** | FR-VI-03 / SCR-VI-01 Tab 2 modal | Modal "Thêm người đánh giá" — endpoint `/api/v1/danh-mucs?loaiDanhMuc=LINH_VUC_PL` trả 404 → dropdown "Lĩnh vực phụ trách" không populate |
| BUG-FR08-003 | **High** | FR-VI-03 / SCR-VI-01 Tab 2 modal | FE gọi sai endpoint dropdown "Người đánh giá" — call `/api/v1/chuyen-gia-tvvs?trangThai=HOAT_DONG` (TVV) thay vì `/api/v1/tai-khoan` (CB cùng đơn vị) → 404 + sai logic nghiệp vụ |
| BUG-FR08-004 | **Medium** | FR-VI-01 / SCR-VI-01 Form tạo đợt | Nút "Lưu & Chuyển tiêu chí" chỉ tạo bản ghi + đóng modal — KHÔNG auto navigate sang Tab 1 chi tiết đợt như spec row #27 |
| BUG-FR08-005 | **Medium** | FR-VI-01 / SCR-VI-01 Form tạo đợt | Datepicker timezone bug — nhập `01/01/2025` lưu thành `31/12/2024`, `31/12/2026` lưu thành `30/12/2026` (offset −1 ngày, nghi do UTC convert sai) |
| BUG-FR08-006 | **Low** | FR-VI-01 / SCR-VI-01 Form tạo đợt | Field "Mục tiêu" KHÔNG có dấu `*` required trên UI (spec row #22 + Inputs #2 yêu cầu Y bắt buộc) |

**Smoke verdict:** 1 Critical (BUG-001) block toàn bộ luồng E2E sau Form tạo đợt — FR-VI-04 đến FR-VI-09 không thể test trong phiên này.

---

## BUG-FR08-001 — Tab Tiêu chí thiếu hoàn toàn UI mutation (Critical)

**Module:** FR-VI-02 (UC84) — Thiết lập tiêu chí đánh giá
**Màn hình:** SCR-VI-01 → Phần B Chi tiết đợt → Tab 1 "Tiêu chí"
**URL repro:** `http://103.172.236.130:3000/danh-gia/ke-hoach/073182d6-e503-4b02-8fb2-746666625a64`

### Steps to Reproduce

1. Login `cb_nv_tw_01` (Secret@123, OTP=666666)
2. Sidebar → "Đánh giá hiệu quả hỗ trợ pháp lý" (reload nếu main rỗng)
3. Click `[+ Tạo kế hoạch]` → điền form 7 fields → click `[Lưu & Chuyển tiêu chí]`
4. Mở chi tiết đợt vừa tạo (state `Lập kế hoạch`)
5. Tab "Tiêu chí" hiển thị mặc định
6. Quan sát toàn bộ tabpanel + chạy DOM probe

### Actual Behavior

Tab "Tiêu chí" render:
- Header: `"Tổng trọng số: 0% (Tổng trọng số phải bằng 100%)"` — text inline (không phải alert banner spec WRN-TC-01)
- Bảng tiêu chí cột: STT / Tên tiêu chí / Nhóm tiêu chí / Trọng số / Điểm tối đa / Trạng thái — **thiếu cột "Mô tả", "Thứ tự (drag&drop)", "Hành động"** so với spec row #29
- Empty state: `"Chưa có tiêu chí đánh giá"`
- **0 nút thao tác trên toàn page** (DOM probe `main button` chỉ trả về 1 nút duy nhất là `"Quay lại danh sách"` — toàn bộ tabpanel tiêu chí có 0 button + 0 input + 0 select)

→ Spec yêu cầu user nhập 5 tiêu chí với SUM trọng số = 100% trước khi chuyển sang `CHO_DUYET_PC`. Hiện tại user **không có cách nào** thêm/sửa/xoá/lưu tiêu chí → block hoàn toàn FR-VI-02 và mọi state downstream (CHO_DUYET_PC → DA_DUYET_PC → DANG_DANH_GIA → DA_DANH_GIA → DA_LAP_BC → CHO_DUYET_BC → DA_DUYET_BC).

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-VI-01 Tab 1 — Tiêu chí (rows #28-#34):
> - Row #29 table Inline editable, cột: `STT / Tên tiêu chí / Mô tả / Trọng số % / Điểm tối đa / Thứ tự (drag&drop) / Hành động (Sửa/Xoá C12)`
> - Row #31 alert banner `WRN-TC-01 "Tổng trọng số hiện tại: {X}%. Cần đảm bảo = 100%"` khi SUM != 100%
> - Row #32 link "Tham chiếu từ Danh mục tiêu chí hệ thống (UC109)" → click mở popup chọn
> - Row #33 action-bar `[+ Thêm tiêu chí]` + `[Nhập từ danh mục]`
> - Row #34 action-bar `[Hủy] [Lưu] [Lưu & Quay lại KH]`
>
> NotebookLM trả lời 2026-05-03: "Mọi việc thiếu sót các nút này đều là lỗi UI vi phạm Spec."
>
> SRS FR-VI-02 Acceptance: "Given CB NV thêm/sửa/xoá tiêu chí When lưu Then validate trọng số tổng = 100%" — không thể đạt được nếu UI không cho thêm.

### Evidence

![BUG-001 Tab Tiêu chí thiếu action](_smoke/bug-001-tab-tieu-chi-thieu-action.png)

DOM probe (Chrome DevTools MCP):
```js
// Result: tabpanel has 0 buttons, 0 inputs, 0 selects
// Whole `main` has only 1 button: "Quay lại danh sách"
```

---

## BUG-FR08-002 — Modal Phân công: endpoint Lĩnh vực PL trả 404 (High)

**Module:** FR-VI-03 (UC85) — Phân công người đánh giá
**Màn hình:** SCR-VI-01 → Tab 2 "Phân công" → click `[+ Thêm người đánh giá]` → modal

### Steps to Reproduce

1. Login `cb_nv_tw_01`, mở chi tiết đợt `DG-20260503-0001`
2. Click tab "Phân công"
3. Click `[+ Thêm người đánh giá]`
4. Quan sát modal + toast lỗi

### Actual Behavior

Modal mở với 4 field (Người đánh giá / Vai trò / Lĩnh vực / Ghi chú). 2 toast lỗi đỏ hiển thị ngay khi modal open:

1. `Cannot GET /api/v1/danh-mucs?loaiDanhMuc=LINH_VUC_PL&pageSize=100`
2. `Cannot GET /api/v1/chuyen-gia-tvvs?pageSize=100&trangThai=HOAT_DONG` (xem BUG-003)

Combobox "Lĩnh vực" hiển thị icon loading mãi mãi, không bao giờ populate option.

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-VI-01 row #36: cột "Lĩnh vực phụ trách" — `C10 multi-select **từ UC99**` (Danh mục Lĩnh vực pháp luật)
>
> NotebookLM 2026-05-03: "Đúng như bạn dự đoán... cột 'Lĩnh vực phụ trách' sử dụng component dropdown chọn nhiều (multi-select) lấy dữ liệu từ Danh mục Lĩnh vực pháp luật (UC99)."

→ Endpoint URL `/api/v1/danh-mucs?loaiDanhMuc=LINH_VUC_PL` đúng theo convention; backend phải implement và trả 200 với danh sách lĩnh vực active. Hiện trả 404 → BE chưa implement hoặc URL routing chưa wire up.

### Evidence

![BUG-002 Modal Phân công 2 toast 404](_smoke/bug-002-modal-phan-cong-api-404.png)

---

## BUG-FR08-003 — FE gọi sai endpoint dropdown Người đánh giá (High)

**Module:** FR-VI-03 (UC85) — Phân công người đánh giá
**Màn hình:** SCR-VI-01 → Tab 2 "Phân công" → modal "Thêm người đánh giá" → combobox "Người đánh giá"

### Steps to Reproduce

Same as BUG-002.

### Actual Behavior

FE gọi `GET /api/v1/chuyen-gia-tvvs?pageSize=100&trangThai=HOAT_DONG` — endpoint thuộc bảng `TU_VAN_VIEN` (FR-IV Quản lý chuyên gia). Server trả 404 (route không tồn tại theo path đó). Combobox "Người đánh giá" hiển thị loading mãi.

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-VI-03 Inputs row #2: `nguoi_danh_gia_id` — FK → **NGUOI_DUNG**, **cùng đơn vị**.
>
> SRS FR-VI-03 Processing bước 4: "Hiển thị danh sách **CB/CG đủ điều kiện tham gia** (cùng đơn vị)"
>
> SRS SCR-VI-01 row #36: "Người ĐG (C10 searchable, **CB cùng đơn vị**)"
>
> NotebookLM 2026-05-03: "**Bạn không được dùng `/api/v1/chuyen-gia-tvvs`** vì endpoint này sẽ trỏ vào bảng `TU_VAN_VIEN` (thuộc Nhóm IV), trong khi kiến trúc hệ thống yêu cầu người đánh giá phải lấy từ ID tài khoản đăng nhập để gắn vào Audit Log và quyền thao tác."

→ FE phải gọi `/api/v1/tai-khoan` (hoặc `/api/v1/tai-khoan/can-bo`) với filter `donVi={current_user.donViId}` + role hợp lệ (CB_NV/CB_PD). Đây là 2 lỗi cùng lúc:
- Logic sai: TVV không phải đối tượng phân công đánh giá
- Endpoint 404 do path không tồn tại

### Evidence

![BUG-003 FE call sai endpoint TVV](_smoke/bug-002-modal-phan-cong-api-404.png) (cùng evidence với BUG-002 — toast thứ 2)

---

## BUG-FR08-004 — "Lưu & Chuyển tiêu chí" không auto navigate (Medium)

**Module:** FR-VI-01 (UC83) — Lập kế hoạch đánh giá
**Màn hình:** SCR-VI-01 Form Tạo đợt → footer

### Steps to Reproduce

1. Login `cb_nv_tw_01`, vào `/danh-gia/ke-hoach/danh-sach`
2. Click `[+ Tạo kế hoạch]`, điền form 7 field
3. Click `[Lưu & Chuyển tiêu chí]`
4. Quan sát: app điều hướng đi đâu?

### Actual Behavior

- Toast "Tạo thành công" hiển thị
- Modal đóng
- User vẫn ở `/danh-gia/ke-hoach/danh-sach` (Phần A danh sách)
- Đợt mới xuất hiện trên đầu bảng — user phải click thủ công vào mã đợt + reload trang để vào chi tiết

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-VI-01 row #27 thanh hành động: `[Lưu & Chuyển tiêu chí] (→ lưu + mở Tab 1 chi tiết)`
>
> NotebookLM 2026-05-03: "khi người dùng click vào nút `[Lưu & Chuyển tiêu chí]`, hệ thống bắt buộc thực hiện chuỗi hành vi: **lưu bản ghi đợt đánh giá mới và tự động mở sang Tab 1 (Tiêu chí) của màn hình chi tiết đợt**."

App phải `navigate('/danh-gia/ke-hoach/{newId}?tab=tieu-chi')` ngay sau khi lưu thành công.

---

## BUG-FR08-005 — Datepicker timezone bug −1 ngày (Medium)

**Module:** FR-VI-01 (UC83)
**Màn hình:** SCR-VI-01 Form Tạo đợt → field "Thời gian bắt đầu" + "Thời gian kết thúc"

### Steps to Reproduce

1. Mở form Tạo kế hoạch
2. Field "Thời gian bắt đầu" nhập `01/01/2025`
3. Field "Thời gian kết thúc" nhập `31/12/2026`
4. Submit (Lưu nháp hoặc Lưu & Chuyển)
5. Mở chi tiết đợt vừa tạo, kiểm tra giá trị 2 field thời gian

### Actual Behavior

- "Thời gian bắt đầu" lưu thành **`31/12/2024`** (lệch −1 ngày)
- "Thời gian kết thúc" lưu thành **`30/12/2026`** (lệch −1 ngày)
- Cả Phần A bảng danh sách + Phần B info card chi tiết đều render giá trị bị shift

→ Nghi do BE/FE convert `dd/mm/yyyy` → `Date` rồi `toISOString` không pad timezone (server timezone ≠ UTC, thường VN +07:00 → khi convert UTC bị về ngày trước). Bug ảnh hưởng tất cả các module có datepicker, cần verify cross-module.

### Expected Behavior

Ngày hiển thị y nguyên ngày user nhập. Cụ thể:
- Input `01/01/2025` → Display + DB `01/01/2025`
- Input `31/12/2026` → Display + DB `31/12/2026`

### Evidence

Bảng danh sách đợt (Phần A): `Từ ngày: 31/12/2024 — Đến ngày: 30/12/2026` (vs input 01/01/2025 — 31/12/2026)

---

## BUG-FR08-006 — Field "Mục tiêu" thiếu dấu * required (Low)

**Module:** FR-VI-01 (UC83)
**Màn hình:** SCR-VI-01 Form Tạo đợt

### Steps to Reproduce

1. Mở form Tạo kế hoạch
2. Quan sát label các field

### Actual Behavior

- Field "Tên đợt đánh giá" có dấu `*` ✓
- Field **"Mục tiêu"** KHÔNG có dấu `*` (label only) — nhưng spec yêu cầu Y
- Field "Tần suất" có dấu `*` ✓
- Field "Đối tượng" có dấu `*` ✓
- Field "Thời gian bắt đầu" có dấu `*` ✓
- Field "Thời gian kết thúc" có dấu `*` ✓
- Field "Ghi chú" không dấu `*` ✓ (đúng spec N)

→ Cần verify: nếu để trống "Mục tiêu" rồi bấm Lưu, app có reject không? Trong smoke có nhập đầy đủ nên chưa probe được runtime validation. **2 trường hợp đều là bug**:
- Nếu BE accept empty muc_tieu → vi phạm spec Y (data quality bug)
- Nếu BE reject nhưng UI không hiển thị `*` → UI/UX bug (user không biết bắt buộc)

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-VI-01 Inputs row #2: `muc_tieu | text (long) | **Y** | Bắt buộc`
>
> SRS SCR-VI-01 row #22: "Mục tiêu — C16 Rich Text — **Bắt buộc**"
>
> NotebookLM 2026-05-03: "Trường Mục tiêu (`muc_tieu`) là trường bắt buộc nhập (Y)."

UI phải render `*` đỏ + BE phải validate ERR-DG-KH-01 nếu empty.

---

## Phụ lục A — Observations (chờ PO confirm, không phải bug)

| ID | Module | Mô tả |
|---|---|---|
| OBS-FR08-A01 | SCR-VI-01 Phần A row #6 | App dùng **11 tabs** (Tất cả / Lập kế hoạch / Phân công / Chờ duyệt PC / Thực hiện / Đang đánh giá / Đã đánh giá / Lập báo cáo / Chờ phê duyệt / Hoàn thành / Hủy) thay vì C10 dropdown trạng thái — UX đẹp hơn nhưng ngoài spec; cần PO xác nhận dropdown vs tabs |
| OBS-FR08-A02 | SCR-VI-01 Phần A | App **thiếu** checkbox bulk select (row #9), thiếu cột "Người tạo" (row #16), thiếu cột "Hành động" icon-group (row #18); **thêm ngoài spec** cột "Số vụ việc", tab "Hủy" (state HUY không có trong SM-DANHGIA spec) |
| OBS-FR08-A03 | SCR-VI-01 Phần B | App có **5 tab** (Tiêu chí / Phân công / Thực hiện / **Chấm điểm** / Báo cáo) thay vì 4 tab spec (Tiêu chí / Phân công / **Thực hiện chấm điểm** / Báo cáo) — tách "Thực hiện" và "Chấm điểm" riêng |
| OBS-FR08-A04 | SCR-VI-01 Phần B | Stepper detail có **9 step** (Lập KH / Phân công / Chờ duyệt PC / Thực hiện / Đang ĐG / Đã ĐG / Lập BC / Chờ phê duyệt / Hoàn thành) thay vì 7 state SM-DANHGIA |
| OBS-FR08-A05 | Form Tạo đợt | Tần suất render `"Trọn năm"` thay vì `"Tròn năm"` (spec text) — chính tả nhỏ |

---

## Phụ lục B — Smoke flow status

| Step | Module | Verdict | Note |
|---|---|---|---|
| S1 | FR-VI-01 — Tạo đợt smoke | ✅ PASS (với 2 bug 004/005/006) | Đợt `DG-20260503-0001` tạo thành công |
| S2 | FR-VI-02 — Tab Tiêu chí | ❌ **BLOCKED — Critical BUG-001** | Không có UI để thêm tiêu chí |
| S3 | FR-VI-03 — Tab Phân công | ❌ BLOCKED — High BUG-002/003 | Modal mở được nhưng dropdowns 404, +disabled `[Trình phê duyệt]` do upstream block |
| S4 | FR-VI-04 — Phê duyệt PC | ⏸ N/A | Upstream BLOCKED |
| S5 | FR-VI-05/06 — Chọn VV + Chấm điểm | ⏸ N/A | Upstream BLOCKED. Tab guard hiển thị: "Phân công chưa được phê duyệt — chưa thể thực hiện chấm điểm" (đúng nghiệp vụ) |
| S6 | FR-VI-07/08/09 — BC + Phê duyệt BC | ⏸ N/A | Upstream BLOCKED. Tab guard: "Chưa hoàn thành đánh giá" (đúng nghiệp vụ) |
| S7 | Xuất Excel danh sách | ✅ PASS | `POST /api/v1/ke-hoach-danh-gias/export?page=1&pageSize=20` → 200 OK (KHÁC BUG-FR07-001 xlsx 404) |
| S8 | dn_01 negative `/danh-gia` | ✅ PASS | Unauth context → redirect `/login` (đúng phân quyền BR-AUTH-01) |

---

**Account dùng để repro:** `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (fixed)
**App URL:** `http://103.172.236.130:3000`
**Đợt fixture cho Phase 2 chi tiết:** UUID `073182d6-e503-4b02-8fb2-746666625a64` (state Lập kế hoạch, 0 tiêu chí, 0 phân công)
