# Bug Report — B3 FR-X1-04 Quản lý HSPL + Cross-B2 Export TVCS

**Ngày:** 2026-05-11
**Status:** **1 BUG VALID NEW** (Export TVCS missing) — verify SRS local

## BUG-TVCS-NEW-004 — Export Excel TVCS API endpoint MISSING (Critical) [VALID]

- **Severity:** Critical (ship-blocker for UC148 Export)
- **Module/Screen:** UC148 SCR-X1-01 button [Xuất Excel] (đã thấy trong B1)
- **Steps:**
  1. UI SCR-X1-01 có button "download Xuất Excel" trong toolbar (đã verify trong B1).
  2. API direct: `GET /api/v1/noi-dung-tu-van-cs/export` → **404 ERR-SYS-00-04-01 "Cannot GET ..."**
  3. So sánh: `GET /api/v1/ho-so-phap-ly-dns/export` → **200 + xlsx content-type** (HSPL module WORKS)
- **Expected (SRS):** SRS line 225 (overview) + BR-DATA-06 quote `max 10k rows export`. UI button [Xuất Excel] phải có BE endpoint xử lý.
- **Actual:** BE chưa implement endpoint export cho TVCS. Click [Xuất Excel] sẽ fail → user experience broken.
- **Impact:** Ship-blocker — chức năng Export Excel UC148 không hoạt động hoàn toàn. UI nút có nhưng click sẽ 404 error.
- **2-source verify:**
  - ✅ SRS local: `srs-fr-12-tv-chuyen-sau-v3.1.md` overview line 225 + cross-cutting BR-DATA-06
  - ⏳ NotebookLM (4dd0675e-...): chưa cross-check
- **Reproduce:** `fetch('/api/v1/noi-dung-tu-van-cs/export', { credentials: 'include' })` → 404

## OBS

### OBS-HSPL-005 — BE validator error wording confusing

- **Quan sát:** POST empty `tenHoSo` field → BE response 422 "tenHoSo must be shorter than or equal to 500 characters" thay vì "tenHoSo is required" hoặc "tenHoSo không được để trống".
- **Severity:** Trivial (BE validator chain logic; UI có inline error riêng theo `feedback_ui_pass_enough_api_contract.md`).
- **Status:** OBS — minor wording, không log bug.

## Summary

| Bug | Severity | Status |
|---|---|---|
| BUG-TVCS-NEW-004 (Export TVCS 404) | **Critical** | **VALID — ship-blocker** |
| OBS-HSPL-005 (BE error wording) | Trivial | OBS only |

## HSPL module health

✅ HSPL module backend hoạt động tốt:
- CRUD WORKS (CREATE/READ/UPDATE/DELETE)
- Filter WORKS (DN/loai/state/search)
- Validation WORKS (date order ERR-HSPL-05, enum loaiHoSo, boundary 500/501)
- Export WORKS (xlsx OK)
- Optimistic lock via version field
- BR-DATA-04 mã auto-gen

→ HSPL module production-ready cho TVCS scope.
