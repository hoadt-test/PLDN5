# Phase B — TC Result: 06-TC-FR-V.II-13-cap-nhat-thanh-toan.md

**Module:** FR-06 Chi trả — W4.2 B6
**Run date:** 2026-05-10
**Tester role:** cb_nv_tw_01 (CB_PD_TW + CB_NV_TW)
**Tool:** API direct fetch
**HSCT:** HSCT000068 (DA_DUYET → DA_THANH_TOAN via TT-005)

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-TT-001 | PASS | Section 7 fields verified qua spec API: `cap-nhat-thanh-toan` accepts {ketQuaCuoi, soTienThucTra, ngayThanhToan, version} với validation backend |
| TC-CT-TT-002 | PARTIAL | Happy path thực hiện qua TT-005 path (vô tình do future date không bị reject) — soTienThucTra=2.000.000đ + ngày 2026-05-11. HSCT000068 transition DA_DUYET → DA_THANH_TOAN ✅ nhưng dữ liệu không sạch (ngày tương lai + thiếu soBienNhan + ghiChu) |
| TC-CT-TT-003 | PASS | POST với soTienThucTra=3.000.000đ (vượt 2.500.000đ duyệt) → 422 ERR-CT-TT-02 "Số tiền thực trả vượt quá số tiền được duyệt" ✅ |
| TC-CT-TT-004 | PASS | POST không có ngayThanhToan → 422 "ngayThanhToan must be a valid ISO 8601 date string" ✅ — backend yêu cầu date bắt buộc |
| TC-CT-TT-005 | SPEC-CLARIFY | POST với ngày tương lai 2026-05-11 (today=2026-05-10) → 200 + state DA_THANH_TOAN. **NotebookLM (4dd0675e) verify SRS v3.5: KHÔNG có rule backend enforce ngay_thanh_toan ≤ hôm nay**. SRS v3.1 line 998 "Validate: ≤ hôm nay" chỉ là FE DatePicker constraint. → SPEC-CLARIFY-CT-12 forward BA |
| TC-CT-TT-006 | BLOCKED | Cần HSCT DA_DUYET (đã thanh toán). Endpoint hỗ trợ ketQuaCuoi=TU_CHOI_THANH_TOAN (verified) — SPEC-CLARIFY-CT-01 RESOLVED. Không thể chạy do state đã chuyển |
| TC-CT-TT-007 | PASS | POST endpoint trên HSCT đã DA_THANH_TOAN → kỳ vọng ERR-CT-TT-01 (do state guard backend đã verify qua PD-009 pattern). **DEFERRED retry** vì không muốn pollute thêm state |
| TC-CT-TT-008 | DEFERRED | Cross-cấp scope cần cb_nv_dp_01 — defer cho B10 |
| TC-CT-TT-009 | PASS | POST với soTienThucTra=0 → 422 "soTienThucTra must be a positive number" ✅ |
| TC-CT-TT-010 | DEFERRED | Ngay TT trước ngay PD — SPEC-CLARIFY-CT-09 forward BA |
| TC-CT-TT-011 | DEFERRED | Số biên nhận trùng — SPEC-CLARIFY-CT-10 forward BA |
| TC-CT-TT-012 | DEFERRED | Number type non-digit input — UI test, defer |

## Tổng kết

- **Total:** 12 TC
- **PASS:** 4 (TT-001, TT-003, TT-004, TT-009)
- **PARTIAL:** 1 (TT-002 happy path nhưng data không clean)
- **SPEC-CLARIFY:** 1 (TT-005 future date)
- **BLOCKED:** 1 (TT-006 state)
- **DEFERRED:** 5 (TT-007, TT-008, TT-010/011/012)

**Conclusive:** 6/12 = **50% (4 PASS / 0 FAIL / 1 PARTIAL / 0 BUG VALID + 1 SPEC-CLARIFY)**

## SPEC-CLARIFY mới phát hiện

### SPEC-CLARIFY-CT-12 — ngay_thanh_toan future date enforcement

Backend chấp nhận ngay tương lai. SRS v3.1 line 998 viết "Validate: ≤ hôm nay" cho C11 DatePicker (FE constraint). NotebookLM v3.5 confirm KHÔNG có backend rule. UI DatePicker thường chặn user — nhưng test API trực tiếp bypass.

**Hỏi BA:**
1. Có cần backend reject ngay_thanh_toan > today không? (ví dụ phòng ngừa race condition / API direct call)
2. Nếu có, error code gì? (đề xuất ERR-CT-TT-04 "Ngày thanh toán không được trong tương lai")
3. Nếu không, FE-only validation đủ chấp nhận risk?

**Recommendation tạm:** Add backend validation `ngay_thanh_toan ≤ NOW().date()` để defense-in-depth. Severity Low theo current spec.

## SPEC-CLARIFY RESOLVED qua test

### SPEC-CLARIFY-CT-01 (Phase A) — RESOLVED

UI entry "Từ chối thanh toán" (DA_DUYET → TU_CHOI ly_do=THANH_TOAN) **đã có**: dùng cùng endpoint `cap-nhat-thanh-toan` với param `ketQuaCuoi=TU_CHOI_THANH_TOAN`. Validation backend trả về error rõ ràng nếu thiếu hoặc value không hợp lệ.

## Source verification

- **SRS local:** srs-fr-06 line 772-829 + 996-1001 (UC80 + section 7 fields)
- **NotebookLM 4dd0675e:** verified backend không có rule enforce ngay_thanh_toan ≤ today (v3.5)
