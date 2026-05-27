# FR-II-06: Phân công xử lý câu hỏi (UC15)

**UC Reference:** UC 15
**Source:** CĐT xác nhận
**Priority:** Essential
**Stability:** High
**Màn hình:** SCR-II-03 — [Phân công xử lý](#scr-ii-03-phân-công-xử-lý)

**Mô tả:** Phân công câu hỏi cho NHT/TVV/CB. Gợi ý tự động theo cấu hình lĩnh vực ↔ CB, hiển thị workload hiện tại.

**Tác nhân:** Cán bộ Nghiệp vụ (TW/BN/ĐP)

**Preconditions:**
- User đã đăng nhập, có quyền "Phân công"
- HOI_DAP.trang_thai IN (TIEP_NHAN, DA_PHAN_CONG)
- Cấu hình lĩnh vực ↔ CB đã thiết lập (FR-II-NEW-01)

**Inputs:**

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc | Mặc định | Nguồn |
|---|----------|-----------|----------|-----------|----------|-------|
| 1 | hoi_dap_id | identifier | Y | — | — | system |
| 2 | nguoi_xu_ly_id | identifier | Y | CB/TVV/NHT được phân công | — | user input |
| 3 | ghi_chu | text | N | — | — | user input |
| 4 | thoi_han | date | N | Nếu khác SLA mặc định | deadline SLA | user input |

**Processing:**

| Bước | Mô tả xử lý | BR áp dụng |
|------|-------------|-----------|
| 1 | Kiểm tra quyền + phạm vi phân quyền | BR-AUTH-01 |
| 2 | Kiểm tra trạng thái hợp lệ | SM-HOIDAP |
| 3 | Tải danh sách gợi ý phân công: lấy CB/TVV đã cấu hình khớp lĩnh vực câu hỏi | — |
| 4 | Kiểm tra người được chọn có trạng thái hoạt động (không cho chọn TK đã khóa) | — |
| 5 | Tính workload hiện tại: đếm số hỏi đáp đang xử lý của người được chọn | — |
| 6 | Nếu workload vượt ngưỡng → hiển thị cảnh báo (không block) | — |
| 7 | Cập nhật HOI_DAP: người xử lý, trạng thái = DA_PHAN_CONG | SM-HOIDAP |
| 8 | Gửi thông báo (in-app + email) cho người được phân công | — |
| 9 | Ghi nhật ký thao tác (hành động = 'PHAN_CONG') | BR-DATA-05 |

**Error Handling:**

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E1 | NHT/TVV không còn hoạt động | ERR-PC-01 | "Người được chọn đã bị vô hiệu hóa" | ERROR |
| E2 | Workload vượt ngưỡng | WRN-PC-01 | "CB {tên} đang xử lý {N} yêu cầu. Xác nhận phân công?" | WARNING |
| E3 | Trạng thái không hợp lệ | ERR-PC-02 | "Hỏi đáp ở trạng thái '{tt}' không thể phân công" | ERROR |

**Outputs:**

| # | Tên | Kiểu logic | Điều kiện | Format |
|---|-----|-----------|-----------|--------|
| 1 | hoi_dap_id | identifier | — | — |
| 2 | nguoi_xu_ly | text | — | Tên người được phân công |
| 3 | trang_thai | text | — | 'DA_PHAN_CONG' |
| 4 | goi_y_list | structured | — | [{id, ho_ten, linh_vuc, workload}] |

**Postconditions:**
- HOI_DAP.trang_thai = 'DA_PHAN_CONG'
- HOI_DAP.nguoi_xu_ly_id được cập nhật
- Thông báo gửi đến người được phân công (in-app + email)

**Acceptance Criteria:**
- **Given** CB NV chọn phân công **When** hiển thị **Then** danh sách gợi ý theo lĩnh vực PL (gợi ý từ cấu hình mapping)
- **Given** CB NV chọn NHT/TVV **When** xác nhận **Then** chuyển trạng thái, gửi thông báo
- NHT/TVV không còn hoạt động → hệ thống cảnh báo, không cho phép chọn
- Vượt workload → gợi ý cảnh báo (không block)
