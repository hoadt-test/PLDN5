# UI tiếng Việt thuần — FR-06 Chi trả SCR-V.II-01/02

**Run:** R7.7.12.4
**Date:** 2026-05-07
**Tester:** Claude Code (Chrome DevTools MCP)
**Env:** http://103.172.236.130:3000
**Method:** Audit text (button, label, placeholder, status, header, breadcrumb, empty state) trên 2 màn hình SCR-V.II-01 (list) + SCR-V.II-02 (detail). Pass = 100% Việt + đúng convention DD/MM/YYYY + currency ₫.
**Roles tested:** admin/QTHT (proxy cho cb_nv_tw_01 + cb_pd_tw_01 — UI không phụ thuộc role)

---

## SCR-V.II-01 — Hồ sơ Đề nghị Hỗ trợ Chi phí (Chi trả list)

URL: `/chi-tra/danh-sach`

| Khu vực | Element | Text | Verdict |
|---|---|---|---|
| Heading | h4 | "Hồ sơ Đề nghị Hỗ trợ Chi phí" | ✅ Việt |
| Breadcrumb sidebar | nav button | "Quản lý chi trả chi phí" | ✅ Việt |
| Filter labels | label | Từ khóa, Trạng thái, Quy mô DN, Từ ngày, Đến ngày | ✅ Việt |
| Filter placeholders | placeholder | Chọn trạng thái, **"Chọn quy mô dn"**, Chọn từ ngày, Chọn đến ngày | ⚠️ 1 lỗi inconsistency |
| Buttons filter | button | Tìm kiếm, Xóa bộ lọc, Làm mới | ✅ Việt |
| Tabs | tab text | Tất cả, Chờ xử lý, Đang đánh giá, Chờ phê duyệt, Đã xử lý | ✅ Việt |
| Table headers | th | Mã HS, Tên DN, Quy mô DN, Số tiền đề nghị, Số tiền được duyệt, Mức HT %, Trạng thái, SLA, Ngày nộp, Hành động | ✅ Việt |
| Status enum render | cell | "Đang đánh giá", "Đã thanh toán", "Chờ tiếp nhận", "Đang thẩm định", "Đang kiểm tra", "Chờ phê duyệt", "Đã duyệt", "Từ chối" | ✅ 8/8 trạng thái Việt hóa đúng |
| Quy mô enum | cell | "Siêu nhỏ", "Nhỏ", "Vừa" | ✅ Việt |
| SLA banner | cell | "Còn 6 ngày LV", "Quá hạn 2 ngày LV", "Còn 0 ngày LV" | ✅ Việt |
| Date format | cell | 07/05/2026, 04/05/2026, 25/04/2026 | ✅ DD/MM/YYYY chuẩn |
| Currency | cell | "29.691.340" (separator chấm), "10.617.247" | ✅ format VN |
| Pagination | text | "20 / trang", "1-20 / 70 mục" | ✅ Việt |

**Bug duy nhất ở SCR-V.II-01:**
- **BUG-FR06-VN-001 (Low)** — placeholder filter "Chọn quy mô **dn**" lowercase, không khớp với label "Quy mô DN" hoặc cell "Quy mô DN" (cùng trang dùng `DN` viết hoa). Fix: đổi placeholder → "Chọn quy mô DN".

---

## SCR-V.II-02 — Chi tiết Hồ sơ Chi trả

URL: `/chi-tra/{uuid}` (test với HSCT000001)

| Khu vực | Element | Text | Verdict |
|---|---|---|---|
| Breadcrumb | link | "Trang chủ / Chi trả chi phí / Chi tiết #HSCT000001" | ✅ Việt |
| Back button | button | "Quay lại danh sách" | ✅ Việt |
| Header chips | label | Mã HS, Tên DN, Quy mô DN, Trạng thái | ✅ Việt |
| Status chip | text | "Chờ tiếp nhận" | ✅ Việt |
| Workflow stepper | step labels | Tiếp nhận, Kiểm tra, Đánh giá, Thẩm định, Phê duyệt, Thanh toán | ✅ 6 bước Việt |
| Section header | heading | "Thông tin Doanh nghiệp", "Thông tin Tư vấn viên", "Lịch sử xử lý" | ✅ Việt |
| Field DN section | label | Tên DN, Mã số thuế, Quy mô, Số tiền đề nghị, Phí tư vấn, Số tiền được duyệt | ✅ Việt |
| Field TVV section | label | Họ tên TVV, Mã TVV, Mã vụ việc, Tiêu đề vụ việc | ✅ Việt |
| Currency render | value | "6.234.567 ₫" | ✅ symbol ₫ + separator chấm |
| Empty value | placeholder | "—" và "Chưa có lịch sử xử lý" | ✅ Việt |

**Không có bug Việt hóa nào ở SCR-V.II-02.**

---

## Phát hiện ngoài audit (note thêm)

### OBS-FR06-WORKFLOW-001 — UI render 6 bước, spec ghi 12 bước

- Spec todo.md `R7.6.1` ghi: "Workflow Chi trả v3.5 — **12 bước**, SM 10 state"
- UI hiện tại render **6 bước**: Tiếp nhận → Kiểm tra → Đánh giá → Thẩm định → Phê duyệt → Thanh toán
- Đây không phải bug Việt hóa, là gap implementation. Cần verify với BA xem 6 bước đã đủ chưa hoặc collapse từ 12 bước (1-1, 2-2... grouping).

### Cross-reference với R7.7.12.1 smoke

- BUG-FR07-CT-002 (Tab Hồ sơ chi trả trong DN detail render enum thô `CHO TIEP NHAN` etc) là **regression Việt hóa** ở phía FR-07, không phải SCR-V.II-01/02. Logic i18n hoạt động đúng trong FR-06 chính nhưng không apply khi cross-module render. Khả năng do FE missed import dictionary FR-06 status khi reuse table.

---

## Tổng kết R7.7.12.4

| SCR | Tổng item audit | Việt hóa OK | Bug | Verdict |
|---|---|---|---|---|
| SCR-V.II-01 | 13 nhóm | 12/13 | 1 (Low) | **PASS_WITH_MINOR** |
| SCR-V.II-02 | 10 nhóm | 10/10 | 0 | **PASS** |

**Composite:** **PASS** — FR-06 đạt yêu cầu UI tiếng Việt thuần với 1 lỗi placeholder inconsistency. Không block ship.

**Đề xuất:**
1. Mở BUG-FR06-VN-001 mức Low — fix nhẹ ở dropdown placeholder.
2. Chuyển OBS-FR06-WORKFLOW-001 sang BA confirm gap 12 vs 6 bước.
3. Cross-reference BUG-FR07-CT-002 (đã log trong smoke report) — fix song song để FR-07 cross-module không regress.

---

## Output artifact

- Report: `c:/HoaAG/LuatDN5/Ver3.2/PM-HTPLDN/output/qa-reports/round7-2026-05-06/functional/ui-audit-report-fr06-vietnamese-2026-05-06.md` (this file)
- (Không snapshot mới — audit dựa trên a11y tree đã đầy đủ.)
