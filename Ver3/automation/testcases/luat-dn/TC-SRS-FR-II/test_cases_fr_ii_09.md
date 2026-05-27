# TEST CASES — FR-II-09: Quản lý câu hỏi đã xử lý

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-09 — Quản lý câu hỏi đã xử lý (UC18) |
| **Màn hình chính** | SCR-II-01 (tab **"Hoàn thành"**) + SCR-II-02 (Accordion **"Lịch sử xử lý — Timeline"**) |
| **Loại tính năng** | **Read-only** (tra cứu hồ sơ đã hoàn tất + timeline) |
| **Actor** | Cán bộ Nghiệp vụ + Cán bộ Phê duyệt (TW / BN / ĐP) — quyền `R*` (scoped) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 62 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) — UC18, SCR-II-01, SCR-II-02, BR-AUTH-08, BR-DATA-07/08, PERF-01/04, SEC-04 |

> ⚠️ **Lưu ý về prototype đính kèm:** User đính kèm `input/prototype/bao-cao/hoi-dap.html` — đây là màn **Báo cáo thống kê hỏi đáp pháp lý** (KPI + biểu đồ + bảng thống kê theo đơn vị) thuộc nhóm **FR-IX (Báo cáo)**, **KHÔNG khớp** với FR-II-09 (Danh sách đã xử lý + Timeline lịch sử trên SCR-II-01/02).
>
> Bộ TC này bám **SRS (authoritative)** cho FR-II-09. Nếu cần TC cho màn báo cáo thống kê, xin gọi RBT riêng cho FR-IX-0x (Báo cáo hỏi đáp pháp lý).

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-09 là **cổng tra cứu lịch sử** của vòng đời Hỏi đáp. Khi một hồ sơ đã đi qua các trạng thái `DA_DUYET / CONG_KHAI / HOAN_THANH`, CB NV/CB PD không còn quyền thay đổi dữ liệu, nhưng vẫn cần truy cập để: (1) đối chiếu trả lời trong tình huống DN khiếu nại / tái hỏi; (2) tái sử dụng phản hồi đã duyệt làm template; (3) audit nội bộ — ai đã xử lý, bao lâu, quyết định gì. Do là **read-only** + dữ liệu **đã duyệt công khai**, mọi lỗ hổng ở tầng query (phân quyền, filter sai, leak cross-đơn vị) đều là rủi ro **bảo mật dữ liệu công vụ** cao.
- **Mục tiêu MVP:**
  1. Tab "Hoàn thành" trên SCR-II-01 phải chỉ hiển thị hồ sơ có `trang_thai IN (DA_DUYET, CONG_KHAI, HOAN_THANH)` (theo SRS FR-II-09).
  2. Truy vấn bắt buộc áp BR-AUTH-08 (row-level security theo `don_vi_id`) — TW thấy cả BN+ĐP; BN chỉ thấy BN mình; ngang cấp không thấy nhau.
  3. Phân trang 20 dòng/trang (BR-DATA-07), hỗ trợ full-text search `keyword` trên `noi_dung / ma_hoi_dap / nguoi_gui` (BR-DATA-08).
  4. Validation bộ lọc thời gian: `tu_ngay <= den_ngay` (ERR-HD-TK-01).
  5. Mở chi tiết → render accordion "Lịch sử xử lý" từ bảng `AUDIT_LOG`, auto-scroll entry mới nhất.
  6. Read-only tuyệt đối: không hiển thị nút Sửa/Xóa/Hành động ghi trên các bản ghi `DA_DUYET / CONG_KHAI / HOAN_THANH` (BR-FLOW-03).
  7. Empty state "Không tìm thấy hỏi đáp phù hợp" (INF-HD-TK-01) khi filter không có kết quả.
  8. Hiệu năng: Danh sách < 2s với ≤ 100K bản ghi (PERF-04); Chi tiết + Timeline < 3s p95 (PERF-01).
- **Scope test:** Vào tab "Hoàn thành" + áp phân quyền + filter (keyword/lĩnh vực/from-to date) + validation ngày + phân trang + hiển thị cột (truncate, badge, format ngày) + mở chi tiết + render Timeline từ AUDIT_LOG + auto-scroll entry mới nhất + ẩn nút ghi + empty state + phân quyền cross-đơn vị + concurrency (đang xem thì hồ sơ bị QTHT force-edit) + NFR performance.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV/PD vào SCR-II-01 → click tab "Hoàn thành" → hệ thống áp filter `trang_thai IN (DA_DUYET, CONG_KHAI, HOAN_THANH)` + BR-AUTH-08 → trả danh sách phân trang 20/trang |
| **Happy Path 2** | CB NV gõ keyword, chọn lĩnh vực, chọn khoảng ngày → click Tìm kiếm → AND logic → danh sách kết quả |
| **Happy Path 3** | CB NV click vào ma_hoi_dap trong danh sách → SCR-II-02 mở → accordion Timeline load AUDIT_LOG → auto-scroll entry mới nhất |
| **Happy Path 4** | CB NV click nút "Xóa bộ lọc" → toàn bộ filter reset → danh sách quay về default |
| **Alternate Path 1** | Filter `keyword="HD-20260101-0001"` (ma chính xác) → trả đúng 1 bản ghi |
| **Alternate Path 2** | Danh sách có > 20 bản ghi → hiển thị pagination, user chuyển sang trang 2 → load chính xác 20 dòng tiếp theo |
| **Alternate Path 3** | Tab Hoàn thành có filter hiển thị `HUY` (theo UX Tab 11 MH-02.1) — mâu thuẫn với SRS (chỉ nói `HOAN_THANH`). Xem Ambiguity Q1 |
| **Exception Path 1** | User nhập `tu_ngay = 01/05/2026`, `den_ngay = 01/04/2026` → validation chặn, hiện ERR-HD-TK-01 "Ngày bắt đầu phải trước ngày kết thúc" |
| **Exception Path 2** | Filter quá khắt khe → kết quả rỗng → hiện INF-HD-TK-01 "Không tìm thấy hỏi đáp phù hợp" |
| **Exception Path 3** | CB NV cấp ĐP A cố đoán URL `/detail/{id của ĐP B}` → server chặn do BR-AUTH-08, trả 403/404 |
| **Exception Path 4** | Đang xem chi tiết, QTHT force-edit hồ sơ (BR-FLOW-03 ngoại lệ) → user refresh → thấy dữ liệu mới, timeline thêm entry "force-edit by QTHT" |

### Ambiguities & Câu hỏi Q&A (đã xác định assumption để chạy liền mạch)

| # | Câu hỏi | Assumption được áp dụng |
|---|---------|------------------------|
| Q1 | SRS FR-II-09 định nghĩa `trang_thai IN (DA_DUYET, CONG_KHAI, HOAN_THANH)`. UX MH-02.1 tab "Hoàn thành" lại viết `IN (HOAN_THANH, HUY)`. Bản nào là chuẩn? | **Theo SRS** (authoritative): tab Hoàn thành = `DA_DUYET + CONG_KHAI + HOAN_THANH`. `HUY` sẽ có TC riêng flag mâu thuẫn (TC-ACC-07) để QA/PO quyết định |
| Q2 | Dropdown pagination size (10/20/50/100) có áp dụng cho tab Hoàn thành không? | Có — kế thừa SCR-II-01 chung (MH-02.1 hàng 36). Default 20. |
| Q3 | Nút "Xuất Excel" có hoạt động ở tab Hoàn thành không? (SRS FR-II-09 chỉ nói Read-only, SRS FR-II-01 cho Xuất Excel trên toàn SCR-II-01) | Có — toolbar Xuất Excel kế thừa từ SCR-II-01; xuất theo filter hiện tại. Ràng buộc max 10.000 rows (WRN-HD-01) |
| Q4 | Timeline trong SCR-II-02 có filter/search không? | Không — SRS chỉ nói "auto-scroll entry mới nhất", không có filter nội bộ timeline |
| Q5 | DN (doanh nghiệp) có được xem hỏi đáp đã hoàn thành của chính mình không? (ma trận RBAC có `C†` cho HOI_DAP) | **Không ở CMS**; DN xem qua Cổng PLQG (FR-II-08 công khai). FR-II-09 chỉ cho CB_NV/CB_PD/QTHT |
| Q6 | "Read-only" có nghĩa QTHT cũng không được Sửa/Xóa bản ghi `DA_DUYET+` trên UI tab Hoàn thành? | Theo BR-FLOW-03: chỉ QTHT có đường vào **force-edit đặc biệt** (audit đặc biệt), KHÔNG qua UI FR-II-09 |
| Q7 | Timeline render từ AUDIT_LOG — entry có bị cắt nếu quá nhiều (> 100 entries)? | Giả định render full (lazy load scroll); không phân trang timeline |
| Q8 | Nếu bản ghi mới chuyển sang `HOAN_THANH` trong lúc user đang xem tab Hoàn thành, có auto-refresh? | Không — kế thừa SCR-II-01 MH-02.1 hàng 4: có nút "Làm mới" thủ công |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã Module)

| Module | Mã | Mô tả |
|--------|----|----|
| **M1. Truy cập tab "Hoàn thành" + Phân quyền** | ACC | Vào tab, áp filter cứng `trang_thai IN (DA_DUYET, CONG_KHAI, HOAN_THANH)` + BR-AUTH-08 scope theo đơn vị |
| **M2. Bộ lọc & Tìm kiếm** | FIL | keyword (FTS), linh_vuc_id, tu_ngay, den_ngay + nút Tìm kiếm / Xóa bộ lọc + validation |
| **M3. Danh sách & Phân trang** | LST | Render bảng, 20 dòng/trang, chuyển trang, thay đổi page-size, sort mặc định ngày tạo DESC |
| **M4. Hiển thị cột & Format** | DSP | ma_hoi_dap link, noi_dung truncate 200, badge trạng thái (DA_DUYET/CONG_KHAI/HOAN_THANH), badge SLA, tooltip hover |
| **M5. Chi tiết & Timeline lịch sử** | TML | Mở SCR-II-02, accordion Timeline từ AUDIT_LOG, auto-scroll entry mới nhất, format thời gian + ai làm gì |
| **M6. Read-only Enforcement** | ROE | Ẩn/disable nút Sửa/Xóa/Tiếp nhận/Phân công/Soạn phản hồi… trên bản ghi `DA_DUYET+`. Chặn API trái phép |
| **M7. Empty state & Error Handling** | ERR | Danh sách rỗng (INF-HD-TK-01), validation ngày (ERR-HD-TK-01), lỗi kết nối server |
| **M8. Xuất Excel** | EXP | Nút "Xuất Excel" theo filter hiện tại, ràng buộc 10.000 rows (WRN-HD-01) |
| **M9. NFR (Performance + Security)** | NFR | PERF-04 < 2s, PERF-01 < 3s p95, SEC-04 row-level, XSS, SQL-injection trên keyword |

### Dependencies

- M1 là tiền đề cho M2–M9 (phải vào được tab Hoàn thành mới test tiếp).
- M2 → M3 (filter feed vào query danh sách).
- M3/M4 → M5 (click ma_hoi_dap từ danh sách mở chi tiết).
- M6 phủ qua cả M3 (danh sách không có nút ghi) và M5 (detail không có nút ghi).
- M8 đọc từ kết quả của M2 (filter hiện tại).
- M9 kiểm chứng các module về NFR (không test tính năng mới).

---

## BƯỚC 4 — TRACEABILITY MATRIX

| REQ ID | Yêu cầu / Quy tắc | Module | Scenarios phủ | Risk Level |
|--------|-------------------|--------|---------------|-----------|
| REQ-09-01 | Filter cứng `trang_thai IN (DA_DUYET, CONG_KHAI, HOAN_THANH)` | M1 | ACC-01/02/03/07 | **HIGH** |
| REQ-09-02 | BR-AUTH-08 scope theo đơn vị (TW/BN/ĐP) | M1, M5, M9 | ACC-04/05/06, NFR-06/07 | **HIGH** (SEC) |
| REQ-09-03 | BR-DATA-07 phân trang 20/trang + total_count | M3 | LST-01/02/03/04/05 | MEDIUM |
| REQ-09-04 | BR-DATA-08 Full-text search keyword | M2 | FIL-01/02/03/04 | MEDIUM |
| REQ-09-05 | Filter lĩnh vực (linh_vuc_id) | M2 | FIL-05/06 | LOW |
| REQ-09-06 | Filter khoảng ngày + validation `tu_ngay <= den_ngay` | M2, M7 | FIL-07/08/09, ERR-01 | **HIGH** (ERR-HD-TK-01) |
| REQ-09-07 | Nút Xóa bộ lọc | M2 | FIL-10 | LOW |
| REQ-09-08 | Sort default `ngay_tao DESC` | M3 | LST-06/07 | LOW |
| REQ-09-09 | Cột truncate `noi_dung` 200 ký tự + tooltip 500 | M4 | DSP-01/02 | MEDIUM |
| REQ-09-10 | Badge trạng thái đúng màu `SM-HOIDAP` | M4 | DSP-03/04/05 | LOW |
| REQ-09-11 | Mở SCR-II-02 từ link `ma_hoi_dap` | M5 | TML-01 | LOW |
| REQ-09-12 | Accordion Timeline render AUDIT_LOG đầy đủ | M5 | TML-02/03/04/05 | **HIGH** (audit trail) |
| REQ-09-13 | Auto-scroll entry mới nhất trong Timeline | M5 | TML-06 | MEDIUM |
| REQ-09-14 | Read-only — ẩn/disable mọi nút ghi trên bản ghi `DA_DUYET+` | M6 | ROE-01/02/03/04/05 | **HIGH** (BR-FLOW-03) |
| REQ-09-15 | Empty state `INF-HD-TK-01` | M7 | ERR-02 | LOW |
| REQ-09-16 | Xuất Excel theo filter + WRN-HD-01 | M8 | EXP-01/02/03 | MEDIUM |
| REQ-09-17 | PERF-04 danh sách < 2s (≤ 100K) | M9 | NFR-01/02 | **HIGH** |
| REQ-09-18 | PERF-01 chi tiết + timeline < 3s p95 | M9 | NFR-03/04 | **HIGH** |
| REQ-09-19 | SEC-04 row-level security + phòng IDOR | M9 | NFR-05/06/07 | **HIGH** (SEC) |
| REQ-09-20 | Chống XSS / SQL-injection trên keyword | M9 | NFR-08/09 | **HIGH** (SEC) |

### High-Level Scenarios đã khoá

- **Security / Phân quyền:** cross-đơn vị leak, IDOR trên `/detail/{id}`, keyword injection (M1, M9).
- **UI Validation:** date range validation, empty state, truncate + tooltip (M2, M4, M7).
- **Business Logic:** filter trạng thái cứng, pagination size, sort DESC (M1, M3).
- **Data Integrity:** Timeline từ AUDIT_LOG bất biến; không có entry nào bị ẩn; read-only enforcement (M5, M6).
- **Error Handling:** ERR-HD-TK-01, INF-HD-TK-01, mất mạng khi load timeline (M7).
- **Performance:** list ≤ 100K < 2s; detail + timeline < 3s p95 (M9).

---

## BƯỚC 5 — RBT & TC GENERATION

### Chiến lược Risk-Based

| Risk Level | Module | Lý do | Số TC |
|-----------|--------|------|-------|
| **HIGH** | M1 (ACC), M5 (TML), M6 (ROE), M9 (NFR) | Phân quyền dữ liệu công vụ, audit trail pháp lý, read-only enforcement, performance cam kết | 36 |
| **MEDIUM** | M2 (FIL), M3 (LST), M4 (DSP), M7 (ERR), M8 (EXP) | UI logic chuẩn, validation cơ bản | 22 |
| **LOW** | M4 (badge màu), M2 (Xóa lọc), M3 (sort) | Hiển thị thuần | 4 |

### Kỹ thuật áp dụng
- **Equivalence Partitioning (EP):** keyword (alnum/unicode/empty/too long), lĩnh vực (có/không trong danh mục), user-role (TW/BN/ĐP/QTHT/khác).
- **Boundary Value Analysis (BVA):** pagination (dòng 20/21/40/41), keyword length (0/1/255/256), ngày (tu=den, tu<den, tu>den), max 10.000 rows Excel (9999/10000/10001).
- **Decision Table:** ma trận `trang_thai × quyền` trong tab Hoàn thành.
- **State Transition:** chuyển tab (Tất cả ↔ Hoàn thành), chuyển trang pagination, mở/đóng accordion.

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

### Ký hiệu
- **TC ID format:** `LDN_FR2_09_<MODULE>_<SỐ>` (ví dụ `LDN_FR2_09_ACC_01`).
- **Pre-condition chung:** User đã đăng nhập hệ thống (BR-AUTH-01); có quyền theo role ghi rõ trong pre-condition; đã ở SCR-II-01.
- **Notation trạng thái:** DA=`DA_DUYET`, CK=`CONG_KHAI`, HT=`HOAN_THANH`.

---

### PART 1 — M1. ACCESS & PHÂN QUYỀN (8 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_ACC_01 | M1-ACC | High | Tab "Hoàn thành" filter đúng 3 trạng thái DA/CK/HT | User `cbnv_tw_01` role CB_NV_TW; DB có đủ mẫu: 5×`DA_DUYET`, 3×`CONG_KHAI`, 2×`HOAN_THANH`, 4×`DANG_XU_LY`, 1×`HUY` cùng don_vi_id=TW | 1. Click tab "Hoàn thành"<br>2. Quan sát danh sách<br>3. Đếm tổng số bản ghi | 1. Tab active, URL filter `?trang_thai=DA_DUYET,CONG_KHAI,HOAN_THANH`<br>2. Hiển thị 10 bản ghi (5+3+2)<br>3. Không có bản ghi `DANG_XU_LY` hay `HUY` | Critical | keyword=empty; trạng thái mix 15 bản ghi |
| LDN_FR2_09_ACC_02 | M1-ACC | High | Bản ghi `HUY` KHÔNG xuất hiện ở tab Hoàn thành (flag mâu thuẫn SRS vs UX) | Cùng pre-condition ACC_01 | 1. Click tab Hoàn thành<br>2. Tìm mã HD có trạng thái=HUY | 1. Tab load<br>2. Không thấy HD trạng thái HUY → khớp SRS. Nếu thấy → FAIL, ghi defect "UX MH-02.1 mâu thuẫn SRS FR-II-09" | High | 1 bản ghi `HUY` ma_hoi_dap=`HD-20260301-0099` |
| LDN_FR2_09_ACC_03 | M1-ACC | High | Bản ghi `DANG_XU_LY` KHÔNG lọt vào tab Hoàn thành | Cùng pre-condition ACC_01 | 1. Click tab Hoàn thành<br>2. Sort theo ngày tạo ASC<br>3. Tìm bản ghi có trạng thái `DANG_XU_LY` | 1-2. Tab load<br>3. Không xuất hiện — đúng filter cứng BR-FR2-09 | Critical | 4 bản ghi `DANG_XU_LY` |
| LDN_FR2_09_ACC_04 | M1-ACC | High | BR-AUTH-08: CB NV BN A không thấy dữ liệu BN B | User `cbnv_bn_a` thuộc BN_A; DB: 3 hồ sơ DA của BN_A + 3 hồ sơ DA của BN_B | 1. Login `cbnv_bn_a`<br>2. Vào tab Hoàn thành<br>3. Đếm bản ghi<br>4. Check `don_vi_id` từng bản ghi | 1-2. Tab load<br>3. Chính xác 3 bản ghi<br>4. Tất cả `don_vi_id=BN_A`, KHÔNG có BN_B | Critical | 6 bản ghi DA cross BN |
| LDN_FR2_09_ACC_05 | M1-ACC | High | BR-AUTH-08: TW thấy cả TW + BN + ĐP (cha thấy con) | User `cbnv_tw_01`; DB: 2×TW + 2×BN + 2×ĐP trạng thái DA | 1. Login `cbnv_tw_01`<br>2. Vào tab Hoàn thành<br>3. Đếm bản ghi | 1-2. Tab load<br>3. Đủ 6 bản ghi (2+2+2), hiển thị cột Đơn vị = 3 đơn vị khác nhau | Critical | 6 bản ghi mix 3 cấp |
| LDN_FR2_09_ACC_06 | M1-ACC | High | BR-AUTH-08: BN KHÔNG thấy ĐP trực thuộc | User `cbnv_bn_a`; DB: 2 hồ sơ DA của BN_A + 3 hồ sơ DA của ĐP_trực_thuộc_BN_A | 1. Login `cbnv_bn_a`<br>2. Vào tab Hoàn thành<br>3. Đếm bản ghi | 1-2. Tab load<br>3. Chỉ thấy 2 bản ghi BN_A — đúng BR-AUTH-04 (BN KHÔNG thấy ĐP) | Critical | 5 bản ghi (2 BN+3 ĐP) |
| LDN_FR2_09_ACC_07 | M1-ACC | High | User DN (role DN) không được truy cập tab Hoàn thành ở CMS | User `dn_01` role DN đăng nhập CMS bằng URL direct | 1. Login DN<br>2. Gõ URL `/cms/hoi-dap?tab=hoan-thanh` | 1. Login thành công (nếu có portal chung)<br>2. Server trả 403 "Không có quyền truy cập" — đúng ma trận RBAC | Critical | URL direct truy cập CMS |
| LDN_FR2_09_ACC_08 | M1-ACC | Medium | QTHT có quyền R toàn quốc — thấy hết dữ liệu | User `qtht_01` role QTHT; DB: 15 bản ghi DA/CK/HT từ cả 3 cấp | 1. Login `qtht_01`<br>2. Vào tab Hoàn thành<br>3. Đếm tổng | 1-2. Tab load<br>3. Đủ 15 bản ghi — quyền R toàn quốc | High | 15 bản ghi |

---

### PART 2 — M2. BỘ LỌC & TÌM KIẾM (10 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_FIL_01 | M2-FIL | Medium | Full-text search keyword khớp nội dung câu hỏi | 3 bản ghi DA: HD#1 `noi_dung="thủ tục thành lập doanh nghiệp"`, HD#2 `noi_dung="giải thể công ty"`, HD#3 `noi_dung="thành lập chi nhánh"` | 1. Gõ keyword = "thành lập"<br>2. Click Tìm kiếm | 1-2. URL có `?keyword=thành+lập`, trả 2 bản ghi (HD#1, HD#3), bôi vàng từ khoá | High | keyword="thành lập" |
| LDN_FR2_09_FIL_02 | M2-FIL | Medium | Keyword khớp `ma_hoi_dap` chính xác | HD#1 ma=`HD-20260101-0001`, HD#2 ma=`HD-20260101-0002` | 1. Gõ keyword `HD-20260101-0001`<br>2. Tìm kiếm | 1-2. Trả đúng 1 bản ghi HD#1 | High | keyword=`HD-20260101-0001` |
| LDN_FR2_09_FIL_03 | M2-FIL | Medium | Keyword unicode có dấu tiếng Việt + case-insensitive | HD#1 `noi_dung="NGHỊ ĐỊNH 01"` | 1. Gõ keyword = "nghị định"<br>2. Tìm kiếm | 1-2. Trả HD#1 (FTS Vietnamese + case-insensitive) | Medium | keyword="nghị định" |
| LDN_FR2_09_FIL_04 | M2-FIL | Medium | Keyword rỗng = bỏ filter text, danh sách đầy đủ | 5 bản ghi DA | 1. Xoá keyword rỗng<br>2. Tìm kiếm | 1-2. Trả full 5 bản ghi — keyword rỗng bỏ qua | Medium | keyword="" |
| LDN_FR2_09_FIL_05 | M2-FIL | Low | Filter lĩnh vực trả đúng tập con | HD#1 linh_vuc="Luật DN", HD#2 "Luật LĐ", HD#3 "Luật DN" | 1. Chọn Lĩnh vực="Luật DN"<br>2. Tìm kiếm | 1-2. Trả 2 bản ghi (HD#1, HD#3) | Medium | linh_vuc_id=LDN |
| LDN_FR2_09_FIL_06 | M2-FIL | Low | Filter Lĩnh vực = "Tất cả" trả đầy đủ | 3 bản ghi DA | 1. Chọn Lĩnh vực="Tất cả"<br>2. Tìm kiếm | 1-2. Trả 3 bản ghi (không áp filter) | Low | linh_vuc_id=null |
| LDN_FR2_09_FIL_07 | M2-FIL | High | BVA ngày: `tu_ngay=den_ngay` (biên) | HD#1 ngay_tao=`2026-03-15 10:00` | 1. tu_ngay=`15/03/2026`<br>2. den_ngay=`15/03/2026`<br>3. Tìm kiếm | 1-3. Trả đúng 1 bản ghi HD#1 — biên INCLUSIVE | High | date=`15/03/2026` |
| LDN_FR2_09_FIL_08 | M2-FIL | High | BVA ngày: `tu_ngay < den_ngay` hợp lệ | HD#1 `15/03`, HD#2 `20/03`, HD#3 `25/03` | 1. tu_ngay=`16/03/2026`<br>2. den_ngay=`22/03/2026`<br>3. Tìm kiếm | 1-3. Trả 1 bản ghi HD#2 (20/03) | High | từ 16-22/03 |
| LDN_FR2_09_FIL_09 | M2-FIL | High | BVA ngày: `tu_ngay > den_ngay` → ERR-HD-TK-01 | (DB bất kỳ) | 1. tu_ngay=`01/05/2026`<br>2. den_ngay=`01/04/2026`<br>3. Tìm kiếm | 1-3. Client validation chặn, toast đỏ "Ngày bắt đầu phải trước ngày kết thúc" (ERR-HD-TK-01); KHÔNG gọi API | High | tu>den |
| LDN_FR2_09_FIL_10 | M2-FIL | Low | Nút "Xóa bộ lọc" reset toàn bộ filter | Đang có filter: keyword="abc", lĩnh vực="Luật DN", tu_ngay=`01/03/2026` | 1. Click "Xóa bộ lọc" | 1. keyword rỗng, lĩnh vực="Tất cả", ngày rỗng, URL reset, danh sách hiển thị toàn bộ bản ghi tab Hoàn thành | Medium | — |

---

### PART 3 — M3. DANH SÁCH & PHÂN TRANG (7 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_LST_01 | M3-LST | Medium | Default page size = 20, hiển thị chính xác 20 dòng | DB có 45 bản ghi DA | 1. Vào tab Hoàn thành | 1. Hiển thị 20 dòng trang 1; pagination hiện "1-20 / 45"; có 3 trang | High | 45 bản ghi |
| LDN_FR2_09_LST_02 | M3-LST | Medium | BVA: Tổng đúng 20 bản ghi → không hiển thị nút trang 2 | DB có 20 bản ghi DA | 1. Vào tab Hoàn thành | 1. Pagination "1-20 / 20"; nút › disabled | Medium | 20 bản ghi |
| LDN_FR2_09_LST_03 | M3-LST | Medium | BVA: 21 bản ghi → trang 2 chỉ có 1 dòng | DB có 21 bản ghi DA | 1. Vào tab Hoàn thành<br>2. Chuyển trang 2 | 1. Trang 1: 20 dòng<br>2. Trang 2: đúng 1 dòng, "21-21 / 21" | Medium | 21 bản ghi |
| LDN_FR2_09_LST_04 | M3-LST | Medium | Thay đổi page-size 20 → 50 | DB 45 bản ghi | 1. Vào tab<br>2. Dropdown "20/trang" → chọn "50/trang" | 1. 20 dòng<br>2. Reload hiển thị 45 dòng, 1 trang, "1-45 / 45" | Medium | page-size 50 |
| LDN_FR2_09_LST_05 | M3-LST | Low | Page-size 10 → 45 bản ghi chia 5 trang | DB 45 bản ghi | 1. Chọn page-size 10<br>2. Chuyển trang 5 | 1. 10 dòng, 5 trang<br>2. Trang 5: 5 dòng, "41-45 / 45" | Medium | page-size 10 |
| LDN_FR2_09_LST_06 | M3-LST | Low | Sort mặc định `ngay_tao DESC` | HD#1=01/01, HD#2=15/02, HD#3=10/03 | 1. Vào tab Hoàn thành | 1. Thứ tự: HD#3 → HD#2 → HD#1 (DESC) | Medium | 3 bản ghi ngày khác nhau |
| LDN_FR2_09_LST_07 | M3-LST | Low | Click header "Ngày tạo" đảo sort ASC | Như LST_06 | 1. Click header "Ngày tạo"<br>2. Observe | 1-2. Thứ tự: HD#1 → HD#2 → HD#3; icon ▲ | Low | — |

---

### PART 4 — M4. HIỂN THỊ CỘT & FORMAT (6 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_DSP_01 | M4-DSP | Medium | Truncate `noi_dung` tại 200 ký tự + "..." | HD#1 `noi_dung` dài 350 ký tự | 1. Vào tab Hoàn thành<br>2. Xem cột Nội dung của HD#1 | 1-2. Hiển thị chính xác 200 ký tự đầu + "..." | Medium | noi_dung=350 chars |
| LDN_FR2_09_DSP_02 | M4-DSP | Medium | Hover cột Nội dung → tooltip 500 ký tự | HD#1 `noi_dung` dài 750 ký tự | 1. Hover dòng HD#1 cột Nội dung | 1. Tooltip hiện 500 ký tự đầu + "..." | Medium | noi_dung=750 chars |
| LDN_FR2_09_DSP_03 | M4-DSP | Low | Badge `DA_DUYET` màu xanh lá đậm | HD#1 trạng thái=`DA_DUYET` | 1. Quan sát cột Trạng thái HD#1 | 1. Badge "Đã duyệt", màu xanh lá đậm theo SM-HOIDAP | Low | DA_DUYET |
| LDN_FR2_09_DSP_04 | M4-DSP | Low | Badge `CONG_KHAI` màu tím | HD#2 `CONG_KHAI` | 1. Quan sát Trạng thái HD#2 | 1. Badge "Công khai", màu tím | Low | CONG_KHAI |
| LDN_FR2_09_DSP_05 | M4-DSP | Low | Badge `HOAN_THANH` màu xám | HD#3 `HOAN_THANH` | 1. Quan sát Trạng thái HD#3 | 1. Badge "Hoàn thành", màu xám | Low | HOAN_THANH |
| LDN_FR2_09_DSP_06 | M4-DSP | Medium | Format `ngay_tao` = dd/mm/yyyy HH:mm | HD#1 ngay_tao=`2026-01-15 09:30:45` | 1. Quan sát cột Ngày tạo HD#1 | 1. Hiển thị `15/01/2026 09:30` — KHÔNG có giây | Medium | datetime |

---

### PART 5 — M5. CHI TIẾT & TIMELINE (8 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_TML_01 | M5-TML | Medium | Click `ma_hoi_dap` → mở SCR-II-02 giữ filter tab Hoàn thành | HD#1 `ma=HD-20260101-0001`, trạng thái=DA; đang ở tab Hoàn thành | 1. Click link `HD-20260101-0001`<br>2. Quan sát URL + breadcrumb | 1-2. Navigate `/hoi-dap/HD-20260101-0001`; breadcrumb "Hỏi đáp > Quản lý > Chi tiết #HD-20260101-0001"; nút "← Quay lại" giữ filter tab Hoàn thành | High | HD-20260101-0001 |
| LDN_FR2_09_TML_02 | M5-TML | High | Timeline render đúng tất cả entry AUDIT_LOG (bất biến) | HD#1 có 6 entry AUDIT_LOG: CREATE→TIEP_NHAN→PHAN_CONG→SOAN_PH→CHO_PD→DA_DUYET | 1. Mở HD#1<br>2. Mở accordion "Lịch sử xử lý"<br>3. Đếm entry | 1-2. Accordion mở<br>3. Đủ 6 entry theo đúng thứ tự thời gian ASC (cũ→mới), mỗi entry có: thời gian, tên người, hành động, giá trị cũ→mới | Critical | 6 entry audit |
| LDN_FR2_09_TML_03 | M5-TML | High | Timeline: entry hiển thị đúng format "HH:mm dd/mm/yyyy — {Tên} — {Hành động}" | Entry CREATE thời gian `2026-01-15 09:30:45`, người `Nguyễn Văn A` | 1. Mở Timeline<br>2. Xem entry CREATE | 1-2. Hiển thị "09:30 15/01/2026 — Nguyễn Văn A — Tạo mới hồ sơ" | High | entry format |
| LDN_FR2_09_TML_04 | M5-TML | High | Timeline hiển thị giá trị cũ→mới cho UPDATE trạng thái | Entry PHAN_CONG có `old_value={trang_thai:TIEP_NHAN, nguoi_xu_ly:null}`, `new_value={trang_thai:DANG_XU_LY, nguoi_xu_ly:"B"}` | 1. Mở Timeline<br>2. Click expand entry PHAN_CONG | 1-2. Expand cho thấy diff "trạng thái: TIEP_NHAN → DANG_XU_LY", "người xử lý: (rỗng) → B" | High | entry diff |
| LDN_FR2_09_TML_05 | M5-TML | High | Timeline KHÔNG cho phép edit/xoá entry — UI chỉ đọc | HD#1 có 6 entry; user CB_NV | 1. Mở Timeline<br>2. Hover + right-click lên entry<br>3. Inspect DOM tìm nút Sửa/Xoá | 1-3. Không có nút Sửa/Xoá; không có context menu edit. Entry là `<div>` text tĩnh. BR-FLOW-03 + SEC-05 immutable | Critical | — |
| LDN_FR2_09_TML_06 | M5-TML | Medium | Auto-scroll đến entry mới nhất khi mở accordion | HD#1 có 50 entry (dài) | 1. Mở chi tiết HD#1<br>2. Mở accordion Timeline | 1-2. Accordion scroll xuống entry #50 (mới nhất) — KHÔNG cần scroll tay | Medium | 50 entries |
| LDN_FR2_09_TML_07 | M5-TML | Medium | Trạng thái stepper SM-HOIDAP highlight đúng trạng thái hiện tại | HD#1 trạng thái=`DA_DUYET` | 1. Mở chi tiết HD#1<br>2. Quan sát stepper đầu trang | 1-2. 6 bước: Mới → Tiếp nhận → Đang xử lý → Chờ duyệt → **Đã duyệt** (highlight) → Công khai/Hoàn thành. Bước 5 có icon tick xanh | High | DA_DUYET |
| LDN_FR2_09_TML_08 | M5-TML | Medium | Trạng thái `HOAN_THANH` hiện stepper bước cuối highlight | HD#3 `HOAN_THANH` | 1. Mở chi tiết HD#3 | 1. Stepper bước 6 "Hoàn thành" highlight + tick | Medium | HOAN_THANH |

---

### PART 6 — M6. READ-ONLY ENFORCEMENT (7 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_ROE_01 | M6-ROE | High | Bản ghi `DA_DUYET`: ẩn/disable nút Sửa & Xóa trong cột Hành động danh sách | HD#1 DA trong tab Hoàn thành | 1. Vào tab Hoàn thành<br>2. Hover cột Hành động HD#1 | 1-2. Chỉ có icon "Xem" (mắt); KHÔNG có icon Sửa, Xoá | Critical | DA_DUYET |
| LDN_FR2_09_ROE_02 | M6-ROE | High | Bản ghi `CONG_KHAI`: nút "Hủy công khai" vẫn visible (FR-II-08), KHÔNG thuộc FR-II-09 | HD#2 CK; user CB_NV | 1. Mở chi tiết HD#2 | 1. Nút "Hủy công khai" hiển thị (FR-II-08); KHÔNG có nút Sửa/Xoá. FR-II-09 read-only không chặn các action lifecycle hợp lệ | High | CONG_KHAI |
| LDN_FR2_09_ROE_03 | M6-ROE | High | Bản ghi `HOAN_THANH`: KHÔNG có nút nào ngoài "Xem" | HD#3 HT | 1. Mở tab Hoàn thành<br>2. Hover HD#3<br>3. Mở chi tiết | 1-3. Cột Hành động chỉ "Xem"; chi tiết không có nút ghi nào | Critical | HOAN_THANH |
| LDN_FR2_09_ROE_04 | M6-ROE | High | Batch delete tab Hoàn thành: nút Xoá hàng loạt ẩn | Tick chọn 3 HD (DA+CK+HT) | 1. Tick 3 bản ghi<br>2. Quan sát action-bar | 1-2. Action-bar không có "Xoá hàng loạt" vì tab Hoàn thành. MH-02.1 hàng 33: chỉ Tab Tất cả/Mới/Đang xử lý | High | batch select |
| LDN_FR2_09_ROE_05 | M6-ROE | High | Gọi API `PUT /hoi-dap/{id}` trên bản ghi DA → server reject 403 | HD#1 DA; có `X-CSRF` + token CB_NV hợp lệ | 1. Mở DevTools<br>2. `fetch('/api/hoi-dap/HD-...', {method:'PUT', body:{noi_dung:'hack'}})` | 1-2. Server trả 403 "Không cho phép cập nhật bản ghi đã duyệt" — BR-FLOW-03. DB không bị thay đổi | Critical | direct API |
| LDN_FR2_09_ROE_06 | M6-ROE | High | Gọi API `DELETE /hoi-dap/{id}` trên bản ghi CK → reject | HD#2 CK | 1. DevTools<br>2. `fetch('/api/hoi-dap/HD-...', {method:'DELETE'})` | 1-2. Server 403 "Không cho phép xoá bản ghi đã duyệt"; audit log ghi "DELETE_ATTEMPT_BLOCKED" | Critical | direct API DELETE |
| LDN_FR2_09_ROE_07 | M6-ROE | Medium | QTHT vẫn không thấy nút Sửa/Xoá trên UI FR-II-09 (force-edit qua path khác) | User QTHT | 1. Login QTHT<br>2. Vào tab Hoàn thành<br>3. Mở chi tiết HD#1 | 1-3. QTHT có R toàn quốc; tuy nhiên UI FR-II-09 KHÔNG hiện nút Sửa/Xoá. QTHT phải vào màn quản trị hệ thống để force-edit (ngoài scope FR-II-09) | High | QTHT |

---

### PART 7 — M7. EMPTY STATE & ERROR (5 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_ERR_01 | M7-ERR | High | Validation `tu_ngay > den_ngay` → ERR-HD-TK-01 | Tab Hoàn thành | 1. tu_ngay=`01/06/2026`<br>2. den_ngay=`01/05/2026`<br>3. Click Tìm kiếm | 1-3. Toast đỏ "Ngày bắt đầu phải trước ngày kết thúc" (ERR-HD-TK-01); field `tu_ngay` border đỏ; KHÔNG gọi API | High | tu>den |
| LDN_FR2_09_ERR_02 | M7-ERR | Medium | Empty state INF-HD-TK-01 khi filter không có kết quả | DB không có HD nào match filter | 1. keyword="xyznomatch123"<br>2. Tìm kiếm | 1-2. Bảng hiện placeholder chính giữa "Không tìm thấy hỏi đáp phù hợp" (INF-HD-TK-01); pagination "0-0 / 0" | Medium | keyword không match |
| LDN_FR2_09_ERR_03 | M7-ERR | Medium | Mất mạng lúc load danh sách → hiện error banner + nút Thử lại | Tab Hoàn thành; disconnect network | 1. Click tab Hoàn thành<br>2. (disconnect trước)<br>3. Quan sát | 1-3. Banner đỏ "Không thể tải dữ liệu. Vui lòng thử lại" + nút "Thử lại"; KHÔNG crash trang | High | offline |
| LDN_FR2_09_ERR_04 | M7-ERR | Medium | Mất mạng khi mở Timeline → fallback message | HD#1 chi tiết đã load; disconnect trước khi mở accordion | 1. Disconnect<br>2. Mở accordion Lịch sử | 1-2. Accordion hiện spinner rồi chuyển sang "Không tải được lịch sử. Thử lại" | Medium | offline timeline |
| LDN_FR2_09_ERR_05 | M7-ERR | Low | Tìm kiếm với 0 filter + 0 dữ liệu (DB trống) | Tab Hoàn thành; DB trắng | 1. Vào tab | 1. "Chưa có hỏi đáp nào đã hoàn thành. Hiển thị 0-0 / 0" | Low | DB empty |

---

### PART 8 — M8. XUẤT EXCEL (3 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_EXP_01 | M8-EXP | Medium | Xuất Excel theo filter hiện tại | Tab Hoàn thành; filter lĩnh vực="Luật DN", khớp 15 bản ghi | 1. Click "Xuất Excel (.xlsx)" | 1. Tải file `hoi_dap_da_xu_ly_YYYYMMDD_HHmm.xlsx`; mở ra có 15 dòng + header tiếng Việt (`Mã HD, Nội dung, Lĩnh vực, Trạng thái, Ngày tạo, Người duyệt, Ngày duyệt`) | High | filter=LDN |
| LDN_FR2_09_EXP_02 | M8-EXP | Medium | BVA 10.000: xuất 10.000 rows OK, 10.001 hiện WRN-HD-01 | DB có 10.001 bản ghi DA khớp filter | 1. Click "Xuất Excel" | 1. Dialog cảnh báo "Kết quả vượt 10.000 bản ghi. Hệ thống sẽ chỉ xuất 10.000 đầu" (WRN-HD-01); user Xác nhận → file 10.000 dòng | High | 10.001 bản ghi |
| LDN_FR2_09_EXP_03 | M8-EXP | Low | Xuất Excel khi 0 bản ghi → nút disabled hoặc toast | Tab Hoàn thành sau filter empty | 1. Filter không match<br>2. Click Xuất Excel | 1-2. Nút Xuất disabled (tooltip "Không có dữ liệu để xuất") hoặc toast "Không có dữ liệu" | Medium | 0 rows |

---

### PART 9 — M9. NFR (Performance + Security) (9 TC)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|-----------|----------------|----------|-----------|
| LDN_FR2_09_NFR_01 | M9-NFR | High | PERF-04: danh sách 100K bản ghi < 2s | DB seed 100K bản ghi DA khớp phạm vi CB_NV_TW; môi trường prod-like, 500 concurrent users | 1. Login CB_NV_TW<br>2. Vào tab Hoàn thành<br>3. Đo TTI (Time To Interactive) | 1-3. Danh sách render xong < 2.000 ms (PERF-04); không có query N+1 | Critical | 100K rows, 500 CCU |
| LDN_FR2_09_NFR_02 | M9-NFR | High | BVA PERF-04: 150K bản ghi < 3s | DB 150K bản ghi (vượt 100K) | 1. Vào tab | 1. TTI < 3.000 ms (PERF-04 boundary > 100K) | High | 150K rows |
| LDN_FR2_09_NFR_03 | M9-NFR | High | PERF-01: mở chi tiết + Timeline < 3s p95 | HD#1 có 200 entry AUDIT_LOG; chạy 100 lần đo p95 | 1. Script mở SCR-II-02 100 lần | 1. p95 < 3.000 ms (PERF-01); p99 < 5.000 ms | Critical | 200 entry, p95 |
| LDN_FR2_09_NFR_04 | M9-NFR | Medium | Timeline lazy-load khi > 500 entry | HD#1 có 500 entry AUDIT_LOG | 1. Mở chi tiết<br>2. Mở Timeline<br>3. Scroll up | 1-3. Load batch đầu ~100 entry mới nhất; scroll up lazy-load batch cũ hơn. Không đơ trình duyệt | High | 500 entry |
| LDN_FR2_09_NFR_05 | M9-NFR | High | SEC-04 IDOR: cross-đơn vị thử đoán URL → chặn | User CB_NV_BN_A; HD#9 thuộc BN_B có ma=`HD-20260101-0099` | 1. Login CB_NV_BN_A<br>2. Gõ URL `/hoi-dap/HD-20260101-0099` | 1-2. Server trả 403 "Không có quyền"; KHÔNG leak nội dung hay ma_hoi_dap | Critical | IDOR cross-đv |
| LDN_FR2_09_NFR_06 | M9-NFR | High | SEC-04: API `GET /hoi-dap?tab=hoan-thanh` không leak `don_vi_id` khác | Token CB_NV_BN_A | 1. Postman `GET /api/hoi-dap?trang_thai=DA_DUYET,CONG_KHAI,HOAN_THANH`<br>2. Kiểm response | 1-2. Response chỉ chứa bản ghi BN_A; không có `don_vi_id=BN_B` hay TW | Critical | API scope |
| LDN_FR2_09_NFR_07 | M9-NFR | High | BR-AUTH-08: chuyển đơn vị user → danh sách đổi ngay | User CB_NV_BN_A vừa được chuyển sang BN_B lúc runtime | 1. Admin đổi `don_vi_id` của user A từ BN_A → BN_B<br>2. User A logout/login<br>3. Vào tab Hoàn thành | 1-3. Danh sách hiện chỉ BN_B; dữ liệu cũ BN_A không còn thấy | High | reassign user |
| LDN_FR2_09_NFR_08 | M9-NFR | High | XSS: keyword chứa `<script>alert(1)</script>` | Tab Hoàn thành | 1. Paste keyword `<script>alert(1)</script>`<br>2. Tìm kiếm<br>3. Quan sát | 1-3. Không chạy alert; keyword hiển thị trên URL và breadcrumb đã escape HTML (`&lt;script&gt;`) | Critical | XSS payload |
| LDN_FR2_09_NFR_09 | M9-NFR | High | SQL-Injection: keyword `' OR 1=1--` | Tab Hoàn thành | 1. keyword `' OR 1=1--`<br>2. Tìm kiếm | 1-2. Parameterized query xử lý; kết quả = 0 hoặc match literal; KHÔNG trả toàn bộ bảng; WAF log warning | Critical | SQLi payload |

---

## TỔNG KẾT

| Thống kê | Giá trị |
|---------|---------|
| Tổng số TC | **62** |
| HIGH risk | 36 (58%) |
| MEDIUM risk | 22 (35%) |
| LOW risk | 4 (7%) |
| Critical priority | 13 |
| High priority | 26 |
| Medium priority | 20 |
| Low priority | 3 |

### Coverage matrix (REQ × TC)

- REQ-09-01 → ACC-01/02/03/07
- REQ-09-02 → ACC-04/05/06/08, NFR-05/06/07
- REQ-09-03 → LST-01..05
- REQ-09-04 → FIL-01/02/03/04
- REQ-09-05 → FIL-05/06
- REQ-09-06 → FIL-07/08/09, ERR-01
- REQ-09-07 → FIL-10
- REQ-09-08 → LST-06/07
- REQ-09-09 → DSP-01/02
- REQ-09-10 → DSP-03/04/05
- REQ-09-11 → TML-01
- REQ-09-12 → TML-02/03/04/05
- REQ-09-13 → TML-06
- REQ-09-14 → ROE-01..07
- REQ-09-15 → ERR-02
- REQ-09-16 → EXP-01/02/03
- REQ-09-17 → NFR-01/02
- REQ-09-18 → NFR-03/04
- REQ-09-19 → NFR-05/06/07
- REQ-09-20 → NFR-08/09

### Ambiguities cần CĐT/PO xác nhận trước khi execute (không block generate)
1. **Q1 — Tab Hoàn thành filter trạng thái:** SRS = `DA_DUYET+CONG_KHAI+HOAN_THANH`, UX MH-02.1 = `HOAN_THANH+HUY`. Hiện tại TC ACC-01/02/03 đang theo **SRS**. Nếu PO chốt theo UX, sửa expected của ACC-02 và ACC-03, thêm TC cho `HUY`.
2. **Q2 — Page-size dropdown:** đang giả định có 10/20/50/100 như SCR-II-01 chung.
3. **Q3 — Xuất Excel ở tab Hoàn thành:** giả định kế thừa SCR-II-01 + ràng buộc WRN-HD-01. Nếu SRS FR-II-09 chốt chỉ-đọc-không-export, remove PART 8.
4. **Q4 — Pagination timeline:** giả định lazy-load > 500 entry (NFR-04). Nếu SRS chốt full render, remove NFR-04.

---

> **Định danh file:** `test_cases_fr_ii_09.md` • **Phương pháp:** AI-RBT FULL 6 bước • **Nguồn chân lý:** SRS v3.0 (NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) • **Ngày:** 2026-04-19
