# TEST CASES — FR-II-NEW-02: Quản lý mẫu câu hỏi/phản hồi

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-NEW-02 — Quản lý kho mẫu phản hồi/câu hỏi theo lĩnh vực pháp lý (UC mới — CĐT feedback Q48) |
| **Màn hình chính** | SCR-VIII-06 (MH-10.7) — Cấu hình Hệ thống > Tab 3 "Mẫu phản hồi" |
| **Màn hình liên kết** | SCR-II-02 — Chi tiết & Soạn Phản hồi (Dropdown chèn mẫu) |
| **URL** | `/quan-tri/cau-hinh` (Tab 3) + `/hoi-dap/chi-tiet/{ma_hoi_dap}` |
| **Actor** | QTHT / Cán bộ Nghiệp vụ TW / Bộ Ngành / Địa phương / CB Phê duyệt (R*) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 58 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + Giả định (mục "Ambiguities & Assumptions") |

> ⚠️ **Lưu ý về prototype:** File `input/prototype/bao-cao/hoi-dap.html` mà user đính kèm là màn hình **Báo cáo hỏi đáp pháp lý** (thống kê KPI + biểu đồ phân bổ theo lĩnh vực) thuộc FR-IX-01 (UC120), **không khớp** với FR-II-NEW-02 (quản lý kho mẫu phản hồi). Bộ TC này được thiết kế dựa trên SRS NotebookLM cho 2 màn hình đúng của FR-II-NEW-02 là **SCR-VIII-06 Tab 3** (CRUD mẫu) và **SCR-II-02** (dropdown chèn mẫu). Nếu có prototype đúng xin bổ sung để rà soát lại UI.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer, chuyên RBT cho hệ thống quản lý nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** MVP hệ thống đang kiểm thử — Nhóm II (Hỏi đáp) bổ sung use case mới: Cán bộ Nghiệp vụ tạo/sửa/xóa kho mẫu phản hồi theo từng lĩnh vực pháp lý. Khi soạn trả lời doanh nghiệp (FR-II-07), CB chọn mẫu từ dropdown → nội dung tự động chèn vào Rich-text editor, giúp chuẩn hóa câu trả lời và rút ngắn thời gian xử lý.
- **Mục tiêu MVP:**
  1. CRUD mẫu tại SCR-VIII-06 Tab 3 hoạt động đúng (create / read / update / soft-delete / activate / deactivate).
  2. Phân quyền Row-level: mẫu do đơn vị nào tạo → chỉ CB cùng đơn vị xem & sử dụng.
  3. Dropdown chèn mẫu tại SCR-II-02 lọc đúng theo `linh_vuc_id + don_vi_id + trang_thai=KICH_HOAT` và prefill đúng `noi_dung_mau` vào editor.
  4. Chống XSS 100% với nội dung rich-text (SEC-06).
  5. Audit log ghi nhận đầy đủ thao tác Thêm/Sửa/Xóa + counter `so_lan_su_dung` tăng mỗi lần chèn.
- **Scope test:** CRUD mẫu + validation + phân quyền theo đơn vị + dropdown chèn mẫu + sanitize XSS + counter sử dụng + audit log + tích hợp SCR-II-02.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV mở Tab "Mẫu phản hồi" → [+ Thêm mẫu] → nhập đủ (Tên mẫu, Lĩnh vực, Loại, Nội dung rich-text) → Lưu → record tạo, KICH_HOAT mặc định |
| **Happy Path 2** | CB NV mở Chi tiết hỏi đáp (SCR-II-02) đang DANG_XU_LY → Dropdown "Chèn mẫu" load các mẫu khớp lĩnh vực + đơn vị → chọn mẫu → nội dung prefill vào editor → counter `so_lan_su_dung` +1 |
| **Happy Path 3** | CB NV cập nhật nội dung mẫu (theo luật mới) → Lưu → AUDIT_LOG ghi cũ/mới |
| **Happy Path 4** | CB NV vô hiệu hóa mẫu (`trang_thai=VO_HIEU_HOA`) → mẫu biến mất khỏi dropdown SCR-II-02 |
| **Happy Path 5** | QTHT xem toàn bộ mẫu của mọi đơn vị (Read-only) |
| **Alternate Path 1** | Tìm kiếm mẫu theo từ khóa (`tu_khoa` / `ten_mau` / `noi_dung_mau`) |
| **Alternate Path 2** | Lọc bảng theo Lĩnh vực PL + Trạng thái |
| **Alternate Path 3** | Soft delete mẫu (`is_deleted=1`) → biến mất khỏi danh sách + dropdown |
| **Alternate Path 4** | Khôi phục mẫu đã vô hiệu hóa về `KICH_HOAT` |
| **Exception Path 1** | Bỏ trống `ten_mau` khi lưu → ERR-MPH-01 |
| **Exception Path 2** | Bỏ trống `noi_dung_mau` khi lưu → ERR-MPH-02 |
| **Exception Path 3** | Nhập Rich-text có script XSS (`<script>`, `<iframe>`, `onerror=...`) → phải sanitize SEC-06 |
| **Exception Path 4** | CB NV đơn vị A cố gắng sửa/xóa mẫu của đơn vị B qua URL/API trực tiếp → 403 |
| **Exception Path 5** | Lĩnh vực tham chiếu (`linh_vuc_id`) đã bị xóa/vô hiệu hóa sau khi form mở → cảnh báo |
| **Exception Path 6** | Nội dung mẫu vượt giới hạn editor (max 5.000 ký tự theo ERR-PH-01 của SCR-II-02) |
| **Exception Path 7** | Dropdown chèn mẫu: không có mẫu nào khớp lĩnh vực → hiển thị empty state |
| **Exception Path 8** | Mất kết nối khi đang chèn mẫu → counter `so_lan_su_dung` phải đảm bảo idempotent |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa trả lời trực tiếp — tự giả định để chạy liên mạch)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Độ dài tối đa của `ten_mau`? | **Giả định:** max 255 ký tự (chuẩn cột text thường). |
| Q2 | Độ dài tối đa của `noi_dung_mau`? | **Giả định:** 5.000 ký tự (đồng bộ ERR-PH-01 — editor Phản hồi max 5.000). |
| Q3 | Độ dài tối đa của `mo_ta`, `tu_khoa`? | **Giả định:** `mo_ta` max 500; `tu_khoa` max 255 (các từ khóa phân tách bởi dấu phẩy). |
| Q4 | Có cho phép trùng `ten_mau` trong cùng đơn vị không? | **Giả định:** KHÔNG có UNIQUE constraint theo SRS → cho phép trùng tên (chỉ UNIQUE theo `id`). Test case verify theo giả định này. |
| Q5 | Khi `linh_vuc` đang dùng bị xóa mềm, mẫu gắn với nó còn dùng được không? | **Giả định:** Mẫu vẫn tồn tại nhưng không hiển thị trong dropdown (vì `linh_vuc.is_deleted=1`). |
| Q6 | Có xác nhận C12 (confirm dialog) khi xóa mẫu không? | **Giả định:** Có — dialog "Bạn có chắc muốn xóa mẫu '{ten_mau}'?" theo UI-04. |
| Q7 | Xóa mẫu là soft hay hard delete? | **Giả định:** Soft delete (`is_deleted=1`) — theo BR-DATA-01 + schema có cột `is_deleted`. |
| Q8 | Khi chèn mẫu nhưng editor đã có nội dung, xử lý như nào? | **Giả định:** Cảnh báo C12 "Nội dung hiện tại sẽ bị thay thế. Tiếp tục?" trước khi overwrite. |
| Q9 | Counter `so_lan_su_dung` có được reset khi Vô hiệu hóa → Kích hoạt lại không? | **Giả định:** KHÔNG reset (counter tích lũy toàn vòng đời mẫu). |
| Q10 | CB NV có được phép tạo mẫu ở `loai='MAU_CAU_HOI'` rồi dùng trong editor Phản hồi không? | **Giả định:** Dropdown chèn mẫu chỉ load `loai='MAU_PHAN_HOI'`; `MAU_CAU_HOI` chỉ dùng để phân loại quản lý, không prefill. |
| Q11 | Có giới hạn số mẫu mỗi đơn vị tạo ra không? | **Giả định:** Không giới hạn (nhưng volume dự kiến ~500 mẫu/đơn vị). |
| Q12 | Phân biệt quyền giữa CB NV TW / BN / ĐP có khác nhau không? | **Giả định:** Theo permission matrix — cả 3 cấp đều `CRUD*` trên mẫu thuộc đơn vị mình, không phân biệt thêm. |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã theo **kết hợp UI + luồng**:

| Mã Module | Tên Module | Mô tả | Dependencies |
|-----------|-----------|-------|--------------|
| **M1** | Danh sách & Tìm kiếm mẫu | Bảng mẫu tại SCR-VIII-06 Tab 3: cột `Tên mẫu / Lĩnh vực / Loại / Trạng thái / SL sử dụng / Hành động`. Search, filter lĩnh vực + trạng thái, phân trang | `DANH_MUC`, `DON_VI`, permission |
| **M2** | Tạo mẫu mới (Modal Create) | Modal với fields: Tên mẫu*, Lĩnh vực*, Loại*, Trạng thái, Nội dung (rich-text)*, Mô tả, Từ khóa | M1, `DANH_MUC`, `TAI_KHOAN` |
| **M3** | Sửa mẫu (Modal Update) | Modal cập nhật các field + AUDIT_LOG old/new | M1, M2 |
| **M4** | Xóa mẫu (Soft Delete) | Confirm C12 → set `is_deleted=1` | M1 |
| **M5** | Kích hoạt / Vô hiệu hóa | Toggle `trang_thai` KICH_HOAT ↔ VO_HIEU_HOA | M1 |
| **M6** | Dropdown chèn mẫu (SCR-II-02) | Select searchable tại vùng soạn phản hồi: load mẫu theo `linh_vuc_id + don_vi_id + KICH_HOAT + loai=MAU_PHAN_HOI` → prefill editor | M1, M5, FR-II-07 |
| **M7** | Phân quyền theo đơn vị (Row-level) | Mẫu tạo bởi CB đơn vị A chỉ khả dụng cho CB đơn vị A; QTHT Read-only toàn hệ thống; CB PD Read-only đơn vị mình | M1, M2, `TAI_KHOAN` |
| **M8** | Audit Log & Counter | Log thao tác CUD vào AUDIT_LOG; counter `so_lan_su_dung` +1 mỗi lần chèn | M2, M3, M4, M6 |
| **M9** | Bảo mật Rich-text (XSS) | Sanitize nội dung mẫu đầu vào & khi render — chặn script/iframe/event handler (SEC-06) | M2, M3, M6 |

---

## BƯỚC 4 — TRACEABILITY MATRIX & HIGH-LEVEL SCENARIOS

### 4.1 Map Module → Requirement IDs

| Module | REQ ID / Nguồn SRS | Mô tả requirement |
|--------|-------------------|-------------------|
| M1 | REQ-MPH-01, SCR-VIII-06-Tab3 | Hiển thị/tìm kiếm/lọc danh sách mẫu của đơn vị |
| M2 | REQ-MPH-02, BR-DATA-03, BR-DATA-05 | CRUD Create + common fields + audit |
| M3 | REQ-MPH-03, BR-DATA-05 | Update + ghi cũ/mới vào AUDIT_LOG |
| M4 | REQ-MPH-04, BR-DATA-01 | Soft delete `is_deleted=1` |
| M5 | REQ-MPH-05 | Trạng thái enum KICH_HOAT / VO_HIEU_HOA |
| M6 | REQ-MPH-06, SCR-II-02 (item #19), FR-II-07 | Dropdown chèn mẫu + prefill editor |
| M7 | BR-AUTH-08, Permission Matrix 3.4.2 | Row-level security theo đơn vị |
| M8 | BR-DATA-05, SEC-04, schema `so_lan_su_dung` | Immutable audit log + counter |
| M9 | SEC-06 | Input validation / XSS chống 100% |

### 4.2 Gap Analysis (chưa được SRS nêu — ghi nhận để bổ sung ở phase sau)

- ❓ Chưa quy định max ký tự cho `ten_mau`, `noi_dung_mau`, `mo_ta`, `tu_khoa` → đã giả định ở Q1-Q3.
- ❓ Chưa quy định hành vi khi xóa `DANH_MUC.linh_vuc` đang được mẫu tham chiếu → đã giả định ở Q5.
- ❓ Chưa có confirm C12 rõ ràng cho thao tác xóa mẫu → đã giả định ở Q6.
- ❓ Chưa quy định behavior khi editor đã có nội dung mà chèn mẫu → đã giả định ở Q8.

### 4.3 High-Level Test Scenarios

| # | Module | Scenario Group | Số TC dự kiến |
|---|--------|----------------|--------------|
| HLS-01 | M1 | Hiển thị + tìm kiếm + filter + pagination | 6 |
| HLS-02 | M2 | Tạo mẫu — Happy path + validation + boundary + XSS | 12 |
| HLS-03 | M3 | Sửa mẫu — Happy + validation + race condition | 7 |
| HLS-04 | M4 | Xóa mẫu — Happy + đã xóa + confirm | 4 |
| HLS-05 | M5 | Kích hoạt / Vô hiệu hóa + tác động lên dropdown | 4 |
| HLS-06 | M6 | Dropdown chèn mẫu — load đúng + prefill + overwrite + empty | 10 |
| HLS-07 | M7 | Phân quyền theo đơn vị + role + direct-API tamper | 7 |
| HLS-08 | M8 | Audit log + counter `so_lan_su_dung` | 4 |
| HLS-09 | M9 | Sanitize XSS / SQL injection / link độc | 4 |
| | | **Tổng** | **58** |

---

## BƯỚC 5 — RISK-BASED TESTING & TEST CASE DESIGN

### 5.1 Đánh giá Risk Level

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 | **Medium** | Chỉ là read/filter, impact thấp nếu sai nhưng liên quan độ hiển thị danh sách |
| M2 | **High** | Tạo dữ liệu gốc, liên quan XSS (Rich-text) + validation |
| M3 | **High** | Update dữ liệu + audit trail — sai có thể gây data corruption |
| M4 | **Medium** | Soft delete, có thể khôi phục; nhưng ảnh hưởng dropdown |
| M5 | **Medium** | Toggle trạng thái — impact UX nhưng reversible |
| M6 | **High** | Tích hợp vào flow trả lời DN (nghiệp vụ lõi), impact tới FR-II-07 — sai → trả lời sai khách hàng |
| M7 | **High** | Security — rò rỉ dữ liệu giữa các đơn vị là vi phạm nghiêm trọng |
| M8 | **Medium** | Audit log + counter — sai không ảnh hưởng nghiệp vụ nhưng ảnh hưởng truy vết & báo cáo |
| M9 | **High** | XSS/injection — vi phạm bảo mật nghiêm trọng |

### 5.2 Kỹ thuật thiết kế Test Case áp dụng

- **Equivalence Partitioning (EP):** `trang_thai` (KICH_HOAT / VO_HIEU_HOA), `loai` (MAU_CAU_HOI / MAU_PHAN_HOI), role (QTHT / CB NV / CB PD / DN)
- **Boundary Value Analysis (BVA):** `ten_mau` (0, 1, 255, 256 ký tự), `noi_dung_mau` (0, 1, 5000, 5001 ký tự)
- **Decision Table:** Ma trận `role × don_vi × trang_thai` → dropdown hiển thị hay không
- **State Transition:** KICH_HOAT → VO_HIEU_HOA → KICH_HOAT (kiểm chứng counter không reset)

---

## BƯỚC 6 — BẢNG TEST CASES CHUẨN (Markdown ready cho Excel/Jira)

### Ký hiệu
- **TC ID format:** `LDN_FR2N02_TC_XXX`
- **Priority:** Critical > High > Medium > Low
- **Actor viết tắt:** QTHT / CBNV_TW / CBNV_BN / CBNV_DP / CBPD / DN

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|-----------------|----------|-----------|
| LDN_FR2N02_TC_001 | M1 | Medium | Hiển thị danh sách mẫu mặc định theo đơn vị | Đăng nhập CBNV_BN Sở TP Hà Nội; đơn vị đã có ≥ 5 mẫu | 1. Vào Quản trị > Cấu hình hệ thống<br>2. Click Tab "Mẫu phản hồi" | 1. Bảng load 5 mẫu của Sở TP Hà Nội<br>2. Hiển thị cột: Tên mẫu, Lĩnh vực, Loại, Trạng thái, Số lần SD, Hành động<br>3. KHÔNG hiển thị mẫu của Sở TP.HCM/Cục BTTP | High | User: `cbnv_hn01@btp.gov.vn` / Đơn vị: Sở TP Hà Nội |
| LDN_FR2N02_TC_002 | M1 | Medium | Tìm kiếm theo tên mẫu khớp chính xác | Đã ở Tab Mẫu phản hồi; có mẫu "Mẫu trả lời tranh chấp LĐ cơ bản" | 1. Nhập vào ô tìm kiếm: `tranh chấp LĐ`<br>2. Click "Tìm kiếm" | 1. Bảng lọc còn đúng 1 mẫu chứa từ khóa<br>2. Highlight từ khóa (nếu UX hỗ trợ) | Medium | Từ khóa: `tranh chấp LĐ` |
| LDN_FR2N02_TC_003 | M1 | Medium | Tìm kiếm với từ khóa không khớp | Đã ở Tab Mẫu phản hồi | 1. Nhập vào ô tìm kiếm: `xyz_không_tồn_tại_999` | 1. Bảng hiển thị empty state: "Không tìm thấy mẫu phù hợp"<br>2. Không báo lỗi | Low | Từ khóa: `xyz_không_tồn_tại_999` |
| LDN_FR2N02_TC_004 | M1 | Medium | Lọc theo Lĩnh vực pháp lý | Đơn vị có mẫu ở 3 lĩnh vực: Luật DN, Luật LĐ, Luật ĐĐ | 1. Chọn dropdown Lĩnh vực = `Luật Lao động`<br>2. Click "Tìm kiếm" | 1. Chỉ hiển thị mẫu có `linh_vuc_id` = Luật LĐ | Medium | Filter: Lĩnh vực = Luật Lao động |
| LDN_FR2N02_TC_005 | M1 | Medium | Lọc theo Trạng thái VO_HIEU_HOA | Đơn vị có 3 mẫu KICH_HOAT + 2 mẫu VO_HIEU_HOA | 1. Chọn filter Trạng thái = `VO_HIEU_HOA`<br>2. Tìm kiếm | 1. Bảng hiển thị đúng 2 mẫu VO_HIEU_HOA<br>2. Các mẫu này có badge màu xám | Medium | Filter: Trạng thái = VO_HIEU_HOA |
| LDN_FR2N02_TC_006 | M1 | Low | Phân trang 20/trang | Đơn vị có 45 mẫu | 1. Vào Tab Mẫu phản hồi<br>2. Xem pagination<br>3. Click trang 2<br>4. Đổi size = 50/trang | 1. Trang 1: 20 mẫu<br>2. Trang 2: 20 mẫu<br>3. Trang 3: 5 mẫu<br>4. Khi đổi 50/trang: trang 1 hiển thị 45 mẫu | Low | Data: 45 mẫu |
| LDN_FR2N02_TC_007 | M2 | High | Tạo mẫu mới — Happy path đầy đủ trường | Đã ở Tab Mẫu phản hồi; user CBNV_BN | 1. Click [+ Thêm mẫu phản hồi]<br>2. Nhập Tên mẫu: `Mẫu trả lời hỏi đáp thuế TNDN`<br>3. Chọn Lĩnh vực: `Luật DN`<br>4. Chọn Loại: `MAU_PHAN_HOI`<br>5. Nhập Mô tả: `Dùng cho HĐ liên quan thuế TNDN`<br>6. Nhập Từ khóa: `thuế, TNDN, doanh nghiệp`<br>7. Nhập Nội dung (editor): `Căn cứ theo Điều 4 Luật Thuế TNDN 2008...` (150 ký tự)<br>8. Click [Lưu] | 1. Modal đóng<br>2. Toast "Tạo mẫu thành công"<br>3. Bảng xuất hiện record mới<br>4. `trang_thai=KICH_HOAT` mặc định<br>5. `so_lan_su_dung=0`<br>6. `don_vi_id` = Sở TP Hà Nội (auto từ session)<br>7. AUDIT_LOG ghi action=CREATE | Critical | Tên: `Mẫu trả lời hỏi đáp thuế TNDN`; Lĩnh vực: Luật DN; Loại: MAU_PHAN_HOI |
| LDN_FR2N02_TC_008 | M2 | High | Bỏ trống Tên mẫu → ERR-MPH-01 | Modal Tạo mẫu mở | 1. Không nhập Tên mẫu<br>2. Nhập đủ các field khác<br>3. Click [Lưu] | 1. Field Tên mẫu highlight viền đỏ<br>2. Hiển thị lỗi: "Tên mẫu là bắt buộc" (ERR-MPH-01)<br>3. Modal không đóng, không tạo record | Critical | Tên mẫu = (empty) |
| LDN_FR2N02_TC_009 | M2 | High | Bỏ trống Nội dung mẫu → ERR-MPH-02 | Modal Tạo mẫu mở | 1. Nhập Tên mẫu: `Test`<br>2. Chọn Lĩnh vực, Loại<br>3. Để editor trống<br>4. Click [Lưu] | 1. Editor highlight viền đỏ<br>2. Hiển thị lỗi: "Nội dung mẫu là bắt buộc" (ERR-MPH-02)<br>3. Không tạo record | Critical | Nội dung = (empty) |
| LDN_FR2N02_TC_010 | M2 | High | Bỏ trống Lĩnh vực PL → validation | Modal Tạo mẫu mở | 1. Nhập đủ các field trừ Lĩnh vực<br>2. Click [Lưu] | 1. Dropdown Lĩnh vực highlight đỏ<br>2. Lỗi: "Lĩnh vực là bắt buộc"<br>3. Không tạo record | High | Lĩnh vực = (chưa chọn) |
| LDN_FR2N02_TC_011 | M2 | High | BVA — Tên mẫu tại giới hạn 255 ký tự | Modal Tạo mẫu mở | 1. Nhập Tên mẫu: chuỗi 255 ký tự (`a` × 255)<br>2. Điền các field khác hợp lệ<br>3. Click [Lưu] | 1. Lưu thành công<br>2. Record hiển thị đúng 255 ký tự | High | Tên mẫu: `a` × 255 |
| LDN_FR2N02_TC_012 | M2 | High | BVA — Tên mẫu vượt 255 ký tự | Modal Tạo mẫu mở | 1. Nhập Tên mẫu: chuỗi 256 ký tự<br>2. Click [Lưu] | 1. Hiển thị lỗi: "Tên mẫu không vượt quá 255 ký tự"<br>2. Hoặc input tự cắt ở 255 (tùy implementation); không tạo record ở trường hợp 256 | High | Tên mẫu: `a` × 256 |
| LDN_FR2N02_TC_013 | M2 | High | BVA — Nội dung tại giới hạn 5.000 ký tự | Modal Tạo mẫu mở | 1. Paste nội dung 5.000 ký tự vào editor<br>2. Các field khác hợp lệ<br>3. Click [Lưu] | 1. Lưu thành công<br>2. Bộ đếm ký tự editor hiển thị `5000/5000` | High | Nội dung: 5.000 ký tự (plain text) |
| LDN_FR2N02_TC_014 | M2 | High | BVA — Nội dung vượt 5.001 ký tự | Modal Tạo mẫu mở | 1. Paste nội dung 5.001 ký tự<br>2. Click [Lưu] | 1. Hiển thị lỗi: "Nội dung tối đa 5.000 ký tự" (đồng bộ ERR-PH-01)<br>2. Không tạo record | High | Nội dung: 5.001 ký tự |
| LDN_FR2N02_TC_015 | M2 | High | Tạo mẫu với loại MAU_CAU_HOI | Modal mở | 1. Chọn Loại = `MAU_CAU_HOI`<br>2. Điền đủ trường<br>3. Lưu | 1. Lưu thành công với `loai=MAU_CAU_HOI`<br>2. Record KHÔNG hiển thị trong dropdown chèn mẫu ở SCR-II-02 (chỉ MAU_PHAN_HOI mới hiển thị — theo Q10) | Medium | Loại: MAU_CAU_HOI |
| LDN_FR2N02_TC_016 | M9 | High | XSS — Script tag trong noi_dung_mau | Modal Tạo mẫu mở | 1. Nhập Tên: `XSS test 1`<br>2. Trong editor, switch sang HTML mode và paste: `<script>alert('xss')</script><p>Nội dung hợp lệ</p>`<br>3. Điền các trường khác<br>4. Lưu | 1. Lưu thành công NHƯNG server sanitize: `<script>` bị strip<br>2. Khi render lại (mở Edit), chỉ còn `<p>Nội dung hợp lệ</p>`<br>3. KHÔNG có popup alert nào xuất hiện | Critical | Payload: `<script>alert('xss')</script>` |
| LDN_FR2N02_TC_017 | M9 | High | XSS — Event handler onerror trên img | Modal Tạo mẫu mở | 1. Trong editor HTML: paste `<img src=x onerror="alert('xss')">` vào nội dung<br>2. Lưu | 1. Thuộc tính `onerror` bị loại bỏ sau sanitize<br>2. Render lại: tag `<img>` còn hoặc bị loại hoàn toàn<br>3. KHÔNG trigger alert | Critical | Payload: `<img src=x onerror="alert(1)">` |
| LDN_FR2N02_TC_018 | M9 | High | XSS — iframe độc hại | Modal Tạo mẫu mở | 1. Paste vào editor: `<iframe src="https://evil.com"></iframe>nội dung`<br>2. Lưu | 1. `<iframe>` bị strip hoàn toàn<br>2. Chỉ còn text "nội dung" | Critical | Payload: `<iframe src="https://evil.com"></iframe>` |
| LDN_FR2N02_TC_019 | M9 | High | SQL injection trong từ khóa tìm kiếm | Tab Mẫu phản hồi | 1. Nhập ô Tìm kiếm: `'; DROP TABLE MAU_PHAN_HOI; --`<br>2. Click Tìm kiếm | 1. Hệ thống an toàn — không thực thi SQL<br>2. Bảng hiển thị empty hoặc kết quả literal match<br>3. Bảng `MAU_PHAN_HOI` còn nguyên | Critical | Payload: `'; DROP TABLE MAU_PHAN_HOI; --` |
| LDN_FR2N02_TC_020 | M3 | High | Sửa nội dung mẫu — Happy path | Có mẫu "Mẫu cũ LĐ" trạng thái KICH_HOAT | 1. Click hành động [Sửa] ở row mẫu<br>2. Đổi Nội dung thành: `Căn cứ BLLĐ 2019, sửa đổi 2024, Điều 35...`<br>3. Click [Lưu] | 1. Toast "Cập nhật thành công"<br>2. Record cập nhật `updated_at` + `updated_by`<br>3. AUDIT_LOG ghi cũ/mới với diff nội dung<br>4. Mẫu vẫn ở trạng thái KICH_HOAT | Critical | Mẫu: "Mẫu cũ LĐ" |
| LDN_FR2N02_TC_021 | M3 | High | Sửa mẫu — bỏ trống Tên → ERR-MPH-01 | Mẫu đang mở Edit | 1. Xóa toàn bộ Tên mẫu<br>2. Click [Lưu] | 1. Lỗi ERR-MPH-01<br>2. Giá trị cũ được giữ, không ghi DB | High | Tên: (empty) |
| LDN_FR2N02_TC_022 | M3 | High | Sửa mẫu — đổi Lĩnh vực từ Luật DN sang Luật LĐ | Mẫu đang ở lĩnh vực Luật DN | 1. Mở Edit<br>2. Đổi Lĩnh vực sang Luật LĐ<br>3. Lưu | 1. `linh_vuc_id` cập nhật<br>2. Mẫu biến mất khỏi dropdown SCR-II-02 cho câu hỏi Luật DN<br>3. Xuất hiện trong dropdown cho câu hỏi Luật LĐ | High | Lĩnh vực: Luật DN → Luật LĐ |
| LDN_FR2N02_TC_023 | M3 | High | Sửa mẫu — Trạng thái KICH_HOAT → VO_HIEU_HOA | Mẫu KICH_HOAT `so_lan_su_dung=15` | 1. Mở Edit<br>2. Đổi Trạng thái sang VO_HIEU_HOA<br>3. Lưu | 1. `trang_thai=VO_HIEU_HOA`<br>2. `so_lan_su_dung` vẫn = 15 (KHÔNG reset — theo Q9)<br>3. Không hiện trong dropdown SCR-II-02<br>4. AUDIT_LOG ghi chuyển trạng thái | High | Counter trước: 15 |
| LDN_FR2N02_TC_024 | M3 | High | State transition — VO_HIEU_HOA → KICH_HOAT, counter giữ nguyên | Mẫu VO_HIEU_HOA `so_lan_su_dung=15` | 1. Mở Edit<br>2. Đổi Trạng thái về KICH_HOAT<br>3. Lưu | 1. Mẫu trở lại KICH_HOAT<br>2. `so_lan_su_dung` vẫn = 15<br>3. Hiển thị lại trong dropdown | Medium | Counter trước: 15 |
| LDN_FR2N02_TC_025 | M3 | High | Race — 2 tab sửa cùng mẫu | Mẫu ID=42; 2 tab CBNV_BN cùng mở Edit | 1. Tab A: sửa Tên → "A mới" → Lưu<br>2. Tab B (chưa refresh): sửa Nội dung → Lưu | 1. Tab A: Lưu OK<br>2. Tab B: Optimistic locking cảnh báo "Dữ liệu đã thay đổi, vui lòng tải lại" (theo pattern ERR-TN-01) hoặc ghi đè tùy implementation — verify hành vi thống nhất | Medium | 2 session song song |
| LDN_FR2N02_TC_026 | M3 | Medium | Sửa trường Từ khóa với giới hạn 255 ký tự | Mẫu đang mở Edit | 1. Nhập Từ khóa = `keyword1, keyword2,... keyword_{256_ký_tự}`<br>2. Lưu | 1. Lỗi "Từ khóa tối đa 255 ký tự" khi vượt giới hạn; OK khi đúng 255 | Medium | Từ khóa ≥ 256 |
| LDN_FR2N02_TC_027 | M4 | Medium | Xóa mẫu — Happy path (soft delete) | Mẫu ID=42, KICH_HOAT, chưa xóa | 1. Click [Xóa] trên row<br>2. Dialog confirm "Bạn có chắc muốn xóa mẫu 'XYZ'?"<br>3. Click [Xác nhận] | 1. Toast "Xóa thành công"<br>2. Record `is_deleted=1`, DỮ LIỆU không bị mất khỏi DB<br>3. Bảng danh sách không còn mẫu<br>4. Dropdown SCR-II-02 không hiển thị<br>5. AUDIT_LOG ghi action=DELETE | High | Mẫu: ID=42 |
| LDN_FR2N02_TC_028 | M4 | Medium | Xóa mẫu — Hủy confirm | Row mẫu có [Xóa] | 1. Click [Xóa]<br>2. Dialog confirm hiển thị<br>3. Click [Hủy] | 1. Dialog đóng<br>2. Record KHÔNG thay đổi (`is_deleted=0`) | Medium | Mẫu: ID=42 |
| LDN_FR2N02_TC_029 | M4 | Medium | Xóa mẫu đang được dùng trong phản hồi đã gửi | Mẫu đã được chèn vào PHAN_HOI #99; `so_lan_su_dung=3` | 1. Click [Xóa] trên mẫu<br>2. Confirm | 1. Mẫu soft-deleted<br>2. PHAN_HOI #99 vẫn còn nội dung đã chèn (nội dung đã bị snapshot vào editor khi gửi — không phải reference)<br>3. Lịch sử AUDIT_LOG của PHAN_HOI không bị ảnh hưởng | Medium | Mẫu đã dùng 3 lần |
| LDN_FR2N02_TC_030 | M4 | Low | Xóa lại mẫu đã bị xóa (tamper qua URL) | Mẫu ID=42, `is_deleted=1` | 1. Gọi direct API DELETE `/api/mau-phan-hoi/42` lần 2 | 1. HTTP 404 hoặc 410 — "Mẫu không tồn tại hoặc đã bị xóa"<br>2. Không ghi thêm AUDIT_LOG trùng | Low | API call |
| LDN_FR2N02_TC_031 | M5 | Medium | Vô hiệu hóa mẫu qua nút toggle nhanh | Row có nút toggle trạng thái | 1. Click toggle trạng thái trên row → KICH_HOAT → VO_HIEU_HOA | 1. Trạng thái đổi thành VO_HIEU_HOA ngay, không cần mở modal<br>2. Toast thành công<br>3. AUDIT_LOG ghi | Medium | Toggle quick action |
| LDN_FR2N02_TC_032 | M5 | Medium | Mẫu VO_HIEU_HOA không xuất hiện trong dropdown SCR-II-02 | Mẫu "ABC" Luật DN, trạng thái VO_HIEU_HOA; hỏi đáp #100 lĩnh vực Luật DN | 1. CBNV_BN mở chi tiết hỏi đáp #100, trạng thái DANG_XU_LY<br>2. Click dropdown "Chèn mẫu"<br>3. Tìm "ABC" | 1. Dropdown KHÔNG hiển thị mẫu "ABC"<br>2. Chỉ hiển thị mẫu KICH_HOAT cùng lĩnh vực + cùng đơn vị | High | Mẫu VO_HIEU_HOA |
| LDN_FR2N02_TC_033 | M5 | Low | Kích hoạt lại mẫu (toggle ngược) | Mẫu "ABC" VO_HIEU_HOA | 1. Click toggle trạng thái sang KICH_HOAT<br>2. Xem dropdown SCR-II-02 | 1. Mẫu trở lại KICH_HOAT<br>2. Xuất hiện lại trong dropdown | Low | Toggle ngược |
| LDN_FR2N02_TC_034 | M5 | Medium | Không thể vô hiệu hóa mẫu của đơn vị khác | CBNV_BN đơn vị Hà Nội; mẫu ID=77 thuộc TP.HCM | 1. Gọi API trực tiếp PATCH `/api/mau-phan-hoi/77` body `{trang_thai: "VO_HIEU_HOA"}` | 1. HTTP 403 "Không có quyền"<br>2. Mẫu ID=77 không đổi trạng thái | Critical | Cross-unit tamper |
| LDN_FR2N02_TC_035 | M6 | High | Dropdown chèn mẫu — load đúng theo lĩnh vực + đơn vị | Hỏi đáp #100 lĩnh vực Luật DN, CBNV_BN Hà Nội; mẫu: M1 (Luật DN/Hà Nội/KICH_HOAT), M2 (Luật DN/TP.HCM/KICH_HOAT), M3 (Luật LĐ/Hà Nội/KICH_HOAT), M4 (Luật DN/Hà Nội/VO_HIEU_HOA) | 1. Mở chi tiết hỏi đáp #100, DANG_XU_LY<br>2. Click Dropdown "Chèn mẫu" | 1. Chỉ hiển thị M1<br>2. M2 ẩn (khác đơn vị)<br>3. M3 ẩn (khác lĩnh vực)<br>4. M4 ẩn (VO_HIEU_HOA) | Critical | 4 mẫu test data |
| LDN_FR2N02_TC_036 | M6 | High | Chèn mẫu — prefill vào editor và tăng counter | Hỏi đáp #100 DANG_XU_LY; editor trống; mẫu M1 `so_lan_su_dung=10`, nội dung "Căn cứ LDN 2020..." | 1. Mở dropdown chèn mẫu<br>2. Chọn mẫu M1 | 1. Editor Rich-text prefill đúng nội dung M1 (định dạng giữ nguyên)<br>2. `so_lan_su_dung` của M1 tăng từ 10 → 11<br>3. Update DB async hoặc on select | Critical | M1 counter: 10 → 11 |
| LDN_FR2N02_TC_037 | M6 | High | Chèn mẫu — Editor đã có nội dung, cảnh báo overwrite | Editor có sẵn "Xin chào,\nNội dung đã soạn..." (200 ký tự) | 1. Mở dropdown, chọn mẫu M1 | 1. Confirm C12 "Nội dung hiện tại sẽ bị thay thế. Tiếp tục?" (theo Q8)<br>2. Click [Tiếp tục]: nội dung editor bị replace bằng M1<br>3. Click [Hủy]: nội dung cũ giữ nguyên, `so_lan_su_dung` KHÔNG tăng | High | Editor có content trước |
| LDN_FR2N02_TC_038 | M6 | High | Dropdown chèn mẫu — Empty state khi không có mẫu | Hỏi đáp #101 lĩnh vực "Luật Khác" (không có mẫu nào) | 1. Mở chi tiết hỏi đáp #101<br>2. Click dropdown "Chèn mẫu" | 1. Dropdown hiển thị empty state: "Chưa có mẫu phản hồi cho lĩnh vực này"<br>2. Có gợi ý "Tạo mẫu mới tại Cấu hình hệ thống" (nếu có quyền) | Medium | Lĩnh vực không có mẫu |
| LDN_FR2N02_TC_039 | M6 | Medium | Dropdown — Search theo tên mẫu | Đơn vị có 50 mẫu KICH_HOAT cùng lĩnh vực Luật DN | 1. Mở dropdown<br>2. Gõ "thuế TNDN" | 1. Dropdown lọc còn các mẫu có chứa "thuế TNDN" trong `ten_mau`, `mo_ta` hoặc `tu_khoa`<br>2. Highlight từ khóa | Medium | 50 mẫu; từ khóa "thuế TNDN" |
| LDN_FR2N02_TC_040 | M6 | High | Chèn mẫu khi hỏi đáp KHÔNG ở trạng thái DANG_XU_LY | Hỏi đáp #102 trạng thái CHO_PHE_DUYET | 1. Mở chi tiết #102<br>2. Xem vùng soạn phản hồi + dropdown chèn mẫu | 1. Dropdown KHÔNG hiển thị (chỉ hiển thị "khi soan phan hoi, DANG_XU_LY" — theo SRS)<br>2. Editor cũng không editable | High | Trạng thái CHO_PHE_DUYET |
| LDN_FR2N02_TC_041 | M6 | High | Chèn mẫu có XSS đã được sanitize | Mẫu M5 tạo với payload `<img src=x onerror=alert(1)>Xin kính gửi quý DN` (đã sanitize khi lưu) | 1. Mở dropdown SCR-II-02, chọn M5 | 1. Editor prefill text an toàn: "Xin kính gửi quý DN" (không có alert)<br>2. KHÔNG popup xuất hiện | Critical | M5 với XSS đã sanitize |
| LDN_FR2N02_TC_042 | M6 | High | Chèn mẫu loại MAU_CAU_HOI không hiển thị | Đơn vị có M6 `loai=MAU_CAU_HOI` Luật DN KICH_HOAT | 1. Mở dropdown chèn mẫu cho hỏi đáp Luật DN | 1. M6 KHÔNG xuất hiện (dropdown chỉ load `loai=MAU_PHAN_HOI` — theo Q10)<br>2. Các mẫu MAU_PHAN_HOI khác hiển thị bình thường | High | M6 MAU_CAU_HOI |
| LDN_FR2N02_TC_043 | M6 | Medium | Chèn mẫu khi linh_vuc đã bị xóa mềm | M7 Luật X; admin đã `is_deleted=1` lĩnh vực Luật X | 1. CBNV mở hỏi đáp Luật X (lĩnh vực gốc chưa xóa) + hỏi đáp Luật DN<br>2. Xem dropdown hỏi đáp Luật X | 1. Dropdown không còn M7 (theo Q5)<br>2. Nhưng M7 vẫn hiển thị trong Tab quản lý mẫu để admin xử lý | Medium | Linh vuc bị xóa mềm |
| LDN_FR2N02_TC_044 | M6 | Low | Mất kết nối khi click chèn mẫu | Hỏi đáp #100 DANG_XU_LY, mạng ngắt | 1. Mở dropdown<br>2. Disconnect network<br>3. Click chọn mẫu M1 | 1. Editor hiển thị cached content hoặc báo lỗi "Không thể tải mẫu, vui lòng thử lại"<br>2. `so_lan_su_dung` KHÔNG tăng nếu API fail (đảm bảo atomic) | Medium | Mất mạng |
| LDN_FR2N02_TC_045 | M7 | High | QTHT Read-only — không có nút Sửa/Xóa | Đăng nhập QTHT | 1. Vào Tab Mẫu phản hồi<br>2. Xem danh sách mẫu toàn hệ thống (cả 4 đơn vị) | 1. Bảng hiển thị mẫu của TẤT CẢ đơn vị<br>2. Cột "Hành động" KHÔNG có nút [Sửa]/[Xóa]/[+ Thêm]<br>3. Có thể xem chi tiết (read-only) | Critical | Role: QTHT |
| LDN_FR2N02_TC_046 | M7 | High | CBNV chỉ thấy mẫu đơn vị mình | CBNV_BN_TP.HCM | 1. Vào Tab Mẫu phản hồi | 1. Bảng chỉ hiển thị mẫu có `don_vi_id = TP.HCM`<br>2. Không thấy mẫu Hà Nội / Đà Nẵng / Cục BTTP | Critical | Role CBNV_BN TP.HCM |
| LDN_FR2N02_TC_047 | M7 | High | CB PD Read-only trong đơn vị mình | CBPD_BN Hà Nội | 1. Vào Tab Mẫu phản hồi | 1. Hiển thị mẫu Hà Nội<br>2. Cột Hành động chỉ có [Xem], không có [Sửa]/[Xóa]/[+ Thêm]<br>3. Không thấy mẫu TP.HCM | Critical | Role CBPD_BN HN |
| LDN_FR2N02_TC_048 | M7 | High | DN không truy cập được màn hình | Đăng nhập Doanh nghiệp | 1. Truy cập trực tiếp `/quan-tri/cau-hinh?tab=3` | 1. HTTP 403 hoặc redirect về 404<br>2. Không hiển thị UI nào của Tab 3 | Critical | Role: DN |
| LDN_FR2N02_TC_049 | M7 | High | Tamper — CBNV đơn vị A sửa mẫu đơn vị B qua API | CBNV_BN Hà Nội; mẫu ID=88 `don_vi_id=TP.HCM` | 1. Gọi PATCH `/api/mau-phan-hoi/88` body `{ten_mau: "hacked"}` với token của CBNV Hà Nội | 1. HTTP 403 Forbidden<br>2. Mẫu ID=88 không thay đổi<br>3. AUDIT_LOG ghi attempt với `status=DENIED` | Critical | Cross-unit API tamper |
| LDN_FR2N02_TC_050 | M7 | High | Tamper — CBNV đọc mẫu đơn vị khác qua API GET | CBNV_BN HN; mẫu ID=88 TP.HCM | 1. GET `/api/mau-phan-hoi/88` với token HN | 1. HTTP 403 hoặc 404 (row-level security ẩn hoàn toàn) | Critical | Cross-unit API read |
| LDN_FR2N02_TC_051 | M7 | Medium | NHT/TVV/CG không có quyền nào | Đăng nhập TVV | 1. Truy cập `/quan-tri/cau-hinh?tab=3` | 1. 403; không thấy UI Mẫu phản hồi<br>2. Trong SCR-II-02 (nếu role có truy cập): dropdown chèn mẫu KHÔNG hiển thị | High | Role: TVV |
| LDN_FR2N02_TC_052 | M8 | Medium | AUDIT_LOG ghi CREATE | Tạo mẫu mới thành công ở TC_007 | 1. QTHT vào Audit Log<br>2. Filter `entity=MAU_PHAN_HOI, action=CREATE, id=<id_mới>` | 1. Có entry: `action=CREATE`, `user=cbnv_hn01`, `timestamp`, `new_value` = JSON đầy đủ các field<br>2. Entry immutable (không có nút sửa/xóa) | High | TC_007 precondition |
| LDN_FR2N02_TC_053 | M8 | Medium | AUDIT_LOG ghi UPDATE với diff cũ/mới | Sửa mẫu ở TC_020 | 1. Vào Audit Log<br>2. Filter `entity=MAU_PHAN_HOI, action=UPDATE, id=42` | 1. Entry ghi rõ field `noi_dung` cũ/mới (diff)<br>2. `updated_by`, `updated_at` khớp user sửa | High | TC_020 precondition |
| LDN_FR2N02_TC_054 | M8 | Medium | AUDIT_LOG ghi DELETE | Xóa mẫu ở TC_027 | 1. Vào Audit Log, filter DELETE | 1. Entry `action=DELETE`, ghi giá trị `is_deleted: false → true` | Medium | TC_027 precondition |
| LDN_FR2N02_TC_055 | M8 | Medium | Counter `so_lan_su_dung` tăng đúng khi chèn mẫu nhiều lần | Mẫu M1 `so_lan_su_dung=0` | 1. CBNV chèn M1 vào hỏi đáp #100<br>2. Chèn M1 vào hỏi đáp #101<br>3. Chèn M1 vào hỏi đáp #102 | 1. Sau mỗi lần chèn: counter tăng 1<br>2. Cuối cùng `so_lan_su_dung=3`<br>3. Hiển thị đúng ở cột "SL sử dụng" | Medium | 3 lần chèn liên tiếp |
| LDN_FR2N02_TC_056 | M9 | High | Kiểm tra CSP header ngăn inline script | Mẫu có nội dung đã sanitize đúng | 1. DevTools > Network > Response header của `/api/mau-phan-hoi/`<br>2. Quan sát header `Content-Security-Policy` | 1. Có CSP với `script-src 'self'` (hoặc tương đương)<br>2. Inline script bị chặn nếu lọt qua sanitize | High | CSP check |
| LDN_FR2N02_TC_057 | M9 | High | Paste link javascript: trong editor | Modal tạo mẫu | 1. Trong editor, tạo anchor: `<a href="javascript:alert(1)">Click</a>`<br>2. Lưu<br>3. Mở lại Edit | 1. Thuộc tính `href="javascript:..."` bị sanitize thành rỗng hoặc `#`<br>2. Click link không trigger JS | Critical | Payload `javascript:` |
| LDN_FR2N02_TC_058 | M9 | Medium | Unicode + emoji + ký tự đặc biệt VN | Modal tạo mẫu | 1. Nhập Tên: `Mẫu — Trả lời Hỏi đáp 🚀 (§123)`<br>2. Nhập Nội dung: `Cộng hoà XHCN Việt Nam – Độc lập 🇻🇳 — "Điều 4"`<br>3. Lưu | 1. Lưu thành công, không bị mojibake<br>2. Render lại đúng UTF-8, giữ dấu gạch em/ngắn, dấu nháy cong, emoji | Medium | Unicode + emoji test |

---

## OUTPUT TỔNG KẾT

- ✅ **Bộ Test Cases:** 58 TC phủ đủ 9 Modules từ HLS-01 đến HLS-09
- ✅ **Traceability Matrix:** Map đủ tới SRS + BR-AUTH-08 + BR-DATA-03/05 + SEC-06 + Permission Matrix 3.4.2
- ✅ **Phân bổ Priority:** Critical (15) · High (26) · Medium (15) · Low (2)
- ✅ **Risk Coverage:** High-risk modules (M2, M3, M6, M7, M9) có mật độ TC dày hơn (≥ 7 TC/module)
- ✅ **Kỹ thuật TC:** EP (loai, trạng thái, role), BVA (255/256 ký tự, 5000/5001), Decision Table (role × đơn vị × trạng thái), State Transition (KICH_HOAT ↔ VO_HIEU_HOA)
- ⚠️ **12 Ambiguities đã giải quyết bằng Assumption** (Q1-Q12) — cần Product Owner xác nhận trước khi release

### Danh sách Ambiguities cần PO/BA xác nhận

1. Max ký tự `ten_mau` / `noi_dung_mau` / `mo_ta` / `tu_khoa` (Q1, Q2, Q3)
2. UNIQUE constraint trên `ten_mau` cùng đơn vị (Q4)
3. Hành vi khi `linh_vuc` bị xóa mềm (Q5)
4. Confirm C12 khi xóa (Q6)
5. Soft vs hard delete (Q7) — đã có schema confirm
6. Overwrite editor khi chèn mẫu (Q8)
7. Reset counter khi toggle trạng thái (Q9)
8. MAU_CAU_HOI có hiện trong dropdown editor không (Q10)
9. Giới hạn số mẫu mỗi đơn vị (Q11)
10. Phân biệt CB NV theo cấp TW/BN/ĐP (Q12)

### Khuyến nghị phase tiếp theo

- Khi có prototype đúng của **SCR-VIII-06 Tab 3** (không phải `bao-cao/hoi-dap.html`), rà soát lại layout/wording UI để tinh chỉnh test data
- Bổ sung test performance cho dropdown chèn mẫu khi đơn vị có > 500 mẫu (PERF-01, PERF-04)
- Bổ sung test cross-browser Chrome/Edge theo PRT-01
