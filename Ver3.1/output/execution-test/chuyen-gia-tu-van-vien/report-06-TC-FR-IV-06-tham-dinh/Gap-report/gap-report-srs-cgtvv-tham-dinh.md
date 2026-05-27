# Gap Report — CG-TVV Thẩm định (FR-IV-06)

**Date:** 2026-05-09

---

## SPEC-CLARIFY

| ID | Trigger | Vấn đề | NotebookLM | SRS local | Đề xuất |
|---|---|---|---|---|---|
| SPEC-CLARIFY-CGTVV-511 | TC-TD-UI-01 | Tab Thẩm định visible cho MOI_DANG_KY (UI permissive) vs spec restrict DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET | Spec line TC-TVV-005 ghi rõ visibility scope | UI cho phép tab Thẩm định + submit từ MOI_DANG_KY → DANG_THAM_DINH (gộp Tiếp nhận + Bắt đầu thẩm định per D.2.1 OUT) | BA confirm: D.2.1 design intent gộp 2 thao tác → mở rộng tab visibility từ MOI_DANG_KY OK; cập nhật spec |
| SPEC-CLARIFY-CGTVV-512 | TC-TD-UI-01 | UI input controls drift (slider/checkbox/radio thay star-rating/radio/dropdown) | Spec UI spec rõ kiểu | UI design choice khác | BA chốt giữ design hay sync spec |
| SPEC-CLARIFY-CGTVV-513 | TC-TD-UI-01 | Action button labels "Gửi KQ" gộp YCBS/Trình duyệt/Từ chối | Spec liệt 4 nút riêng | UI có 2 nút (Gửi KQ + Trình duyệt) | BA confirm UX phù hợp |
| SPEC-CLARIFY-CGTVV-514 | TC-TD-013 | Thiếu field Lĩnh vực trong tab Thẩm định | Spec yêu cầu CB NV được sửa LV | Form không có | Confirm: implement field hay xóa khỏi spec |
| SPEC-CLARIFY-CGTVV-515 | TC-TD-012 | Response không expose `diemTongThamDinh` (AVG computed) | Spec yêu cầu compute AVG round-half-up | Response thiếu field | Add field vào response payload để verify rounding |
| SPEC-CLARIFY-CGTVV-04 (đã có) | TC-TD-015 | Lưu nháp endpoint chưa rõ behavior | TC source cite SPEC-CLARIFY-CGTVV-04 | Spec im lặng | BA define partial fill behavior |

---

## CONFIRMED RESOLUTIONS (eliminate previous gaps)

### Resolved SPEC-CLARIFY-CGTVV-26 → ENFORCED ≥10 ký
- **Trước:** TC source ghi "SRS line 539 không có '(≥10 ký)' trong text. SPEC-CLARIFY-CGTVV-26: SRS có ràng buộc ≥10 ký không?"
- **Sau:** TC-TD-005 test với lyDo="thieu" → 422 "lyDo must be longer than or equal to 10 characters"
- **→ Conclusion:** Backend ENFORCE ≥10 ký rule. Spec body Inputs row 6 ("Bắt buộc nếu YEU_CAU_BO_SUNG hoặc KHONG_DAT (≥ 10 ký tự)") chính xác. ERR text spec line 539 thiếu "(≥10 ký)" — cần add vào spec ERR-TD-03

### Resolved SPEC-CLARIFY-CGTVV-03 → ENFORCED 1.0-5.0 range
- **Trước:** "SPEC-CLARIFY-CGTVV-03 nếu SRS không có ERR code"
- **Sau:** TC-TD-011 test nhom2Diem=6 → 422 "nhom2Diem must not be greater than 5"
- **→ Conclusion:** Range backend enforce. Cần add ERR-TD spec text NGUYÊN VĂN tương ứng

---

**Tổng:** 6 SPEC-CLARIFY active + 2 resolved (TC source cập nhật được)
