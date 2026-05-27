# 2. Yêu cầu chức năng chi tiết

---

## FR-IV-01: Quản lý TVV (UC39)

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

---

## FR-IV-02: Tìm kiếm TVV (UC40)

**UC Reference:** UC 40
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-01

**Mô tả:** Tìm kiếm TVV theo nhiều tiêu chí: từ khóa, lĩnh vực, địa bàn, tổ chức, trạng thái, ngày công nhận.

**Tác nhân:** CB NV / CB PD

**Preconditions:** User đã đăng nhập.

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc |
|---|----------|-----------|----------|-----------|
| 1 | tu_khoa | text | N | Tên, mã TVV, CMND/CCCD |
| 2 | linh_vuc_ids | identifier[] | N | Chọn nhiều lĩnh vực |
| 3 | dia_ban_id | identifier | N | Tỉnh/TP |
| 4 | to_chuc_id | identifier | N | Tổ chức tư vấn |
| 5 | trang_thai | text | N | SM-TVV |
| 6 | tu_ngay / den_ngay | date | N | Ngày công nhận |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền và phân quyền theo đơn vị | BR-AUTH-01, BR-AUTH-08 |
| 2 | Kết hợp tất cả điều kiện lọc có giá trị (AND) | — |
| 3 | Phân trang (mặc định 20/trang) | BR-DATA-07 |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | id | identifier | — | — |
| 2 | ma_tvv | text | — | TVV-{CODE}-{SEQ} |
| 3 | ho_ten | text | — | — |
| 4 | loai | text | — | TVV / CG / NHT |
| 5 | ten_to_chuc | text | — | — |
| 6 | linh_vuc_text | text | — | Danh sách lĩnh vực (join) |
| 7 | trang_thai | text | — | SM-TVV |
| 8 | ngay_cong_nhan | date | Khi có | dd/mm/yyyy |
| 9 | diem_danh_gia_tb | number | Khi có đánh giá | 0-10 |
| 10 | total_count | number | — | — |

**Postconditions:** Read-only, không thay đổi dữ liệu.

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Không có kết quả | INF-TVV-01 | "Không tìm thấy TVV phù hợp" | INFO |

**Acceptance Criteria:**
- **Given** user nhập từ khóa **When** tìm kiếm **Then** hiển thị TVV phù hợp, phân trang
- **Given** user lọc theo lĩnh vực + địa bàn **When** tìm **Then** kết quả AND
- **Given** user lọc theo nhiều điều kiện **When** tìm kiếm **Then** áp dụng AND tất cả

---

## FR-IV-03: Đăng ký tham gia mạng lưới (UC41)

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

---

## FR-IV-04: Cập nhật năng lực (UC42)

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

---

## FR-IV-05: Xem chi tiết TVV (UC43)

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

---

## FR-IV-06: Thẩm định hồ sơ TVV (UC44)

**UC Reference:** UC 44
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03 (tab "Tham dinh" — gop MH-04.4)

**Mô tả:** CB NV thẩm định hồ sơ TVV theo 4 nhóm tiêu chí. Kết luận: ĐẠT / KHÔNG ĐẠT / YÊU CẦU BỔ SUNG.

**Tác nhân:** Cán bộ Nghiệp vụ

**Preconditions:** TVV ở trạng thái MOI_DANG_KY hoặc DANG_THAM_DINH.

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc |
|---|----------|-----------|----------|-----------|
| 1 | nhom1_ket_qua | boolean | Y | Đạt/Không đạt (Pháp lý) |
| 2 | nhom2_diem | number | Y | 0-100 (Năng lực) |
| 3 | nhom3_diem | number | N | 0-100 hoặc N/A (Hiệu quả) |
| 4 | nhom4_tham_gia | boolean | Y | Có/Không (Mạng lưới) |
| 5 | ket_luan | text | Y | DAT / KHONG_DAT / YEU_CAU_BO_SUNG |
| 6 | ly_do | text | Cond | Bắt buộc nếu YEU_CAU_BO_SUNG |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Chuyển trạng thái TVV sang DANG_THAM_DINH (nếu chưa) | SM-TVV |
| 2 | Xác nhận dữ liệu 4 nhóm tiêu chí | — |
| 3 | Kiểm tra: DAT chỉ khi nhóm Pháp lý = Đạt | — |
| 4 | Nếu DAT + Trình duyệt: chuyển trạng thái CHO_PHE_DUYET, gửi thông báo CB PD | SM-TVV, BR-FLOW-03 |
| 5 | Nếu YEU_CAU_BO_SUNG: chuyển trạng thái, gửi thông báo NHT | SM-TVV |
| 6 | Nếu KHONG_DAT: chuyển trạng thái TU_CHOI, gửi thông báo NHT | SM-TVV |
| 7 | Tạo bản ghi THAM_DINH_TVV | — |
| 8 | Ghi nhật ký thao tác | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Kết luận ĐẠT nhưng nhóm Pháp lý không đạt | ERR-TD-02 | "Không thể kết luận ĐẠT khi nhóm Pháp lý chưa đạt" | ERROR |
| E2 | Thiếu lý do bổ sung | ERR-TD-03 | "Lý do yêu cầu bổ sung là bắt buộc" | ERROR |
| E3 | Trình duyệt khi kết luận khác DAT | ERR-TD-04 | "Chỉ trình duyệt khi kết luận ĐẠT" | ERROR |

**Postconditions:**
- Kết quả thẩm định được ghi nhận
- Trạng thái TVV chuyển theo SM-TVV
- NHT nhận thông báo (nếu cần bổ sung hoặc từ chối)

**Acceptance Criteria:**
- **Given** CB NV chọn TVV chờ thẩm định **When** đánh giá 4 nhóm **Then** form thẩm định đầy đủ
- **Given** Nhóm Pháp lý không đạt **When** kết luận ĐẠT **Then** hệ thống từ chối
- **Given** CB NV kết luận ĐẠT **When** nhấn "Trình duyệt" **Then** TVV → CHO_PHE_DUYET, CB PD nhận thông báo
- **Given** hồ sơ chưa đủ **When** CB NV gửi yêu cầu bổ sung **Then** cập nhật trạng thái + thông báo NHT

---

## FR-IV-07: Phê duyệt TVV (UC45)

**UC Reference:** UC 45
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03 (action buttons Phe duyet/Tu choi — gop MH-04.5)

**Mô tả:** CB PD phê duyệt hồ sơ TVV đã qua thẩm định.

**Tác nhân:** Cán bộ Phê duyệt (cùng cấp, BR-FLOW-03)

**Preconditions:** TVV ở CHO_PHE_DUYET, CB PD cùng cấp.

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | tvv_id | identifier | Y | — | — | system |
| 2 | quyet_dinh | text | Y | PHE_DUYET / TU_CHOI | — | user input |
| 3 | ly_do_tu_choi | text | Cond | Bắt buộc nếu TU_CHOI | — | user input |
| 4 | so_quyet_dinh | text | N | Số QĐ công nhận | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền + cùng cấp | BR-AUTH-01, BR-FLOW-03 |
| 2 | Nếu PHE_DUYET: chuyển trạng thái DANG_HOAT_DONG, ghi ngày công nhận | SM-TVV |
| 3 | Nếu TU_CHOI: chuyển trạng thái TU_CHOI | SM-TVV |
| 4 | Gửi thông báo NHT | — |
| 5 | Ghi nhật ký thao tác | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | CB PD khác cấp | ERR-PD-02 | "Chỉ phê duyệt hồ sơ cùng cấp" | ERROR |
| E2 | Từ chối không có lý do | ERR-PD-03 | "Lý do từ chối là bắt buộc (≥10 ký tự)" | ERROR |

**Postconditions:**
- TVV được công nhận hoặc từ chối
- NHT nhận thông báo kết quả
- Nếu công nhận: TVV được phép tham gia hỗ trợ vụ việc

**Acceptance Criteria:**
- **Given** CB PD xem hồ sơ chờ duyệt **When** xem chi tiết **Then** hiển thị kết quả thẩm định 4 nhóm tiêu chí
- **Given** CB PD phê duyệt **When** xác nhận **Then** TVV → DANG_HOAT_DONG, ghi audit log, NHT nhận thông báo
- **Given** CB PD từ chối **When** nhập lý do **Then** TVV → TU_CHOI, gửi thông báo NHT

---

## FR-IV-08: Công khai mạng lưới TVV (UC46)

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

---

## FR-IV-09: Đánh giá TVV (UC47)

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

---

## FR-IV-10: Xem lịch sử hỗ trợ (UC48)

**UC Reference:** UC 48
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03 (Tab Lịch sử)

**Mô tả:** Xem danh sách vụ việc TVV đã tham gia hỗ trợ, kèm thống kê và timeline.

**Tác nhân:** CB NV, CB PD, NHT (xem của mình)

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | tvv_id | identifier | Y | — | — | system |
| 2 | tu_ngay | date | N | Lọc từ ngày | — | user input |
| 3 | den_ngay | date | N | Lọc đến ngày | — | user input |
| 4 | trang_thai_vv | text | N | Lọc trạng thái vụ việc | — | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Lấy danh sách VU_VIEC liên kết qua PHAN_CONG_VU_VIEC | — |
| 2 | Tính thống kê: tổng VV, hoàn thành, điểm TB | — |
| 3 | Hiển thị timeline tổng hợp | — |
| 4 | Phân trang 20/trang | BR-DATA-07 |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | vu_viec_id | identifier | — | — |
| 2 | ma_vu_viec | text | — | — |
| 3 | ten_doanh_nghiep | text | — | — |
| 4 | linh_vuc | text | — | — |
| 5 | trang_thai | text | — | Trạng thái vụ việc |
| 6 | ngay_phan_cong | date | — | dd/mm/yyyy |
| 7 | ngay_hoan_thanh | date | Khi có | dd/mm/yyyy |
| 8 | diem_danh_gia | number | Khi có | 0-10 |
| 9 | tong_vu_viec | number | — | Thống kê tổng |
| 10 | tong_hoan_thanh | number | — | Thống kê hoàn thành |

**Postconditions:** Read-only, không thay đổi dữ liệu.

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | TVV không tồn tại | ERR-LS-01 | "TVV không tồn tại" | ERROR |

**Acceptance Criteria:**
- **Given** user xem chi tiết TVV **When** chọn tab "Lịch sử" **Then** danh sách VV + thống kê + timeline
- **Given** CB NV xem chi tiết vụ việc **When** chọn vụ việc **Then** hiển thị thông tin + kết quả + đánh giá
- **Given** CB NV tìm kiếm lịch sử **When** lọc thời gian **Then** hiển thị kết quả phù hợp

---

## FR-IV-11: NHT cập nhật hồ sơ (UC49)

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

---

## FR-IV-12: Cập nhật trạng thái TVV (UC50)

**UC Reference:** UC 50
**Priority:** Essential | **Stability:** High
**Màn hình:** SCR-IV-03 (action button "Cap nhat trang thai" — modal, gop MH-04.7)

**Mô tả:** CB NV chuyển trạng thái hoạt động TVV: DANG_HOAT_DONG ⟷ TAM_DUNG, DANG_HOAT_DONG → VO_HIEU_HOA, VO_HIEU_HOA → DANG_HOAT_DONG.

**Tác nhân:** CB NV

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc |
|---|----------|-----------|----------|-----------|
| 1 | trang_thai_moi | text | Y | Chỉ transition hợp lệ SM-TVV |
| 2 | ly_do | text (long) | Y | Min 10 ký tự |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra transition hợp lệ theo SM-TVV | SM-TVV |
| 2 | Nếu VO_HIEU_HOA: kiểm tra không có VV đang xử lý | — |
| 3 | Cập nhật trạng thái TVV | — |
| 4 | Nếu VO_HIEU_HOA và đã công khai: tự động gỡ khỏi Cổng PLQG | — |
| 5 | Gửi thông báo NHT | — |
| 6 | Ghi nhật ký thao tác | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | Transition không hợp lệ | ERR-TT-01 | "Không thể chuyển từ {old} sang {new}" | ERROR |
| E2 | Vô hiệu hóa có VV đang xử lý | ERR-TT-02 | "TVV đang có {N} VV chưa hoàn thành" | ERROR |
| E3 | Thiếu lý do | ERR-TT-03 | "Lý do thay đổi là bắt buộc" | ERROR |

**Postconditions:**
- Trạng thái TVV được cập nhật theo SM-TVV
- TVV bị vô hiệu hóa không thể được phân công vụ việc mới
- Tự động gỡ Cổng PLQG nếu vô hiệu hóa

**Acceptance Criteria:**
- **Given** CB NV chọn cập nhật trạng thái **When** chọn TAM_DUNG + lý do **Then** TVV → TAM_DUNG
- **Given** CB NV chọn VO_HIEU_HOA **When** TVV có VV đang xử lý **Then** từ chối + cảnh báo
- **Given** TVV đã công khai bị vô hiệu hóa **When** xác nhận **Then** tự động gỡ Cổng PLQG
- **Given** CB NV cập nhật thành công **When** hệ thống xử lý xong **Then** hiển thị trạng thái mới (badge + timestamp)

---

## FR-IV-CROSS-01: Tổng hợp điểm đánh giá TVV

**Priority:** Essential | **Stability:** High

**Mô tả:** Cross-cutting — Tự động cập nhật điểm đánh giá trung bình của TVV sau mỗi lần đánh giá mới.

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Trigger sau khi tạo DANH_GIA_TVV mới | — |
| 2 | Tính trung bình tất cả điểm tổng của TVV | — |
| 3 | Cập nhật diem_danh_gia_tb trong TU_VAN_VIEN | — |

**Acceptance Criteria:**
- **Given** đánh giá mới được ghi nhận **When** xử lý **Then** điểm TB TVV được cập nhật tự động

---

**— Hết file FR Group: Quản lý Chuyên gia, Tư vấn viên —**
