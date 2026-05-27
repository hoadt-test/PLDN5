# TC Execution Report — 04-TC-export-xlsx-pdf-tt17

> **Module**: FR-11 W5.2 Báo cáo Thống kê — Export XLSX + PDF (TT17/2025)
> **TC file**: `output/test-cases/bao-cao-tk/04-TC-export-xlsx-pdf-tt17.md` (19 TC)
> **Phase B run date**: 2026-05-11
> **Tester**: cb_nv_tw_01

---

## Summary

| Total | PASS | DEFERRED | N/A |
|-------|------|----------|-----|
| 19 | 1 | 17 | 1 |

**Critical findings**:
- 🔴 BUG-BC-EXP-001 (Critical) — `/api/v1/bao-cao/loai` returns `maxRows: 50000` cho 23/23 BC. Vi phạm BR-DATA-06 formal §6 line 1274 (cap 10,000 rows). Per Codex F-01 + SPEC-CLARIFY-BC-01 RE-OPEN.

---

## A. XLSX (6 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-EXP-001 (XLSX TT17/2025) | DEFERRED | Nút Xuất Excel enabled sau Xem ✓. File download không trigger trong Chrome DevTools headless mode — cần manual test or file-system inspection |
| TC-BC-EXP-002 (sticky header XLSX) | DEFERRED | Cần download verify |
| TC-BC-EXP-003 (filename slug + timestamp) | DEFERRED | Cần download verify |
| TC-BC-EXP-004 (cap 10K exact) | DEFERRED | Cần manual seed 10K records — không feasible trong env. BE config `maxRows=50000` (vi phạm BR-DATA-06) |
| TC-BC-EXP-005 (>10K WRN cảnh báo) | DEFERRED | Same — BE config 50K thay vì 10K |
| TC-BC-EXP-006 (SPEC-CLARIFY-BC-01 verify) | **PASS-RESOLVED** | API `/bao-cao/loai` returned `maxRows: 50000` cho 23/23 BC. **FE+BE follow TPL inline 50K**, KHÔNG follow BR formal 10K. SPEC-CLARIFY-BC-01 verified: FE follow TPL inline → **BUG-BC-EXP-001 Critical** |

## B. PDF (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-EXP-010 (PDF TT17/2025) | DEFERRED | Nút Xuất PDF enabled sau Xem ✓. File download không trigger headless |
| TC-BC-EXP-011 (font Times New Roman) | DEFERRED | Cần inspect PDF binary (manual) |
| TC-BC-EXP-012 (PDF embed biểu đồ) | DEFERRED | Same |
| TC-BC-EXP-013 (PDF cap 10K) | DEFERRED | Same vi phạm BR-DATA-06 |

## C. Negative + Edge (5 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-EXP-020 (format=DOCX) | DEFERRED | Manual API modify `format=DOCX` |
| TC-BC-EXP-021 (BE inject lỗi) | N/A | Manual injection — không reproduce qua UI |
| TC-BC-EXP-022 (header ngày tạo + người tạo) | DEFERRED | Cần download verify XLSX |
| TC-BC-EXP-023 (toast progress) | DEFERRED | Cần data lớn ~30K rows |
| TC-BC-EXP-024 (concurrent 2 tab) | DEFERRED | Multi-tab race test |

## D. EDGE A4 (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-EXP-025 (filename slug ký tự đặc biệt) | DEFERRED | Manual filename inspect |
| TC-BC-EXP-026 (locale VN number) | DEFERRED | Cần download verify XLSX cells |
| TC-BC-EXP-027 (timezone UTC+7) | DEFERRED | Cần download verify XLSX header |

---

## TC Status counts

- **1 PASS-RESOLVED**: TC-BC-EXP-006 — SPEC-CLARIFY-BC-01 verified và phát hiện BUG-BC-EXP-001
- **17 DEFERRED**: file download verification trong headless không feasible
- **1 N/A**: TC-BC-EXP-021 manual injection

## Bug references

- [BUG-BC-EXP-001 Critical](../bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md)
