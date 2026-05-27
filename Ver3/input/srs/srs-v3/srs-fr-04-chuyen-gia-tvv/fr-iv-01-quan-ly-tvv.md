# FR-IV-01: Quản lý TVV (UC39)

**UC Reference:** UC 39
**Source:** NĐ55/2019, NĐ77/2008
**Priority:** Essential
**Stability:** High
**Màn hình:** SCR-IV-01, SCR-IV-02

**Mô tả:** CRUD tư vấn viên / chuyên gia trong mạng lưới hỗ trợ pháp lý.

**Tác nhân:** Cán bộ Nghiệp vụ (TW/BN/ĐP)

**Preconditions (Điều kiện tiên quyết):**
- User đã đăng nhập, có quyền "Quản lý TVV"
- Phân quyền theo đơn vị áp dụng

**Inputs (Dữ liệu đầu vào):**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | ma_tvv | text | Y (auto) | TVV-{DON_VI_CODE}-{SEQ} | — | Hệ thống |
| 2 | anh_chan_dung | structured | N | Max 5MB, .jpg/.png | Ảnh hệ thống | Người dùng |
| 3 | ho_ten | text | Y | Max 200 ký | — | Người dùng |
| 4 | ngay_sinh | date | Y | ≤ ngày hiện tại | — | Người dùng |
| 5 | gioi_tinh | text | Y | NAM / NU | — | Người dùng |
| 6 | cmnd_cccd | text | Y | Max 12, unique toàn hệ thống | — | Người dùng |
| 7 | email | text | Y | RFC 5322 | — | Người dùng |
| 8 | so_dien_thoai | text | Y | 10-11 chữ số | — | Người dùng |
| 9 | dia_chi | text | Y | — | — | Người dùng |
| 10 | trinh_do | text | Y | Cử nhân/Thạc sĩ/Tiến sĩ/Khác | — | Người dùng |
| 11 | chung_chi | text | N | — | — | Người dùng |
| 12 | so_the | text | N | — | — | Người dùng |
| 13 | kinh_nghiem | text (long) | N | Max 5000 ký | — | Người dùng |
| 14 | to_chuc_chinh_id | identifier | Y | FK → TO_CHUC_TU_VAN | — | Người dùng |
| 15 | to_chuc_doi_tac_ids | identifier[] | N | FK → TO_CHUC_TU_VAN (N:N) | — | Người dùng |
| 16 | linh_vuc_ids | identifier[] | Y | FK → DANH_MUC, ≥ 1 | — | Người dùng |
| 17 | dia_ban_ids | identifier[] | Y | FK → DON_VI (tỉnh/TP) | — | Người dùng |
| 18 | file_bang_cap | structured | Cond | Max 10MB/file, PDF | — | Người dùng |
| 19 | ghi_chu | text (long) | N | Max 5000 ký | — | Người dùng |

**Processing (Xử lý):**

**Thêm mới:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền và phân quyền theo đơn vị | BR-AUTH-01, BR-AUTH-08 |
| 2 | Xác nhận dữ liệu đầu vào theo ràng buộc | — |
| 3 | Kiểm tra CMND/CCCD duy nhất toàn hệ thống | — |
| 4 | Kiểm tra tổ chức tư vấn chính tồn tại | — |
| 5 | Tạo bản ghi TU_VAN_VIEN + TVV_TO_CHUC + TVV_LINH_VUC | BR-DATA-03 |
| 6 | Đặt trạng thái = MOI_DANG_KY | SM-TVV |
| 7 | Ghi nhật ký thao tác | BR-DATA-05 |

**Xóa (xóa mềm):**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra TVV không có vụ việc đang xử lý | — |
| 2 | Đánh dấu xóa mềm | BR-DATA-01 |
| 3 | Ghi nhật ký thao tác | BR-DATA-05 |

**Outputs (Dữ liệu đầu ra):**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | id | identifier | Luôn có | — |
| 2 | ma_tvv | text | Luôn có | TVV-{CODE}-{SEQ} |
| 3 | ho_ten | text | Luôn có | — |
| 4 | linh_vuc | text | Luôn có | Tags |
| 5 | trang_thai | text | Luôn có | SM-TVV |
| 6 | diem_danh_gia_tb | number | Khi có đánh giá | 0-10 |

**Postconditions:** Bản ghi TVV được tạo/cập nhật/xóa mềm, nhật ký ghi nhận.

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Họ tên trống | ERR-TVV-01 | "Họ tên là bắt buộc" | ERROR |
| E2 | CMND/CCCD trùng | ERR-TVV-02 | "Số CMND/CCCD đã tồn tại" | ERROR |
| E3 | Email không hợp lệ | ERR-TVV-03 | "Email không hợp lệ" | ERROR |
| E4 | Tổ chức không tồn tại | ERR-TVV-04 | "Tổ chức tư vấn không tồn tại" | ERROR |
| E5 | Xóa TVV có VV đang xử lý | ERR-TVV-05 | "TVV đang có vụ việc chưa hoàn thành" | ERROR |

**Acceptance Criteria:**
- **Given** CB NV truy cập "Quản lý TVV" **When** hiển thị **Then** danh sách TVV thuộc đơn vị, 3 tab trạng thái
- **Given** CB NV thêm TVV **When** nhập đủ trường bắt buộc **Then** tạo TVV mới, trạng thái MOI_DANG_KY
- **Given** CB NV xóa TVV có VV đang xử lý **When** xác nhận **Then** từ chối + cảnh báo
