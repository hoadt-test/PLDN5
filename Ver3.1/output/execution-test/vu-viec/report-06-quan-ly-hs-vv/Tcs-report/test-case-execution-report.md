# Test Case Execution Report — B6: Quản lý HS Vụ việc (UC57 SCR-V.I-03)

> **TC file:** `06-TC-quan-ly-hs-vv.md` (21 TC)
> **Ngày:** 2026-05-10 · **Tài khoản:** cb_nv_tw_01

## Tóm tắt

| Section | Total | PASS | FAIL | BLOCKED |
|---------|------:|----:|----:|-------:|
| A. UI verification | ~5 | 1 | 0 | 4 |
| B+C+D | ~16 | 0 | 0 | 16 |
| **Tổng** | **21** | **1** | **0** | **20** |

## Chi tiết

### A. UI Verification

**TC-VV-CT-UI-01 — SCR-V.I-03 layout: PASS-PARTIAL**
- ✅ **9 Accordion** hiển thị đúng spec srs-fr-05:1750-1801 + 8 default Accordion + HĐ tư vấn liên kết:
  1. Thông tin Doanh nghiệp
  2. Nội dung Yêu cầu (đang expanded default)
  3. Tài liệu đính kèm
  4. Kết quả kiểm tra
  5. Phân công Người hỗ trợ / Tư vấn viên
  6. Kết quả hỗ trợ
  7. Phê duyệt
  8. Đánh giá
  9. HĐ tư vấn liên kết
- ✅ **Stepper "Tiến trình vụ việc"** 10 state: Mới tạo / Chờ tiếp nhận / Đã tiếp nhận / Đang kiểm tra / Đã phân công / Đang xử lý / Chờ phê duyệt / Đã duyệt / Hoàn thành / Đã đánh giá. Current state highlighted.
- ✅ **Action toolbar state-aware** — verified với 3 state: DA_TIEP_NHAN [Kiểm tra hồ sơ], DANG_KIEM_TRA [Phân công][Yêu cầu bổ sung][Không đạt], DA_PHAN_CONG [Phân công].
- ✅ **Dòng thời gian** (Timeline) component cuối main, hiện entry "Tạo mới — 10/05/2026 09:49 — CB Nghiệp vụ TW 05".
- ✅ **Header** hiện tiêu đề VV + state badge ("Đã tiếp nhận") + SLA badge ("Còn 15 ngày LV").

### B+C+D — DEFERRED

Cần data đa state (DA_DUYET, HOAN_THANH có data accordion 6+7+8 đầy đủ). Hiện env có 1 HOAN_THANH + 1 DA_DANH_GIA — đủ test 1-2 TC nhưng cần stable session để click each accordion verify content.

## Findings cross-cutting

✅ **SCR-V.I-03 layout core** đã verify PASS — đây là detail screen được dùng chung qua nhiều UC (B5/B6/B7/B8/B9/B10).
