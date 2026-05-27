# Seed Report — 02-TC-FR-VI-02-thiet-lap-tieu-chi

**Date:** 2026-05-11
**Tester:** cb_nv_tw_02
**Module:** FR-08 Đánh giá HQ Tab 1 Tiêu chí UC84

## Data đã có sẵn

**Đợt mở chi tiết:** DG-20260510-0001 (state LAP_KE_HOACH — có thể sửa Tab Tiêu chí)

**Tiêu chí đã có trong đợt:**

| STT | Tên tiêu chí | Nhóm | Trọng số | Điểm tối đa | Trạng thái |
|---|---|---|---|---|---|
| 1 | QA TC07 Tiêu chí 1 - Chất lượng | Hiệu quả HTPL | 60% | 10 | Hoạt động |

**Tổng trọng số hiện tại:** 60% (cảnh báo "Tổng trọng số phải bằng 100%")

## Đủ data cho

- TC-DG-TC-001 (Tab structure)
- TC-DG-TC-004 (Cảnh báo SUM != 100%) — tổng 60% sẵn cảnh báo
- TC-DG-TC-017 (Form trống ERR-DG-TC-02) — modal Thêm tiêu chí

## Skip do env constraint / time

- TC-DG-TC-002/003 (Tạo đủ 4 tiêu chí 100%) — cần seed 3 thêm
- TC-DG-TC-005 (Trình duyệt PC block ERR-DG-TC-01) — cần đợt Tab Phân công ready
- TC-DG-TC-008 (Drag&drop reorder) — UI chưa verify có drag handle
- TC-DG-TC-010 (Popup DM UC109) — cần verify [Nhập từ danh mục] popup
- TC-DG-TC-013 (Tolerance ±0.01%) — cần decimal trọng số
- TC-DG-TC-016 (Decimal 33.33+33.33+33.34) — cần multi-row decimal

## Account

`cb_nv_tw_02` / Secret@123 / OTP 666666 (per CLAUDE.md Rule 7 fallback do cb_nv_tw_01 rate-limited).
