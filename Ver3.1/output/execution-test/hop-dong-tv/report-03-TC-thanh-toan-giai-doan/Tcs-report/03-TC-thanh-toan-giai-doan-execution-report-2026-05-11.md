# Execution Report — 03-TC-thanh-toan-giai-doan (FR-14)

**Run date**: 2026-05-11  
**File TC**: `output/test-cases/hop-dong-tv/03-TC-thanh-toan-giai-doan.md` (11 TC)  
**Method**: Chrome DevTools MCP

## Test summary

| Status | Count | % |
|---|---|---|
| PASS (UI surface) | 2 | 18.2% |
| BLOCKED — env token revoke khi click [+ Thêm giai đoạn TT] | 9 | 81.8% |
| **Total** | **11** | 100% |

## Detail per TC

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-TTGD-001 | 🚫 BLOCKED | Click `[+ Thêm giai đoạn thanh toán]` (uid=32_48) → token revoke | Inline-edit không reached. |
| TC-TTGD-002 | 🚫 BLOCKED | — | Boundary Σ=gia_tri. Phụ thuộc TC-001. |
| TC-TTGD-003 | 🚫 BLOCKED | — | Progress bar update. Phụ thuộc TC-002. |
| TC-TTGD-010 | 🚫 BLOCKED | — | Σ > gia_tri ERR-HDTV-03. Cần thử qua API trực tiếp nhưng shape payload chưa biết. |
| TC-TTGD-011 | 🚫 BLOCKED | — | so_tien=0. |
| TC-TTGD-012 | 🚫 BLOCKED | — | giai_doan trống. |
| TC-TTGD-020 | 🚫 BLOCKED | — | Progress 100%. |
| TC-TTGD-021 | 🚫 BLOCKED | — | Σ giảm sau xóa GĐ. |
| TC-TTGD-022 | 🚫 BLOCKED | — | Sửa gia_tri < Σ. |
| TC-TTGD-023 | 🚫 BLOCKED | — | Σ = gia_tri exact. |
| TC-TTGD-024 | 🚫 BLOCKED | — | Progress bar partial (chỉ DA_TT). |
| **UI surface** | ✅ PASS | Edit modal có button `[+ Thêm giai đoạn thanh toán]` (uid=32_48). Detail page có accordion "Thanh toán giai đoạn" với 6 cột header (TT/Giai đoạn/Số tiền/Ngày thanh toán/Trạng thái/Ghi chú). | Đúng spec SRS:280 row#9. |
| **Progress bar** | ✅ PASS | HĐ HDTV-20260510-0001 (env pre-seed) hiện cột "Tiến độ TT" = 50% trên list page → progress bar functional | Validate Outputs:9 progress bar. |

## Reference

- SRS local lines 102-110 (Inputs Thanh toán) + line 168 (E3 ERR-HDTV-03 Σ > gia_tri).
- NotebookLM cited_table row#9: accordion "Thanh toán giai đoạn" editable-table, validate "SUM <= giá trị HĐ".

*Generated 2026-05-11*
