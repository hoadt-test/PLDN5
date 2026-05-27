# Bug Report — FR-V.III-01 Quản lý Doanh nghiệp (Round 7 — Post-seed Functional)

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation via Claude Code + Chrome DevTools MCP |
| **Ngày** | 2026-05-05 |
| **Loại test** | Functional (Round 7 — sau seed 5 DN + 3 HSPL) |
| **Round** | R7.DN.1 |
| **Tài liệu tham chiếu** | [Test cases](../../../../output/test-cases/doanh-nghiep/01-TC-quan-ly-dn-CRUD.md), [QA initial report](../../../../output/qa-reports/01-TC-DN-CRUD-qa-report-2026-05-05.md), [TC execution report](../Tcs-report/01-TC-DN-CRUD-execution-report-2026-05-05.md), NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`, SRS local `srs-fr-07-doanh-nghiep.md` |
| **Verification** | Cross-check NotebookLM (session `e3105c6d`) + local SRS lines — 3 bug invalid đã loại bỏ (auth-500, form-4-tab, Loại DN content) |

---

## Tổng hợp

Sau cross-check NotebookLM + local SRS line-by-line, còn **6 bug có SRS reference cụ thể** trong R7 functional execution.

> **Rule log bug:** Bug chỉ log khi có SRS reference cụ thể (`FR-X`, `BR-X`, `SCR-X row Y`, `Inputs row N`, `Error code`). Quan sát không map được clause SRS → KHÔNG log vào file bug — chuyển sang section "Note Observations".

### Severity breakdown

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 6    | 2        | 3     | 0      | 1     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|-------------------|-------|--------|
| BUG-DN-002 | Critical | P0 | UI Spec | TC-DN-UI-02, TC-045, 046, 047 | SCR-V.III-02 row#28 + Inputs row#19 (`file_dinh_kem`) | Field "File đính kèm" MISSING trong form Create | OPEN |
| BUG-DN-003 | Critical | P0 | Data Integrity | TC-064 | BR-DATA-04 + Inputs row#1 + line 654 | Mã DN seed cũ format `DN000001` không match BR-DATA-04 `DN-{TINH}-{SEQ}` | OPEN |
| BUG-DN-004 | Major | P1 | UI Spec | TC-DN-UI-01 | SCR-V.III-01 row#15 (line 386) | List view THIẾU cột Checkbox | OPEN |
| BUG-DN-006 | Major | P1 | Validation | TC-DN-019, 028, 029 | Inputs row#10/11/12 (`≥ 0`) + CHECK constraint line 576-578 | Form chấp nhận giá trị âm cho số lao động/doanh thu/nguồn vốn | OPEN |
| BUG-DN-008 | Major | P1 | Spec compliance | TC-DN-UI-01 | SCR-V.III-01 row#1 (line 372) | Breadcrumb chỉ 2 cấp ("Quản lý Doanh nghiệp") thay vì 3 cấp ("Trang chủ > Doanh nghiệp > Danh sách") | OPEN |
| BUG-DN-009 | Minor | P3 | UI Component | TC-DN-013 | SCR-V.III-02 row#23 (line 437) | Field SRS quote "checkbox + Phụ nữ làm chủ" → app dùng Switch + label "Nữ làm chủ" | OPEN |

---

## Bug Details

### BUG-DN-002 (Critical) — Field "File đính kèm" MISSING trong form

**SRS Ref**: 
- SCR-V.III-02 row#28 (line 442): `28 | content | File đính kèm | file-upload | file_dinh_kem | upload nhiều file | Luôn hiển thị`
- Inputs row#19 (line 108): `file_dinh_kem | structured | N | Upload nhiều file`

**Expected**: Form Create + Detail có field "File đính kèm" (multi-upload) hiển thị luôn.

**Actual**: Form CREATE và DETAIL **KHÔNG CÓ** field upload. Tất cả TC liên quan upload BLOCKED:
- TC-DN-045 (upload nhiều file) — BLOCKED
- TC-DN-046 (upload >5MB limit) — BLOCKED
- TC-DN-047 (upload `.exe` whitelist) — BLOCKED

**Evidence**: `screenshots-01-TC-DN-CRUD/03-form-create-error500.png` (full form snapshot không có upload component)

**Impact**: Không thể đính kèm hồ sơ scan, giấy tờ pháp lý. Spec compliance gap nghiêm trọng cho audit.

---

### BUG-DN-003 (Critical) — Mã DN seed cũ không match BR-DATA-04

**SRS Ref**:
- Inputs row#1 (line 90): `ma_doanh_nghiep | text | Y (auto) | Auto-gen: DN-{TINH}-{SEQ}`
- BR-DATA-04 (line 654): `Format: DN-{TINH}-{SEQ}`
- Line 387: `16 | table | Mã DN | table-column | DN-{TINH}-{SEQ}`

**Expected**: Tất cả DN có mã format `DN-{TINH}-{SEQ}` (vd `DN-HN-00001`).

**Actual**:
- 50 DN seed cũ dùng format `DN000001`, `DN000023`, `DN000049`... (sequential global, **KHÔNG có tỉnh code**, padding 6-digit)
- DN mới tạo qua UI dùng format `DN-HNI-0002`, `DN-AGG-0001`... (đúng BR-DATA-04, padding 4-digit per tỉnh)

**Note**: Padding (4 vs 6 digit) **không quy định trong SRS** (NotebookLM confirm) → không phải bug riêng. Bug chính là legacy seed format thiếu `{TINH}`.

**Evidence**:
- List view shows mixed format together
- `screenshots-01-TC-DN-CRUD/02-list-page-default.png` cho thấy 50 DN legacy `DN000XXX`
- `seed-DN-DNG-0001.png` cho thấy mã mới `DN-DNG-0001`

**Impact**: 
- 50 DN seed cũ vi phạm BR-DATA-04
- UX confusing: 2 format mã DN cùng tồn tại
- Search/filter "Mã DN" phải support cả 2 pattern
- Reporting/export inconsistent

**Fix area**: Migrate 50 DN seed cũ sang format `DN-{TINH}-{SEQ}` (BE migration script).

---

### BUG-DN-004 (Major) — List view thiếu cột Checkbox

**SRS Ref**: SCR-V.III-01 row#15 (line 386): `15 | table | Checkbox | checkbox | Chọn dòng | click → select | Luôn hiển thị`

**Expected**: Table list có cột Checkbox đầu tiên cho bulk select.

**Actual**: Table chỉ có 9 cột: Mã DN, Tên DN, MST, Quy mô, **Ngành nghề** (thừa, không trong SRS row#15-23), Địa chỉ, Số lần HT, Tổng chi phí, Hành động — KHÔNG có Checkbox.

**Evidence**: `screenshots-01-TC-DN-CRUD/02-list-page-default.png`

**Impact**: Không support bulk-select để xóa/export hàng loạt.

---

### BUG-DN-006 (Major) — Form chấp nhận giá trị âm cho số/tiền

**SRS Ref**:
- Inputs row#10 (line 99): `so_lao_dong | number | N | ≥ 0`
- Inputs row#11 (line 100): `doanh_thu_nam | number | N | ≥ 0`
- Inputs row#12 (line 101): `tong_nguon_von | number | N | ≥ 0`
- CHECK constraint line 576: `CHECK (so_lao_dong >= 0)`
- CHECK constraint line 577: `CHECK (so_lao_dong_nu >= 0 AND so_lao_dong_nu <= so_lao_dong)`
- CHECK constraint line 578: `CHECK (so_lao_dong_khuyet_tat >= 0 AND so_lao_dong_khuyet_tat <= so_lao_dong)`

**Expected**: Form reject giá trị âm cho 3 fields với error "≥ 0" hoặc message tương đương.

**Actual**: 
- Field Số lao động chấp nhận `-5` (UI không block)
- Field Doanh thu chấp nhận `-1000000`
- Field Tổng nguồn vốn chấp nhận `-50000000`
- Submit form chỉ chặn khi cross-field check fail (số nữ > số tổng), KHÔNG chặn vì giá trị âm

**Evidence**: TC-018/019/020 test session — values `-5`, `-1000000`, `-50000000` accepted in form state without error message.

**Impact**: BE có thể nhận giá trị âm, vi phạm CHECK constraint. Data integrity risk nếu BE không double-check.

**Fix area**: FE add validation `≥ 0` cho 3 fields với error message field-level. BE add CHECK constraint nếu chưa có.

---

### BUG-DN-008 (Major) — Breadcrumb thiếu cấp

**SRS Ref**: SCR-V.III-01 row#1 (line 372): `1 | breadcrumb | Breadcrumb | breadcrumb | "Trang chủ > Doanh nghiệp > Danh sách" | navigate | Luôn hiển thị`

**Expected**: Breadcrumb 3 cấp nguyên văn `"Trang chủ > Doanh nghiệp > Danh sách"`.

**Actual**: Breadcrumb chỉ "home > Quản lý Doanh nghiệp" (2 cấp + "home" icon thay "Trang chủ" text).

**Evidence**: `02-list-page-default.png`

**Impact**: Spec compliance gap. Navigation hierarchy không match SRS quote nguyên văn.

---

### BUG-DN-009 (Minor) — Field "Phụ nữ làm chủ" sai component + label

**SRS Ref**: SCR-V.III-02 row#23 (line 437): `23 | content | Phụ nữ làm chủ | checkbox | la_nu_lam_chu (NĐ55 Điều 4) | — | Luôn hiển thị`

**Expected**: 
- Component: **checkbox**
- Label: **"Phụ nữ làm chủ"** (đầy đủ chữ "Phụ")

**Actual**: 
- Component: Switch (toggle)
- Label: "Nữ làm chủ" (thiếu chữ "Phụ")

**Evidence**: Form Create snapshot — `uid=8_90 switch "Nữ làm chủ"`

**Impact**: 
- UI component diff (UX behavior gần tương đương)
- Label diff có thể gây confusion ngữ nghĩa: "Phụ nữ làm chủ" (DN do phụ nữ làm chủ — NĐ55 Điều 4) vs "Nữ làm chủ" (chỉ Nữ).
- NĐ55 Điều 4 quote chính xác "doanh nghiệp do phụ nữ làm chủ" (line 437 + line 570)

---

## Note section — Observations (không log bug — không có SRS reference cụ thể hoặc INVALID sau verify)

### Obs-1 (Critical operational) — `auth/refresh 500` force-logout user

**Finding**: 100% user bị logout khi mở form Thêm mới lần đầu sau login. Reproducible đầu mỗi session.
- Network: `POST /api/v1/auth/refresh [500]`
- UI: Toast "Lỗi máy chủ, vui lòng thử lại sau." + redirect `/login`

**Quyết định:** Không log bug. Đây là backend infrastructure issue + FE token-refresh logic — KHÔNG có SRS reference cụ thể quy định behavior auth-refresh. Tuy nhiên, đây là **production blocker** thực tế. Recommend BE review URGENT (báo riêng cho Tech Lead, không trong bug list).

### Obs-2 (Form CREATE collapsible — INVALID after verify)

**Initial finding**: Form Create dùng "collapsible sections" thay vì "4 tab".

**Verify (NotebookLM + SRS line 416-447)**: SRS quy định 4 tab nhưng Tab #2/3/4 có điều kiện "Chỉ khi xem chi tiết". Form **Create chỉ hiển thị Tab 1** (đúng spec). UI dùng collapsible sections **bên trong Tab 1** là layout choice — SRS không quy định Tab 1 phải flat hay grouping.

**Quyết định:** Không log bug. App đúng SRS — Tab #2/3/4 ẩn khi tạo mới, Tab 1 chứa đầy đủ 30 fields per row#5-30 spec.

### Obs-3 (Loại DN dropdown content — INVALID after verify)

**Initial finding**: Dropdown "Loại DN" hiện "Doanh nghiệp siêu nhỏ/nhỏ/vừa" thay vì TNHH/CP/DNTN...

**Verify (NotebookLM + SRS line 557)**: SRS Entity line 557 EXPLICITLY quote: `loai_dn_id | identifier | Y | FK → DANH_MUC(id) | | **Loại DN: siêu nhỏ/nhỏ/vừa (UC105)**`. UC105 dictionary chứa các mã SIEU_NHO, NHO, VUA.

**Quyết định:** Không log bug. App đúng SRS. Tester ban đầu nhầm semantic — "Loại DN" trong app này KHÔNG phải loại pháp lý mà là quy mô. Note: SRS có dấu hiệu redundant fields (loai_dn_id + quy_mo cùng SIEU_NHO/NHO/VUA enum) — flag BA, không phải app bug.

### Obs-4 (TC-015) — Wording ERR-DN-02 dài hơn SRS

App: "Mã số thuế đã tồn tại **trong hệ thống**"
SRS line 190: "Mã số thuế đã tồn tại"

App thêm " trong hệ thống" — không ảnh hưởng UX. Cùng nghĩa.

**Quyết định:** Không log bug. Wording diff không phải SRS verbatim required.

### Obs-5 (TC-021) — Wording WRN-DN-01 khác SRS đáng kể

App: `Quy mô "Nhỏ" không khớp với số liệu lao động/doanh thu/nguồn vốn (gợi ý: "Siêu nhỏ"). Bạn có muốn vẫn lưu không?`
SRS line 191: `Quy mô NHO không khớp với số liệu lao động/doanh thu. Vẫn lưu?`

Differences: NHO → "Nhỏ", thêm "/nguồn vốn", thêm gợi ý quy mô, "Vẫn lưu?" → "Bạn có muốn vẫn lưu không?". Button names: SRS [Vẫn lưu]/[Hủy] → app [Huỷ để sửa lại]/[Vẫn lưu quy mô đã chọn].

**Quyết định:** Không log bug. Functional behavior PASS, message wording diff acceptable.

### Obs-6 (TC-041) — Wording ERR-DN-03 khác SRS

App: "Doanh nghiệp đang có 2 vụ việc xử lý, không thể xoá"
SRS line 192: "Không thể xóa DN đang có vụ việc xử lý"

App thêm count "2", subject change. Cùng nghĩa.

**Quyết định:** Không log bug. Wording không phải SRS verbatim.

### Obs-7 (TC-090) — Fax max 20 chars validation không trong SRS

App reject fax > 20 chars: "Fax không được vượt quá 20 ký tự"
SRS Entity row#22 (line 562) không quote max length cho fax.

**Quyết định:** Không log bug. SRS Gap (G-FAX-MAXLEN) — flag BA confirm rule.

### Obs-8 (TC-018) — MST checksum 10/13 chars validation không trong SRS

App: "Mã số thuế không hợp lệ (sai checksum 10 ký tự)" / "Mã số thuế phải là 10 hoặc 13 chữ số"
SRS Inputs row#3 chỉ quote "Y, text, UNIQUE toàn hệ thống" — không quote checksum hay length.

**Quyết định:** Không log bug. SRS Gap (G-MST-CHECKSUM) — feature đúng nghiệp vụ VN, recommend SRS update.

### Obs-9 (TC-070) — BE chỉ check VV trước khi xóa DN

App: DELETE thành công cho DN-HCM-0001 dù DN có 3 HSPL liên kết. Chỉ check VV.
NotebookLM confirm: "Quy trình xóa mềm theo SRS chỉ yêu cầu kiểm tra DN không có vụ việc đang xử lý".

**Quyết định:** Không log bug. App đúng SRS. SRS Gap G8 (cascade HSPL/HSCT khi xóa DN) — flag BA.

### Obs-10 (Network) — VV tab + combobox filter conflict

Tab "Hoàn thành" click 1 lần → URL đổi `?tab=HOAN_THANH` nhưng list vẫn show TẤT CẢ. Click 2 lần thì list mới filter đúng. Combobox Trạng thái không override tab filter.

**Quyết định:** Không log bug trong scope DN. Đây là bug module Vụ việc (FR-VII-V2). Note để BA module VV review.

### Obs-11 (Detail Form) — Form Edit không có view-mode toggle

Form Detail của DN luôn ở edit mode — fields editable trực tiếp + nút [Lưu] disabled cho đến khi modify. SRS không quy định separate view-mode.

**Quyết định:** Không log bug. UX choice acceptable.

### Obs-12 (Update Confirm) — Diff dialog UX bonus

Modal "Xác nhận thay đổi" hiện bảng Trường/Cũ/Mới trước khi save update — feature SRS không quote.

**Quyết định:** Không log bug — đây là **positive UX bonus**.

---

## Phụ lục — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass) |
| API base | `/api/v1/` |
| Frontend | React + Vite + Ant Design |
| Auth | JWT memory store + httpOnly cookie + OTP email |
| Tool test | Chrome DevTools MCP (headless) |
| User | cb_nv_tw_01, cb_nv_bn_01, cb_nv_dp_01 |

---

## Verification trail (loại bug invalid)

| Bug ID gốc | Verdict | Lý do loại |
|------------|---------|------------|
| ~~BUG-DN-001 (auth refresh 500)~~ | INVALID rule | Không có SRS reference cụ thể — moved to Obs-1 |
| ~~BUG-DN-005 (Form 4-tab vs collapsible)~~ | INVALID per SRS | NotebookLM + SRS xác nhận: Tab #2/3/4 có điều kiện "Chỉ khi xem chi tiết". Form Create chỉ Tab 1 đúng spec — moved to Obs-2 |
| ~~BUG-DN-007 (Loại DN content sai)~~ | INVALID per SRS | SRS line 557 EXPLICITLY quote UC105 = "siêu nhỏ/nhỏ/vừa" — app đúng spec — moved to Obs-3 |

---

*Bug report generated 2026-05-05 | R7.DN.1 | QA Automation via Claude Code*
*Verified against NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + local SRS `srs-fr-07-doanh-nghiep.md`*
