# FR-IV-12: Cập nhật trạng thái TVV (UC50)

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
