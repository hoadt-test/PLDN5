# Bug Report — FR-07 W2.1 Quản lý Doanh nghiệp (Functional)

**Date**: 2026-05-09
**Verification method**: 2-source = NotebookLM (`4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + grep local SRS (`input/srs-v3/srs-fr-07-doanh-nghiep-v3.1.md` + `srs-v3.5.md` + `srs-fr-12-tv-chuyen-sau-v3.1.md` + `CHANGELOG-v3-to-v3.1.md`)

---

## Summary (UPDATED 2026-05-09 sau supplementary 6-role test)

| Severity | Count | IDs |
|----------|---:|---|
| Critical | 1 | BUG-DN-FUNC-005 |
| Major | **4** | BUG-DN-FUNC-001, 006, 008, **010 NEW** |
| Medium | 3 | BUG-DN-FUNC-003, 007, 009 |
| Low | 2 | BUG-DN-FUNC-002, 004 |
| **Total VALID** | **10** | (+1 sau bù test cb_pd_tw_01) |

---

## BUG-DN-FUNC-001 — Lĩnh vực KD textbox thay vì multi-select (CONDITIONAL RENDER bug — chỉ ảnh hưởng CB_NV)

- **Severity**: Major
- **Status**: VALID (RE-CLASSIFIED 2026-05-09 sau supplementary test)
- **Category**: Schema/UI compliance + Role-based UI conditional render
- **Component**: SCR-V.III-01 filter-bar + SCR-V.III-02 form (Tab Thông tin)
- **Re-discovery**: Supplementary test phát hiện **cb_pd_tw_01 thấy combobox multi-select** đúng spec, nhưng **cb_nv_tw_01 thấy textbox**. UI render conditional theo role — sai vì CB_NV (CRUD scope) phải có multi-select để tạo/sửa DN.
- **Reproduction**:
  1. Login `cb_nv_tw_01` (Secret@123, OTP 666666)
  2. Mở `/doanh-nghiep/danh-sach` → filter bar "Lĩnh vực KD" là TEXTBOX `<input>` thay vì multi-select dropdown
  3. Click Edit DN-TW-001 → form Tab Thông tin field "Lĩnh vực kinh doanh" cũng là TEXTBOX
- **Expected (per SRS)**: Multi-select dropdown FK→DANH_MUC `loai='LINH_VUC_KINH_DOANH'`. Lưu vào bảng junction DOANH_NGHIEP_LINH_VUC N:N
- **2-source verify**:
  - **NotebookLM**: ✅ Confirmed — "Thay đổi 9 trong CHANGELOG: linh_vuc_kinh_doanh|text → linh_vuc_ids|structured multi-select FK→DANH_MUC loai='LINH_VUC_KINH_DOANH'. SCR-V.III-01 dòng 10 filter (select đơn → multi-select); SCR-V.III-02 dòng 26 (textarea → multi-select). DOANH_NGHIEP_LINH_VUC bảng junction được tạo, UNIQUE constraint, ~30.000 records/năm."
  - **SRS local**: `CHANGELOG-v3-to-v3.1.md:1427` xác nhận; `srs-v3.5.md:1622-1644` định nghĩa entity DOANH_NGHIEP_LINH_VUC
- **Impact**: BLOCK 4 TC (TC-DN-014 multi-select Pick 3 LV / TC-DN-015 UNIQUE / TC-DN-015b untick remove / TC-DN-015c cascade). Filter Lĩnh vực không thể OR-multiple. Junction table có thể chưa được dev tạo.

## BUG-DN-FUNC-002 — Table list thiếu cột checkbox per row

- **Severity**: Low
- **Status**: VALID
- **Category**: UI compliance
- **Component**: SCR-V.III-01 table
- **Reproduction**:
  1. cb_nv_tw_01 mở `/doanh-nghiep/danh-sach`
  2. Verify table columns: Mã DN / Tên DN / MST / Quy mô / Ngành nghề / Địa chỉ / Số lần HT / Tổng chi phí / Hành động
  3. KHÔNG có cột checkbox đầu mỗi row
- **Expected**: Cột checkbox đầu row để batch select (per SRS srs-fr-07-doanh-nghiep-v3.1.md:315 "checkbox / Chọn dòng / click → select")
- **2-source verify**:
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:315` — `| 15 | table | Checkbox | checkbox | Chọn dòng | click → select | Luôn hiển thị |`
  - **NotebookLM**: Implied per spec (chưa query riêng)
- **Impact**: Block batch action (vd batch xóa, batch export selected). Tuy nhiên SRS không define batch action cụ thể nên chỉ là Low.

## BUG-DN-FUNC-003 — Form Tab Thông tin thiếu field "File đính kèm"

- **Severity**: Medium
- **Status**: VALID
- **Category**: Schema/UI compliance
- **Component**: SCR-V.III-02 Tab Thông tin
- **Reproduction**:
  1. cb_nv_tw_01 click Edit DN-TW-001
  2. Scroll qua 4 accordion section: Thông tin chung / Thông tin liên hệ / Lao động & tài chính / Thông tin khác
  3. KHÔNG có field upload "File đính kèm"
- **Expected**: Field `file_dinh_kem | structured | N | Upload nhiều file` (per SRS Inputs FR-V.III-01 line 115 + SCR-V.III-02 dòng 28 line 373)
- **2-source verify**:
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:115` + `:373` — explicit field
  - **NotebookLM**: Implied per Inputs spec
- **Impact**: BLOCK TC-DN-016 (file upload multi). Không thể đính kèm tài liệu DN.

## BUG-DN-FUNC-004 — "Mã DN" không hiển thị field readonly trong form

- **Severity**: Low
- **Status**: VALID
- **Category**: UI compliance
- **Component**: SCR-V.III-02 Tab Thông tin
- **Reproduction**:
  1. cb_nv_tw_01 mở chi tiết DN-TW-001 (`/doanh-nghiep/{id}`)
  2. Header hiển thị "Chi tiết DN #DN-TW-001" — mã hiện ở header
  3. KHÔNG có field readonly "Mã DN" trong form body
- **Expected**: Field `Mã DN` readonly với giá trị `DN-{TINH}-{SEQ}` (per SRS SCR-V.III-02 line 350 "Mã DN | text-input (readonly) | Auto-gen: DN-{TINH}-{SEQ}")
- **2-source verify**:
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:350`
  - **NotebookLM**: Implied
- **Impact**: Mã DN hiển thị ở header, vẫn user-friendly. UI variation acceptable, low impact.

## BUG-DN-FUNC-005 — Phone validation reject 11-digit landline (Critical regression)

- **Severity**: Critical
- **Status**: VALID
- **Category**: Validation regression
- **Component**: SCR-V.III-02 Tab Thông tin field "Điện thoại"
- **Reproduction**:
  1. cb_nv_tw_01 click Edit DN-TW-001
  2. Field "Điện thoại" có giá trị seed `02438234004` (11 chữ số — số bàn Hà Nội +84 24 3823 4004)
  3. Click "Lưu" KHÔNG đổi gì → form hiện inline error "Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0)" → KHÔNG cho save
  4. Đổi phone → "0987654321" (10 chữ số mobile) → save PASS (sau confirm modal)
- **Expected (per SRS)**: Field `dien_thoai` là text tự do (free-text), KHÔNG có constraint format hay regex. Phải accept cả số mobile 10 chữ số lẫn số bàn 11 chữ số.
- **2-source verify**:
  - **NotebookLM**: ✅ "Trường `dien_thoai` được định nghĩa là kiểu text thông thường và hoàn toàn không có khai báo thêm CHECK constraint hay kiểm tra định dạng nào... hệ thống hoàn toàn chấp nhận cả số di động 10 chữ số lẫn số bàn 11 chữ số (như 02xxxxxxxxx)."
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:112` + `srs-v3.5.md:1592` — text type, ràng buộc trống
- **Impact**: Critical block ship. Toàn bộ DN trong env có phone landline (`02xxxxxxxxx`) đều không edit được. Block ANY edit on DN có landline phone.
- **Recommended fix**: Loại bỏ regex 10-digit trên FE, hoặc nới rộng thành regex `^[0-9]{10,11}$` để accept 10-11 digits per pattern TVV/TC TV.

## BUG-DN-FUNC-006 — Detail/Edit không tách 2 URL (view-only mode missing)

- **Severity**: Major
- **Status**: VALID
- **Category**: Routing compliance
- **Component**: SCR-V.III-02 routing
- **Reproduction**:
  1. cb_nv_tw_01 list DN → click mã `DN-TW-001`
  2. URL chuyển `/doanh-nghiep/{id}` (KHÔNG có /sua suffix)
  3. Form hiện EDITABLE (input không readonly, có nút Lưu) — KHÔNG có chế độ "View Only"
  4. Click Edit icon → URL `/doanh-nghiep/{id}/sua` cũng hiện cùng form editable (giống hệt /xem)
- **Expected (per SRS)**: 2 URLs distinct:
  - `/doanh-nghiep/:id` → chế độ XEM, fields readonly
  - `/doanh-nghiep/:id/sua` → chế độ SỬA, fields editable
- **2-source verify**:
  - **NotebookLM**: ✅ "Trích dẫn nguyên văn từ phần đặc tả màn hình SCR-V.III-02: 'URL: /doanh-nghiep/:id (xem chi tiết) HOẶC /doanh-nghiep/:id/sua (chỉnh sửa).' Thiết kế tách bạch URL này được cập nhật bổ sung trong 'Thay đổi 6'."
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:339` "URL: /doanh-nghiep/:id (xem chi tiết) HOẶC /doanh-nghiep/:id/sua (chỉnh sửa)" + CHANGELOG `:1412` Thay đổi 6
- **Impact**: User clicking xem chi tiết bị bypass quyền cb_pd (R only) — cb_pd login có thể "edit" form nhưng không lưu được do permission backend? Cần test với cb_pd_tw_01. Block TC-DN-201 view-only verification.

## BUG-DN-FUNC-007 — Doanh thu number precision loss (float32)

- **Severity**: Medium
- **Status**: VALID
- **Category**: Data integrity
- **Component**: Spinbutton "Doanh thu (VNĐ)" + entity DOANH_NGHIEP.doanh_thu
- **Reproduction**:
  1. cb_nv_tw_01 mở chi tiết DN-TW-001
  2. Field "Doanh thu (VNĐ)" hiển thị format VND `38.000.000.000`
  3. Inspect element: `aria-valuenow="38000001024"` ≠ 38_000_000_000 (chênh 1024)
  4. Click Lưu (giả sử user không thay đổi field này) → modal diff KHÔNG hiển thị thay đổi (UI compare format)
  5. Nếu user chạm field này → save sẽ persist `38000001024` thay vì `38000000000`
- **Expected**: Doanh thu số nguyên (BIGINT/INT64) — VND số tiền không có decimal. Hiển thị + lưu chính xác.
- **2-source verify**:
  - **SRS local**: `srs-v3.5.md:1598` `doanh_thu | number | N` — không quy định float vs int. SRS không cấm precision loss nhưng business logic VND không có decimal nên float32 = bug.
  - **NotebookLM**: Inferred — VND không có float
- **Impact**: Medium. BR-CALC-05 phân loại quy mô DNNVV dựa trên doanh thu so với threshold 3 tỷ / 50 tỷ / 200 tỷ — precision drift 1024 VND không ảnh hưởng phân loại. Nhưng dữ liệu lệch khỏi giá trị nhập gốc → vi phạm tính nhất quán.
- **Recommended fix**: Backend cast `doanh_thu` thành BIGINT/Long, không phải Float/Double.

## BUG-DN-FUNC-008 — Tab HSPL form thiếu 2 SRS field (linh_vuc_id + file_dinh_kem)

- **Severity**: Major
- **Status**: VALID
- **Category**: Schema/UI compliance
- **Component**: SCR-V.III-02 Tab Hồ sơ pháp lý → modal "Thêm hồ sơ pháp lý"
- **Reproduction**:
  1. cb_nv_tw_01 mở DN-BCT-001 → tab "Hồ sơ pháp lý" → click "Thêm hồ sơ"
  2. Modal hiện 8 field: Tên hồ sơ* / Loại hồ sơ* / Số/Ký hiệu / Ngày cấp / Ngày hết hạn / Cơ quan cấp / Trạng thái / Ghi chú
  3. THIẾU 2 field: `linh_vuc_id` (FK DANH_MUC, optional) + `file_dinh_kem` (upload PDF/image, max 20MB, optional)
  4. Có extra field "Số/Ký hiệu" không có trong SRS
- **Expected (per SRS)**: 11 fields (5 required + 6 optional): ma_ho_so / doanh_nghiep_id / ten_ho_so* / loai_ho_so* / **linh_vuc_id** / ngay_cap / ngay_het_han / co_quan_cap / mo_ta / trang_thai* / **file_dinh_kem**
- **2-source verify**:
  - **NotebookLM**: ✅ Confirmed 11 fields list. `linh_vuc_id` (FK DANH_MUC, N) + `file_dinh_kem` (PDF/image 20MB, N) đều trong spec.
  - **SRS local**: `srs-fr-12-tv-chuyen-sau-v3.1.md:534-547`
- **Impact**: BLOCK TC-HSPL-401..406 file upload + ERR-HSPL-03/04 boundary 20MB. Không thể đính kèm bằng chứng pháp lý. Block FR-X.1-04 AC2 "hiển thị đầy đủ thông tin + file đính kèm".

## BUG-DN-FUNC-010 — cb_pd_tw_01 R* không thấy data toàn quốc (BR-AUTH-08 TW exception missing)

- **Severity**: Major
- **Status**: VALID NEW (supplementary test 2026-05-09)
- **Category**: Authorization scope
- **Component**: SCR-V.III-01 list filter API
- **Reproduction**:
  1. Login `cb_pd_tw_01` (Secret@123 + OTP 666666)
  2. Click sidebar "Quản lý doanh nghiệp được hỗ trợ"
  3. URL `/doanh-nghiep/danh-sach`
  4. Table hiện "Không có dữ liệu" + image "Trống" → 0 record
- **Expected (per SRS)**: cb_pd_tw_01 cấp TW phải thấy toàn bộ 27 DN cả nước.
- **2-source verify**:
  - **NotebookLM**: ✅ "Cán bộ Phê duyệt (TW/BN/ĐP) có quyền R* (chỉ xem read-only DN thuộc đơn vị cấp mình)" + Phạm vi BR-AUTH-08 áp dụng cả CB_NV và CB_PD
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:297` NGUYÊN VĂN — "Quyền truy cập: Cán bộ nghiệp vụ và cán bộ phê duyệt (TW / Bộ ngành / Địa phương). Phạm vi dữ liệu theo BR-AUTH-08 (TW xem toàn quốc; BN/ĐP xem theo `tinh_thanh_id` thuộc đơn vị)."
- **Impact**: Major — cb_pd_tw_01 không thực hiện được vai trò Phê duyệt R* toàn quốc. Vi phạm SRS scope rule. Có thể ảnh hưởng cả cb_pd_bn_01 + cb_pd_dp_01 — cần verify BN/DP có thấy data đúng đơn vị.
- **Recommended fix**: Backend áp BR-AUTH-08 TW exception cho CẢ CB_NV_TW + CB_PD_TW (hiện có thể chỉ áp CB_NV_TW).

---

## BUG-DN-FUNC-009 — Mã VV trong Tab Lịch sử HT không clickable

- **Severity**: Medium
- **Status**: VALID
- **Category**: Navigation
- **Component**: SCR-V.III-02 Tab Lịch sử hỗ trợ → DS Vụ việc table
- **Reproduction**:
  1. cb_nv_tw_01 mở DN-BCT-001 → tab "Lịch sử hỗ trợ"
  2. Bảng DS VV hiện 3 row với cột Mã, Tiêu đề, Trạng thái, Ngày tiếp nhận
  3. Mã VV `VV-BTP-TW-20260507-006` là `StaticText` thường, KHÔNG phải link/button
  4. Click trên text không có hiệu ứng/navigate
- **Expected**: Click mã VV → navigate sang FR-05 chi tiết VV (`/vu-viec/{vv-id}` hoặc tương tự)
- **2-source verify**:
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:382` "Tab Lịch sử Hỗ trợ hiển thị 3 KPI: Tổng VV, VV hoàn thành, Tổng chi phí" — KHÔNG explicit về clickable mã VV. Nhưng AC `srs-fr-07-doanh-nghiep-v3.1.md:151` "Hiển thị danh sách VV kèm thống kê" — implied navigate.
  - **NotebookLM**: Inferred per UX best practice
- **Impact**: BLOCK TC-LS-UI-03. User phải copy mã + paste vào URL khác để xem chi tiết → break flow.

---

## Observations (chưa lên bug)

- **OBS-DN-001 (Role display drift)**: User `cb_nv_tw_01` (CB_NV_TW per users.csv) UI hiển thị badge role "CB_PD_TW" ở header. Có thể là role mapping bug hoặc display label drift. → Sẽ cross-verify thêm khi test cb_nv_dp/cb_pd accounts.
- **OBS-DN-002 (Currency symbol)**: Tab Hồ sơ chi trả KPI "Tổng chi phí đã hỗ trợ" hiển thị `0 đ` (lowercase) thay vì `₫` (đồng symbol Unicode) hoặc "VND". SRS không quy định symbol — UI variation, OK.
- **OBS-DN-003 (Filter "Ngành nghề" extra)**: SCR-V.III-01 filter có thêm "Ngành nghề" combobox (NONG_LAM/CONG_NGHIEP/THUONG_MAI). SRS Inputs FR-V.III-02 line 233-239 chỉ liệt kê 6 filter (KHÔNG có Ngành nghề). UI thêm filter useful, không phải bug.
- **OBS-DN-004 (Tab "Số/Ký hiệu" extra)**: Tab HSPL form có "Số/Ký hiệu" textbox (không trong SRS). Có thể implementation team thêm cho legal context (số văn bản). KHÔNG conflict business → giữ.
- **OBS-DN-005 (Modal "Xác nhận thay đổi")**: Save flow Tab Thông tin trigger modal diff cũ/mới TRƯỚC khi PUT. UX feature TỐT (audit trail visibility). SRS không quy định nhưng aligns với BR-DATA-05 audit. Giữ.

---

**Generated**: 2026-05-09 by Claude Code Phase B sweep
