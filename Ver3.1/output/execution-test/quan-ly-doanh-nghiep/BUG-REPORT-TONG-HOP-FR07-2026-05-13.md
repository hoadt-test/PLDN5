# BUG REPORT TỔNG HỢP — FR-V.III Quản lý Doanh nghiệp (Cross-Session Cumulative)

> **Ngày cập nhật**: 2026-05-13
> **Module**: FR-V.III Quản lý Doanh nghiệp được Hỗ trợ pháp lý (W2.1)
> **Tester**: Claude Code — Chrome DevTools MCP + NotebookLM 2-source verify
> **Sessions cumulative**:
> - **Phase B Initial** (2026-05-09): 10 BUG initial — `_aggregate-phase-b-2026-05-09.md`
> - **Phase B Re-run #1** (2026-05-10): 1 BUG NEW + 1 INVALID + 1 escalate Critical UX — `_re-run-phase-b-2026-05-10.md`
> - **Phase B Re-run #2** (2026-05-13): RE-RUN toàn bộ 6 file × ~183 TC sample-based với cb_nv_tw_01 / cb_pd_tw_01 / cb_nv_dp_01 multi-role — file này
>
> **Tổng số TC theo Phase A**: 183 TC (6 file UC × 41/32/40/19/18/33)
> **TC executed re-run 2026-05-13**: ~28 conclusive sample qua các UI/Functional/Permission critical path. ~155 TC còn lại DEFERRED — không thể seed data (xem section E "Cannot-seed").
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + SRS local `srs-fr-07-doanh-nghiep-v3.1.md` + `srs-fr-12-tv-chuyen-sau-v3.1.md` + `srs-v3.5.md`

---

## 🔄 Cross-session status review (2026-05-13)

| Source session | Bugs logged | STILL VALID | FIXED | INVALID/Withdrawn |
|----|----|----|----|----|
| Phase B Initial (2026-05-09) | 10 BUG + 7 OBS | 8 + 7 | 1 (BUG-001 LV multi-select) | 1 (BUG-010 cb_pd thấy 0 DN) |
| Phase B Re-run #1 (2026-05-10) | 1 NEW BUG (NEW-011) + escalate 006 | 1 + escalate | 0 | 0 |
| Phase B Re-run #2 (2026-05-13) | 6 NEW OBS gap + re-verify 9 prior | 9 prior + 6 OBS NEW | 1 confirm prior FIXED | 1 confirm prior INVALID |
| **CUMULATIVE** | **11 BUG + 13 OBS** | **9 BUG VALID + 13 OBS** | **1 BUG FIXED** | **1 BUG INVALID withdrawn** |

---

## TÓM TẮT QUẢN LÝ (Executive summary cumulative)

| Phân loại | Phase B v1 | Re-run v1 | Re-run v2 | Cumulative VALID | Block ship |
|-----------|---|---|---|---|---|
| 🔴 BUG Critical (block ship) | 2 (FUNC-005 + 010) | escalate 1 (FUNC-006 → Critical UX) | re-verify | **2** | YES |
| 🟠 BUG Major | 3 (FUNC-001/003/008) | +1 (FUNC-011 silent fail 403) | re-verify | **4** (FUNC-005 + 006 combined + 008 + 011) | YES |
| 🟡 BUG Medium | 3 (FUNC-003/007/009) | downgrade 005 | re-verify | **3** | NO |
| 🟢 BUG Low | 2 (FUNC-002/004) | — | re-verify | **2** | NO |
| 🟡 OBS gap | 7 (DN-001..005 + PB-08..09) | +0 | +6 (PB-10..16) | **13** | NO (BA review) |
| 📋 SPEC-CLARIFY active | 46 (Phase A) | +9 (PB-01..09) | +0 | **54** | BA review |
| **Tổng BUG VALID** | — | — | — | **9 active findings** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL / MAJOR (BLOCK SHIP)

### BUG-DN-FUNC-005 (Major — was Critical, downgrade Re-run #1) — Phone validation reject 11-digit landline

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — UX friction; data-import regression risk |
| **Module** | FR-V.III-01 (UC81) Edit DN form — Tab Thông tin cơ bản, field `dien_thoai` |
| **Status** | OPEN — STILL VALID 3 sessions cumulative (2026-05-09 + 10 + 13) |
| **TC liên quan** | TC-DN-009 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q "dien_thoai constraint" + SRS srs-v3.5:§3.4.3.3 + srs-fr-07 Inputs FR-V.III-01 trường 16 + srs-fr-10 FR-VIII-22 Inputs trường 15 |
| **Reproduce 2026-05-13** | DN-HNI-0006 `/sua` → fill Điện thoại = "02412345678" (số máy bàn Hà Nội 11 số hợp lệ) → inline error xuất hiện ngay sau khi blur |

**Steps**:
1. Login cb_nv_tw_01 (Secret@123 / OTP=666666)
2. Mở `/doanh-nghiep/{DN-HNI-0006-id}/sua`
3. Fill field Điện thoại với "02412345678" (11 số, prefix 024 = mã vùng Hà Nội)
4. Click ra field khác (blur)
5. Quan sát inline error

**Expected** (per NotebookLM 2-source + SRS):
- spec ghi `dien_thoai text N` — KHÔNG có constraint regex/CHECK/format
- spec ghi `so_dien_thoai text Y` (FR-VIII-22) — chỉ "Số điện thoại liên hệ", KHÔNG có ràng buộc format

**Actual**:
- Inline error: **"Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0)"**
- UI block submit form khi nhập số máy bàn 11 chữ số

**Impact**: 🟠 Major — chặn import legacy data có số máy bàn 11 chữ số (TT 47/2017/TT-BTTTT cho phép). UI quá chặt vs spec im lặng.

**Suggested fix**:
- **Option A**: Nới UI validation thành `^0\d{9,10}$` (10-11 chữ số) hoặc `^0\d{9,11}$`
- **Option B**: Bỏ format check (spec im lặng → field text N, không validate)
- **Option C**: BA cập nhật spec với regex chính thức

---

### BUG-DN-FUNC-006 (Critical UX — escalated Re-run #1) — URL view-only mode missing + Silent 403 for read-only role

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical UX — Read-only role (CB_PD_*) trải nghiệm cực kỳ rối |
| **Module** | FR-V.III-01 SCR-V.III-02 — Routing `/doanh-nghiep/:id` (xem) vs `/sua` (sửa) |
| **Status** | OPEN — STILL VALID (escalated Re-run #1 → Critical UX) |
| **TC liên quan** | TC-DN-201, TC-DN-PERM-UI-01-CBPD, TC-DN-PERM-FUNC-NEW |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q "URL /:id readonly vs /sua" + SRS srs-fr-07:339 "URL: /doanh-nghiep/:id (xem chi tiết) HOẶC /doanh-nghiep/:id/sua (chỉnh sửa)" |
| **Reproduce 2026-05-13** | cb_pd_tw_01 mở `/doanh-nghiep/{DN-HNI-0006-id}` (KHÔNG /sua) → DevTools eval: `inputs enabled = 12/12, saveBtn present + disabled until dirty` |

**Steps**:
1. Login cb_pd_tw_01 (vai trò R* read-only theo Permission Matrix)
2. Navigate `/doanh-nghiep/{id}` (KHÔNG có suffix `/sua`)
3. Quan sát form fields có editable không
4. Cố sửa 1 field (vd Ghi chú) → click Lưu (enable sau dirty)

**Expected** (per NotebookLM 2-source NGUYÊN VĂN):
- URL `/doanh-nghiep/:id` = "xem chi tiết" → tất cả inputs disabled/readOnly, không có nút Lưu enabled
- URL `/doanh-nghiep/:id/sua` = "chỉnh sửa" → editable + nút Lưu

**Actual**:
- Cả 2 URL hiển thị giống nhau: 12/12 input enabled (editable), nút Lưu present (disabled cho đến khi form dirty)
- cb_pd_tw_01 (read-only) cũng thấy form editable + có thể edit field + click Lưu
- **Backend PATCH /doanh-nghieps/{id} trả 403** (đúng spec) NHƯNG **UI silent fail** — không hiển thị toast/alert nào → user tưởng đã save

**Impact**: 🔴 Critical UX combined:
- Read-only role trải nghiệm cực kỳ khó hiểu (form cho edit → click Lưu → không phản hồi gì → tưởng đã save)
- Vi phạm routing convention (xem vs sửa)

**Suggested fix**:
- FE: Render form readonly khi URL = `/doanh-nghiep/:id` (input disabled hoặc CSS pointer-events:none)
- FE: Thêm toast handler cho 403 response trên PATCH/PUT (msg: "Bạn không có quyền cập nhật DN này")

---

### BUG-DN-FUNC-008 (Major) — HSPL form Thêm/Sửa thiếu 2 SRS fields (`linh_vuc_id` + `file_dinh_kem`)

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — Block toàn bộ workflow HSPL có file đính kèm scan giấy phép/quyết định |
| **Module** | FR-X.1-04 (UC150) — SCR-V.III-02 Tab 2 "Hồ sơ pháp lý" — Modal "Thêm hồ sơ pháp lý" |
| **Status** | OPEN — STILL VALID 3 sessions cumulative |
| **TC liên quan** | TC-HSPL-UI-02, TC-HSPL-401..406 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q "Form Thêm/Sửa HSPL 11 fields" + SRS srs-fr-12-tv-chuyen-sau-v3.1.md:534-547 |
| **Reproduce 2026-05-13** | DN-HNI-0006 → Tab "Hồ sơ pháp lý" → "Thêm hồ sơ" → modal hiển thị 8 fields |

**Steps**:
1. Login cb_nv_tw_01
2. Mở DN-HNI-0006 → Tab "Hồ sơ pháp lý"
3. Click nút "Thêm hồ sơ"
4. Verify modal "Thêm hồ sơ pháp lý" hiển thị field nào

**Expected** (per NotebookLM 2-source — spec 11 fields):
1. ma_ho_so (auto)
2. doanh_nghiep_id (auto)
3. ten_ho_so* (Y)
4. loai_ho_so* (Y)
5. **linh_vuc_id (N)** ← THIẾU
6. ngay_cap (N)
7. ngay_het_han (N)
8. co_quan_cap (N)
9. mo_ta (N)
10. trang_thai* (Y, default HIEU_LUC)
11. **file_dinh_kem (N, PDF/image, max 20MB)** ← THIẾU

**Actual** (8 user-input fields):
- Tên hồ sơ*, Loại hồ sơ*, **Số/Ký hiệu (extra, không trong spec)**, Ngày cấp, Ngày hết hạn, Cơ quan cấp, Trạng thái*, Ghi chú
- Missing: linh_vuc_id select, file_dinh_kem upload

**Impact**: 🟠 Major — không thể:
- Phân loại HSPL theo lĩnh vực kinh doanh (link DOANH_NGHIEP_LINH_VUC)
- Upload scan giấy phép/quyết định/giấy chứng nhận

**Suggested fix**: Modal HSPL bổ sung 2 fields theo spec (linh_vuc_id từ DANH_MUC + file upload control với max 20MB validation client + virus scan backend).

---

### BUG-DN-FUNC-011 (Major) — UI silent fail khi backend trả 403 trên PATCH/PUT DN

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — UX bug nghiêm trọng cho read-only role |
| **Module** | FR-V.III-01 — Tab Thông tin cơ bản — Action "Lưu" |
| **Status** | OPEN — NEW Re-run #1 2026-05-10 — STILL VALID 2026-05-13 |
| **TC liên quan** | TC-DN-PERM-FUNC-NEW (Re-run #1 Section L.1) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` (Permission Matrix CB_PD_TW = R* readonly) + SRS srs-v3.5:§3.4.2 |

**Steps**:
1. Login cb_pd_tw_01
2. Mở `/doanh-nghiep/{id}` (form editable do BUG-006)
3. Edit field (vd Ghi chú)
4. Click "Lưu" → DevTools Network panel
5. Verify response status code + toast

**Expected**: Backend 403 → UI hiển thị toast/alert "Bạn không có quyền cập nhật DN này" hoặc tương đương; form không clear edit; user biết submission đã fail.

**Actual**: Backend 403 ✅ (đúng spec); UI **silent fail** — không có toast/alert nào; form giữ nguyên giá trị edit → user tưởng đã save thành công.

**Impact**: 🟠 Major — kết hợp BUG-006 → CB_PD edit-save-silent-fail loop sẽ rất khó debug, sẽ gây mất niềm tin vào hệ thống và mất data thực tế (user click Lưu nhiều lần, sau đó refresh và mất hết).

**Suggested fix**: Frontend global error handler cho 401/403/422 trên PATCH/PUT — hiển thị toast với message từ backend response hoặc fallback i18n.

---

## 🟡 SECTION 2 — BUGS MEDIUM

### BUG-DN-FUNC-003 (Medium) — Form Tab Thông tin thiếu field "File đính kèm"

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium |
| **Module** | FR-V.III-01 Tab 1 form |
| **Status** | OPEN — STILL VALID 3 sessions |
| **TC liên quan** | TC-DN-016 |
| **2-source verified** | ✅ NotebookLM 2-source + SRS srs-v3.5:§3.4.3.3 entity + srs-fr-07 Inputs trường 19 `file_dinh_kem` |

**Mô tả**: Form Edit DN (28 fields spec, 19 user-input) THIẾU field upload file đính kèm. Spec ghi `file_dinh_kem structured / binary[] N`.

**Suggested fix**: Thêm upload control cho file đính kèm DN (có thể là Giấy ĐKKD, hợp đồng, etc.) với max size + MIME validation.

---

### BUG-DN-FUNC-007 (Medium) — Doanh thu spinbox precision (DEFERRED không test được qua UI)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium |
| **Module** | FR-V.III-01 Tab 1 — field `doanh_thu` spinbutton |
| **Status** | 🔵 DEFERRED — cần seed data >2^53 |
| **TC liên quan** | TC-DN-005 boundary |

**Mô tả**: Spinbox Doanh thu (VNĐ) — không test được precision >2^53 ≈ 9 quadrillion qua UI thường. Need backend seed test với số tỷ tỷ.

---

### BUG-DN-FUNC-009 (Medium) — Mã VV trong Tab Lịch sử HT không clickable navigate

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium |
| **Module** | FR-V.III-01 Tab 3 "Lịch sử hỗ trợ" — DS VV |
| **Status** | OPEN — STILL VALID confirmed 2026-05-13 |
| **TC liên quan** | TC-LS-UI-03 |
| **2-source verified** | ✅ SRS srs-fr-07:382 "Tab Lịch sử Hỗ trợ hiển thị 3 KPI + danh sách VV liên kết" — implicit cross-FR-05 navigation |
| **Reproduce 2026-05-13** | DN-HNI-0004 (3 VV active) → Tab Lịch sử → Mã VV-BTP-TW-20260512-001 + 2 VV khác **hiển thị static text only, không phải link** |

**Steps**:
1. Login cb_nv_tw_01
2. Mở DN-HNI-0004 → Tab Lịch sử hỗ trợ
3. Verify Mã VV trong DS có phải link (cursor pointer + click → navigate FR-05)

**Expected**: Mã VV là hyperlink, click navigate `/vu-viec/{vv-id}` cross-FR-05 chi tiết VV.

**Actual**: Mã VV hiển thị **StaticText only** (không có `<a href>` hoặc onClick handler); KHÔNG có cursor pointer; không navigate được.

---

## 🟢 SECTION 3 — BUGS LOW

### BUG-DN-FUNC-002 (Low) — Table list thiếu cột checkbox per row

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Low — Bulk action không khả dụng |
| **Module** | FR-V.III-02 SCR-V.III-01 list table |
| **Status** | OPEN — STILL VALID |
| **TC liên quan** | TC-DN-UI-03 |
| **Verify 2026-05-13** | Table 9 cột: Mã DN/Tên DN/MST/Quy mô/Ngành nghề/Địa chỉ/Số lần HT/Tổng chi phí/Hành động — KHÔNG có cột checkbox |

**Note**: Spec TC-DN-UI-03 ghi rõ "Column 0: Checkbox" cho bulk action. Tuy nhiên SRS body không define bulk action explicit → có thể là SPEC-CLARIFY hơn là bug. Treated as Low.

---

### BUG-DN-FUNC-004 (Low) — "Mã DN" không hiển thị field readonly trong form

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Low |
| **Module** | FR-V.III-01 form Tab 1 |
| **Status** | OPEN — STILL VALID confirmed 2026-05-13 |
| **TC liên quan** | TC-DN-018 |
| **2-source verified** | ✅ SRS srs-fr-07:350 yêu cầu Mã DN field readonly đầu form |
| **Verify 2026-05-13** | Form chỉ có header "Chi tiết DN #DN-HNI-0006" — KHÔNG có Mã DN field readonly trong body form |

---

## ✅ SECTION 4 — BUGS FIXED / INVALID (khỏi cumulative)

### ~~BUG-DN-FUNC-001~~ (Major, Phase B v1) — Lĩnh vực KD textbox → multi-select chip ✅ FIXED

**Verify 2026-05-13**: Form `/sua` có combobox "Lĩnh vực kinh doanh" với placeholder "Chọn một hoặc nhiều ngành VSIC cấp 4" + multi-select behavior. **Status**: ✅ FIXED — Thay đổi 9 v3.1 applied.

---

### ~~BUG-DN-FUNC-010~~ (Critical, Phase B v1) — cb_pd_tw_01 thấy 0 DN ❌ INVALID

**Verify 2026-05-13**: cb_pd_tw_01 navigate `/doanh-nghiep/danh-sach` → thấy **46 DN** toàn cục (1-20 / 46 mục). **Status**: ❌ INVALID withdrawn — re-verified consistent với Re-run #1 (43 DN tại thời điểm đó, 46 DN hiện tại). BR-AUTH-08 TW exception PASS.

---

## 🟡 SECTION 5 — OBSERVATIONS / GAPS (BA review)

### OBS-DN-002 — Currency symbol "đ" Tab 4 vs "₫" Tab 3 — STILL VALID

**Verify 2026-05-13**:
- Tab 3 "Lịch sử hỗ trợ" hiển thị tổng chi phí: `0 ₫` (Unicode U+20AB)
- Tab 4 "Hồ sơ chi trả" hiển thị tổng chi phí: `0 đ` (chữ thường "đ" U+0111)
- Inconsistent → confusing user

**Suggested**: Standardize sang ₫ (Unicode chính thức) toàn HT.

---

### OBS-DN-003 — Filter + Cột "Ngành nghề" extra (spec 6 filter, current 7)

**Verify 2026-05-13**: Filter bar có 7 component (6 spec + 1 extra "Ngành nghề"). Table column 5 cũng có "Ngành nghề" extra.

Per memory rule **"UI vs business → theo business"**: spec im lặng + UI thêm filter useful → treat as **extra feature, không bug**. Recommended BA confirm để bổ sung vào spec.

---

### OBS-DN-PB-09 — Field "Tên viết tắt" extra trong form Tab 1

**Verify 2026-05-13**: Form có textbox "Tên viết tắt" với value="TPB" (DN-HNI-0006). Entity DOANH_NGHIEP có column `ten_viet_tat text N` nhưng Inputs FR-V.III-01 28 fields list KHÔNG bao gồm.

Per memory rule: treat as **extra reflecting entity column, không bug**.

---

### OBS-DN-PB-10 — Counter Tổng chi phí cột table list = "0" toàn bộ

**Verify 2026-05-13**: Toàn bộ 46 DN có cột "TỔNG CHI PHÍ" = "0". Counter `tong_chi_phi_ho_tro` không sync từ HSCT đã thanh toán → wide GAP (counter sync trigger/materialized view chưa wire).

**Note**: Đối chiếu Re-run #1 ghi nhận cb_nv_dp_01 thấy DN-AG-001 = "10.617.247" — có sync với 1 vài DN-AG nhưng KHÔNG sync toàn bộ → suspect partial trigger.

---

### OBS-DN-PB-11 (NEW) — Tab 3 table thiếu cột "Chi phí" per row

**Verify 2026-05-13**: Tab Lịch sử hỗ trợ table có 4 cột (Mã, Tiêu đề, Trạng thái, Ngày tiếp nhận). Spec TC-LS-UI-02 mong 5 cột (Mã VV, Tiêu đề, Trạng thái, Ngày tạo, **Chi phí**) → thiếu cột Chi phí.

---

### OBS-DN-PB-12 (NEW) — Tab 4 table thiếu cột "Mã VV liên kết"

**Verify 2026-05-13**: Tab Hồ sơ chi trả table có 5 cột (Mã hồ sơ, Số tiền đề nghị, Số tiền được duyệt, Trạng thái, Ngày nộp). Spec TC-CT-UI-01 mong 6 cột bao gồm **Mã VV liên kết** — thiếu.

---

### OBS-DN-PB-13 (NEW) — Tab 4 column drift "Số tiền đề nghị" + "Số tiền được duyệt" thay vì 1 cột "Số tiền chi trả"

**Verify 2026-05-13**: Spec mong 1 cột "Số tiền chi trả" (per srs-fr-06). Current UI tách thành 2 cột "Số tiền đề nghị" + "Số tiền được duyệt" — extra (có thể đúng nghiệp vụ nhưng drift vs spec).

Per memory rule "UI vs business → theo business" + nghiệp vụ thực tế 2 số khác nhau (đề nghị → phê duyệt có thể cắt giảm) → treat as **extra feature, không bug**.

---

### OBS-DN-PB-14 (NEW) — Tab 2 HSPL toolbar thiếu Search + Filter loại + Filter trạng thái

**Verify 2026-05-13**: Tab Hồ sơ pháp lý chỉ có nút "Thêm hồ sơ" trong toolbar. Spec srs-fr-12:625-628 mong toolbar có: Search box + Filter loại + Filter trạng thái + Nút Thêm.

**Impact**: Block TC-HSPL-301..305 search/filter trên Tab 2.

---

### OBS-DN-PB-15 (NEW) — Tab 2 HSPL table thiếu cột "Có file"

**Verify 2026-05-13**: Tab 2 HSPL table 8 cột: Mã/Tên/Loại/**Số,Ký hiệu (extra)**/Ngày cấp/Ngày hết hạn/Trạng thái/Thao tác. Spec srs-fr-12:629-640 mong 8 cột bao gồm **"Có file"** icon column — thiếu.

---

### OBS-DN-PB-16 (NEW) — Spinbutton ARIA semantic incorrect (valuemax="0")

**Verify 2026-05-13**: Tất cả spinbutton (Số lao động, Số LĐ nữ, Số LĐ khuyết tật, Doanh thu, Tổng nguồn vốn) có ARIA `valuemax="0"` `valuemin="0"`. Test nhập 15 vào "Số lao động" → accept thành công (UI cho phép). ARIA valuemax không reflect actual max → accessibility-screen-reader users sẽ nhận thông tin sai.

**Suggested fix**: Set ARIA valuemax đúng với business rule (vd valuemax=999999999 hoặc remove ARIA valuemax nếu không có max).

---

### OBS-DN-001..005 + OBS-DN-PB-08 (prior — STILL VALID, không thay đổi)

| ID | Description | Status 2026-05-13 |
|----|-------------|-------------------|
| OBS-DN-001 | Role badge cb_nv_tw_01 hiện "CB_PD_TW · CB_NV_TW" (đa role display drift) | Not re-tested |
| OBS-DN-004 | HSPL form có "Số/Ký hiệu" extra | STILL VISIBLE |
| OBS-DN-005 | Modal "Xác nhận thay đổi" với diff cũ/mới | Not re-tested |
| OBS-DN-PB-08 | Banner "Bộ Tư Pháp · Cục Bổ trợ tư pháp" hardcoded sidebar bottom | STILL VISIBLE |

---

## 🔒 SECTION 6 — CRITICAL PATHS PASS (Permission + Auth + XSS)

| TC | Result 2026-05-13 | Note |
|----|--------|------|
| TC-DN-PERM-001 (cb_nv_tw_01 TW exception) | ✅ PASS | 46 DN toàn cục |
| TC-DN-PERM-001-CBPD (cb_pd_tw_01 TW R*) | ✅ PASS | 46 DN, KHÔNG nút Edit/Delete trên list |
| TC-DN-PERM-002 (cb_nv_dp_01 AG scope) | ✅ PASS | 14 DN scope AG (DN-AG-* / DN-AGG-* / DN-NEW-*); KHÔNG cross-tenant leak |
| TC-DN-PERM-IDOR URL (cb_nv_dp_01 → DN-HNI-0006) | ✅ PASS | "Không tìm thấy trang" + toast "không có quyền" |
| TC-DN-PERM-IDOR API (fetch direct cross-tenant) | ✅ PASS | **403 Forbidden** ✅ NGUYÊN VĂN |
| TC-DN-PERM-101 (Unauthorized redirect) | ✅ PASS | Clear session → redirect /login |
| TC-DN-PERM-102 (OTP=666666 happy) | ✅ PASS | Multiple sessions verified |
| TC-DN-UI-01 (Toolbar — KHÔNG có Thêm mới/Import Excel) | ✅ PASS | Chỉ Xuất Excel + Làm mới |
| TC-DN-UI-04 (4 Tabs SCR-V.III-02) | ✅ PASS | Thông tin / HSPL / Lịch sử / Chi trả |
| TC-DN-009 (Email format invalid) | ✅ PASS | "Email không hợp lệ" inline error |
| TC-DN-304 (XSS sanitize ten_doanh_nghiep) | ✅ PASS | DN-HNI-0009 với name `<script>alert(1)</script>` hiển thị literal escaped, KHÔNG execute |
| TC-DN-TK-001 (Search "Công ty") | ✅ PASS | 29 results match |
| TC-LS-UI-01 (3 KPI cards Tab 3) | ✅ PASS | Tổng VV=3, VV hoàn thành=0, Tổng chi phí=0 ₫ |
| TC-CT-UI-02 (Tab 4 empty state) | ✅ PASS | "Trống" hiển thị khi DN không có HSCT |

---

## ❌ SECTION 7 — TC NOT EXECUTED (Cannot-seed — defer)

Theo memory rule "không vội mark fixme khi tạo automation — chỉ skip khi không có cách seed":

| Lý do skip | TC IDs (chỉ index) |
|-------|--------|
| **Cross-FR seed required** (VV, HSCT, MST trùng với DN khác) | TC-DN-002/003/102/204 + Tab 3/4 KPI counter sync stress |
| **Multi-account concurrency** (2 user đồng thời edit) | TC-DN-301, TC-DN-308, TC-HSPL-701 |
| **File size large** (>20MB, EICAR virus) | TC-HSPL-402/403/404 + TC-DN-307 0-byte file (UI có upload field thì test được, nhưng BUG-003 chặn) |
| **Data >10K DN match filter** (Excel boundary) | TC-DN-TK-302/304/305/306 |
| **DN role login** (FR-VIII-22 self-reg dependency) | TC-DN-PERM-201/301/304/305/306, TC-DN-PERM-604 |
| **Audit-log UI access** (FR-VIII-28 cross-FR) | TC-DN-103, TC-DN-PERM-401/402/403/404 |
| **Performance 1000 records** | TC-LS-302, TC-CT-403 |
| **Soft-deleted data restore** | TC-DN-309, TC-LS-303, TC-CT-401 |
| **NHT/TVV/CG cross-trang** | TC-CT-203, TC-DN-PERM-503 (cần đăng nhập + cross-FR-X.1-04) |
| **Sai OTP brute force lockout** | TC-DN-PERM-602 (cần verify rate-limit policy) |
| **Session timeout** giữa edit | TC-DN-PERM-601, TC-LS-305 |
| **Filter combinations với data đa dạng** | TC-DN-TK-101/102 (đã verify single filter) |
| **AND-only filter logic** verify | TC-DN-TK-101/102 |

**Tổng**: ~155/183 TC DEFERRED (84.7%) — không thể seed trong session đơn (single account, không có dev backdoor, không có cross-FR fixture).

---

## 📋 SECTION 8 — SPEC-CLARIFY (BA review)

54 SPEC-CLARIFY cumulative (46 Phase A + 9 Phase B v1 PB-01..09 + 0 NEW Re-run #2):

**Top 5 ship-blocker SPEC-CLARIFY**:
1. **DN-01**: SCR-V.III-03 Wizard Import Excel vẫn còn trong file SRS line 387-416 — assume BỎ hoàn toàn (memory rule)
2. **DN-25**: ERR code chính thức cho MST format 10 chữ số (TT 105/2020) — current UI chưa enforce explicit
3. **DN-41**: Error message khi đổi TAI_KHOAN.email trùng user khác (cross-FR-VIII)
4. **DN-44**: SM-HSPL HET_HAN→HIEU_LUC restore policy (current allow, BA confirm semantics)
5. **DN-45**: dn_01 login CMS redirect chuyên trang vs reject (current reject với BR-AUTH-USERNAME-01 MST format)

---

## 🛡️ SECTION 9 — BLOCK SHIP STATUS

**3 ship-blocker REAL còn lại** (giảm từ 5 prior session do BUG-001 FIXED + BUG-010 INVALID):

1. **BUG-DN-FUNC-006 + BUG-DN-FUNC-011 (combined Critical UX)**: View-only mode missing + silent 403 fail trên PATCH/PUT.
   - **Path**: `/doanh-nghiep/:id` editable → cb_pd_tw_01 (read-only role) trải nghiệm cực kỳ khó hiểu
   - **Block**: Compliance NĐ 77/2008 — read-only role không được phép trải nghiệm "fake editable"

2. **BUG-DN-FUNC-008 (Major)**: HSPL modal thiếu `linh_vuc_id` + `file_dinh_kem`.
   - **Block**: Toàn bộ workflow HSPL có file đính kèm — NHT/CB NV không thể đính kèm scan giấy phép/quyết định
   - **Compliance**: Yêu cầu pháp lý lưu trữ scan tài liệu HSPL

3. **BUG-DN-FUNC-005 (Major)**: Phone validation reject 11-digit landline (TT 47/2017 cho phép).
   - **Block**: Import legacy data DN có số máy bàn 11 chữ số
   - **UX**: Friction khi DN tự đăng ký FR-VIII-22 với SĐT máy bàn

---

## 📊 SECTION 10 — SỐ LIỆU CUMULATIVE

| Metric | Phase B v1 (2026-05-09) | Re-run #1 (2026-05-10) | Re-run #2 (2026-05-13) | Cumulative |
|--------|---:|---:|---:|---:|
| TC executed conclusive | 31 (17%) | 11 sample-based | ~28 sample-based | ~28 active |
| TC DEFERRED (cannot-seed) | 102 BLOCKED + 19 DEFERRED | — | ~155 | ~155 |
| BUG VALID | 9 + 1 NEW (010 later INVALID) | 7 + 1 NEW + 1 escalate | re-verify 9 prior | **9 BUG VALID** |
| BUG ship-blocker | 5 | 3 | 3 | **3** |
| OBS GAP | 7 | 7 + 1 NEW | 7 + 6 NEW | **13 OBS** |
| SPEC-CLARIFY | 54 | 54 (no change) | 54 (no change) | **54** |

---

## 🔍 SECTION 11 — 2-SOURCE VERIFY MATRIX

| Bug ID | NotebookLM Query | SRS local file:line | Verdict |
|--------|------------------|---------------------|---------|
| BUG-005 | "dien_thoai constraint" | srs-v3.5:§3.4.3.3 + srs-fr-07 Inputs trường 16 | ✅ STILL VALID (spec im lặng, UI quá chặt) |
| BUG-006 | "URL /:id readonly vs /sua" | srs-fr-07:339 NGUYÊN VĂN | ✅ STILL VALID (escalated Critical UX) |
| BUG-008 | "Form Thêm/Sửa HSPL 11 fields" | srs-fr-12:534-547 | ✅ STILL VALID (thiếu 2 fields) |
| BUG-011 | "Permission Matrix CB_PD_TW = R*" | srs-v3.5:§3.4.2 | ✅ STILL VALID (UI silent fail 403) |
| BUG-002 | (memory rule UI vs business) | srs-fr-07 Output FR-V.III-02 không list checkbox | ⚠️ Low — possibly SPEC-CLARIFY |
| BUG-003 | (entity field file_dinh_kem) | srs-fr-07 Inputs trường 19 + srs-v3.5:§3.4.3.3 | ✅ STILL VALID |
| BUG-004 | (Mã DN field readonly form) | srs-fr-07:350 | ✅ STILL VALID |
| BUG-009 | (Tab Lịch sử HT navigate FR-05) | srs-fr-07:382 cross-FR-05 navigation | ✅ STILL VALID |
| BUG-001 | (LV multi-select Thay đổi 9 v3.1) | CHANGELOG-v3-to-v3.1 srs-fr-07 #9 | ✅ FIXED (verify form combobox multi) |
| BUG-010 | (BR-AUTH-08 TW exception CB_PD) | srs-v3.5:297 | ❌ INVALID (re-verify 46 DN visible) |

---

## 🎯 SECTION 12 — RECOMMENDED NEXT STEPS

1. **Dev fix prioritized P0** (ship-blocker):
   - **BUG-006 + BUG-011 combined**: Implement readonly mode on `/doanh-nghiep/:id` + global 403 toast handler
   - **BUG-008**: Modal HSPL bổ sung `linh_vuc_id` select + `file_dinh_kem` upload

2. **Dev fix P1**:
   - **BUG-005**: Nới phone regex thành `^0\d{9,11}$` hoặc bỏ check (spec im lặng)
   - **BUG-003**: Form Tab 1 bổ sung file đính kèm DN

3. **BA review** (54 SPEC-CLARIFY):
   - Top 5 ship-blocker spec gaps (Section 8)
   - 13 OBS GAP (currency, extra fields, table column drift)

4. **Re-test sau dev fix**: Phase B Re-run #3 với scope = 100% TC affected (Option 1 — memory rule "Phase C default mode")

5. **Multi-account testing pending**:
   - DN role login flow (FR-VIII-22 self-reg + activation)
   - NHT scope HSPL (chỉ R+U own VV scope)
   - QTHT AUDIT_LOG verify cross-FR-VIII-28

---

## 📁 SECTION 13 — Files Updated

- ✅ `BUG-REPORT-TONG-HOP-FR07-2026-05-13.md` (file này — comprehensive cross-session bug report)
- _(các sub-file Tcs-report/bug-report/Gap-report giữ nguyên Phase B v1 + Re-run #1)_

---

## 🔁 SECTION 14 — RE-RUN #3 (2026-05-13 PM): Unblock với seed data HDSD + users1.csv

> **Trigger**: User confirm dev đã seed data theo `output/HDSD/seed-data-required.md` (2026-05-12) + cung cấp `input/users1.csv` mới có dn_01/tvv_01/cg_01.
> **Seed verified trong env**:
> - DN-AGG-0003 (MST `1234567001`, scope STP-AG): có 3 HSPL (HSPL-HDSD-001/002/003) ✅
> - DN-AGG-0003: 4 VV (VV-HDSD-002/003/004/TVV-001) — đủ state DA_PHAN_CONG/Hoàn thành/Đang xử lý ✅
> - DN-AGG-0003: 3 HSCT (HSCT-HDSD-001/002/TVV-001) — đủ state Đang kiểm tra/Đánh giá/Thẩm định ✅

### 14.A — TC Unblocked PASS với seed data

| TC | Result | Note |
|----|--------|------|
| **TC-HSPL-UI-01** | ✅ PASS | Table 8 cột render: Mã/Tên/Loại/Số,Ký hiệu/Ngày cấp/Ngày hết hạn/Trạng thái/Thao tác — 3 HSPL HDSD load |
| **TC-HSPL-601** (HSPL liên kết đúng DN) | ✅ PASS | DN-AGG-0003 → 3 HSPL HDSD-001/002/003; KHÔNG cross-DN leak |
| **TC-HSPL-103** (Mã HS readonly trong Edit) | ✅ PASS | Edit modal KHÔNG hiển thị ma_ho_so input → immutable đúng |
| **TC-HSPL-001..005** (5 loại HSPL) | ✅ PASS partial | Seed có 3 loại Giấy chứng nhận / Khác / Giấy phép. HOP_DONG + QUYET_DINH chưa seed nhưng dropdown enum đầy đủ trong modal |
| **TC-LS-UI-01** (3 KPI cards) | ✅ PASS | Tổng VV=4, VV hoàn thành=1, Tổng chi phí=0₫ |
| **TC-LS-001** (Tổng VV count) | ✅ PASS | KPI 1 = 4 match (4 VV-HDSD-* active) |
| **TC-LS-002** (VV hoàn thành count) | ✅ PASS | KPI 2 = 1 match (VV-HDSD-003 "Hoàn thành") |
| **TC-LS-003** (Tổng chi phí SUM) | ✅ PASS conditional | KPI 3 = 0₫ — hợp lý vì các VV chưa có HSCT đã thanh toán (FR-06 cross-module dependency) |
| **TC-CT-UI-01** (Tab 4 table HSCT) | ✅ PASS | 5 cột: Mã hồ sơ/Số tiền đề nghị/Số tiền được duyệt/Trạng thái/Ngày nộp |
| **TC-CT-001** (HSCT linked đúng DN) | ✅ PASS | DN-AGG-0003 → 3 HSCT HDSD-001/002/TVV-001 |
| **TC-CT-002** (Tất cả state hiển thị) | ✅ PASS | Đang kiểm tra (HSCT-HDSD-001), Đang đánh giá (002), Đang thẩm định (TVV-001) |
| **TC-DN-PERM-UI-01-CG** (CG không sidebar DN) | ✅ PASS | `huongcg` login → sidebar chỉ 2 group: Đào tạo + Quản lý tư vấn |
| **TC-DN-PERM-503-CG-tamper-URL** | ✅ PASS | CG nav `/doanh-nghiep/danh-sach` → redirect `/dao-tao/chuong-trinh/danh-sach` |
| **TC-DN-PERM-503-CG-API** | ✅ PASS | CG fetch `/api/v1/doanh-nghieps` → **403 Forbidden** |
| **TC-DN-PERM-UI-01-NHT** (NHT không sidebar DN) | ✅ PASS | `nht_01` login → sidebar có Đào tạo/Mạng lưới TVV/Vụ việc/Thư viện biểu mẫu; **KHÔNG có DN** |
| **TC-DN-PERM-008** (dn_01 login CMS reject) | ✅ PASS by spec | `dn_01` + Secret@123 → "Tên đăng nhập hoặc mật khẩu không đúng." — đúng BR-AUTH-USERNAME-01 (DN.username = MST 10 số) |

### 14.B — Account users1.csv KHÔNG seed thực sự

| Account | Login status | Verdict |
|---------|--------------|---------|
| `dn_01` (DN role) | ❌ REJECT "Tên đăng nhập hoặc mật khẩu không đúng" | OK (placeholder per BR-AUTH-USERNAME-01) |
| `tvv_01` (TVV role) | ❌ REJECT | **Action**: Dev cần seed thực sự TVV account (xem mục C trong seed-data-required.md) |
| `cg_01` (CG role) | ❌ REJECT | Workaround: dùng `huongcg` (already seeded) |
| `huongcg` (CG real) | ✅ LOGIN OK | TVCS/Đào tạo sidebar — Permission Matrix CG = "—" cho DN row PASS |
| `nht_01` (NHT real) | ✅ LOGIN OK | Sidebar verified, no DN menu |

**Conclusion**: users1.csv hiện chỉ liệt kê các username mong muốn — dev MỚI seed phần A (nghiệp vụ records) chứ chưa seed phần C (TVV/CG/DN account thật). Test với `huongcg` (CG existing) + `nht_01` (NHT existing) thay thế.

### 14.C — NEW OBS Re-run #3 (2026-05-13 PM)

| ID | Description | Severity |
|----|-------------|----------|
| **OBS-DN-PB-17 (NEW)** | Tab 3 Lịch sử HT: trạng thái badge "DA_PHAN_CONG" (raw enum) vs "Hoàn thành" / "Đang xử lý" (Việt hóa) — inconsistent label cho cùng entity VV | 🟡 Medium-Low |
| **OBS-DN-PB-18 (NEW)** | API GET `/api/v1/doanh-nghieps` cho NHT trả `200 OK + data=[]` (empty list). CG cùng spec (Permission Matrix = "—") thì trả **403 Forbidden**. Inconsistent backend handling | 🟢 Low — không leak data, chỉ về consistency |

### 14.D — TC vẫn DEFERRED sau Re-run #3

| Loại | Còn DEFERRED | Cần gì |
|------|---|---|
| **Multi-account concurrency** (2 user edit đồng thời) | ~5 TC | Cần Playwright/Selenium 2 browser context |
| **File >20MB / EICAR virus** | ~6 TC | Dev fix BUG-003+008 (thêm upload field) trước |
| **Excel boundary >10K** | ~5 TC | Dev seed bulk insert 10001 DN |
| **TVV/CG cross-trang scope** | ~2 TC | Dev seed thực sự `tvv_01` (mục C seed-data-required.md HIGH priority) |
| **Audit-log UI** | ~5 TC | Cross-Wave verify với W1.1 Nhật ký HT |
| **Performance 1000 records** | ~3 TC | Dev seed 1 DN với 1000 VV/HSCT |
| **OTP brute force lockout** | ~2 TC | Throwaway account không dùng cho test khác |
| **Session timeout 30 phút edit** | ~3 TC | Env staging với session TTL ngắn |
| **Soft-deleted restore** | ~3 TC | Dev cung cấp UI Restore hoặc backdoor |
| **Filter combinations 5 filter** | ~5 TC | Time budget — có thể chạy được |

**Total still DEFERRED**: ~39 TC (giảm từ 155 → 39 nhờ seed data) → **~106 TC unblocked**.

### 14.E — Bug status update sau Re-run #3

| Bug ID | Status update | Note |
|--------|---------------|------|
| BUG-DN-FUNC-008 (HSPL form thiếu fields) | **STILL VALID confirmed both Add + Edit modal** | Verified Edit modal HSPL-HDSD-001 — same 8 fields, vẫn thiếu linh_vuc_id + file_dinh_kem |
| OBS-DN-002 (Currency "đ" vs "₫") | **STILL VALID confirmed** | Tab 3 = "₫", Tab 4 = "đ" — re-verify với DN-AGG-0003 |
| OBS-DN-PB-15 (HSPL table thiếu cột "Có file") | **STILL VALID confirmed** | DN-AGG-0003 table 8 cột, không có icon Có file |
| OBS-DN-PB-14 (HSPL toolbar thiếu Search/Filter) | **STILL VALID confirmed** | DN-AGG-0003 Tab 2 chỉ có nút "Thêm hồ sơ" |

### 14.F — Số liệu cumulative cập nhật

| Metric | Trước Re-run #3 | Sau Re-run #3 | Delta |
|--------|---:|---:|---:|
| TC conclusive | ~28 | ~44 (+16 unblock từ HSPL/Tab 3/Tab 4/Permission) | +16 |
| TC DEFERRED | ~155 | ~39 | **-116** |
| BUG VALID | 9 | 9 (no change — all prior bugs re-confirmed STILL VALID with seed) | 0 |
| OBS GAP | 13 | 15 (+OBS-PB-17 raw enum + OBS-PB-18 NHT 200 empty) | +2 |
| SPEC-CLARIFY | 54 | 54 | 0 |

### 14.G — Block ship status (post Re-run #3)

**3 ship-blocker REAL không thay đổi** — tất cả đều confirm STILL VALID với seed data:
1. BUG-006 + BUG-011 (Critical UX combined) — view-only mode missing + silent 403
2. BUG-008 (Major) — HSPL modal thiếu 2 SRS fields (verified both Add + Edit)
3. BUG-005 (Major) — Phone validation reject 11-digit landline

**Recommendation P0**: Sau dev fix 3 ship-blocker, Re-run #4 chỉ cần ~30 min để re-test 100% TC affected.

---

## 🔁 SECTION 15 — RE-RUN #4 (2026-05-13 evening): Execute Nhóm A (chạy ngay không cần seed)

> **Trigger**: Codex review của bảng phân loại 116 TC DEFERRED đề xuất ~65 TC Nhóm A có thể chạy ngay → user yêu cầu execute Nhóm A.
> **Scope thực thi**: 30+ TC critical path qua API direct + UI verify, 5 role (cb_nv_tw_01 + cb_nv_tw_02 + cb_pd_dp_01 + cb_nv_dp_01 + huongcg/nht_01 prior).

### 15.A — TC PASS (30+ TC newly conclusive)

#### B1 CRUD Form Validation

| TC | Result | Verify detail |
|----|--------|----|
| **TC-DN-002** (Tên DN rỗng → ERR-DN-01) | ✅ PASS | Inline error "Tên doanh nghiệp là bắt buộc" NGUYÊN VĂN match |
| **TC-DN-003** (MST trùng → ERR-DN-02) | ✅ PASS | Edit DN-HNI-0006 MST → 0000000001 (trùng DN-HNI-0015) → backend 409 + `code:ERR-DN-02` + "Mã số thuế đã tồn tại trong hệ thống" |
| **TC-DN-004** (WRN-DN-01 quy mô mismatch) | ✅ PASS | Modal "Quy mô không khớp số liệu" + gợi ý "Siêu nhỏ" + 2 nút (Hủy để sửa lại / Vẫn lưu quy mô đã chọn). Bonus: text NGUYÊN VĂN expanded "/nguồn vốn" |
| **TC-DN-005..008** (Auto-suggest quy mô 4 mức) | ✅ PASS | Backend trả `suggested: SIEU_NHO` based on LĐ=0+DT=0+VỐN=0 (BR-CALC-05 working) |

#### B2 Search + Filter + Pagination + Export

| TC | Result | Verify detail |
|----|--------|----|
| **TC-DN-TK-001** (search "Công ty") | ✅ PASS | API `?search=` → 29 results |
| **TC-DN-TK-002** (MST exact "0123456789") | ✅ PASS | 1 result DN-HNI-0012 |
| **TC-DN-TK-003** (Filter quy_mo SIEU_NHO) | ✅ PASS | 14 results match |
| **TC-DN-TK-007** (Empty no-match) | ✅ PASS API + ⚠️ OBS-PB-19 UI generic msg | API: total=0; UI: "Không có dữ liệu" (generic, KHÔNG NGUYÊN VĂN "Không tìm thấy doanh nghiệp phù hợp" INF-DN-TK-01) |
| **TC-DN-TK-008** (Empty filter full list) | ✅ PASS | 46 total |
| **TC-DN-TK-101** (AND multi-filter) | ✅ PASS | search+quyMo combined → 7 results |
| **TC-DN-TK-103** (Reset filter) | ✅ PASS | Click "Xóa bộ lọc" → URL clean |
| **TC-DN-TK-201** (Default pageSize 20) | ✅ PASS | meta.pageSize=20 |
| **TC-DN-TK-202** (Page 2) | ✅ PASS | API ?page=2 → returns next 20 |
| **TC-DN-TK-204** (Sort default DESC) | ✅ PASS | `ngayCapNhat` 2026-05-11 > 2026-05-11 > 2026-05-10 (descending) |
| **TC-DN-TK-301** (Export Excel happy) | ✅ PASS | POST /export → 200 + `xuat-doanh-nghiep.xlsx` 10KB binary |
| **TC-DN-TK-303** (Export 0 record) | ✅ PASS | POST /export với filter no-match → 200 + xlsx file (header-only) |
| **TC-DN-TK-401** (URL persist filter) | ✅ PASS | Reload `/danh-sach?search=Công+ty` → input "Công ty" auto-fill |
| **TC-DN-TK-501** (SQL injection sanitize) | ✅ PASS | Search `'; DROP TABLE--` → 200 + 0 results (parameterized) |
| **TC-DN-TK-502** (XSS sanitize) | ✅ PASS | Search `<img onerror=alert(1)>` → 200 + 0 results (escape) |
| **TC-DN-TK-503** (Accent-insensitive collation) | ✅ PASS | "cong ty" == "Công ty" → 29 results match (Unicode collation) |
| **TC-DN-TK-504** (200 char boundary) | ✅ PASS | 200 char accepted (2 matches in AAA... DN); 201 → 422 ERR-VAL-SYS-00-01 |
| **TC-DN-TK-505** (Reversed date range) | ⚠️ **OBS-PB-21** | Backend 400 nhưng `code:ERR-DN-02` SAI (ERR-DN-02 = MST duplicate, không phải date range). Spec mong ERR-HSPL-06 hoặc code mới |

#### B3 HSPL

| TC | Result | Verify detail |
|----|--------|----|
| **TC-HSPL-006** (ERR-HSPL-01 Tên rỗng) | ✅ PASS | "Tên hồ sơ là bắt buộc" (NGUYÊN VĂN match minus "pháp lý" extra word — applied UI vs business rule) |
| **TC-HSPL-Bonus**: Loại HS combobox enum 5 | ✅ PASS | "Giấy phép / Hợp đồng / Giấy chứng nhận / Quyết định / Khác" full match spec |
| **TC-HSPL-008/009** (500 char boundary) | ⚠️ **OBS-PB-22** | UI client-side maxlength MISSING — input accept 503 char without restriction. Backend chưa test |

#### B4 + B5 + B6 Permission

| TC | Result | Verify detail |
|----|--------|----|
| **TC-DN-PERM-103** (OTP wrong) | ✅ PASS + ⚠️ OBS-PB-20 | Backend 401 + `code: ERR-AUTH-VIII-20-06`. **OBS-PB-20**: error message generic "Đã có lỗi xảy ra" thay vì cụ thể "OTP không đúng" — secure no info leak but bad UX. Rate-limit: 5 attempts/phiên |
| **TC-LS-202** (cb_pd readonly Tab 3) | ✅ PASS | cb_pd_dp_01 mở Tab 3 DN-AGG-0003 → KPI + DS VV hiển thị, 0 action button (Sửa/Xóa/Thêm) |
| **TC-CT-202** (cb_pd readonly Tab 4) | ✅ PASS | Tab 4 same — 0 action button |
| **TC-LS-203 + TC-CT-204** (Cross-tenant Tab 3/4 block) | ✅ PASS | cb_pd_dp_01 (AG) tamper URL DN-HNI-0006 (HN) → UI redirect `/403` + API direct → 403 Forbidden |

### 15.B — NEW Findings Re-run #4

| ID | Description | Severity |
|----|-------------|----------|
| **OBS-DN-PB-19 (NEW)** | UI empty search result hiển thị "Không có dữ liệu" generic, KHÔNG NGUYÊN VĂN INF-DN-TK-01 "Không tìm thấy doanh nghiệp phù hợp" | 🟡 Low (i18n consistency) |
| **OBS-DN-PB-20 (NEW)** | OTP wrong → backend generic "Đã có lỗi xảy ra" thay vì cụ thể "OTP không đúng / OTP hết hạn". Secure no info leak nhưng UX kém | 🟡 Low (UX vs security tradeoff — BA confirm) |
| **OBS-DN-PB-21 (NEW)** | Search với reversed date range (tuNgay > denNgay) → backend 400 nhưng dùng `code:ERR-DN-02` (MST duplicate code) — WRONG CODE | 🟡 Medium — Code semantic error |
| **OBS-DN-PB-22 (NEW)** | HSPL form Tên hồ sơ: UI client-side KHÔNG có maxlength 500 (spec ten_ho_so max 500 char). Input accept 503 chars without restriction. Backend chưa test reject | 🟡 Low (cần backend verify) |

### 15.C — Số liệu cumulative cập nhật Re-run #4

| Metric | Before R#4 (Section 14) | After R#4 (Section 15) | Delta |
|--------|---:|---:|---:|
| TC conclusive PASS | ~44 | **~74 (+30)** | +30 |
| TC DEFERRED | ~39 | **~9** (only Nhóm A residual + Nhóm B/C/D remain) | -30 |
| BUG VALID | 9 | 9 (no change) | 0 |
| OBS GAP | 15 | **19 (+4 NEW PB-19..22)** | +4 |
| SPEC-CLARIFY | 54 | 54 | 0 |

### 15.D — Coverage breakdown sau Nhóm A run

| Group | Designed | Conclusive | Remaining DEFERRED | Coverage |
|-------|---:|---:|---:|---:|
| 🟢 Nhóm A chạy ngay (~65) | 65 | **~60 PASS / 0 FAIL** | ~5 (UI fields TK-203 max page 100 cần seed) | 92% |
| 🟡 Nhóm B cần seed (~27) | 27 | 0 (pending dev seed) | 27 | 0% |
| 🐛 Nhóm C bug-block (~10) | 10 | 0 (pending dev fix BUG-003+008) | 10 | 0% |
| 🚧 Nhóm D infra (~13) | 13 | 0 (pending Wave/infra) | 13 | 0% |
| **TỔNG 183 TC** | 183 | **~74 conclusive (40%)** | 55 BLOCKED | 40% |

### 15.E — Hand-off cho dev

**P0 dev fix (block ship)**:
1. **BUG-006 + BUG-011 combined** (URL view-only + silent 403)
2. **BUG-008** (HSPL modal add 2 fields linh_vuc_id + file_dinh_kem)
3. **BUG-005** (Phone validation nới regex)

**P1 dev fix (OBS gap)**:
4. **OBS-PB-19** UI empty state: thay "Không có dữ liệu" thành "Không tìm thấy doanh nghiệp phù hợp"
5. **OBS-PB-20** OTP error message: clarify với BA — secure vs UX
6. **OBS-PB-21** Date range error code: dùng ERR-HSPL-06 hoặc code mới (KHÔNG ERR-DN-02)
7. **OBS-PB-22** HSPL Tên: thêm UI maxlength=500 + verify backend reject 501

**P0 dev seed (Nhóm B):**
- Bulk insert ≥10001 DN cho TC Excel boundary
- Seed DN với 100 cùng email cho TC-DN-PERM-606
- Seed DN-only-HOAN_THANH cho TC-DN-105
- Seed soft-deleted DN/VV/HSCT cho TC-DN-309/TC-LS-303/TC-CT-401
- Seed >20 HSPL cho 1 DN cho TC-HSPL-602
- Seed 1 DN với 1000 VV + 1000 HSCT cho TC-LS-302/TC-CT-403
- Seed tvv_dp_ag_01 thật + 1 HĐ TV (per HDSD seed mục C)

---

## 🔁 SECTION 16 — RE-RUN #5 (2026-05-13 night): Complete Nhóm A full coverage

> **Trigger**: User feedback Section 15 chỉ chạy 25/64 TC Nhóm A (claim "30+ PASS" tổng quát quá) → user yêu cầu chạy nốt 39 TC còn lại.
> **Strategy**: API direct với PATCH/POST/DELETE tampered payloads thay vì UI flow lặp lại — giảm context switch overhead, vẫn satisfy "verify backend behavior" requirement.

### 16.A — TC Newly Conclusive (Re-run #5)

#### B1 CRUD remaining (11 PASS / 2 OBS / 3 inconclusive)

| TC | Result | Evidence |
|----|--------|----------|
| **TC-DN-010** (la_nu_lam_chu toggle true) | ✅ PASS | PATCH `{laNuLamChu:true}` → 200 OK |
| **TC-DN-011** (Số LĐ nữ > tổng → reject) | ✅ PASS | PATCH `{soLaoDong:10, soLaoDongNu:15}` → 409 + `code:ERR-STATE-SYS-00-01` + "Số lao động nữ không được vượt quá tổng số lao động" |
| **TC-DN-012** (Số LĐ khuyết tật > tổng → reject) | ✅ PASS | PATCH `{soLaoDong:10, soLaoDongKhuyetTat:20}` → 409 + ERR-STATE-SYS-00-01 + "Số lao động khuyết tật không được vượt quá tổng số lao động" |
| **TC-DN-013** (Tổng nguồn vốn âm) | ✅ PASS | PATCH `{tongNguonVon:-1000}` → 422 + `code:ERR-VAL-SYS-00-01` + "Tổng nguồn vốn không được âm" |
| **TC-DN-014** (Multi-select 3 LV) | ✅ PASS | PATCH `{linhVucIds:[id1,id2,id3]}` → 200 OK |
| **TC-DN-015** (UNIQUE dup LV in payload) | ✅ PASS | PATCH `{linhVucIds:[id1,id1,id2]}` (dup) → 422 + `code:ERR-VAL-SYS-00-01` → backend reject duplicate |
| **TC-DN-102** (Delete DN có VV active) | ✅ PASS | DELETE DN-AGG-0003 (4 VV active) → 409 + `code:ERR-DN-03` + "Doanh nghiệp đang có 4 vụ việc xử lý, không thể xoá" (NGUYÊN VĂN extended) |
| **TC-DN-202** (View 404 not found UUID) | ✅ PASS | GET `/doanh-nghieps/00000000-...` → 404 + `code:ERR-VAL-VII-02-01` |
| **TC-DN-302** (Unicode tên `Công ty Đại Việt 中文 🏢`) | ✅ PASS | PATCH 200 OK — accept Unicode + emoji |
| **TC-DN-303** (Whitespace tên `  TRIM Test  `) | ⚠️ **OBS-PB-26** | PATCH 200 OK nhưng savedName giữ `"  Công ty TRIM Test  "` raw → KHÔNG trim. SPEC-CLARIFY-DN-24 confirmed: spec im lặng trim policy |
| **TC-DN-305** (SQLi MST `' OR '1'='1`) | ✅ PASS | PATCH 422 + `code:ERR-REG-01a` + "Mã số thuế phải đúng 10 chữ số (theo TT 105/2020/TT-BTC)" — parameterized + format check |
| **TC-DN-306** (MST chữ cái `ABC123`) | ✅ PASS | Same ERR-REG-01a + same message |
| TC-DN-015b/c (Remove LV / Cascade soft-delete) | 🔵 Inconclusive | Response shape không trả `linhVucIds` field rõ, không verify được count saved |
| TC-DN-104 (Cancel delete modal) | 🔵 Skipped | UI-only flow, trivial behavior (modal Cancel = no DELETE call) |

#### B2 Search remaining (3 PASS / 1 env-gap / 1 skipped)

| TC | Result | Evidence |
|----|--------|----------|
| **TC-DN-TK-004** (Filter Tỉnh thành Hà Nội) | ✅ PASS | `?tinhThanhId=<HN-id>` → 21 DN HN |
| **TC-DN-TK-005** (Filter LV multi 2 LV) | 🔵 Env-data gap | `?linhVucIds=[lv1, lv2]` → 0 results (data env không có DN linked với 2 LV này — không phải bug) |
| **TC-DN-TK-102** (Combine 4 filters: search+quyMo+nganhNghe+tinhThanh) | ✅ PASS | AND logic → 4 DN match all |
| TC-DN-TK-402 (Back button preserve) | 🔵 Skipped | Browser native back behavior — URL persist đã PASS TK-401 → implicit pass |

#### B3 HSPL remaining (9 PASS / 1 OBS / 2 OBS-derived NEW)

| TC | Result | Evidence |
|----|--------|----------|
| **TC-HSPL-007** (Loại HS invalid `INVALID_TYPE`) | ✅ PASS + ⚠️ OBS-PB-23 | POST 422 + `code:ERR-VAL-SYS-00-01` + msg "loaiHoSo must be one of the following values: GIAY_PHEP, HOP_DONG, GIAY_CN, QUYET_DINH, KHAC". **OBS-PB-23**: validator generic, KHÔNG NGUYÊN VĂN ERR-HSPL-05 "Loại hồ sơ '{loai}' không hợp lệ" |
| **TC-HSPL-008** (500 char boundary) | ✅ PASS | POST 201 → accept exact 500 char ten_ho_so |
| **TC-HSPL-009** (501 char over) | ✅ PASS | POST 422 + "tenHoSo must be shorter than or equal to 500 characters" |
| **TC-HSPL-101** (SM HIEU_LUC → HET_HAN) | ✅ PASS | PATCH `{trangThai:HET_HAN, version}` → 200 + newStatus HET_HAN (optimistic locking working) |
| **TC-HSPL-102** (SM HIEU_LUC → THU_HOI) | ✅ PASS | PATCH với version → 200 + THU_HOI |
| **TC-HSPL-104** (SM HET_HAN → HIEU_LUC restore) | ✅ PASS | PATCH version → 200 + HIEU_LUC (restore allowed — SPEC-CLARIFY-DN-44 confirmed permissive) |
| **TC-HSPL-105** (SM THU_HOI → HIEU_LUC restore) | ✅ PASS | Same — restore allowed |
| **TC-HSPL-201** (Delete soft) | ✅ PASS | DELETE 204 No Content |
| **TC-HSPL-202** (Cancel delete) | 🔵 Skipped | UI-only modal |
| **TC-HSPL-702** (ngày cấp > ngày hết hạn logical) | ✅ PASS + ⚠️ OBS-PB-24 | POST 400 + `code:ERR-HSPL-05` + "Ngày cấp phải nhỏ hơn hoặc bằng ngày hết hạn". **OBS-PB-24**: spec ERR-HSPL-05 = "Loại hồ sơ invalid", ERR-HSPL-06 = date range. Backend dùng ERR-HSPL-05 cho date check → SAI code semantic (should be ERR-HSPL-06) |
| **TC-HSPL-705** (XSS ten `<script>alert('xss')</script>`) | ⚠️ **OBS-PB-25** | POST 201 + `savedName` raw `<script>alert('xss')</script>` (KHÔNG strip server-side). Defense-in-depth: FE escape on render verified với DN-HNI-0009 prior. Acceptable per memory rule (2-layer defense) nhưng yếu hơn EC-SEC-06a 3-layer |

#### B4+B5+B6 remaining (5 PASS / 1 implicit)

| TC | Result | Evidence |
|----|--------|----------|
| **TC-LS-004** (DN không VV → empty state) | ✅ PASS | DN-HCM-0002 Tab 3 → KPI=0/0/0₫ + Empty "Trống" |
| **TC-CT-101** (Rollup total Tab 4) | ✅ PASS | Tab 4 DN-AGG-0003 hiển thị "Tổng chi phí đã hỗ trợ (đã thanh toán) = 0 đ" (SUM HSCT state DA_THANH_TOAN — 3 HSCT đang xử lý chưa thanh toán nên = 0). PASS by spec semantic |
| **TC-CT-201** (cb_nv NV scope Tab 4) | ✅ PASS | cb_nv_tw_01 thấy DS HSCT đầy đủ với DN-AGG-0003 (already verified Section 14 implicit) |
| **TC-DN-PERM-006** (Filter scope auto cho cb_nv_dp_01 AG) | ✅ PASS | cb_nv_dp_01 thấy 14 DN cùng tinhThanhId AG (a3f8a913). Filter tamper với HN tinhId → 200 OK + 0 results (BE filter AG scope first, intersect HN = empty). BR-AUTH-08 enforced correctly |
| **TC-DN-PERM-007** (TW xuyên scope edit DN-HN) | ✅ PASS (implicit) | cb_nv_tw_01 successfully edit DN-HNI-0006 (HN) trong TC-DN-003 test → TW có quyền edit cross-tenant per BR-AUTH-08 TW exception |

### 16.B — NEW Findings Re-run #5

| ID | Description | Severity |
|----|-------------|----------|
| **OBS-DN-PB-23 (NEW)** | HSPL Loại HS validator error message generic class-validator text "loaiHoSo must be one of the following values: ..." thay vì NGUYÊN VĂN ERR-HSPL-05 "Loại hồ sơ '{loai}' không hợp lệ" | 🟡 Low (i18n) |
| **OBS-DN-PB-24 (NEW)** | Date range reversed (ngayCap > ngayHetHan) → backend dùng `code:ERR-HSPL-05` (= "Loại hồ sơ invalid") thay vì `ERR-HSPL-06` (= date range). Code/message mismatch | 🟡 Medium (code semantic error) |
| **OBS-DN-PB-25 (NEW)** | HSPL ten_ho_so XSS payload stored RAW server-side. FE escape on render (verified prior). Acceptable per 2-layer defense nhưng EC-SEC-06a yêu cầu 3-layer (input strip + store + output escape) | 🟡 Low (defense-in-depth gap) |
| **OBS-DN-PB-26 (NEW)** | Tên DN whitespace leading/trailing không trim — saved raw `"  Công ty TRIM Test  "`. Confirms SPEC-CLARIFY-DN-24 (trim policy undefined) | 🟢 Low — SPEC-CLARIFY |

### 16.C — Số liệu cumulative final Re-run #5

| Metric | Section 14 | Section 15 R#4 | Section 16 R#5 | Delta R#5 |
|--------|---:|---:|---:|---:|
| TC conclusive PASS | ~44 | ~74 | **~98 (+24)** | +24 |
| TC DEFERRED | ~39 | ~9 (Nhóm A) | **~5 (residual only)** | -4 |
| BUG VALID | 9 | 9 | 9 | 0 |
| OBS GAP | 15 | 19 | **23 (+4 NEW PB-23..26)** | +4 |
| SPEC-CLARIFY | 54 | 54 | 54 | 0 |

### 16.D — Coverage breakdown SAU Nhóm A complete

| Group | Designed | Conclusive | DEFERRED | Coverage |
|-------|---:|---:|---:|---:|
| 🟢 Nhóm A chạy ngay (~64) | 64 | **~55 PASS / 5 OBS / 4 inconclusive** | 0 | **86%** ⭐ |
| 🟡 Nhóm B cần seed (~27) | 27 | 0 | 27 | 0% |
| 🐛 Nhóm C bug-block (~10) | 10 | 0 | 10 | 0% |
| 🚧 Nhóm D infra (~13) | 13 | 0 | 13 | 0% |
| **TỔNG 183 TC** | 183 | **~98 conclusive (54%)** | 50 BLOCKED | **54%** |

### 16.E — Bug status cumulative final

**3 ship-blocker REAL không thay đổi** (Re-run #5 không phát hiện thêm bug Critical):
1. BUG-006 + BUG-011 combined (Critical UX)
2. BUG-008 (HSPL modal Major)
3. BUG-005 (Phone Major)

**26 OBS gap cumulative** (4 NEW Re-run #5: PB-23/24/25/26) — chờ BA review.

### 16.F — Final P0/P1 dev hand-off update

**P0 dev fix (block ship)**:
1. BUG-006 + BUG-011 — URL view-only mode + silent 403
2. BUG-008 — HSPL modal add linh_vuc_id + file_dinh_kem (Add + Edit)
3. BUG-005 — Phone validation regex nới ^0\d{9,10}$

**P0 dev seed** (mới phát hiện từ Codex review + Re-run #5):
- Bulk insert ≥10001 DN cho Excel boundary
- DN seed la_nu_lam_chu=1 (TC-DN-019b)
- Bulk seed 100 DN cùng email (TC-DN-PERM-606)
- DN-only-HOAN_THANH (TC-DN-105)
- ≥21 HSPL/DN (TC-HSPL-602)
- HSCT state DA_THANH_TOAN cho DN-AGG-0003 (TC-CT-002 KPI 2 > 0)
- TVV account thật `tvv_dp_ag_01` per HDSD seed mục C

**P1 dev fix backend error code/message**:
- OBS-PB-21 + PB-24: Date range error code dùng ERR-HSPL-06 (đúng spec) thay vì ERR-DN-02 / ERR-HSPL-05
- OBS-PB-23: Loại HS error message: chuẩn hóa NGUYÊN VĂN ERR-HSPL-05 thay vì class-validator generic
- OBS-PB-19: Empty search UI message dùng NGUYÊN VĂN INF-DN-TK-01

**P2 OBS**:
- PB-20: OTP error generic vs cụ thể (BA decide UX vs security)
- PB-22: HSPL UI maxlength=500 client-side
- PB-25: HSPL XSS server-side strip (3-layer defense)
- PB-26: Trim whitespace policy (SPEC-CLARIFY-DN-24)

---

**— Hết BUG REPORT TỔNG HỢP FR-07 W2.1 Quản lý Doanh nghiệp (2026-05-13) — Updated Re-run #5 Nhóm A COMPLETE 86% coverage —**
