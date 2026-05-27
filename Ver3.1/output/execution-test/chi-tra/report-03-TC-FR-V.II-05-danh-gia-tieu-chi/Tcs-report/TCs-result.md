# Phase B — TC Result: 03-TC-FR-V.II-05-danh-gia-tieu-chi.md

**Module:** FR-06 Chi trả — W4.2 B3
**Run date:** 2026-05-10
**Tester role:** cb_nv_tw_01
**State seed gap:** Env 0 HSCT DANG_DANH_GIA → block 18/19 TC

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-DG-001 | BLOCKED | UI section 4 verify cần HSCT DANG_DANH_GIA — env 0 record |
| TC-CT-DG-002 | BLOCKED | BR-CALC-01 mức hỗ trợ "Siêu nhỏ"=100% — env không có quyMo SIEU_NHO |
| TC-CT-DG-003 | BLOCKED | BR-CALC-01 mức hỗ trợ "Nhỏ"=30% — cần DANG_DANH_GIA NHO |
| TC-CT-DG-004 | BLOCKED | BR-CALC-01 mức hỗ trợ "Vừa"=10% — env không có VUA |
| TC-CT-DG-005 | BLOCKED | BR-CALC-02 formula MIN — cần DANG_DANH_GIA |
| TC-CT-DG-006 | BLOCKED | Đánh giá ghi chú — cần DANG_DANH_GIA |
| TC-CT-DG-007 | BLOCKED | Transition DANG_DANH_GIA → DANG_THAM_DINH |
| TC-CT-DG-008 | BLOCKED | Reset trần năm 1/1 |
| TC-CT-DG-009 | BLOCKED | Edge case phí TV=0 |
| TC-CT-DG-010 | BLOCKED | Edge case `da_chi_trong_nam` ≥ trần |
| TC-CT-DG-011 | BLOCKED | Edge case so_tien_de_nghi vượt trần |
| TC-CT-DG-012 | PASS | State guard: POST `/danh-gia` HSCT non-DANG_DANH_GIA (HSCT066 YEU_CAU_BO_SUNG) → 409 ERR-CT-DG-01 "Hồ sơ không ở trạng thái DANG_DANH_GIA" ✅ |
| TC-CT-DG-013 | BLOCKED | Boundary so_tien=0 |
| TC-CT-DG-014 | BLOCKED | XSS payload ghi chú |
| TC-CT-DG-015 | BLOCKED | Audit log multi-edit |
| TC-CT-DG-016 | BLOCKED | Save draft + reload |
| TC-CT-DG-017 | BLOCKED | Multi-currency / VNĐ format |
| TC-CT-DG-018 | BLOCKED | Permission scope DP |
| TC-CT-DG-019 | BLOCKED | Race condition concurrent |

## Tổng kết

- **Total:** 19 TC
- **PASS:** 1 (DG-012 backend state guard)
- **BLOCKED:** 18

**Conclusive:** 1/19 = **5.3%** — không có BUG.

## Block reason

State seed gap. Cần HSCT DANG_DANH_GIA. Workflow tạo: LGSP CHO_TIEP_NHAN → Tiếp nhận → Kiểm tra Đạt → DANG_DANH_GIA. Env không có CHO_TIEP_NHAN ban đầu.

**Recommendation seed:** Tối thiểu 1 HSCT DANG_DANH_GIA mỗi quy mô (SIEU_NHO/NHO/VUA) để verify BR-CALC-01/02.
