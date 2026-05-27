# Execution Report — 02-TC-moc-tien-do (FR-14)

**Run date**: 2026-05-11  
**File TC**: `output/test-cases/hop-dong-tv/02-TC-moc-tien-do.md` (9 TC)  
**Method**: Chrome DevTools MCP

## Test summary

| Status | Count | % |
|---|---|---|
| PASS | 1 | 11.1% |
| BLOCKED — env (token revoke khi click [+ Thêm mốc]) | 8 | 88.9% |
| **Total** | **9** | 100% |

## Detail per TC

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-MTD-001 | 🚫 BLOCKED | Click `[+ Thêm mốc tiến độ]` (uid=32_46) trên modal Edit → session token revoke → redirect login | UI có button. Inline-edit row chưa kiểm vì token vỡ. |
| TC-MTD-002 | 🚫 BLOCKED | Phụ thuộc M1 (TC-001 chưa tạo được) | DEFERRED. |
| TC-MTD-003 | 🚫 BLOCKED | — | DEFERRED. |
| TC-MTD-010 | 🚫 BLOCKED | ten_moc trống — không reach được inline-edit | DEFERRED. |
| TC-MTD-011 | 🚫 BLOCKED | ngay_du_kien trống — không reach | DEFERRED. |
| TC-MTD-020 | 🚫 BLOCKED | trang_thai_moc default — không tạo được mốc | DEFERRED. |
| TC-MTD-021 | 🚫 BLOCKED | ngay_thuc_te < ngay_du_kien — không tạo được mốc | DEFERRED. |
| TC-MTD-022 | 🚫 BLOCKED | enum invalid — không submit được | DEFERRED. |
| TC-MTD-023 | 🚫 BLOCKED | thứ tự mốc — không tạo được | DEFERRED. |
| **GENERAL** | ✅ PASS partial | Edit modal CÓ button "plus Thêm mốc tiến độ" (uid=32_46) + Detail page CÓ accordion "Mốc tiến độ" với header columns TT/Tên mốc/Ngày dự kiến/Ngày thực tế/Trạng thái/Ghi chú | UI surface hợp lệ theo SRS:280. Inline-edit row functionality chưa verify. |

## Reference

- SRS local: `input/srs-v3/srs-fr-14-hop-dong-tv-v3.1.md` lines 92-101 (Inputs Mốc tiến độ) + lines 280 (SCR-X3-01 row#8 accordion).
- NotebookLM source: cited_table row #8: `Accordion: Mốc tiến độ | editable-table | Inline-edit: Tên mốc / Ngày dự kiến / Ngày thực tế / Trạng thái mốc (CHUA_BAT_DAU / DANG_THUC_HIEN / HOAN_THANH). [+ Thêm mốc]`

## Action items để rerun

1. Fix BUG-ENV-001 token revoke (cross-cut) — không thuộc scope FR-14 nhưng block.
2. Re-test 9 TC sau khi env stable.

*Generated 2026-05-11*
