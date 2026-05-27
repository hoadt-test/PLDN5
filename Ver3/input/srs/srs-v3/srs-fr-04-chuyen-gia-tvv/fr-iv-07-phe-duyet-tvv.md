# FR-IV-07: Phê duyệt TVV (UC45)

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
