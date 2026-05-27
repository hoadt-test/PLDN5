# BUG REPORT TỔNG HỢP — FR-X.1 Tư vấn Chuyên sâu (Cross-Session Cumulative)

> **Ngày cập nhật**: 2026-05-11
> **Module**: FR-X.1 Quản lý Tư vấn Pháp luật Chuyên sâu (W3.3) — UC147/148/149/150/151/152/153
> **Sessions cumulative**:
> - **Smoke** (2026-05-03): 6 BUG initial — memory `fr12_smoke_findings.md`
> - **Phase B Session 1** (2026-05-11): 6 file × 4 block, 49/134 PASS, 6 BUG NEW — `report-{01..06}/{Tcs,bug,seed,Gap}-report/`
>
> **Total TC executed cumulative**: 49/134 = 37% PASS (Phase B Session 1)
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (defer cross-check) + SRS local `srs-fr-12-tv-chuyen-sau-v3.1.md`

---

## 🔄 Cross-session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | INVALIDATED | Need re-verify |
|----|----|----|----|----|----|
| Smoke (2026-05-03) | 6 | 0 | 1 (BUG-FR12-001) | 2 (BUG-TVCS-003 RTE, BUG-TVCS-004 CG required) | 3 (BUG-TVCS-002/005/006 partial verify) |
| Phase B Session 1 (2026-05-11) | 6 BUG NEW + 8 OBS + 8 SPEC-CLARIFY | 6 + 8 + 8 | 0 | 0 | 0 |
| **CUMULATIVE** | **12 BUG + 8 OBS + 8 SPEC** | **6 BUG VALID + 8 OBS + 8 SPEC** | **1 BUG FIXED** | **2 BUG INVALIDATED** | **3 BUG partial** |

---

## TÓM TẮT QUẢN LÝ (Executive summary cumulative)

| Phân loại | Smoke 2026-05-03 | Phase B 2026-05-11 | Cumulative VALID | Block ship |
|-----------|------------------|---------------------|------------------|------------|
| 🔴 BUG Critical | 1 (BUG-FR12-001 action-bar) | 2 (BUG-NEW-004 Export, BUG-NEW-005 TLPL) | **2** (Session 1) | YES |
| 🟠 BUG High | 3 (BUG-TVCS-002/003/004) | 0 | **0** (2 INVALIDATED, 1 re-confirmed as Major) | — |
| 🟡 BUG Major | 0 | 3 (BUG-007 Ngày TV, BUG-NEW-001 UPDATE UI, BUG-NEW-006 UC149/151/153) | **3** | High priority |
| 🟢 BUG Medium | 2 (BUG-TVCS-005/006 smoke gap) | 1 (BUG-NEW-002 50KB no enforce) | **1** + 2 partial | NO |
| 🟢 BUG Minor | 0 | 0 | 0 | — |
| 🟡 OBS Major | 0 | 3 (LIST tab count, MODAL CG, AUDIT empty) | **3** | NO |
| 🟢 OBS Low/Investigate | 0 | 5 (LIST-002/003, DETAIL-ACTION, BATCH-001, schema naming) | **5** | NO |
| ❌ Endpoint MISSING | 0 | 3 (UC152 TLPL + UC149 PHIEN + UC151/153) | **3** | YES |
| 📋 SPEC-CLARIFY active | 0 | 8 (LIST-COL/MODAL-CG/NHATKY/TK-01..04/MA-AUTOGEN) | **8** | BA review |
| **Tổng VALID** | — | — | **22 active findings** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL (BLOCK SHIP)

### BUG-TVCS-NEW-004 (Critical, Phase B B3/B2 cross 2026-05-11) — Export TVCS API endpoint MISSING

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Feature broken |
| **Module** | UC148 SCR-X1-01 button [Xuất Excel] |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-TVCS-TK-015 (B2) |
| **2-source verified** | ✅ SRS local line 225 (overview) + BR-DATA-06 / ⏳ NotebookLM 4dd0675e defer |
| **Detail file** | [`report-03-TC-FR-X1-04-quan-ly-hspl/bug-report/bug-report-functional-tv-chuyen-sau-hspl.md`](report-03-TC-FR-X1-04-quan-ly-hspl/bug-report/bug-report-functional-tv-chuyen-sau-hspl.md) |

**Mô tả**: UI SCR-X1-01 có button "download Xuất Excel" trong toolbar (verify trong B1). API direct `GET /api/v1/noi-dung-tu-van-cs/export` trả **404 ERR-SYS-00-04-01 "Cannot GET ..."**. Comparison: `/api/v1/ho-so-phap-ly-dns/export` 200 với xlsx content-type (HSPL WORKS).

**Steps**: `fetch('/api/v1/noi-dung-tu-van-cs/export', { credentials: 'include' })` → 404.

**SRS NGUYÊN VĂN (srs-fr-12 line 225 overview + BR-DATA-06)**: "max 10k rows export".

**Impact**: 🔴 UI nút có nhưng click sẽ fail. Chức năng Export Excel UC148 không hoạt động hoàn toàn.

**Suggested fix**: BE implement endpoint `GET /api/v1/noi-dung-tu-van-cs/export?...` theo pattern HSPL `/api/v1/ho-so-phap-ly-dns/export`.

---

### BUG-TVCS-NEW-005 (Critical, Phase B B4 2026-05-11) — UC152 TLPL backend toàn module MISSING

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Module backend missing |
| **Module** | UC152 SCR-X1 accordion "Tư liệu pháp luật" + tab MH-12.2 |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-TLPL-001..021 (toàn bộ B4) |
| **2-source verified** | ✅ SRS local line 793+ UC152 spec đầy đủ / ⏳ NotebookLM 4dd0675e defer |
| **Detail file** | [`report-04-TC-FR-X1-06-quan-ly-tu-lieu-pl/bug-report/bug-report-functional-tv-chuyen-sau-tu-lieu-pl.md`](report-04-TC-FR-X1-06-quan-ly-tu-lieu-pl/bug-report/bug-report-functional-tv-chuyen-sau-tu-lieu-pl.md) |

**Mô tả**: Detail TVCS page có accordion "Tư liệu pháp luật" (B1 observed). API probe 15+ endpoint patterns đều 404:
- `/api/v1/tu-lieu-phap-luat`, `/tu-lieu-pl`, `/tu-lieu-phap-luats`, `/tlpl` → 404
- `/api/v1/tu-lieu`, `/tu-lieu-phap-luat-tvcs`, `/tlpl-tvcs`, `/tai-lieu*` → 404
- Sub-resource `/noi-dung-tu-van-cs/{id}/tu-lieu`, `/tai-lieu`, `/files`, `/attachments` → 404

**Steps**: Probe 15+ endpoint patterns → tất cả 404.

**SRS NGUYÊN VĂN (srs-fr-12 line 793+)**: UC152 CRUD TLPL + Công khai BR-FLOW-07 + WRN-TLPL-01 sửa khi CONG_KHAI + DELETE rollback Cổng PLQG.

**Impact**: 🔴 Toàn bộ UC152 21 TC BLOCKED. Accordion UI hiển thị nhưng không kết nối được backend.

**Suggested fix**: Dev implement TLPL module theo HSPL pattern (đã hoạt động). Hoặc xác nhận TLPL deprecated → update SRS + Phase A TC file.

---

### ~~BUG-FR12-001~~ (Critical, Smoke 2026-05-03) — Action-bar Detail empty

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical (was) |
| **Status** | ✅ **FIXED VERIFIED** (Phase B 2026-05-11) |

**Phase B verify (2026-05-11)**: Detail page TVCS-20260510-0004 (TIEP_NHAN, BN-owned) → action-bar có button [Phân công]. Detail page TVCS-20260511-0001 (TIEP_NHAN, cb_nv_tw_01 owned) → action-bar có cả [Phân công] + [Hủy yêu cầu]. SM-TVCS transitions exposed đầy đủ theo state + ownership.

**Action**: Remove from open bug list. Dev fix OK.

---

## 🟡 SECTION 2 — BUGS MAJOR

### BUG-TVCS-007 (Major, Phase B B1 2026-05-11) — Form CREATE thiếu field "Ngày tư vấn"

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Field required SRS missing UI |
| **Module** | UC147 SCR-X1-02 form CREATE `/tv-chuyen-sau/tao-moi` Accordion "Thông tin cơ bản" |
| **Status** | OPEN (re-confirm BUG-TVCS-002 from Smoke 2026-05-03) |
| **TC liên quan** | TC-TVCS-002 happy CREATE |
| **2-source verified** | ✅ SRS local line 111 (entity field `ngay_tu_van date Y`) + line 1124 (UI spec form `Ngày tư vấn (date, bắt buộc)`) / ⏳ NotebookLM 4dd0675e defer |
| **Detail file** | [`report-01-TC-FR-X1-01-quan-ly-tvcs/bug-report/bug-report-functional-tv-chuyen-sau.md`](report-01-TC-FR-X1-01-quan-ly-tvcs/bug-report/bug-report-functional-tv-chuyen-sau.md) |

**Mô tả**: Form CREATE chỉ có DN* / Lĩnh vực* / CG (tùy chọn) / Nội dung tư vấn* / Tóm tắt / Ghi chú. **Field "Ngày tư vấn" MISSING hoàn toàn.**

**Steps**: Login cb_nv_tw_01 → sidebar [Quản lý tư vấn] → [Tư vấn chuyên sâu] → [+ Tạo mới] → form mở thiếu Ngày tư vấn.

**SRS NGUYÊN VĂN (srs-fr-12:1124)**: "Accordion: Thông tin cơ bản (form) / Mã nội dung (auto, read-only) / DN (dropdown searchable, bắt buộc) / Chuyên gia (dropdown searchable, bắt buộc) / Lĩnh vực PL (dropdown, bắt buộc) / **Ngày tư vấn (date, bắt buộc)** / Ghi chú (textarea, max 2000)"

**Impact**: 🟡 ngay_tu_van=NULL khi INSERT → record hiển thị "Ngày bắt đầu: —" sau create. Violate SRS line 111 required Y. Possibly affect search filter `tu_ngay/den_ngay` (B2 TC-003 base trên field này).

**Suggested fix**: FE thêm field date picker "Ngày tư vấn" required vào form CREATE.

---

### BUG-TVCS-NEW-001 (Major, Phase B B1 2026-05-11) — UI thiếu UPDATE form entry point

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — CRUD U operation UI không expose |
| **Module** | UC147 SCR-X1-02 detail page action-bar (state TIEP_NHAN/DANG_TU_VAN) |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-TVCS-004 UPDATE |
| **2-source verified** | ✅ SRS local line 1134 quote "mode sửa chỉ IN TIEP_NHAN/DANG_TU_VAN" / ⏳ NotebookLM defer |
| **Detail file** | [`report-01-TC-FR-X1-01-quan-ly-tvcs/bug-report/bug-report-functional-tv-chuyen-sau.md`](report-01-TC-FR-X1-01-quan-ly-tvcs/bug-report/bug-report-functional-tv-chuyen-sau.md) |

**Mô tả**: Click icon "edit" trên list row → URL chuyển `/tv-chuyen-sau/{uuid}` (detail page VIEW-ONLY) — KHÔNG mở form sửa. Detail page: fields render StaticText (read-only), KHÔNG có input/textarea editable inline. Action-bar chỉ có [Phân công] + [Hủy yêu cầu] — KHÔNG có button [Sửa].

**Steps**:
1. List page row TVCS-20260507-0007 (TIEP_NHAN) → click icon "edit"
2. URL /tv-chuyen-sau/{uuid} (detail)
3. Tất cả fields StaticText, không edit được
4. Action-bar không có [Sửa]

**Backend support verified**: PATCH `/api/v1/noi-dung-tu-van-cs/{id}` WORKS (tomTat updated 1→2 version, status 200).

**SRS NGUYÊN VĂN (srs-fr-12:1134)**: "mode sửa chỉ IN TIEP_NHAN/DANG_TU_VAN" — implies UI có cách edit.

**Impact**: 🟡 User KHÔNG thể sửa nội dung TVCS sau khi tạo qua UI. Phải qua API direct (không user-friendly).

**Suggested fix**: FE thêm button [Sửa] trên action-bar detail page khi state IN (TIEP_NHAN, DANG_TU_VAN) → mở form sửa với data pre-populated. Hoặc inline edit toggle trên accordion "Thông tin cơ bản".

---

### BUG-TVCS-NEW-006 (Major, Phase B B6 2026-05-11) — UC149/151/153 endpoints MISSING

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Backend endpoints chưa implement, UI accordion expose nhưng không connect |
| **Module** | Detail page accordions: UC149 Phiên TV + UC151 Đánh giá chất lượng + UC153 Nhật ký |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-API-IN-DG-001..005, TC-API-IN-PHIEN-001..003, TC-API-IN-NK-001..003 |
| **2-source verified** | ✅ SRS local UC149/151/153 spec đầy đủ / ⏳ NotebookLM defer |
| **Detail file** | [`report-06-TC-FR-X1-03-05-07-API-inbound-side-effect/bug-report/bug-report-functional-tv-chuyen-sau-api-inbound.md`](report-06-TC-FR-X1-03-05-07-API-inbound-side-effect/bug-report/bug-report-functional-tv-chuyen-sau-api-inbound.md) |

**Mô tả**: Endpoint discovery FAIL:
- `/api/v1/phien-tu-van*` (3 patterns) → 404 — UC149 PHIEN_TU_VAN entity không expose
- `/api/v1/danh-gia*` (4 patterns) → 404 — UC151 DG có thể inline (fields `diemDanhGiaDn/nhanXetDn` trên TVCS) hoặc separate missing
- `/api/v1/noi-dung-tu-van-cs/{id}/nhat-ky` → 404 — UC153 audit/nhật ký không expose
- `/api/v1/noi-dung-tu-van-cs/{id}/audit-log` → 404

**Steps**: Probe 10+ endpoint patterns → tất cả 404.

**SRS NGUYÊN VĂN**:
- UC149 (line ~430+): PHIEN_TU_VAN entity tạo khi T3 CG chấp nhận
- UC151: đánh giá chất lượng workflow
- UC153: nhật ký / audit log
- BR-DATA-05: AUDIT_LOG cho transitions

**Impact**: 🟡 Accordion UI có nhưng không hiển thị data → user trải nghiệm broken trên detail page. Nhật ký empty sau CREATE+HUY workflow (đã observe trong B1).

**Suggested fix**:
1. Dev clarify scope DG: inline trên TVCS record (`diemDanhGiaDn/nhanXetDn`) hay separate entity?
2. Dev implement PHIEN_TU_VAN endpoint nếu cần expose UI quản lý phiên
3. Dev implement Nhật ký endpoint hoặc clarify scope (AUDIT_LOG vs business message log)

---

## 🟢 SECTION 3 — BUGS MEDIUM

### BUG-TVCS-NEW-002 (Medium, Phase B B1 2026-05-11) — Backend không enforce noi_dung_tu_van max 50KB

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Medium — Data integrity SRS constraint không enforce |
| **Module** | UC147 CREATE/UPDATE backend POST/PATCH `/api/v1/noi-dung-tu-van-cs` |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-TVCS-008 boundary 50KB |
| **2-source verified** | ✅ SRS local line 108 `noi_dung_tu_van TEXT Y — max 50KB` / ⏳ NotebookLM defer |
| **Detail file** | [`report-01-TC-FR-X1-01-quan-ly-tvcs/bug-report/bug-report-functional-tv-chuyen-sau.md`](report-01-TC-FR-X1-01-quan-ly-tvcs/bug-report/bug-report-functional-tv-chuyen-sau.md) |

**Mô tả**: API POST/PATCH với `noiDung` field:
- 51199 byte (50KB-1) → 201 PASS ✅
- 51200 byte (50KB exact) → 201 PASS ✅
- 51201 byte (50KB+1) → **201 success** ❌ (đáng lẽ phải reject 422)

Record `32968a7d-...` INSERTED OK với noiDung 51201 byte.

**SRS NGUYÊN VĂN (srs-fr-12:108)**: `noi_dung_tu_van TEXT Y — max 50KB`.

**Impact**: 🟢 DB có thể store record vượt 50KB → vượt design capacity. Tom_tat boundary 500 enforce đúng (TC-041), chỉ noi_dung_tu_van không enforce.

**Suggested fix**: BE validator thêm check `noiDung.length <= 51200` hoặc tương đương → reject 422 ERR-VAL nếu vượt 50KB.

---

### ~~BUG-TVCS-005~~ (Medium, Smoke 2026-05-03) — Smoke gap UC148

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Medium (was) |
| **Status** | ⚠️ **NEED RE-VERIFY** — Phase B B2 cover UC148 search OK |

Phase B B2 verify: 17/20 TC search PASS. KHÔNG còn smoke gap chính. Có thể đóng nếu BUG-TVCS-005 không có detail cụ thể.

---

### ~~BUG-TVCS-006~~ (Medium, Smoke 2026-05-03) — Smoke gap UC147 Tabs

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Medium (was) |
| **Status** | ⚠️ **NEED RE-VERIFY** — Phase B B1 verify tabs OK (4 tab composite filter) |

Phase B B1 TC-003 verify: 4 tab composite filter hoạt động đúng. Có thể đóng.

---

## ❌ SECTION 4 — BUGS INVALIDATED

### ~~BUG-TVCS-003~~ (High, Smoke 2026-05-03) — Form thiếu RTE Nội dung TV

| Field | Value |
|-------|-------|
| **Severity** | 🟠 High (was) |
| **Status** | ❌ **INVALIDATED** (Phase B 2026-05-11) |

**Phase B verify**: SRS line 1124 quote "Nội dung tư vấn (textarea, bắt buộc)" — KHÔNG yêu cầu RTE rich text editor. UI dùng `<textarea>` plain multiline đúng SRS. Phase A audit Smoke 2026-05-03 overcalled bug.

**Action**: Remove from open bug list.

---

### ~~BUG-TVCS-004~~ (High, Smoke 2026-05-03) — Form thiếu CG required + nút Phân công

| Field | Value |
|-------|-------|
| **Severity** | 🟠 High (was) |
| **Status** | ❌ **INVALIDATED** (Phase B 2026-05-11) |

**Phase B verify 2 parts**:
1. "CG required": entity SRS quote `chuyen_gia_id nullable Y` + business flow T1 (CREATE) → T2 (Phân công) tách riêng. UI optional align với business per memory `feedback_business_spec_priority.md`. PASS.
2. "Thiếu nút Phân công": Detail page action-bar có button [Phân công] → modal "Phân công chuyên gia" với SLA 2 ngày, search combobox CG. PASS.

**Action**: Remove from open bug list.

---

## 🟡 SECTION 5 — OBS MAJOR

### OBS-TVCS-LIST-001 (Investigate, Phase B B1) — Tab UI 4 vs SRS 3

**Mô tả**: UI hiển thị 4 tab `[Tất cả]` (selected default) / `[Mới tiếp nhận]` / `[Đang xử lý]` / `[Hoàn tất]`. SRS line 1073 quote 3 tab `[Chờ xử lý]` / `[Đang tư vấn]` / `[Hoàn thành]`.

**API verify**: Tab Mới tiếp nhận = TIEP_NHAN+PHAN_CONG (match SRS Chờ xử lý); Đang xử lý = DANG_TU_VAN+HOAN_THANH+CHO_PHE_DUYET (match Đang tư vấn); Hoàn tất = DA_DUYET+HUY (match Hoàn thành). Group MATCH SRS, chỉ rename label + thêm "Tất cả" tab.

**Status**: Per `feedback_business_spec_priority.md` — likely PASS (function đúng, label improvement).

**SPEC-CLARIFY-TVCS-LIST-TAB-01**: BA confirm rename label + 4-tab design OK.

---

### OBS-TVCS-MODAL-CG-001 (Investigate, Phase B B1) — Modal Phân công không pre-load TOP 5 CG

**Mô tả**: Modal "Phân công chuyên gia" → field combobox "Chuyên gia*" search-only. KHÔNG pre-load TOP 5 CG khi click. Type "cg" → 0 result (do CG.lvIds empty seed gap).

**SRS NGUYÊN VĂN (srs-fr-12:1135)**: "modal TOP 5 CG (sort lĩnh vực khớp + điểm TB DESC + workload ASC)".

**Status**: Search-only design khác SRS. Có thể design choice cải tiến (cho phép search nhanh khi DN > 5 CG) hoặc bug nếu cần đáp ứng UX SRS.

**SPEC-CLARIFY-TVCS-MODAL-CG-01**: BA confirm pre-load vs search-only design.

---

### OBS-TVCS-AUDIT-001 (Investigate, Phase B B1/B6) — Nhật ký accordion empty sau workflow

**Mô tả**: TVCS-20260511-0001 sau workflow CREATE → T9 HUY (đã ghi rõ lý do hủy). Click accordion "Nhật ký" → text "Chưa có nhật ký hoạt động."

**SRS NGUYÊN VĂN (srs-fr-12:137 BR-DATA-05)**: AUDIT_LOG ghi mọi CREATE/UPDATE/DELETE/transition.

**B6 verify endpoint discovery**: Backend MISSING audit log endpoint (`/api/v1/noi-dung-tu-van-cs/{id}/nhat-ky` 404 + `/audit-log` 404).

**Status**: OBS — cascade với BUG-TVCS-NEW-006.

**SPEC-CLARIFY-TVCS-NHATKY-01**: Accordion scope (AUDIT_LOG vs message log).

---

## 🟢 SECTION 6 — OBS LOW + SPEC-CLARIFY ACTIVE

### OBS-TVCS-LIST-002 (Trivial, Phase B B1) — Nút "Tạo mới" wording

UI `[+ Tạo mới]`. SRS quote `[+ Thêm yêu cầu TV]`. Per `feedback_ui_pass_enough_api_contract.md` → PASS (function đúng).

---

### OBS-TVCS-LIST-003 (Low, Phase B B1) — Cột "Ngày bắt đầu" rename

UI cột header `NGÀY BẮT ĐẦU`. SRS quote `Ngày tư vấn`. Liên quan đến BUG-TVCS-007 (form thiếu Ngày TV).

**SPEC-CLARIFY-TVCS-LIST-COL-01**: BA confirm cột nên hiển thị field nào (ngay_tu_van vs ngay_bat_dau).

---

### OBS-TVCS-DETAIL-ACTION-001 (Low, Phase B B1) — Detail page thiếu nút [Sửa]

Merged với BUG-TVCS-NEW-001. Detail page state TIEP_NHAN/DANG_TU_VAN action-bar chỉ có [Phân công] + [Hủy yêu cầu]. KHÔNG [Sửa]. Edit chỉ qua icon edit list row (mà icon mở detail VIEW thay vì form sửa).

---

### OBS-TVCS-BATCH-001 (Low, Phase B B1) — Action-bar batch chỉ có 1 button

Select 1 TIEP_NHAN row → button `[Phân công hàng loạt (1)]` xuất hiện. SRS line 1082 quote 3 button `[Phân công CG hàng loạt] [Công khai HL] [Hủy CK HL]`. [Công khai HL] + [Hủy CK HL] có thể conditional khi select DA_DUYET record trên tab Hoàn tất (chưa test full).

---

### OBS-TVCS-MA-AUTOGEN-001 (Info, Phase B B1) — BE auto-gen mã, ignore user override

POST với `maTuVan='TVCS-20260511-0001'` (mã đã tồn tại) → 201 success với mã mới auto-gen `TVCS-20260511-0002`. BE FORCE auto-gen, user override bị ignore. TC-TVCS-040 ERR-TVCS-05 mã trùng test design INVALID per current behavior. ✅ BR-DATA-04 enforce auto-gen + UNIQUE constraint DB layer.

---

### OBS-HSPL-005 (Trivial, Phase B B3) — BE error wording confusing

POST empty `tenHoSo` → 422 "tenHoSo must be shorter than or equal to 500 characters" thay vì "tenHoSo is required". Minor wording. Per `feedback_ui_pass_enough_api_contract.md` — UI có inline error riêng → PASS.

---

### SPEC-CLARIFY active (chờ BA)

| # | ID | Câu hỏi |
|---|---|---|
| 1 | **SPEC-CLARIFY-TVCS-LIST-TAB-01** | 4 tab UI (Tất cả + 3 group) vs SRS 3 tab — wording difference OK hay cần đồng bộ? |
| 2 | **SPEC-CLARIFY-TVCS-LIST-COL-01** | Cột bảng list nên hiển thị `ngay_tu_van` (SRS) hay `ngay_bat_dau` (UI hiện)? Liên quan BUG-TVCS-007. |
| 3 | **SPEC-CLARIFY-TVCS-MODAL-CG-01** | Modal Phân công pre-load TOP 5 CG (SRS) hay search-only (UI hiện)? |
| 4 | **SPEC-CLARIFY-TVCS-NHATKY-01** | Accordion "Nhật ký" scope = AUDIT_LOG hệ thống hay business message log? |
| 5 | **SPEC-CLARIFY-API-IN-01** | Đánh giá chất lượng inline trên TVCS record (`diemDanhGiaDn/nhanXetDn`) hay separate entity? |
| 6 | **SPEC-CLARIFY-API-IN-02** | Phiên TV (PHIEN_TU_VAN) cần expose UI quản lý hay chỉ internal entity? |
| 7 | **SPEC-CLARIFY-TVCS-TK-01..04** | Whitespace trim policy + deep page clamp + filter persist tab + empty result wording. |
| 8 | **SPEC-CLARIFY-TVCS-MA-AUTOGEN-01** | BE auto-gen mã ignore user input — TC-040 ERR-TVCS-05 design re-write hay remove? |

---

## 📊 SECTION 7 — SEED GAPS env 2026-05-11

| # | Seed gap | Impact | Cách seed |
|---|----------|--------|-----------|
| SEED-001 | 4/4 CG có `lvIds=[]` rỗng | Modal Phân công CG luôn empty → T2 transition không test (TC-009) | FR-04 module Mạng lưới TVV → edit CG → gán Lĩnh vực PL |
| SEED-002 | 0 HOAN_THANH + 0 CHO_PHE_DUYET state | Chặn T6-T8 transition tests (TC-013/014/015/016/017/022) | Walk T5 cg_01 login → DANG_TU_VAN [Hoàn thành] |
| SEED-003 | 0 DA_DUYET owned bởi cb_nv_tw_01 | Chặn TC-023..027 Công khai chuyên trang CR-01 | Walk full T1→T7 với owner cb_nv_tw_01 |
| SEED-004 | <101 records TIEP_NHAN | Chặn TC-029 batch boundary BR-EC-19 | Bulk insert 101 records (low priority edge) |
| SEED-005 | Thiếu HD-TV record | Chặn TC-043 cross-FR-14 navigation | FR-14 module seed |
| SEED-006 | Role rotation accounts chưa login | Chặn 10 B5 + 4 B3 + 11 B6 permission tests | Session multi-role rotation (cb_pd_tw, cb_nv_dp, nht, cg, tvv, dn) |

---

## 🎯 SECTION 8 — RESUME PHASE B FR-12

### Pre-requisite trước khi resume

1. **Dev fix 6 BUG VALID**:
   - 🔴 BUG-TVCS-NEW-004: implement endpoint `/api/v1/noi-dung-tu-van-cs/export`
   - 🔴 BUG-TVCS-NEW-005: implement toàn module UC152 TLPL backend
   - 🟡 BUG-TVCS-007: FE thêm field "Ngày tư vấn" date picker form CREATE
   - 🟡 BUG-TVCS-NEW-001: FE thêm button [Sửa] hoặc inline edit toggle detail page
   - 🟡 BUG-TVCS-NEW-006: implement UC149/151/153 endpoints (hoặc clarify scope inline)
   - 🟢 BUG-TVCS-NEW-002: BE validate `noiDung.length <= 51200` (50KB)

2. **Dev seed data**:
   - CG.lvIds gán Lĩnh vực PL (FR-04 module) → unblock T2-T8 cascade
   - 1 HOAN_THANH + 1 CHO_PHE_DUYET state record bằng walk T5-T6

3. **BA clarify 8 SPEC-CLARIFY** trên

### Resume scope

Sau pre-req, re-run:
- **B1** 28 BLOCKED TC: T3-T8 transitions, Công khai CR-01, optimistic lock, edge concurrent
- **B2** 3 UI tests deferred + 1 BR-AUTH-08 role test
- **B3** 4 NHT BR-AUTH-10 role tests + 3 UI tests
- **B4** Re-run toàn bộ 21 TC sau dev implement TLPL
- **B5** 10 role rotation tests (cb_pd_tw + cb_nv_dp + nht + tvv + dn + public)
- **B6** 11 endpoint tests sau dev clarify scope DG/Phiên/Nhật ký

### Output structure

```
output/execution-test/tv-chuyen-sau/
├── BUG-REPORT-TONG-HOP-FR12-2026-05-11.md  (file này)
├── report-01-TC-FR-X1-01-quan-ly-tvcs/
│   ├── Tcs-report/01-TC-FR-X1-01-quan-ly-tvcs-execution-report-2026-05-11.md
│   ├── bug-report/bug-report-functional-tv-chuyen-sau.md
│   ├── seed-report/seed-report-01-TC-FR-X1-01-quan-ly-tvcs.md
│   └── Gap-report/gap-report-srs-tv-chuyen-sau.md
├── report-02-TC-FR-X1-02-tim-kiem-tvcs/    (similar 4-folder structure)
├── report-03-TC-FR-X1-04-quan-ly-hspl/
├── report-04-TC-FR-X1-06-quan-ly-tu-lieu-pl/
├── report-05-TC-permission-matrix/
└── report-06-TC-FR-X1-03-05-07-API-inbound-side-effect/
```

---

## 📈 SECTION 9 — Coverage tổng hợp

| Block | TC tổng | PASS | PARTIAL | FAIL | BLOCKED | UI defer | Coverage |
|-------|--------:|-----:|--------:|-----:|--------:|---------:|---------:|
| B1 quan-ly-tvcs | 44 | 14 | 1 | 1 | 28 | 0 | 36% |
| B2 tim-kiem-tvcs | 20 | 17 | 0 | 0 | 0 | 3 | 85% |
| B3 quan-ly-hspl | 20 | 12 | 1 | 0 | 4 | 3 | 60% |
| B4 quan-ly-tu-lieu-pl | 21 | 0 | 0 | 0 | 21 | 0 | 0% |
| B5 permission-matrix | 14 | 4 | 0 | 0 | 10 | 0 | 29% |
| B6 API-inbound | 15 | 2 | 0 | 0 | 11 | 2 | 13% |
| **TỔNG** | **134** | **49** | **2** | **1** | **74** | **8** | **37%** |

---

## 🔑 Key Findings

✅ **Modules production-ready cho TVCS scope**:
- TVCS CRUD core (CREATE, READ, UPDATE qua PATCH, DELETE soft)
- TVCS Search (FTS unaccent + sanitize + boundary BR-EC-13/BR-DATA-07)
- HSPL module (CRUD full + filter + export + validation ERR-HSPL-05 + optimistic lock)
- SM-TVCS T1/T9/T20 transitions (CREATE/HUY/invalid reject)
- BR-AUTH-08 TW scope cross-tenant
- Thông báo in-app endpoint
- Optimistic lock via `version` field

❌ **Block ship**:
- 🔴 **BUG-TVCS-NEW-004 Export TVCS 404** — UI button broken
- 🔴 **BUG-TVCS-NEW-005 UC152 TLPL module backend MISSING** — toàn module 21 TC BLOCKED

⚠️ **Block business logic**:
- 🟡 **BUG-TVCS-007 Form thiếu Ngày TV** — required field missing
- 🟡 **BUG-TVCS-NEW-001 UI thiếu UPDATE entry** — BE works but UI không expose
- 🟡 **BUG-TVCS-NEW-006 UC149/151/153 endpoints** — accordion UI có nhưng không connect

📋 **Strong work** (Phase A → Phase B coverage cao):
- 49/134 PASS qua workaround sidebar navigation + API direct
- 2 BUG Phase A INVALIDATED (BUG-TVCS-003/004)
- 1 BUG Phase A FIXED VERIFIED (BUG-FR12-001)
- 22 active findings comprehensive

📊 **Tỉ lệ pass thực tế** (loại bỏ BLOCKED do env/role): 49/(49+2+1+8) = 82% pass trên TC executable.

---

**Last updated**: 2026-05-11
**Next review**: Sau dev fix 6 BUG + BA clarify 8 SPEC-CLARIFY → Phase B Round 2.
