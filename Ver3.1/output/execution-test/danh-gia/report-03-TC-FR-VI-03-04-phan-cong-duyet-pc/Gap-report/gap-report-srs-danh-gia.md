# Gap Report — FR-08 — File 03 Phân công + Duyệt PC

**Date:** 2026-05-11

## SPEC-CLARIFY pending BA

### SPEC-CLARIFY-DG-PCB3-01 — Auto state transition LAP_KE_HOACH → PHAN_CONG

**Source SRS:** TC source line 18: "Trạng thái đợt: LAP_KE_HOACH → PHAN_CONG (auto khi thêm phân công đầu tiên)"
**UI observed:** Đợt DG-20260510-0001 có 2 phân công nhưng vẫn state LAP_KE_HOACH.
**Question:** Auto-transition fires khi nào? Sau lưu phân công đầu tiên (commit DB) hay sau lưu tổng số trọng số tiêu chí = 100% + ≥1 phân công?
**Need:** Round 2 test fresh đợt LAP_KE_HOACH no PC → thêm 1 PC → verify state.

## TC LOẠI

Không có TC bị loại trong file 03 do scope đã test (chỉ TC-001 verified).
