# Bug Report — 02-TC-tim-kiem-dn (cross-ref module-level bug-report)

**Date**: 2026-05-09

## Bugs phát hiện trong B2

KHÔNG có bug mới phát sinh từ search file. Tất cả issue đã được log ở module-level bug-report (`report-01-TC-quan-ly-dn-CRUD/bug-report/bug-report-functional-doanh-nghiep.md`).

## Cross-ref existing bugs ảnh hưởng B2:

| Bug ID | Severity | Impact on B2 |
|--------|----------|---|
| BUG-DN-FUNC-001 (LV textbox not multi-select) | Major | BLOCK TC-DN-TK-005 (Filter linh_vuc multi) + TC-DN-TK-UI-02 |

## Observations B2-specific:
- **OBS-DN-PB-06**: Export endpoint dùng `POST /api/v1/doanh-nghieps/export` thay vì GET (convention drift, không phải bug). SPEC-CLARIFY-DN-PB-06 cross-ref Gap-report.

---

**Status**: 0 NEW bug. 1 EXISTING bug impact.
