# BUG REPORT TỔNG HỢP — FR-VI Đánh giá Hiệu quả HTPL (Phase B execution)

> **Ngày cập nhật**: 2026-05-11
> **Module**: FR-08 / Nhóm VI Đánh giá Hiệu quả HTPL (W4.4)
> **Session executed**: Phase B 2026-05-11 — 7 file/169 TC
> **Reports nguồn**:
> - `report-01-TC-FR-VI-01-lap-ke-hoach/` (37 TC) — 5 BUG + 5 OBS
> - `report-02-TC-FR-VI-02-thiet-lap-tieu-chi/` (19 TC) — 2 BUG + 3 OBS
> - `report-03-TC-FR-VI-03-04-phan-cong-duyet-pc/` (28 TC) — 0 BUG + 1 OBS Investigate
> - `report-04-TC-FR-VI-05-06-chon-vv-cham-diem/` (29 TC) — 0 BUG + 0 OBS (29 DEFERRED chain)
> - `report-05-TC-FR-VI-07-08-09-bao-cao-trinh-duyet/` (32 TC) — 0 BUG + 0 OBS (32 DEFERRED chain)
> - `report-06-TC-FR-VI-10-nhan-ket-qua/` (8 TC) — 0 BUG + 0 OBS (8 DEFERRED chain)
> - `report-07-TC-permission-matrix/` (16 TC) — 0 BUG + 0 OBS (16 DEFERRED multi-role)
> - Summary: `_aggregate-w44-phase-b-2026-05-11.md`
>
> **Total TC executed**: 9/169 conclusive (5.3%) — 4 PASS + 2 PASS-DEVIATE + 3 FAIL + 24 BLOCKED + 136 DEFERRED
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` **FAIL trong session** ("Could not find NotebookLM chat input") → fallback **SRS local** `srs-fr-08-danh-gia.-v3.1.md` single-source. Cần re-verify NotebookLM round 2.
> **Account chính**: cb_nv_tw_02 (fallback do cb_nv_tw_01 rate-limited HTTP 429/401) / Secret@123 / OTP 666666

---

## 🔄 Session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | Need re-verify |
|----|----|----|----|----|
| Smoke 2026-05-03 (memory `fr08_smoke_findings.md`) | 6 bug (1 Critical Tab Tiêu chí 0 action + 2 High API 404 + 3 Medium/Low form) | TBD | TBD | **6 — cần round 2 verify** |
| Phase B 2026-05-11 (cumulative 7 file) | 7 BUG + 9 OBS | 7 BUG VALID + 9 OBS | 0 | 0 |
| **CUMULATIVE** | **13 BUG + 9 OBS (active estimate)** | **7 BUG VALID Phase B (single-source)** | **0** | **6 smoke + 7 Phase B → 2-source** |

> Note: 6 smoke bug từ 2026-05-03 chưa re-verify trong session này do session constraints. Phase B mới chỉ thấy module URL `/danh-gia/ke-hoach/danh-sach` (smoke confirm) — Tab Tiêu chí 0 action có thể đã fix (Phase B thấy Tab Tiêu chí có 3 button [+ Thêm tiêu chí] [Nhập từ danh mục] [Lưu thay đổi] active).

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Smoke 2026-05-03 | Phase B 2026-05-11 | Cumulative VALID | Block ship |
|-----------|------------------|---------------------|------------------|------------|
| 🔴 BUG Blocker / Critical | 1 (Tab Tiêu chí 0 action) | 1 (BUG-DG-KH-001 co_quan_duoc_danh_gia_id MISSING) | **1** (KH-001 NEW) | **YES** |
| 🟠 BUG High | 2 (API 404) | 0 | TBD (smoke re-verify) | — |
| 🟡 BUG Major | 0 | 2 (KH-002 file_dinh_kem + KH-003 bảng list 9 vs 18 cột) | **2** | YES |
| 🟢 BUG Medium | 3 (form gaps) | 3 (KH-004 5 tabs + TC-001 spinbox + TC-002 cột bảng) | **3 NEW + 3 smoke** | NO (UX gaps) |
| 🟢 BUG Low | 0 | 1 (KH-005 spinbox valuemax=0) | **1** | NO |
| 🟡 OBS Major | 0 | 0 | 0 | — |
| 🟡 OBS Investigate | 0 | 1 (PC-001 auto state transition) | **1** | NO (chờ BA) |
| 🟢 OBS Low / SPEC-CLARIFY | 0 | 8 (B1 6 + B2 3 ngoài cols) | **8** | NO |
| 📋 SPEC-CLARIFY active | 0 | 11 (LKHB1-01..06 + TCB2-01..04 + PCB3-01) | **11** | BA review |
| ❌ Endpoint MISSING / Chain block | 0 | 136 DEFERRED (B4-B7 chain) | **136** | NO (chờ chain unblock) |
| **Tổng VALID** | — | — | **7 BUG + 1 OBS Investigate + 8 OBS Low + 11 SPEC** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCKER (BLOCK SHIP)

### BUG-DG-KH-001 (Critical, Phase B 2026-05-11) — Form Tạo KH thiếu field `co_quan_duoc_danh_gia_id` (v3.5 CR-10)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — **Block ship** — Vi phạm v3.5 CR-10 mandatory field |
| **Module** | FR-VI-01 (UC83) — Form Tạo kế hoạch đánh giá |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-DG-KH-006 (happy path), TC-DG-KH-029 (required), TC-DG-KH-030 (FK exclusion) — BLOCKED |
| **2-source verified** | ⚠️ SRS local single-source (NotebookLM tool FAIL) — `srs-fr-08-danh-gia.-v3.1.md` entity col #16 |
| **Detail file** | [`report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md`](report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md) |

**Mô tả**: Form "Tạo kế hoạch đánh giá" (modal mở từ button [+ Tạo kế hoạch] tại `/danh-gia/ke-hoach/danh-sach`) thiếu field "Cơ quan được đánh giá" — `co_quan_duoc_danh_gia_id` bắt buộc per v3.5 CR-10 (Q-07 BA chốt).

**Steps tái hiện**:
1. Login `cb_nv_tw_02` / Secret@123 / OTP 666666.
2. Navigate `/danh-gia/ke-hoach/danh-sach`.
3. Click `[+ Tạo kế hoạch]`.
4. Modal mở.
5. Quan sát form: chỉ thấy 6 field (Tên đợt / Mục tiêu / Tần suất / Đối tượng / Thời gian bắt đầu / Thời gian kết thúc / Ghi chú).

**SRS NGUYÊN VĂN (`srs-fr-08-danh-gia.-v3.1.md` entity KE_HOACH_DANH_GIA col #16)**:
```
| 16 | co_quan_duoc_danh_gia_id | identifier | Y | FK → DON_VI, ràng buộc "Khác don_vi_id user lập" | — | Cơ quan được đánh giá (CR-10 v3.5, Q-07) |
```

**Impact**:
- 🔴 Block TC-DG-KH-006 (happy path tạo đợt mới đúng spec)
- 🔴 Block TC-DG-KH-029 (required validation)
- 🔴 Block TC-DG-KH-030 (FK exclusion don_vi_id)
- 🔴 Block TC-DG-KH-035 (FK invalid)
- 🔴 Khi POST `/api/danh-gia/ke-hoach` không có field này → vi phạm DB schema NOT NULL → 500 hoặc data sai
- 🔴 Cascade block toàn module FR-VI-10 "Nhận kết quả" (cơ quan được ĐG phải có để gửi kết quả)

**Suggested fix**:
- FE form bổ sung dropdown C10 "Cơ quan được đánh giá" — bắt buộc, hiển thị danh sách DON_VI loại trừ `don_vi_id` user lập (per ràng buộc "Khác don_vi_id")
- Backend POST/PUT `/api/danh-gia/ke-hoach` validate `co_quan_duoc_danh_gia_id != current_user.don_vi_id`

**Ship-blocker**: **YES** — vi phạm mandatory field v3.5, không thể UAT.

---

## 🟠 SECTION 2 — BUGS MAJOR (NEED FIX BEFORE SHIP)

### BUG-DG-KH-002 (Major, Phase B 2026-05-11) — Form Tạo KH thiếu field `file_dinh_kem` (v3.5 CR-07)

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — Block UC83 đầy đủ payload + Block TC upload boundary |
| **Module** | FR-VI-01 (UC83) — Form Tạo kế hoạch |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-DG-KH-027 (19MB happy), TC-DG-KH-028 (>20MB block), TC-DG-KH-034 (whitelist) — BLOCKED |
| **2-source verified** | ⚠️ SRS local single-source — entity col #15 |
| **Detail file** | [`report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md`](report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md) |

**Mô tả**: Form Tạo kế hoạch không có UI upload file đính kèm. Theo v3.5 CR-07 col #15 KE_HOACH_DANH_GIA: hỗ trợ `file_dinh_kem` PDF/DOC/DOCX/XLS/XLSX max 20MB/file.

**Steps tái hiện**:
1. Login cb_nv_tw_02 / Secret@123.
2. Vào `/danh-gia/ke-hoach/danh-sach` → Click [+ Tạo kế hoạch].
3. Cuộn xuống form tìm dropzone/upload button.

**KQ thực tế**: KHÔNG có UI upload. Field `file_dinh_kem` chỉ tồn tại schema không có UI.

**Impact**: Block TC-027/028/034 + workflow đính kèm văn bản KH (vd quyết định phê duyệt, biên bản họp lập KH).

**Suggested fix**: FE thêm Upload control multi-file PDF/DOC/DOCX/XLS/XLSX max 20MB/file + extension whitelist validation.

**Ship-blocker**: YES (workaround không có).

---

### BUG-DG-KH-003 (Major, Phase B 2026-05-11) — Bảng list 9 cột vs SRS 18 cột (thiếu Checkbox + Người tạo + Hành động icons)

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — Block batch operations + per-row CRUD UI |
| **Module** | FR-VI-01 / SCR-VI-01 Phần A Danh sách đợt |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-DG-KH-001 (structure), TC-DG-KH-011/012/013/014 (Sửa/Xóa via icon), TC-DG-KH-037 (Batch delete) — BLOCKED |
| **2-source verified** | ⚠️ SRS local single-source — SCR-VI-01 line 794-815 |
| **Detail file** | [`report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md`](report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md) |

**Mô tả**: Bảng `/danh-gia/ke-hoach/danh-sach` chỉ hiển thị 9 cột vs SRS 18 cột.

**UI thực tế (9 cột)**: MÃ KẾ HOẠCH / TÊN ĐỢT / TẦN SUẤT / ĐỐI TƯỢNG / TỪ NGÀY / ĐẾN NGÀY / SỐ VỤ VIỆC / TRẠNG THÁI / NGÀY TẠO

**SRS spec (18 cột — line 794-815)**:
- Cột #9 **Checkbox** ❌ MISSING
- Cột #10 Mã đợt ✅
- Cột #11 Tên đợt ✅
- Cột #12 Tần suất ✅
- Cột #13 Đối tượng ✅
- Cột #14 Kỳ đánh giá → split thành "Từ ngày" + "Đến ngày" (UX OK)
- Cột #15 Trạng thái ✅
- Cột #16 **Người tạo** ❌ MISSING
- Cột #17 Ngày tạo ✅
- Cột #18 **Hành động** (icon-group Xem/Sửa/Xóa) ❌ MISSING

UI BONUS: "Số vụ việc" — không có trong spec nhưng UX add value.

**Impact**:
- 🔴 Block TC-DG-KH-037 (Batch delete checkbox) — không có Checkbox column
- 🟠 Block TC-DG-KH-011/012 (Sửa via icon) — không có Hành động icons → fallback detail route
- 🟠 Block TC-DG-KH-013/014 (Xóa via icon) — same
- 🟡 Block TC-DG-KH-001 (structure verify 18 cột)

**Suggested fix**:
- Add cột Checkbox đầu bảng (cho batch select)
- Add cột Người tạo (họ tên CB NV)
- Add cột Hành động cuối bảng với 3 icons:
  - Xem (eye) — luôn hiển thị
  - Sửa (edit) — chỉ enabled khi state ∈ {LAP_KE_HOACH, PHAN_CONG}
  - Xóa (delete) — chỉ enabled khi state = LAP_KE_HOACH

**Ship-blocker**: YES (block batch operations).

---

## 🟡 SECTION 3 — BUGS MEDIUM

### BUG-DG-KH-004 (Medium, Phase B 2026-05-11) — Detail page 5 tabs vs SRS 4 tabs (split "Thực hiện chấm điểm")

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium — Spec deviation, không block functional |
| **Module** | FR-VI-01 Phần B Chi tiết đợt |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-DG-KH-016 |
| **2-source verified** | ⚠️ SRS local single-source — line 829 |
| **Detail file** | [`report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md`](report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md) |

**Mô tả**: Click mã đợt mở chi tiết `/danh-gia/ke-hoach/{uuid}` — UI có 5 tabs thay vì 4 theo spec.

**Spec line 829**: 4 Tabs — Tiêu chí / Phân công / Thực hiện chấm điểm / Báo cáo
**UI thực tế**: 5 Tabs — Tiêu chí / Phân công / **Thực hiện** / **Chấm điểm** / Báo cáo (split Tab 3)

**Impact**: UC87 (Chọn VV) + UC88 (Chấm điểm) tách riêng tab. Cần BA chốt design intentional hay implementation drift.

**Suggested fix**: Update SRS line 829 → "5 Tabs" với mapping UC87 (Tab Thực hiện) + UC88 (Tab Chấm điểm) riêng. Hoặc gộp lại theo spec.

**Ship-blocker**: NO (functional vẫn cover, depends BA design choice).

---

### BUG-DG-TC-001 (Medium, Phase B 2026-05-11) — Spinbox "Điểm tối đa" valuemax=0 (list view + modal Thêm)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium — Spinner UI blocked, workaround keyboard input |
| **Module** | FR-VI-02 (UC84) Tab Tiêu chí |
| **Status** | OPEN (NEW Phase B 2026-05-11) — cùng pattern BUG-CT-FUNC-004 (FR-06 Chi trả) |
| **TC liên quan** | TC-DG-TC-001 + TC-DG-TC-018 |
| **2-source verified** | ⚠️ SRS local single-source — line 836 + entity col #6 line 1084 |
| **Detail file** | [`report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md`](report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md) |

**Mô tả**: Spinbox cột "Điểm tối đa" có attribute `valuemax="0" valuemin="1" value="10"` — self-contradictory. Spinner up button không hoạt động.

**Cả 2 vị trí bị affected**:
- List view Tab Tiêu chí (row tiêu chí có sẵn)
- Modal "Thêm tiêu chí" — field Điểm tối đa

**SRS spec line 836**: "Điểm tối đa (C09 number > 0)"
**Entity col #6 line 1084**: `diem_toi_da number, default 10`

**Suggested fix**: FE set `aria-valuemax` thành số dương hợp lý (vd 100 cho điểm bậc tiêu chí, hoặc 1000 unbounded). Verify spinner up button hoạt động.

**Ship-blocker**: NO (workaround typing).

---

### BUG-DG-TC-002 (Medium, Phase B 2026-05-11) — Cột bảng Tab Tiêu chí khác SCR-VI-01 spec (UI = entity schema)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium — Internal SRS inconsistency, cần BA chốt |
| **Module** | FR-VI-02 / SCR-VI-01 Tab 1 |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-DG-TC-001 |
| **2-source verified** | ⚠️ SRS local — line 836 (SCR) vs line 1071-1091 (entity) |
| **Detail file** | [`report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md`](report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md) |

**Mô tả**: Cột bảng Tab Tiêu chí UI = entity TIEU_CHI_DANH_GIA schema, KHÔNG match SCR-VI-01 spec line 836.

**SCR-VI-01 spec (line 836)**: STT / Tên tiêu chí / **Mô tả** / Trọng số / Điểm tối đa / **Thứ tự** / Hành động
**UI thực tế**: STT / Tên tiêu chí / **Nhóm tiêu chí** / Trọng số (%) / Điểm tối đa / **Trạng thái** / Thao tác

UI bỏ "Mô tả" + "Thứ tự" (drag&drop), thêm "Nhóm tiêu chí" + "Trạng thái" (match entity col #4 + #7).

**Impact**: Block TC-DG-TC-008 (Drag&drop reorder — không có UI cột "Thứ tự" + drag handle).

**Suggested fix**: BA chốt:
- Option A: Update SCR-VI-01 → match entity (UI hiện tại OK)
- Option B: Update entity thêm `mo_ta` + `thu_tu` → UI add cột

**Ship-blocker**: NO.

---

## 🔵 SECTION 4 — BUGS LOW

### BUG-DG-KH-005 (Low, Phase B 2026-05-11) — Spinbox "Điểm tối đa" trên Tab Tiêu chí của chi tiết đợt cũng valuemax=0

| Field | Value |
|-------|-------|
| **Severity** | 🔵 Low — Trùng pattern BUG-DG-TC-001 (cùng spinbox component) |
| **Module** | FR-VI-01 detail Tab Tiêu chí |
| **Status** | OPEN — duplicate of BUG-DG-TC-001 |
| **TC liên quan** | TC-DG-KH-016 |

**Note**: Được log riêng trong B1 vì observe trên detail page khi click mã đợt (TC-016 verify 4 tabs). Cùng root cause BUG-DG-TC-001. Có thể merge khi fix.

---

## 🟡 SECTION 5 — OBS INVESTIGATE (Phase B 2026-05-11)

### OBS-DG-PC-001 (Investigate, B3) — Đợt LAP_KE_HOACH có sẵn 2 phân công nhưng state KHÔNG auto-transition sang PHAN_CONG

**Mô tả**: DG-20260510-0001 hiển thị state "Lập kế hoạch" (stepper position 1) dù Tab Phân công đã có 2 row (CB_NV_TW_03 + CB_NV_TW_04). Spec TC-DG-PC-002: "Trạng thái đợt: LAP_KE_HOACH → PHAN_CONG (auto khi thêm phân công đầu tiên)".

**Possible cause**:
- Data seed qua API/DB không trigger state machine
- UI auto-transition logic không hoạt động
- Đợt được giữ LAP_KE_HOACH có chủ ý (cho phép sửa Tab Tiêu chí)

**SPEC-CLARIFY-DG-PCB3-01**: Auto-transition fires khi nào? Cần round 2 test fresh đợt LAP_KE_HOACH no PC → thêm 1 PC → verify state.

---

### OBS-DG-KH-001 (Investigate, B1) — Form "Mục tiêu" dùng multiline textbox thay vì C16 Rich Text

**Mô tả**: SRS line 822 "Mục tiêu C16 Rich Text". UI dùng `multiline textbox` (plain textarea) counter "0/2000", KHÔNG có toolbar formatting (bold/italic/bullet/link).

**SPEC-CLARIFY-DG-LKHB1-01**: C16 = Rich Text Editor (TinyMCE/Quill toolbar) hay multiline plain text?

---

### OBS-DG-KH-002 (Investigate, B1) — UI 9-stage stepper vs SRS SM-DANHGIA 8 states

**Mô tả**: Detail page stepper render 9 stages: Lập kế hoạch / Phân công / Chờ duyệt PC / Thực hiện / **Đang đánh giá** / **Đã đánh giá** / Lập báo cáo / Chờ phê duyệt / Hoàn thành. SRS canonical 8 states.

**SPEC-CLARIFY-DG-LKHB1-02**: UI thêm "Đang đánh giá" + "Đã đánh giá" — sub-state mới hay presentation breakdown? Cần BA chốt.

**Memory ref**: Already documented A7 `11-a7-filter-log.md` Phase A (GAP-MATRIX-A).

---

### OBS-DG-KH-003 (Investigate, B1) — Filter trạng thái dropdown vs 11 Tabs UI

**Mô tả**: SRS line 801 spec "Lọc trạng thái (C10 dropdown)" với 9 enum value. UI thay bằng 11 tabs trên page (Tất cả + 10 stages).

**Per memory `feedback_business_spec_priority.md`**: UI cải tiến OK (tabs nhanh hơn dropdown). NHƯNG TC-002 spec yêu cầu URL persist `?trang_thai=LAP_KE_HOACH` — chưa verify.

**SPEC-CLARIFY-DG-LKHB1-04**: Tab pattern có persist filter state vào URL không?

---

### OBS-DG-KH-004 (Cosmetic, B1) — Form label "Thời gian bắt đầu/kết thúc" vs SRS "Từ ngày/Đến ngày"

**Mô tả**: List view + Filter bar dùng "Từ ngày"/"Đến ngày". Form Tạo dùng "Thời gian bắt đầu"/"Thời gian kết thúc" → inconsistent.

**SPEC-CLARIFY-DG-LKHB1-05**: BA chốt 1 wording duy nhất.

---

### OBS-DG-KH-005 (Cosmetic, B1) — Tần suất "Trọn năm" vs SRS "Tròn năm"

**Mô tả**: SRS line 807 "TRON_NAM → 'Tròn năm'". UI dropdown hiển thị "Trọn năm" (chữ Ọ). Semantic khác.

**SPEC-CLARIFY-DG-LKHB1-06**: BA chốt chính tả chuẩn.

---

### OBS-DG-TC-001 (Investigate, B2) — Modal Thêm tiêu chí có field "Mô tả" nhưng entity không có column tương ứng

**Mô tả**: Modal Thêm tiêu chí (uid=27_19) có textbox "Mô tả" multiline 0/2000. Entity TIEU_CHI_DANH_GIA line 1077-1091 KHÔNG có column `mo_ta`.

**Risk**: Data nhập "Mô tả" có thể bị silently dropped khi save.

**SPEC-CLARIFY-DG-TCB2-02**: Thêm column `mo_ta TEXT` vào entity hay bỏ field khỏi modal.

---

### OBS-DG-TC-002 (Investigate, B2) — Spec "Thứ tự (drag&drop)" KHÔNG có UI

**Mô tả**: SRS line 836 "Thứ tự (drag&drop)" cột bảng. UI bảng KHÔNG có cột "Thứ tự" + KHÔNG có drag handle. Entity miss `thu_tu` column.

**Block TC**: TC-DG-TC-008 (Drag&drop reorder).

**SPEC-CLARIFY-DG-TCB2-03**: Implement feature (entity column `thu_tu` + UI drag handle) hay bỏ.

---

### OBS-DG-TC-003 (Cosmetic, B2) — Warning "Tổng trọng số" wording không match SRS WRN-TC-01

**Mô tả**: UI hiển thị "Tổng trọng số: 60%" + "(Tổng trọng số phải bằng 100%)". SRS WRN-TC-01 line 838: "Tổng trọng số hiện tại: {X}%. Cần đảm bảo = 100%". ERR-DG-TC-01 line 220: "Tổng trọng số phải bằng 100%". UI lai trộn 2 wording.

**Reasoning loại bug**: Per memory `feedback_ui_pass_enough_api_contract.md` — UI functional pass (hiển thị tổng + cảnh báo realtime). Cosmetic wording — không log bug.

**SPEC-CLARIFY-DG-TCB2-04**: BA chốt WRN-TC-01 vs ERR-DG-TC-01 wording.

---

## 🟢 SECTION 6 — TC bị LOẠI khỏi bug report (case ❌ verify đúng spec)

### TC-DG-KH-007 — Form trống → expect toast ERR-DG-KH-01

**SRS verification (line 148)**: ERR-DG-KH-01 "Vui lòng nhập đầy đủ thông tin bắt buộc" ERROR level.
**UI observed**: Form blocked submission + per-field inline error trên 5 trường ("Vui lòng nhập tên đợt" / "Vui lòng chọn tần suất" / ...). KHÔNG có unified toast.
**Reasoning loại**: Per memory `feedback_business_spec_priority.md` — UI vs business → per-field inline error UX **tốt hơn** unified toast. Functional pass (form blocked + error visible). KHÔNG log bug.

---

## 🟢 SECTION 7 — SPEC-CLARIFY ACTIVE (chờ BA)

| # | ID | Câu hỏi | TC |
|---|-----|---------|----|
| 1 | **SPEC-CLARIFY-DG-LKHB1-01** | Form "Mục tiêu" C16 Rich Text component định nghĩa? (Rich Text Editor vs multiline plain) | OBS-DG-KH-001 |
| 2 | **SPEC-CLARIFY-DG-LKHB1-02** | UI 9-stage stepper vs SRS 8-state SM-DANHGIA — granular UI thay đổi SM hay presentation layer? | OBS-DG-KH-002 |
| 3 | **SPEC-CLARIFY-DG-LKHB1-03** | Detail page 5 tabs vs SRS 4 tabs — design intentional split hay miss-impl? | BUG-DG-KH-004 |
| 4 | **SPEC-CLARIFY-DG-LKHB1-04** | Filter trạng thái dropdown vs Tab UI — URL persist filter state? | OBS-DG-KH-003 |
| 5 | **SPEC-CLARIFY-DG-LKHB1-05** | Form label "Thời gian bắt đầu/kết thúc" vs SRS "Từ ngày/Đến ngày" — consistent wording? | OBS-DG-KH-004 |
| 6 | **SPEC-CLARIFY-DG-LKHB1-06** | Tần suất chính tả "Trọn năm" vs "Tròn năm"? | OBS-DG-KH-005 |
| 7 | **SPEC-CLARIFY-DG-TCB2-01** | Cột bảng Tab Tiêu chí: SCR-VI-01 (Mô tả/Thứ tự) vs entity (Nhóm/Trạng thái)? | BUG-DG-TC-002 |
| 8 | **SPEC-CLARIFY-DG-TCB2-02** | Modal Thêm tiêu chí có field "Mô tả" — thêm column entity hay bỏ field? | OBS-DG-TC-001 |
| 9 | **SPEC-CLARIFY-DG-TCB2-03** | Drag&drop "Thứ tự" feature missing — implement hay bỏ? | OBS-DG-TC-002 |
| 10 | **SPEC-CLARIFY-DG-TCB2-04** | Warning wording WRN-TC-01 vs ERR-DG-TC-01 — khi nào dùng nào? | OBS-DG-TC-003 |
| 11 | **SPEC-CLARIFY-DG-PCB3-01** | Auto state transition LAP_KE_HOACH → PHAN_CONG trigger condition? (sau lưu PC đầu tiên hay khi đủ 100% tiêu chí + ≥1 PC?) | OBS-DG-PC-001 |

### SPEC-CLARIFY RESOLVED qua test

| # | ID | Cách resolve |
|---|-----|--------------|
| 1 | **SPEC-CLARIFY-DG-ERR-KH-01** | TC-007 PASS-DEVIATE — UI dùng per-field inline error thay unified toast → accept per memory rule `feedback_business_spec_priority.md` |

---

## ❌ SECTION 8 — TC SKIP/BLOCKED do env constraint

| TC ID | Lý do skip |
|---|---|
| TC-DG-KH-018 | Pagination 25 đợt — env chỉ 3 đợt, không seed nhanh được |
| TC-DG-KH-023 | Concurrency 2 user — Chrome DevTools MCP single context |
| TC-DG-KH-025 | Hủy HOAN_THANH guard — env không có đợt HOAN_THANH (block W3.2 VV chain) |
| TC-DG-KH-027/028/034 | file_dinh_kem upload — block bởi BUG-DG-KH-002 |
| TC-DG-KH-029/030/035 | co_quan_duoc_danh_gia_id required + FK — block bởi BUG-DG-KH-001 |
| TC-DG-KH-037 | Batch delete checkbox — block bởi BUG-DG-KH-003 |
| TC-DG-KH-011/012/013/014 | CRUD via Hành động icon — fallback detail route, deferred do time |
| TC-DG-TC-008 | Drag&drop reorder — UI thiếu cột "Thứ tự" + drag handle |
| TC-DG-PC-002..028 (27 TC) | Chain dependency — cần đợt fresh + role multi (cb_pd_tw_01 cho UC86) |
| File 04 (29 TC) | Chain block — cần đợt state THUC_HIEN trở đi + W3.2 VV HOAN_THANH |
| File 05 (32 TC) | Chain block — cần đợt state BAO_CAO + module nguồn FR-04/06/03 |
| File 06 (8 TC) | Chain block — cần đợt HOAN_THANH + account đơn vị `co_quan_duoc_danh_gia_id` |
| File 07 (16 TC) | Multi-role chain — env rate limit + auto-logout 5-7 phút |

---

## 📊 SECTION 9 — Env issues observed (cần dev/devops xử lý)

1. **HTTP 429 Too Many Requests** trên `/api/v1/auth/login` block re-login sau 3-4 lần cùng account trong 5 phút (rate limit window ~3-5 phút reset).
2. **HTTP 401 Unauthorized** với cb_nv_tw_01 sau khi rate limit lan — fallback cb_nv_tw_02 OK.
3. **Auto-logout** sau ~5-7 phút hoạt động → cần re-login giữa session.
4. **NotebookLM tool FAIL** `mcp__notebooklm__ask_question` returns "Could not find NotebookLM chat input. Please ensure the notebook page has loaded correctly." trong toàn session. → Bug VALID verify single-source SRS local — cần round 2 re-verify 2-source.
5. **Chrome DevTools MCP `evaluate_script`** đôi khi gây session reset → workaround dùng take_snapshot + click + fill_form only.
6. **Vite Modal warning** console: `[antd: Modal] maskClosable is deprecated. Please use mask.closable instead.` — dev warning, không phải bug.

---

## 🚦 SECTION 10 — Block ship analysis FR-08

🔴 **1 Critical ship-blocker:**
- **BUG-DG-KH-001** — Form Tạo KH thiếu `co_quan_duoc_danh_gia_id` v3.5 CR-10. Không tạo được đợt mới đúng spec. **MUST fix trước UAT**.

🟠 **2 Major impact:**
- **BUG-DG-KH-002** — file_dinh_kem field missing (v3.5 CR-07). Block workflow đính kèm KH.
- **BUG-DG-KH-003** — Bảng list 9 cột thiếu Checkbox/Người tạo/Hành động icons. Block batch + per-row CRUD UI.

🟡 **4 Medium:**
- BUG-DG-KH-004 — 5 tabs vs 4 SRS (split Thực hiện chấm điểm)
- BUG-DG-TC-001 — Spinbox valuemax=0 list + modal
- BUG-DG-TC-002 — Cột bảng Tab Tiêu chí khác SCR-VI-01

🔵 **1 Low:**
- BUG-DG-KH-005 — Spinbox valuemax=0 trên detail page (duplicate of BUG-DG-TC-001)

---

## 🔁 SECTION 11 — Round 2 prerequisites (Resume)

**Prerequisites:**
1. Dev fix BUG-DG-KH-001 (form Tạo + dropdown co_quan_duoc_danh_gia_id)
2. Dev fix BUG-DG-KH-002 (file_dinh_kem upload UI)
3. Dev fix BUG-DG-KH-003 (bảng list thêm Checkbox + Người tạo + Hành động icons)
4. NotebookLM tool active để 2-source verify (cần troubleshoot per memory `notebooklm_mcp.md`)
5. Env stable (rate limit window + auto-logout fix)
6. W3.2 BUG-VUVIEC-001 close để có VV HOAN_THANH seed chain B4
7. Account cb_pd_tw_01 + qtht_01 active multi-role chain test

**Execution order Round 2:**
1. **B1 Round 2:** Re-run 32 TC remaining (24 BLOCKED + 8 DEFERRED) + verify 7 BUG fix
2. **B2 Round 2:** 15 TC DEFERRED + drag&drop UI verify
3. **B3 Round 2:** 27 TC chain test full SM transitions (LAP_KE_HOACH → PHAN_CONG → CHO_DUYET_PC → THUC_HIEN)
4. **B4-B6:** Sequential chain test khi đợt state available
5. **B7 Permission Matrix:** Multi-role test final

**Estimated:** 2-3 ngày để hoàn thành 136 TC DEFERRED + re-verify 24 BLOCKED + verify 7 BUG sau fix.

**Trigger memory note**: `Resume W4.4 Phase B Round 2` per `fr08_w44_phase_b_2026-05-11.md`.

---

## 📁 SECTION 12 — Source files

- Aggregate report: `_aggregate-w44-phase-b-2026-05-11.md`
- Per-file reports (7 folders):
  ```
  report-01-TC-FR-VI-01-lap-ke-hoach/   {Tcs,bug,seed,Gap}-report/
  report-02-TC-FR-VI-02-thiet-lap-tieu-chi/   {Tcs,bug,seed,Gap}-report/
  report-03-TC-FR-VI-03-04-phan-cong-duyet-pc/   {Tcs,bug,seed,Gap}-report/
  report-04-TC-FR-VI-05-06-chon-vv-cham-diem/   {Tcs,bug,seed,Gap}-report/
  report-05-TC-FR-VI-07-08-09-bao-cao-trinh-duyet/   {Tcs,bug,seed,Gap}-report/
  report-06-TC-FR-VI-10-nhan-ket-qua/   {Tcs,bug,seed,Gap}-report/
  report-07-TC-permission-matrix/   {Tcs,bug,seed,Gap}-report/
  ```
- Memory:
  - `fr08_w44_phase_b_2026-05-11.md` (new) — session findings
  - `fr08_w44_phase_a_done.md` — Phase A reference
  - `fr08_smoke_findings.md` — Smoke 2026-05-03 (6 bug — cần round 2 re-verify)
  - `fr08_recon.md` — env recon (18 VV HOAN_THANH sẵn, 11 tabs gap matrix)
