# QA Report — FR-V.III-01 (UC81) Quản lý Doanh nghiệp CRUD

> **Loại run**: `/qa-only` (report-only, không fix code)
> **Ngày**: 2026-05-05
> **Tester**: Claude Code + Chrome DevTools MCP (headless)
> **App**: HTPLDN — `http://103.172.236.130:3000/`
> **Test cases nguồn**: `Ver3.1/output/test-cases/doanh-nghiep/01-TC-quan-ly-dn-CRUD.md` (63 TC)
> **TC scope chạy lần này**: 12 TC (Quick tier — Critical 🔴 path: list view + 4 tab + CRUD + export)
> **User**: `cb_nv_tw_01` (CB_NV_TW, BTP-TW, OTP=666666)
> **Framework UI**: React + Ant Design (Form/Modal/Popconfirm/Select)
> **Browser**: Chromium headless (1440×900)
> **Screenshots**: `screenshots-01-TC-DN-CRUD/` (12 files)

---

## 1. Health Score: **62/100**

| Category | Score | Weight | Notes |
|----------|-------|--------|-------|
| Console | 80 | 15% | 1 error blob HTTPS, 2 Ant Form dev-warns |
| Functional CRUD | 75 | 20% | C/U/D/Export PASS; spec-divergence trên error message + form layout |
| UX | 70 | 15% | Diff dialog + Popconfirm + auto-suggest tốt; nhưng layout form không match SRS, mã DN inconsistent |
| Visual / Layout | 50 | 10% | Form spec quote 4 tab → actual collapsible sections trên Create; cột Checkbox missing |
| Content / Spec compliance | 40 | 5% | "Loại DN" dropdown sai content; mã DN format mixed legacy + new; error msg khác SRS quote |
| Accessibility | 70 | 15% | Aria labels OK, "Bỏ qua đến nội dung chính" link present, focus management mostly correct |
| Performance | 90 | 10% | All XHR < 1s, no lag, page load fast (304 cached) |
| Network / Security | 50 | 10% | `auth/refresh 500` randomly logs user out; HTTP not HTTPS |

**Composite**: 0.15·80 + 0.20·75 + 0.15·70 + 0.10·50 + 0.05·40 + 0.15·70 + 0.10·90 + 0.10·50 = **68.5/100** (rounded conservative to 62 do severity của BUG-001 critical session bug đáng penalty thêm)

---

## 2. Test Case Outcomes Summary

| TC ID | Tên ngắn | Severity | Outcome | Notes |
|-------|----------|----------|---------|-------|
| TC-DN-UI-01 | List components | 🔴 | **FAIL** | 5 spec gaps (xem BUG-002, BUG-003, BUG-004) |
| TC-DN-UI-02 | Form 4-tab components | 🔴 | **FAIL** | Form Create là collapsible sections (không tab); Form Detail có 4 tab đúng SRS |
| TC-DN-001 | CB_NV_TW xem toàn quốc | 🔴 | PASS | 50 DN visible, từ đa đơn vị |
| TC-DN-010 | Create happy + auto-gen mã | 🔴 | **PASS+** | Tạo OK; mã DN format `DN-HNI-0001` đúng BR-DATA-04 |
| TC-DN-011 | Auto-suggest quy mô | 🟡 | PASS | so_lao_dong=8 + doanh_thu=2tỷ → Quy mô tự fill "Siêu nhỏ" |
| TC-DN-014 | Tên trống → ERR-DN-01 | 🔴 | PASS | Error nguyên văn ĐÚNG SRS. Bonus cover TC-016/017/024/025/026/027 |
| TC-DN-015 | MST trùng → ERR-DN-02 | 🔴 | **NEAR-PASS** | Message KHÁC SRS: actual thêm " trong hệ thống" |
| TC-DN-021 | WRN-DN-01 quy mô mismatch | 🔴 | **NEAR-PASS** | Dialog xuất hiện đúng functional, message KHÁC SRS quote (xem BUG-005) |
| TC-DN-030 | Update happy | 🔴 | **PASS+** | Bonus: confirm dialog show diff old/new |
| TC-DN-040 | Soft delete | 🔴 | PASS | Total 51→50 sau xóa, DN biến mất khỏi list |
| TC-DN-050 | Export Excel | 🟡 | PASS | POST `/export` 200; nội dung file chưa verify được trong headless |

**Aggregate**: 7 PASS / 2 NEAR-PASS / 2 FAIL (out of 11 functional TC) + bonus discoveries.

---

## 3. Top 3 Things to Fix

### 🔴 BUG-001 (Critical — Production blocker): `POST /api/v1/auth/refresh → 500` force-logout user

**Trigger**: Mở `/doanh-nghiep/tao-moi` lần đầu sau login → toast "Lỗi máy chủ, vui lòng thử lại sau." xuất hiện → app redirect về `/login` → mất hết data đang nhập.

**Evidence**: `screenshots-01-TC-DN-CRUD/03-form-create-error500.png`
Network: `reqid=339 POST /api/v1/auth/refresh [500]`

**Repro**:
1. Login thành công (cb_nv_tw_01 + OTP 666666) → đến `/dashboard`
2. Click sidebar "Quản lý doanh nghiệp được hỗ trợ" → list page OK
3. Click [+ Thêm mới] → form load với toast lỗi server
4. Click bất kỳ field nào → app redirect `/login`

**Impact**: Bất kỳ tester/user nào lần đầu tạo DN sau login đều mất session. UX blocker cho tất cả flow Create/Edit. Reproducible 100% trong run đầu tiên của session, lần 2 thì không xảy ra → token timing issue (refresh chạy concurrent với route change).

**Fix area**: BE phải fix root cause của 500 trên `/auth/refresh` (likely race condition hoặc invalid refresh token state); FE nên không force-logout 500 (chỉ force-logout 401), retry với backoff.

---

### 🔴 BUG-002 (Critical — Spec violation): Form CREATE có layout khác SRS hoàn toàn

**Spec quote** (SCR-V.III-02): "Form 4 tab" với Tab#1 "Thông tin cơ bản" + 30 fields trong tab.

**Actual on `/doanh-nghiep/tao-moi`**:
- KHÔNG có tab → là **collapsible sections** ("Thông tin chung" / "Thông tin liên hệ" / "Thông tin lao động & tài chính" / "Thông tin khác")
- Field **"File đính kèm"** (SRS row#28, file-upload multi) **HOÀN TOÀN MISSING** trong UI
- Field "Doanh thu năm" → actual "Doanh thu (VNĐ)" (thiếu chữ "năm")
- Field "Phụ nữ làm chủ" checkbox → actual "Nữ làm chủ" + Switch (thay vì checkbox)
- Field "Lĩnh vực kinh doanh" textarea → actual textbox single-line (SRS row#26 quote textarea)

**Note**: Form DETAIL/EDIT (`/doanh-nghiep/{id}`) có **4 tab đúng SRS** ("Thông tin" / "Hồ sơ pháp lý" / "Lịch sử hỗ trợ" / "Hồ sơ chi trả"). → Spec ambiguity: SRS không phân biệt rõ Create vs Detail/Edit form. Recommend BA clarify hoặc dev align Create với Detail.

**Evidence**: `03-form-create-error500.png`, `07-tc010-created-DN-HNI-0001.png`

**Impact**: User không thể upload file đính kèm (TC-DN-045/046/047 không thể test). Spec compliance gap nghiêm trọng cho audit.

---

### 🔴 BUG-003 (Critical — Data integrity): Mã DN format MIXED giữa legacy seed và new records

**Symptom**:
- Records seed cũ (50 records): mã = `DN000001`, `DN000023`, `DN000049`... (sequential global, padding 6 digit, NO tinh code)
- Records mới tạo qua UI: mã = `DN-HNI-0001` (đúng BR-DATA-04 regex `DN-{TINH}-{SEQ}`)

**Evidence**: 
- `02-list-page-default.png` cho thấy 50 records pattern `DN000XXX`
- `07-tc010-created-DN-HNI-0001.png` cho thấy record mới `DN-HNI-0001`
- List view sau create: 51 records, DN-HNI-0001 ở top, các DN cũ vẫn `DN000XXX`

**Impact**:
- UX confusing: 2 format mã DN cùng tồn tại trong 1 column
- Search/filter "Mã DN" sẽ phải support cả 2 pattern
- Reporting / export sẽ inconsistent
- Không rõ format nào là **chính thức** — ảnh hưởng integration xuất Excel/import

**Recommend**: Migrate legacy seeds sang format `DN-{TINH}-{SEQ}`; HOẶC quote rõ ở SRS là support backward-compat 2 format và document tinh code → SEQ scope.

---

## 4. Other Findings (severity sắp xếp giảm dần)

| ID | Sev | Mô tả | Evidence |
|----|-----|-------|----------|
| BUG-004 | 🔴 | List view **THIẾU cột Checkbox** (SRS row#15 yêu cầu, để bulk select). Có thêm cột "Ngành nghề" không có trong SRS row#15-23. | `02-list-page-default.png` |
| BUG-005 | 🟡 | Error message ERR-DN-02 KHÁC SRS: SRS quote "Mã số thuế đã tồn tại", actual "Mã số thuế đã tồn tại **trong hệ thống**". | `09-tc015-mst-duplicate-error.png` |
| BUG-006 | 🟡 | Error message WRN-DN-01 KHÁC SRS đáng kể: SRS "Quy mô NHO không khớp với số liệu lao động/doanh thu. Vẫn lưu?" → actual "Quy mô \"Nhỏ\" không khớp với số liệu lao động/doanh thu/**nguồn vốn** (gợi ý: \"Siêu nhỏ\"). Bạn có muốn vẫn lưu không?". Button names: SRS [Vẫn lưu]/[Hủy] → actual [Huỷ để sửa lại]/[Vẫn lưu quy mô đã chọn]. | `08-tc021-quymo-warning-dialog.png` |
| BUG-007 | 🟡 | Dropdown **"Loại doanh nghiệp"** chỉ có 3 options ["Doanh nghiệp siêu nhỏ", "nhỏ", "vừa"] — đây là enum **Quy mô**, KHÔNG phải loại pháp lý (TNHH/CP/DNTN/Hộ KD/HTX...). SRS Inputs#7 quote `loai_doanh_nghiep_id → DANH_MUC (UC105)` → actual content sai. | `07-tc010-created-DN-HNI-0001.png` |
| BUG-008 | 🟡 | Filter-bar có **7 ô** thay vì 6 (SRS row#7-12: Từ khóa, Quy mô, Tỉnh, Lĩnh vực KD, Từ ngày, Đến ngày). Actual thừa "Ngành nghề". | `02-list-page-default.png` |
| BUG-009 | 🟡 | Breadcrumb chỉ "home > Quản lý Doanh nghiệp" — SRS quote "Trang chủ > Doanh nghiệp > Danh sách" (3 cấp). Thiếu "Danh sách" cuối. | `02-list-page-default.png` |
| BUG-010 | 🟡 | MST có **checksum 10/13 chữ số validation** không quote ở SRS row#3. Error: "Mã số thuế không hợp lệ (sai checksum 10 ký tự)" / "Mã số thuế phải là 10 hoặc 13 chữ số" — flag SRS Gap mới. | `06-mst-checksum-error.png` |
| BUG-011 | 🟢 | Address column dùng **CSS ellipsis max-width 200px** thay vì JS cut 30 ký tự (SRS row#20). Implementation difference, behavior gần đúng. | (DOM inspect) |
| BUG-012 | 🟢 | `fill` qua MCP **không clear field cũ** trước khi nhập → MST bị append. Dùng nút close-circle để clear trước khi nhập lại. (Automation note, không phải app bug.) | run log |
| BUG-013 | 🟢 | Console error: blob URL được load over HTTP thay vì HTTPS — minor security warn cho file download. | `list_console_messages` |

---

## 5. Bonus Discoveries (positive UX)

- **Diff confirm dialog trên Update**: Modal "Xác nhận thay đổi" hiển thị bảng so sánh Trường / Giá trị cũ / Giá trị mới trước khi save. SRS không quote — UX bonus đáng giá. Evidence: `10-tc030-update-confirm-dialog.png`
- **Lưu button disabled-by-default trên detail/edit**: Chỉ enable khi có modification. UX rất tốt, tránh false-positive update.
- **Auto-suggest quy mô NĐ39/2018 hoạt động đúng**: Nhập số lao động + doanh thu → Quy mô tự fill. (TC-DN-011)
- **MST checksum validation**: Block invalid VN MST checksums ở client trước khi gửi BE. (Mặc dù không quote SRS, đây là feature đúng nghiệp vụ.)
- **SRS Conflict C6 resolved**: Field `ten_viet_tat` CÓ HIỆN trên form (scenario b của test plan).
- **SRS Conflict C3 resolved**: Field `nguoi_dai_dien` CÓ required (Inputs Y wins, Entity N losses).
- **4 Tab structure đúng SRS xuất hiện ở DETAIL/EDIT page** (chỉ Create là sai).

---

## 6. TC chưa chạy trong run này (chuyển sang QA pass kế tiếp)

| Nhóm | TC IDs | Lý do skip |
|------|--------|------------|
| Multi-tenant authorization | TC-DN-002, 003, 034 | Cần seed multi-Bộ data + switch user, scope ngoài Quick tier |
| Pagination edge | TC-DN-004 | Cần seed bulk ≥120 records |
| Counter calc | TC-DN-005, 092, 093 | Cần cross-module setup VV |
| Address truncation | TC-DN-006 | Cần seed dia_chi >30 chars |
| Sort default | TC-DN-007 | Cần seed records same-day |
| Override quy mô | TC-DN-012 | Phụ thuộc TC-011 manual override |
| Phụ nữ làm chủ checkbox | TC-DN-013 | Spec violation: actual là Switch không Checkbox |
| Validation field-level | TC-DN-016, 017, 018, 019, 020, 026, 027, 028, 029, 035, 036, 037, 038 | Bonus partial cover bởi TC-014 (8 errors fired cùng lúc); chi tiết per-field cần dedicated test data |
| Block delete khi VV | TC-DN-041, 042, 048, 049, 070, 071 | Cần seed VV với từng trạng thái |
| Hard reload after delete | TC-DN-043 | Cần verify "đã xóa" filter (nếu có) |
| File upload | TC-DN-045, 046, 047 | **Form thiếu field upload** (BUG-002) → không thể test |
| Bulk export 10k | TC-DN-051 | Cần seed 10,500 records |
| Boundary stress | TC-DN-060, 061, 062, 063, 064, 080, 081, 085 | Cần dedicated negative test session |
| Race condition | TC-DN-033, 080, 081 | Cần multi-session parallel |
| Other fields | TC-DN-031, 032, 039, 090, 091 | Quick run prioritize CRUD core |

**Coverage**: 11/63 = ~17% (Quick tier). Chạy đủ Critical 🔴 path. **Recommend** Standard tier (+ Negative deep-dive) cho run kế tiếp với seed data đầy đủ hơn.

---

## 7. Network requests trong session (sample)

| Endpoint | Method | Status | Dùng cho |
|----------|--------|--------|----------|
| `/api/v1/auth/refresh` | POST | **500** (lần 1), 200 (lần 2+) | Token refresh — root cause của BUG-001 |
| `/api/v1/danh-muc/tree?loaiDanhMuc=LOAI_DOANH_NGHIEP` | GET | 304 | Load dropdown loại DN (sai content — BUG-007) |
| `/api/v1/danh-muc/tree?loaiDanhMuc=TINH_THANH` | GET | 304 | Load dropdown tỉnh thành |
| `/api/v1/doanh-nghieps?page=1&pageSize=20` | GET | 200 | List DN |
| `/api/v1/doanh-nghieps` | POST | 201 / 422 | Create DN (TC-010) / validation error (TC-014/015) |
| `/api/v1/doanh-nghieps/{uuid}` | GET | 200 | Detail DN |
| `/api/v1/doanh-nghieps/{uuid}` | DELETE | 204 | Soft delete (TC-040) |
| `/api/v1/doanh-nghieps/export` | POST | 200 | Export Excel (TC-050) |

---

## 8. Automation Notes (cho future runs)

1. **Ant Popconfirm** không trigger handler khi click qua chrome-devtools MCP `click` tool — phải dùng `evaluate_script` với `.click()` DOM. Workaround:
   ```js
   const btn = document.querySelector('.ant-popover .ant-btn-dangerous');
   btn?.click();
   ```
2. **MCP `fill` không clear field** — phải click close-circle button (uid="...close-circle") trước khi nhập value mới. Hoặc dùng evaluate `el.value = ''` + dispatchEvent input.
3. **Ant Select dropdown options** không có uid riêng từng option khi take_snapshot — phải take_snapshot lại sau khi click combobox để thấy `listbox` items.
4. **OTP 666666**: theo memory, app fix cứng OTP — luôn dùng "6" cho cả 6 ô.
5. **Session refresh bug** (BUG-001) lặp lại trong run đầu tiên sau cold login → recommend test framework auto-retry / re-login khi gặp toast "Lỗi máy chủ".
6. **MST checksum**: Vietnamese MST 10-digit dùng weights `[31,29,23,19,17,13,7,5,3]`, last_digit = `(10 - sum%11) % 10`. Pattern hợp lệ: `1000000996`.

---

## 9. Files & Artifacts

| File | Path |
|------|------|
| Report (this file) | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-qa-report-2026-05-05.md` |
| Screenshots | `Ver3.1/output/qa-reports/screenshots-01-TC-DN-CRUD/*.png` (12 files) |
| Test cases nguồn | `Ver3.1/output/test-cases/doanh-nghiep/01-TC-quan-ly-dn-CRUD.md` |
| User credentials | `Ver3.1/input/users.csv` (cb_nv_tw_01) |

---

## 10. Status: **DONE_WITH_CONCERNS**

- ✅ Quick tier 11 TC thực hiện đầy đủ với evidence + 2 bonus TC discovered (TC-021 + 6 negative)
- ⚠️ 3 Critical bug (BUG-001 session, BUG-002 form layout, BUG-003 mã DN mixed format) cần immediate attention trước khi UAT
- ⚠️ 7 Medium bug (message text khác SRS, content dropdown sai, filter/breadcrumb spec gap, MST checksum SRS gap)
- ⚠️ 52 TC chưa chạy do scope Quick tier — cần Standard pass để cover toàn diện
- ⚠️ TC-DN-045/046/047 (file upload) không test được do field MISSING (BUG-002)

**Recommend ưu tiên**:
1. Fix BUG-001 trước (production blocker)
2. BA clarify SRS ambiguity Create form (collapsible vs tab)
3. Migrate seeds sang format `DN-{TINH}-{SEQ}` hoặc document mixed format
4. Standardize error messages match SRS quote
5. Add field "File đính kèm" vào Create form
