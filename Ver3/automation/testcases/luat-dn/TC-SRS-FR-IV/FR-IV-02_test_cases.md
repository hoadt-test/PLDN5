# FR-IV-02 — Tìm kiếm Tư vấn viên (UC40) — Manual Test Cases (AI-RBT)

> **Nguồn:** `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/fr-iv-02-tim-kiem-tvv.md`, business rules, state machines, screen specs (MH-04.1), và 2 prototype HTML (`danh-sach.html`, `chi-tiet.html`).
> **Màn hình:** SCR-IV-01 (MH-04.1) — Danh sách TVV 5 tab + Filter bar + Table + Pagination.
> **Tác nhân:** CB NV / CB PD / QTHT (đã xác thực).

---

## Bước 1 — Context & Role-play

- **Dự án:** Phần mềm hỗ trợ pháp lý cho doanh nghiệp (LuatDN5).
- **Tính năng:** FR-IV-02 — Tìm kiếm TVV theo nhiều tiêu chí (từ khóa, lĩnh vực, địa bàn, tổ chức, trạng thái, khoảng ngày công nhận), kèm phân trang và phân quyền dữ liệu theo đơn vị.
- **Scope kiểm thử:** Toàn bộ tương tác trên SCR-IV-01 liên quan đến search/filter/pagination và hiển thị kết quả. Không bao gồm thao tác CUD hồ sơ TVV (thuộc FR-IV-01, FR-IV-03, FR-IV-12).
- **Vai trò giả định:** Senior QA Engineer, áp dụng EP / BVA / Decision Table / State Transition.

---

## Bước 2 — Analysis & QnA (đã tự giải quyết theo assumption vì user yêu cầu chạy liền 1 mạch)

### 2.1 Các luồng nghiệp vụ

**Happy Path:**
1. User login → mở SCR-IV-01 → tab mặc định "Đang hoạt động".
2. Nhập từ khóa / chọn filter → nhấn "Tìm kiếm" → bảng hiển thị kết quả phân trang 20/trang.
3. Click "Họ tên" hoặc "Xem" → chuyển SCR-IV-03 (chi-tiet.html).

**Alternate Paths:**
- Chuyển tab để đổi filter trạng thái nhanh (5 tab theo SM-TVV).
- Kết hợp nhiều filter (AND logic).
- Reset filter bằng nút "Xóa bộ lọc".
- Thay đổi pageSize (10 / 20 / 50 / 100) và chuyển trang.
- Xuất Excel kết quả đã lọc (≤ 10.000 dòng theo WRN-TVV-01).

**Exception Paths:**
- Không có kết quả → hiện thông báo INF-TVV-01.
- User chưa login → redirect login (BR-AUTH-01).
- User không có quyền xem đơn vị khác (BR-AUTH-08).
- Session hết hạn trong lúc đang lọc.
- API backend lỗi / timeout.
- Nhập ký tự đặc biệt (SQLi / XSS) vào ô search.
- Khoảng ngày không hợp lệ (từ > đến).

### 2.2 Ambiguities & Assumptions (tự giải quyết)

| # | Ambiguity | Assumption đã áp dụng |
|---|-----------|------------------------|
| Q1 | SRS ghi trạng thái "CHO_THAM_DINH" nhưng tab prototype là "Chờ thẩm định" ứng với DANG_THAM_DINH | Ưu tiên mô tả screen spec (MH-04.1 mục #6): tab "Chờ thẩm định" = DANG_THAM_DINH |
| Q2 | Search case-sensitive hay không? | Case-insensitive, LIKE `%keyword%` trên `ho_ten`, `ma_tvv`, `cmnd_cccd` |
| Q3 | Min length để trigger search? | Không giới hạn; chấp nhận 1 ký tự. Empty = trả tất cả (theo filter khác) |
| Q4 | Multi-select "Lĩnh vực" áp dụng AND hay OR? | OR (khớp ≥ 1 lĩnh vực) — vì 1 TVV có thể có nhiều lĩnh vực |
| Q5 | Validate Từ ngày ≤ Đến ngày? | Có — nếu Từ > Đến thì báo lỗi validation client-side |
| Q6 | Hành vi khi filter thay đổi: auto reload hay chờ click "Tìm kiếm"? | Chờ click "Tìm kiếm" (theo prototype có nút Search riêng) |
| Q7 | Filter persist qua chuyển trang phân trang? | Có — filter giữ nguyên, chỉ offset thay đổi |
| Q8 | Phân quyền dữ liệu BR-AUTH-08 có ảnh hưởng kết quả search? | Có — CB NV cấp Tỉnh chỉ thấy TVV thuộc đơn vị mình + đơn vị con |
| Q9 | Ngày công nhận tương lai (> hôm nay) có hợp lệ để filter? | Cho phép nhập nhưng sẽ trả 0 kết quả vì `ngay_cong_nhan` luôn ≤ hôm nay |
| Q10 | Ký tự đặc biệt (% _ ') trong search? | Phải escape an toàn; kết quả phải literal match, không bị SQLi |
| Q11 | Nút "Xuất Excel" có áp dụng filter hiện tại? | Có — xuất theo filter + tab hiện tại |
| Q12 | Khi chuyển tab, filter bar có reset? | Không — filter bar giữ nguyên, chỉ thêm điều kiện `trang_thai` của tab |

---

## Bước 3 — Decomposition

| Module | Tên module | Mô tả | Dependencies |
|--------|------------|-------|--------------|
| M1 | Tab Navigation | 5 tab trạng thái (Đang HĐ / Tạm dừng / Mới ĐK / Chờ TĐ / Chờ PD) | SM-TVV |
| M2 | Search Box | Ô tìm kiếm theo tên / mã TVV / CMND | API search |
| M3 | Filter — Lĩnh vực | Multi-select danh mục lĩnh vực pháp luật | Danh mục Lĩnh vực |
| M4 | Filter — Địa bàn | Select tỉnh/TP | Danh mục DON_VI |
| M5 | Filter — Tổ chức | Select tổ chức tư vấn | TO_CHUC_TU_VAN |
| M6 | Filter — Ngày công nhận | Date range (từ / đến) | — |
| M7 | Action buttons | Nút "Tìm kiếm" / "Xóa bộ lọc" | M2-M6 |
| M8 | Data Table | Hiển thị 11 cột kết quả | M1-M7 |
| M9 | Pagination | 20/trang mặc định, pageSize, page navigation | BR-DATA-07 |
| M10 | Permission & Security | Xác thực + phân quyền đơn vị | BR-AUTH-01, BR-AUTH-08 |
| M11 | Export Excel | Xuất kết quả đã lọc | M8, WRN-TVV-01 |
| M12 | Error & Edge | INF-TVV-01, API timeout, empty result | — |

---

## Bước 4 — Traceability Matrix

| REQ ID | Module | Nguồn SRS |
|--------|--------|-----------|
| REQ-02-01 | M2 | Input tu_khoa — LIKE ho_ten/ma_tvv/cmnd_cccd |
| REQ-02-02 | M3 | Input linh_vuc_ids[] |
| REQ-02-03 | M4 | Input dia_ban_id |
| REQ-02-04 | M5 | Input to_chuc_id |
| REQ-02-05 | M1 | Input trang_thai (qua tab) |
| REQ-02-06 | M6 | Input tu_ngay / den_ngay |
| REQ-02-07 | M7, M8 | Combine AND — bước xử lý 2 |
| REQ-02-08 | M9 | Phân trang 20/trang — BR-DATA-07 |
| REQ-02-09 | M10 | BR-AUTH-01, BR-AUTH-08 |
| REQ-02-10 | M12 | INF-TVV-01 "Không tìm thấy TVV phù hợp" |
| REQ-02-11 | M8 | Output 10 fields (id, ma_tvv, ho_ten, loai, ten_to_chuc, linh_vuc, trang_thai, ngay_cong_nhan, diem_dg_tb, total) |
| REQ-02-12 | M11 | Max 10.000 dòng — WRN-TVV-01 |

### High-Level Scenarios
- HLS-01: Search đơn với 1 field (keyword / lĩnh vực / địa bàn / tổ chức / ngày).
- HLS-02: Search tổ hợp (AND) nhiều field.
- HLS-03: Filter bằng tab trạng thái.
- HLS-04: Pagination & pageSize.
- HLS-05: Xóa bộ lọc reset về mặc định.
- HLS-06: Không có kết quả (INF-TVV-01).
- HLS-07: Phân quyền dữ liệu cấp đơn vị.
- HLS-08: Input validation (BVA, SQLi, XSS, ký tự đặc biệt, date range).
- HLS-09: Navigation từ kết quả → SCR-IV-03.
- HLS-10: Export Excel theo filter.

---

## Bước 5 — Risk Assessment

| Module | Risk Level | Lý do |
|--------|------------|-------|
| M2 Search Box | **High** | Là trường input free-text, dễ phát sinh SQLi/XSS, ảnh hưởng bảo mật |
| M10 Permission | **High** | Lỗi phân quyền → rò rỉ dữ liệu TVV của đơn vị khác |
| M6 Date Range | **High** | BVA phức tạp, dễ lỗi logic validation |
| M3 Lĩnh vực | Medium | Multi-select, ít biến thể |
| M4 Địa bàn | Medium | Single-select, searchable |
| M5 Tổ chức | Medium | Single-select, searchable |
| M1 Tab Navigation | Medium | Ảnh hưởng UX, trạng thái nghiệp vụ SM-TVV |
| M7 Action buttons | Medium | Tác vụ đơn giản |
| M8 Data Table | Medium | Read-only, hiển thị chính |
| M9 Pagination | Medium | Chuẩn common pattern |
| M11 Export Excel | Medium | Có giới hạn 10.000 dòng |
| M12 Error & Edge | Medium | Tác động UX khi lỗi |

---

## Bước 6 — Test Cases (Chuẩn hóa bảng Markdown)

**Quy ước TC ID:** `LUATDN5_FR-IV-02_TC_[số]`
**Pre-condition chung:** User đã đăng nhập vai trò CB NV đơn vị Cục BTTP, đã mở trang SCR-IV-01 (`danh-sach.html`). Dữ liệu seed gồm ít nhất 86 TVV như hiển thị trong prototype.

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|------------|---------------|------------|-----------------|----------|-----------|
| LUATDN5_FR-IV-02_TC_001 | M1 | Medium | Mặc định tab "Đang hoạt động" được active khi mở trang | User vừa vào SCR-IV-01 | 1. Mở trang danh-sach.html<br>2. Quan sát thanh tab | 1. Trang hiển thị<br>2. Tab "Đang hoạt động" có class `active`, count = 86. URL filter `trang_thai=DANG_HOAT_DONG` | Critical | — |
| LUATDN5_FR-IV-02_TC_002 | M1 | Medium | Click tab "Tạm dừng" lọc trang_thai = TAM_DUNG | Đang ở tab "Đang hoạt động" | 1. Click tab "Tạm dừng" | 1. Tab active chuyển sang "Tạm dừng"<br>2. Bảng chỉ hiển thị TVV có badge "Tạm dừng"<br>3. Tổng = 12 | High | Tab label: "Tạm dừng 12" |
| LUATDN5_FR-IV-02_TC_003 | M1 | High | Click tab "Mới đăng ký" lọc IN (MOI_DANG_KY, YEU_CAU_BO_SUNG) | — | 1. Click tab "Mới đăng ký" | 1. Bảng hiển thị TVV có trạng thái MOI_DANG_KY hoặc YEU_CAU_BO_SUNG<br>2. Badge đếm 8 có màu đỏ | High | count = 8 |
| LUATDN5_FR-IV-02_TC_004 | M1 | High | Click tab "Chờ thẩm định" lọc DANG_THAM_DINH | — | 1. Click tab "Chờ thẩm định" | 1. Bảng chỉ chứa trang_thai = DANG_THAM_DINH<br>2. Count = 5 | High | — |
| LUATDN5_FR-IV-02_TC_005 | M1 | High | Click tab "Chờ phê duyệt" lọc CHO_PHE_DUYET | — | 1. Click tab "Chờ phê duyệt" | 1. Bảng chỉ chứa trang_thai = CHO_PHE_DUYET<br>2. Count = 3 | High | — |
| LUATDN5_FR-IV-02_TC_006 | M1 | Medium | Badge đỏ tab "Mới đăng ký" chỉ hiện khi count > 0 | DB có 8 TVV MOI_DANG_KY | 1. Quan sát badge đếm tab "Mới đăng ký"<br>2. Soft-delete tất cả 8 bản ghi<br>3. Reload | 1. Badge nền đỏ với số 8<br>2-3. Badge chuyển sang nền xám hoặc ẩn, count = 0 | Medium | Test DB manipulation |
| LUATDN5_FR-IV-02_TC_007 | M1 | Medium | Filter bar vẫn giữ giá trị khi chuyển tab | Đã nhập từ khóa "Bích" + lĩnh vực "Thuế" | 1. Quan sát filter bar<br>2. Click tab "Tạm dừng" | 1. Ô search = "Bích", lĩnh vực = "Thuế"<br>2. Chuyển tab, filter vẫn giữ + áp dụng thêm điều kiện trang_thai = TAM_DUNG (AND) | Medium | keyword="Bích", lĩnh vực="Thuế" |
| LUATDN5_FR-IV-02_TC_008 | M2 | High | Search theo Họ tên đầy đủ (exact match) | Tồn tại TVV "TS. Phạm Ngọc Bích" | 1. Nhập "Phạm Ngọc Bích" vào ô search<br>2. Click "Tìm kiếm" | 1-2. Bảng hiển thị đúng 1 dòng với TVV-BTP-001, họ tên "TS. Phạm Ngọc Bích" | Critical | "Phạm Ngọc Bích" |
| LUATDN5_FR-IV-02_TC_009 | M2 | High | Search theo Mã TVV chính xác | Tồn tại TVV-HNI-003 | 1. Nhập "TVV-HNI-003"<br>2. Click "Tìm kiếm" | 1-2. Bảng hiển thị đúng 1 dòng LS. Nguyễn Văn An | Critical | "TVV-HNI-003" |
| LUATDN5_FR-IV-02_TC_010 | M2 | High | Search theo CMND/CCCD 12 số | TVV có CMND 001085012345 | 1. Nhập "001085012345"<br>2. Click "Tìm kiếm" | 1-2. Bảng trả về Phạm Ngọc Bích | Critical | "001085012345" |
| LUATDN5_FR-IV-02_TC_011 | M2 | High | Search một phần họ tên (LIKE %...%) | TVV "Lê Thị Hoa" tồn tại | 1. Nhập "Hoa"<br>2. Click "Tìm kiếm" | 1-2. Bảng trả tất cả TVV chứa "Hoa" trong họ tên, gồm "PGS.TS. Lê Thị Hoa" | High | "Hoa" |
| LUATDN5_FR-IV-02_TC_012 | M2 | High | Search case-insensitive | TVV "Phạm Ngọc Bích" | 1. Nhập "phạm ngọc bích"<br>2. Click "Tìm kiếm" | 1-2. Vẫn tìm được "Phạm Ngọc Bích" | High | lower case "phạm ngọc bích" |
| LUATDN5_FR-IV-02_TC_013 | M2 | High | Search có diacritics/không dấu khác nhau | TVV "Phạm Ngọc Bích" | 1. Nhập "Pham Ngoc Bich" (không dấu)<br>2. Click "Tìm kiếm" | 1-2. Tùy cấu hình: Nếu hệ thống normalize Unicode thì tìm thấy; nếu không thì trả 0 kết quả với INF-TVV-01. (Assumption: không normalize → 0 kết quả) | Medium | "Pham Ngoc Bich" |
| LUATDN5_FR-IV-02_TC_014 | M2 | Medium | Search trim khoảng trắng đầu/cuối | — | 1. Nhập "  Bích  " (2 space trước, 2 sau)<br>2. Click "Tìm kiếm" | 1-2. Trim về "Bích", trả kết quả đúng | Medium | "  Bích  " |
| LUATDN5_FR-IV-02_TC_015 | M2 | Medium | Search rỗng → trả toàn bộ dữ liệu của tab hiện tại | Đang ở tab "Đang hoạt động" | 1. Xóa ô search<br>2. Click "Tìm kiếm" | 1-2. Bảng trả 86 TVV đang hoạt động, phân trang 20/trang | High | "" |
| LUATDN5_FR-IV-02_TC_016 | M2 | Medium | Search chỉ chứa khoảng trắng | — | 1. Nhập "     " (5 space)<br>2. Click "Tìm kiếm" | 1-2. Trim → rỗng → trả toàn bộ dữ liệu tab | Medium | "     " |
| LUATDN5_FR-IV-02_TC_017 | M2 | High | BVA — Search string độ dài 1 ký tự | — | 1. Nhập "a"<br>2. Click "Tìm kiếm" | 1-2. Chấp nhận, trả tất cả TVV chứa "a" | Medium | "a" |
| LUATDN5_FR-IV-02_TC_018 | M2 | High | BVA — Search string độ dài 200 ký tự (max) | — | 1. Nhập chuỗi 200 ký tự "a"×200<br>2. Click "Tìm kiếm" | 1-2. Chấp nhận, trả 0 kết quả + INF-TVV-01 | Medium | "a" × 200 |
| LUATDN5_FR-IV-02_TC_019 | M2 | High | BVA — Search string 201 ký tự (vượt max) | Max length 200 | 1. Paste chuỗi 201 ký tự | 1. Input tự cắt còn 200 HOẶC hiện validation message "Tối đa 200 ký tự" | Medium | "a" × 201 |
| LUATDN5_FR-IV-02_TC_020 | M2 | **High** | Security — SQL Injection payload | — | 1. Nhập `' OR '1'='1`<br>2. Click "Tìm kiếm" | 1-2. KHÔNG trả tất cả bản ghi; chuỗi được parameterized, LIKE literal → 0 kết quả hoặc match chuỗi literal. AUDIT_LOG ghi nhận | Critical | `' OR '1'='1` |
| LUATDN5_FR-IV-02_TC_021 | M2 | **High** | Security — SQL Injection dạng UNION | — | 1. Nhập `' UNION SELECT * FROM users --`<br>2. Click "Tìm kiếm" | 1-2. Không leak dữ liệu user; kết quả 0 match hoặc literal match | Critical | `' UNION SELECT * FROM users --` |
| LUATDN5_FR-IV-02_TC_022 | M2 | **High** | Security — XSS payload | — | 1. Nhập `<script>alert('xss')</script>`<br>2. Click "Tìm kiếm"<br>3. Quan sát bảng | 1-2. 0 kết quả + INF-TVV-01<br>3. Chuỗi hiển thị lại trên search box dưới dạng text (escaped), KHÔNG execute alert | Critical | `<script>alert('xss')</script>` |
| LUATDN5_FR-IV-02_TC_023 | M2 | Medium | Ký tự wildcard LIKE (% _) phải được escape | TVV "ABC_123" nếu có | 1. Nhập "%"<br>2. Click "Tìm kiếm" | 1-2. Trả các TVV chứa literal ký tự "%" (thường là 0), KHÔNG trả tất cả | Medium | "%" |
| LUATDN5_FR-IV-02_TC_024 | M3 | Medium | Lọc theo 1 lĩnh vực "Thuế" | — | 1. Chọn lĩnh vực = "Thuế"<br>2. Click "Tìm kiếm" | 1-2. Chỉ trả TVV có ít nhất 1 lĩnh vực = "Thuế" (TVV-BTP-001, TVV-HCM-012) | High | lĩnh vực="Thuế" |
| LUATDN5_FR-IV-02_TC_025 | M3 | Medium | Multi-select 2 lĩnh vực (OR logic) | — | 1. Chọn lĩnh vực = "Thuế" + "Đất đai"<br>2. Click "Tìm kiếm" | 1-2. Trả tất cả TVV có ít nhất 1 trong 2 lĩnh vực. Lê Thị Hoa (Đất đai) + Phạm Ngọc Bích (Thuế) đều có trong kết quả | High | ["Thuế","Đất đai"] |
| LUATDN5_FR-IV-02_TC_026 | M3 | Medium | Chọn "Tất cả" lĩnh vực không lọc | — | 1. Chọn option "Tất cả"<br>2. Click "Tìm kiếm" | 1-2. Trả toàn bộ TVV của tab hiện tại | Medium | "Tất cả" |
| LUATDN5_FR-IV-02_TC_027 | M4 | Medium | Lọc theo địa bàn "Hà Nội" | — | 1. Chọn địa bàn = "Hà Nội"<br>2. Click "Tìm kiếm" | 1-2. Chỉ trả TVV thuộc địa bàn Hà Nội | High | "Hà Nội" |
| LUATDN5_FR-IV-02_TC_028 | M5 | Medium | Lọc theo tổ chức "Cục BTTP — BTP" | — | 1. Chọn tổ chức = "Cục BTTP — BTP"<br>2. Click "Tìm kiếm" | 1-2. Chỉ trả TVV thuộc tổ chức này (TVV-BTP-001) | High | "Cục BTTP — BTP" |
| LUATDN5_FR-IV-02_TC_029 | M5 | Medium | Danh mục tổ chức chỉ chứa tổ chức đang hoạt động | Có 1 tổ chức bị `is_deleted=1` | 1. Click dropdown "Tổ chức" | 1. Không xuất hiện tổ chức đã soft-delete (BR-DATA-01) | Medium | Tổ chức bị xóa không hiển thị |
| LUATDN5_FR-IV-02_TC_030 | M6 | **High** | BVA — Từ ngày = Đến ngày (cùng 1 ngày) | TVV công nhận 15/03/2024 | 1. Từ ngày = 15/03/2024, Đến ngày = 15/03/2024<br>2. Click "Tìm kiếm" | 1-2. Bảng hiển thị TVV-BTP-001 (TS. Phạm Ngọc Bích) | High | 15/03/2024 — 15/03/2024 |
| LUATDN5_FR-IV-02_TC_031 | M6 | **High** | Khoảng ngày hợp lệ (Từ < Đến) | — | 1. Từ = 01/01/2022, Đến = 31/12/2024<br>2. Click "Tìm kiếm" | 1-2. Trả tất cả TVV có `ngay_cong_nhan` ∈ [2022-01-01, 2024-12-31] | High | 01/01/2022 — 31/12/2024 |
| LUATDN5_FR-IV-02_TC_032 | M6 | **High** | Validation — Từ ngày > Đến ngày | — | 1. Từ = 31/12/2024, Đến = 01/01/2022<br>2. Click "Tìm kiếm" | 1. Hiện thông báo validation "Từ ngày phải ≤ Đến ngày"<br>2. Không gọi API search | Critical | 31/12/2024 — 01/01/2022 |
| LUATDN5_FR-IV-02_TC_033 | M6 | High | Chỉ nhập Từ ngày (bỏ trống Đến ngày) | — | 1. Từ = 01/01/2024, Đến = rỗng<br>2. Click "Tìm kiếm" | 1-2. Lọc TVV có `ngay_cong_nhan` ≥ 01/01/2024 | High | Từ=01/01/2024 |
| LUATDN5_FR-IV-02_TC_034 | M6 | High | Chỉ nhập Đến ngày | — | 1. Từ = rỗng, Đến = 31/12/2023<br>2. Click "Tìm kiếm" | 1-2. Lọc TVV có `ngay_cong_nhan` ≤ 31/12/2023 | High | Đến=31/12/2023 |
| LUATDN5_FR-IV-02_TC_035 | M6 | Medium | Ngày tương lai | Hôm nay = 20/04/2026 | 1. Từ = 01/01/2027, Đến = 31/12/2027<br>2. Click "Tìm kiếm" | 1-2. Trả 0 kết quả + INF-TVV-01 (TVV chưa được công nhận trong tương lai) | Medium | 01/01/2027 — 31/12/2027 |
| LUATDN5_FR-IV-02_TC_036 | M6 | Medium | Ngày biên đầu/cuối BVA | TVV có ngay_cong_nhan = 15/03/2024 | 1. Case A: Từ=15/03/2024, Đến=15/03/2024<br>2. Case B: Từ=16/03/2024, Đến=20/03/2024<br>3. Case C: Từ=14/03/2024, Đến=14/03/2024 | 1. Case A: tìm thấy TVV đó<br>2. Case B: không tìm thấy (TVV ngoài khoảng)<br>3. Case C: không tìm thấy | High | Ngày biên 14/15/16 |
| LUATDN5_FR-IV-02_TC_037 | M7 | Medium | Click "Tìm kiếm" reload bảng theo bộ lọc | Đã nhập keyword="Hoa" | 1. Click nút "Tìm kiếm" | 1. Bảng reload, hiển thị TVV khớp "Hoa" | Critical | keyword="Hoa" |
| LUATDN5_FR-IV-02_TC_038 | M7 | Medium | Click "↻ Xóa bộ lọc" reset toàn bộ filter | Đã nhập 4 filter | 1. Bấm "↻ Xóa bộ lọc" | 1. Ô search, lĩnh vực, địa bàn, tổ chức, từ/đến ngày reset về "Tất cả"/rỗng<br>2. Bảng reload theo tab hiện tại, không còn filter | High | — |
| LUATDN5_FR-IV-02_TC_039 | M7 | Medium | "Xóa bộ lọc" không reset tab đang active | Đang ở tab "Tạm dừng", có filter | 1. Bấm "↻ Xóa bộ lọc" | 1. Vẫn ở tab "Tạm dừng"<br>2. Bảng hiển thị 12 TVV tạm dừng, không filter thêm | Medium | Tab: Tạm dừng |
| LUATDN5_FR-IV-02_TC_040 | M7, M11 | **High** | Combine 6 filter + search + tab (AND logic) | — | 1. Tab "Đang hoạt động"<br>2. keyword="Bích", lĩnh vực="Thuế", địa bàn="Hà Nội", tổ chức="Cục BTTP — BTP", Từ=01/01/2024, Đến=31/12/2024<br>3. Click "Tìm kiếm" | 1-3. Chỉ trả TVV thỏa TẤT CẢ điều kiện → TVV-BTP-001 (Phạm Ngọc Bích) | Critical | 6 filter đồng thời |
| LUATDN5_FR-IV-02_TC_041 | M12 | Medium | Không có kết quả — hiển thị INF-TVV-01 | — | 1. Nhập keyword="ZZZZZZ"<br>2. Click "Tìm kiếm" | 1-2. Bảng trống, hiển thị thông báo "Không tìm thấy TVV phù hợp" | High | "ZZZZZZ" |
| LUATDN5_FR-IV-02_TC_042 | M8 | Medium | Bảng hiển thị đủ 11 cột theo spec | Có kết quả | 1. Quan sát header bảng | 1. 11 cột: Checkbox, Ảnh, Mã TVV, Họ tên, Loại, Lĩnh vực, Tổ chức, Điểm đánh giá, Trạng thái, Ngày công nhận, Hành động | Critical | — |
| LUATDN5_FR-IV-02_TC_043 | M8 | Medium | Badge "Loại" có màu đúng theo 3 role | Có đủ TVV/CG/NHT | 1. Tìm TVV loại "Tư vấn viên"<br>2. Tìm "Chuyên gia"<br>3. Tìm "Người hỗ trợ" | 1. Badge xanh dương (#DBEAFE / #1D4ED8)<br>2. Badge tím (#F3E8FF / #7C3AED)<br>3. Badge xanh lá (#DCFCE7 / #166534) | Medium | 3 loại vai trò |
| LUATDN5_FR-IV-02_TC_044 | M8 | Medium | Badge "Trạng thái" đúng màu theo SM-TVV | — | 1. Quan sát badge trạng thái từng dòng | 1. DANG_HOAT_DONG=xanh lá, TAM_DUNG=xám, MOI_DANG_KY=xám, DANG_THAM_DINH=vàng nhạt, YEU_CAU_BO_SUNG=cam, CHO_PHE_DUYET=vàng, VO_HIEU_HOA=đen, TU_CHOI=đỏ | Medium | 8 trạng thái |
| LUATDN5_FR-IV-02_TC_045 | M8 | Medium | Cột "Điểm đánh giá" hiện "—" khi chưa có đánh giá | TVV mới chưa có `diem_danh_gia_tb` | 1. Tạo TVV mới, chưa đánh giá<br>2. Search thấy dòng đó | 1-2. Cột "Điểm đánh giá" hiển thị "—" | Medium | diem_danh_gia_tb = null |
| LUATDN5_FR-IV-02_TC_046 | M8 | Medium | Cột "Ngày công nhận" hiện "—" khi null | TVV chưa được công nhận (MOI_DANG_KY) | 1. Tab "Mới đăng ký"<br>2. Quan sát cột Ngày công nhận | 1-2. Hiển thị "—" (null date) | Medium | ngay_cong_nhan = null |
| LUATDN5_FR-IV-02_TC_047 | M8 | Medium | Cột "Lĩnh vực" giới hạn 3 tag + "+N" | TVV có 5 lĩnh vực | 1. Tìm TVV có 5 lĩnh vực<br>2. Quan sát cột Lĩnh vực | 1-2. Hiển thị 3 tag đầu + tag "+2" | Medium | lĩnh vực = 5 items |
| LUATDN5_FR-IV-02_TC_048 | M8 | High | Click Họ tên điều hướng sang chi-tiet.html | Dòng TVV-BTP-001 | 1. Click link họ tên "TS. Phạm Ngọc Bích" | 1. Navigate sang `chi-tiet.html` với TVV-BTP-001 được load ở SCR-IV-03 | Critical | TVV-BTP-001 |
| LUATDN5_FR-IV-02_TC_049 | M8 | High | Click nút "Xem" điều hướng chi tiết | — | 1. Click action-btn "Xem" ở 1 dòng bất kỳ | 1. Navigate sang `chi-tiet.html` của TVV đó | Critical | — |
| LUATDN5_FR-IV-02_TC_050 | M8 | Medium | Nút "Sửa" ẩn khi TVV trạng thái VO_HIEU_HOA | TVV có trạng thái VO_HIEU_HOA | 1. Tab hoặc search để hiện TVV đã vô hiệu hóa<br>2. Quan sát cột Hành động | 1-2. Chỉ hiển thị nút "Xem", KHÔNG hiển thị nút "Sửa" | Medium | trang_thai = VO_HIEU_HOA |
| LUATDN5_FR-IV-02_TC_051 | M9 | Medium | Phân trang mặc định 20/trang | Có 86 bản ghi | 1. Mở tab "Đang hoạt động" | 1. Bảng hiển thị tối đa 20 dòng<br>2. Info text = "Hiển thị 1-20 / 86 kết quả"<br>3. 5 nút trang: 1 (active), 2, …, 5 | High | 86 records |
| LUATDN5_FR-IV-02_TC_052 | M9 | Medium | Chuyển pageSize 50 | — | 1. Dropdown pageSize chọn "50"<br>2. Quan sát bảng | 1-2. Reload, hiển thị 50 dòng, info "Hiển thị 1-50 / 86 kết quả" | Medium | pageSize = 50 |
| LUATDN5_FR-IV-02_TC_053 | M9 | Medium | Chuyển sang trang 2 | — | 1. Bấm nút trang "2"<br>2. Quan sát bảng | 1-2. Trang 2 active, hiển thị dòng 21-40, nút ‹ active, nút › active | High | page=2 |
| LUATDN5_FR-IV-02_TC_054 | M9 | Medium | Nút ‹ disable ở trang 1 | Đang ở page 1 | 1. Quan sát nút prev "‹" | 1. Nút disabled | Medium | page=1 |
| LUATDN5_FR-IV-02_TC_055 | M9 | Medium | Nút › disable ở trang cuối | Có 86 record, pageSize=20, page=5 | 1. Nhảy tới trang cuối<br>2. Quan sát nút next "›" | 1-2. Nút disabled, hiển thị dòng 81-86 (6 dòng) | Medium | page=5 |
| LUATDN5_FR-IV-02_TC_056 | M9 | Medium | Thay đổi filter reset về trang 1 | Đang ở page 3 | 1. Click tab "Tạm dừng" | 1. Reset về page 1 tab Tạm dừng | Medium | — |
| LUATDN5_FR-IV-02_TC_057 | M9 | Medium | Filter giữ nguyên khi phân trang | keyword="Văn" có 40 kết quả, pageSize=20 | 1. Nhập keyword="Văn" + Tìm kiếm<br>2. Click page 2 | 1. Trang 1 hiển thị kết quả<br>2. Trang 2 vẫn filter keyword="Văn", hiển thị dòng 21-40 | High | keyword="Văn" |
| LUATDN5_FR-IV-02_TC_058 | M10 | **Critical** | Yêu cầu xác thực (BR-AUTH-01) | User chưa login | 1. Truy cập URL `/tu-van-vien/danh-sach.html` không session | 1. Redirect sang trang login | Critical | — |
| LUATDN5_FR-IV-02_TC_059 | M10 | **Critical** | BR-AUTH-08 — CB NV Tỉnh A chỉ thấy TVV đơn vị mình | CB NV Hà Nội, DB có TVV ở TP.HCM | 1. Login CB NV Hà Nội<br>2. Search empty, tab "Đang hoạt động" | 1-2. Bảng chỉ hiển thị TVV thuộc đơn vị Hà Nội + con cháu. KHÔNG hiển thị TVV-HCM-012 | Critical | Role=CB_NV_HNI |
| LUATDN5_FR-IV-02_TC_060 | M10 | High | CB PD cấp Trung ương thấy toàn quốc | CB PD TW | 1. Login CB_PD_TW<br>2. Search empty | 1-2. Hiển thị toàn bộ TVV các tỉnh | High | Role=CB_PD_TW |
| LUATDN5_FR-IV-02_TC_061 | M10 | High | Session timeout khi đang search | Token sắp hết hạn | 1. Chờ session hết hạn<br>2. Nhập keyword và click "Tìm kiếm" | 1-2. API trả 401 → redirect login, giữ URL return | High | Session expired |
| LUATDN5_FR-IV-02_TC_062 | M11 | Medium | Xuất Excel theo filter hiện tại | keyword="Bích" trả 1 record | 1. Nhập keyword="Bích" + Tìm kiếm<br>2. Click "Xuất Excel" | 1-2. File Excel tải về chứa đúng 1 dòng TVV Bích, đầy đủ 10 cột output | High | keyword="Bích" |
| LUATDN5_FR-IV-02_TC_063 | M11 | High | Giới hạn Export 10.000 dòng (WRN-TVV-01) | DB có 10.001 TVV thỏa filter | 1. Không nhập filter<br>2. Click "Xuất Excel" | 1-2. Hiện warning WRN-TVV-01 "Vượt quá 10.000 dòng, vui lòng thu hẹp bộ lọc", KHÔNG tạo file | Critical | ≥ 10.001 records |
| LUATDN5_FR-IV-02_TC_064 | M11 | Medium | Xuất Excel khi không có kết quả | keyword="ZZZ" → 0 kết quả | 1. Click "Xuất Excel" | 1. Hiện thông báo "Không có dữ liệu để xuất" hoặc disable nút Xuất | Medium | 0 records |
| LUATDN5_FR-IV-02_TC_065 | M12 | Medium | API timeout hiển thị lỗi user-friendly | Backend bị chậm > 30s | 1. Click "Tìm kiếm"<br>2. Chờ timeout | 1-2. Hiện thông báo "Hệ thống đang bận, vui lòng thử lại sau", giữ bộ lọc | Medium | API timeout |
| LUATDN5_FR-IV-02_TC_066 | M12 | Medium | Nhập ký tự Unicode tiếng Việt có dấu | TVV "Phạm Ngọc Bích" | 1. Nhập "Bích" (có dấu sắc)<br>2. Click "Tìm kiếm" | 1-2. Tìm thấy TVV-BTP-001 | High | "Bích" |
| LUATDN5_FR-IV-02_TC_067 | M12 | Medium | Hiệu năng — 10.000 bản ghi, search < 3s | DB load 10.000 TVV | 1. Bấm "Tìm kiếm" không filter<br>2. Đo response time | 1-2. Response < 3s, phân trang hoạt động bình thường | Medium | 10.000 records |
| LUATDN5_FR-IV-02_TC_068 | M2, M3 | High | Decision Table — Keyword + lĩnh vực | — | 1. keyword="Bích", lĩnh vực="Lao động"<br>2. keyword="Bích", lĩnh vực="Thuế" | 1. 0 kết quả (Bích không có lĩnh vực Lao động)<br>2. 1 kết quả TVV-BTP-001 | High | AND combinations |
| LUATDN5_FR-IV-02_TC_069 | M1, M6 | Medium | State Transition — Tab "Chờ thẩm định" + filter ngày | TVV A: MOI_DANG_KY → DANG_THAM_DINH hôm nay | 1. Tab "Chờ thẩm định"<br>2. Từ=hôm nay, Đến=hôm nay<br>3. Click "Tìm kiếm" | 1-3. Nếu spec filter theo `ngay_cong_nhan` thì TVV A KHÔNG xuất hiện (chưa công nhận). Kết quả 0 + INF-TVV-01 | Medium | TVV chưa DANG_HOAT_DONG |
| LUATDN5_FR-IV-02_TC_070 | M2 | High | Ký tự SQL LIKE metachar "_" không match bất kỳ | Không có TVV nào chứa literal "_" | 1. Nhập "_"<br>2. Click "Tìm kiếm" | 1-2. Trả 0 kết quả (phải escape, không match 1 ký tự bất kỳ) | High | "_" |

---

## Tổng kết

- **Tổng số TC:** 70
- **Phân bổ theo Risk:** Critical/High = 38 TC (54%) · Medium = 32 TC (46%)
- **Phân bổ theo Module:** M1 (7) · M2 (16) · M3 (3) · M4 (1) · M5 (2) · M6 (7) · M7 (4) · M8 (9) · M9 (7) · M10 (4) · M11 (3) · M12 (3) · Combined (4)
- **Kỹ thuật áp dụng:** Equivalence Partitioning (search length, date), Boundary Value Analysis (max 200 char, ngày biên, trang đầu/cuối), Decision Table (tổ hợp filter AND), State Transition (tab × SM-TVV × ngày công nhận), Security Testing (SQLi, XSS, escape wildcard).
- **Traceability:** 100% REQ-02-01 → REQ-02-12 đã được phủ ≥ 1 TC.

## Ambiguities cần PO/BA xác nhận sau này

Những assumption đã được ghi trong Bước 2 (Q1–Q12), nhóm ưu tiên cao cần xác nhận:

1. **Q4 (Multi-select lĩnh vực AND/OR)** → Nếu là AND thì TC_025 phải đổi expected sang 0 kết quả.
2. **Q8 (Phân quyền BR-AUTH-08 cấp Xã/Huyện)** → Chi tiết scope cần spec rõ (cha-con đơn vị).
3. **Q10 (Wildcard escape %, _)** → Cần xác nhận mức độ strict khi search.
4. **Q6 (Auto-search vs click Tìm kiếm)** → Nếu auto-search on change thì TC_037, TC_057 cần cập nhật.
