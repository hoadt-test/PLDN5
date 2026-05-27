# FR-IV-11: NHT cập nhật hồ sơ (UC49)

**UC Reference:** UC 49
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-02 (chuyên trang)

**Mô tả:** NHT cập nhật thông tin hồ sơ cá nhân của mình.

**Tác nhân:** Người hỗ trợ (NHT)

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | dia_chi | text | N | — | — | user input |
| 2 | so_dien_thoai | text | N | 10-11 chữ số | — | user input |
| 3 | email | text | N | RFC 5322 | — | user input |
| 4 | linh_vuc_ids | identifier[] | N | Lĩnh vực chuyên môn | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra NHT sở hữu hồ sơ | BR-AUTH-01 |
| 2 | Xác nhận dữ liệu đầu vào (email format, SĐT format) | — |
| 3 | Cập nhật TU_VAN_VIEN | — |
| 4 | Nếu thay đổi lĩnh vực: cập nhật TVV_LINH_VUC | — |
| 5 | Ghi nhật ký thao tác (giá trị cũ → mới) | BR-DATA-05 |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | success | boolean | — | — |
| 2 | updated_at | datetime | — | dd/mm/yyyy HH:mm |

**Postconditions:**
- Thông tin TVV được cập nhật
- Nhật ký thao tác ghi nhận

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Email không hợp lệ | ERR-CN-01 | "Định dạng email không hợp lệ" | ERROR |
| E2 | Không sở hữu hồ sơ | ERR-CN-02 | "Bạn không có quyền cập nhật hồ sơ này" | ERROR |

**Acceptance Criteria:**
- **Given** NHT truy cập "Thông tin cá nhân" **When** chọn chỉnh sửa **Then** hiển thị form cập nhật
- **Given** NHT thay đổi thông tin **When** lưu **Then** validate + cập nhật thành công, ghi audit log
- **Given** NHT lưu thành công **When** hệ thống xử lý xong **Then** hiển thị thông tin đã cập nhật ở chế độ readonly để xác nhận
