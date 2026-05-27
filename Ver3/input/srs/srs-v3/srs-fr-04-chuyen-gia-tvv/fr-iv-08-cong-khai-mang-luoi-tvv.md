# FR-IV-08: Công khai mạng lưới TVV (UC46)

**UC Reference:** UC 46
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-01 (batch action "Cong khai") + SCR-IV-03 (action button "Cong khai len Cong PLQG") — gop MH-04.8

**Mô tả:** Đẩy/gỡ TVV đã duyệt lên Cổng PLQG qua API outbound trực tiếp.

**Tác nhân:** CB NV (có quyền "Công khai MLTV")

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | tvv_id | identifier | Y | — | — | system |
| 2 | hanh_dong | text | Y | CONG_KHAI / HUY_CONG_KHAI | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra TVV ở trạng thái DANG_HOAT_DONG | SM-TVV |
| 2 | Công khai: đặt da_cong_khai = 1, gọi API Cổng PLQG | — |
| 3 | Hủy công khai: đặt da_cong_khai = 0, gọi API gỡ khỏi Cổng | — |
| 4 | Hỗ trợ thao tác hàng loạt | — |
| 5 | Ghi nhật ký thao tác | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | TVV không DANG_HOAT_DONG | ERR-CK-01 | "Chỉ TVV đang hoạt động mới được công khai" | ERROR |
| E2 | API Cổng PLQG lỗi | WRN-CK-01 | "Cập nhật Cổng thất bại, sẽ thử lại" | WARNING |

**Postconditions:**
- TVV hiển thị/ẩn trên Cổng PLQG
- API outbound gửi trạng thái

**Acceptance Criteria:**
- **Given** CB NV chọn TVV đang hoạt động **When** nhấn "Công khai" **Then** đẩy lên Cổng PLQG
- **Given** CB NV hủy công khai **When** xác nhận **Then** TVV bị gỡ khỏi Cổng
- **Given** API lỗi **When** gọi API **Then** retry 3 lần, ghi log, cảnh báo
