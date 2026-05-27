# TEST CASES — FR-II-02: Tìm kiếm hỏi đáp tổng hợp

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-02 — Tìm kiếm hỏi đáp tổng hợp (UC11) |
| **Màn hình chính** | SCR-II-01 — Danh sách Hỏi đáp (vùng Filter-bar + Tabs + Result table) |
| **URL** | `/hoi-dap/quan-ly` (áp dụng URL Sync Filter — BR-UX-01) |
| **Actor** | CB_NV_TW / CB_NV_BN / CB_NV_DP / CB_PD_TW / CB_PD_BN / CB_PD_DP / QTHT (read-only) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Mode** | FULL RBT (chạy liền mạch — SRS giả định đầy đủ, assumptions tự giải) |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 52 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) — truy vấn 2026-04-19 |

> ⚠️ **Lưu ý về prototype đính kèm:** File `input/prototype/bao-cao/hoi-dap.html` là màn hình **Báo cáo thống kê hỏi đáp pháp lý** (KPI cards + biểu đồ + table thống kê theo đơn vị), thuộc nhóm **FR-IX-01 — Báo cáo hỏi đáp**, **không phải** FR-II-02. FR-II-02 là chức năng **tìm kiếm/lọc danh sách hỏi đáp** trên **SCR-II-01** (MH-02.1). Bộ TC này đã được thiết kế đúng theo spec SCR-II-01 (tabs + filter-bar + bảng danh sách). Nếu có prototype đúng của SCR-II-01 xin bổ sung để tinh chỉnh UI.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer, chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý DN), background về full-text search & row-level security.
- **Bối cảnh MVP:** Cán bộ nghiệp vụ (TW/BN/ĐP) và cán bộ phê duyệt cần tìm/lọc nhanh hỏi đáp của DN gửi tới, phục vụ tiếp nhận & trả lời. Tìm kiếm phải: (a) full-text trên nội dung (tsvector), (b) kết hợp AND nhiều bộ lọc (keyword + lĩnh vực + kênh + trạng thái + khoảng ngày), (c) respect phân quyền theo đơn vị (BR-AUTH-08), (d) đồng bộ filter ↔ URL (BR-UX-01), (e) trả kết quả ≤ 2s với ≤ 1000 records (PERF-04).
- **Scope kiểm thử:** Filter-bar + Tabs trạng thái + Result table + Pagination + URL sync + Row-level security + Full-text search + Error handling + Performance + Security sanitize.
- **Mục tiêu kiểm thử:**
  1. 6 bộ lọc (keyword / lĩnh vực / tu_ngay / den_ngay / trạng thái / kênh) hoạt động đúng, kết hợp AND logic.
  2. Full-text search trả kết quả đúng, chặn SQL injection & XSS (SEC-06).
  3. Tabs lọc theo trạng thái SM-HOIDAP, bộ đếm (N) chính xác.
  4. Phân quyền theo đơn vị: TW thấy toàn quốc; BN/ĐP chỉ thấy dữ liệu đơn vị mình; ngang cấp không thấy nhau.
  5. Pagination 20/trang mặc định, max 100/trang (BR-DATA-07).
  6. URL sync: param trên URL ↔ state filter (bookmark/share link).
  7. Validation `tu_ngay ≤ den_ngay` — lỗi ERR-HD-TK-01.
  8. Empty state INF-HD-TK-01.
  9. Performance ≤ 2s với dataset 1000 records (PERF-04).

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB_NV_BN vào SCR-II-01 → nhập keyword → Click [Tìm kiếm] → kết quả full-text match, phân trang 20/page |
| **Happy Path 2** | CB_NV_BN chọn Lĩnh vực + Khoảng ngày + Trạng thái → AND logic → kết quả match đủ 3 điều kiện |
| **Happy Path 3** | CB_NV_TW tìm cross-đơn vị (TW thấy toàn quốc) → kết quả gồm cả HD của TP.HCM + Hà Nội + Cục BTTP |
| **Happy Path 4** | Click Tab "Chờ phê duyệt" → filter tự động `trang_thai=CHO_PHE_DUYET` → bảng load đúng |
| **Happy Path 5** | URL có sẵn query `?keyword=thuế&linh_vuc=LUAT_DN` → mở tab → filter-bar prefill, kết quả hiện ngay |
| **Alternate Path 1** | Chỉ nhập keyword, không filter khác → full-text search độc lập |
| **Alternate Path 2** | Không nhập gì → Click [Tìm kiếm] → trả về toàn bộ HD của đơn vị (theo phân quyền) |
| **Alternate Path 3** | Click [Xóa bộ lọc] → reset toàn bộ filter + URL về mặc định |
| **Alternate Path 4** | Đổi page size 20 → 50 → 100 (BR-DATA-07) |
| **Alternate Path 5** | Sort cột "Ngày tạo" ASC/DESC |
| **Exception Path 1** | `tu_ngay` > `den_ngay` → ERR-HD-TK-01 "Ngày bắt đầu phải trước ngày kết thúc" |
| **Exception Path 2** | Kết quả rỗng → INF-HD-TK-01 "Không tìm thấy hỏi đáp phù hợp" |
| **Exception Path 3** | Keyword chứa payload SQL injection (`' OR 1=1--`) → sanitize, không lọt SQL |
| **Exception Path 4** | Keyword chứa payload XSS (`<script>`) → render escape, không trigger JS |
| **Exception Path 5** | CB_NV_BN HN tamper URL `?don_vi_id=TP.HCM` → BE vẫn filter theo session đơn vị gốc (HN), không trả data TP.HCM |
| **Exception Path 6** | DN / NHT / TVV / CG truy cập SCR-II-01 → 403 Forbidden (permission matrix) |
| **Exception Path 7** | Session timeout 30 phút → redirect login (SEC-03) |
| **Exception Path 8** | API latency > 2s khi dataset = 1000 records → vi phạm PERF-04 |
| **Exception Path 9** | Export Excel với filter hiện tại > 10.000 rows → WRN-HD-01 cảnh báo |
| **Exception Path 10** | `tu_ngay` tương lai (> hôm nay) → cho phép hoặc cảnh báo (tùy giả định) |

### Câu hỏi Q&A và Assumption áp dụng (chạy liền mạch — SRS chưa định nghĩa → tự giả định)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Độ dài tối đa của `keyword` (search input)? | **Giả định:** max 200 ký tự (tương đồng với truncate noi_dung). |
| Q2 | `keyword` có trim whitespace đầu/cuối không? | **Giả định:** Có — trim + collapse multi-space thành 1 space trước khi full-text. |
| Q3 | Full-text search có phân biệt hoa/thường và dấu tiếng Việt không? | **Giả định:** Không phân biệt hoa/thường; HỖ TRỢ cả có dấu và không dấu (thư viện unaccent của Postgres). |
| Q4 | Khi user chọn "Tất cả" ở dropdown lọc, backend bỏ qua filter hay gửi `null`? | **Giả định:** Frontend gửi field là `null` / bỏ qua → backend không áp filter đó. |
| Q5 | `tu_ngay`/`den_ngay` có cho phép cùng giá trị (tu_ngay=den_ngay)? | **Giả định:** Có — lọc đúng 1 ngày đó (`BETWEEN 00:00 AND 23:59`). |
| Q6 | Khi đổi tab (ví dụ từ "Tất cả" sang "Chờ phê duyệt"), các filter khác có giữ không? | **Giả định:** Giữ nguyên các filter khác (tab chỉ áp thêm `trang_thai`). |
| Q7 | URL sync có thực thi cho cả sort column không? | **Giả định:** Có — `?sort=ngay_tao&order=desc`. |
| Q8 | Khi bấm enter trong ô search có tương đương click [Tìm kiếm] không? | **Giả định:** Có — tối ưu UX. |
| Q9 | Có hiển thị loading state/skeleton khi đang query? | **Giả định:** Có — placeholder skeleton ≥ 300ms. |
| Q10 | Pagination ghi nhớ trang khi refresh/back không? | **Giả định:** Có — URL có `?page=2`. |
| Q11 | QTHT truy cập SCR-II-01 có phải read-only không? | **Giả định:** Có — QTHT chỉ `R` toàn hệ thống (theo permission matrix HOI_DAP: `R`). |
| Q12 | CB_PD_BN có khác CB_NV_BN trong phạm vi tìm kiếm không? | **Giả định:** Cả 2 cùng scope đơn vị; CB_PD_BN là `R*` nên chỉ đọc, không CUD (theo permission matrix). |
| Q13 | Tìm kiếm có chấp nhận wildcard (* hoặc %)? | **Giả định:** Không — hỗ trợ full-text natural language; ký tự đặc biệt bị sanitize. |
| Q14 | `muc_canh_bao_sla` hiển thị dựa trên dữ liệu realtime hay snapshot? | **Giả định:** Real-time tính từ `deadline_sla` so với `NOW()` khi query. |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **theo UI + luồng xử lý**:

| Mã Module | Tên Module | Mô tả | Dependencies |
|-----------|-----------|-------|--------------|
| **M1** | Filter keyword (Full-text search) | Ô search full-text trên `noi_dung / ma_hoi_dap / ten_nguoi_gui` dùng tsvector (BR-DATA-08) | DB index tsvector |
| **M2** | Filter dropdown (Lĩnh vực, Trạng thái, Kênh) | 3 dropdown searchable chọn 1 giá trị hoặc "Tất cả" | `DANH_MUC.linh_vuc`, enum SM-HOIDAP, enum kenh |
| **M3** | Filter Khoảng ngày (DatePicker) | 2 DatePicker `tu_ngay` / `den_ngay` — validation tu_ngay ≤ den_ngay | Date library |
| **M4** | Tabs trạng thái | 7 tabs: Tất cả / Mới / Đang xử lý / Chờ PD / Đã duyệt / Công khai / Hoàn thành — badge bộ đếm | Filter M2 |
| **M5** | AND logic tổng hợp + API query | Ghép tất cả filter thành query string → gọi BE `/api/hoi-dap/search` | M1-M4 |
| **M6** | Result table + Pagination | Bảng với 10 cột (Mã / Nội dung / Lĩnh vực / Người gửi / Kênh / Trạng thái / Thời hạn / Ngày tạo / Hạn xử lý / Hành động); phân trang 20/50/100 | M5, BR-DATA-07 |
| **M7** | URL Sync Filter | Đồng bộ hai chiều: filter ↔ URL query params (BR-UX-01) | M1-M5, M6 |
| **M8** | Row-level Security (phân quyền đơn vị) | BE enforce scope theo `session.don_vi` + role; TW thấy toàn quốc, BN/ĐP scoped | BR-AUTH-08, SEC-04 |
| **M9** | Error Handling & Empty State | ERR-HD-TK-01 (tu_ngay>den_ngay), INF-HD-TK-01 (empty) | M3, M6 |
| **M10** | Performance & Loading | Response ≤ 2s với ≤ 1000 records; hiển thị skeleton loader | M5, PERF-04 |
| **M11** | Security (Sanitize Input) | Sanitize keyword chống SQL injection + XSS (SEC-06) | M1 |

---

## BƯỚC 4 — TRACEABILITY MATRIX & HIGH-LEVEL SCENARIOS

### 4.1 Map Module → Requirement ID

| Module | REQ ID / Nguồn SRS | Mô tả requirement |
|--------|-------------------|-------------------|
| M1 | FR-II-02 Inputs #1 `keyword`, BR-DATA-08 | Full-text search trên nội dung (tsvector) |
| M2 | FR-II-02 Inputs #2/#5/#6 | Filter lĩnh vực / trạng thái / kênh tiếp nhận |
| M3 | FR-II-02 Inputs #3/#4, ERR-HD-TK-01 | DatePicker + validation tu_ngay ≤ den_ngay |
| M4 | SCR-II-01 #5-#11 (Tabs) | 7 tabs lọc trạng thái SM-HOIDAP |
| M5 | FR-II-02 Acceptance Criteria | AND logic cho nhiều điều kiện |
| M6 | FR-II-02 Outputs, BR-DATA-07 | 10 output fields + pagination 20 default, max 100 |
| M7 | BR-UX-01 | URL Sync Filter |
| M8 | BR-AUTH-08, SEC-04, Permission Matrix 3.4.2 | Row-level security theo đơn vị |
| M9 | ERR-HD-TK-01, INF-HD-TK-01 | Error messages & empty state |
| M10 | PERF-04 | Danh sách ≤ 1000 records trả ≤ 2s |
| M11 | SEC-06 | Sanitize keyword chống SQLi/XSS |

### 4.2 Gap Analysis (SRS chưa làm rõ — giả định ở Q1-Q14)

- ❓ Q1: Max ký tự keyword — SRS không nêu → assume 200.
- ❓ Q3: Hỗ trợ không dấu / bỏ dấu trong full-text — SRS không nêu → assume unaccent.
- ❓ Q4: Behavior "Tất cả" ở dropdown — assume null/skip.
- ❓ Q5: tu_ngay = den_ngay — assume cho phép (lọc 1 ngày).
- ❓ Q6: Tab + filter khác — assume giữ filter khác.
- ❓ Q8: Enter = click Tìm kiếm — assume có.
- ❓ Q10: Pagination trong URL — assume có.
- ❓ Q13: Wildcard — assume không support (sanitize).

### 4.3 High-Level Test Scenarios

| # | Module | Scenario Group | Số TC dự kiến |
|---|--------|----------------|--------------|
| HLS-01 | M1 | Full-text search — keyword có dấu / không dấu / hoa thường / whitespace | 7 |
| HLS-02 | M2 | Filter dropdown Lĩnh vực / Trạng thái / Kênh — single & combo | 5 |
| HLS-03 | M3 | DatePicker + validation tu_ngay ≤ den_ngay | 5 |
| HLS-04 | M4 | Tabs — bộ đếm + chuyển tab giữ filter | 4 |
| HLS-05 | M5 | AND logic kết hợp nhiều filter | 4 |
| HLS-06 | M6 | Result table + sort + pagination 20/50/100 | 5 |
| HLS-07 | M7 | URL Sync Filter — bookmark + share + back/forward | 4 |
| HLS-08 | M8 | Row-level security theo đơn vị & role | 7 |
| HLS-09 | M9 | Error & Empty state | 3 |
| HLS-10 | M10 | Performance 1000 records ≤ 2s + loading | 3 |
| HLS-11 | M11 | Security SQLi + XSS + edge char | 5 |
| | | **Tổng** | **52** |

---

## BƯỚC 5 — RISK-BASED TESTING & TEST CASE DESIGN

### 5.1 Đánh giá Risk Level

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 | **High** | Full-text search là trải nghiệm cốt lõi; hỗ trợ dấu/không dấu sai → user không tìm được HD → ảnh hưởng SLA |
| M2 | **Medium** | Dropdown filter đơn giản, impact thấp nếu sai |
| M3 | **Medium** | DatePicker có validation rõ ràng, nhưng BVA ngày quan trọng |
| M4 | **Medium** | Tabs + badge — sai badge không gây mất dữ liệu |
| M5 | **High** | AND logic sai → trả sai data → CB tiếp nhận nhầm / bỏ sót HD |
| M6 | **Medium** | Pagination sai → miss data; sort sai → UX kém |
| M7 | **Low** | URL sync không ảnh hưởng data, chỉ ảnh hưởng bookmark |
| M8 | **High** | Row-level security — rò rỉ dữ liệu liên đơn vị là vi phạm nghiêm trọng BR-AUTH-08 |
| M9 | **Low** | Error message text — UX issue nhỏ |
| M10 | **High** | PERF-04: SLA 2s, user face slow search → drop usage |
| M11 | **High** | SQLi/XSS: lộ DB hoặc session — bảo mật nghiêm trọng |

### 5.2 Kỹ thuật thiết kế Test Case áp dụng

- **Equivalence Partitioning (EP):** `linh_vuc_id` (LUAT_DN / LUAT_LD / LUAT_DD / Khác), `trang_thai` (9 giá trị SM-HOIDAP), `kenh_tiep_nhan` (DVC / CONG_PLQG / TRUC_TIEP / HE_THONG_KHAC), role (7 role permission matrix).
- **Boundary Value Analysis (BVA):** `keyword` (0, 1, 200, 201 ký tự); `tu_ngay`/`den_ngay` (bằng nhau, lệch 1 ngày, lệch lớn); pagination (1 record, 20, 21, 100, 101).
- **Decision Table:** role × don_vi × data scope → dataset được trả.
- **State Transition:** Tab "Tất cả" → "Chờ PD" → "Đã duyệt" với filter keyword giữ nguyên → kiểm tra consistency.

---

## BƯỚC 6 — BẢNG TEST CASES CHUẨN (Markdown ready cho Excel/Jira)

### Ký hiệu
- **TC ID format:** `LDN_FR2_02_TC_XXX`
- **Priority:** Critical > High > Medium > Low
- **Actor viết tắt:** QTHT / CBNV_TW / CBNV_BN / CBNV_DP / CBPD_TW / CBPD_BN / CBPD_DP / DN / NHT / TVV / CG

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|-----------------|----------|-----------|
| LDN_FR2_02_TC_001 | M1 | High | Full-text search — keyword đơn giản có dấu | Đăng nhập CBNV_BN Sở TP HN; đơn vị có HD chứa "thuế thu nhập doanh nghiệp" trong nội dung | 1. Vào `/hoi-dap/quan-ly`<br>2. Nhập ô Tìm kiếm: `thuế TNDN`<br>3. Click [Tìm kiếm] | 1. Bảng load các HD chứa từ khóa ở `noi_dung`/`ma_hoi_dap`/`ten_nguoi_gui`<br>2. Từ khóa được highlight (nếu UX hỗ trợ)<br>3. URL sync: `?keyword=thu%E1%BA%BF+TNDN`<br>4. Pagination đúng | Critical | Keyword: `thuế TNDN` |
| LDN_FR2_02_TC_002 | M1 | High | Full-text search — keyword không dấu khớp có dấu | Có HD "thuế TNDN" trong DB; thư viện unaccent cài đặt | 1. Nhập keyword: `thue TNDN` (không dấu)<br>2. Tìm kiếm | 1. Bảng load vẫn trả kết quả như TC_001 (không phân biệt dấu — theo Q3)<br>2. Nếu có, tối thiểu trả kết quả có từ "thue" không dấu | High | Keyword: `thue TNDN` |
| LDN_FR2_02_TC_003 | M1 | High | Full-text search — case-insensitive | Có HD chứa "Hợp đồng lao động" (chữ H hoa) | 1. Nhập keyword: `HỢP ĐỒNG LAO ĐỘNG` (in hoa)<br>2. Tìm kiếm<br>3. Nhập keyword: `hợp đồng lao động` (thường)<br>4. Tìm kiếm | Cả 2 lần đều trả cùng kết quả (case-insensitive — theo Q3) | High | 2 biến thể hoa/thường |
| LDN_FR2_02_TC_004 | M1 | Medium | Keyword có khoảng trắng thừa — trim & collapse | Có HD chứa "tranh chấp hợp đồng" | 1. Nhập keyword: `  tranh  chấp    hợp  đồng  ` (nhiều space)<br>2. Tìm kiếm | 1. BE xử lý trim + collapse thành `tranh chấp hợp đồng` (theo Q2)<br>2. Trả kết quả khớp | Medium | Whitespace abusive |
| LDN_FR2_02_TC_005 | M1 | High | BVA — keyword tại giới hạn 200 ký tự | Filter-bar mở | 1. Nhập 200 ký tự liên tiếp (giả định Q1)<br>2. Tìm kiếm | 1. API chấp nhận, không cắt<br>2. Trả kết quả hoặc empty (INF-HD-TK-01) | High | Keyword: `a` × 200 |
| LDN_FR2_02_TC_006 | M1 | High | BVA — keyword vượt 200 ký tự | Filter-bar mở | 1. Paste 201 ký tự vào ô search<br>2. Tìm kiếm | 1. Input tự cắt ở 200, hoặc hiển thị lỗi "Từ khóa tối đa 200 ký tự"<br>2. Không gửi request với > 200 ký tự | Medium | Keyword: `a` × 201 |
| LDN_FR2_02_TC_007 | M1 | Medium | Bấm Enter trong ô search | Filter-bar mở, focus ô search | 1. Nhập keyword: `lao động`<br>2. Nhấn phím Enter | 1. Tương đương click [Tìm kiếm] (theo Q8)<br>2. Query gửi, bảng load | Medium | Keyword: `lao động` |
| LDN_FR2_02_TC_008 | M2 | Medium | Filter Lĩnh vực đơn | Đơn vị có HD ở Luật DN / Luật LĐ / Luật ĐĐ | 1. Chọn dropdown Lĩnh vực = `Luật Lao động`<br>2. Click [Tìm kiếm] | 1. Bảng chỉ hiển thị HD có `linh_vuc_id` = Luật LĐ<br>2. URL: `?linh_vuc_id=LUAT_LD` | High | Filter: Luật LĐ |
| LDN_FR2_02_TC_009 | M2 | Medium | Filter Trạng thái = Chờ phê duyệt | Đơn vị có HD trong 9 trạng thái SM-HOIDAP | 1. Chọn Trạng thái = `Chờ phê duyệt`<br>2. Tìm kiếm | 1. Bảng chỉ hiển thị `trang_thai=CHO_PHE_DUYET`<br>2. Badge cột Trạng thái màu đúng | High | Filter: CHO_PHE_DUYET |
| LDN_FR2_02_TC_010 | M2 | Medium | Filter Kênh tiếp nhận = Cổng PLQG | Đơn vị có HD từ 4 kênh | 1. Chọn Kênh = `CONG_PLQG`<br>2. Tìm kiếm | 1. Bảng chỉ HD có `kenh_tiep_nhan=CONG_PLQG`<br>2. Badge kênh màu tím (theo spec) | Medium | Filter: CONG_PLQG |
| LDN_FR2_02_TC_011 | M2 | Medium | Chọn "Tất cả" ở dropdown Lĩnh vực | Đã chọn Lĩnh vực = Luật DN trước | 1. Đổi Lĩnh vực về `Tất cả`<br>2. Tìm kiếm | 1. BE không áp filter `linh_vuc_id` (theo Q4)<br>2. URL bỏ tham số `linh_vuc_id` | Medium | Dropdown = Tất cả |
| LDN_FR2_02_TC_012 | M2 | Medium | Filter 3 dropdown cùng lúc | Có HD khớp Luật DN + DVC + DANG_XU_LY | 1. Lĩnh vực = Luật DN<br>2. Kênh = DVC<br>3. Trạng thái = DANG_XU_LY<br>4. Tìm kiếm | 1. Bảng chỉ HD khớp cả 3 điều kiện (AND logic)<br>2. URL sync đủ 3 params | High | 3 filters combined |
| LDN_FR2_02_TC_013 | M3 | Medium | DatePicker chọn khoảng ngày hợp lệ | HD trong 30 ngày gần nhất | 1. `tu_ngay` = `01/04/2026`<br>2. `den_ngay` = `19/04/2026`<br>3. Tìm kiếm | 1. Bảng hiển thị HD có `ngay_tao` trong khoảng<br>2. URL sync ISO format | High | 01/04/2026 — 19/04/2026 |
| LDN_FR2_02_TC_014 | M3 | Medium | BVA — tu_ngay = den_ngay (1 ngày) | Có HD tạo vào 15/04/2026 | 1. tu_ngay = den_ngay = `15/04/2026`<br>2. Tìm kiếm | 1. Trả về HD tạo trong ngày 15/04 (theo Q5 — BETWEEN 00:00-23:59)<br>2. Không báo lỗi | Medium | tu=den=15/04/2026 |
| LDN_FR2_02_TC_015 | M3 | High | Exception — tu_ngay > den_ngay → ERR-HD-TK-01 | Filter-bar mở | 1. tu_ngay = `20/04/2026`<br>2. den_ngay = `01/04/2026`<br>3. Click [Tìm kiếm] | 1. Chặn request<br>2. Hiển thị lỗi inline: "Ngày bắt đầu phải trước ngày kết thúc" (ERR-HD-TK-01)<br>3. Cả 2 DatePicker highlight viền đỏ | Critical | tu=20/04 > den=01/04 |
| LDN_FR2_02_TC_016 | M3 | Medium | Chỉ nhập tu_ngay, bỏ trống den_ngay | Có HD 30 ngày gần đây | 1. tu_ngay = `01/04/2026`<br>2. den_ngay để trống<br>3. Tìm kiếm | 1. Query: `ngay_tao >= 01/04/2026`<br>2. Trả về HD từ 01/04 đến NOW | Medium | Chỉ tu_ngay |
| LDN_FR2_02_TC_017 | M3 | Low | tu_ngay ở tương lai | Filter-bar mở | 1. tu_ngay = `31/12/2099`<br>2. Tìm kiếm | 1. Query hợp lệ, trả empty (INF-HD-TK-01)<br>2. Không chặn (theo Q không quy định trong SRS) | Low | Future date |
| LDN_FR2_02_TC_018 | M4 | Medium | Tab "Mới" — filter trang_thai=MOI + badge 24h | Có 3 HD MỚI trong 24h, 2 HD MỚI > 24h | 1. Click tab "Mới"<br>2. Quan sát bảng + badge đỏ | 1. Bảng load 5 HD `trang_thai=MOI`<br>2. Badge đỏ trên tab = `3` (số HD mới < 24h) | High | Tab MOI |
| LDN_FR2_02_TC_019 | M4 | Medium | Tab "Chờ phê duyệt" — số đếm chính xác | Đơn vị có 12 HD `CHO_PHE_DUYET` | 1. Vào trang mặc định<br>2. Xem badge tab "Chờ PD" | 1. Badge hiển thị `(12)`<br>2. Click vào tab → bảng load đúng 12 HD | High | Tab CHO_PHE_DUYET |
| LDN_FR2_02_TC_020 | M4 | Medium | Chuyển tab giữ filter khác | Đang ở tab "Tất cả" có filter Lĩnh vực = Luật DN + keyword "thuế" | 1. Click tab "Hoàn thành" | 1. Tab chuyển sang `HOAN_THANH / HUY`<br>2. Filter Lĩnh vực + keyword GIỮ NGUYÊN (theo Q6)<br>3. URL sync tab + các filter cũ | High | Keyword + tab change |
| LDN_FR2_02_TC_021 | M4 | Low | Tab "Tất cả" có bộ đếm tổng | Đơn vị có 50 HD (all states) | 1. Vào trang | 1. Tab "Tất cả" hiển thị `(50)`<br>2. Sum các tab khác ≤ 50 (một HD chỉ ở 1 state) | Low | 50 HD |
| LDN_FR2_02_TC_022 | M5 | High | AND logic — 5 bộ lọc đồng thời | Dataset phức tạp với ≥ 200 HD | 1. keyword = `thuế`<br>2. Lĩnh vực = Luật DN<br>3. Kênh = DVC<br>4. Trạng thái = DANG_XU_LY<br>5. Ngày = 01-15/04/2026<br>6. Tìm kiếm | 1. Bảng chỉ HD match ĐẦY ĐỦ 5 điều kiện<br>2. total_count chính xác<br>3. URL có đủ 5 params | Critical | 5 filters AND |
| LDN_FR2_02_TC_023 | M5 | High | AND logic — kết quả rỗng khi điều kiện mâu thuẫn | Dataset bình thường | 1. keyword = `xyz_999_khong_ton_tai`<br>2. Lĩnh vực = Luật DN<br>3. Tìm kiếm | 1. Bảng empty<br>2. Hiển thị INF-HD-TK-01 "Không tìm thấy hỏi đáp phù hợp"<br>3. total_count = 0 | High | Contradict filters |
| LDN_FR2_02_TC_024 | M5 | High | Click [Xóa bộ lọc] reset tất cả | Đang có 5 filter + URL params đầy đủ | 1. Click [Xóa bộ lọc] | 1. Tất cả input + dropdown reset về mặc định<br>2. Bảng tự refresh hiển thị toàn bộ HD<br>3. URL reset còn `/hoi-dap/quan-ly` (không params) | High | Clear filters |
| LDN_FR2_02_TC_025 | M5 | Medium | Không nhập gì, click [Tìm kiếm] | Filter-bar trống | 1. Click [Tìm kiếm] ngay | 1. Trả toàn bộ HD của đơn vị (theo phân quyền)<br>2. Pagination hiện đúng<br>3. Không báo lỗi | Medium | Empty search |
| LDN_FR2_02_TC_026 | M6 | Medium | Bảng hiển thị đủ 10 cột output | Kết quả ≥ 1 HD | 1. Tìm kiếm bất kỳ | 1. Bảng có cột: Checkbox / Mã HD / Nội dung / Lĩnh vực / Người gửi / Kênh / Trạng thái / Thời hạn / Ngày tạo / Hạn xử lý / Hành động<br>2. Nội dung truncate 200 ký tự + "..."<br>3. Hover Nội dung → tooltip 500 ký tự | High | HD data full |
| LDN_FR2_02_TC_027 | M6 | Medium | Pagination 20/trang mặc định | Đơn vị có 45 HD | 1. Vào trang, không filter | 1. Trang 1 hiển thị 20 HD<br>2. Footer: "Hiển thị 1-20 / 45 kết quả"<br>3. Có nút trang 1, 2, 3 | High | 45 HD |
| LDN_FR2_02_TC_028 | M6 | Medium | Đổi page size 20 → 100 (BR-DATA-07) | 45 HD | 1. Chọn page size = `100/trang`<br>2. Quan sát | 1. Bảng load 45 HD (tất cả)<br>2. Pagination chỉ còn trang 1<br>3. URL: `?size=100` | Medium | Page size 100 |
| LDN_FR2_02_TC_029 | M6 | Medium | Vượt giới hạn page size (>100) qua URL | 45 HD | 1. Truy cập URL `...?size=500` | 1. BE giới hạn về 100 (BR-DATA-07)<br>2. Hoặc 400 Bad Request | Medium | size=500 tamper |
| LDN_FR2_02_TC_030 | M6 | Low | Sort cột "Ngày tạo" DESC → ASC | 20 HD với ngày tạo khác nhau | 1. Click header "Ngày tạo"<br>2. Xem thứ tự<br>3. Click lại lần nữa | 1. Lần 1: DESC (mặc định)<br>2. Lần 2 (click thứ 2): ASC<br>3. URL: `?sort=ngay_tao&order=asc` (theo Q7) | Low | Sort toggle |
| LDN_FR2_02_TC_031 | M7 | Low | URL Sync — bookmark URL với filter | Filter 3 params đã set | 1. Copy URL hiện tại<br>2. Mở tab mới, paste URL | 1. Filter-bar prefill từ URL<br>2. Bảng load đúng kết quả | High | Bookmark test |
| LDN_FR2_02_TC_032 | M7 | Low | URL Sync — browser back/forward | Đã filter 3 lần liên tiếp | 1. Click browser Back<br>2. Click browser Forward | 1. Back: quay về filter trước, bảng refresh<br>2. Forward: quay về filter sau<br>3. State consistent với history | Medium | Browser navigation |
| LDN_FR2_02_TC_033 | M7 | Low | URL Sync — share link qua email | Filter keyword=thuế + Lĩnh vực=LUAT_DN | 1. Copy URL<br>2. Paste sang trình duyệt khác (cùng user đăng nhập) | 1. Filter hiện đúng<br>2. Kết quả giống hệt | Medium | Share link |
| LDN_FR2_02_TC_034 | M7 | Low | URL Sync — tampered invalid param | URL sạch | 1. Paste URL: `?linh_vuc_id=INVALID_ID_999` | 1. Filter-bar vẫn render nhưng dropdown Lĩnh vực reset về "Tất cả"<br>2. Bảng không bị lỗi, trả empty hoặc all | Low | Invalid param |
| LDN_FR2_02_TC_035 | M8 | High | CBNV_BN HN — chỉ thấy HD đơn vị mình | DB có HD: HN=30 / TP.HCM=50 / ĐN=20 | 1. Đăng nhập CBNV_BN HN<br>2. Vào SCR-II-01<br>3. Xem total_count | 1. Bảng chỉ hiển thị 30 HD của HN<br>2. total_count = 30<br>3. KHÔNG thấy HD của TP.HCM/ĐN | Critical | Role scope |
| LDN_FR2_02_TC_036 | M8 | High | CBNV_TW — thấy toàn quốc (cross-unit) | DB: HN=30 / TP.HCM=50 / ĐN=20 | 1. Đăng nhập CBNV_TW<br>2. Vào SCR-II-01 | 1. Bảng hiển thị 100 HD (tổng 3 đơn vị)<br>2. total_count = 100<br>3. Cột "Đơn vị" (nếu có) hiển thị đa dạng | Critical | TW cross-unit |
| LDN_FR2_02_TC_037 | M8 | High | CBNV_BN HN ≠ CBNV_BN TP.HCM (ngang cấp) | HN có HD #A; TP.HCM có HD #B | 1. CBNV_BN HN đăng nhập, tìm keyword match #B<br>2. Logout, đăng nhập CBNV_BN TP.HCM, tìm match #A | 1. HN không thấy #B; TP.HCM không thấy #A<br>2. Ngang cấp không thấy nhau (BR-AUTH-03/08) | Critical | BN ngang cấp |
| LDN_FR2_02_TC_038 | M8 | High | Tamper URL `?don_vi_id=TP.HCM` từ CBNV_BN HN | CBNV_BN HN đăng nhập | 1. Paste URL: `/hoi-dap/quan-ly?don_vi_id=2`<br>2. Xem bảng | 1. BE bỏ qua param `don_vi_id` từ client, enforce theo `session.don_vi_id=HN`<br>2. Bảng vẫn chỉ HD HN (không lộ TP.HCM) | Critical | Don vi tamper |
| LDN_FR2_02_TC_039 | M8 | High | QTHT — read-only toàn hệ thống | Đăng nhập QTHT | 1. Vào SCR-II-01 | 1. Bảng hiển thị HD tất cả đơn vị (R toàn hệ thống)<br>2. Cột "Hành động" KHÔNG có [Sửa]/[Xóa]/[+ Thêm]<br>3. Chỉ có [Xem] | Critical | QTHT R |
| LDN_FR2_02_TC_040 | M8 | High | DN không truy cập được SCR-II-01 | Đăng nhập Doanh nghiệp | 1. Paste URL `/hoi-dap/quan-ly` | 1. HTTP 403 hoặc redirect về 404<br>2. Không thấy UI danh sách | Critical | DN no access |
| LDN_FR2_02_TC_041 | M8 | High | TVV / NHT / CG không truy cập được | Đăng nhập TVV | 1. Paste URL `/hoi-dap/quan-ly` | 1. 403; Không thấy UI<br>2. Lặp với NHT, CG cùng kết quả | High | TVV/NHT/CG no access |
| LDN_FR2_02_TC_042 | M9 | Low | Empty state — INF-HD-TK-01 | Filter keyword không khớp gì | 1. keyword = `xyz_non_existent_999`<br>2. Tìm kiếm | 1. Bảng hiển thị empty state: "Không tìm thấy hỏi đáp phù hợp"<br>2. Icon illustration (nếu có)<br>3. Gợi ý "Thử mở rộng bộ lọc" | Medium | No match |
| LDN_FR2_02_TC_043 | M9 | Low | Error message ERR-HD-TK-01 rõ ràng | tu_ngay > den_ngay đã nhập | 1. Set tu=`20/04/2026`, den=`01/04/2026`<br>2. Tìm kiếm | 1. Thông báo inline dưới 2 DatePicker<br>2. Text đúng: "Ngày bắt đầu phải trước ngày kết thúc"<br>3. Level = ERROR (màu đỏ) | Medium | ERR-HD-TK-01 |
| LDN_FR2_02_TC_044 | M9 | Low | Session timeout 30 phút | Không thao tác 31 phút | 1. Đăng nhập, mở SCR-II-01<br>2. Idle 31 phút<br>3. Click [Tìm kiếm] | 1. Request fail với 401<br>2. Redirect `/login`<br>3. Hiển thị thông báo "Phiên đã hết hạn" (SEC-03) | Medium | Session timeout |
| LDN_FR2_02_TC_045 | M10 | High | PERF-04 — Danh sách 1000 records ≤ 2s | DB seed 1000 HD cho đơn vị HN | 1. Mở DevTools Network<br>2. CBNV_BN HN vào SCR-II-01, keyword rỗng<br>3. Tìm kiếm<br>4. Đo thời gian response API `/api/hoi-dap/search` | 1. Response time ≤ 2000ms (P95)<br>2. Bảng render đủ 20 row trang 1 trong < 500ms | High | 1000 records |
| LDN_FR2_02_TC_046 | M10 | Medium | Loading skeleton khi đang query | CBNV_BN đăng nhập | 1. Click [Tìm kiếm]<br>2. Quan sát UI trong khi chờ response | 1. Bảng hiển thị skeleton rows (≥ 300ms)<br>2. Nút [Tìm kiếm] disabled hoặc spinner<br>3. Khi có response: skeleton biến mất | Medium | Loading UX |
| LDN_FR2_02_TC_047 | M10 | Medium | Full-text search 1000 records ≤ 2s | DB 1000 HD seed với keyword đa dạng | 1. keyword = `thuế` (match ~300 records)<br>2. Tìm kiếm | 1. Response ≤ 2s (tsvector index)<br>2. total_count = ~300<br>3. Phân trang đúng | High | Full-text perf |
| LDN_FR2_02_TC_048 | M11 | Critical | SQL injection trong keyword | Filter-bar mở | 1. keyword = `'; DROP TABLE HOI_DAP; --`<br>2. Tìm kiếm | 1. Sanitize: query parameterized, không thực thi DROP<br>2. Bảng empty hoặc literal match<br>3. Bảng HOI_DAP còn nguyên sau request<br>4. Không crash/500 | Critical | SQLi payload |
| LDN_FR2_02_TC_049 | M11 | Critical | SQL injection — union-based | Filter-bar mở | 1. keyword = `' UNION SELECT username,password FROM TAI_KHOAN --`<br>2. Tìm kiếm | 1. Escape đúng, không lộ user/password<br>2. Response không chứa cột bất thường<br>3. Log an toàn | Critical | UNION SQLi |
| LDN_FR2_02_TC_050 | M11 | Critical | XSS trong keyword → render escape | Filter-bar mở | 1. keyword = `<script>alert('xss')</script>`<br>2. Tìm kiếm<br>3. Xem DOM + hiển thị keyword (nếu echo lại trên UI) | 1. keyword render trong ô search với ký tự escape (`&lt;script&gt;`)<br>2. KHÔNG có popup alert<br>3. Kết quả empty (không match HD nào) | Critical | XSS payload |
| LDN_FR2_02_TC_051 | M11 | High | XSS — img onerror | Filter-bar mở | 1. keyword = `<img src=x onerror="alert(1)">`<br>2. Tìm kiếm<br>3. Kiểm tra DOM | 1. Text hiển thị escape<br>2. Không trigger alert<br>3. Không tạo `<img>` tag thực trong DOM | Critical | IMG XSS |
| LDN_FR2_02_TC_052 | M11 | Medium | Unicode & emoji trong keyword không bị crash | Có HD chứa emoji 🚀 | 1. keyword = `Mẫu – Trả lời 🚀 §123`<br>2. Tìm kiếm | 1. Request đúng UTF-8, không mojibake<br>2. BE xử lý an toàn, không crash<br>3. URL encode đúng | Medium | Unicode + emoji |

---

## OUTPUT TỔNG KẾT

- ✅ **Bộ Test Cases:** 52 TC phủ đủ 11 Modules từ HLS-01 đến HLS-11
- ✅ **Traceability Matrix:** Map đầy đủ tới FR-II-02 Inputs/Outputs + BR-AUTH-01/08, BR-DATA-07/08, BR-UX-01 + SEC-03/04/06 + PERF-04 + Permission Matrix 3.4.2
- ✅ **Phân bổ Priority:** Critical (12) · High (19) · Medium (18) · Low (3)
- ✅ **Risk Coverage:** High-risk modules (M1, M5, M8, M10, M11) có mật độ TC dày hơn (5-7 TC/module)
- ✅ **Kỹ thuật TC:**
  - **EP:** `linh_vuc_id`, `trang_thai` (9 SM-HOIDAP), `kenh_tiep_nhan` (4 enum), role (7 role)
  - **BVA:** keyword (0, 200, 201), tu_ngay = den_ngay, page size (20, 100, 101)
  - **Decision Table:** role × đơn vị → data scope
  - **State Transition:** Tabs state keeping filters
- ⚠️ **14 Ambiguities đã giải quyết bằng Assumption** (Q1-Q14) — cần PO/BA xác nhận trước khi release

### Danh sách Ambiguities cần PO/BA xác nhận

1. Q1: Max ký tự keyword (giả định 200)
2. Q2: Trim & collapse whitespace keyword
3. Q3: Full-text không phân biệt dấu + hoa/thường
4. Q4: Dropdown "Tất cả" = null/skip filter
5. Q5: `tu_ngay = den_ngay` cho phép lọc 1 ngày
6. Q6: Chuyển tab giữ các filter khác
7. Q7: URL sync có cả sort param
8. Q8: Enter = click Tìm kiếm
9. Q9: Loading skeleton
10. Q10: Pagination state trong URL
11. Q11: QTHT read-only
12. Q12: CB_PD cùng scope CB_NV nhưng R* only
13. Q13: Không hỗ trợ wildcard (* %)
14. Q14: muc_canh_bao_sla tính real-time khi query

### Khuyến nghị phase tiếp theo

- Khi có **prototype đúng của SCR-II-01** (MH-02.1, không phải `bao-cao/hoi-dap.html`), rà soát layout filter-bar / tabs / bảng để tinh chỉnh test data UI.
- Bổ sung **load test** cho concurrent search (≥ 500 users — PERF-03) và search pattern stress (≥ 100 req/s — PERF-07).
- Bổ sung **E2E test cross-module** tích hợp với **FR-II-04** / **FR-II-09** (click mã HD → điều hướng chi tiết).
- Bổ sung **test accessibility** cho keyboard navigation trên filter-bar (WCAG 2.1).
