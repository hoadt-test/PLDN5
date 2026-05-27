# BUG REPORT TỔNG HỢP — FR-V.II Chi trả (Cross-Session Cumulative)

> **Ngày cập nhật**: 2026-05-11
> **Module**: FR-V.II Quản lý Chi trả Chi phí Tư vấn (W4.2)
> **Sessions cumulative**:
> - **Round 2** (2026-04-18): 6 BUG initial — `output/qa-reports/_archive/round2_2026-04-16/chi-tra/bug-report-chi-tra.md`
> - **Wave 2** (2026-05-07): 3 BUG + 1 OBS — memory `fr06_wave2_progress_2026-05-07.md`
> - **Phase B Initial** (2026-05-10): 1 BUG Critical + 7 OBS — `_aggregate-phase-b-2026-05-10.md`
> - **Phase B Re-run** (2026-05-11): 1 BUG Critical + 1 OBS + 4 SPEC-CLARIFY — `_re-run-phase-b-2026-05-11.md`
>
> **Total TC executed cumulative**: 73/137 PASS (Round 2 + Wave 2 + Phase B)
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + SRS local `srs-fr-06-chi-tra-v3.1 md` + `srs-v3.5.md`

---

## 🔄 Cross-session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | Need re-verify |
|----|----|----|----|----|
| Round 2 (2026-04-18) | 6 | 1 | **4** (CT-001/003/004/005) | 1 (CT-002 permission) |
| Wave 2 (2026-05-07) | 3 BUG + 1 OBS | 1 + 1 OBS | 0 | 2 (FUNC-006/007) |
| Phase B (2026-05-10) | 1 BUG Critical + 7 OBS | 1 + 7 | 0 | 0 |
| Phase B Re-run (2026-05-11) | 1 BUG Critical + 1 OBS + 4 SPEC | 1 + 1 + 4 | 0 | 0 |
| **CUMULATIVE** | **11 BUG + 9 OBS + 4 SPEC** | **4 BUG VALID + 9 OBS + 4 SPEC** | **4 BUG FIXED** | **3 BUG re-verify** |

---

## TÓM TẮT QUẢN LÝ (Executive summary cumulative)

| Phân loại | Round 2 | Wave 2 | Phase B (2 runs) | Cumulative VALID | Block ship |
|-----------|---------|--------|-------------------|------------------|------------|
| 🔴 BUG Blocker | 1 (CT-001) | 0 | 0 | 0 (FIXED) | — |
| 🔴 BUG Critical | 1 (CT-002) | 0 | 2 (PERM-001, PERM-002) | **3** | YES |
| 🟠 BUG High | 0 | 1 (FUNC-007) | 0 | **1 verify** | High |
| 🟡 BUG Major | 2 (CT-003, CT-004) | 1 (FUNC-004) | 0 | **1** | NO |
| 🟢 BUG Medium | 1 (CT-005) | 0 | 0 | 0 (FIXED) | — |
| 🟢 BUG Minor | 1 (CT-006) | 1 (FUNC-006) | 0 | **1 verify** | NO |
| 🟡 OBS Major | 0 | 1 (FUNC-005) | 3 (PD-001, PD-002, TD-001) | **4** | NO |
| 🟢 OBS Low/Investigate | 0 | 0 | 5 (LIST-001/002, TB-001, CALC-001, PD-003 invalidated) | **4** | NO |
| ❌ Endpoint MISSING | 0 | 0 | 3 (B7+B9 LGSP) | **3** | YES (LGSP) |
| 📋 SPEC-CLARIFY active | 0 | 0 | 4 (CT-12/13/14/15) | **4** | BA review |
| **Tổng VALID** | — | — | — | **21 active findings** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCKER (BLOCK SHIP)

### BUG-CT-PERM-001 (Critical, Phase B 2026-05-10) — qtht_01 KHÔNG R toàn HT vi phạm BR-AUTH-08 exception

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Security/Audit control failure |
| **Module** | FR-V.II-02 (UC69) HO_SO_CHI_TRA list — Permission filter |
| **Status** | OPEN (NEW Phase B 2026-05-10) |
| **TC liên quan** | TC-CT-PERM-001 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` session 3a53769d + SRS srs-v3.5:5299 BR-AUTH-08 |
| **Detail file** | [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md) |

**Mô tả**: qtht_01 (role QTHT) GET `/api/v1/ho-so-chi-tras?pageSize=100` chỉ trả 5 HSCT (BTP-TW). cb_nv_dp_01 (scope DP-AG) trả 40 HSCT. Env có ≥45 HSCT, qtht_01 thấy 5 → vi phạm BR-AUTH-08 exception "QTHT — không scoped theo đơn vị".

**Steps**: Login qtht_01 → GET ho-so-chi-tras → expect ≥45 cross-units, actual 5 only.

**SRS NGUYÊN VĂN (srs-v3.5:5299)**: "Chính sách phân quyền dữ liệu theo đơn vị áp dụng cho MỌI bảng có cột don_vi_id. **Exception: (1) QTHT — không scoped theo đơn vị**"

**Impact**: 🔴 QTHT KHÔNG audit data toàn HT. **Possibly affects cross-module** (VU_VIEC, HO_SO_PHAP_LY_DN, BIEU_MAU, HOI_DAP, etc.).

**Suggested fix**: Backend filter skip donViId cho QTHT trên ALL entities có don_vi_id.

---

### BUG-CT-PERM-002 (Critical, Phase B Re-run 2026-05-11) — CB_NV_DP phê duyệt vi phạm BR-AUTH-05 SoD

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Separation of Duties violation |
| **Module** | FR-V.II-12 (UC79) HO_SO_CHI_TRA phê duyệt |
| **Status** | OPEN (NEW Phase B Re-run 2026-05-11) |
| **TC liên quan** | TC-CT-PD-002, TC-CT-PERM-002/004 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q "BR-AUTH-05" + SRS srs-fr-06:734 FR-V.II-12 Bước 1 |
| **Detail file** | [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-002.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-002.md) |

**Mô tả**: cb_nv_dp_01 (role CB_NV_DP, KHÔNG có permission `phe-duyet_ho_so_chi_tra`) POST `/api/v1/ho-so-chi-tras/{id}/phe-duyet` → 200 OK, state DA_DUYET. Vi phạm BR-AUTH-05.

**Steps**: Login cb_nv_dp_01 → POST /phe-duyet HSCT cùng đơn vị → expect 403, actual 200.

**SRS NGUYÊN VĂN (srs-fr-06:734)**: "Kiểm tra quyền CB PD cùng cấp (user.don_vi_id = hs.don_vi_id) + ref BR-AUTH-05"

**NotebookLM**: "Chỉ Cán bộ Phê duyệt (CB_PD_TW/BN/DP) cùng cấp ... CB_NV hoàn toàn không có quyền thực hiện thao tác này"

**Impact**: 🔴 SoD failure. Bất kỳ CB_NV nào cũng tự duyệt HSCT mình tạo. **Possibly affects cross-module approve endpoints** (FR-05/08/11/15/02).

**Suggested fix**: Endpoint /phe-duyet enforce permission `phe-duyet_ho_so_chi_tra` + role check `user.role IN (CB_PD_*)`.

---

### ~~BUG-CT-002~~ (Critical, Round 2 2026-04-18) — QTHT và DN thấy menu + nút thao tác Chi trả

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical (was) |
| **Status** | ⚠️ **NEED RE-VERIFY** trong Phase B (UI permission filter) |
| **Detail file** | `output/qa-reports/_archive/round2_2026-04-16/chi-tra/bug-report-chi-tra.md` |

**Mô tả (Round 2)**: QTHT (qtht_tw) + DN (dn_user) thấy menu "Quản lý chi trả chi phí" + nút "Kiểm tra" trên hàng HS. Vi phạm permission-matrix:
- QTHT chỉ R only nhưng vẫn thấy nút action
- DN không được phép vào CMS nhưng sidebar vẫn hiển thị menu

**Phase B Re-verify trạng thái**:
- Phase B chỉ test API permission filter — chưa re-verify UI sidebar/nút action với role QTHT/DN
- BUG-CT-PERM-001 (Phase B) confirms QTHT có quyền READ qua API (chỉ 5/45 records → BUG khác). UI menu visibility riêng chưa test.
- DN không được test (env không có DN account match)

**Recommendation**:
1. Re-verify UI: Login qtht_01 → sidebar có "Quản lý chi trả chi phí"? Click → có nút "Kiểm tra"?
2. Re-verify DN login (env users.csv chỉ có dn_01..03 thuộc DP) — không có dn_huu_nghi_tw match HSCT trong env

---

## 🟠 SECTION 2 — BUGS HIGH (BLOCK BUSINESS LOGIC)

### BUG-FR06-FUNC-007 (High, Wave 2 2026-05-07) — BE không enforce BR-EC-22 phi_tu_van > 0

| Field | Value |
|-------|-------|
| **Severity** | 🟠 High — Business logic violation |
| **Module** | FR-V.II-05 (UC72) Đánh giá tiêu chí — BR-EC-22 |
| **Status** | ⚠️ **NEED RE-VERIFY** trong Phase B (env DANG_DANH_GIA đã dùng hết) |
| **Reporter** | Wave 2 2026-05-07 (memory `fr06_wave2_progress_2026-05-07.md`) |

**Mô tả (Wave 2)**: HSCT000017 BG SIEU_NHO DANG_DANH_GIA, role cb_nv_dp_02 fill `phi_tu_van=0` → BE accept, chuyển state sang DANG_THAM_DINH. **Vi phạm BR-EC-22** "phi_tu_van phải > 0".

**Steps**:
1. Login cb_nv_dp_02 / Secret@123
2. Vào HSCT DANG_DANH_GIA của BG (HSCT000017)
3. Fill phi_tu_van = 0, ghi chú
4. Click "Xác nhận đánh giá"
5. **Expected**: BE reject với ERR-CT-DG-* "phi_tu_van phải > 0"
6. **Actual**: Accept + chuyển DANG_THAM_DINH với so_tien_duyet = 0 ₫

**Impact**: 🟠 Hồ sơ DA_DUYET 0 ₫ → CB NV không thể cập nhật thanh toán (so_tien_thuc_tra > 0 vi phạm cap). Workflow stuck. Đếm là HS hoàn thành sai.

**Suggested fix**: BE validate `phi_tu_van > 0` tại endpoint `/danh-gia` → reject 422 ERR-CT-DG-* nếu 0.

---

## 🟡 SECTION 3 — BUGS MAJOR

### BUG-FR06-FUNC-004 (Major→Medium, Wave 2 + Phase B re-confirmed) — Spinbox "Số tiền duyệt" valuemax=0 < valuemin=1 khi over-cap

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major (Wave 2 initial) → Medium (Wave 2 Ext: chỉ over-cap) → **Re-confirmed Phase B** |
| **Module** | FR-V.II-12 (UC79) Section 6 form Phê duyệt |
| **Status** | OPEN — STILL VALID (Phase B Re-run verified) |
| **Reporter** | Wave 2 2026-05-07 + Phase B 2026-05-10 (OBS-CT-PD-001) |

**Mô tả**: UI form spinbutton "Số tiền duyệt" có attributes invalid: `value="0" valuemax="0" valuemin="1"` (max < min) khi soTienDuocDuyet=0 hoặc null (HSCT over-cap hoặc seed thiếu workflow đánh giá). User KHÔNG thể tăng giá trị qua UI.

**Phase B 2026-05-10 verified**: HSCT000068 (CHO_PHE_DUYET, soTienDuocDuyet=null) — spinbutton lock value=0. Workaround: dùng POST API direct.

**Suggested fix**: FE fallback `valuemax = soTienDeNghi` khi soTienDuocDuyet null. Hoặc disable spinbutton + warning UI.

---

### ~~BUG-CT-003~~ (Major, Round 2) — Cột Trạng thái hiển thị raw enum DANG_XU_LY, MOI_TAO

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major (was) |
| **Status** | ✅ **FIXED** (Phase B 2026-05-10 verified) |

**Phase B verify**: API trả về 10 enum chuẩn (CHO_TIEP_NHAN, DANG_KIEM_TRA, YEU_CAU_BO_SUNG, DANG_DANH_GIA, DANG_THAM_DINH, CHO_PHE_DUYET, DA_DUYET, DA_THANH_TOAN, TU_CHOI, HUY). UI combobox Trạng thái hiển thị 10 nhãn Việt chuẩn. KHÔNG còn DANG_XU_LY/MOI_TAO.

**Action**: Remove from open bug list. Legacy state đã clean.

---

### ~~BUG-CT-004~~ (Major, Round 2) — Tìm kiếm không filter danh sách

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major (was) |
| **Status** | ✅ **FIXED** (Phase B 2026-05-10 verified) |

**Phase B verify**: Filter `?trangThai=YEU_CAU_BO_SUNG` returns 1 record đúng. Filter `?keyword=Hữu` returns 5 records match. UI filter Tìm kiếm + Trạng thái + Quy mô hoạt động đúng.

**Action**: Remove from open bug list.

---

## 🟢 SECTION 4 — BUGS MEDIUM / MINOR

### ~~BUG-CT-005~~ (Medium, Round 2) — Cột Tên DN rỗng toàn bộ 100 hồ sơ

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Medium (was) |
| **Status** | ✅ **FIXED** (Phase B 2026-05-10 verified) |

**Phase B verify**: Mọi HSCT trong env có `tenDoanhNghiep` populated: "Cty TNHH Hữu Nghị TW" (TW), "Cty TNHH Bình Minh AG" (AG). API response field `tenDoanhNghiep` không null.

**Action**: Remove from open bug list.

---

### BUG-FR06-FUNC-006 (Minor, Wave 2) — Spinbox "Số tiền thực trả" off-by-one (cho phép 1 đồng > duyệt)

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Minor |
| **Module** | FR-V.II-13 (UC80) form Cập nhật TT |
| **Status** | ⚠️ **NEED RE-VERIFY** UI |
| **Reporter** | Wave 2 2026-05-07 |

**Mô tả (Wave 2)**: Spinbox `Số tiền thực trả` (CB NV cập nhật TT) có `valuemax = duyệt + 1` (off-by-one). Cho phép nhập 1 đồng vượt so_tien_duoc_duyet.

**Phase B re-test**: API endpoint `/cap-nhat-thanh-toan` với `soTienThucTra=3.000.000đ > soTienDuocDuyet=2.500.000đ` → 422 ERR-CT-TT-02 ✅ (backend reject). Nhưng UI spinbox có thể vẫn valuemax=duyệt+1.

**Action**: Re-verify UI render valuemax = soTienDuocDuyet (exact) chứ không phải +1.

---

### ~~BUG-CT-001~~ (Blocker, Round 2) — Trang chi tiết hồ sơ chi trả trả 404

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Blocker (was) |
| **Status** | ✅ **FIXED** (Phase B 2026-05-10 verified) |

**Phase B verify**: GET `/chi-tra/f0000000-0000-4000-8001-000000000068` → trang chi tiết render đầy đủ với stepper 6 bước + 8 sections + form Phê duyệt + Section 7 Cập nhật TT. URL pattern `/chi-tra/:id` hoạt động.

**Action**: Remove from open bug list.

---

### ~~BUG-CT-006~~ (Minor, Round 2) — Deprecation warning antd Spin tip

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Minor |
| **Status** | ⚠️ NOT RE-VERIFIED — assume FIXED hoặc N/A (UI library may have upgraded) |

---

## 🟡 SECTION 5 — OBS MAJOR (Phase B)

### OBS-CT-PD-001 (Medium investigate, Phase B 2026-05-10) — Spinbutton valuemax=0 khi soTienDuocDuyet null

**Same as BUG-FR06-FUNC-004 above** — đã merge. STILL VALID.

---

### OBS-CT-PD-002 (Medium investigate, Phase B) — cb_nv_tw_01 multi-role + test residue role

**Mô tả**: API `/auth/me` cho cb_nv_tw_01 trả `vaiTro: ["CB_PD_TW", "CB_NV_TW", "QA_VT_DEL_TEST_R7"]`. Vi phạm users.csv (chỉ CB_NV_TW). Multi-role mask SoD enforcement.

**Impact**: Mask phát hiện BUG-CT-PERM-002 (chỉ phát hiện được khi switch sang cb_nv_dp_01 single-role). Role test residue `QA_VT_DEL_TEST_R7` không có trong DM Vai trò.

**Suggested fix**: Re-seed DB strictly + clean test residue.

---

### OBS-CT-TD-001 (Investigate, Phase B) — tham-dinh API accept enum CAN_BO_SUNG không có trong SM

**Mô tả**: POST `/tham-dinh` schema accept `ketQuaThamDinh: 'DAT' | 'KHONG_DAT' | 'CAN_BO_SUNG'`. SM-CHITRA SRS không có transition cho CAN_BO_SUNG.

**SPEC-CLARIFY-CT-13**: BA xác nhận.

---

### OBS-FR06-FUNC-005 (Medium, Wave 2) — Lịch sử xử lý hiển thị action enum thô

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium |
| **Module** | FR-V.II SCR-V.II-02 Section 8 Timeline |
| **Status** | ⚠️ **NEED RE-VERIFY** UI Timeline |

**Mô tả (Wave 2)**: Section 8 "Lịch sử xử lý" hiển thị action enum thô (TIEP_NHAN, KIEM_TRA, DANH_GIA, THAM_DINH, TRINH_PHE_DUYET, TU_CHOI, CAP_NHAT_THANH_TOAN) thay vì tiếng Việt.

**Phase B re-test**: API response `lichSu[].hanhDong` returns enum thô ("PHE_DUYET", "TIEP_NHAN", "KIEM_TRA"). UI mapping chưa verify trong Phase B (chưa scroll Section 8 chi tiết).

**Action**: Re-verify UI Timeline có map enum sang Việt: "Phê duyệt", "Tiếp nhận", "Kiểm tra", ...

---

## 🟢 SECTION 6 — OBS LOW + SPEC-CLARIFY ACTIVE

### OBS-CT-LIST-001 (Low, Phase B) — UI có 10 cột data (extra "MỨC HT %") vs SRS 9 cột

Design choice. BA cân nhắc đồng bộ spec.

---

### OBS-CT-LIST-002 (Info, Phase B) — Excel export button disabled khi DS empty

Positive UX.

---

### OBS-CT-TB-001 (Investigate, Phase B) — TB nguoiNhanId trỏ về CB NV thay vì DN/TVV

**SPEC-CLARIFY-CT-14**: TB recipient fallback khi HSCT thiếu TVV/DN account.

---

### OBS-CT-CALC-001 (Info, Phase B Re-run) — Auto-calc warning "TRAN_NAM_DA_HET" hoạt động đúng

Positive verification BR-CALC-02 với 3 HSCT 3 quy mô (SIEU_NHO/NHO/VUA).

---

### ~~OBS-PD-003~~ (Resolved, Phase B) — lichSu trangThaiTruoc=null

INVALIDATED. Spec verified không yêu cầu NOT NULL.

---

### SPEC-CLARIFY active (chờ BA)

| # | ID | Câu hỏi |
|---|---|---|
| 1 | **SPEC-CLARIFY-CT-12** | Backend có nên enforce `ngay_thanh_toan ≤ today` không? SRS v3.1 line 998 chỉ có FE rule; v3.5 không enforce |
| 2 | **SPEC-CLARIFY-CT-13** | enum `CAN_BO_SUNG` trong tham-dinh API có dùng không? SM không có |
| 3 | **SPEC-CLARIFY-CT-14** | TB recipient fallback khi HSCT thiếu TVV/DN account |
| 4 | **SPEC-CLARIFY-CT-15** | soTienDuyet=0: BE reject "must be positive" vs entity CHECK ≥ 0 cho phép — inconsistency |

### SPEC-CLARIFY RESOLVED qua test

| # | ID | Cách resolve |
|---|---|---|
| 1 | **SPEC-CLARIFY-CT-01** | UC80 "Từ chối thanh toán" implemented qua endpoint `cap-nhat-thanh-toan` với `ketQuaCuoi=TU_CHOI_THANH_TOAN` + `ghiChu` ≥10 chars |
| 2 | **SPEC-CLARIFY-CT-07** | nhanXet thẩm định max length = 2000 chars (backend schema verified) |

---

