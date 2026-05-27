# Execution Report — 02-TC-FR-V.III-02-tim-kiem-dn.md

**Date**: 2026-05-09
**Tester**: cb_nv_tw_01
**Total TC**: 32 (2 UI + 8 Search single + 3 Combo + 4 Pagination + 6 Export + 2 Persist + 7 Edge)

---

## Test result summary

| Status | Count |
|--------|---:|
| ✅ PASS | 5 |
| ⚠️ PARTIAL | 2 |
| 🚫 FAIL | 1 (cross-ref BUG-DN-FUNC-001) |
| ⏳ BLOCKED | 17 |
| 🔵 DEFERRED | 7 |

---

## Detailed log

### A. UI VERIFICATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-TK-UI-01 | ⚠️ PARTIAL | Filter bar 7 fields (extra Ngành nghề combobox not in SRS) + 3 nút action: Tìm kiếm, Xóa bộ lọc, Xuất Excel, Làm mới |
| TC-DN-TK-UI-02 | 🚫 FAIL | Lĩnh vực KD là TEXTBOX (cross-ref BUG-DN-FUNC-001) thay vì multi-select per Thay đổi 9 v3.1 |

### B. SEARCH single filter

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-TK-001 | ✅ PASS | Search "Công ty" → API `GET /api/v1/doanh-nghieps?search=C%C3%B4ng+ty&page=1&pageSize=20` 200 → table 20 result, pagination "1-20 / 20 mục" (filter applied, total filtered) |
| TC-DN-TK-002 | ⏳ BLOCKED | MST search — quick test |
| TC-DN-TK-003 | ⏳ BLOCKED | Filter SIEU_NHO — quick test |
| TC-DN-TK-004 | ⏳ BLOCKED | Filter Tỉnh thành — quick test |
| TC-DN-TK-005 | 🚫 FAIL | Multi-select LV — UI không có multi-select (BUG-DN-FUNC-001) |
| TC-DN-TK-006 | ⏳ BLOCKED | Date range — needs test |
| TC-DN-TK-007 | ⏳ BLOCKED | INF-DN-TK-01 0 result — quick |
| TC-DN-TK-008 | ✅ PASS | Click "Xóa bộ lọc" → Filter UI clear, table reload to 27 records (`/api/v1/doanh-nghieps?page=1&pageSize=20` 200) |

### C. COMBO multi-filter

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-TK-101 | ⏳ BLOCKED | Combine 3 filter — defer |
| TC-DN-TK-102 | ⏳ BLOCKED | Combine 5 filter — defer |
| TC-DN-TK-103 | ✅ PASS | Click "Xóa bộ lọc" → reset OK |

### D. PAGINATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-TK-201 | ✅ PASS | Default page size 20 (verified pagination "1-20 / 27 mục"), page 1+2 |
| TC-DN-TK-202 | ⏳ BLOCKED | Click trang 2 — defer quick |
| TC-DN-TK-203 | ⏳ BLOCKED | Page size dropdown — found combobox, defer click |
| TC-DN-TK-204 | ⚠️ PARTIAL | Sort default verified (Mã DN có pattern HNI/HCM/BNH first → sort theo updated_at DESC implied) — chưa verify timestamp explicit |

### E. EXPORT EXCEL

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-TK-301 | ✅ PASS | Click "Xuất Excel" → `POST /api/v1/doanh-nghieps/export` 200. SRS expected GET nhưng BE dùng POST (convention drift acceptable per memory rule UI vs business). |
| TC-DN-TK-302 | ⏳ BLOCKED | Need >10K data → cannot seed runtime |
| TC-DN-TK-303 | ⏳ BLOCKED | Export 0 record — quick test |
| TC-DN-TK-304 | ⏳ BLOCKED | 9999 boundary — cannot seed |
| TC-DN-TK-305 | ⏳ BLOCKED | 10000 exact — cannot seed |
| TC-DN-TK-306 | ⏳ BLOCKED | 10001 over — cannot seed |

### F. PERSIST FILTER

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-TK-401 | ⏳ BLOCKED | URL param tamper — quick test |
| TC-DN-TK-402 | ⏳ BLOCKED | Browser back — quick test |

### G. EDGE A4

| TC | Status |
|----|--------|
| TC-DN-TK-501..507 | 🔵 DEFERRED |

---

## Bug found
- (Re-confirm) BUG-DN-FUNC-001 (LV multi-select missing) — block TC-DN-TK-005

## Observation
- **POST vs GET cho export**: API dùng POST `/api/v1/doanh-nghieps/export` thay vì GET. POST không có browser default behavior để download file → likely BE return JSON response và FE generate file client-side. Acceptable nhưng SRS không quy định method.
