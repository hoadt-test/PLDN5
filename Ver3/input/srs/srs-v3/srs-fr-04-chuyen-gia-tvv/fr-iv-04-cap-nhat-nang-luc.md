# FR-IV-04: Cập nhật năng lực (UC42)

**UC Reference:** UC 42
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03 (Tab Năng lực)

**Mô tả:** NHT hoặc CB NV cập nhật thông tin năng lực, bằng cấp, chứng chỉ của TVV.

**Tác nhân:** NHT (sở hữu hồ sơ) / CB NV

**Preconditions:** TVV tồn tại, NHT sở hữu hoặc CB NV có quyền.

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | kinh_nghiem | text (long) | N | Mô tả kinh nghiệm cập nhật | — | user input |
| 2 | chuyen_nganh | text | N | — | — | user input |
| 3 | chung_chi_moi | binary[] | N | PDF, max 10MB | — | user upload |
| 4 | linh_vuc_ids | identifier[] | N | Cập nhật lĩnh vực PL | — | user input |
| 5 | ghi_chu_cap_nhat | text | N | — | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền sở hữu hồ sơ hoặc quyền CB NV | BR-AUTH-01 |
| 2 | Xác nhận dữ liệu đầu vào | — |
| 3 | Cập nhật thông tin năng lực trong HO_SO_TVV | — |
| 4 | Nếu có file mới: tạo bản ghi FILE_DINH_KEM | — |
| 5 | Nếu thay đổi lĩnh vực: cập nhật TVV_LINH_VUC | — |
| 6 | Ghi nhật ký thao tác (giá trị cũ → mới) | BR-DATA-05 |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | success | boolean | — | — |
| 2 | updated_at | datetime | — | dd/mm/yyyy HH:mm |

**Postconditions:**
- Hồ sơ năng lực được cập nhật
- Nhật ký thao tác ghi nhận thay đổi

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Không phải chủ hồ sơ | ERR-NL-01 | "Bạn không có quyền cập nhật hồ sơ này" | ERROR |
| E2 | File vượt 10MB | ERR-NL-02 | "File tải lên tối đa 10MB" | ERROR |

**Acceptance Criteria:**
- **Given** NHT xem hồ sơ của mình **When** nhấn "Cập nhật năng lực" **Then** form inline edit
- **Given** NHT cập nhật thông tin/chứng chỉ + upload file **When** lưu **Then** validate và lưu thành công
- **Given** CB NV xem chi tiết TVV **When** cập nhật năng lực **Then** validate + lưu
