# Test Case Execution Report — B5: Kiểm tra HS Vụ việc (UC56)

> **TC file:** `05-TC-kiem-tra-hs.md` (19 TC)
> **Ngày:** 2026-05-10 · **Tài khoản:** cb_nv_tw_01
> **VV test:** VV-BTP-TW-20260510-002 (state DA_TIEP_NHAN, "VV-RETEST-SLA-NOTIF-LICHSU 2026-05-10 0950")

## Tóm tắt

| Section | Total | PASS | FAIL | BLOCKED |
|---------|------:|----:|----:|-------:|
| A. UI verification | ~5 | 0 | 1 | 4 |
| B. Happy CRUD | ~5 | 1 | 0 | 4 |
| C. Negative + D. Edge | ~9 | 0 | 0 | 9 |
| **Tổng** | **19** | **1** | **1** | **17** |

**BUG VALID mới:** 1 Critical (BUG-VV-KT-001)

## Chi tiết TC

### A. UI Verification

| TC | Result | Note |
|----|--------|------|
| TC-VV-KT-UI-01 | **FAIL** | Modal "Kiểm tra hồ sơ" mở khi click action [Kiểm tra hồ sơ] với VV state DA_TIEP_NHAN. ❌ **6 hạng mục Mẫu 01 NĐ55** hiện dạng `<ul>` text TĨNH, KHÔNG có 2 radio (Đạt/Không đạt) + ô ghi_chu cho mỗi mục. ❌ **THIẾU dropdown ket_luan** (3 option DAT/KHONG_DAT/YEU_CAU_BO_SUNG). ❌ **THIẾU field ly_do** textarea. ❌ **THIẾU counter "Lần bổ sung: {n}/3"** (BR-EC-15). UI chỉ có 1 nút [Xác nhận] mặc định toàn bộ ĐẠT → BUG-VV-KT-001 Critical. |
| TC-VV-KT-UI-02 | **BLOCKED** | Counter highlight đỏ khi n≥2 — counter không tồn tại (BUG-001). |

### B. Happy CRUD

| TC | Result | Note |
|----|--------|------|
| TC-VV-KT-101 (kết luận DAT) | **PASS-PARTIAL** | Click [Xác nhận] modal → VV chuyển trạng thái DA_TIEP_NHAN → **DANG_KIEM_TRA**. Stepper update đúng. Action toolbar đổi từ [Kiểm tra hồ sơ] sang 3 nút state-aware: [Phân công] / [Yêu cầu bổ sung] / [Không đạt]. Workflow advance ✅. ⚠️ Side effects (LICH_SU_VU_VIEC entry, NOTIF) không verify được do session reset. |
| TC còn lại | **BLOCKED** | KHONG_DAT branch + YEU_CAU_BO_SUNG branch yêu cầu UI checklist với từng item Đạt/Không đạt — UI thiếu (BUG-001). |

### C+D. Negative + Edge — BLOCKED

Không thể test 3 ket_luan branches do UI chỉ implement 1 nhánh "ĐẠT all".

## Findings cross-cutting

✅ **State-aware action toolbar** hoạt động đúng SM-VUVIEC:
- DA_TIEP_NHAN → [Kiểm tra hồ sơ]
- DANG_KIEM_TRA → [Phân công] / [Yêu cầu bổ sung] / [Không đạt]
- DA_PHAN_CONG → [Phân công] (re-assign?)

✅ **Stepper full** hiển thị 10 state đúng SM (Mới tạo / Chờ tiếp nhận / Đã tiếp nhận / Đang kiểm tra / Đã phân công / Đang xử lý / Chờ phê duyệt / Đã duyệt / Hoàn thành / Đã đánh giá). Stepper hide 2 branch state YEU_CAU_BO_SUNG + TU_CHOI — acceptable.
