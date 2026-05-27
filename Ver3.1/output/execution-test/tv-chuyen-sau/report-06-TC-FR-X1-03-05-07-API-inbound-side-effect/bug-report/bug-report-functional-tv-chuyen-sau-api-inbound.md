# Bug Report — B6 FR-X1-03/05/07 API Inbound

**Ngày:** 2026-05-11
**Status:** **1 BUG VALID** (UC149/151/153 backend endpoints MISSING - cascade with BUG-005 TLPL)

## BUG-TVCS-NEW-006 — UC149/151/153 PHIEN_TU_VAN + Nhật ký endpoints MISSING (Major) [VALID]

- **Severity:** Major (UI accordion expose nhưng backend chưa connect)
- **Module/Screen:** Detail page accordions:
  - "Đánh giá chất lượng" (UC151)
  - "Nhật ký" (UC153 or audit log)
- **Steps:**
  1. Detail TVCS page → accordion "Đánh giá chất lượng" + "Nhật ký" (B1 observed)
  2. API probe: `/phien-tu-van*` (3 patterns) → 404 / `/noi-dung-tu-van-cs/{id}/nhat-ky` → 404 / `/audit-log` → 404
- **Expected (SRS):**
  - SRS UC149 (line ~430+) PHIEN_TU_VAN entity tạo khi T3
  - SRS UC151 đánh giá chất lượng workflow
  - SRS UC153 nhật ký / audit log
  - BR-DATA-05 AUDIT_LOG cho transitions
- **Actual:**
  - Đánh giá có thể inline trên TVCS record (`diemDanhGiaDn / nhanXetDn` fields) — design choice acceptable
  - Phiên TV endpoint MISSING toàn bộ
  - Nhật ký accordion empty sau CREATE+HUY workflow → audit log không hiển thị UI
- **Impact:** Accordion UI có nhưng không hiển thị data → user trải nghiệm broken trên detail page.
- **2-source verify:**
  - ✅ SRS local: UC149/151/153 quote đầy đủ
  - ⏳ NotebookLM (4dd0675e-...): chưa cross-check — có thể NotebookLM clarify DG là inline field (resolve OBS).

## OBS

### OBS-TVCS-AUDIT-001 (from B1) — Nhật ký accordion empty sau workflow

Đã document trong B1. Confirm trong B6 endpoint discovery: backend MISSING audit log expose endpoint.

## Summary

| Bug | Severity | Status |
|---|---|---|
| BUG-TVCS-NEW-006 (UC149/151/153 endpoints) | **Major** | **VALID** |

→ B6 11/15 TC BLOCKED. Cần dev clarify scope (inline vs separate entity).
