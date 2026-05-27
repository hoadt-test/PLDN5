# FR-IV-09: Đánh giá TVV (UC47)

**UC Reference:** UC 47
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03 (tab "Danh gia" — gop MH-04.6)

**Mô tả:** Đánh giá TVV theo 3 tiêu chí: Chuyên môn, Thái độ, Đúng hạn (thang 0-10).

**Tác nhân:** CB NV, CB PD, DN

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | tvv_id | identifier | Y | — | — | system |
| 2 | vu_viec_id | identifier | N | Vụ việc liên kết | — | user input |
| 3 | diem_chuyen_mon | number | Y | 0-10 | — | user input |
| 4 | diem_thai_do | number | Y | 0-10 | — | user input |
| 5 | diem_thoi_gian | number | Y | 0-10 | — | user input |
| 6 | diem_tong | number | Y (auto) | Trung bình 3 điểm | — | system |
| 7 | nhan_xet | text (long) | N | — | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền | BR-AUTH-01 |
| 2 | Xác nhận điểm 0-10 cho 3 tiêu chí | — |
| 3 | Tính điểm tổng = trung bình 3 điểm | — |
| 4 | Tạo bản ghi DANH_GIA_TVV | — |
| 5 | Cập nhật điểm đánh giá trung bình của TVV | — |
| 6 | Ghi nhật ký thao tác | BR-DATA-05 |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | id | identifier | — | — |
| 2 | diem_tong | number | — | 0-10 |
| 3 | diem_danh_gia_tb | number | — | Điểm TB mới của TVV |
| 4 | so_luong_danh_gia | number | — | Tổng số đánh giá |

**Postconditions:**
- Đánh giá được ghi nhận
- Điểm trung bình TVV được cập nhật tự động

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Điểm ngoài khoảng 0-10 | ERR-DG-01 | "Điểm đánh giá phải từ 0 đến 10" | ERROR |
| E2 | TVV không tồn tại | ERR-DG-02 | "TVV không tồn tại" | ERROR |

**Acceptance Criteria:**
- **Given** CB/DN chọn đánh giá TVV **When** nhập 3 điểm + nhận xét **Then** lưu, cập nhật điểm TB TVV
- **Given** điểm ngoài khoảng 0-10 **When** lưu **Then** báo lỗi
- **Given** nhiều người đánh giá **When** xem tổng hợp **Then** hiển thị điểm trung bình + danh sách đánh giá
