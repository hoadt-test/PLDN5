# Test Cases — FR-II-04: Quản lý thông tin tiếp nhận xử lý (UC13)

**Ngày tạo:** 2026-04-16
**Phiên bản:** 1.0
**Tổng TC:** 58 test cases
**Tác giả:** QA Engineer (AI-assisted)

---

## Tổng hợp

| Module | Risk | Số TC | TC IDs |
|--------|------|-------|--------|
| M1 — Danh sách đang xử lý | Medium | 24 | TC-01 → TC-24 |
| M2 — Cập nhật thời hạn | High | 17 | TC-25 → TC-41 |
| M3 — Xem lịch sử | Medium | 5 | TC-42 → TC-46 |
| M4 — Xem kết quả xử lý | Low | 4 | TC-47 → TC-50 |
| M5 — Phân quyền & Bảo mật | High | 8 | TC-51 → TC-58 |

### Phân bổ theo Priority

| Priority | Số TC | % |
|----------|-------|---|
| High | 32 | 55% |
| Medium | 19 | 33% |
| Low | 7 | 12% |

### Thông tin môi trường

| Thuộc tính | Giá trị |
|-----------|---------|
| Web App URL | http://103.9.211.48:3000/ |
| MailHog (OTP) | http://103.9.211.48:8025 |
| Browser | Chrome / Edge (desktop, min 1024px) |

### Tài khoản kiểm thử

| Username | Vai trò | Đơn vị | Cấp | Mật khẩu |
|----------|---------|--------|-----|----------|
| canbo_tw | Cán bộ TW | Cục BTTP - Bộ Tư pháp | TW | Test@1234 |
| canbo_bn | Cán bộ BN | Bộ Kế hoạch và Đầu tư | BN | Test@1234 |
| canbo_tinh | Cán bộ Tỉnh | Sở Tư pháp Hà Nội | DP | Test@1234 |
| lanhdao_tw | Lãnh đạo TW | Cục BTTP - Bộ Tư pháp | TW | Test@1234 |
| lanhdao_bn | Lãnh đạo BN | Bộ Kế hoạch và Đầu tư | BN | Test@1234 |
| lanhdao_dp | Lãnh đạo ĐP | Sở Tư pháp Hà Nội | DP | Test@1234 |
| tvv_user | Tư vấn viên | — | Portal | Test@1234 |

---

## MODULE M1: Danh sách hỏi đáp đang xử lý — Risk: MEDIUM

---

### TC-01: Verify filter cứng chỉ hiển thị bản ghi TIEP_NHAN và DANG_XU_LY

| Field | Nội dung |
|-------|---------|
| **Module** | M1.1 — Filter cứng |
| **Scenario** | SC-01 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | 1. Hệ thống có dữ liệu hỏi đáp ở nhiều trạng thái khác nhau (MOI, TIEP_NHAN, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET, CONG_KHAI, HOAN_THANH, HUY). 2. Đăng nhập tài khoản `canbo_tw` / `Test@1234` |
| **Test Data** | Account: `canbo_tw` / `Test@1234`. URL: `http://103.9.211.48:3000/` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập với `canbo_tw` / `Test@1234` → Xác nhận OTP qua `http://103.9.211.48:8025` | Đăng nhập thành công, vào Dashboard |
| 2 | Navigate đến menu Hỏi đáp → Quản lý hỏi đáp → Tab/view "Đang xử lý" (tương ứng FR-II-04) | Danh sách hiển thị |
| 3 | Quan sát cột "Trạng thái" của TẤT CẢ bản ghi trong danh sách | Chỉ có 2 trạng thái: "Tiếp nhận" và "Đang xử lý". KHÔNG hiển thị: Mới, Chờ phê duyệt, Đã duyệt, Công khai, Hoàn thành, Hủy |
| 4 | Chuyển trang (page 2, 3...) và kiểm tra lại cột trạng thái | Tất cả các trang đều chỉ chứa bản ghi TIEP_NHAN hoặc DANG_XU_LY |

---

### TC-02: Verify user không thể ghi đè filter cứng qua URL

| Field | Nội dung |
|-------|---------|
| **Module** | M1.1 — Filter cứng |
| **Scenario** | SC-02 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` / `Test@1234` |
| **Test Data** | URL thử: thêm query param `?trang_thai=DA_DUYET` hoặc `?trang_thai=HOAN_THANH` vào URL danh sách |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Truy cập trực tiếp URL danh sách với query param `?trang_thai=DA_DUYET` | Hệ thống bỏ qua param → vẫn chỉ hiển thị TIEP_NHAN và DANG_XU_LY |
| 2 | Truy cập trực tiếp URL danh sách với query param `?trang_thai=HOAN_THANH` | Tương tự — filter cứng không bị ghi đè |

---

### TC-03: Lọc bằng keyword hợp lệ — tìm theo nội dung

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-03 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw`. Hệ thống có bản ghi DANG_XU_LY chứa keyword "lao động" trong nội dung |
| **Test Data** | Keyword: `lao động` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhập `lao động` vào ô tìm kiếm | Ô nhận giá trị |
| 2 | Nhấn nút "Tìm kiếm" | Danh sách chỉ hiển thị bản ghi có nội dung/mã hỏi đáp/người gửi chứa "lao động" |
| 3 | Kiểm tra kết quả vẫn tuân thủ filter cứng | Tất cả kết quả đều ở trạng thái TIEP_NHAN hoặc DANG_XU_LY |

---

### TC-04: Lọc bằng keyword không khớp → empty state

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-04, SC-23 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` |
| **Test Data** | Keyword: `zzz_khong_ton_tai_xyz_999` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhập `zzz_khong_ton_tai_xyz_999` vào ô tìm kiếm | Ô nhận giá trị |
| 2 | Nhấn "Tìm kiếm" | Bảng hiển thị rỗng (0 dòng) + message "Không có dữ liệu phù hợp" |

---

### TC-05: Lọc theo lĩnh vực pháp lý

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-05 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw`. Hệ thống có bản ghi thuộc nhiều lĩnh vực |
| **Test Data** | Lĩnh vực chọn: `Thuế` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Chọn "Thuế" trong dropdown Lĩnh vực pháp lý | Dropdown hiển thị giá trị đã chọn |
| 2 | Nhấn "Tìm kiếm" | Danh sách chỉ hiển thị bản ghi có lĩnh vực = "Thuế" |
| 3 | Kiểm tra: không có dòng nào có lĩnh vực khác (Lao động, Đất đai...) | Đúng — tất cả đều "Thuế" |

---

### TC-06: Lọc theo khoảng ngày

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-06 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` |
| **Test Data** | Từ ngày: `01/03/2026`, Đến ngày: `31/03/2026` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Chọn Từ ngày = `01/03/2026` trong date-picker | Giá trị hiển thị đúng |
| 2 | Chọn Đến ngày = `31/03/2026` trong date-picker | Giá trị hiển thị đúng |
| 3 | Nhấn "Tìm kiếm" | Tất cả bản ghi hiển thị có ngay_tao nằm trong 01/03/2026 – 31/03/2026 |
| 4 | Kiểm tra: không có bản ghi nào có ngày tạo ngoài khoảng | Đúng — tất cả nằm trong range |

---

### TC-07: Kết hợp nhiều bộ lọc (AND logic)

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-07 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` |
| **Test Data** | Keyword: `thuế`, Lĩnh vực: `Thuế`, Từ ngày: `01/01/2026`, Đến ngày: `30/04/2026` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhập keyword `thuế` + chọn lĩnh vực `Thuế` + ngày `01/01/2026` – `30/04/2026` | Các ô nhận giá trị |
| 2 | Nhấn "Tìm kiếm" | Kết quả thỏa TẤT CẢ 3 điều kiện AND: chứa "thuế" + lĩnh vực Thuế + ngày tạo trong khoảng |

---

### TC-08: Xóa bộ lọc

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-08 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Đã áp dụng bộ lọc (keyword + lĩnh vực) từ TC-07 |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhấn "Xóa bộ lọc" (hoặc "↻ Xóa bộ lọc") | Tất cả ô lọc reset: keyword rỗng, lĩnh vực = "Tất cả", date range reset |
| 2 | Kiểm tra danh sách | Hiển thị lại toàn bộ bản ghi (theo filter cứng TIEP_NHAN, DANG_XU_LY) |

---

### TC-09: Verify bảng hiển thị đầy đủ 12 cột output

| Field | Nội dung |
|-------|---------|
| **Module** | M1.3 — Bảng dữ liệu |
| **Scenario** | SC-09 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw`. Danh sách có dữ liệu |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Quan sát header bảng danh sách | Bảng hiển thị các cột: Mã hỏi đáp, Nội dung, Lĩnh vực, Trạng thái, Ngày tạo, Hạn SLA, Mức cảnh báo SLA, Người phân công, Thời hạn, Trạng thái luân chuyển |
| 2 | Chọn 1 dòng dữ liệu, kiểm tra tất cả ô có giá trị | Mỗi cột hiển thị dữ liệu tương ứng. Các cột nullable (người phân công, thời hạn) hiện "—" nếu chưa có |

---

### TC-10: Verify truncate nội dung 200 ký tự

| Field | Nội dung |
|-------|---------|
| **Module** | M1.3 — Bảng dữ liệu |
| **Scenario** | SC-10 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Hệ thống có bản ghi hỏi đáp với nội dung > 200 ký tự (ở trạng thái TIEP_NHAN/DANG_XU_LY) |
| **Test Data** | Bản ghi có nội dung = 250+ ký tự |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Quan sát cột "Nội dung" của bản ghi dài | Nội dung bị cắt tại ~200 ký tự + dấu "..." (ellipsis) |
| 2 | Hover chuột vào ô nội dung (nếu có tooltip) | Tooltip hiện nội dung đầy đủ |

---

### TC-11: Verify format ngày tạo dd/mm/yyyy HH:mm

| Field | Nội dung |
|-------|---------|
| **Module** | M1.3 — Bảng dữ liệu |
| **Scenario** | SC-11 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Danh sách có dữ liệu |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Quan sát cột "Ngày tạo" trên nhiều dòng | Tất cả hiển thị format `dd/mm/yyyy HH:mm` (VD: `03/04/2026 14:22`). Không có format ISO `2026-04-03` hay `mm/dd/yyyy` |

---

### TC-12: Verify format deadline SLA dd/mm/yyyy

| Field | Nội dung |
|-------|---------|
| **Module** | M1.3 — Bảng dữ liệu |
| **Scenario** | SC-12 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Danh sách có dữ liệu |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Quan sát cột "Hạn SLA" trên nhiều dòng | Tất cả hiển thị format `dd/mm/yyyy` (VD: `08/04/2026`). Không có giờ phút |

---

### TC-13: Phân trang mặc định 20 bản ghi

| Field | Nội dung |
|-------|---------|
| **Module** | M1.4 — Phân trang & Sort |
| **Scenario** | SC-13 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Hệ thống có > 20 bản ghi ở trạng thái TIEP_NHAN/DANG_XU_LY. Đã đăng nhập `canbo_tw` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Truy cập danh sách (lần đầu, không thay đổi page size) | Bảng hiển thị tối đa 20 dòng |
| 2 | Kiểm tra thông tin phân trang | Hiển thị "Hiển thị 1-20 / {total} kết quả", page size dropdown = 20 |
| 3 | Kiểm tra tổng số trang | Tổng trang = ceil(total / 20). VD: 42 bản ghi → 3 trang |

---

### TC-14: Thay đổi page size

| Field | Nội dung |
|-------|---------|
| **Module** | M1.4 — Phân trang & Sort |
| **Scenario** | SC-14 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Đang ở danh sách có > 50 bản ghi |
| **Test Data** | Page size thay đổi: 10 → 50 → 100 |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Chọn page size = 10 | Bảng hiển thị 10 dòng, info = "1-10 / {total}" |
| 2 | Chọn page size = 50 | Bảng hiển thị tối đa 50 dòng |
| 3 | Chọn page size = 100 | Bảng hiển thị tối đa 100 dòng |

---

### TC-15: Sort mặc định ngay_tao DESC

| Field | Nội dung |
|-------|---------|
| **Module** | M1.4 — Phân trang & Sort |
| **Scenario** | SC-15 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Danh sách có nhiều bản ghi với ngày tạo khác nhau |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Truy cập danh sách lần đầu (không click sort) | Dòng đầu tiên có ngày tạo mới nhất, dòng cuối có ngày tạo cũ nhất |
| 2 | Kiểm tra icon sort ở cột "Ngày tạo" | Icon chỉ hướng DESC (↓) |

---

### TC-16: Sort theo header column

| Field | Nội dung |
|-------|---------|
| **Module** | M1.4 — Phân trang & Sort |
| **Scenario** | SC-16 |
| **Priority** | Low |
| **Risk Level** | Low |
| **Pre-conditions** | Danh sách có dữ liệu |
| **Test Data** | Click cột "Mã hỏi đáp" |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Click header "Mã hỏi đáp" | Danh sách sắp xếp theo mã ASC (HD-20260329... → HD-20260403...) |
| 2 | Click lại header "Mã hỏi đáp" | Đổi sang DESC |

---

### TC-17: SLA badge — BINH_THUONG (xanh)

| Field | Nội dung |
|-------|---------|
| **Module** | M1.5 — SLA Badge |
| **Scenario** | SC-17 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Hệ thống có bản ghi DANG_XU_LY với deadline SLA còn > 50% thời hạn |
| **Test Data** | Bản ghi: ngày tiếp nhận = hôm nay, deadline SLA = hôm nay + 5 ngày LV → còn > 50% |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Tìm bản ghi trong danh sách | Cột SLA hiển thị badge màu xanh (BINH_THUONG), text dạng "Còn X ngày" |

---

### TC-18: SLA badge — SAP_HET (vàng)

| Field | Nội dung |
|-------|---------|
| **Module** | M1.5 — SLA Badge |
| **Scenario** | SC-18 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Bản ghi với deadline SLA còn <= 50% thời hạn nhưng chưa quá hạn |
| **Test Data** | Bản ghi: deadline = ngày mai (còn 1/5 = 20% < 50%) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Tìm bản ghi trong danh sách | Cột SLA hiển thị badge màu vàng (SAP_HET), text dạng "Còn 1 ngày" |

---

### TC-19: SLA badge — QUA_HAN (đỏ)

| Field | Nội dung |
|-------|---------|
| **Module** | M1.5 — SLA Badge |
| **Scenario** | SC-19 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Bản ghi đã vượt deadline SLA |
| **Test Data** | Bản ghi: deadline SLA = 2 ngày trước |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Tìm bản ghi trong danh sách | Cột SLA hiển thị badge màu đỏ (QUA_HAN), text dạng "Quá hạn X ngày" |

---

### TC-20: Keyword injection / XSS — Security

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-20 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` |
| **Test Data** | Keyword 1: `<script>alert('XSS')</script>`, Keyword 2: `'; DROP TABLE hoi_dap; --` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhập `<script>alert('XSS')</script>` vào ô tìm kiếm → nhấn "Tìm kiếm" | Không có popup alert. Hệ thống escape HTML, trả kết quả rỗng hoặc không match. Mở DevTools (F12) Console: không có JS error injection |
| 2 | Nhập `'; DROP TABLE hoi_dap; --` vào ô tìm kiếm → nhấn "Tìm kiếm" | Hệ thống escape SQL, trả kết quả bình thường (rỗng). Không lỗi 500 |

---

### TC-21: Keyword > 200 ký tự — BVA

| Field | Nội dung |
|-------|---------|
| **Module** | M1.2 — Bộ lọc bổ sung |
| **Scenario** | SC-21 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` |
| **Test Data** | Keyword: chuỗi 201 ký tự `A` liên tiếp (AAAA...A × 201) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Paste chuỗi 201 ký tự `A` vào ô tìm kiếm | Hệ thống trim về 200 ký tự hoặc chặn nhập quá 200 |
| 2 | Nhấn "Tìm kiếm" | Trả kết quả bình thường (rỗng), không lỗi |

---

### TC-22: Pagination vượt phạm vi — BVA

| Field | Nội dung |
|-------|---------|
| **Module** | M1.4 — Phân trang & Sort |
| **Scenario** | SC-22 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw` |
| **Test Data** | Dùng DevTools (F12 → Network) hoặc URL param: `?page_size=0`, `?page_size=101`, `?page_size=-1` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Gọi API với `page_size=0` | Trả lỗi ERR-PARAM-01 hoặc fallback về default 20 |
| 2 | Gọi API với `page_size=101` | Trả lỗi ERR-PARAM-01 hoặc clamp về 100 |
| 3 | Gọi API với `page_size=-1` | Trả lỗi ERR-PARAM-01 |

---

### TC-23: Quay lại danh sách giữ nguyên filter

| Field | Nội dung |
|-------|---------|
| **Module** | M1 — Navigation |
| **Scenario** | SC-25 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Đang ở danh sách với bộ lọc: keyword = `thuế`, lĩnh vực = `Thuế`, trang 2 |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Click vào 1 bản ghi để vào chi tiết (SCR-II-02) | Chuyển sang trang chi tiết |
| 2 | Nhấn "← Quay lại danh sách" | Quay về danh sách. Bộ lọc keyword = `thuế`, lĩnh vực = `Thuế` vẫn giữ nguyên. Đang ở trang 2 |

---

### TC-24: Nút "Làm mới" reload AJAX

| Field | Nội dung |
|-------|---------|
| **Module** | M1 — UI |
| **Scenario** | SC-27 |
| **Priority** | Low |
| **Risk Level** | Low |
| **Pre-conditions** | Đang ở danh sách với bộ lọc keyword = `lao động`, trang 2 |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhấn nút "Làm mới" | Dữ liệu bảng refresh (có thể thấy loading spinner ngắn). Trang KHÔNG reload toàn bộ (kiểm tra qua DevTools → Network: chỉ call AJAX, không phải full page load) |
| 2 | Kiểm tra bộ lọc và trang | Keyword vẫn = `lao động`, vẫn ở trang 2 |

---

## MODULE M2: Cập nhật thời hạn xử lý — Risk: HIGH

---

### Decision Table: Điều kiện hiển thị nút "Cập nhật thời hạn"

| # | Trạng thái bản ghi | Role user | Cùng đơn vị? | Nút hiển thị? | TC |
|---|-------------------|-----------|-------------|---------------|-----|
| 1 | TIEP_NHAN | CB NV | Có | **Có** | TC-25 |
| 2 | DANG_XU_LY | CB NV | Có | **Có** | TC-26 |
| 3 | CHO_PHE_DUYET | CB NV | Có | **Không** | TC-27 |
| 4 | DA_DUYET | CB NV | Có | **Không** | TC-27 |
| 5 | TIEP_NHAN | CB PD (Lãnh đạo) | Có | **Không** | TC-28 |
| 6 | TIEP_NHAN | CB NV | Không | **Không** | TC-29 |

---

### TC-25: Nút hiển thị khi TIEP_NHAN + CB NV cùng đơn vị

| Field | Nội dung |
|-------|---------|
| **Module** | M2.1 — Điều kiện hiển thị nút |
| **Scenario** | SC-28 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Có bản ghi hỏi đáp trạng thái `TIEP_NHAN` thuộc đơn vị Cục BTTP. Đăng nhập `canbo_tw` / `Test@1234` |
| **Test Data** | Account: `canbo_tw` (CB TW, Cục BTTP). Bản ghi: trạng thái = TIEP_NHAN, đơn vị = Cục BTTP |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở chi tiết bản ghi trạng thái `TIEP_NHAN` | Trang chi tiết SCR-II-02 hiển thị |
| 2 | Kiểm tra action-bar | Nút "Cập nhật thời hạn" (secondary) HIỂN THỊ trên action-bar |

---

### TC-26: Nút hiển thị khi DANG_XU_LY + CB NV cùng đơn vị

| Field | Nội dung |
|-------|---------|
| **Module** | M2.1 — Điều kiện hiển thị nút |
| **Scenario** | SC-29 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi trạng thái `DANG_XU_LY` thuộc đơn vị Cục BTTP. Đăng nhập `canbo_tw` |
| **Test Data** | Account: `canbo_tw`. Bản ghi: trạng thái = DANG_XU_LY |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở chi tiết bản ghi `DANG_XU_LY` | Nút "Cập nhật thời hạn" HIỂN THỊ trên action-bar |

---

### TC-27: Nút ẨN khi bản ghi ở trạng thái không hợp lệ

| Field | Nội dung |
|-------|---------|
| **Module** | M2.1 — Điều kiện hiển thị nút |
| **Scenario** | SC-30 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Có bản ghi ở các trạng thái: CHO_PHE_DUYET, DA_DUYET, CONG_KHAI, HOAN_THANH, HUY. Đăng nhập `canbo_tw` |
| **Test Data** | Account: `canbo_tw`. 5 bản ghi ở 5 trạng thái trên |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở chi tiết bản ghi `CHO_PHE_DUYET` | Nút "Cập nhật thời hạn" KHÔNG hiển thị |
| 2 | Mở chi tiết bản ghi `DA_DUYET` | Nút "Cập nhật thời hạn" KHÔNG hiển thị |
| 3 | Mở chi tiết bản ghi `CONG_KHAI` | Nút "Cập nhật thời hạn" KHÔNG hiển thị |
| 4 | Mở chi tiết bản ghi `HOAN_THANH` | Nút "Cập nhật thời hạn" KHÔNG hiển thị |
| 5 | Mở chi tiết bản ghi `HUY` | Nút "Cập nhật thời hạn" KHÔNG hiển thị |

---

### TC-28: Nút ẨN khi user là CB Phê duyệt (Lãnh đạo)

| Field | Nội dung |
|-------|---------|
| **Module** | M2.1 — Điều kiện hiển thị nút |
| **Scenario** | SC-31 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi `TIEP_NHAN` thuộc đơn vị Cục BTTP. Đăng nhập `lanhdao_tw` / `Test@1234` |
| **Test Data** | Account: `lanhdao_tw` (Lãnh đạo TW = CB Phê duyệt) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở chi tiết bản ghi `TIEP_NHAN` | Nút "Cập nhật thời hạn" KHÔNG hiển thị (Lãnh đạo không phải CB NV) |

---

### TC-29: Nút ẨN khi CB NV khác đơn vị

| Field | Nội dung |
|-------|---------|
| **Module** | M2.1 — Điều kiện hiển thị nút |
| **Scenario** | SC-32 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi `TIEP_NHAN` thuộc đơn vị Cục BTTP (TW). Đăng nhập `canbo_bn` / `Test@1234` (BN — Bộ KH&ĐT) |
| **Test Data** | Account: `canbo_bn` (CB BN, Bộ KH&ĐT). Bản ghi thuộc Cục BTTP |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Thử truy cập chi tiết bản ghi thuộc đơn vị khác | Bản ghi không hiển thị trong danh sách (BR-AUTH-08: BN không thấy data TW). Hoặc nếu truy cập URL trực tiếp → 403/redirect |

---

### TC-30: Modal mở đúng — UI components

| Field | Nội dung |
|-------|---------|
| **Module** | M2.2 — Modal nhập liệu |
| **Scenario** | SC-33 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Đang ở chi tiết bản ghi `DANG_XU_LY`, đăng nhập `canbo_tw` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhấn nút "Cập nhật thời hạn" | Modal overlay hiển thị |
| 2 | Kiểm tra thành phần modal | Gồm: (a) Date-picker "Thời hạn mới", (b) Textarea "Lý do thay đổi", (c) Nút "Hủy" (secondary), (d) Nút "Lưu" (primary), (e) Nút đóng X góc trên phải |

---

### TC-31: Hủy modal — không thay đổi dữ liệu

| Field | Nội dung |
|-------|---------|
| **Module** | M2.2 — Modal nhập liệu |
| **Scenario** | SC-34 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Modal "Cập nhật thời hạn" đang mở. Thời hạn hiện tại = `05/04/2026` |
| **Test Data** | Thời hạn mới nhập: `15/04/2026`, Lý do: `Gia hạn test` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Nhập thời hạn mới = `15/04/2026`, lý do = `Gia hạn test` | Các ô nhận giá trị |
| 2 | Nhấn "Hủy" | Modal đóng |
| 3 | Kiểm tra thời hạn trên trang chi tiết | Thời hạn vẫn = `05/04/2026` (không thay đổi) |

---

### TC-32: Cập nhật thành công — Happy Path

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 — Validation & Lưu |
| **Scenario** | SC-35 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi `DANG_XU_LY`, thời hạn hiện tại = `05/04/2026`. Đăng nhập `canbo_tw` |
| **Test Data** | Thời hạn mới: `15/04/2026`, Lý do: `Gia hạn do cần thêm thời gian tham vấn chuyên gia lĩnh vực lao động` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở modal → chọn thời hạn mới = `15/04/2026` | Date-picker hiển thị `15/04/2026` |
| 2 | Nhập lý do: `Gia hạn do cần thêm thời gian tham vấn chuyên gia lĩnh vực lao động` | Textarea nhận giá trị |
| 3 | Nhấn "Lưu" | Modal đóng. Toast thông báo thành công hiển thị |
| 4 | Kiểm tra thời hạn trên trang chi tiết | Thời hạn cập nhật = `15/04/2026` |
| 5 | Kiểm tra trạng thái bản ghi | Trạng thái KHÔNG thay đổi (vẫn `DANG_XU_LY`) |

---

### TC-33: Validation — Lý do rỗng → chặn

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 — Validation & Lưu |
| **Scenario** | SC-36 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Modal "Cập nhật thời hạn" đang mở |
| **Test Data** | Thời hạn mới: `15/04/2026`, Lý do: *(để trống)* |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Chọn thời hạn mới = `15/04/2026` | OK |
| 2 | Để trống trường "Lý do thay đổi" | Trống |
| 3 | Nhấn "Lưu" | Hệ thống chặn — hiển thị validation error (VD: "Lý do thay đổi là bắt buộc"). Modal KHÔNG đóng. Dữ liệu KHÔNG bị thay đổi |

---

### TC-34: Lý do chỉ 1 ký tự → cho phép (không yêu cầu min length)

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 — Validation & Lưu |
| **Scenario** | SC-37 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Modal đang mở. Đăng nhập `canbo_tw` |
| **Test Data** | Thời hạn mới: `20/04/2026`, Lý do: `x` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Chọn thời hạn = `20/04/2026`, nhập lý do = `x` | Các ô nhận giá trị |
| 2 | Nhấn "Lưu" | Cập nhật thành công (lý do chỉ 1 ký tự vẫn hợp lệ — Q4 confirmed) |

---

### TC-35: Thời hạn mới = ngày quá khứ → cho phép

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 — Validation & Lưu |
| **Scenario** | SC-38 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Modal đang mở. Đăng nhập `canbo_tw` |
| **Test Data** | Thời hạn mới: `01/01/2026` (quá khứ), Lý do: `Điều chỉnh lại theo ngày thực tế đã xử lý` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Chọn thời hạn = `01/01/2026`, nhập lý do | Các ô nhận giá trị |
| 2 | Nhấn "Lưu" | Cập nhật thành công (không validate ngày — Q3 confirmed) |

---

### TC-36: Verify ghi đúng field thoi_han, không thay đổi deadline_sla

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 — Validation & Lưu |
| **Scenario** | SC-39 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi có `deadline_sla = 08/04/2026`, `thoi_han = 05/04/2026`. Đăng nhập `canbo_tw` |
| **Test Data** | Thời hạn mới: `20/04/2026`, Lý do: `Gia hạn xử lý` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Cập nhật thời hạn mới = `20/04/2026` | Thành công |
| 2 | Kiểm tra trang chi tiết: cột "Thời hạn" (thoi_han) | `20/04/2026` (đã cập nhật) |
| 3 | Kiểm tra trang chi tiết: cột "Hạn SLA" (deadline_sla) | `08/04/2026` (KHÔNG thay đổi — Q7 confirmed) |

---

### TC-37: SLA badge cập nhật realtime sau thay đổi thời hạn

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 — Validation & Lưu |
| **Scenario** | SC-40 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi đang QUA_HAN (badge đỏ), deadline_sla đã qua. Đăng nhập `canbo_tw` |
| **Test Data** | Thời hạn mới: hôm nay + 10 ngày, Lý do: `Gia hạn xử lý do phức tạp` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Ghi nhận SLA badge hiện tại = đỏ (QUA_HAN) | Xác nhận |
| 2 | Cập nhật thời hạn mới = hôm nay + 10 ngày | Thành công |
| 3 | Kiểm tra SLA badge ngay sau khi cập nhật (KHÔNG cần chờ 30 phút) | Badge chuyển sang xanh (BINH_THUONG) hoặc vàng (SAP_HET) tùy % còn lại. KHÔNG còn đỏ |

---

### TC-38: Verify AUDIT_LOG ghi đúng

| Field | Nội dung |
|-------|---------|
| **Module** | M2.4 — Ghi Audit Log |
| **Scenario** | SC-41 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Vừa thực hiện cập nhật thời hạn từ `05/04/2026` → `15/04/2026` với lý do `Gia hạn do phức tạp`. Đăng nhập `canbo_tw` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở accordion "Lịch sử xử lý" trên trang chi tiết | Timeline hiển thị |
| 2 | Kiểm tra entry mới nhất | Ghi nhận: Hành động = "Cập nhật thời hạn", Giá trị cũ = `05/04/2026`, Giá trị mới = `15/04/2026`, Lý do = `Gia hạn do phức tạp`, Người thực hiện = `canbo_tw` (hoặc tên hiển thị), Thời gian = timestamp hiện tại |
| 3 | (Nếu có quyền) Kiểm tra module Nhật ký hệ thống (Quản trị) | Cùng entry xuất hiện trong nhật ký hệ thống |

---

### TC-39: Thông báo gửi cho người phân công

| Field | Nội dung |
|-------|---------|
| **Module** | M2.5 — Thông báo |
| **Scenario** | SC-43 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi `DANG_XU_LY`, người phân công = `tvv_user`. Đăng nhập `canbo_tw` cập nhật thời hạn |
| **Test Data** | Thời hạn mới: `20/04/2026`, Lý do: `Gia hạn test notification` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Cập nhật thời hạn thành công | Toast xác nhận |
| 2 | Đăng nhập `tvv_user` / `Test@1234` | Vào hệ thống |
| 3 | Kiểm tra thông báo in-app (bell icon) | Có thông báo mới: nội dung liên quan đến bản ghi đã được cập nhật thời hạn |
| 4 | Kiểm tra MailHog (`http://103.9.211.48:8025`) | Email thông báo gửi đến `tvv@example.com` (nếu cấu hình email bật) |

---

### TC-40: Không gửi thông báo khi chưa phân công

| Field | Nội dung |
|-------|---------|
| **Module** | M2.5 — Thông báo |
| **Scenario** | SC-44 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Bản ghi `TIEP_NHAN`, CHƯA phân công (nguoi_phan_cong = null). Đăng nhập `canbo_tw` |
| **Test Data** | Thời hạn mới: `25/04/2026`, Lý do: `Gia hạn trước khi phân công` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Cập nhật thời hạn thành công | Toast xác nhận. Không có lỗi |
| 2 | Kiểm tra MailHog | KHÔNG có email thông báo mới gửi đi (không có người nhận) |

---

### TC-41: Optimistic Locking — 2 CB NV cập nhật đồng thời

| Field | Nội dung |
|-------|---------|
| **Module** | M2.3 + M5.3 — Concurrency |
| **Scenario** | SC-45, SC-69 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi `DANG_XU_LY`, thời hạn = `05/04/2026`. 2 tab trình duyệt hoặc 2 browser mở cùng bản ghi. Đăng nhập `canbo_tw` trên cả 2 |
| **Test Data** | Tab A: thời hạn mới = `15/04/2026`, lý do = `Gia hạn A`. Tab B: thời hạn mới = `20/04/2026`, lý do = `Gia hạn B` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Tab A: Mở modal, nhập thời hạn `15/04/2026` + lý do `Gia hạn A` | OK |
| 2 | Tab B: Mở modal, nhập thời hạn `20/04/2026` + lý do `Gia hạn B` | OK |
| 3 | Tab A: Nhấn "Lưu" | Cập nhật thành công → thời hạn = `15/04/2026` |
| 4 | Tab B: Nhấn "Lưu" (cùng bản ghi, version cũ) | Hệ thống chặn — thông báo lỗi xung đột (VD: "Bản ghi đã được cập nhật bởi người khác, vui lòng tải lại trang") |
| 5 | Tab B: Reload trang → thử lại | Thời hạn hiện tại = `15/04/2026` (giá trị từ Tab A) |

---

## MODULE M3: Xem lịch sử xử lý — Risk: MEDIUM

---

### TC-42: Timeline hiển thị đầy đủ thông tin

| Field | Nội dung |
|-------|---------|
| **Module** | M3.2 — Hiển thị Timeline |
| **Scenario** | SC-47 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Bản ghi đã trải qua nhiều thao tác: tạo mới → tiếp nhận → phân công → cập nhật thời hạn. Đăng nhập `canbo_tw` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở chi tiết bản ghi → Click mở accordion "Lịch sử xử lý" | Accordion mở ra, timeline hiển thị |
| 2 | Kiểm tra mỗi entry trong timeline | Mỗi entry gồm đủ: (a) Thời gian (format dd/mm/yyyy HH:mm), (b) Tên người thực hiện, (c) Hành động (VD: "Tạo mới", "Tiếp nhận", "Phân công", "Cập nhật thời hạn"), (d) Giá trị cũ → mới (nếu có) |

---

### TC-43: Timeline sắp xếp mới nhất trên cùng

| Field | Nội dung |
|-------|---------|
| **Module** | M3.2 — Hiển thị Timeline |
| **Scenario** | SC-48 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi có >= 3 entry audit log |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở timeline | Entry đầu tiên (trên cùng) có timestamp mới nhất. Entry cuối cùng (dưới cùng) có timestamp cũ nhất |

---

### TC-44: Timeline ghi nhận entry cập nhật thời hạn

| Field | Nội dung |
|-------|---------|
| **Module** | M3.2 — Hiển thị Timeline |
| **Scenario** | SC-49 |
| **Priority** | High |
| **Risk Level** | Medium |
| **Pre-conditions** | Vừa thực hiện cập nhật thời hạn: `05/04/2026` → `15/04/2026`, lý do: `Gia hạn do phức tạp` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở/refresh timeline | Entry mới nhất hiển thị: "Cập nhật thời hạn: 05/04/2026 → 15/04/2026. Lý do: Gia hạn do phức tạp. Người thực hiện: [tên canbo_tw]" |

---

### TC-45: Accordion mặc định thu gọn + auto-scroll

| Field | Nội dung |
|-------|---------|
| **Module** | M3.3 — Auto-scroll |
| **Scenario** | SC-50, SC-51 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi có >= 5 entry audit log |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở trang chi tiết, quan sát accordion "Lịch sử xử lý" | Accordion ở trạng thái THU GỌN (collapsed) |
| 2 | Click mở accordion | Timeline hiển thị + tự động scroll đến entry mới nhất (entry trên cùng visible) |

---

### TC-46: Timeline bản ghi mới — ít entry

| Field | Nội dung |
|-------|---------|
| **Module** | M3.1 — Truy vấn AUDIT_LOG |
| **Scenario** | SC-52 |
| **Priority** | Low |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi mới tiếp nhận, chỉ có 2 thao tác: tạo mới + tiếp nhận |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở timeline | Chỉ hiển thị 2 entry: "Tạo mới" và "Tiếp nhận". Không lỗi, không crash |

---

## MODULE M4: Xem kết quả xử lý — Risk: LOW

---

### TC-47: Khối Thông tin xử lý hiển thị đầy đủ

| Field | Nội dung |
|-------|---------|
| **Module** | M4.1 — Thông tin xử lý & Phê duyệt |
| **Scenario** | SC-53 |
| **Priority** | High |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi `DANG_XU_LY`, đã tiếp nhận + phân công. Đăng nhập `canbo_tw` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở chi tiết bản ghi, kiểm tra accordion "Thông tin xử lý & Phê duyệt" (mặc định mở) | Hiển thị đầy đủ: Ngày tiếp nhận (VD: `03/04/2026 10:30`), Người tiếp nhận (VD: `Nguyễn Thị Hương — CB NV Cục BTTP`), Người phân công (VD: `Nguyễn Văn An — TVV`), Thời hạn + SLA badge, Thời gian duyệt = "Chưa duyệt", Người duyệt = "—" |

---

### TC-48: Lý do từ chối highlight đỏ

| Field | Nội dung |
|-------|---------|
| **Module** | M4.1 — Thông tin xử lý & Phê duyệt |
| **Scenario** | SC-54 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi đã bị từ chối phê duyệt ít nhất 1 lần, hiện ở `DANG_XU_LY` (chờ soạn lại) |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Kiểm tra trường "Lý do từ chối" trong khối thông tin | Lý do hiển thị bằng text màu đỏ (highlight) hoặc trong khung nền đỏ nhạt |

---

### TC-49: Nhiều phản hồi — card-list sắp xếp

| Field | Nội dung |
|-------|---------|
| **Module** | M4.2 — Danh sách phản hồi |
| **Scenario** | SC-56 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi đã bị từ chối 2 lần → có 3 phản hồi (bản gốc + 2 lần soạn lại) |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Kiểm tra section "Danh sách phản hồi" | Hiển thị 3 card, đánh số #1, #2, #3. Card mới nhất (#3) ở trên cùng |
| 2 | Kiểm tra nội dung mỗi card | Gồm: nội dung phản hồi, văn bản pháp luật (nếu có), gợi ý (nếu có), file đính kèm, người soạn, thời gian |

---

### TC-50: Stepper hiển thị đúng trạng thái

| Field | Nội dung |
|-------|---------|
| **Module** | M4.3 — Stepper |
| **Scenario** | SC-59 |
| **Priority** | Medium |
| **Risk Level** | Low |
| **Pre-conditions** | Bản ghi ở trạng thái `DANG_XU_LY` |
| **Test Data** | N/A |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Kiểm tra stepper 6 bước | Bước 1 "Mới" = completed (✓). Bước 2 "Tiếp nhận" = completed (✓). Bước 3 "Đang xử lý" = active (highlighted). Bước 4-6 = pending (mờ) |

---

## MODULE M5: Phân quyền & Bảo mật — Risk: HIGH

---

### Decision Table: Data Scope theo cấp

| # | Account | Cấp | Đơn vị | Thấy dữ liệu | TC |
|---|---------|-----|--------|--------------|-----|
| 1 | `canbo_tw` | TW | Cục BTTP | Tất cả (TW+BN+ĐP) | TC-51 |
| 2 | `canbo_bn` | BN | Bộ KH&ĐT | Chỉ BN mình | TC-52 |
| 3 | `canbo_tinh` | ĐP | Sở TP HN | Chỉ ĐP mình | TC-53 |
| 4 | `canbo_bn` | BN | Bộ KH&ĐT | KHÔNG thấy BN khác | TC-54 |
| 5 | `canbo_tinh` | ĐP | Sở TP HN | KHÔNG thấy ĐP khác | TC-55 |

---

### TC-51: TW thấy tất cả data

| Field | Nội dung |
|-------|---------|
| **Module** | M5.2 — Phân quyền theo đơn vị |
| **Scenario** | SC-63 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Hệ thống có bản ghi hỏi đáp thuộc nhiều đơn vị (TW, BN, ĐP) ở trạng thái TIEP_NHAN/DANG_XU_LY |
| **Test Data** | Account: `canbo_tw` / `Test@1234` |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập `canbo_tw` → vào danh sách hỏi đáp đang xử lý | Danh sách hiển thị |
| 2 | Kiểm tra cột đơn vị / nguồn bản ghi | Hiển thị bản ghi từ TẤT CẢ các đơn vị: Cục BTTP, Bộ KH&ĐT, Sở TP Hà Nội... |

---

### TC-52: BN chỉ thấy data BN mình

| Field | Nội dung |
|-------|---------|
| **Module** | M5.2 — Phân quyền theo đơn vị |
| **Scenario** | SC-64 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Hệ thống có bản ghi thuộc nhiều đơn vị |
| **Test Data** | Account: `canbo_bn` / `Test@1234` (Bộ KH&ĐT) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập `canbo_bn` → vào danh sách | Danh sách hiển thị |
| 2 | Kiểm tra TẤT CẢ bản ghi (duyệt qua nhiều trang) | CHỈ có bản ghi thuộc đơn vị "Bộ Kế hoạch và Đầu tư". KHÔNG có bản ghi của Cục BTTP (TW) hoặc Sở TP (ĐP) |

---

### TC-53: ĐP chỉ thấy data ĐP mình

| Field | Nội dung |
|-------|---------|
| **Module** | M5.2 — Phân quyền theo đơn vị |
| **Scenario** | SC-65 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Hệ thống có bản ghi thuộc nhiều đơn vị |
| **Test Data** | Account: `canbo_tinh` / `Test@1234` (Sở TP Hà Nội) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập `canbo_tinh` → vào danh sách | Danh sách hiển thị |
| 2 | Kiểm tra TẤT CẢ bản ghi | CHỈ có bản ghi thuộc "Sở Tư pháp Hà Nội". KHÔNG có bản ghi TW hoặc BN |

---

### TC-54: BN không thấy BN khác (ngang cấp)

| Field | Nội dung |
|-------|---------|
| **Module** | M5.2 — Phân quyền theo đơn vị |
| **Scenario** | SC-66 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Hệ thống có bản ghi thuộc đơn vị BN khác (VD: Bộ Công Thương). Lưu ý: cần tạo dữ liệu test hoặc tài khoản BN khác nếu chưa có |
| **Test Data** | Account: `canbo_bn` / `Test@1234` (Bộ KH&ĐT) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập `canbo_bn` → danh sách | Không có bản ghi nào thuộc đơn vị BN khác (VD: "Bộ Công Thương") |

---

### TC-55: ĐP không thấy ĐP khác (ngang cấp)

| Field | Nội dung |
|-------|---------|
| **Module** | M5.2 — Phân quyền theo đơn vị |
| **Scenario** | SC-67 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Hệ thống có bản ghi thuộc ĐP khác (VD: Sở TP Đà Nẵng). Cần tài khoản ĐP khác nếu chưa có |
| **Test Data** | Account: `canbo_tinh` / `Test@1234` (Sở TP Hà Nội) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập `canbo_tinh` → danh sách | Không có bản ghi thuộc "Sở TP Đà Nẵng" hay ĐP khác |

---

### TC-56: CB Phê duyệt xem nhưng không có nút Cập nhật thời hạn

| Field | Nội dung |
|-------|---------|
| **Module** | M5.2 — Phân quyền theo đơn vị |
| **Scenario** | SC-68 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Bản ghi `TIEP_NHAN` thuộc TW. Đăng nhập `lanhdao_tw` |
| **Test Data** | Account: `lanhdao_tw` / `Test@1234` (Lãnh đạo TW = CB Phê duyệt) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Đăng nhập `lanhdao_tw` → vào danh sách đang xử lý | Danh sách hiển thị (Lãnh đạo TW có quyền xem tất cả) |
| 2 | Mở chi tiết bản ghi `TIEP_NHAN` | Trang chi tiết hiển thị |
| 3 | Kiểm tra action-bar | KHÔNG có nút "Cập nhật thời hạn". CÓ THỂ có nút "Phê duyệt" nếu ở trạng thái CHO_PHE_DUYET |

---

### TC-57: Truy cập khi chưa đăng nhập

| Field | Nội dung |
|-------|---------|
| **Module** | M5.1 — Xác thực |
| **Scenario** | SC-61 |
| **Priority** | High |
| **Risk Level** | High |
| **Pre-conditions** | Chưa đăng nhập (session mới hoặc đã đăng xuất) |
| **Test Data** | URL: `http://103.9.211.48:3000/hoi-dap/danh-sach` (hoặc URL tương ứng) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Mở trình duyệt mới (incognito) → paste URL danh sách hỏi đáp | Redirect về trang đăng nhập. KHÔNG hiển thị dữ liệu |

---

### TC-58: Session timeout 30 phút

| Field | Nội dung |
|-------|---------|
| **Module** | M5.1 — Xác thực |
| **Scenario** | SC-62 |
| **Priority** | Medium |
| **Risk Level** | Medium |
| **Pre-conditions** | Đã đăng nhập `canbo_tw`, đang ở danh sách hỏi đáp |
| **Test Data** | Chờ idle > 30 phút (hoặc thay đổi thời gian session qua DevTools nếu có) |

| Bước | Thao tác | Kết quả mong đợi |
|------|---------|-------------------|
| 1 | Để trình duyệt idle > 30 phút | Session hết hạn |
| 2 | Thao tác bất kỳ (click, navigate...) | Redirect về trang đăng nhập |

---

## Phụ lục: Q&A Decisions Applied

| # | Quyết định | Ảnh hưởng TC |
|---|-----------|-------------|
| Q1 | `DA_PHAN_CONG` là alias cũ → Filter: `TIEP_NHAN, DANG_XU_LY` | TC-01, TC-02 |
| Q2 | Hiển thị 3 mức SLA | TC-17, TC-18, TC-19 |
| Q3 | Không validate ngày thời hạn mới | TC-35 |
| Q4 | Không yêu cầu min length lý do | TC-34 |
| Q5 | Bất kỳ CB NV cùng đơn vị | TC-25, TC-26, TC-29 |
| Q6 | SLA badge cập nhật realtime | TC-37 |
| Q7 | Cập nhật ghi vào `thoi_han` | TC-36 |
| Q8 | Sort mặc định `ngay_tao DESC` | TC-15 |
| Q9 | Không cảnh báo khi CB NV khác phân công cập nhật | TC-32 |
| Q10 | Empty state: "Không có dữ liệu phù hợp" | TC-04 |
