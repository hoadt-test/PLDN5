# Manual Test Cases — FR-II-10 (Báo cáo thống kê hỏi đáp pháp lý)

> **Lưu ý mapping spec**: Prototype `input/prototype/bao-cao/hoi-dap.html` mô tả **Báo cáo thống kê hỏi đáp** — theo SRS đây là **FR-IX-01 (UC120) — BC Số lượng hỏi đáp/vướng mắc** trên màn hình `SCR-IX-01`. Mã `FR-II-10` trong file này được giữ theo yêu cầu user; nội dung test case bám sát spec FR-IX-01 + prototype.
>
> *Tham chiếu SRS:* NotebookLM ID `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` — query "FR-IX-01 / UC120".

---

## Bước 1 — Context & Scope

| Mục | Nội dung |
|---|---|
| Dự án | PM Hỗ trợ Pháp lý Doanh nghiệp (LuatDN5) — Backend CMS |
| Tính năng | Báo cáo thống kê hỏi đáp pháp lý (UC120 / FR-IX-01) |
| Màn hình | `SCR-IX-01` — Trang Báo cáo Thống kê (unified dashboard 23 loại BC) |
| URL prototype | `bao-cao/hoi-dap.html` |
| Tác nhân chính | CB Nghiệp vụ / CB Phê duyệt (TW, BN, ĐP), QTHT |
| Tác nhân bị cấm | Doanh nghiệp (DN) — không có quyền |
| Mục tiêu MVP | Tổng hợp số HD theo trạng thái, lĩnh vực, đơn vị, kỳ; xuất Excel/Word theo TT17/2025 |

---

## Bước 2 — Analysis & QnA

### 2.1 Luồng nghiệp vụ

| Loại luồng | Mô tả |
|---|---|
| **Happy Path** | CB chọn kỳ → chọn đơn vị → chọn lĩnh vực/trạng thái → bấm "Xem báo cáo" → KPI + chart + bảng render → bấm "Xuất Excel/Word" → tải file |
| **Alternate** | (a) Chọn kỳ Tuần/Tháng/Quý/Năm tự động fill `tu_ngay`/`den_ngay`. (b) QTHT bypass phân quyền xem toàn quốc. (c) Toggle "Hiện/Ẩn" biểu đồ |
| **Exception** | `tu_ngay > den_ngay`, khoảng > 366 ngày, dữ liệu rỗng, export > 50K dòng, timeout > 30s, lỗi tạo file, không có quyền, format không hợp lệ, template hỏng, lĩnh vực không tồn tại |

### 2.2 Ambiguities & Assumption

| ID | Câu hỏi | Assumption nếu không trả lời |
|---|---|---|
| Q1 | Khi user mới vào `SCR-IX-01` chưa bấm "Xem báo cáo", KPI/chart/bảng có hiển thị giá trị mock 1.248/856/68.6%/4.2 ngày không, hay rỗng? | **Assumption**: Giá trị placeholder của prototype không phải mặc định runtime — phải bấm "Xem báo cáo" mới load |
| Q2 | KPI "Thời gian xử lý trung bình" (4.2 ngày) thuộc FR-IX-01 hay KPI-04 Dashboard (SRS nói KPI-04 thuộc Dashboard, không thuộc UC120)? | **Assumption**: Trong báo cáo này KPI-04 vẫn render nếu prototype có; nếu BE không trả về thì hiển thị "—" |
| Q3 | Filter "Tìm kiếm" (search-box ở filter-bar prototype) áp dụng full-text trên cột nào của BC? | **Assumption**: Filter "Tìm kiếm" KHÔNG nằm trong spec FR-IX-01 → coi như chỉ filter local trên bảng kết quả (đơn vị/lĩnh vực) |
| Q4 | "Trạng thái" trong prototype chỉ có "Đã trả lời / Chờ trả lời" — đúng theo spec gom nhóm `DA_TRA_LOI` / `CHO_TRA_LOI`? | **Assumption**: Đúng; mapping nội bộ: `CHO_TRA_LOI` = {MOI, TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET}; `DA_TRA_LOI` = {CONG_KHAI, HOAN_THANH} |
| Q5 | Phân trang prototype hiển thị `1-4/4 đơn vị` — spec nói FR-IX-01 KHÔNG phân trang. Hành vi đúng là gì? | **Assumption**: UI có pagination control nhưng vì là báo cáo aggregate → BE trả full set, pagination chỉ là UI view |
| Q6 | Khi đổi loại BC trong dropdown (UC120 → UC121...) có giữ giá trị filter đã chọn? | **Assumption**: Reset filter đặc thù; giữ nguyên kỳ + đơn vị |
| Q7 | Audit log BR-DATA-05 ghi action gì: chỉ "VIEW_REPORT", "EXPORT_REPORT" hay cả "CHANGE_FILTER"? | **Assumption**: Ghi `VIEW_REPORT` (sau "Xem báo cáo" thành công) và `EXPORT_REPORT` (xlsx/docx); không ghi mỗi lần đổi filter |
| Q8 | Format ngày trên header file xuất — `dd/mm/yyyy` hay `dd/mm/yyyy HH:mm`? | **Assumption**: `dd/mm/yyyy HH:mm` cho `ngay_tao` (consistent với SM-HOIDAP) |

> **Trạng thái**: Sinh test case dựa trên Assumption. User PHẢI confirm Q1, Q3, Q5 trước khi finalize bộ TC.

---

## Bước 3 — Decomposition

| Module | Tên | Mô tả ngắn | Dependencies |
|---|---|---|---|
| **M1** | Filter Bar | 8 control: Tìm kiếm, Kỳ BC, Đơn vị, Lĩnh vực, Trạng thái, Từ ngày, Đến ngày, [Tìm kiếm], [Xóa bộ lọc] | Auth (M7), DM Lĩnh vực, DM Đơn vị |
| **M2** | KPI Summary | 4 KPI cards (Tổng HD, Đã trả lời, Tỷ lệ HT, TG xử lý TB) | M1 (filter), M7 (data scope) |
| **M3** | Charts | 2 chart: Bar (số HD theo tháng) + Donut (lĩnh vực PL) — có toggle hiện/ẩn | M1, M2 |
| **M4** | Data Table | Bảng phân theo đơn vị: STT/Đơn vị/Tổng HD/Đã trả lời/Tỷ lệ/TG TB + row Tổng cộng bold + sticky header | M1, M7, M3 |
| **M5** | Pagination | Page nav + page-size selector (10/20/50/100/trang) | M4 |
| **M6** | Export | Nút Xuất Excel (.xlsx) + Xuất Word (.docx) — format TT17/2025 | M1, M4, audit log M9 |
| **M7** | Authorization & Data Scoping | BR-AUTH-01, BR-AUTH-08 (TW/BN/ĐP/QTHT/DN) | — |
| **M8** | Error & Empty Handling | ERR-RPT-01..07, INF-RPT-01, WRN-RPT-01 | M1, M6 |
| **M9** | Audit Log | BR-DATA-05 ghi VIEW_REPORT / EXPORT_REPORT | M2, M6 |

---

## Bước 4 — Traceability Matrix

| Module | REQ ID | Spec | High-Level Scenarios |
|---|---|---|---|
| M1 | REQ-IX01-FILTER-01..07 | Bộ lọc kỳ + đơn vị + lĩnh vực + trạng thái HD + ngày | Validate `tu_ngay <= den_ngay`, khoảng <= 366 ngày, auto-fill khi chọn Tuần/Tháng/Quý/Năm, reset filter |
| M2 | REQ-IX01-KPI-01..04 | KPI tổng/đã trả lời/tỷ lệ/TG TB | Số khớp với data table SUM, công thức `ty_le = da_tra_loi/tong_hoi_dap*100`, format số |
| M3 | REQ-IX01-CHART-01..02 | Donut + Trend (UC120 mapping) | Render đúng tỷ lệ %, toggle hiện/ẩn, legend chính xác |
| M4 | REQ-IX01-TABLE-01..04 | Bảng cross-tab theo đơn vị | Sort cột, sticky header, row Tổng cộng = SUM, scroll ngang ở 1024px |
| M5 | REQ-IX01-PAG-01 | Pagination UI (assumption Q5) | Đổi page-size, navigate page, info hiển thị đúng |
| M6 | REQ-IX01-EXP-01..03 | Xuất XLSX/DOCX format TT17/2025 | Header file có Tiêu đề + Kỳ + Đơn vị + Ngày tạo, max 50K rows |
| M7 | BR-AUTH-01, BR-AUTH-08 | Phân quyền dữ liệu | TW thấy toàn quốc; BN thấy BN+ĐP trực thuộc; ĐP locked vào ĐP mình; QTHT bypass; DN bị từ chối |
| M8 | ERR-RPT-01..07, INF/WRN | Mã lỗi & cảnh báo | Đúng mã + thông điệp tiếng Việt cho từng tình huống |
| M9 | BR-DATA-05 | Audit trail | Ghi log VIEW/EXPORT với user_id, timestamp, filter snapshot |

### Gap Analysis

- ❗ Spec **không quy định** ô "Tìm kiếm" full-text → cần PO confirm (Q3)
- ❗ Spec **không quy định pagination** cho FR-IX-01 nhưng prototype có → cần PO confirm (Q5)
- ❗ KPI "TG xử lý TB" (4.2 ngày) thuộc Dashboard KPI-04 — cần xác nhận có thật trong UC120 hay chỉ là prototype mock (Q2)

---

## Bước 5 + 6 — Test Cases (Risk-Based, Markdown chuẩn)

### 5.1 Risk Assessment

| Module | Risk Level | Lý do |
|---|---|---|
| M7 Authorization | **High** | Lộ dữ liệu cross-unit là sự cố nghiêm trọng (đã có dup BUG-FR2-02-12 ở FR-II-02/09) |
| M6 Export | **High** | Tuân thủ pháp lý TT17/2025 + giới hạn 50K rows |
| M1 Filter | **High** | Validation phức tạp + ảnh hưởng toàn bộ data downstream |
| M8 Error Handling | **High** | UX critical (phải hiển thị mã lỗi/thông điệp đúng) |
| M2 KPI | **Medium** | Công thức tính phải khớp data |
| M4 Data Table | **Medium** | Aggregate logic + sort |
| M9 Audit Log | **Medium** | Compliance requirement |
| M3 Charts | **Low** | Visualization-only |
| M5 Pagination | **Low** | UI navigation, không ảnh hưởng business |

### 5.2 Bảng Test Cases

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|---|---|---|---|---|---|---|---|---|
| LDN_FR2_10_M1_TC_001 | M1 Filter | High | Render đầy đủ 9 control filter mặc định | User CB-NV TW đã đăng nhập, vào `/bao-cao/hoi-dap` | 1. Mở URL<br>2. Quan sát filter-bar | 1. Trang load<br>2. Hiển thị đủ: Tìm kiếm (text), Kỳ BC (Tất cả/Tháng/Quý/Năm), Đơn vị (Tất cả + 3 đơn vị mặc định), Lĩnh vực (Tất cả + 3 luật), Trạng thái (Tất cả/Đã trả lời/Chờ trả lời), Từ ngày, Đến ngày, nút Tìm kiếm primary, nút Xóa bộ lọc ghost | Critical | user=`cb_nv_tw_01@btp.gov.vn` |
| LDN_FR2_10_M1_TC_002 | M1 Filter | High | Validation `tu_ngay <= den_ngay` (ERR-RPT-01) | Đã ở trang BC | 1. Chọn `Từ ngày` = `15/04/2026`<br>2. Chọn `Đến ngày` = `01/04/2026`<br>3. Bấm Tìm kiếm | 1-2. Date input nhận giá trị<br>3. Hiển thị mã lỗi `ERR-RPT-01`: "Ngày bắt đầu phải trước hoặc bằng ngày kết thúc" (severity ERROR, toast/inline) — KHÔNG gọi API | Critical | tu_ngay=15/04/2026, den_ngay=01/04/2026 |
| LDN_FR2_10_M1_TC_003 | M1 Filter | High | Validation khoảng > 366 ngày khi kỳ ≠ NAM (ERR-RPT-02) | Đã ở trang BC | 1. Chọn Kỳ = `Khoảng tùy chọn`<br>2. `Từ ngày` = `01/01/2025`, `Đến ngày` = `15/04/2026`<br>3. Bấm Tìm kiếm | 3. Hiển thị `ERR-RPT-02`: "Khoảng thời gian tối đa 1 năm. Sử dụng kỳ 'NAM' cho BC dài hơn" | High | tu=01/01/2025, den=15/04/2026 (≈470 ngày) |
| LDN_FR2_10_M1_TC_004 | M1 Filter | High | Boundary đúng 366 ngày — chấp nhận | Đã ở trang BC | 1. Chọn Kỳ = `Khoảng tùy chọn`<br>2. `Từ ngày` = `20/04/2025`, `Đến ngày` = `20/04/2026`<br>3. Bấm Tìm kiếm | 3. Không lỗi, query thành công, render KPI/bảng | High | Khoảng = 366 ngày |
| LDN_FR2_10_M1_TC_005 | M1 Filter | High | Boundary 367 ngày — báo lỗi | Đã ở trang BC | 1. Khoảng = `19/04/2025` → `20/04/2026`<br>2. Bấm Tìm kiếm | 2. `ERR-RPT-02` | High | 367 ngày |
| LDN_FR2_10_M1_TC_006 | M1 Filter | Medium | Auto-fill `tu_ngay`/`den_ngay` khi chọn kỳ Tháng | Đã ở trang BC | 1. Chọn Kỳ = `Tháng`<br>2. Quan sát date input | 2. `tu_ngay` = ngày 1 tháng hiện tại (01/04/2026), `den_ngay` = ngày cuối tháng hiện tại (30/04/2026) | Medium | Hôm nay 20/04/2026 |
| LDN_FR2_10_M1_TC_007 | M1 Filter | Medium | Auto-fill khi chọn kỳ Quý | Đã ở trang BC | 1. Chọn Kỳ = `Quý` | 1. `tu_ngay` = 01/04/2026 (Q2/2026), `den_ngay` = 30/06/2026 | Medium | Hôm nay Q2/2026 |
| LDN_FR2_10_M1_TC_008 | M1 Filter | Medium | Auto-fill khi chọn kỳ Năm | Đã ở trang BC | 1. Chọn Kỳ = `Năm` | 1. `tu_ngay` = 01/01/2026, `den_ngay` = 31/12/2026 | Medium | Năm 2026 |
| LDN_FR2_10_M1_TC_009 | M1 Filter | Medium | Reset filter — nút "Xóa bộ lọc" | Đã filter: Kỳ=Quý, Đơn vị=Hà Nội, Lĩnh vực=Luật DN | 1. Bấm "↻ Xóa bộ lọc" | 1. Tất cả dropdown về `Tất cả`, date input rỗng, search-box rỗng. Bảng/KPI giữ nguyên trạng thái pre-search hoặc clear | Medium | — |
| LDN_FR2_10_M1_TC_010 | M1 Filter | Medium | Filter Lĩnh vực = `Luật DN` áp dụng đúng | Đã có data 4 đơn vị | 1. Chọn Lĩnh vực = `Luật DN`<br>2. Bấm Tìm kiếm | 2. KPI và bảng chỉ tính HD thuộc lĩnh vực `LUAT_DN`. Donut chart highlight phần Luật DN 100% | High | linh_vuc_id=LUAT_DN |
| LDN_FR2_10_M1_TC_011 | M1 Filter | Medium | Filter Trạng thái = `Chờ trả lời` (gom nhóm) | — | 1. Trạng thái = `Chờ trả lời`<br>2. Tìm kiếm | 2. KPI `da_tra_loi` = 0, `cho_tra_loi` = `tong_hoi_dap`, `ty_le_tra_loi` = 0%; bảng chỉ chứa HD trạng thái IN (MOI, TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET) | High | trang_thai_hd=CHO_TRA_LOI |
| LDN_FR2_10_M1_TC_012 | M1 Filter | High | EP — không chọn `tu_ngay`/`den_ngay` (Bắt buộc) | — | 1. Để trống Từ ngày + Đến ngày<br>2. Bấm Tìm kiếm | 2. Inline error trên 2 field "Bắt buộc" hoặc disable nút "Tìm kiếm" — KHÔNG gọi API | High | — |
| LDN_FR2_10_M1_TC_013 | M1 Filter | Medium | Đơn vị BN chỉ thấy ĐP trực thuộc trong dropdown | Login `cb_nv_bn_hanoi` | 1. Click dropdown Đơn vị | 1. Hiển thị: Tất cả (BN+ĐP), Sở TP Hà Nội, các ĐP trực thuộc BN. KHÔNG có đơn vị thuộc BN khác (vd: TP HCM) | High | role=BN_HANOI |
| LDN_FR2_10_M2_TC_014 | M2 KPI | Medium | KPI hiển thị 4 thẻ với format số đúng | Login TW, đã chạy "Xem báo cáo" | 1. Quan sát KPI grid | 1. 4 cards `kpi-card-flat`: Tổng hỏi đáp `1.248` (separator chấm), Đã trả lời `856`, Tỷ lệ hoàn thành `68.6%` (1 chữ số thập phân + ký tự %), TG xử lý TB `4.2 ngày` | Medium | seed: 1248 HD, 856 trả lời |
| LDN_FR2_10_M2_TC_015 | M2 KPI | High | Công thức `ty_le_tra_loi = da_tra_loi/tong_hoi_dap*100` | Seed: tong=200, đã trả lời=120 | 1. Filter & Xem báo cáo | 1. KPI hiển thị Tỷ lệ = `60.0%` (làm tròn 1 chữ số) | High | tong=200, da_tra_loi=120 |
| LDN_FR2_10_M2_TC_016 | M2 KPI | Medium | Tổng HD = 0 — hiển thị `0` không lỗi chia | Seed empty | 1. Filter kỳ không có data<br>2. Xem báo cáo | 2. KPI: Tổng=0, Đã trả lời=0, Tỷ lệ=`—` hoặc `0.0%` (KHÔNG `NaN%`/`Infinity`); empty state INF-RPT-01 hiển thị | High | empty seed |
| LDN_FR2_10_M3_TC_017 | M3 Chart | Low | Donut chart hiển thị đúng % theo lĩnh vực | Đã có data | 1. Quan sát chart "Phân bổ theo lĩnh vực pháp luật" | 1. 4 segment với legend: Luật DN 41%, Luật LĐ 25%, Luật ĐĐ 20%, Khác 14%; tổng = 100% | Low | seed match prototype |
| LDN_FR2_10_M3_TC_018 | M3 Chart | Low | Bar chart hiển thị 6 tháng (T1-T6) | Đã có data trend | 1. Quan sát chart "Số lượng hỏi đáp theo tháng" | 1. 6 bar với label T1-T6, tooltip hover hiển thị giá trị số | Low | — |
| LDN_FR2_10_M3_TC_019 | M3 Chart | Low | Toggle Hiện/Ẩn biểu đồ | Đã có data | 1. Bấm nút toggle "Hiện/Ẩn" trên chart | 1. Chart ẩn, vùng table giãn ra; bấm lại → hiện | Low | — |
| LDN_FR2_10_M4_TC_020 | M4 Table | Medium | Bảng đơn vị render đúng cột & dữ liệu | TW login, có data 4 đơn vị | 1. Xem báo cáo<br>2. Quan sát bảng | 2. 6 cột: STT, Đơn vị, Tổng HD, Đã trả lời, Tỷ lệ, TG TB (ngày). 4 row data + 1 row "Tổng cộng" bold/background `#F9FAFB`. Cột STT row tổng để trống. | High | seed: 4 đơn vị (Hà Nội, TP.HCM, Đà Nẵng, Cục BTTP) |
| LDN_FR2_10_M4_TC_021 | M4 Table | Medium | Row "Tổng cộng" = SUM tất cả đơn vị | Như TC_020 | 1. Tính SUM cột Tổng HD: 245+312+89+156=802; Đã trả lời: 180+215+65+120=580; Tỷ lệ: 580/802≈72.3% | 1. Row Tổng cộng hiển thị: Tổng HD=802, Đã trả lời=580, Tỷ lệ=72.3%, TG TB=3.7 (TB weighted) | High | — |
| LDN_FR2_10_M4_TC_022 | M4 Table | Medium | Sort cột "Tổng HD" giảm dần | Như TC_020 | 1. Click header cột "Tổng HD"<br>2. Click lần 2 | 1. Sort tăng (89,156,245,312)<br>2. Sort giảm (312,245,156,89). Row Tổng cộng KHÔNG bị sort | Medium | — |
| LDN_FR2_10_M4_TC_023 | M4 Table | Low | Sticky header khi scroll | Resize viewport 1024px, bảng có scroll ngang | 1. Scroll dọc | 1. Header `<thead>` luôn hiển thị | Low | viewport 1024x768 |
| LDN_FR2_10_M4_TC_024 | M4 Table | Medium | Empty state — không có dữ liệu | Filter kỳ ko data | 1. Xem báo cáo | 1. Bảng ẩn hoặc hiển thị thông báo `INF-RPT-01`: "Không có dữ liệu báo cáo cho kỳ và đơn vị đã chọn" | High | empty seed |
| LDN_FR2_10_M5_TC_025 | M5 Pag | Low | Pagination info đúng | TW login, 4 đơn vị | 1. Quan sát footer bảng | 1. "Hiển thị 1-4 / 4 đơn vị"; nút `‹` disabled, `1` active primary, `›` enabled/disabled tùy số trang | Low | 4 records |
| LDN_FR2_10_M5_TC_026 | M5 Pag | Low | Đổi page-size 20→50 | Có > 20 records | 1. Chọn `50/trang` | 1. Bảng reload với 50 row, info update; URL/state lưu page-size | Low | seed 60 đơn vị |
| LDN_FR2_10_M6_TC_027 | M6 Export | High | Xuất Excel (.xlsx) — Happy Path | Đã "Xem báo cáo" thành công | 1. Bấm "Xuất Excel (.xlsx)" | 1. Toast "Đang tạo file..."<br>2. Auto-download file `.xlsx`<br>3. File mở được<br>4. Header chứa: tiêu đề "BC Số lượng hỏi đáp/vướng mắc" + kỳ "Q2/2026" + đơn vị + ngày tạo `20/04/2026 HH:mm`<br>5. Audit log ghi `EXPORT_REPORT` | Critical | format=XLSX |
| LDN_FR2_10_M6_TC_028 | M6 Export | High | Xuất Word (.docx) — format TT17/2025 | Như TC_027 | 1. Bấm "Xuất Word (.docx)" | 1. Toast → tải file `.docx` đúng template TT17/2025 với đầy đủ header + bảng + biểu đồ embedded | Critical | format=DOCX |
| LDN_FR2_10_M6_TC_029 | M6 Export | High | BR-DATA-06 — vượt 50.000 dòng (WRN-RPT-01) | Seed > 50K records | 1. Filter kỳ rộng để dataset > 50K<br>2. Xuất Excel | 2. Cảnh báo `WRN-RPT-01`: "Dữ liệu vượt 50.000 dòng. Hệ thống xuất 50.000 dòng đầu tiên" và file chỉ có 50.000 row | High | seed 60K records |
| LDN_FR2_10_M6_TC_030 | M6 Export | High | Format không hợp lệ (ERR-RPT-06) | Tampering API request | 1. POST API export với `format_xuat=PDF` | 1. Response error `ERR-RPT-06`: "Định dạng xuất chỉ hỗ trợ XLSX hoặc DOCX" | Medium | format=PDF (invalid) |
| LDN_FR2_10_M6_TC_031 | M6 Export | High | Template hỏng (ERR-RPT-07) | Mock template service trả 500 | 1. Bấm Xuất Excel | 1. Toast/dialog `ERR-RPT-07`: "Mẫu báo cáo không khả dụng. Vui lòng liên hệ QTHT" | Medium | mock template_service=DOWN |
| LDN_FR2_10_M6_TC_032 | M6 Export | Medium | Lỗi tạo file (ERR-RPT-04) | Mock storage service fail | 1. Bấm Xuất Excel | 1. `ERR-RPT-04`: "Không thể tạo file xuất. Vui lòng thử lại"; nút Xuất re-enable | Medium | mock storage=DOWN |
| LDN_FR2_10_M6_TC_033 | M6 Export | Low | Nút Xuất disabled trước khi "Xem báo cáo" | Trang vừa load, chưa click Xem báo cáo | 1. Quan sát nút Xuất Excel/Word | 1. Theo spec: chỉ enable sau khi đã "Xem báo cáo". Prototype hiện chỉ enable luôn — **gap UX**, cần xác nhận | Low | initial state |
| LDN_FR2_10_M7_TC_034 | M7 Authz | Critical | TW thấy toàn quốc | Login `cb_nv_tw_01@btp.gov.vn`, dropdown Đơn vị = `Tất cả` | 1. Xem báo cáo | 1. Bảng chứa cả 4 đơn vị (Hà Nội, TP.HCM, Đà Nẵng, Cục BTTP); KPI tính toàn quốc | Critical | role=CB_NV_TW |
| LDN_FR2_10_M7_TC_035 | M7 Authz | Critical | BN thấy data BN + ĐP trực thuộc | Login `cb_nv_bn_hanoi`, Đơn vị=`Tất cả` | 1. Xem báo cáo | 1. Chỉ bảng Sở TP Hà Nội + ĐP trực thuộc BN Hà Nội. KHÔNG hiển thị TP.HCM/Đà Nẵng | Critical | role=CB_NV_BN |
| LDN_FR2_10_M7_TC_036 | M7 Authz | Critical | ĐP locked vào ĐP mình | Login `cb_nv_dp_haidong` | 1. Mở dropdown Đơn vị | 1. Dropdown chỉ chứa "ĐP Hai Dong" và disabled (không cho chọn ĐP khác). Xem báo cáo → chỉ data ĐP Hai Dong | Critical | role=CB_NV_DP |
| LDN_FR2_10_M7_TC_037 | M7 Authz | Critical | Cross-unit leak (regression — BUG-FR2-02-12 dup risk) | Login `cb_nv_dp_hanoi` | 1. Sniff API request, sửa `don_vi_id` payload sang `dp_hcm_01`<br>2. Resend | 2. BE trả `ERR-RPT-05`: "Bạn không có quyền xem báo cáo này" hoặc 403 — KHÔNG được trả data ĐP HCM | Critical | tampered request |
| LDN_FR2_10_M7_TC_038 | M7 Authz | Critical | QTHT bypass — xem toàn quốc | Login `qtht_01@btp.gov.vn` | 1. Xem báo cáo (không filter đơn vị) | 1. Trả về data toàn quốc bất kể role gốc; audit log ghi rõ user là QTHT | High | role=QTHT |
| LDN_FR2_10_M7_TC_039 | M7 Authz | Critical | Doanh nghiệp KHÔNG có quyền | Login `dn_user_01@congty.vn` | 1. Truy cập trực tiếp URL `/bao-cao/hoi-dap` | 1. Redirect `/403` hoặc dashboard DN; menu không hiển thị link "Báo cáo"; API trả `ERR-RPT-05` | Critical | role=DN |
| LDN_FR2_10_M7_TC_040 | M7 Authz | Critical | Chưa đăng nhập (BR-AUTH-01) | Logout | 1. Truy cập `/bao-cao/hoi-dap` | 1. Redirect `/login` (không lộ trang) | Critical | unauth |
| LDN_FR2_10_M8_TC_041 | M8 Error | High | Timeout query > 30s (ERR-RPT-03) | Mock BE delay 35s | 1. Xem báo cáo | 1. Sau 30s hiển thị `ERR-RPT-03`: "Truy vấn quá thời gian. Vui lòng thu hẹp khoảng thời gian hoặc bộ lọc"; loading skeleton ẩn | High | mock latency 35s |
| LDN_FR2_10_M8_TC_042 | M8 Error | High | Lĩnh vực không tồn tại (ERR-RPT-IX01-01) | Tampering API | 1. Sửa `linh_vuc_id` request thành `LV_INVALID_999` | 1. `ERR-RPT-IX01-01`: "Lĩnh vực PL không tồn tại" | Medium | invalid linh_vuc_id |
| LDN_FR2_10_M8_TC_043 | M8 Error | Medium | Skeleton loading hiển thị khi đang query | Mock BE delay 3s | 1. Xem báo cáo | 1. Vùng KPI/Chart/Table hiển thị skeleton placeholder; sau response → render data | Medium | mock latency 3s |
| LDN_FR2_10_M9_TC_044 | M9 Audit | Medium | BR-DATA-05 ghi `VIEW_REPORT` | TW login | 1. Xem báo cáo<br>2. Query bảng audit log | 2. Tìm thấy record: `action=VIEW_REPORT_FR_IX_01`, `user_id=cb_nv_tw_01`, `timestamp` ≈ now, `payload` chứa snapshot filter (kỳ, từ-đến, đơn vị, lĩnh vực, trạng thái) | Medium | bảng `AUDIT_LOG` |
| LDN_FR2_10_M9_TC_045 | M9 Audit | Medium | BR-DATA-05 ghi `EXPORT_REPORT` | Đã VIEW thành công | 1. Bấm Xuất Excel<br>2. Query audit log | 2. Record `action=EXPORT_REPORT_FR_IX_01`, `format=XLSX`, `row_count` thực xuất | Medium | — |
| LDN_FR2_10_M1_TC_046 | M1 Filter | Medium | Decision Table — kỳ Năm + khoảng > 366 ngày được phép | — | 1. Kỳ=`Năm`, tu=01/01/2025, den=31/12/2025 (365 ngày)<br>2. Tìm kiếm | 2. Không lỗi (Năm exempt khỏi giới hạn 366) | Medium | kỳ=NAM |
| LDN_FR2_10_M1_TC_047 | M1 Filter | High | State Transition — đổi loại BC reset filter đặc thù | Đang chọn UC120 + Lĩnh vực=Luật DN | 1. Đổi dropdown loại BC sang UC121 (BC Vụ việc đã tiếp nhận) | 1. Bộ lọc đặc thù re-render: ẩn "Lĩnh vực PL/Trạng thái HD", hiện "Kênh tiếp nhận"; giữ nguyên Kỳ + Đơn vị | Medium | switch BC |
| LDN_FR2_10_M3_TC_048 | M3 Chart | Low | Chart ẩn khi data rỗng | Empty seed | 1. Xem báo cáo | 1. Vùng chart hiển thị empty placeholder thay vì donut/bar trống dị | Low | — |

### 5.3 Thống kê

| Module | #TC | Critical | High | Medium | Low |
|---|---|---|---|---|---|
| M1 Filter | 14 (001-013, 046, 047) | 1 | 6 | 6 | 0 |
| M2 KPI | 3 | 0 | 2 | 1 | 0 |
| M3 Chart | 4 | 0 | 0 | 0 | 4 |
| M4 Table | 5 | 0 | 1 | 3 | 1 |
| M5 Pagination | 2 | 0 | 0 | 0 | 2 |
| M6 Export | 7 | 2 | 1 | 3 | 1 |
| M7 Authorization | 7 | 7 | 0 | 0 | 0 |
| M8 Error | 3 | 0 | 2 | 1 | 0 |
| M9 Audit | 2 | 0 | 0 | 2 | 0 |
| **Total** | **48** | **10** | **12** | **16** | **10** |

---

## Output Bước 6 — Artifacts

- ✅ Bảng test cases Markdown 48 TC, sẵn sàng copy sang Excel/Jira
- ✅ Traceability Matrix M1..M9 → REQ-IX01-* + BR-AUTH/DATA
- ✅ Ambiguities Q1..Q8 + Assumption mặc định

## Hạng mục cần PO/BA xác nhận trước khi automation hóa

1. **Q1, Q3, Q5** — placeholder mock của prototype; ô "Tìm kiếm" full-text; pagination cho aggregate report
2. **Q2** — KPI "TG xử lý TB" có thực sự thuộc UC120 hay chỉ Dashboard KPI-04
3. **TC_033** — UX nút Xuất Excel/Word có disabled trước khi "Xem báo cáo" hay không
4. **Mã FR** — Confirm với PM xem có muốn đổi mã file/automation slug từ `fr-ii-10` → `fr-ix-01` không (vì spec mismatch)
