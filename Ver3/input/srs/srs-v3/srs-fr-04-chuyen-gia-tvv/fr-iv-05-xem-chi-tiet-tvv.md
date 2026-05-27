# FR-IV-05: Xem chi tiết TVV (UC43)

**UC Reference:** UC 43
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03

**Mô tả:** Xem chi tiết hồ sơ TVV gồm 4 tab: Hồ sơ, Năng lực, Lịch sử hỗ trợ, Đánh giá.

**Tác nhân:** CB NV, CB PD, NHT (xem hồ sơ của mình)

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền | BR-AUTH-01 |
| 2 | Lấy thông tin TVV đầy đủ | — |
| 3 | Tab Lịch sử: lấy danh sách VU_VIEC liên kết + thống kê | — |
| 4 | Tab Đánh giá: lấy danh sách DANH_GIA_TVV + tính điểm TB | — |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | ho_ten | text | Tab Hồ sơ | — |
| 2 | ngay_sinh | date | Tab Hồ sơ | dd/mm/yyyy |
| 3 | cmnd_cccd | text | Tab Hồ sơ | — |
| 4 | trinh_do | text | Tab Hồ sơ | — |
| 5 | chung_chi | text | Tab Hồ sơ | — |
| 6 | so_the_hanh_nghe | text | Tab Hồ sơ | — |
| 7 | files | binary[] | Tab Hồ sơ | Danh sách file đính kèm |

**Postconditions:** Read-only, không thay đổi dữ liệu.

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | TVV không tồn tại | ERR-HS-01 | "Hồ sơ TVV không tồn tại" | ERROR |

**Acceptance Criteria:**
- **Given** user chọn TVV **When** xem chi tiết **Then** hiển thị 4 tab đầy đủ
- **Given** user xem tab Lịch sử **When** có VV **Then** hiển thị danh sách + timeline + thống kê
- **Given** CB NV tìm kiếm **When** nhập từ khóa **Then** hiển thị kết quả phù hợp
