# FR-II-NEW-02: Quản lý mẫu câu hỏi/phản hồi (UC mới)

**UC Reference:** UC mới — CĐT feedback Q48
**Source:** Đề xuất
**Priority:** Conditional
**Stability:** Medium
**Màn hình:** ~~SCR-II-07~~ → Chuyển sang Quản trị hệ thống MH-10.7 (Cấu hình hệ thống > Tab "Mẫu phản hồi")

**Mô tả:** Quản lý kho mẫu phản hồi theo lĩnh vực. Khi soạn phản hồi (FR-II-07), CB NV chọn mẫu → nội dung chèn vào editor.

**Tác nhân:** Cán bộ Nghiệp vụ (TW/BN/ĐP)

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | ten_mau | text | Y | — | — | user input |
| 2 | linh_vuc_id | identifier | Y | Lĩnh vực áp dụng | — | user input |
| 3 | noi_dung_mau | text (long) | Y | — | — | user input |
| 4 | loai | text | Y | MAU_CAU_HOI / MAU_PHAN_HOI | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền + phạm vi phân quyền | BR-AUTH-01 |
| 2 | Kiểm tra dữ liệu: tên mẫu + nội dung không trống | — |
| 3 | Tạo bản ghi MAU_PHAN_HOI | BR-DATA-03 |
| 4 | Ghi nhật ký thao tác | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Tên mẫu trống | ERR-MPH-01 | "Tên mẫu là bắt buộc" | ERROR |
| E2 | Nội dung trống | ERR-MPH-02 | "Nội dung mẫu là bắt buộc" | ERROR |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | id | identifier | — | — |
| 2 | ten_mau | text | — | — |
| 3 | ten_linh_vuc | text | — | — |
| 4 | noi_dung_mau | text (long) | truncate | — |
| 5 | loai | text | — | MAU_CAU_HOI / MAU_PHAN_HOI |

**Postconditions:**
- Mẫu được lưu, khả dụng cho CB cùng đơn vị
- Khi soạn phản hồi (FR-II-07): hỗ trợ chèn mẫu vào form

**Acceptance Criteria:**
- **Given** CB NV truy cập "Mẫu phản hồi" **When** hiển thị **Then** danh sách mẫu theo lĩnh vực
- **Given** CB NV soạn phản hồi (UC16) **When** chọn "Chèn mẫu" **Then** nội dung mẫu được chèn vào form
- **Given** CB NV tạo mẫu mới **When** nhập nội dung + Lưu **Then** mẫu khả dụng cho CB cùng đơn vị
