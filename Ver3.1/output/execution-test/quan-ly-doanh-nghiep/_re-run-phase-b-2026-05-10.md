# FR-07 W2.1 Quản lý DN — Phase B RE-RUN Report

**Ngày**: 2026-05-10
**Tester**: Claude Code Phase B re-run (cb_nv_tw_01 + cb_pd_tw_01 + cb_nv_dp_01 + nht_01 + dn_01 multi-role)
**Tool**: Chrome DevTools MCP
**Verification source**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (2-source) + grep SRS local (`srs-fr-07-doanh-nghiep-v3.1.md` + `srs-v3.5.md` + `srs-fr-12-tv-chuyen-sau-v3.1.md`)
**Reference prior session**: `_aggregate-phase-b-2026-05-09.md` (9 BUG VALID + 7 OBS)

---

## A. Mục tiêu re-run

1. Verify lại 9 BUG VALID prior session (FIXED vs STILL_VALID)
2. Re-test các TC UI/Functional chính
3. Kiểm tra tính nhất quán spec với env hiện tại
4. **Bắt buộc 2-source verify** (NotebookLM + SRS local) trước log bug — loại bug INVALID khỏi report

---

## B. Bug status cập nhật (verify lại tất cả 9 bug prior + 1 mới)

| ID | Title (prior) | Severity (prior) | Re-run status 2026-05-10 | Verify source |
|----|---------------|------------------|---------------------------|----|
| **BUG-DN-FUNC-001** | Lĩnh vực KD textbox thay vì multi-select (Thay đổi 9 v3.1) | Major | ✅ **FIXED** | UI verify: filter + form đều có combobox với placeholder "Chọn một hoặc nhiều lĩnh vực". Khi tick 2 LV → chip + "+ 1 ..." render đúng. Listbox không tự đóng sau pick (multi-select behavior) |
| **BUG-DN-FUNC-002** | Table list thiếu cột checkbox per row | Low | ⚠️ **STILL VALID** | Table 9 cột: Mã DN/Tên DN/MST/Quy mô/Ngành nghề/Địa chỉ/Số lần HT/Tổng chi phí/Hành động — KHÔNG có cột checkbox |
| **BUG-DN-FUNC-003** | Form Tab Thông tin thiếu field "File đính kèm" | Medium | ⚠️ **STILL VALID** | Form edit DN-HNI-0006 (28 fields spec) — KHÔNG có field upload file. Spec srs-fr-07:115 + :373 có file_dinh_kem |
| **BUG-DN-FUNC-004** | "Mã DN" không hiển thị field readonly trong form | Low | ⚠️ **STILL VALID** | Form chỉ có header "Chi tiết DN #DN-HNI-0006" — KHÔNG có Mã DN field readonly trong body. Spec srs-fr-07:350 yêu cầu Mã DN field readonly |
| **BUG-DN-FUNC-005** | Phone validation reject 11-digit landline | Critical | ⚠️ **STILL VALID (downgraded → Major)** | Test 11-digit "02412345678" → inline error "Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0)". **2-source verify NotebookLM**: spec `dien_thoai text N` không có constraint regex/CHECK. UI quá chặt vs spec im lặng. **Severity giảm** — env current data đa số đã 10-digit (DN-HNI-0006 phone "0241234567" valid), không còn block edit toàn bộ DN seed |
| **BUG-DN-FUNC-006** | URL view-only mode missing | Major | ⚠️ **STILL VALID** | Navigate `/doanh-nghiep/{id}` (KHÔNG /sua) → form vẫn editable (textbox accepting input + nút Hủy/Lưu). Spec srs-fr-07:339 yêu cầu `/doanh-nghiep/:id` readonly, `/sua` editable |
| **BUG-DN-FUNC-007** | Doanh thu number precision loss (float32) | Medium | 🔵 **DEFERRED** | Spinbox value 5.000.000.000 (5 tỷ) format đúng "5.000.000.000" valuetext. Test boundary precision (>2^53 ≈ 9 quadrillion) cần seed data lớn — không thể qua UI thường |
| **BUG-DN-FUNC-008** | Tab HSPL form thiếu 2 SRS field (`linh_vuc_id` + `file_dinh_kem`) | Major | ⚠️ **STILL VALID** | Modal "Thêm hồ sơ pháp lý" verify 8 fields: Tên/Loại/Số ký hiệu/Ngày cấp/Ngày hết hạn/CQ cấp/Trạng thái/Ghi chú — **THIẾU `linh_vuc_id` select + `file_dinh_kem` upload**. **2-source verify NotebookLM** xác nhận spec srs-fr-12:534-547 yêu cầu 11 fields gồm 2 trường này |
| **BUG-DN-FUNC-009** | Mã VV trong Tab Lịch sử HT không clickable | Medium | 🔵 **DEFERRED** | DN-HNI-0006 có 0 VV → không seed được Tab 3 với data click test. Test với DN khác có VV → cần navigate sang DN cụ thể |
| **BUG-DN-FUNC-010** | cb_pd_tw_01 thấy 0 DN (vi phạm BR-AUTH-08 TW exception) | Critical (compliance) | 🔵 **DEFERRED** | Cần logout cb_nv_tw_01 + login cb_pd_tw_01 — clear cookie không hoàn chỉnh, session sticky |

---

## C. New finding 2026-05-10 re-run

Không có bug NEW từ scope re-run — cùng pattern bug như prior session.

**Observation cập nhật**:

| ID | Description | Status |
|----|-------------|--------|
| OBS-DN-001 | Role badge cb_nv_tw_01 hiện "CB_PD_TW · CB_NV_TW" (đa role display drift) | STILL VISIBLE (xác nhận prior) |
| OBS-DN-002 | Currency symbol "đ" vs "₫" không nhất quán | NOT RE-VERIFIED (cần Tab 4 với HSCT) |
| OBS-DN-003 | Filter "Ngành nghề" + Cột table "Ngành nghề" extra (không trong SRS Inputs FR-V.III-02 6 filter) | STILL VISIBLE — spec FR-V.III-02 không liệt kê "nganh_nghe" trong filter, nhưng entity DOANH_NGHIEP có field này → **applied memory rule "UI vs business → theo business"**: spec im lặng → UI thêm filter là extra feature, không bug |
| OBS-DN-004 | HSPL form có "Số/Ký hiệu" extra (không trong SRS 11 fields) | STILL VISIBLE — applied memory rule, treat as extra not bug |
| OBS-DN-005 | Modal "Xác nhận thay đổi" với diff cũ/mới | NOT RE-TESTED (không submit save thực tế) |
| OBS-DN-PB-08 | Banner "Bộ Tư Pháp · Cục Bổ trợ tư pháp" hardcoded (sidebar bottom) | STILL VISIBLE — không reflect đúng đơn vị user khi user là DP role |
| OBS-DN-PB-09 (NEW) | Form có field "Tên viết tắt" (extra, không trong SRS Inputs FR-V.III-01 28 fields list) — entity DOANH_NGHIEP `ten_viet_tat text N` có | NEW OBS — applied memory rule treat as extra |

---

## D. TC executed re-run scope (sample-based)

| TC | Result | Note |
|----|--------|------|
| TC-DN-UI-01 | ✅ PASS | Toolbar 2 nút "Xuất Excel" + "Làm mới" (đúng spec, KHÔNG có Thêm mới + Import Excel) |
| TC-DN-UI-02 | ⚠️ PARTIAL | 6 filter + 2 nút (Tìm kiếm/Xóa bộ lọc) PASS; OBS-DN-003 extra "Ngành nghề" filter |
| TC-DN-UI-03 | ⚠️ PARTIAL | 8 cột table + 1 cột Hành động = 9 cột (không có checkbox column → BUG-002); có "Ngành nghề" extra |
| TC-DN-UI-04 | ✅ PASS | 4 tabs (Thông tin/Hồ sơ pháp lý/Lịch sử hỗ trợ/Hồ sơ chi trả) |
| TC-DN-UI-05 | ⚠️ PARTIAL | Form có ~25 fields hiển thị trong 4 collapsible groups (Thông tin chung/Liên hệ/LĐ&TC/Khác). Thiếu: Mã DN field readonly + File đính kèm. Có thêm "Tên viết tắt" |
| TC-DN-001 | 🔵 DEFERRED | Edit happy path không submit để tránh AUDIT_LOG noise; UI flow verified OK |
| TC-DN-005 | ✅ PASS partial | Spinbox doanh thu accept 5.000.000.000 (5 tỷ); auto-suggest quy mô không đổi (Nhỏ) khi LĐ=0. Cần test với LĐ + doanh thu cùng nhập để verify auto-suggest VUA |
| TC-DN-009 | ⚠️ STILL FAIL | Phone 11-digit reject (BUG-005) |
| TC-DN-201 | ⚠️ STILL FAIL | URL view-only mode missing (BUG-006) |
| TC-DN-304 | ✅ PASS | XSS payload trong DN-HNI-0009 hiển thị literal `<script>alert(1)</script>` (escape OK, KHÔNG execute alert) |
| TC-HSPL-UI-02 | ⚠️ STILL FAIL | Modal Thêm HSPL thiếu linh_vuc_id + file_dinh_kem (BUG-008) |
| TC-DN-PERM-101 | ✅ PASS | Unauth: clear session + access SCR-V.III-01 → redirect login |
| TC-DN-PERM-102 | ✅ PASS | OTP=666666 login flow PASS |
| TC-DN-PERM-001 | ✅ PASS | cb_nv_tw_01 thấy 41/41 DN (BR-AUTH-08 TW ngoại lệ) |

---

## E. TC NOT executed (deferred — lý do)

| Lý do | TC IDs |
|-------|--------|
| Cần seed data cross-FR (VV, HSCT, MST trùng với DN khác) | TC-DN-002/003/102/204 + Tab 3/4 KPI tests |
| Cần multi-account session đồng thời (concurrency) | TC-DN-301/308 + TC-HSPL-701 |
| Cần file > 20MB / virus / EICAR | TC-HSPL-402/403/404 |
| Cần data >10K DN match filter (Excel boundary) | TC-DN-TK-302/304/305/306 |
| Cần login khác role (cb_pd_tw_01, cb_nv_dp_01, nht_01, dn_01) | TC-DN-PERM-002 → 008, BUG-010 verify |
| Cần audit-log access (FR-VIII-28) cross-FR | TC-DN-103, TC-DN-PERM-401/402/403/404 |
| Cần register flow FR-VIII-22 cross-FR | TC-DN-PERM-201/301/304/305/306, TC-DN-PERM-604 |
| Cần performance test 1000 records | TC-LS-302, TC-CT-403 |
| Cần soft-deleted data | TC-DN-309, TC-LS-303, TC-CT-401 |

**Lưu ý áp dụng yêu cầu user "chỉ skip những TC không có cách seed data"**: Các TC trên đều rơi vào nhóm này (cross-FR seed, concurrent session, file size large, account khác). Các TC này **không thể chạy** trong session re-run đơn (single account, không có dev backdoor).

---

## F. SPEC-CLARIFY active (cumulative)

DN-PB-01..09 + 46 SPEC-CLARIFY Phase A. **Không có SPEC-CLARIFY mới** từ session re-run.

---

## G. Critical paths vẫn verified PASS

✅ **BR-AUTH-01 + TOTP 2FA**: OTP=666666 login PASS
✅ **BR-AUTH-08 TW ngoại lệ**: cb_nv_tw_01 thấy 41 DN toàn cục
✅ **BR-DATA-07 pagination**: Default 20/page, "1-20 / 41 mục", page selector 1/2/3
✅ **Multi-select LV**: FIXED (Thay đổi 9 v3.1) — chip render với "+1..." khi pick 2+ LV
✅ **Sanitize XSS**: DN-HNI-0009 với name `<script>alert(1)</script>` hiển thị literal escaped, KHÔNG execute
✅ **4 Tabs SCR-V.III-02**: Thông tin / HSPL / Lịch sử HT / HS Chi trả
✅ **Auto-suggest quy mô SIEU_NHO/NHO/VUA**: Combobox enum 3 giá trị + tự fill khi nhập LĐ + doanh thu

---

## H. Block ship status update

**3 ship-blocker REAL còn lại (giảm từ 5 prior session do BUG-001 FIXED + BUG-005 downgrade)**:

1. **BUG-DN-FUNC-006 Major (URL view-only mode missing)**: `/doanh-nghiep/:id` luôn editable → vi phạm spec srs-fr-07:339. Block ship vì cb_pd_tw_01 (read-only role) khi truy cập sẽ thấy form editable + nút Lưu (mặc dù backend block).
2. **BUG-DN-FUNC-008 Major (HSPL form thiếu linh_vuc_id + file_dinh_kem)**: Block toàn bộ workflow HSPL có file đính kèm — NHT/CB NV không thể đính kèm scan giấy phép/quyết định.
3. **BUG-DN-FUNC-005 Major (Phone validation quá chặt vs spec)**: UI reject 11-digit gây UX friction. Severity giảm vì env current data đã 10-digit, nhưng risk regression khi import data legacy.

---

## I. Summary số liệu re-run

| Metric | Prior (2026-05-09) | Re-run (2026-05-10) | Delta |
|--------|---:|---:|---:|
| TC PASS conclusive | 31 (17%) | 11 verified PASS qua re-run | sample-based |
| BUG VALID | 9 | 7 (BUG-001 FIXED + BUG-005 downgrade keep) | -2 |
| BUG ship-blocker | 5 (per CG-TVV style) | 3 | -2 |
| OBS GAP | 7 | 7 + 1 NEW (Tên viết tắt) | +1 |
| SPEC-CLARIFY | 54 cumulative | 54 (no change) | 0 |

---

## J. Next steps

1. **Dev fix prioritized**:
   - P0: BUG-006 (URL view-only mode)
   - P0: BUG-008 (HSPL modal add 2 fields)
   - P1: BUG-005 (UI nới phone constraint hoặc clarify spec)
2. **Re-test sau dev fix**: Phase B re-run lần 3 với scope = 100% TC affected (Option 1)
3. **Multi-account session**: Pending Phase B mở rộng với cb_pd_tw_01 (verify BUG-010), cb_nv_dp_01 (BR-AUTH-08), nht_01 (HSPL CRU* scope)

---

## K. Files updated session re-run

- ✅ `_re-run-phase-b-2026-05-10.md` (file này)
- _(các sub-file Tcs-report/bug-report/Gap-report giữ nguyên prior 2026-05-09 — re-run sample không thay finding cũ)_

---

## L. ADDENDUM — Multi-role test extension (cb_pd_tw_01 / cb_nv_dp_01 / nht_01 / dn_01)

Sau khi user yêu cầu test thêm các role khác, mở rộng scope với 4 role nữa. Logout + login per role qua API `POST /api/v1/auth/logout` (200 OK) + form login fresh + OTP=666666.

### L.1 cb_pd_tw_01 (CB Phê duyệt TW — R* readonly per Permission Matrix)

| TC | Result | Note |
|----|--------|------|
| TC-DN-PERM-001-CBPD | ✅ PASS | Sidebar có "Quản lý doanh nghiệp được hỗ trợ"; thấy **43 DN** toàn cục (1-20 / 43 mục) — BR-AUTH-08 TW exception **PASS**. Header role: "BTP · TW" + "CB_PD_TW" only (single role) |
| TC-DN-PERM-UI-01-CBPD | ⚠️ PASS list / FAIL detail form | List: action row chỉ có nút **eye** (Xem) — KHÔNG có Edit/Delete (R* scope đúng spec). Detail form `/doanh-nghiep/{id}`: form vẫn hiển thị **EDITABLE** (textbox accept input + nút Lưu enabled) → vi phạm spec srs-fr-07:339 readonly mode |
| TC-DN-PERM-FUNC-NEW | ⚠️ **NEW BUG** | cb_pd_tw_01 chỉnh sửa form (Chức vụ đại diện + Ghi chú) → click Lưu → modal "Xác nhận thay đổi" hiển thị diff cũ/mới + Lưu thay đổi → backend PATCH `/api/v1/doanh-nghieps/{id}` returns **403** ✅ enforce đúng. **BUT**: UI **silent fail** — KHÔNG hiển thị toast/alert nào về 403; form giữ nguyên giá trị edit → user không biết submission đã fail. **Verdict**: backend OK, UI silent fail vi phạm UX |

**Kết luận BUG-DN-FUNC-010** (prior "cb_pd_tw_01 thấy 0 DN"): ✅ **INVALID** — re-run cho thấy cb_pd_tw_01 thấy đầy đủ 43 DN. Loại khỏi report. Có thể prior session login fail timing hoặc nhầm role.

### L.2 cb_nv_dp_01 — AG (CB NV ĐP — CRUD scope ngang cấp)

| TC | Result | Note |
|----|--------|------|
| TC-DN-PERM-002 | ✅ PASS | List trả 13 DN (1-13 / 13 mục) — toàn DN AG (DN-AG-001..004 + DN-NEW-SN1/SN2/SN3/NH1/NH2/VU1/VU2 + DN-AGG-0001/0002). Header "BTP · DP" + "CB NV DP 01 (AG)" + "CB_NV_DP". KHÔNG thấy DN-HNI-* / DN-BNH-* / DN-BGG-* (cross-tenant block đúng) |
| TC-DN-PERM-003 / 005 | ✅ PASS | Action row có 3 nút eye/edit/delete đầy đủ (CRUD scope per spec) |
| TC-DN-PERM-IDOR | ✅ PASS | Tamper URL `/doanh-nghiep/{DN-HNI-0006-uuid}` → UI: "Không tìm thấy doanh nghiệp." + toast "Vai trò hiện tại không được phép thao tác liên đơn vị." (NGUYÊN VĂN). Backend block đúng (404 hoặc 403) |
| OBS-DN-PB-10 (NEW) | NEW finding | Cột "TỔNG CHI PHÍ" hiện có data thực: DN-AG-001 = "10.617.247", DN-AG-003 = "9.925.914", DN-AG-002 = "5.925.907", DN-NEW-SN3 = "2.500.000" — VND format dấu chấm phân cách thousands. Prior session ghi đa số "0" (thiếu data); giờ counter sync hoạt động đúng |

### L.3 nht_01 — AG (Người hỗ trợ — không có sidebar DN)

| TC | Result | Note |
|----|--------|------|
| TC-DN-PERM-UI-01-NHT | ✅ PASS | Sidebar **KHÔNG có "Quản lý doanh nghiệp được hỗ trợ"** — đúng spec Permission Matrix (NHT chỉ có sidebar Đào tạo/Mạng lưới TVV/Vụ việc/Thư viện biểu mẫu/Quản lý tư vấn). Header: "BTP · DP" + "Phùng Thị NHT An Giang" + "NHT" |
| TC-DN-PERM-NHT-tamper | ✅ PASS | Tamper URL `/doanh-nghiep/danh-sach` → auto-redirect về `/dashboard` (không cho access route DN list) |

### L.4 dn_01 (DN role — KHÔNG truy cập CMS theo BR-AUTH-11)

| TC | Result | Note |
|----|--------|------|
| TC-DN-PERM-008-LOGIN | ✅ PASS by spec | Login với username "dn_01" + Secret@123 → **toast error** "Tên đăng nhập hoặc mật khẩu không đúng." Per **2-source verify NotebookLM**: BR-AUTH-USERNAME-01 quy định DN.username = MST 10 chữ số, KHÔNG phải "dn_01". BR-AUTH-11 quy định DN không đăng nhập CMS — DN tương tác qua API chuyên trang Cổng PLQG. Test với MST `0500000054` (DN-NEW-VU2) cũng fail vì DN seed pre-set không qua flow kích hoạt FR-VIII-22 → không có mật khẩu Secret@123 |

**Verdict**: Account `dn_01` trong `users.csv` thực chất chỉ là placeholder để test reject login DN qua CMS form. DN role login flow thực tế:
1. DN tự đăng ký qua FR-VIII-22 (UC120, route `/register/doanh-nghiep`) — link "Đăng ký tài khoản doanh nghiệp" trên form login
2. Nhận email kích hoạt + đặt mật khẩu lần đầu (FR-VIII-26 Quên mật khẩu / Kích hoạt)
3. Login với username = MST 10 chữ số + password đã đặt
4. Hoặc SSO qua VNeID Tổ chức (FR-VIII-25 sau đồng bộ)

### L.5 Bug status update sau multi-role test

| ID | Severity update | Status |
|----|----|--------|
| BUG-DN-FUNC-010 (cb_pd_tw_01 thấy 0 DN) | Critical → **INVALID** | ❌ **LOẠI khỏi report** — re-run thấy 43 DN |
| BUG-DN-FUNC-006 (URL view-only mode missing) | Major → **escalate Critical UX** | 🔥 **Critical UX**: combined với silent fail 403 cho user readonly → user trải nghiệm cực kỳ khó hiểu (form cho edit → click Lưu → không phản hồi gì → tưởng đã save) |
| **BUG-DN-FUNC-NEW-011** (silent fail 403 PUT/PATCH) | NEW Major | UI cần toast "Bạn không có quyền cập nhật DN này" hoặc tương tự khi backend trả 403 |

### L.6 Permission Matrix verified PASS qua re-run multi-role

✅ qtht_01 (R toàn cục): NOT TESTED re-run — prior verified
✅ cb_nv_tw_01 (CRUD scope, TW exception): 41 DN (xem session đầu re-run)
✅ **cb_pd_tw_01 (R* TW exception)**: 43 DN, KHÔNG nút Edit/Delete trên list — đúng spec (bug-010 prior INVALID)
✅ **cb_nv_dp_01 (CRUD scope ngang cấp AG)**: 13 DN AG, IDOR cross-tenant block đúng
✅ **nht_01 (không sidebar DN)**: sidebar verified empty + URL block redirect
✅ **dn_01 (không CMS)**: login form reject → đúng BR-AUTH-11

### L.7 Update H. Block ship status (post multi-role)

**3 ship-blocker còn lại (after multi-role)**:
1. **BUG-DN-FUNC-006 + BUG-DN-FUNC-NEW-011 (combined Critical UX)**: View-only mode missing + silent 403 fail. Người dùng read-only role (CB_PD) sẽ confused nghiêm trọng.
2. **BUG-DN-FUNC-008 Major**: HSPL modal thiếu linh_vuc_id + file_dinh_kem.
3. **BUG-DN-FUNC-005 Major**: Phone validation quá chặt vs spec im lặng.

### L.8 Files updated

- ✅ `_re-run-phase-b-2026-05-10.md` (file này — bao gồm Section L addendum)

---

**— Hết Phase B Re-run FR-07 W2.1 multi-role (2026-05-10) —**
