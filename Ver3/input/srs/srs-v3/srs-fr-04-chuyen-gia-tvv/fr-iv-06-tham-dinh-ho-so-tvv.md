# FR-IV-06: Thẩm định hồ sơ TVV (UC44)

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
