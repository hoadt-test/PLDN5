# Test Case Execution Report — B7: Phân công + Xác nhận (UC59 + UC60)

> **TC file:** `07-TC-phan-cong-xac-nhan.md` (25 TC)
> **Ngày:** 2026-05-10 · **Tài khoản:** cb_nv_tw_01

## Tóm tắt

| Section | Total | PASS | FAIL | BLOCKED |
|---------|------:|----:|----:|-------:|
| A. UI | ~5 | 1 | 0 | 4 |
| B+C+D | ~20 | 0 | 0 | 20 |
| **Tổng** | **25** | **1** | **0** | **24** |

## Chi tiết

### A. UI Verification

**TC-VV-PC-UI-01 — Modal Phân công: PASS-PARTIAL**
- Click [Phân công] action trên VV state DANG_KIEM_TRA → modal "Phân công tư vấn viên" mở.
- ✅ **Field đúng spec**: 
  - Radio "Đối tượng xử lý": Cá nhân / Tổ chức tư vấn (UC59 vs UC60 split)
  - Combobox "Chọn người được phân công" với hint "Chọn từ danh sách gợi ý (NHT / TVV)"
  - Textarea "Ghi chú" (placeholder "Ghi chú (không bắt buộc)")
  - Action [Hủy] [Xác nhận]
- ⚠️ **Chưa verify** combobox suggestion list (NHT/TVV pool) do session reset lúc click select.

### B+C+D — DEFERRED

Cần stable session + bug fix trên W2.2 CG-TVV (4 bug Critical/High chưa close per memory `cgtvv_phase_b_session_2026-05-09.md`):
- BUG-CGTVV-022 Critical email dup non-enforce
- BUG-CGTVV-023 Critical modal Phê duyệt missing fields
- BUG-CGTVV-024 Critical XSS sanitize
- BUG-CGTVV-025 High NHT UI entry block

Nếu CG-TVV pool thêm bug (vd combobox dropdown không load) → block phân công hoàn toàn.

## Findings

✅ Modal phân công UI structure đúng spec UC59 (Cá nhân) + UC60 (Tổ chức) split qua radio "Đối tượng xử lý".

⚠️ Memory cgtvv 2026-05-09 ghi BUG về `tu-van-viens/export` 404 → có thể list TVV trong dropdown gặp same backend issue. Cần verify list_network_requests khi mở dropdown.
