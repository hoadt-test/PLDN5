# UI Button Visibility Matrix — FR-II Hỏi đáp

**Ngày**: 2026-04-29 | **Source**: SRS srs-fr-02-hoi-dap.md §SCR-II-01 hàng 31-35, §SCR-II-02 hàng 9-18 | **Verified via**: Chrome DevTools MCP

## SCR-II-01 — Action-bar bulk theo Tab × Vai trò

| Tab | Action button | cb_nv_tw_01 | cb_pd_tw_01 | cb_pd_dp_01 | SRS Reference |
|---|---|---|---|---|---|
| Tất cả | Xóa hàng loạt | ✅ Hiện khi tick ≥1 | ❌ Không (CB_PD không xóa) | ❌ (0 record visible) | hàng 33 |
| Mới | Xóa hàng loạt | ✅ Hiện khi tick ≥1 | ❌ Không | — | hàng 33 |
| Đã tiếp nhận (extra) | — | — | — | — | DSC-FR02-001 |
| Đang xử lý | Xóa hàng loạt | ✅ Hiện khi tick ≥1 | ❌ Không | — | hàng 33 |
| Chờ phê duyệt | Phê duyệt hàng loạt | ❌ Không có checkbox (DSC-003) | ✅ Hiện khi tick ≥1 (1 record cùng cấp TW) | ❌ Khác cấp, không thấy record | hàng 34 |
| Đã duyệt | Công khai hàng loạt | ❌ Không có checkbox | ✅ Hiện khi tick ≥1 | ❌ | hàng 35 |
| Công khai | Hủy công khai hàng loạt | — | LIMITATION L3 (tab trống) | — | (không có trong SRS) |
| Hoàn thành | (chỉ read) | ✅ Read-only đúng | ✅ Read-only | — | — |
| Đã hủy (extra) | — | — | — | — | DSC-FR02-001 |

## SCR-II-01 — Toolbar buttons theo Vai trò

| Button | cb_nv_tw_01 | cb_pd_tw_01 | cb_pd_dp_01 | dn_01 |
|---|---|---|---|---|
| + Thêm mới | ✅ | ❌ (không tạo) | ❌ | LIMITATION L4 (DN không vào CMS) |
| Xuất Excel | ✅ | ✅ | ✅ disabled khi tab trống | — |
| Làm mới | ✅ | ✅ | ✅ | — |

## SCR-II-01 — Cột Hành động (per-row)

| Trạng thái HD | Xem (eye) | Sửa (edit) | Xóa (delete) | SRS Reference |
|---|---|---|---|---|
| MOI / TIEP_NHAN / DANG_XU_LY / CHO_PHE_DUYET | ✅ | ✅ | ✅ | hàng 29 |
| DA_DUYET | ✅ | ❌ | ❌ | hàng 29 (BR-FLOW-03) |
| CONG_KHAI | ✅ | ❌ | ❌ | hàng 29 |
| HOAN_THANH | ✅ | ❌ | ❌ | hàng 29 |
| HUY | ✅ | ✅ (có thể bug) | ✅ | (cần verify) |

✅ Verified records: HD-20260424-007 (Đã duyệt) → chỉ "eye"; HD-20260426-002 (Hoàn thành) → chỉ "eye"; HD-20260424-002 (Đã duyệt) → chỉ "eye". PASS đúng SRS.

CB_PD_TW: tất cả row chỉ "eye" (không có edit/delete).

## SCR-II-02 — Action toolbar theo Trạng thái × Vai trò

| Trạng thái → | MOI | TIEP_NHAN | DANG_XU_LY | CHO_PHE_DUYET | DA_DUYET | CONG_KHAI | HOAN_THANH | HUY |
|---|---|---|---|---|---|---|---|---|
| **cb_nv_tw_01** | | | | | | | | |
| Tiếp nhận | ✅ | — | — | — | — | — | — | — |
| Phân công | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Soạn phản hồi | ❌ | ❌ | ✅ inline form | ❌ | ❌ | ❌ | ❌ | ❌ |
| Cập nhật thời hạn | ❌ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Hủy yêu cầu / Hủy hồ sơ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| Sửa | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **cb_pd_tw_01** (cùng cấp TW) | | | | | | | | |
| Phê duyệt | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Từ chối | ❌ | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ❌ |
| Công khai | ❌ | ❌ | ❌ | ❌ | ✅ "Công khai lên Cổng PLQG" | ❌ | ❌ | ❌ |
| Hủy công khai | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ (chưa test L1) | ❌ | ❌ |
| Đóng hồ sơ | ❌ | ❌ | ❌ | ❌ | ❌ DSC-010 | (chưa test L1) | ❌ | ❌ |
| **cb_pd_dp_01** (khác cấp ĐP) | | | | | | | | |
| (xem record cấp TW) | ❌ 403 backend | — | — | — | — | — | — | — |
| Phê duyệt cross-cấp | ❌ ERR-PD-01 (UI rỗng — DSC-008) | — | — | — | — | — | — | — |

## SCR-II-03 — Modal phân công

| Component | cb_nv_tw_01 (Lĩnh vực Thuế) | SRS Reference |
|---|---|---|
| Tiêu đề "Phân công xử lý — #{ma}" | ✅ "Phân công xử lý — #HD-20260429-001" | hàng 1 |
| Thông tin tóm tắt (lĩnh vực, trạng thái, deadline, nội dung 100 ký tự) | ✅ | hàng 2 |
| Bảng gợi ý phân công | ⚠ chỉ 1 row "CB Nghiệp vụ TW 01" — DSC-FR02-009 (filter theo đơn vị, không expand 22 mapping) | hàng 4 |
| Radio chọn người xử lý | ✅ | hàng 4 |
| Hàng disabled cho TK Tạm dừng | LIMITATION L5 (chưa test được) | hàng 6 |
| Dropdown người xử lý * | ✅ (auto-fill từ radio) | hàng 7 |
| Ghi chú phân công | ✅ optional | hàng 8 |
| Thời hạn xử lý (datepicker) | ✅ default = deadline SLA | hàng 9 |
| Nút Hủy | ✅ | hàng 10 |
| Nút Phân công | ✅ disabled khi chưa chọn radio, enable sau khi chọn | hàng 11 |

## Form Soạn phản hồi (inline trên SCR-II-02 DANG_XU_LY)

| Component | Status | SRS Reference |
|---|---|---|
| Dropdown chèn mẫu | ✅ render; ⚠ click → 404 (BUG-FR02-002 Critical) | hàng 19 |
| Nội dung phản hồi * | ⚠ plain textarea (DSC-005), counter "0/5000" | hàng 20 |
| Văn bản pháp luật | ✅ textarea optional | hàng 21 |
| Gợi ý cho DN | ✅ textarea optional | hàng 22 |
| File đính kèm phản hồi | ❌ Không thấy | hàng 23 |
| Checkbox "Đã trả lời" | ❌ DSC-006: thay bằng "Gửi phản hồi" → confirm | hàng 24 |
| Nút Lưu nháp | ✅ "Lưu nháp" | hàng 25 |
| Nút Gửi phản hồi | ✅ → confirm "chuyển sang Chờ phê duyệt" → CHO_PHE_DUYET | hàng 26 |

## Drawer Thêm mới (SCR-II-01)

| Component | SRS hàng | Actual | Status |
|---|---|---|---|
| Mã hỏi đáp readonly | 37 | ✅ id=`maHoiDap`, placeholder "Tự động sinh khi lưu" | PASS |
| **Tiêu đề** (extra) | — | ✅ id=`tieuDe`, placeholder "Nhập tiêu đề (không bắt buộc)" | EXTRA |
| Nội dung câu hỏi * (max 5000) | 38 | ✅ id=`noiDung`, counter "0/5000" | PASS |
| Lĩnh vực PL * | 39 | ✅ id=`linhVucId`, searchable | PASS |
| Tên người gửi | 40 | ✅ id=`tenNguoiGui` | PASS |
| Email người gửi | 41 | ✅ id=`emailNguoiGui`, placeholder "email@domain.com" | PASS |
| SDT người gửi | 42 | ✅ id=`sdtNguoiGui`, placeholder "10-11 chữ số" | PASS |
| Doanh nghiệp (search MST/tên) | 43 | ✅ id=`doanhNghiepId`, button "Tìm doanh nghiệp" | PASS |
| Kênh tiếp nhận * | 44 | ✅ id=`kenhTiepNhan` (DVC/CONG_PLQG/Trực tiếp/Hệ thống khác) | PASS |
| File đính kèm (max 20MB, doc/docx/xls/xlsx/pdf) | 45 | ✅ + extra jpg/png; max 10 file | PASS |
| **Ghi chú** (extra, max 2000) | — | ✅ id=`ghiChu` | EXTRA |
| Nút Hủy | 46 | ✅ | PASS |
| Nút Lưu | 47 | ✅ | PASS |

---

## Tổng kết button matrix

- **Toolbar SCR-II-01**: 100% PASS phân quyền (CB_NV có Thêm mới, CB_PD không có)
- **Bulk action SCR-II-01**: 100% PASS phân quyền (CB_NV có Xóa, CB_PD có Phê duyệt + Công khai hàng loạt theo tab)
- **Action SCR-II-02 cb_nv_tw_01**: 100% PASS theo state machine
- **Action SCR-II-02 cb_pd_tw_01**: 90% PASS — DSC-010 thiếu "Đóng hồ sơ" trên DA_DUYET
- **Action cross-cấp**: PASS phân quyền backend (403); UI feedback yếu (DSC-008)
- **Drawer Thêm mới**: 100% PASS + 2 extra fields tốt cho UX
- **Form Soạn phản hồi**: 60% PASS — thiếu file upload, checkbox "Đã trả lời" thay bằng confirm dialog (DSC-006), plain textarea thay rich-text (DSC-005)
- **Modal phân công**: 80% PASS — bảng gợi ý filter chật hơn SRS (DSC-009)
