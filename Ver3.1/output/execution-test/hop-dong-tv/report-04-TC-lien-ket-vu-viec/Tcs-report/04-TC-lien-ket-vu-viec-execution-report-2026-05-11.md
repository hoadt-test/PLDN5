# Execution Report — 04-TC-lien-ket-vu-viec (FR-14)

**Run date**: 2026-05-11  
**File TC**: `output/test-cases/hop-dong-tv/04-TC-lien-ket-vu-viec.md` (11 TC)  
**Method**: Chrome DevTools MCP — UI snapshot inspection.

## Test summary

| Status | Count | % |
|---|---|---|
| PASS (count badge on list) | 1 | 9.1% |
| BLOCKED — BUG-LVV-001 Critical: UI thiếu Accordion "Vụ việc liên kết" | 10 | 90.9% |
| **Total** | **11** | 100% |

## Detail per TC

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-LVV-001 | 🚫 BLOCKED | Edit modal không có accordion "Vụ việc liên kết" + nút `[+ Liên kết VV]` | BUG-LVV-001 Critical. |
| TC-LVV-002 | 🚫 BLOCKED | — | N:N test. |
| TC-LVV-003 | 🚫 BLOCKED | — | Bỏ liên kết. |
| TC-LVV-010 | 🚫 BLOCKED | Cố click [Xóa] HDTV-20260510-0001 (linked 1 VV) qua UI detail page — không thể vì token revoke / hoặc qua API DELETE đáng kể có lock | Cần probe khi env stable. |
| TC-LVV-011 | 🚫 BLOCKED | — | Role cb_nv_dp_01 scope. |
| TC-LVV-020 | 🚫 BLOCKED | — | Idempotent re-link. |
| TC-LVV-021 | 🚫 BLOCKED | — | Unlink audit log timeline — cũng block bởi BUG-AUDIT-001 (Nhật ký accordion thiếu). |
| TC-LVV-022 | 🚫 BLOCKED | — | Cascade VV soft-delete. |
| TC-LVV-023 | 🚫 BLOCKED | — | VV detail back-ref to HĐ. |
| TC-LVV-024 | 🚫 BLOCKED | — | TVV detail back-ref. |
| TC-LVV-025 | 🚫 BLOCKED | — | Scope đơn vị N:N. |
| **Count badge** | ✅ PASS | List page cột "VỤ VIỆC" hiện count: HDTV-20260510-0001 = 1, các HDTV-20260511-* = 0 | Cột badge functional. |
| Detail field "Vụ việc liên kết" | ✅ PASS (partial) | Detail page show "Vụ việc liên kết: 0" / count đúng | UI count đúng nhưng không có accordion để manage. |

## Reference

- SRS:88 (Inputs vu_viec_ids[] M2M N:N FK).
- SRS:280 SCR-X3-01 row#7: `Accordion: Vụ việc liên kết | table + modal | Bảng VV liên kết: Mã VV / Tên DN / Lĩnh vực / Trạng thái / [Bỏ liên kết]. Nút [+ Liên kết VV] -> modal multi-select. N:N`
- NotebookLM citation 2 row#7 same wording.

## Action items

1. Dev fix BUG-LVV-001 — implement accordion VV trên Edit modal.
2. Re-test 11 TC sau khi fix.

*Generated 2026-05-11*
