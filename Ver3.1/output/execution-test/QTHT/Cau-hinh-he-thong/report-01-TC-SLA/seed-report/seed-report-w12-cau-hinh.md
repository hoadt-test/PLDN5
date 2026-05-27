# Seed Report — W1.2 QTHT Cấu hình HT (5 TC files consolidated)

> **Phase B Seed** · **Date:** 2026-05-07 · **App URL:** `/quan-tri/cau-hinh`

## App page structure

**3 tabs (KHÁC spec 4 tab):**
| App tab | Spec tab |
|---|---|
| Thời hạn xử lý (SLA) | ✅ SLA |
| Mẫu phản hồi | ✅ Mẫu phản hồi |
| **Quản lý ngày lễ** (v3.1 mới FR-VIII-29) | ➕ |
| ❌ (thiếu) | Phân công mặc định |
| ❌ (thiếu) | Quy trình hỗ trợ |

## Tab 1 — SLA (FR-VIII-10)

- 4 records: HOI_DAP (10 LV), HO_SO_HT (15), HO_SO_TT (10), VU_VIEC (10)
- 8 cột: Loại YC / Tên / Thời hạn / **Vùng cảnh báo** (slider 3 vùng) / Hệ số quá hạn / Email / Thông báo app / Thao tác
- Vùng: 0–50% Bình thường / 50–90% Sắp hết hạn / 90–100% Quá hạn (3 vùng)
- "Hệ số quá hạn" = 2 (multiplier để tính Quá hạn nghiêm trọng >2x)

> ⚠️ **v3.1 BR-SLA-02 NOT updated:** App vẫn dùng "Bình thường", spec yêu cầu "Trong hạn"

## Tab 2 — Mẫu phản hồi

- 3 records
- 9 cột: Tên mẫu / Lĩnh vực / Phạm vi / Tác giả / Nội dung / Số lần SD / Trạng thái / Ngày tạo / Hành động
- Toolbar: Tìm kiếm / Xóa bộ lọc / Làm mới — **THIẾU button [Thêm mới]**

> ⚠️ FR-II-NEW-02 spec yêu cầu CRUD đầy đủ — app chỉ có Read/Search

## Tab 3 — Quản lý ngày lễ (FR-VIII-29 v3.1 NEW)

- 4 records
- 6 cột: STT / Ngày / Tên ngày lễ / Loại / Ghi chú / Thao tác
- 4 buttons: **Lịch** (calendar view ✅) / **Nhập từ Excel** ✅ / Sao chép từ năm trước (bonus) / **Thêm mới** ✅

> ✅ FR-VIII-29 v3.1 IMPLEMENTED ĐẦY ĐỦ (CRUD + import Excel + calendar view + bonus copy-from-prev-year)
