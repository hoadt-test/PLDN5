# TEST CASES — FR-II-05: Tìm kiếm hỏi đáp đã tiếp nhận

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-05 — Tìm kiếm hỏi đáp đã tiếp nhận (UC14) |
| **Màn hình chính** | SCR-II-02 — Chi tiết & Soạn Phản hồi (panel/widget Tìm kiếm hỏi đáp đã tiếp nhận) |
| **Actor** | Cán bộ Nghiệp vụ TW / Bộ Ngành / Địa phương (R) — Read-only, không CUD |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước (chạy liền 1 mạch theo yêu cầu user) |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 56 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) — kế thừa FR-II-02 + filter cứng `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` |

> ⚠️ **Lưu ý về prototype:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` — file thực tế là `input/prototype/bao-cao/hoi-dap.html`, là màn **Báo cáo thống kê hỏi đáp pháp lý** (KPI tổng hợp + biểu đồ phân bổ theo lĩnh vực + bảng thống kê theo đơn vị) thuộc nhóm **FR-IX (Báo cáo)**, **không khớp** với FR-II-05 (Tìm kiếm hỏi đáp đã tiếp nhận tại SCR-II-02). Bộ TC dưới đây bám đúng SRS (input/output/BR/error codes) và mặc định panel tìm kiếm gắn trong SCR-II-02 (form filter + bảng kết quả paginate read-only). Nếu cần TC cho màn báo cáo, xin gọi RBT cho FR-IX (Báo cáo hỏi đáp).

> 📌 **Nhắc lại đặc trưng FR-II-05 vs FR-II-02:**
> - **FR-II-02** (UC11): Tìm kiếm tổng hợp tại SCR-II-01, KHÔNG có filter cứng trạng thái, output có thêm `ten_nguoi_gui`, `kenh_tiep_nhan`, `muc_canh_bao_sla`.
> - **FR-II-05** (UC14): Tìm kiếm tại SCR-II-02, **filter cứng `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)`**, output có thêm `nguoi_phan_cong` thay cho `ten_nguoi_gui`/`kenh_tiep_nhan`/`muc_canh_bao_sla`.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-05 là chức năng **đọc-thuần (read-only)** giúp Cán bộ Nghiệp vụ tra cứu nhanh các hồ sơ hỏi đáp **đang trong quá trình xử lý** (đã tiếp nhận, đã phân công, đang xử lý) — không bao gồm hồ sơ ở trạng thái `MOI` (chưa tiếp nhận), `CHO_PHE_DUYET`, `DA_DUYET`, `CONG_KHAI`, `HOAN_THANH`, `HUY`. Đây là tab/panel chuyên biệt giúp CB tập trung vào "công việc đang treo" của bản thân/đơn vị mà không bị nhiễu bởi hồ sơ mới hoặc đã đóng.
- **Mục tiêu MVP:**
  1. Filter cứng backend `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` áp dụng tuyệt đối, không thể bypass qua UI/API.
  2. Phân quyền dữ liệu theo đơn vị `BR-AUTH-08` (kế thừa FR-II-02): cấp ngang không nhìn thấy nhau, TW thấy toàn quốc.
  3. Tìm kiếm full-text trên `noi_dung` (`BR-DATA-08`) + lọc `linh_vuc_id`, `kenh_tiep_nhan`, `tu_ngay`, `den_ngay` với logic AND.
  4. Output đúng 9 cột theo SRS (id/ma_hoi_dap/noi_dung-truncate-200/ten_linh_vuc/nguoi_phan_cong/trang_thai/ngay_tao/deadline_sla/total_count).
  5. Validation `tu_ngay <= den_ngay` (ERR-HD-TK-01); empty state INF-HD-TK-02.
  6. Pagination 20/trang theo `BR-DATA-07`; performance < 3s với 100k records.
  7. Postcondition Read-only — KHÔNG có CUD trên màn này, không kích hoạt transition `SM-HOIDAP`.
- **Scope test:** Truy cập + Phân quyền + Filter cứng + Form filter (5 input) + Validation date + Search keyword full-text + AND logic + Output table 9 cột + Empty state + Pagination + Read-only assertion + Performance + Edge cases.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV ĐP đăng nhập → vào panel "Tìm kiếm hỏi đáp đã tiếp nhận" tại SCR-II-02 → không nhập filter → Submit → hệ thống trả về toàn bộ hồ sơ thuộc đơn vị mình ở 3 trạng thái (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY), paginate 20/trang, sort `ngay_tao DESC` |
| **Happy Path 2** | CB nhập keyword `"miễn thuế TNDN"` → Submit → hệ thống dùng full-text search (tsvector) trả về các hồ sơ chứa cụm từ trong `noi_dung` (case-insensitive, dấu tiếng Việt) |
| **Happy Path 3** | CB chọn `linh_vuc_id = "Thuế"` + `kenh_tiep_nhan = "DVC"` + khoảng ngày → Submit → kết quả AND |
| **Happy Path 4** | CB TW không filter → trả về toàn quốc (3 trạng thái) |
| **Happy Path 5** | Output table hiển thị đúng 9 cột theo SRS với `noi_dung` truncate 200 ký tự + tooltip toàn nội dung khi hover |
| **Alternate Path 1** | Click sort cột `ngay_tao` / `deadline_sla` → đảo ASC/DESC |
| **Alternate Path 2** | Đổi pageSize 20 → 50 → 100 |
| **Alternate Path 3** | Click `ma_hoi_dap` trong kết quả → điều hướng sang chi tiết SCR-II-02 của hồ sơ đó (read-only nếu không thuộc người được phân công) |
| **Alternate Path 4** | Reset filter → trả về trạng thái mặc định |
| **Alternate Path 5** | Filter chỉ với `tu_ngay` (không có `den_ngay`) → query mở từ `tu_ngay` đến hiện tại |
| **Alternate Path 6** | Filter chỉ với `den_ngay` → query mở từ epoch đến `den_ngay` |
| **Exception Path 1** | `tu_ngay > den_ngay` → ERR-HD-TK-01 *"Ngày bắt đầu phải trước ngày kết thúc"* — không gửi query, lỗi inline đỏ |
| **Exception Path 2** | Truy vấn không khớp → INF-HD-TK-02 *"Không tìm thấy hỏi đáp đã tiếp nhận phù hợp"* (empty state) |
| **Exception Path 3** | Cố gọi API trực tiếp với `trang_thai = MOI` (cố bypass filter cứng) → backend vẫn loại trừ, KHÔNG trả về record `MOI` |
| **Exception Path 4** | Cố gọi API trực tiếp với `trang_thai = DA_DUYET` → loại trừ |
| **Exception Path 5** | CB NV ĐP A query (UI/API) → KHÔNG thấy bất kỳ record nào của ĐP B (BR-AUTH-08) |
| **Exception Path 6** | User chưa đăng nhập gọi API → 401 Unauthorized (BR-AUTH-01) |
| **Exception Path 7** | Inject SQL trong keyword (vd: `' OR 1=1 --`) → ORM/parameterized query an toàn, không ảnh hưởng |
| **Exception Path 8** | Inject XSS trong keyword (vd: `<script>alert(1)</script>`) → output escape, không thực thi |
| **Exception Path 9** | Keyword quá dài (>500 ký tự) → reject hoặc truncate kèm cảnh báo |
| **Exception Path 10** | `linh_vuc_id` không tồn tại / đã xóa → trả về empty hoặc validation error |
| **Exception Path 11** | Mất kết nối khi đang query → spinner timeout, hiển thị "Có lỗi xảy ra, vui lòng thử lại" |
| **Exception Path 12** | Performance: filter trên 100k records → response < 3s (NFR Performance) |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa quy định rõ — tự giả định để chạy liền 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Vị trí UI của panel tìm kiếm này nằm ở đâu trong SCR-II-02? | **Giả định:** Là một tab/section riêng "Tìm kiếm hỏi đáp đang xử lý" hoặc widget trên dashboard nội bộ. UI gồm: filter-bar (5 input + nút Tìm/Xóa) + bảng kết quả 9 cột + pagination. |
| Q2 | Kết quả tìm kiếm có cho phép action nào không? | **Giả định:** KHÔNG (postcondition Read-only). Chỉ cho click `ma_hoi_dap` để điều hướng sang chi tiết hồ sơ (FR-II-03/06/07 tùy quyền). Không có nút Sửa/Xóa/Tiếp nhận trong kết quả search. |
| Q3 | Default pagination size? | **Giả định:** 20/trang (BR-DATA-07). User có thể đổi 10/20/50/100. |
| Q4 | Default sort? | **Giả định:** `ngay_tao DESC` (mới nhất đầu). Cho phép click sort lại theo `ngay_tao`, `deadline_sla`. |
| Q5 | Tooltip cột `noi_dung` (đã truncate 200) hiển thị bao nhiêu? | **Giả định:** Hover hiển thị tooltip đầy đủ `noi_dung` không truncate (max 5000 ký tự). |
| Q6 | Keyword full-text search hoạt động ra sao với dấu tiếng Việt? | **Giả định:** Dùng PostgreSQL `tsvector` với config `simple` + `unaccent` extension — không phân biệt hoa/thường, có/không dấu. Vd: search `"mien thue"` vẫn match `"miễn thuế"`. |
| Q7 | Có giới hạn keyword length không? | **Giả định:** Max 200 ký tự keyword. Vượt → reject với toast "Từ khóa tối đa 200 ký tự". |
| Q8 | Filter cứng backend có log ra audit không? | **Giả định:** KHÔNG audit (read-only query, không CUD). Chỉ log query performance vào APM. |
| Q9 | Khi user chuyển từ tab khác sang panel này, filter có được giữ không? | **Giả định:** Filter giữ trong session (sessionStorage) trong cùng tab browser. Đóng tab → reset. |
| Q10 | Kênh tiếp nhận filter dùng dropdown gì? | **Giả định:** 5 options: Tất cả / DVC / Cổng PLQG / Trực tiếp / Hệ thống khác. |
| Q11 | Lĩnh vực filter dùng dropdown gì? | **Giả định:** Load từ `DANH_MUC` với `loai_danh_muc='LINH_VUC_PL'`, sort theo `ten` ASC. Có option "Tất cả". |
| Q12 | Cột `nguoi_phan_cong` hiển thị gì khi `trang_thai=TIEP_NHAN` (chưa phân công)? | **Giả định:** Hiển thị `—` (em-dash) hoặc "Chưa phân công" (italic, gray). |
| Q13 | Có hỗ trợ xuất Excel kết quả tìm kiếm không? | **Giả định:** SRS không nêu — KHÔNG có nút Xuất Excel ở FR-II-05 (chỉ FR-II-01/02 có). Nếu có yêu cầu, mở thành FR mới. |
| Q14 | Hành vi khi 1 hồ sơ vừa chuyển từ `DANG_XU_LY → CHO_PHE_DUYET` ngay sau khi user search? | **Giả định:** Kết quả dùng snapshot tại thời điểm query. User cần Refresh để lấy data mới. Không real-time. |
| Q15 | Có cảnh báo SLA màu sắc trong cột `deadline_sla` không? | **Giả định:** SRS chỉ ghi `deadline_sla` format `dd/mm/yyyy` — KHÔNG có `muc_canh_bao_sla` như FR-II-02. **Không hiển thị badge SLA** trong FR-II-05 (chỉ hiển thị ngày). |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **kết hợp UI + luồng nghiệp vụ + backend filter cứng**:

| Module | Tên Module | Mô tả | Dependencies |
|--------|-----------|-------|--------------|
| M01 | **Truy cập & Phân quyền** | Đăng nhập, vào panel FR-II-05, áp dụng `BR-AUTH-01` + `BR-AUTH-08` (lọc theo `don_vi_id`) | UC115, `DON_VI` |
| M02 | **Filter cứng trạng thái (Backend)** | Mọi query bắt buộc thêm `WHERE trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` — không thể bypass | `SM-HOIDAP` |
| M03 | **Filter Bar UI** | 5 input: keyword, lĩnh vực, kênh, từ ngày, đến ngày + nút Tìm + nút Xóa filter | M01, `DANH_MUC` |
| M04 | **Validation Input** | `tu_ngay <= den_ngay` (ERR-HD-TK-01); keyword max 200 ký tự; SQL/XSS sanitize | — |
| M05 | **Full-text Search** | Tìm `keyword` trên `noi_dung` qua tsvector + unaccent (`BR-DATA-08`) | PostgreSQL tsvector |
| M06 | **AND Logic Multi-filter** | Tổ hợp nhiều filter dùng AND tại WHERE | M03 |
| M07 | **Output Table 9 cột** | Render 9 cột đúng format: `id`, `ma_hoi_dap`, `noi_dung` (truncate 200), `ten_linh_vuc`, `nguoi_phan_cong`, `trang_thai` (badge), `ngay_tao` (dd/mm/yyyy HH:mm), `deadline_sla` (dd/mm/yyyy), `total_count` | M02, M06 |
| M08 | **Empty State (INF-HD-TK-02)** | Khi query 0 kết quả → hiển thị "Không tìm thấy hỏi đáp đã tiếp nhận phù hợp" | M07 |
| M09 | **Pagination** | 20/trang mặc định (BR-DATA-07), đổi pageSize, paging next/prev/jump | M07 |
| M10 | **Sort** | Sort theo `ngay_tao` / `deadline_sla` ASC/DESC | M07 |
| M11 | **Read-only Postcondition** | KHÔNG có nút Sửa/Xóa/Tiếp nhận trên kết quả; click `ma_hoi_dap` → điều hướng read-only | M07 |
| M12 | **Performance** | Response < 3s với 100k records (NFR) | DB index + tsvector |
| M13 | **Security** | SQL Injection / XSS sanitize trong keyword & filter | M04, M05 |

---

## BƯỚC 4 — TRACEABILITY MATRIX

### Mapping Module ↔ Requirement / Business Rule

| Module | REQ (SRS) | Business Rule | Error/Warning Code | Risk Level |
|--------|-----------|---------------|--------------------|------------|
| M01 | FR-II-05 Preconditions, BR-AUTH-08 | BR-AUTH-01, BR-AUTH-08 | — | **High** |
| M02 | FR-II-05 Inputs (filter cứng) | SM-HOIDAP (3 trạng thái whitelist) | — | **High** |
| M03 | FR-II-05 Inputs (kế thừa FR-II-02) | — | — | Medium |
| M04 | FR-II-05 Error Handling | (ERR-HD-TK-01 từ FR-II-02) | ERR-HD-TK-01 | **High** |
| M05 | FR-II-05 Inputs.keyword + BR-DATA-08 | BR-DATA-08 | — | Medium |
| M06 | FR-II-05 Acceptance Criteria (AND logic) | — | — | Medium |
| M07 | FR-II-05 Outputs (9 cột) | — | — | **High** |
| M08 | FR-II-05 Error Handling E1 | — | INF-HD-TK-02 | Medium |
| M09 | FR-II-05 (Read-only paginated) | BR-DATA-07 | — | Medium |
| M10 | (UI common) | — | — | Low |
| M11 | FR-II-05 Postconditions (Read-only) | SM-HOIDAP | — | **High** |
| M12 | NFR Performance (Response < 3s) | — | — | Medium |
| M13 | NFR Security (OWASP A03 Injection) | — | — | **High** |

### High-Level Test Scenarios theo Module

| Module | Risk | High-Level Scenario |
|--------|------|---------------------|
| M01 | High | (S01) Đăng nhập đúng vai trò → thấy danh sách thuộc đơn vị; (S02) Cross-unit access bị 403 / lọc rỗng; (S03) TW thấy toàn quốc; (S04) Chưa login → 401 |
| M02 | High | (S05) Filter cứng loại trừ MOI; (S06) Loại trừ CHO_PHE_DUYET/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY; (S07) Chỉ trả về 3 trạng thái whitelist; (S08) Bypass qua API param `trang_thai=MOI` → vẫn loại |
| M03 | Medium | (S09) UI render 5 filter + nút; (S10) Dropdown lĩnh vực load từ DANH_MUC; (S11) Dropdown kênh đủ 5 options; (S12) Datepicker chuẩn |
| M04 | High | (S13) ERR-HD-TK-01 khi tu_ngay > den_ngay; (S14) Keyword > 200 ký tự reject; (S15) Boundary date hợp lệ |
| M05 | Medium | (S16) Full-text match có dấu; (S17) Match không dấu (unaccent); (S18) Case-insensitive; (S19) Match cụm từ; (S20) Empty keyword → trả tất cả |
| M06 | Medium | (S21) Tổ hợp 5 filter AND; (S22) Chỉ 1 filter; (S23) Mở từ tu_ngay; (S24) Mở đến den_ngay |
| M07 | High | (S25) 9 cột đúng SRS; (S26) noi_dung truncate 200 + tooltip full; (S27) Format ngay_tao dd/mm/yyyy HH:mm; (S28) Format deadline_sla dd/mm/yyyy; (S29) Badge trạng thái đúng màu SM-HOIDAP; (S30) nguoi_phan_cong = "—" khi TIEP_NHAN; (S31) total_count chính xác |
| M08 | Medium | (S32) INF-HD-TK-02 khi 0 kết quả; (S33) Empty state UI |
| M09 | Medium | (S34) Default 20/trang; (S35) Đổi pageSize 50/100; (S36) Next/prev/jump page; (S37) Page > tổng → về 1 |
| M10 | Low | (S38) Sort ngay_tao DESC default; (S39) Click đảo ASC; (S40) Sort deadline_sla |
| M11 | High | (S41) KHÔNG có nút Sửa/Xóa trong kết quả; (S42) Query không gây transition SM-HOIDAP; (S43) Click ma_hoi_dap → điều hướng read-only |
| M12 | Medium | (S44) Response < 3s với 100k records (full table); (S45) Response < 3s với keyword + filter |
| M13 | High | (S46) SQL injection trong keyword bị sanitize; (S47) XSS trong keyword bị escape; (S48) IDOR qua filter |

---

## BƯỚC 5 — RBT & TC GENERATION (Sinh test cases chi tiết)

### Quy ước
- **TC ID:** `LDN_FRII05_TC_<NNN>` (LDN = Luật DN, FRII05 = FR-II-05)
- **Risk Level:** High / Medium / Low (kế thừa từ Module)
- **Priority:** Critical / High / Medium / Low
- **Test Data:** Cụ thể, không placeholder
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table, State Filter Validation

### Áp dụng kỹ thuật thiết kế

**1. Decision Table — Filter cứng trạng thái (M02):**

| Trạng thái record trong DB | Có xuất hiện trong kết quả FR-II-05? |
|----------------------------|--------------------------------------|
| `MOI` | ❌ KHÔNG (filter cứng loại) |
| `TIEP_NHAN` | ✅ CÓ |
| `DA_PHAN_CONG` | ✅ CÓ |
| `DANG_XU_LY` | ✅ CÓ |
| `DA_TRA_LOI` (thoáng qua) | ❌ KHÔNG |
| `CHO_PHE_DUYET` | ❌ KHÔNG |
| `DA_DUYET` | ❌ KHÔNG |
| `CONG_KHAI` | ❌ KHÔNG |
| `HOAN_THANH` | ❌ KHÔNG |
| `HUY` | ❌ KHÔNG |
| Bất kỳ + `is_deleted=1` | ❌ KHÔNG |

**2. Decision Table — Tổ hợp filter (M06):**

| keyword | linh_vuc | kenh | tu_ngay | den_ngay | Kết quả |
|---------|----------|------|---------|----------|---------|
| ∅ | ∅ | ∅ | ∅ | ∅ | Toàn bộ 3 trạng thái thuộc đơn vị |
| "thuế" | ∅ | ∅ | ∅ | ∅ | Records chứa "thuế" |
| ∅ | Thuế | ∅ | ∅ | ∅ | Records `linh_vuc=Thuế` |
| ∅ | ∅ | DVC | ∅ | ∅ | Records `kenh=DVC` |
| ∅ | ∅ | ∅ | 01/04/26 | 03/04/26 | Records trong 3 ngày |
| "thuế" | Thuế | DVC | 01/04/26 | 03/04/26 | AND tất cả |
| `tu_ngay > den_ngay` | — | — | — | — | ERR-HD-TK-01 |

**3. BVA — `tu_ngay` vs `den_ngay`:**

| tu_ngay | den_ngay | Kết quả |
|---------|----------|---------|
| 01/04/2026 | 02/04/2026 | ✅ Hợp lệ (tu < den) |
| 01/04/2026 | 01/04/2026 | ✅ Hợp lệ (tu = den) — biên |
| 02/04/2026 | 01/04/2026 | ❌ ERR-HD-TK-01 |
| Chỉ tu_ngay | ∅ | ✅ Mở đến hiện tại |
| ∅ | Chỉ den_ngay | ✅ Mở từ epoch |
| 01/04/1900 | 01/04/2100 | ✅ Date range cực rộng — vẫn query OK |

**4. BVA — `keyword` length:**

| Length | Kết quả |
|--------|---------|
| 0 (rỗng) | ✅ Không lọc keyword |
| 1 ký tự | ✅ Hợp lệ |
| 199 ký tự | ✅ Hợp lệ |
| 200 ký tự | ✅ Hợp lệ (boundary max) |
| 201 ký tự | ❌ Reject "Từ khóa tối đa 200 ký tự" |

**5. EP — `linh_vuc_id`:**
- Hợp lệ: UUID có thực trong `DANH_MUC` với `loai_danh_muc='LINH_VUC_PL'` và `is_active=1`
- Không hợp lệ: UUID không tồn tại / đã xóa / sai format → trả empty + (optional) cảnh báo

**6. EP — `kenh_tiep_nhan`:** {DVC, CONG_PLQG, TRUC_TIEP, HE_THONG_KHAC} hợp lệ; bất cứ giá trị khác → reject hoặc trả empty.

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

### Phần 1 — M01 + M02 (Truy cập, Phân quyền, Filter cứng trạng thái) — TC 001-012

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII05_TC_001 | M01 | High | CB NV ĐP đăng nhập → vào panel FR-II-05 → chỉ thấy data đơn vị mình | User `cbnv.hanoi@btp.gov.vn` thuộc Sở TP HN; DB có 5 HD HN (TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY) + 5 HD HCM cùng trạng thái | 1. Login `cbnv.hanoi@btp.gov.vn` / `Test@123`<br>2. Vào SCR-II-02 → tab "Tìm kiếm hỏi đáp đã tiếp nhận"<br>3. Click "Tìm kiếm" (không filter)<br>4. Quan sát bảng kết quả | 1-2. Vào màn thành công, panel hiển thị filter-bar + bảng rỗng (chưa search) hoặc tự load<br>3. Loading spinner ~500ms<br>4. Bảng chỉ hiển thị 5 HD HN, total_count=5. KHÔNG có HD HCM | Critical | User HN; DB seed: 5 HD HN + 5 HD HCM |
| LDN_FRII05_TC_002 | M01 | High | CB TW không filter → thấy toàn quốc 3 trạng thái | User `cbnv.tw@btp.gov.vn`; DB có 15 HD trên 3 đơn vị (HN/HCM/BTP) ở 3 trạng thái whitelist | 1. Login user TW<br>2. Vào panel FR-II-05<br>3. Click "Tìm kiếm" | Bảng hiển thị tất cả 15 HD của HN+HCM+Cục BTTP. total_count=15 | Critical | User TW |
| LDN_FRII05_TC_003 | M01 | High | Cross-unit access — CB HN gọi API thẳng truy vấn không thấy HD HCM | User HN có JWT token; DB có HD HCM `HD-20260403-099` `trang_thai=DANG_XU_LY` | 1. Lấy token user HN<br>2. GET `/api/hoi-dap/search-tiep-nhan?keyword=` (không filter `don_vi`)<br>3. Kiểm tra response | Response chỉ chứa HD thuộc `don_vi_id=SoTP_HN`. KHÔNG có `HD-20260403-099`. BR-AUTH-08 enforce ở SQL WHERE `don_vi_id=:current_user_unit` | Critical | Token user HN |
| LDN_FRII05_TC_004 | M01 | High | User chưa login gọi API → 401 | Browser logout / không có token | GET `/api/hoi-dap/search-tiep-nhan` không kèm Authorization header | HTTP 401 Unauthorized, body `{"error":"UNAUTHORIZED","message":"Yêu cầu đăng nhập"}` | Critical | — |
| LDN_FRII05_TC_005 | M01 | High | DN không truy cập được panel — yêu cầu role nội bộ | User DN `dn001@congty.vn` | 1. Login DN<br>2. Cố vào URL panel FR-II-05 | Redirect cổng DN, hiển thị "Tài khoản này không được phép truy cập trang quản trị" | High | User DN |
| LDN_FRII05_TC_006 | M02 | High | Filter cứng loại bỏ trạng thái `MOI` | DB có 3 HD HN: 1 `MOI`, 1 `TIEP_NHAN`, 1 `DANG_XU_LY` | 1. Login user HN<br>2. Search không filter | Kết quả 2 records (TIEP_NHAN + DANG_XU_LY), KHÔNG có record `MOI`. total_count=2 | Critical | DB seed 3 HD |
| LDN_FRII05_TC_007 | M02 | High | Filter cứng loại bỏ `CHO_PHE_DUYET`, `DA_DUYET`, `CONG_KHAI`, `HOAN_THANH`, `HUY` | DB có 6 HD HN tương ứng 6 trạng thái loại | Search không filter | Kết quả rỗng (0 records). Hiển thị empty state INF-HD-TK-02 | Critical | DB seed 6 HD ngoài whitelist |
| LDN_FRII05_TC_008 | M02 | High | Chỉ trả về 3 trạng thái whitelist khi DB có đủ 8 trạng thái | DB HN có 1 record cho mỗi trạng thái: MOI, TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET, CONG_KHAI, HOAN_THANH (8 records) | Search không filter | Kết quả đúng 3 records (TIEP_NHAN + DA_PHAN_CONG + DANG_XU_LY). total_count=3 | Critical | DB seed 8 trạng thái |
| LDN_FRII05_TC_009 | M02 | High | Bypass filter cứng qua API param `trang_thai=MOI` → backend vẫn loại | User HN có token; DB có 2 HD `MOI` HN | GET `/api/hoi-dap/search-tiep-nhan?trang_thai=MOI` | Backend ignore param `trang_thai=MOI`, vẫn áp filter cứng IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY). Kết quả KHÔNG chứa record `MOI` | Critical | API bypass attempt |
| LDN_FRII05_TC_010 | M02 | High | Bypass filter cứng qua API param `trang_thai=DA_DUYET` → loại | User HN; DB có 1 HD `DA_DUYET` HN | GET `/api/hoi-dap/search-tiep-nhan?trang_thai=DA_DUYET` | Kết quả KHÔNG chứa record `DA_DUYET`. Backend loại trừ tuyệt đối | Critical | — |
| LDN_FRII05_TC_011 | M02 | High | Loại bỏ record `is_deleted=1` dù đang ở 3 trạng thái whitelist | DB có 2 HD `DANG_XU_LY` HN, 1 trong số đó `is_deleted=1` | Search không filter | Kết quả 1 record (record chưa xóa). total_count=1 | Critical | DB seed có soft-deleted |
| LDN_FRII05_TC_012 | M02 | High | Record vừa transition `MOI → TIEP_NHAN` xuất hiện ngay lần search tiếp theo | DB có 1 HD `MOI` HN | 1. Search lần 1 → empty<br>2. CB Tiếp nhận record (FR-II-03) đổi sang `TIEP_NHAN`<br>3. Search lần 2 | 1. Empty (INF-HD-TK-02)<br>3. Hiển thị 1 record vừa được tiếp nhận | High | — |

### Phần 2 — M03 + M04 (Filter Bar UI + Validation) — TC 013-022

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII05_TC_013 | M03 | Medium | UI filter-bar render đúng 5 input + 2 nút | Login CB HN | Mở panel FR-II-05 | Filter-bar hiển thị (theo thứ tự): Tìm kiếm (text), Lĩnh vực pháp lý (select), Kênh tiếp nhận (select), Từ ngày (date), Đến ngày (date), nút `[Tìm kiếm]` (primary), nút `[↻ Xóa bộ lọc]` (ghost). Layout responsive desktop ≥1024px | High | — |
| LDN_FRII05_TC_014 | M03 | Medium | Dropdown Lĩnh vực load từ DANH_MUC active | DB DANH_MUC có 6 lĩnh vực active + 1 đã `is_active=0` | Click dropdown "Lĩnh vực pháp lý" | Hiển thị "Tất cả" + 6 options active sort theo `ten` ASC. KHÔNG hiển thị option đã inactive | High | DB DANH_MUC |
| LDN_FRII05_TC_015 | M03 | Medium | Dropdown Kênh tiếp nhận đủ 5 options | — | Click dropdown "Kênh tiếp nhận" | Có 5 options: "Tất cả", "DVC", "Cổng PLQG", "Trực tiếp", "Hệ thống khác" | High | — |
| LDN_FRII05_TC_016 | M03 | Medium | Datepicker hiển thị calendar chuẩn dd/mm/yyyy | — | Click ô "Từ ngày" | Calendar popup mở, format input dd/mm/yyyy. Cho phép chọn ngày trong khoảng 01/01/1900 → 31/12/2100 | Medium | — |
| LDN_FRII05_TC_017 | M03 | Medium | Nút "Xóa bộ lọc" reset toàn bộ 5 input + URL | Đang có filter active (keyword + lĩnh vực + ngày) | Click `[↻ Xóa bộ lọc]` | Tất cả 5 input reset về default ("Tất cả" / rỗng). URL hết query params. Bảng kết quả không tự reload (giữ kết quả cũ cho đến khi user nhấn Tìm) | Medium | — |
| LDN_FRII05_TC_018 | M04 | High | ERR-HD-TK-01 — `tu_ngay > den_ngay` | — | 1. Từ ngày: `05/04/2026`<br>2. Đến ngày: `01/04/2026`<br>3. Click "Tìm kiếm" | Lỗi inline đỏ dưới Date picker: "Ngày bắt đầu phải trước ngày kết thúc" (mã `ERR-HD-TK-01`). Form KHÔNG gửi request, bảng giữ data trước đó | Critical | tu > den |
| LDN_FRII05_TC_019 | M04 | High | BVA — `tu_ngay = den_ngay` (boundary hợp lệ) | DB có 3 HD HN tạo ngày 02/04/2026 ở 3 trạng thái whitelist | Từ ngày=02/04/2026, Đến ngày=02/04/2026, Tìm kiếm | Hợp lệ. Kết quả chứa các HD `created_at` thuộc 02/04/2026 (00:00 → 23:59). total_count=3 | High | tu = den |
| LDN_FRII05_TC_020 | M04 | High | BVA — keyword 200 ký tự (boundary max) | DB có HD chứa từ "đặc biệt" trong nội dung | Keyword: chuỗi 200 ký tự kết thúc bằng "đặc biệt", Tìm kiếm | Hợp lệ, query thực thi. Counter "200/200" (style cảnh báo vàng nhưng cho qua) | High | 200 ký tự |
| LDN_FRII05_TC_021 | M04 | High | BVA — keyword 201 ký tự (vượt) | — | Keyword: 201 ký tự | Toast/inline đỏ "Từ khóa tối đa 200 ký tự". Form KHÔNG submit | High | 201 ký tự |
| LDN_FRII05_TC_022 | M04 | Medium | Nhập date sai format (vd: `32/13/2026`) | — | Từ ngày gõ thẳng `32/13/2026`, Tìm kiếm | Datepicker tự reject hoặc hiển thị "Ngày không hợp lệ". Form KHÔNG submit | Medium | Date sai |

### Phần 3 — M05 + M06 (Full-text Search + AND Logic) — TC 023-032

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII05_TC_023 | M05 | Medium | Full-text match cụm từ có dấu | DB có 3 HD HN (TIEP_NHAN) chứa "miễn thuế TNDN" + 50 HD khác | Keyword: `miễn thuế TNDN`, Tìm kiếm | Kết quả 3 records chứa cụm từ. Match bằng tsvector. URL append `?keyword=mi%E1%BB%85n+thu%E1%BA%BF+TNDN` | High | Keyword có dấu |
| LDN_FRII05_TC_024 | M05 | Medium | Full-text match không dấu (unaccent) | Cùng DB như TC_023 | Keyword: `mien thue TNDN` | Vẫn match 3 records nhờ extension `unaccent`. Kết quả như TC_023 | High | Keyword không dấu |
| LDN_FRII05_TC_025 | M05 | Medium | Case-insensitive | DB có HD chứa "Luật Doanh Nghiệp 2020" | Keyword: `luật doanh nghiệp 2020` (lowercase), Tìm kiếm | Match HD chứa "Luật Doanh Nghiệp 2020". Không phân biệt hoa/thường | Medium | Lowercase |
| LDN_FRII05_TC_026 | M05 | Medium | Match một phần từ (prefix) | DB có HD chứa "thuế GTGT" | Keyword: `thuế` | Match cả HD chứa "thuế GTGT", "thuế TNDN", "miễn thuế"... | Medium | Single keyword |
| LDN_FRII05_TC_027 | M05 | Medium | Keyword rỗng → trả về tất cả (không filter keyword) | DB có 5 HD HN whitelist | Keyword: `` (rỗng), Tìm kiếm | Kết quả 5 records (không apply điều kiện full-text) | Medium | Empty keyword |
| LDN_FRII05_TC_028 | M05 | Medium | Keyword chỉ có khoảng trắng → coi như rỗng | DB như TC_027 | Keyword: `   ` (3 spaces), Tìm kiếm | Backend trim → coi như rỗng. Kết quả 5 records | Medium | Whitespace only |
| LDN_FRII05_TC_029 | M06 | Medium | AND logic — keyword + lĩnh vực + kênh | DB có 100 HD đủ tổ hợp; 5 records thỏa CẢ 3 điều kiện | Keyword=`thuế`, Lĩnh vực=`Thuế`, Kênh=`DVC`, Tìm kiếm | Kết quả đúng 5 records thỏa `keyword match AND linh_vuc=Thuế AND kenh_tiep_nhan=DVC AND trang_thai IN (whitelist)` | High | — |
| LDN_FRII05_TC_030 | M06 | Medium | AND logic — chỉ filter khoảng ngày | DB có HD ngày 31/03 → 04/04/2026 | Từ ngày=01/04/2026, Đến ngày=03/04/2026 | Kết quả chỉ records `created_at >= 2026-04-01 00:00:00 AND created_at <= 2026-04-03 23:59:59` AND trạng thái whitelist | High | Date range |
| LDN_FRII05_TC_031 | M06 | Medium | Filter chỉ với `tu_ngay` (mở đến hiện tại) | DB có HD từ 01/01/2026 → 19/04/2026 | Từ ngày=01/04/2026, Đến ngày=trống, Tìm kiếm | Kết quả records có `created_at >= 2026-04-01` đến NOW(). Backend tự đặt den_ngay = NOW() | Medium | Open-ended |
| LDN_FRII05_TC_032 | M06 | Medium | Filter chỉ với `den_ngay` (mở từ epoch) | DB có HD năm 2025 + 2026 | Đến ngày=31/12/2025, Tìm kiếm | Kết quả records `created_at <= 2025-12-31 23:59:59` (tất cả HD năm 2025 trở về trước) | Medium | Open-start |

### Phần 4 — M07 + M08 (Output Table + Empty State) — TC 033-042

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII05_TC_033 | M07 | High | Output table render đúng 9 cột theo SRS | DB có 1 HD HN `TIEP_NHAN` đủ data | Search và quan sát header bảng | Header gồm 9 cột (theo thứ tự): STT (or `id`), `Mã hỏi đáp`, `Nội dung` (truncate 200 + tooltip), `Lĩnh vực`, `Người phân công`, `Trạng thái` (badge), `Ngày tạo`, `Hạn xử lý`. Footer hiển thị `total_count` (vd "Hiển thị 1-1 / 1 kết quả") | Critical | DB seed |
| LDN_FRII05_TC_034 | M07 | High | Cột `noi_dung` truncate đúng 200 ký tự | HD có `noi_dung` 800 ký tự | Search, quan sát cột Nội dung | Hiển thị 200 ký tự đầu + ellipsis `…`. Không cắt giữa từ tốt nhất (word-boundary nếu có) | High | HD 800 chars |
| LDN_FRII05_TC_035 | M07 | High | Hover `noi_dung` → tooltip hiển thị nội dung đầy đủ | Cùng HD TC_034 | Hover row cột Nội dung | Tooltip xuất hiện ~500ms, hiển thị toàn bộ 800 ký tự `noi_dung`, không truncate | Medium | HD 800 chars |
| LDN_FRII05_TC_036 | M07 | High | Format `ngay_tao` đúng `dd/mm/yyyy HH:mm` | HD có `created_at = 2026-04-19 14:35:22` | Quan sát cột Ngày tạo | Hiển thị `19/04/2026 14:35` (giây không hiển thị, timezone Asia/Ho_Chi_Minh) | High | — |
| LDN_FRII05_TC_037 | M07 | High | Format `deadline_sla` đúng `dd/mm/yyyy` (không có giờ) | HD có `deadline_sla = 2026-04-26` | Quan sát cột Hạn xử lý | Hiển thị `26/04/2026`. KHÔNG hiển thị giờ. KHÔNG có badge SLA màu (khác FR-II-02) | High | — |
| LDN_FRII05_TC_038 | M07 | High | Badge `trang_thai` đúng màu theo SM-HOIDAP | DB có 3 records 3 trạng thái whitelist | Search, quan sát cột Trạng thái | - `TIEP_NHAN`: badge xanh lá, text "Tiếp nhận"<br>- `DA_PHAN_CONG`: badge cyan/xanh dương, text "Đã phân công"<br>- `DANG_XU_LY`: badge vàng, text "Đang xử lý" | High | — |
| LDN_FRII05_TC_039 | M07 | High | Cột `nguoi_phan_cong` hiển thị "—" khi `trang_thai=TIEP_NHAN` | HD `TIEP_NHAN` chưa có người phân công | Quan sát cột Người phân công | Hiển thị `—` (em-dash) hoặc "Chưa phân công" (text italic, gray). KHÔNG hiển thị empty string | Medium | TIEP_NHAN |
| LDN_FRII05_TC_040 | M07 | High | Cột `nguoi_phan_cong` hiển thị tên đúng khi `DA_PHAN_CONG`/`DANG_XU_LY` | HD `DA_PHAN_CONG`, `nguoi_xu_ly_id` trỏ user "Nguyễn Văn B" | Quan sát | Hiển thị "Nguyễn Văn B" (full name từ users table). Không phải email/UUID | High | — |
| LDN_FRII05_TC_041 | M07 | High | `total_count` chính xác | DB có 27 HD HN whitelist | Search không filter | Footer: "Hiển thị 1-20 / 27 kết quả". `total_count=27` trong API response | High | — |
| LDN_FRII05_TC_042 | M08 | Medium | INF-HD-TK-02 empty state khi 0 kết quả | DB không có HD nào ở 3 trạng thái whitelist cho user HN | Search không filter | Bảng hiển thị empty state: icon search 🔍 + label "Không tìm thấy hỏi đáp đã tiếp nhận phù hợp" (mã `INF-HD-TK-02`). Severity INFO (xám/blue, không đỏ) | Medium | DB rỗng whitelist |

### Phần 5 — M09 + M10 + M11 (Pagination, Sort, Read-only) — TC 043-050

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII05_TC_043 | M09 | Medium | Pagination 20/trang mặc định, 156 records → 8 trang | DB có 156 HD HN whitelist | Search, quan sát phân trang | "Hiển thị 1-20 / 156 kết quả". Có 8 trang (trang 8 chứa 16 records). Click trang 2 → "Hiển thị 21-40 / 156". BR-DATA-07 | High | DB 156 HD |
| LDN_FRII05_TC_044 | M09 | Medium | Đổi pageSize 20 → 50 | DB có 156 HD HN | 1. Search<br>2. Đổi pageSize selector từ 20 → 50<br>3. Quan sát | Reload, hiển thị 50 records. Footer "Hiển thị 1-50 / 156". Có 4 trang | Medium | — |
| LDN_FRII05_TC_045 | M09 | Medium | Đổi pageSize → 100 | Cùng DB | Đổi pageSize → 100 | Hiển thị 100 records. Có 2 trang. URL `?size=100&page=1` | Medium | — |
| LDN_FRII05_TC_046 | M09 | Medium | Page > tổng trang sau filter → tự về trang 1 | Đang ở trang 8 (no filter, 156 records); thêm filter Lĩnh vực=Hình sự (chỉ còn 5 records → 1 trang) | Áp filter và Tìm kiếm | Tự chuyển về trang 1, hiển thị "Hiển thị 1-5 / 5 kết quả" | Medium | — |
| LDN_FRII05_TC_047 | M10 | Low | Sort `ngay_tao` mặc định DESC | DB có 5 HD nhiều ngày khác nhau | Search, quan sát thứ tự cột Ngày tạo | Mặc định sort `created_at DESC` (mới nhất đầu). Header "Ngày tạo" có icon `↓` | Medium | — |
| LDN_FRII05_TC_048 | M10 | Low | Sort `ngay_tao` đảo ASC khi click header | Cùng DB | Click header "Ngày tạo" | Sort ASC (cũ nhất đầu), icon `↑`. URL `?sort=ngay_tao,asc` | Low | — |
| LDN_FRII05_TC_049 | M11 | High | KHÔNG có nút Sửa/Xóa/Tiếp nhận trong cột hành động bảng kết quả | Search ra 5 records | Quan sát các cột | KHÔNG có cột "Hành động" với nút Sửa/Xóa/Tiếp nhận. Read-only. Chỉ có thể click `ma_hoi_dap` (link) để điều hướng | High | — |
| LDN_FRII05_TC_050 | M11 | High | Click `ma_hoi_dap` → điều hướng SCR-II-02 chi tiết của hồ sơ; query không gây transition | HD `HD-20260419-010` `trang_thai=DANG_XU_LY` HN; user HN | 1. Search ra record<br>2. Click `HD-20260419-010`<br>3. Trở về panel search<br>4. Search lại | 2. Điều hướng `/hoi-dap/chi-tiet/HD-20260419-010`. Trạng thái record vẫn `DANG_XU_LY` (không transition do search). AUDIT_LOG không có entry mới<br>4. Vẫn thấy record cũ ở trạng thái `DANG_XU_LY` | High | — |

### Phần 6 — M12 + M13 (Performance + Security) — TC 051-056

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII05_TC_051 | M12 | Medium | Performance — search no-filter trên 100k records < 3s | DB seed 100.000 HD HN whitelist | 1. Login HN<br>2. Mở DevTools Network tab<br>3. Search không filter<br>4. Đo response time | API `/api/hoi-dap/search-tiep-nhan` response < 3.000ms (NFR Performance). UI render < 1s sau khi nhận data. Backend dùng index trên `(don_vi_id, trang_thai, created_at DESC)` | High | DB 100k seeds |
| LDN_FRII05_TC_052 | M12 | Medium | Performance — full-text search trên 100k records < 3s | DB như TC_051 | Search keyword `thuế GTGT` | Response < 3.000ms. Backend dùng GIN index trên `tsvector(noi_dung)` | High | — |
| LDN_FRII05_TC_053 | M13 | High | SQL injection trong keyword bị sanitize (parameterized query) | User HN có token | GET `/api/hoi-dap/search-tiep-nhan?keyword=' OR 1=1 --` | Backend dùng prepared statement, keyword được treat như literal string. Kết quả: 0 records (vì `' OR 1=1 --` không match `noi_dung` nào). KHÔNG trả về toàn bộ DB. KHÔNG có lỗi SQL syntax | Critical | SQL injection payload |
| LDN_FRII05_TC_054 | M13 | High | XSS trong keyword bị escape khi hiển thị lại | — | 1. Keyword: `<script>alert('xss')</script>`<br>2. Tìm kiếm<br>3. Quan sát UI và DevTools Console | Keyword hiển thị lại trong filter-bar / breadcrumb được HTML-escape thành `&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt;`. Console KHÔNG có alert. KHÔNG thực thi JS | Critical | XSS payload |
| LDN_FRII05_TC_055 | M13 | High | IDOR — user HN truyền `don_vi_id=SoTP_HCM` qua API → backend ignore, vẫn lọc theo current user unit | Token user HN; HD HCM `HD-20260403-099` | GET `/api/hoi-dap/search-tiep-nhan?don_vi_id=SoTP_HCM` | Backend ignore param `don_vi_id` từ client, force = `current_user.don_vi_id` (HN). Response không chứa HD HCM | Critical | IDOR attempt |
| LDN_FRII05_TC_056 | M13 | High | API key injection — header forge JWT khác đơn vị | — | GET với header `Authorization: Bearer <forged_token_with_don_vi=SoTP_HCM>` | JWT signature mismatch → 401 Unauthorized. Không tạo session, không trả data | Critical | Forged JWT |

---

## TỔNG KẾT BỘ TEST CASES

| Module | Số TC | Risk | Critical | High | Medium | Low |
|--------|-------|------|----------|------|--------|-----|
| M01 — Truy cập & Phân quyền | 5 (TC001–005) | High | 4 | 1 | 0 | 0 |
| M02 — Filter cứng trạng thái | 7 (TC006–012) | High | 6 | 1 | 0 | 0 |
| M03 — Filter Bar UI | 5 (TC013–017) | Medium | 0 | 3 | 2 | 0 |
| M04 — Validation Input | 5 (TC018–022) | High | 1 | 3 | 1 | 0 |
| M05 — Full-text Search | 6 (TC023–028) | Medium | 0 | 2 | 4 | 0 |
| M06 — AND Logic Multi-filter | 4 (TC029–032) | Medium | 0 | 2 | 2 | 0 |
| M07 — Output Table 9 cột | 9 (TC033–041) | High | 1 | 7 | 1 | 0 |
| M08 — Empty State | 1 (TC042) | Medium | 0 | 0 | 1 | 0 |
| M09 — Pagination | 4 (TC043–046) | Medium | 0 | 1 | 3 | 0 |
| M10 — Sort | 2 (TC047–048) | Low | 0 | 0 | 1 | 1 |
| M11 — Read-only | 2 (TC049–050) | High | 0 | 2 | 0 | 0 |
| M12 — Performance | 2 (TC051–052) | Medium | 0 | 2 | 0 | 0 |
| M13 — Security | 4 (TC053–056) | High | 4 | 0 | 0 | 0 |
| **TỔNG** | **56** | — | **16** | **24** | **15** | **1** |

### Phân loại theo Risk Level
- **High Risk (Critical/High priority dominant):** M01, M02, M04, M07, M11, M13 — 32 TC (~57%)
- **Medium Risk:** M03, M05, M06, M08, M09, M12 — 22 TC (~39%)
- **Low Risk:** M10 — 2 TC (~4%)

### Ambiguities đã giải quyết bằng Assumption
12 câu Q&A từ Q1 → Q15 đã được giả định để chạy liền 6 bước (xem Bước 2). **Khuyến nghị:** Sau khi review bộ TC, cần xác nhận các assumption với PO/BA, đặc biệt:
- **Q1 (vị trí UI):** Cần screenshot/wireframe SCR-II-02 để khẳng định panel này nằm ở đâu (tab? widget? side-panel?).
- **Q2 (action trong kết quả):** Cần xác nhận click `ma_hoi_dap` mở mode read-only hay mode CRUD theo quyền user.
- **Q15 (badge SLA):** SRS không nêu `muc_canh_bao_sla` cho FR-II-05 — khác FR-II-02. Cần PO xác nhận có hiển thị badge SLA màu hay chỉ ngày thuần.

### Traceability Matrix tổng hợp

| REQ Source | TC Coverage |
|-----------|-------------|
| FR-II-05 Inputs (filter cứng + 5 input kế thừa FR-II-02) | TC006-012, TC013-017, TC029-032 |
| FR-II-05 Outputs (9 cột) | TC033-041 |
| FR-II-05 Error Handling (INF-HD-TK-02) | TC042 |
| FR-II-05 Error Handling (ERR-HD-TK-01 kế thừa) | TC018 |
| FR-II-05 Postcondition Read-only | TC049, TC050, TC012 |
| FR-II-05 Acceptance Criteria (AND logic) | TC029-032 |
| BR-AUTH-01 (Xác thực) | TC004 |
| BR-AUTH-08 (Phân quyền đơn vị) | TC001-003, TC055-056 |
| BR-DATA-07 (Pagination 20/trang) | TC043-046 |
| BR-DATA-08 (Full-text) | TC023-028 |
| SM-HOIDAP (3 trạng thái whitelist) | TC006-012, TC038 |
| NFR Performance (< 3s) | TC051-052 |
| NFR Security (OWASP) | TC053-056 |

---

## Output sẵn sàng sử dụng

✅ **56 test cases** đã chuẩn hóa Markdown table — copy-paste sang Excel/Jira/TestRail.
✅ **Traceability Matrix** mapping đầy đủ REQ → TC.
✅ **15 Ambiguities** đã giải quyết bằng assumption (cần PO confirm sau).
✅ Phân bổ risk: 57% High Risk (M01/M02/M04/M07/M11/M13), 39% Medium, 4% Low — đảm bảo nguyên tắc Risk-Based Testing tập trung vào filter cứng trạng thái + phân quyền + security.
