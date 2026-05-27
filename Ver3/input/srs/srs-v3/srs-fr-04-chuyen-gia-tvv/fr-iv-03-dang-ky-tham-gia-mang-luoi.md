# FR-IV-03: Đăng ký tham gia mạng lưới (UC41)

**UC Reference:** UC 41
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-02 (chuyên trang)

**Mô tả:** NHT đăng ký tham gia mạng lưới tư vấn viên hỗ trợ pháp lý qua chuyên trang.

**Tác nhân:** Người hỗ trợ (NHT)

**Preconditions:** NHT đã đăng nhập trên chuyên trang.

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | ho_ten | text | Y | Max 200 ký tự | — | user input |
| 2 | cmnd_cccd | text | Y | Max 12, unique | — | user input |
| 3 | email | text | Y | RFC 5322 | — | user input |
| 4 | so_dien_thoai | text | Y | 10-11 chữ số | — | user input |
| 5 | dia_chi | text | Y | — | — | user input |
| 6 | trinh_do | text | Y | — | — | user input |
| 7 | chuyen_nganh | text | Y | — | — | user input |
| 8 | kinh_nghiem | text (long) | Y | Mô tả kinh nghiệm | — | user input |
| 9 | linh_vuc_ids | identifier[] | Y | Lĩnh vực PL đăng ký | — | user input |
| 10 | to_chuc_id | identifier | N | Tổ chức hành nghề | — | user input |
| 11 | file_bang_cap | binary[] | Y | PDF, max 10MB/file | — | user upload |
| 12 | file_the_hanh_nghe | binary | N | PDF, max 10MB | — | user upload |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra NHT chưa có hồ sơ đang chờ xử lý | — |
| 2 | Xác nhận dữ liệu đầu vào | — |
| 3 | Kiểm tra CMND/CCCD duy nhất | — |
| 4 | Tạo bản ghi TU_VAN_VIEN, trạng thái = MOI_DANG_KY | SM-TVV |
| 5 | Gửi thông báo cho CB NV cùng đơn vị | — |
| 6 | Ghi nhật ký thao tác | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Đã có hồ sơ đang chờ | ERR-DK-01 | "Bạn đã có hồ sơ đang chờ xử lý" | ERROR |
| E2 | File vượt 10MB | ERR-DK-02 | "File tải lên tối đa 10MB" | ERROR |
| E3 | Thiếu file bằng cấp | ERR-DK-03 | "Bằng cấp/chứng chỉ là bắt buộc" | ERROR |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | ma_tvv | text | — | TVV-{CODE}-{SEQ} (auto-gen) |
| 2 | trang_thai | text | — | MOI_DANG_KY |
| 3 | ngay_dang_ky | datetime | — | dd/mm/yyyy HH:mm |
| 4 | thong_bao | text | — | "Đăng ký thành công, chờ thẩm định" |

**Postconditions:**
- Hồ sơ TVV được tạo với trạng thái MOI_DANG_KY
- CB NV đơn vị nhận thông báo hồ sơ mới
- NHT theo dõi được trạng thái

**Acceptance Criteria:**
- **Given** NHT truy cập chuyên trang **When** chọn "Đăng ký TVV" **Then** form đăng ký
- **Given** NHT nhập đủ + upload file **When** gửi **Then** tạo hồ sơ, trạng thái = MOI_DANG_KY, CB NV nhận thông báo
- **Given** NHT đã có hồ sơ chờ **When** đăng ký lại **Then** hệ thống từ chối
