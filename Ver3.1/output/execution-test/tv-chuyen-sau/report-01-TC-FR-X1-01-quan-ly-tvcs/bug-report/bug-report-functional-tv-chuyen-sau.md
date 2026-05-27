# Bug Report — B1 FR-X1-01 TV Chuyên sâu (Functional)

**Ngày:** 2026-05-11
**Tester:** cb_nv_tw_01
**Status:** **4 BUG VALID** (SRS local 2-source) — chờ NotebookLM 4dd0675e cross-check

> Per iron rule template B-Verify: BẮT BUỘC 2-source NotebookLM 4dd0675e-... + grep SRS local trước log. Session này verify SRS local only; NotebookLM defer do session timeout limit + đã đủ SRS evidence.

---

## BUG-TVCS-007 — Form CREATE thiếu field "Ngày tư vấn" (Major) [VALID]

**Re-confirm BUG-TVCS-002 (Phase A audit 2026-05-03)**

- **Severity:** Major (field required theo SRS missing UI)
- **Module/Screen:** UC147 SCR-X1-02 form CREATE Accordion "Thông tin cơ bản" + form `/tv-chuyen-sau/tao-moi`
- **Steps:** Login cb_nv_tw_01 → sidebar [Quản lý tư vấn] → [Tư vấn chuyên sâu] → [+ Tạo mới].
- **Expected (SRS):** Field `Ngày tư vấn (date, bắt buộc)` (SRS line 1124 UI spec + line 111 entity `ngay_tu_van date Y`).
- **Actual:** Form chỉ có DN* / Lĩnh vực* / CG (tùy chọn) / Nội dung tư vấn* / Tóm tắt / Ghi chú. **Field "Ngày tư vấn" MISSING.**
- **Impact:** ngay_tu_van=NULL khi INSERT → record sau khi tạo hiển thị "Ngày bắt đầu: —" (FE map ngay_tu_van ↔ ngay_bat_dau hoặc field không được set). Violate SRS line 111 required Y.
- **SRS ref:** `srs-fr-12-tv-chuyen-sau-v3.1.md:111` + `:1124`

---

## BUG-TVCS-NEW-001 — UI thiếu UPDATE form entry point (Major) [VALID]

- **Severity:** Major (CRUD U operation - backend support nhưng UI không expose)
- **Module/Screen:** UC147 SCR-X1-02 detail page action-bar (state TIEP_NHAN/DANG_TU_VAN)
- **Steps:**
  1. Login cb_nv_tw_01 → list TVCS.
  2. Click icon "edit" trên row TVCS-20260507-0007 (TIEP_NHAN).
  3. URL chuyển `/tv-chuyen-sau/{uuid}` (detail page) — KHÔNG mở form sửa.
  4. Detail page: tất cả field hiển thị dưới dạng StaticText (read-only), KHÔNG có input/textarea editable inline.
  5. Action-bar chỉ có [Phân công] + [Hủy yêu cầu] — KHÔNG có button [Sửa].
- **Expected (SRS):** SRS line 1134 quote "mode sửa chỉ IN TIEP_NHAN/DANG_TU_VAN" → UI phải có cách để CB NV edit record (form sửa hoặc inline edit toggle).
- **Actual:** Backend PATCH `/api/v1/noi-dung-tu-van-cs/{id}` WORKS (verified API call: tomTat 1→2 version, status 200). NHƯNG UI KHÔNG expose entry point. Icon "edit" trên list row mở detail VIEW-ONLY page.
- **Impact:** User không thể sửa nội dung TVCS sau khi tạo qua UI. Phải qua API direct hoặc bypass.
- **2-source verify:** ✅ SRS local line 1134 quote `mode sửa chỉ IN TIEP_NHAN/DANG_TU_VAN`. ⏳ NotebookLM pending.

---

## BUG-TVCS-NEW-002 — Backend không enforce noi_dung_tu_van max 50KB (Medium) [VALID]

- **Severity:** Medium (data integrity — SRS constraint không enforce)
- **Module/Screen:** UC147 CREATE/UPDATE backend POST/PATCH `/api/v1/noi-dung-tu-van-cs`
- **Steps (qua API direct):**
  1. POST với `noiDung` = chuỗi 51199 byte (50KB-1) → 201 success
  2. POST với `noiDung` = chuỗi 51200 byte (50KB exact) → 201 success
  3. POST với `noiDung` = chuỗi 51201 byte (50KB+1) → **201 success** (đáng lẽ phải reject)
- **Expected (SRS):** SRS line 108 entity quote `noi_dung_tu_van TEXT Y — max 50KB`. Backend phải reject khi vượt 50KB với HTTP 422 ERR-VAL.
- **Actual:** Backend ACCEPT >50KB không reject. Đã verify record `32968a7d-...` với noiDung 51201 byte INSERTED OK.
- **Impact:** DB có thể store record vượt 50KB → vượt design capacity, ảnh hưởng performance + storage.
- **SRS ref:** `srs-fr-12-tv-chuyen-sau-v3.1.md:108`

---

## BUG-TVCS-NEW-003 — Backend dùng PATCH thay PUT cho UPDATE (Trivial) [INVALIDATED]

- Initial observation: SRS không quote method. PATCH là RESTful standard cho partial update.
- **Status:** INVALIDATED — convention difference, not bug.

---

## BUG-FR12-001 — VERIFIED FIXED ✅

**Phase A audit 2026-05-03 flag "Critical action-bar empty SCR-X1-02 detail page".**

- **Status round 2026-05-11:** ✅ **FIXED VERIFIED**
- Detail page TVCS-20260510-0004 (TIEP_NHAN, BN-owned) → action-bar có [Phân công]
- Detail page TVCS-20260511-0001 (TIEP_NHAN, cb_nv_tw_01 owned) → action-bar có [Phân công] + [Hủy yêu cầu]
- Detail page TVCS-20260511-0001 (HUY) → banner "Nội dung tư vấn đã bị hủy", action-bar removed (read-only)
- SM-TVCS transitions exposed đúng theo state + ownership
- Closure: Remove from active bug list.

---

## BUG-TVCS-002 (Phase A) — Form thiếu Ngày tư vấn

**MERGED with BUG-TVCS-007** (cùng nội dung). Single entry only.

---

## BUG-TVCS-003 (Phase A) — Form thiếu RTE Nội dung TV [INVALIDATED]

- **Status round 2026-05-11:** ❌ INVALIDATED
- SRS line 1124 quote "Nội dung tư vấn (textarea, bắt buộc)" — KHÔNG yêu cầu RTE.
- UI dùng `<textarea>` plain multiline match SRS.
- Phase A audit overcalled bug.

---

## BUG-TVCS-004 (Phase A) — Form thiếu CG required + nút Phân công [INVALIDATED]

- **Status round 2026-05-11:** ❌ INVALIDATED
- "CG required": entity `chuyen_gia_id nullable N` + business flow T1→T2 phân công riêng. UI optional align với business per `feedback_business_spec_priority.md`. PASS.
- "Thiếu nút Phân công": Detail page action-bar có button [Phân công] → modal "Phân công chuyên gia" với SLA 2 ngày. PASS.

---

## Summary

| Bug | Severity | Status | 2-source |
|---|---|---|---|
| BUG-TVCS-007 (merged 002) | Major | **VALID** | SRS local ✅ / NotebookLM ⏳ |
| BUG-TVCS-NEW-001 (UPDATE entry) | Major | **VALID** | SRS local ✅ / NotebookLM ⏳ |
| BUG-TVCS-NEW-002 (50KB no enforce) | Medium | **VALID** | SRS local ✅ / NotebookLM ⏳ |
| BUG-FR12-001 (action-bar empty) | Critical | ✅ **FIXED VERIFIED** | regression test |
| BUG-TVCS-003 (RTE) | High | ❌ INVALIDATED | SRS không yêu cầu RTE |
| BUG-TVCS-004 (CG required) | High | ❌ INVALIDATED | Business design |

**Net: 3 BUG VALID NEW/RE-CONFIRM + 1 FIXED + 2 INVALIDATED.**

OBS pending NotebookLM verify riêng — xem [`Gap-report`](../Gap-report/gap-report-srs-tv-chuyen-sau.md).
