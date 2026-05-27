# Bug Report — B4 FR-X1-06 Tư liệu PL (TLPL)

**Ngày:** 2026-05-11
**Status:** **1 BUG VALID Critical** (toàn module backend MISSING)

## BUG-TVCS-NEW-005 — UC152 TLPL backend module MISSING (Critical) [VALID]

- **Severity:** Critical (ship-blocker — module backend không tồn tại)
- **Module/Screen:** UC152 SCR-X1 accordion "Tư liệu pháp luật" trên detail page + tab MH-12.2
- **Steps:**
  1. Detail TVCS page → accordion "Tư liệu pháp luật" (đã thấy trong B1)
  2. API direct probe 15+ endpoint patterns → tất cả 404
  3. Sub-resource `/noi-dung-tu-van-cs/{id}/tu-lieu` (và tương tự) → 404
- **Expected (SRS):** SRS line 793+ quote UC152 (đoạn full TLPL CRUD + Công khai BR-FLOW-07 + WRN-TLPL-01 sửa khi CONG_KHAI + DELETE rollback Cổng PLQG)
- **Actual:** Backend KHÔNG có endpoint TLPL. Accordion UI hiển thị nhưng không kết nối được. Toàn bộ UC152 functionality không hoạt động.
- **Impact:** Ship-blocker. UC152 không thể hoạt động qua UI hoặc API.
- **2-source verify:**
  - ✅ SRS local: `srs-fr-12-tv-chuyen-sau-v3.1.md` UC152 spec đầy đủ
  - ⏳ NotebookLM (4dd0675e-...): chưa cross-check

## Summary

| Bug | Severity | Status |
|---|---|---|
| BUG-TVCS-NEW-005 (TLPL module missing) | **Critical** | **VALID — ship-blocker** |

→ B4 toàn bộ 21 TC BLOCKED. Resume sau khi dev implement UC152 backend module.
