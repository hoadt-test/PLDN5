# TEST CASES — FR-II-01: Quản lý thông tin hỏi đáp, vướng mắc pháp lý

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-01 — Quản lý thông tin hỏi đáp, vướng mắc pháp lý (UC10) |
| **Màn hình chính** | SCR-II-01 — Danh sách Hỏi đáp |
| **URL prototype** | `input/prototype/hoi-dap/danh-sach.html` (kèm Drawer Thêm/Sửa) |
| **Actor** | Cán bộ Nghiệp vụ TW / Bộ Ngành / Địa phương (CRU*D) — CB Phê duyệt (R*) — QTHT (R) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 72 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + prototype `danh-sach.html` |

> ⚠️ **Lưu ý về prototype:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` — file này thực tế là `bao-cao/hoi-dap.html`, là màn **Báo cáo thống kê hỏi đáp** (KPI + biểu đồ phân bổ theo lĩnh vực) thuộc nhóm FR-IX, **không khớp** với FR-II-01 (CRUD hỏi đáp tại SCR-II-01). Bộ TC dưới đây bám prototype đúng tại `input/prototype/hoi-dap/danh-sach.html` (toolbar + tabs + filter-bar + table + drawer Thêm/Sửa). Nếu cần TC cho màn báo cáo, xin gọi RBT cho FR-IX-01.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** Đây là use case nền tảng (UC10) của Nhóm II — toàn bộ vòng đời nghiệp vụ Hỏi đáp (Tiếp nhận → Xử lý → Trả lời → Phê duyệt → Công khai → Hoàn thành) đều bắt đầu từ FR-II-01. Mọi thao tác CRUD đều phải tuân thủ phân quyền dữ liệu theo đơn vị (`BR-AUTH-08`), soft delete (`BR-DATA-01`), audit log bất biến (`BR-DATA-05`) và máy trạng thái `SM-HOIDAP`.
- **Mục tiêu MVP:**
  1. CRUD hỏi đáp tại SCR-II-01 hoạt động đúng (xem, thêm mới, sửa, xóa mềm, xuất Excel, làm mới).
  2. Phân quyền dữ liệu theo đơn vị: ngang cấp tuyệt đối không nhìn thấy nhau, cấp trên (TW) thấy toàn quốc.
  3. Khóa sửa/xóa khi bản ghi đã ở trạng thái `DA_DUYET` hoặc `HOAN_THANH` (`BR-FLOW-03`).
  4. Auto-gen mã `HD-YYYYMMDD-SEQ`, tự tính deadline SLA bằng ngày làm việc (`BR-CALC-03`).
  5. Quét virus ClamAV mọi file đính kèm trước khi lưu.
  6. Audit trail bất biến: mọi thao tác CUD đều được ghi vào `AUDIT_LOG`.
- **Scope test:** Vào màn hình + phân quyền + tabs + filter/search + thêm mới + chỉnh sửa + xóa mềm + xuất Excel + làm mới (AJAX) + upload file (security) + SLA cảnh báo + API inbound từ Cổng PLQG + audit log + boundary/edge cases.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV ĐP đăng nhập → vào "Quản lý hỏi đáp" → hệ thống hiển thị danh sách thuộc đơn vị mình, phân trang 20/trang, sắp xếp `ngày_tạo DESC` |
| **Happy Path 2** | CB NV nhấn `[+ Thêm mới]` → drawer mở → nhập đủ trường bắt buộc → Lưu → bản ghi tạo với mã `HD-{YYYYMMDD}-{SEQ}`, trạng thái `MOI`, SLA deadline tính theo ngày làm việc |
| **Happy Path 3** | CB NV chọn 1 bản ghi `MOI/TIEP_NHAN/DANG_XU_LY` → nhấn Sửa → cập nhật → Lưu → audit log ghi cũ/mới |
| **Happy Path 4** | CB NV chọn 1 bản ghi chưa duyệt → nhấn Xóa → confirm → soft delete (`is_deleted=1`) → biến mất khỏi danh sách |
| **Happy Path 5** | CB NV nhấn "Xuất Excel" với filter hiện tại → tải file `.xlsx` chứa đúng tập dữ liệu đang lọc |
| **Happy Path 6** | CB NV nhấn "Làm mới" → AJAX reload → giữ nguyên filter, trang hiện tại, scroll position, dữ liệu mới nhất xuất hiện |
| **Happy Path 7** | API inbound từ Cổng PLQG đẩy 1 hỏi đáp mới → hệ thống tạo bản ghi `kenh_tiep_nhan=CONG_PLQG`, trạng thái `MOI` |
| **Alternate Path 1** | Tìm kiếm full-text theo nội dung / mã HD / người gửi (tsvector) |
| **Alternate Path 2** | Lọc theo Lĩnh vực PL + Trạng thái + Kênh tiếp nhận + Khoảng ngày |
| **Alternate Path 3** | Click tab trạng thái (Mới / Đang xử lý / Chờ phê duyệt / Đã duyệt / Công khai / Hoàn thành) → bảng filter theo trạng thái tương ứng |
| **Alternate Path 4** | Tab "Mới" hiển thị badge đỏ đếm số yêu cầu mới trong 24h |
| **Alternate Path 5** | Hover cột Nội dung → tooltip 500 ký tự đầu |
| **Alternate Path 6** | Click mã HD → điều hướng đến màn chi tiết SCR-II-02 |
| **Alternate Path 7** | Chọn nhiều dòng (checkbox) → action bar "Xóa hàng loạt" hiển thị (chỉ với bản ghi NOT IN `DA_DUYET, CONG_KHAI, HOAN_THANH`) |
| **Exception Path 1** | Bỏ trống `noi_dung` → ERR-HD-01 *"Nội dung câu hỏi là bắt buộc"* |
| **Exception Path 2** | Nhập `noi_dung` > 5000 ký tự → ERR-HD-02 *"Nội dung câu hỏi tối đa 5000 ký tự"* |
| **Exception Path 3** | Chọn `linh_vuc_id` không tồn tại / đã xóa → ERR-HD-03 *"Lĩnh vực PL không tồn tại"* |
| **Exception Path 4** | Cố Sửa/Xóa bản ghi `DA_DUYET` hoặc `HOAN_THANH` → ERR-HD-04 *"Không thể sửa/xóa bản ghi đã phê duyệt"* (cả qua UI lẫn API trực tiếp) |
| **Exception Path 5** | Xuất Excel khi tập kết quả > 10.000 dòng → WRN-HD-01 *"Hệ thống sẽ xuất 10.000 dòng đầu tiên"* + tự cắt |
| **Exception Path 6** | Upload file > 20MB / sai định dạng (vd: `.exe`, `.zip`) → reject |
| **Exception Path 7** | Upload file chứa virus/mã độc → ClamAV scan, reject, xóa file tạm |
| **Exception Path 8** | CB NV ĐP A truy cập (URL/API) bản ghi của ĐP B → 403 Forbidden |
| **Exception Path 9** | Email người gửi sai định dạng / SDT không phải số 10-11 ký tự → validation error |
| **Exception Path 10** | Filter `Từ ngày` > `Đến ngày` → cảnh báo, không query |
| **Exception Path 11** | API inbound Cổng PLQG payload thiếu/sai format → reject + log lỗi |
| **Exception Path 12** | Mất kết nối khi đang Lưu → giữ form, hiển thị retry, không double-submit (idempotent) |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa nói rõ — tự giả định để chạy liền 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Số ngày làm việc mặc định để tính `deadline_sla` cho HOI_DAP là bao nhiêu? | **Giả định:** N=5 ngày làm việc theo `BR-SLA-01` mặc định (trừ thứ 7, CN, Lễ tết) — verify ngày trả về cộng đúng từ ngày tiếp nhận. |
| Q2 | Có giới hạn tổng dung lượng / số lượng file đính kèm cho 1 hỏi đáp không? | **Giả định:** Không giới hạn tổng số file, mỗi file ≤ 20MB, định dạng cho phép: doc/docx/xls/xlsx/pdf. |
| Q3 | Confirm dialog khi Xóa hiển thị ra sao? | **Giả định:** Modal C12 "Bạn có chắc muốn xóa hỏi đáp '{ma_hoi_dap}'? Hành động này không thể hoàn tác." với 2 nút Hủy/Đồng ý xóa. |
| Q4 | Khi sửa, các trường nào cho phép cập nhật? | **Giả định:** Tất cả trường input ngoại trừ `ma_hoi_dap` (readonly), `kenh_tiep_nhan` (readonly nếu nguồn từ API), trạng thái (do workflow quản lý). |
| Q5 | Email/SDT có bắt buộc khi tạo từ Cổng PLQG/DVC không? | **Giả định:** Không bắt buộc nhưng nếu có phải đúng format (email RFC 5322; SĐT 10-11 chữ số). |
| Q6 | Bản ghi đã `CONG_KHAI` có cho sửa/xóa không? | **Giả định:** KHÔNG — vì đã qua `DA_DUYET` (BR-FLOW-03 áp dụng cả `DA_DUYET, CONG_KHAI, HOAN_THANH`). |
| Q7 | "Xuất Excel" chứa cột gì? | **Giả định:** Chứa toàn bộ cột hiển thị trên bảng + cột `noi_dung` đầy đủ (không truncate) + cột `email_nguoi_gui`, `sdt_nguoi_gui`, `doanh_nghiep`. |
| Q8 | Pagination giữ trạng thái khi Làm mới? | **Giả định:** Giữ `page`, `pageSize`, `sort`, `filter`, `scroll`. Nếu trang hiện tại > tổng trang sau reload → tự về trang 1. |
| Q9 | Tab "Mới" badge đỏ tính theo `created_at` trong vòng 24h? | **Giả định:** Đúng — badge đỏ khi tồn tại bản ghi `MOI` có `created_at >= NOW() - INTERVAL 24 hours`. |
| Q10 | Khi lưu thành công có toast hay chuyển trang? | **Giả định:** Toast success "Tạo hỏi đáp thành công ({ma_hoi_dap})" + đóng drawer + reload danh sách + dòng mới highlight 3s. |
| Q11 | Quyền Xóa hàng loạt áp dụng cho tab nào? | **Giả định:** Chỉ tab "Tất cả", "Mới", "Đang xử lý" — disable nút khi đang ở tab Chờ PD/Đã duyệt/Công khai/Hoàn thành. |
| Q12 | Hành vi khi 2 user cùng sửa 1 bản ghi (concurrent edit)? | **Giả định:** Optimistic lock theo `updated_at` — nếu version stale → báo lỗi "Bản ghi đã được người khác cập nhật, vui lòng tải lại". |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **kết hợp UI + luồng nghiệp vụ**:

| Module | Tên Module | Mô tả | Dependencies |
|--------|-----------|-------|--------------|
| M01 | **Truy cập & Phân quyền** | Đăng nhập, vào màn SCR-II-01, áp dụng `BR-AUTH-01` + `BR-AUTH-08` (lọc theo `don_vi_id`) | UC115 (quyền), `DON_VI` |
| M02 | **Toolbar & Tabs trạng thái** | Breadcrumb, nút Thêm/Xuất/Làm mới, 7 tab `SM-HOIDAP` + badge đỏ 24h | M01 |
| M03 | **Filter Bar & Search** | Tìm full-text + lọc Lĩnh vực/Trạng thái/Kênh + DatePicker | M01, `DANH_MUC` (lĩnh vực) |
| M04 | **Data Table & Phân trang** | Bảng 11 cột, sortable, tooltip nội dung, badge SLA/trạng thái/kênh, paging 20/trang | M01, M03 |
| M05 | **Thêm mới (Drawer Form)** | Form Drawer 9 trường, validate, auto-gen mã, set `MOI`, tính deadline SLA, lưu HOI_DAP + FILE_DINH_KEM | M01, `BR-DATA-04`, `BR-CALC-03`, `SM-HOIDAP`, M11 |
| M06 | **Chỉnh sửa** | Mở form Sửa với data hiện tại, validate, UPDATE chỉ khi `trang_thai NOT IN (DA_DUYET, HOAN_THANH)` | M01, M05, `BR-FLOW-03` |
| M07 | **Xóa mềm (đơn + hàng loạt)** | Soft delete `is_deleted=1`, chặn nếu `DA_DUYET`, ghi audit | M01, `BR-DATA-01`, `BR-FLOW-03` |
| M08 | **Xuất Excel** | Truy vấn theo filter, max 10.000 rows, WRN-HD-01 nếu vượt | M03, `BR-DATA-06` |
| M09 | **Làm mới (AJAX)** | Reload data giữ filter/scroll/page | M03, M04 |
| M10 | **SLA & Cảnh báo** | Tính `deadline_sla`, hiển thị 4 mức badge (Bình thường/Sắp hết/Quá hạn/Quá hạn nghiêm trọng) | `BR-CALC-03`, `BR-SLA-02` |
| M11 | **Upload File & Security (ClamAV)** | Upload max 20MB, định dạng cho phép, scan virus trước khi lưu | NFR Bảo mật |
| M12 | **API inbound từ Cổng PLQG** | Nhận hỏi đáp ngoài → tạo bản ghi với `kenh_tiep_nhan=CONG_PLQG` | `SM-HOIDAP` |
| M13 | **Audit Log (CUD)** | Ghi lại Thêm/Sửa/Xóa vào `AUDIT_LOG` immutable | `BR-DATA-05` |

---

## BƯỚC 4 — TRACEABILITY MATRIX

### Mapping Module ↔ Requirement / Business Rule

| Module | REQ (SRS) | Business Rule | Error/Warning Code | Risk Level |
|--------|-----------|---------------|--------------------|------------|
| M01 | UC115, BR-AUTH-08 | BR-AUTH-01, BR-AUTH-08 | — | **High** |
| M02 | Prototype §MH-02.1 (TP1, TP2) | SM-HOIDAP | — | Medium |
| M03 | Prototype §MH-02.1 (TP3) | BR-DATA-08 (full-text) | — | Medium |
| M04 | Prototype §MH-02.1 (TP4, TP7) | BR-DATA-07 (pagination) | — | Medium |
| M05 | UC10 — Inputs + Processing Thêm mới | BR-DATA-04, BR-CALC-03, BR-DATA-03 | ERR-HD-01, ERR-HD-02, ERR-HD-03 | **High** |
| M06 | UC10 — Processing Chỉnh sửa | BR-FLOW-03 | ERR-HD-04 | **High** |
| M07 | UC10 — Processing Xóa | BR-DATA-01, BR-FLOW-03 | ERR-HD-04 | **High** |
| M08 | UC10 — Processing Xuất Excel | BR-DATA-06 | WRN-HD-01 | Medium |
| M09 | UC10 — Acceptance Criteria "Làm mới" | — | — | Low |
| M10 | BR-CALC-03, BR-SLA-02 | BR-CALC-03, BR-SLA-02, BR-SLA-04 | — | **High** |
| M11 | NFR Bảo mật | (NFR ClamAV) | — | **High** |
| M12 | UC10 — Processing Bước 5 + Postcondition | — | — | Medium |
| M13 | UC10 — Postcondition + BR-DATA-05 | BR-DATA-05 | — | **High** |

### High-Level Test Scenarios theo Module

| Module | Risk | High-Level Scenario |
|--------|------|---------------------|
| M01 | High | (S01) Đăng nhập đúng vai trò → thấy danh sách của đơn vị; (S02) Cross-unit access bị 403; (S03) TW nhìn thấy toàn quốc |
| M02 | Medium | (S04) 7 tab filter đúng theo `SM-HOIDAP`; (S05) Badge đỏ tab "Mới" trong 24h; (S06) Nút Thêm chỉ hiện khi có quyền |
| M03 | Medium | (S07) Full-text search; (S08) Lọc đa điều kiện AND; (S09) Xóa bộ lọc reset; (S10) Validation `tu_ngay <= den_ngay` |
| M04 | Medium | (S11) Sort theo Mã/Ngày tạo; (S12) Tooltip nội dung; (S13) Pagination 20/trang; (S14) Empty state |
| M05 | High | (S15) Thêm mới đầy đủ; (S16) Auto-gen `HD-YYYYMMDD-SEQ`; (S17) Validation 9 trường; (S18) Tự set `MOI` + deadline SLA; (S19) Audit log |
| M06 | High | (S20) Sửa thành công; (S21) Chặn sửa `DA_DUYET`; (S22) Audit log cũ→mới; (S23) Concurrent edit |
| M07 | High | (S24) Xóa mềm đơn; (S25) Chặn xóa `DA_DUYET`; (S26) Xóa hàng loạt; (S27) `is_deleted=1` không hiển thị |
| M08 | Medium | (S28) Xuất Excel theo filter; (S29) WRN-HD-01 khi >10k rows; (S30) File chứa cột đúng |
| M09 | Low | (S31) Làm mới giữ filter/scroll/page |
| M10 | High | (S32) Tính deadline đúng ngày làm việc; (S33) 4 mức cảnh báo; (S34) Quá hạn nghiêm trọng |
| M11 | High | (S35) Upload hợp lệ; (S36) >20MB reject; (S37) Sai định dạng reject; (S38) ClamAV phát hiện virus |
| M12 | Medium | (S39) API inbound thành công; (S40) API payload sai → reject + log |
| M13 | High | (S41) Audit Thêm; (S42) Audit Sửa (cũ/mới); (S43) Audit Xóa; (S44) Audit immutable (không thể UPDATE/DELETE log) |

---

## BƯỚC 5 — RBT & TC GENERATION (Sinh test cases chi tiết)

### Quy ước
- **TC ID:** `LDN_FRII01_TC_<NNN>` (LDN = Luật DN, FRII01 = FR-II-01)
- **Risk Level:** High / Medium / Low (kế thừa từ Module)
- **Priority:** Critical / High / Medium / Low
- **Test Data:** Cụ thể, không placeholder
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table, State Transition

### Áp dụng kỹ thuật thiết kế

**1. Decision Table — Quyền Sửa/Xóa theo trạng thái + role:**

| trạng_thái | CB NV cùng đơn vị | CB NV khác đơn vị | CB PD | DN | QTHT |
|-----------|-------------------|-------------------|-------|----|----|
| `MOI` | ✅ Sửa+Xóa | ❌ 403 | ❌ Read-only | ❌ | ✅ Read |
| `TIEP_NHAN` | ✅ Sửa+Xóa | ❌ 403 | ❌ Read-only | ❌ | ✅ Read |
| `DANG_XU_LY` | ✅ Sửa+Xóa | ❌ 403 | ❌ Read-only | ❌ | ✅ Read |
| `CHO_PHE_DUYET` | ✅ Sửa+Xóa | ❌ 403 | ✅ Duyệt/Từ chối | ❌ | ✅ Read |
| `DA_DUYET` | ❌ ERR-HD-04 | ❌ 403 | ❌ | ❌ | ✅ Force-edit (audit đặc biệt) |
| `CONG_KHAI` | ❌ ERR-HD-04 | ❌ 403 | ❌ | 👁 Read | ✅ Force-edit |
| `HOAN_THANH` | ❌ ERR-HD-04 | ❌ 403 | ❌ | 👁 Read | ✅ Read |
| `HUY` | ❌ Read-only | ❌ 403 | ❌ Read-only | ❌ | ✅ Read |

**2. Boundary Value Analysis cho `noi_dung` (max 5000 ký tự):**

| Giá trị | Kết quả |
|---------|---------|
| 0 ký tự (rỗng) | ❌ ERR-HD-01 |
| 1 ký tự | ✅ Hợp lệ |
| 4999 ký tự | ✅ Hợp lệ |
| 5000 ký tự | ✅ Hợp lệ (boundary) |
| 5001 ký tự | ❌ ERR-HD-02 |

**3. BVA cho `file_dinh_kem` (max 20MB):**

| Dung lượng | Kết quả |
|-----------|---------|
| 1 KB | ✅ Hợp lệ |
| 19.99 MB | ✅ Hợp lệ |
| 20 MB chẵn | ✅ Hợp lệ (boundary) |
| 20.01 MB | ❌ Reject |
| 21 MB | ❌ Reject |

**4. EP cho `kenh_tiep_nhan`:** {DVC, CONG_PLQG, TRUC_TIEP, HE_THONG_KHAC} hợp lệ; bất cứ giá trị khác (ví dụ "OTHER", null, "") → reject.

**5. State Transition cho `SM-HOIDAP`:** Test các transition hợp lệ (`MOI → TIEP_NHAN → DANG_XU_LY → CHO_PHE_DUYET → DA_DUYET → CONG_KHAI → HOAN_THANH`) và transition vi phạm (vd: `MOI → CONG_KHAI` → reject).

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

### Phần 1 — M01 + M02 (Truy cập, Phân quyền, Toolbar/Tabs) — TC 001-012

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII01_TC_001 | M01 | High | CB NV ĐP đăng nhập và truy cập SCR-II-01 — chỉ thấy dữ liệu đơn vị mình | Có user `cbnv.hanoi@btp.gov.vn`/`Test@123` thuộc Sở TP Hà Nội | 1. Đăng nhập với `cbnv.hanoi@btp.gov.vn` / `Test@123`<br>2. Click menu "Hỏi đáp" > "Quản lý hỏi đáp"<br>3. Quan sát danh sách | 1. Đăng nhập thành công, chuyển dashboard<br>2. URL `/hoi-dap/danh-sach`, tiêu đề "Quản lý hỏi đáp, vướng mắc pháp lý"<br>3. Bảng chỉ hiển thị bản ghi `don_vi_id = 'SoTP_HN'`, KHÔNG có bản ghi của Sở TP TP.HCM hay đơn vị khác | Critical | User: `cbnv.hanoi@btp.gov.vn`; DB seed: 5 HD của HN + 5 HD của HCM |
| LDN_FRII01_TC_002 | M01 | High | CB NV TW đăng nhập — thấy dữ liệu toàn quốc | Có user `cbnv.tw@btp.gov.vn`/`Test@123` cấp TW; DB có HD của HN, HCM, BTP | 1. Đăng nhập `cbnv.tw@btp.gov.vn`<br>2. Vào "Quản lý hỏi đáp"<br>3. Lọc Đơn vị (nếu có) hoặc xem tổng số | Bảng hiển thị tất cả HD của HN + HCM + Cục BTTP. Tổng count = tổng tất cả đơn vị | Critical | User TW; DB seed: 15 HD trên 3 đơn vị |
| LDN_FRII01_TC_003 | M01 | High | Cross-unit access bị chặn 403 — truy cập trực tiếp URL chi tiết của đơn vị khác | Login `cbnv.hanoi@btp.gov.vn`; bản ghi `HD-20260403-099` thuộc Sở TP HCM | 1. Đăng nhập user HN<br>2. Mở tab mới, paste URL `/hoi-dap/chi-tiet/HD-20260403-099`<br>3. Quan sát phản hồi | Trả về trang lỗi 403 "Bạn không có quyền truy cập tài nguyên này". Không lộ bất kỳ dữ liệu nào của bản ghi | Critical | User HN; bản ghi HCM `HD-20260403-099` |
| LDN_FRII01_TC_004 | M01 | High | Cross-unit access qua API — gọi PUT trực tiếp đến record của đơn vị khác | User HN có token JWT; bản ghi `HD-20260403-099` (HCM) `trang_thai=MOI` | 1. Lấy token user HN<br>2. Gửi `PUT /api/hoi-dap/HD-20260403-099` với body `{"noi_dung":"hack"}`<br>3. Kiểm tra response và DB | HTTP 403, body `{"error":"FORBIDDEN","message":"Không có quyền truy cập"}`. DB: bản ghi không thay đổi | Critical | Token user HN; payload PUT |
| LDN_FRII01_TC_005 | M01 | High | DN không truy cập được CMS — yêu cầu đăng nhập role nội bộ | User DN `dn001@congty.vn`/`Test@123` | 1. Login user DN<br>2. Truy cập `/hoi-dap/danh-sach` | Redirect về cổng DN, không cho vào CMS. Hiển thị "Tài khoản này không được phép truy cập trang quản trị" | High | User DN |
| LDN_FRII01_TC_006 | M01 | High | User chưa đăng nhập truy cập màn — redirect login | Browser ở trạng thái logout | 1. Mở incognito<br>2. Truy cập `/hoi-dap/danh-sach` | Redirect `/login?returnUrl=/hoi-dap/danh-sach`. Sau khi login đúng → quay lại đúng URL ban đầu | Critical | — |
| LDN_FRII01_TC_007 | M02 | Medium | Tab "Tất cả" hiển thị toàn bộ HD của đơn vị (loại bỏ `is_deleted=1`) | Login CB NV HN; DB có 20 HD HN (1 đã soft-delete) | 1. Mở SCR-II-01<br>2. Quan sát tab "Tất cả" và count | Tab "Tất cả" active mặc định, badge `(19)` (đã trừ 1 soft-deleted). Bảng list 19 bản ghi, KHÔNG có bản ghi `is_deleted=1` | High | DB seed 20 HD HN, 1 đã xóa |
| LDN_FRII01_TC_008 | M02 | Medium | 7 tab trạng thái filter đúng theo `SM-HOIDAP` | DB có HD đủ 8 trạng thái (`MOI`, `TIEP_NHAN`, `DANG_XU_LY`, `CHO_PHE_DUYET`, `DA_DUYET`, `CONG_KHAI`, `HOAN_THANH`, `HUY`) | 1. Click lần lượt 7 tab: Tất cả → Mới → Đang xử lý → Chờ phê duyệt → Đã duyệt → Công khai → Hoàn thành<br>2. Mỗi tab kiểm tra count và records | Mỗi tab hiển thị đúng bản ghi theo điều kiện:<br>- Mới: `MOI`<br>- Đang xử lý: IN (`TIEP_NHAN`, `DANG_XU_LY`)<br>- Chờ phê duyệt: `CHO_PHE_DUYET`<br>- Đã duyệt: `DA_DUYET`<br>- Công khai: `CONG_KHAI`<br>- Hoàn thành: IN (`HOAN_THANH`, `HUY`)<br>Count khớp số lượng thực | High | DB có 1 record cho mỗi trạng thái |
| LDN_FRII01_TC_009 | M02 | Medium | Tab "Mới" badge đỏ khi có HD mới trong 24h | DB có 1 HD `MOI` `created_at = NOW()-1h` thuộc đơn vị user | 1. Mở SCR-II-01<br>2. Quan sát tab "Mới" | Tab "Mới" có badge đỏ với số lượng (vd: `1`). Style badge: `background:var(--color-danger); color:#fff` | Medium | HD `created_at` 1 giờ trước |
| LDN_FRII01_TC_010 | M02 | Medium | Badge đỏ tab "Mới" KHÔNG hiển thị khi tất cả HD `MOI` đã quá 24h | DB chỉ có 2 HD `MOI` `created_at = NOW()-25h` | 1. Mở SCR-II-01<br>2. Quan sát badge tab "Mới" | Tab "Mới" có count `(2)` nhưng KHÔNG có badge đỏ (style mặc định xám) | Medium | HD `created_at` 25 giờ trước |
| LDN_FRII01_TC_011 | M02 | Medium | Nút "+ Thêm mới" hiển thị khi user có quyền Create | User CB NV HN có `permission='CREATE_HOI_DAP'` | Mở SCR-II-01, quan sát toolbar | Nút `[+ Thêm mới]` hiển thị bên phải toolbar (style primary) | High | — |
| LDN_FRII01_TC_012 | M02 | Medium | Nút "+ Thêm mới" ẩn với role chỉ đọc (CB PD) | User `cbpd.hanoi@btp.gov.vn` (Phê duyệt — chỉ R*) | Mở SCR-II-01 với user CB PD | Nút `[+ Thêm mới]` KHÔNG hiển thị. Nút Xuất Excel + Làm mới vẫn hiển thị | High | User CB PD HN |

### Phần 2 — M03 + M04 (Filter, Search, Table, Pagination) — TC 013-022

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII01_TC_013 | M03 | Medium | Tìm kiếm full-text theo nội dung — match từ khóa "miễn thuế TNDN" | DB có 3 HD chứa "miễn thuế TNDN" + 50 HD khác | 1. Nhập ô tìm kiếm: `miễn thuế TNDN`<br>2. Click "Tìm kiếm" | Bảng chỉ hiển thị 3 HD chứa từ khóa (case-insensitive, dùng `tsvector`). Highlight từ khớp (nếu có). URL append `?q=mi%E1%BB%85n+thu%E1%BA%BF+TNDN` | High | Keyword: `miễn thuế TNDN` |
| LDN_FRII01_TC_014 | M03 | Medium | Tìm kiếm theo mã HD chính xác | DB có `HD-20260403-015` | Nhập `HD-20260403-015`, Tìm kiếm | Hiển thị đúng 1 bản ghi `HD-20260403-015` | High | Keyword: mã HD |
| LDN_FRII01_TC_015 | M03 | Medium | Lọc đa điều kiện AND — Lĩnh vực=Thuế + Trạng thái=Mới + Kênh=Cổng PLQG | DB có 100 HD đủ tổ hợp | 1. Chọn Lĩnh vực: Thuế<br>2. Trạng thái: Mới<br>3. Kênh: Cổng PLQG<br>4. Tìm kiếm | Bảng chỉ chứa các bản ghi thỏa CẢ 3 điều kiện (`linh_vuc=Thuế AND trang_thai=MOI AND kenh_tiep_nhan=CONG_PLQG`) | High | — |
| LDN_FRII01_TC_016 | M03 | Medium | Lọc theo khoảng ngày — `tu_ngay=01/04/2026, den_ngay=03/04/2026` | DB có HD ngày 31/03 → 04/04 | 1. Chọn `Từ ngày = 01/04/2026`, `Đến ngày = 03/04/2026`<br>2. Tìm kiếm | Bảng chỉ hiển thị HD có `created_at >= 2026-04-01 00:00:00 AND created_at <= 2026-04-03 23:59:59` | High | Date range |
| LDN_FRII01_TC_017 | M03 | Medium | Validation `Từ ngày > Đến ngày` — báo lỗi, không query | — | 1. Chọn `Từ ngày = 05/04/2026`, `Đến ngày = 01/04/2026`<br>2. Click "Tìm kiếm" | Hiển thị lỗi inline đỏ dưới Date picker: "Từ ngày phải nhỏ hơn hoặc bằng Đến ngày". Không gửi request, bảng giữ data trước đó | Medium | Date sai thứ tự |
| LDN_FRII01_TC_018 | M03 | Medium | Nút "Xóa bộ lọc" — reset toàn bộ filter và URL | Đang có filter active | 1. Áp filter Lĩnh vực=Thuế + ngày<br>2. Click "↻ Xóa bộ lọc" | Tất cả input filter reset về default. URL hết query params (`/hoi-dap/danh-sach`). Bảng load lại toàn bộ data | Medium | — |
| LDN_FRII01_TC_019 | M04 | Medium | Sort theo cột "Ngày tạo" — mặc định DESC, click đảo ASC | DB có >5 HD nhiều ngày | 1. Mở SCR-II-01<br>2. Quan sát thứ tự cột Ngày tạo<br>3. Click header "Ngày tạo" | 2. Mặc định sort `created_at DESC` (mới nhất đầu)<br>3. Sau click: sort ASC (cũ nhất đầu), icon `↑` | Medium | — |
| LDN_FRII01_TC_020 | M04 | Medium | Hover cột Nội dung — hiển thị tooltip 500 ký tự đầu | HD có `noi_dung` 800 ký tự | 1. Mở SCR-II-01<br>2. Hover row tương ứng cột Nội dung | Tooltip xuất hiện sau ~500ms, hiển thị 500 ký tự đầu của `noi_dung`, không cắt giữa từ | Medium | HD `noi_dung` 800 chars |
| LDN_FRII01_TC_021 | M04 | Medium | Pagination 20/trang — tổng 156 → 8 trang | DB có 156 HD thuộc đơn vị user | 1. Mở SCR-II-01<br>2. Quan sát phân trang<br>3. Click trang 2, trang 8 | "Hiển thị 1-20 / 156 kết quả". Có 8 trang. Click trang 2 → "Hiển thị 21-40 / 156". Trang 8 → "Hiển thị 141-156 / 156" | High | DB 156 HD |
| LDN_FRII01_TC_022 | M04 | Low | Empty state khi không có HD nào | User mới, đơn vị mới chưa có HD | Mở SCR-II-01 | Hiển thị empty state: icon + label "Chưa có hỏi đáp nào." + nút `[+ Thêm mới]` ngay dưới | Low | DB rỗng |

### Phần 3 — M05 (Thêm mới — Drawer Form) — TC 023-040

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII01_TC_023 | M05 | High | Mở Drawer Thêm mới — form prefill đúng | Login CB NV HN | 1. Click `[+ Thêm mới]`<br>2. Quan sát drawer | Drawer mở từ phải, tiêu đề "Thêm mới hỏi đáp pháp lý". Trường `Mã hỏi đáp` = "Tự động sinh khi lưu" (disabled, background xám). Nội dung counter "0 / 5,000 ký tự". Nút Lưu (primary) + Hủy (secondary) | High | — |
| LDN_FRII01_TC_024 | M05 | High | Happy path — nhập đủ trường bắt buộc và Lưu | Drawer đang mở | 1. Nội dung: `Hỏi về thủ tục thành lập DN theo Luật DN 2020 cho ngành nghề kinh doanh có điều kiện`<br>2. Lĩnh vực: `Doanh nghiệp`<br>3. Kênh tiếp nhận: `Trực tiếp`<br>4. Người gửi: `Nguyễn Văn A`<br>5. Email: `nguyenvana@congty.vn`<br>6. SĐT: `0901234567`<br>7. Click "Lưu" | 7. Toast success "Tạo hỏi đáp thành công (HD-20260419-001)". Drawer đóng. Bảng reload, dòng mới highlight 3s ở đầu. DB: bản ghi mới có `ma_hoi_dap='HD-20260419-001'`, `trang_thai='MOI'`, `deadline_sla='26/04/2026'` (5 ngày làm việc), `created_by=current_user`, `don_vi_id=SoTP_HN`. AUDIT_LOG có entry `CREATE` | Critical | Form đầy đủ |
| LDN_FRII01_TC_025 | M05 | High | Auto-gen mã `HD-YYYYMMDD-SEQ` đúng định dạng và tăng dần | DB hôm nay 19/04/2026 đã có HD-20260419-001 → 005 | 1. Mở Drawer<br>2. Nhập đủ trường, Lưu<br>3. Kiểm tra mã bản ghi mới | Mã mới = `HD-20260419-006`. Pattern khớp regex `^HD-\d{8}-\d{3,}$`. SEQ reset về `001` cho ngày tiếp theo | Critical | DB seed |
| LDN_FRII01_TC_026 | M05 | High | ERR-HD-01 — bỏ trống `noi_dung` | Drawer mở | 1. Nội dung: rỗng<br>2. Chọn Lĩnh vực, Kênh tiếp nhận<br>3. Click "Lưu" | Lỗi inline đỏ dưới textarea: "Nội dung câu hỏi là bắt buộc" (mã `ERR-HD-01`). Form KHÔNG submit. Counter "0 / 5,000" | Critical | Nội dung = "" |
| LDN_FRII01_TC_027 | M05 | High | BVA — `noi_dung` 1 ký tự (min hợp lệ) | Drawer mở | 1. Nội dung: `A`<br>2. Lĩnh vực: Thuế, Kênh: DVC<br>3. Lưu | Lưu thành công, counter "1 / 5,000" | High | `noi_dung = "A"` |
| LDN_FRII01_TC_028 | M05 | High | BVA — `noi_dung` 5000 ký tự (max boundary) | Drawer mở | 1. Paste chuỗi đúng 5000 ký tự (vd: `Lorem ipsum...` lặp đến 5000 chars)<br>2. Đủ Lĩnh vực, Kênh<br>3. Lưu | Lưu thành công. Counter "5,000 / 5,000" (style cảnh báo vàng nhưng cho qua) | High | 5000 ký tự |
| LDN_FRII01_TC_029 | M05 | High | ERR-HD-02 — `noi_dung` 5001 ký tự (vượt boundary) | Drawer mở | 1. Paste chuỗi 5001 ký tự<br>2. Đủ Lĩnh vực, Kênh<br>3. Lưu | Counter "5,001 / 5,000" (style đỏ). Lỗi inline: "Nội dung câu hỏi tối đa 5000 ký tự" (mã `ERR-HD-02`). Form KHÔNG submit | Critical | 5001 ký tự |
| LDN_FRII01_TC_030 | M05 | High | ERR-HD-03 — `linh_vuc_id` không hợp lệ (gửi qua API) | User có token | Gửi POST `/api/hoi-dap` với `linh_vuc_id = "INVALID-UUID"` + nội dung hợp lệ | HTTP 400, body `{"error":"ERR-HD-03","message":"Lĩnh vực PL không tồn tại"}`. DB không tạo bản ghi | Critical | API payload sai |
| LDN_FRII01_TC_031 | M05 | High | Validation `kenh_tiep_nhan` — chỉ chấp nhận 4 giá trị enum | API call | POST với `kenh_tiep_nhan = "OTHER"` | HTTP 400, "Kênh tiếp nhận không hợp lệ. Phải là một trong: DVC, CONG_PLQG, TRUC_TIEP, HE_THONG_KHAC" | High | `kenh = "OTHER"` |
| LDN_FRII01_TC_032 | M05 | Medium | Validation Email — sai format `nguyenvana@@.com` | Drawer mở | Email người gửi: `nguyenvana@@.com`, nội dung+lĩnh vực+kênh hợp lệ, Lưu | Lỗi inline dưới ô Email: "Email không đúng định dạng". Form KHÔNG submit | Medium | Email sai |
| LDN_FRII01_TC_033 | M05 | Medium | Validation SĐT — chữ cái không cho phép | Drawer mở | SĐT: `090abc1234` | Lỗi inline: "SĐT phải là số, 10-11 ký tự". Form KHÔNG submit | Medium | SĐT có chữ |
| LDN_FRII01_TC_034 | M05 | Medium | BVA SĐT — 9 ký tự (dưới min) | Drawer mở | SĐT: `090123456` (9 chars) | Lỗi: "SĐT phải là số, 10-11 ký tự" | Medium | SĐT 9 chữ số |
| LDN_FRII01_TC_035 | M05 | Medium | BVA SĐT — 10 ký tự (boundary OK) | Drawer mở | SĐT: `0901234567` (10 chars), nội dung+lĩnh vực+kênh hợp lệ, Lưu | Lưu thành công | Medium | SĐT 10 chữ số |
| LDN_FRII01_TC_036 | M05 | Medium | BVA SĐT — 12 ký tự (vượt max) | Drawer mở | SĐT: `090123456789` | Lỗi: "SĐT phải là số, 10-11 ký tự" | Medium | SĐT 12 chữ số |
| LDN_FRII01_TC_037 | M05 | High | Tự động tính `deadline_sla` cộng 5 ngày làm việc, bỏ qua T7/CN | Hôm nay 17/04/2026 (Thứ 6); cấu hình SLA HOI_DAP = 5 ngày làm việc; lịch lễ trống | 1. Tạo HD lúc 17/04/2026<br>2. Kiểm tra `deadline_sla` | `deadline_sla = 24/04/2026` (Thứ 6 tuần sau, bỏ qua T7 18/04 + CN 19/04). Áp dụng `BR-CALC-03` | High | Ngày tạo Thứ 6 |
| LDN_FRII01_TC_038 | M05 | High | Tính SLA bỏ qua ngày lễ — Tết Dương lịch 01/01/2027 | Hôm nay 30/12/2026 (T4); SLA=5 ngày; lễ 01/01/2027 đã cấu hình | Tạo HD ngày 30/12/2026, kiểm tra deadline | `deadline_sla = 07/01/2027` (bỏ qua 01/01 nghỉ lễ + T7/CN 02-03/01) | High | Lịch lễ |
| LDN_FRII01_TC_039 | M05 | Medium | Doanh nghiệp autocomplete khi nhập ≥3 ký tự | DB có DN "Công ty CP XNK Đông Á" (MST 0123456789) | 1. Mở Drawer<br>2. Ô Doanh nghiệp: gõ `Đôn`<br>3. Quan sát suggest | Sau ký tự thứ 3, dropdown gợi ý hiển thị "Công ty CP XNK Đông Á (0123456789)". Click → fill `doanh_nghiep_id` vào hidden input | Medium | DN seed |
| LDN_FRII01_TC_040 | M05 | Medium | Hủy form — confirm khi có thay đổi chưa lưu | Drawer mở | 1. Nhập nội dung "Test"<br>2. Click "Hủy" | Modal confirm "Bạn có thay đổi chưa lưu. Bạn có chắc muốn hủy?" với 2 nút "Tiếp tục chỉnh sửa" / "Hủy bỏ thay đổi". Click "Hủy bỏ thay đổi" → drawer đóng, không lưu | Medium | — |

### Phần 4 — M06 + M07 (Sửa, Xóa) — TC 041-052

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII01_TC_041 | M06 | High | Sửa thành công bản ghi `MOI` | HD `HD-20260419-001` `trang_thai=MOI`, đơn vị HN; user CB NV HN | 1. Click "Sửa" trên dòng tương ứng<br>2. Drawer mở với data prefill<br>3. Đổi nội dung thành `Cập nhật: bổ sung thông tin liên hệ`<br>4. Click "Lưu" | 2. Tất cả 9 trường đã prefill đúng. `Mã hỏi đáp` readonly<br>4. Toast "Cập nhật thành công". Drawer đóng. DB: `noi_dung` cập nhật, `updated_at` mới, `updated_by=current_user`. AUDIT_LOG entry `UPDATE` ghi cũ→mới | Critical | HD `MOI` |
| LDN_FRII01_TC_042 | M06 | High | ERR-HD-04 — chặn Sửa bản ghi `DA_DUYET` qua UI | HD `HD-20260419-002` `trang_thai=DA_DUYET` thuộc HN | 1. Mở SCR-II-01 user HN<br>2. Quan sát dòng `HD-20260419-002` cột Hành động | Cột Hành động chỉ có nút "Xem". Nút "Sửa" và "Xóa" KHÔNG hiển thị (theo logic "chỉ khi `trang_thai != DA_DUYET && != HOAN_THANH`") | Critical | HD `DA_DUYET` |
| LDN_FRII01_TC_043 | M06 | High | ERR-HD-04 — chặn Sửa qua API trực tiếp khi `DA_DUYET` | HD `DA_DUYET`; user HN có token | PUT `/api/hoi-dap/HD-20260419-002` với body `{"noi_dung":"hack"}` | HTTP 422, body `{"error":"ERR-HD-04","message":"Không thể sửa/xóa bản ghi đã phê duyệt"}`. DB không thay đổi. AUDIT_LOG có entry `UPDATE_REJECTED` | Critical | API call |
| LDN_FRII01_TC_044 | M06 | High | Chặn Sửa khi `CONG_KHAI` | HD `trang_thai=CONG_KHAI` | Như TC_043, đổi trạng thái | HTTP 422, ERR-HD-04 | Critical | HD `CONG_KHAI` |
| LDN_FRII01_TC_045 | M06 | High | Chặn Sửa khi `HOAN_THANH` | HD `trang_thai=HOAN_THANH` | Như TC_043 | HTTP 422, ERR-HD-04 | Critical | HD `HOAN_THANH` |
| LDN_FRII01_TC_046 | M06 | High | Concurrent edit — optimistic lock theo `updated_at` | User A và B cùng mở Sửa HD `HD-20260419-003` | 1. User A mở Sửa, đổi nội dung<br>2. User B mở Sửa, đổi nội dung<br>3. User A bấm Lưu (thành công)<br>4. User B bấm Lưu | 4. User B nhận HTTP 409, modal "Bản ghi đã được người khác cập nhật, vui lòng tải lại". Form không lưu | High | 2 user concurrent |
| LDN_FRII01_TC_047 | M07 | High | Soft delete bản ghi `MOI` — confirm dialog + reload | HD `HD-20260419-004` `MOI` thuộc HN | 1. Click "Xóa" trên dòng<br>2. Confirm dialog hiển thị<br>3. Click "Đồng ý xóa"<br>4. Quan sát bảng và DB | 2. Modal "Bạn có chắc muốn xóa hỏi đáp 'HD-20260419-004'? Hành động này không thể hoàn tác."<br>4. Toast "Xóa thành công". Bản ghi biến mất khỏi bảng. DB: `is_deleted=1, deleted_at=NOW(), deleted_by=current_user`. AUDIT_LOG entry `DELETE`. Bản ghi vẫn tồn tại physical (verify SELECT có `is_deleted=1`) | Critical | HD `MOI` |
| LDN_FRII01_TC_048 | M07 | High | Hủy confirm xóa — không xóa | HD `MOI` | 1. Click "Xóa"<br>2. Click "Hủy" trên modal | Modal đóng. Bản ghi không thay đổi | High | — |
| LDN_FRII01_TC_049 | M07 | High | ERR-HD-04 — chặn Xóa bản ghi `DA_DUYET` qua API | HD `DA_DUYET`; user HN token | DELETE `/api/hoi-dap/HD-20260419-002` | HTTP 422, body `ERR-HD-04`. DB không thay đổi | Critical | HD `DA_DUYET` |
| LDN_FRII01_TC_050 | M07 | Medium | Xóa hàng loạt — chỉ xóa bản ghi NOT IN (`DA_DUYET, CONG_KHAI, HOAN_THANH`) | Chọn 5 dòng: 3 `MOI` + 1 `DA_DUYET` + 1 `CONG_KHAI` | 1. Tích checkbox 5 dòng<br>2. Action bar hiển thị "Đã chọn 5 bản ghi"<br>3. Click "× Xóa hàng loạt"<br>4. Confirm | Modal cảnh báo: "3 bản ghi sẽ được xóa. 2 bản ghi đã phê duyệt/công khai sẽ bị bỏ qua." Sau xác nhận: 3 record `MOI` soft-deleted, 2 record còn lại không đổi. Toast tổng kết "Đã xóa 3/5 bản ghi" | High | 5 dòng hỗn hợp |
| LDN_FRII01_TC_051 | M07 | Medium | Nút "Xóa hàng loạt" disable ở tab "Đã duyệt" | Đang ở tab "Đã duyệt", chọn 2 bản ghi | Quan sát action bar | Action bar hiện "Đã chọn 2 bản ghi" nhưng nút "Xóa hàng loạt" disabled (xám) với tooltip "Không thể xóa bản ghi đã phê duyệt" | Medium | — |
| LDN_FRII01_TC_052 | M07 | High | Bản ghi `is_deleted=1` không xuất hiện trong mọi tab/filter | HD `HD-20260419-005` đã xóa mềm | 1. Vào tab "Tất cả"<br>2. Vào tab "Mới" (vì trạng thái cũ là `MOI`)<br>3. Tìm kiếm bằng mã `HD-20260419-005`<br>4. Xuất Excel | Bản ghi không xuất hiện ở bất kỳ đâu trong UI/Excel. Chỉ truy vấn DB trực tiếp với điều kiện `is_deleted=1` mới thấy | Critical | HD đã xóa |

### Phần 5 — M08 + M09 + M10 (Excel, Refresh, SLA) — TC 053-062

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII01_TC_053 | M08 | Medium | Xuất Excel theo filter hiện tại | DB 156 HD HN; user HN; filter Lĩnh vực=Thuế (kết quả 25 HD) | 1. Áp filter Lĩnh vực=Thuế<br>2. Click "Xuất Excel" | Browser tải file `hoi-dap_20260419_HHmmss.xlsx`. Mở file: 25 dòng (đúng tập lọc), header gồm tất cả cột UI + Email + SDT + Doanh nghiệp + nội dung đầy đủ (không truncate). Sheet name "Danh sách hỏi đáp" | High | Filter Thuế |
| LDN_FRII01_TC_054 | M08 | High | WRN-HD-01 — vượt 10.000 dòng → tự cắt + cảnh báo | DB 12.000 HD thỏa filter (cấp TW) | 1. User TW không filter (toàn bộ 12k)<br>2. Click "Xuất Excel" | Modal cảnh báo trước tải: "Hệ thống sẽ xuất 10.000 dòng đầu tiên" (mã `WRN-HD-01`). Click OK → file chỉ chứa 10.000 dòng (sort theo `created_at DESC`) | Critical | DB seed 12k |
| LDN_FRII01_TC_055 | M08 | Medium | Excel rỗng khi filter không có kết quả | Filter Lĩnh vực=Hình sự kinh tế + Đến ngày=01/01/2025 → 0 kết quả | Click "Xuất Excel" | Toast info "Không có dữ liệu để xuất" hoặc file Excel có header nhưng 0 dòng dữ liệu | Medium | Filter rỗng |
| LDN_FRII01_TC_056 | M09 | Low | Làm mới giữ filter, page, scroll | Trang 3, scroll xuống dòng 10/20, filter Lĩnh vực=Thuế | Click "Làm mới" | Loader trong nút (~500ms). Sau reload: vẫn ở trang 3, filter Lĩnh vực=Thuế giữ nguyên, scroll vị trí cũ. Dữ liệu mới (nếu có) appear | Medium | — |
| LDN_FRII01_TC_057 | M09 | Low | Làm mới — trang hiện tại > tổng trang sau reload → về trang 1 | Đang ở trang 8 (cuối), 7 record bị xóa làm tổng còn 5 trang | Click "Làm mới" | Tự chuyển về trang 1, hiển thị "Hiển thị 1-20 / 100 kết quả". Toast info (optional) | Low | — |
| LDN_FRII01_TC_058 | M10 | High | Badge SLA "Bình thường" (xanh) — còn ≥3 ngày | HD created today, deadline = today + 5 ngày làm việc | Mở SCR-II-01, quan sát cột "Thời hạn" | Badge `sla-normal` màu xanh, text "● Còn 5 ngày" | High | HD mới |
| LDN_FRII01_TC_059 | M10 | High | Badge SLA "Sắp hết hạn" (vàng) — còn 1-2 ngày | HD `deadline = today + 1 ngày` | Mở SCR-II-01 | Badge `sla-warning` màu vàng, text "🟡 Còn 1 ngày" | High | HD sắp hết hạn |
| LDN_FRII01_TC_060 | M10 | High | Badge SLA "Quá hạn" (đỏ) — quá 1-3 ngày | HD `deadline = today - 1 ngày`, chưa hoàn thành | Mở SCR-II-01 | Badge `sla-overdue` màu đỏ, text "🔴 Quá hạn 1 ngày" | High | HD quá hạn |
| LDN_FRII01_TC_061 | M10 | High | Badge SLA "Quá hạn nghiêm trọng" (đen) — quá >3 ngày | HD `deadline = today - 5 ngày`, chưa hoàn thành | Mở SCR-II-01 | Badge `sla-critical` màu đen/đậm, text "⚫ Quá hạn nghiêm trọng" | High | HD quá hạn nặng |
| LDN_FRII01_TC_062 | M10 | Medium | HD `HOAN_THANH/HUY` — không hiển thị badge SLA | HD `trang_thai=HOAN_THANH` | Mở SCR-II-01, quan sát dòng tương ứng | Cột "Thời hạn" hiển thị `—` (không có badge) | Medium | HD đã đóng |

### Phần 6 — M11 + M12 + M13 (File Upload, API Inbound, Audit Log) — TC 063-072

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII01_TC_063 | M11 | High | Upload file PDF hợp lệ 5MB | Drawer Thêm mới mở | 1. Click upload zone, chọn `tai_lieu_5mb.pdf`<br>2. Quan sát<br>3. Lưu | 2. File hiển thị trong upload zone với tên + kích thước. Progress bar 0→100%. Sau upload: badge "Đã quét sạch" (ClamAV pass)<br>3. Lưu thành công, FILE_DINH_KEM record tạo, `path` trỏ vào storage, `virus_scan_status='CLEAN'` | High | `tai_lieu_5mb.pdf` |
| LDN_FRII01_TC_064 | M11 | High | BVA — file 20MB chẵn (boundary max) | Drawer mở | Upload `file_20mb.pdf` (đúng 20.971.520 bytes) | Upload thành công, không cảnh báo | High | File 20MB chẵn |
| LDN_FRII01_TC_065 | M11 | High | BVA — file 20.01MB (vượt max) | Drawer mở | Upload `file_21mb.pdf` (21MB) | Toast lỗi "File vượt quá 20MB. Vui lòng chọn file nhỏ hơn." File không được upload, không xuất hiện trong list | Critical | File 21MB |
| LDN_FRII01_TC_066 | M11 | High | Reject file sai định dạng (`.exe`) | Drawer mở | Upload `malware.exe` | Reject ngay phía client trước upload (kiểm tra MIME + extension). Toast "Định dạng không hỗ trợ. Cho phép: doc, docx, xls, xlsx, pdf" | Critical | `malware.exe` |
| LDN_FRII01_TC_067 | M11 | High | ClamAV phát hiện file chứa EICAR test virus | Drawer mở; ClamAV service running; có file `eicar_test.pdf` (chứa EICAR signature) | 1. Upload `eicar_test.pdf`<br>2. Đợi scan | Sau upload, scan → status `INFECTED`. Toast đỏ "File chứa mã độc, đã bị từ chối". File bị xóa khỏi storage tạm. KHÔNG tạo record FILE_DINH_KEM. Audit log entry "UPLOAD_REJECTED_VIRUS" | Critical | EICAR test file |
| LDN_FRII01_TC_068 | M11 | Medium | Upload nhiều file cùng lúc — đa file | Drawer mở | Upload 3 files: `a.pdf` (1MB), `b.docx` (3MB), `c.xlsx` (5MB) | Cả 3 files xuất hiện trong list, mỗi file có progress bar và status. Sau Lưu: 3 records FILE_DINH_KEM gắn với HOI_DAP | Medium | 3 files |
| LDN_FRII01_TC_069 | M12 | Medium | API inbound từ Cổng PLQG — tạo HD thành công | Endpoint `POST /api/inbound/cong-plqg` mở; payload hợp lệ | Gửi POST với body:<br>`{"noi_dung":"Hỏi từ Cổng PLQG","linh_vuc_id":"<UUID-Thuế>","ten_nguoi_gui":"NVA","email":"a@b.com"}` (kèm header API key hợp lệ) | HTTP 201, body `{"ma_hoi_dap":"HD-20260419-XXX","status":"created"}`. DB: bản ghi mới, `kenh_tiep_nhan='CONG_PLQG'`, `trang_thai='MOI'`, `created_by='SYSTEM_INBOUND'`. AUDIT_LOG entry `CREATE_VIA_API` với metadata source | High | Payload Cổng PLQG |
| LDN_FRII01_TC_070 | M12 | High | API inbound — payload thiếu field bắt buộc → reject + log | Endpoint sẵn sàng | POST với payload thiếu `noi_dung` | HTTP 400, `{"error":"VALIDATION_ERROR","details":["noi_dung is required"]}`. KHÔNG tạo record. Bảng `INTEGRATION_LOG` lưu request lỗi để debug | High | Payload thiếu field |
| LDN_FRII01_TC_071 | M13 | High | Audit log entry CREATE — đầy đủ metadata | Login user HN, tạo HD mới `HD-20260419-006` | Sau khi tạo, query `SELECT * FROM AUDIT_LOG WHERE entity='HOI_DAP' AND entity_id='HD-20260419-006'` | Có 1 record với:<br>- `action='CREATE'`<br>- `actor_id=current_user_id`<br>- `actor_unit='SoTP_HN'`<br>- `timestamp=NOW()`<br>- `payload_new` chứa toàn bộ trường đã insert<br>- `payload_old=NULL`<br>- `ip_address`, `user_agent` ghi nhận | Critical | — |
| LDN_FRII01_TC_072 | M13 | High | Audit log immutable — không thể UPDATE/DELETE | DB có audit entry `LOG_ID=12345` | 1. Thử `UPDATE AUDIT_LOG SET action='HACK' WHERE log_id=12345`<br>2. Thử `DELETE FROM AUDIT_LOG WHERE log_id=12345`<br>3. Thử qua API admin (nếu có endpoint) | 1. DB trigger/permission reject: "AUDIT_LOG is insert-only"<br>2. Tương tự reject<br>3. API trả 403 cho mọi role kể cả QTHT. Bản ghi log vẫn nguyên vẹn | Critical | — |

---

## TỔNG KẾT BỘ TEST CASES

| Module | Số TC | Risk | Critical | High | Medium | Low |
|--------|-------|------|----------|------|--------|-----|
| M01 — Truy cập & Phân quyền | 6 (TC001–006) | High | 4 | 1 | 0 | 0 |
| M02 — Toolbar & Tabs | 6 (TC007–012) | Medium | 0 | 4 | 2 | 0 |
| M03 — Filter & Search | 6 (TC013–018) | Medium | 0 | 4 | 2 | 0 |
| M04 — Table & Pagination | 4 (TC019–022) | Medium | 0 | 1 | 2 | 1 |
| M05 — Thêm mới | 18 (TC023–040) | High | 7 | 6 | 5 | 0 |
| M06 — Chỉnh sửa | 6 (TC041–046) | High | 5 | 1 | 0 | 0 |
| M07 — Xóa mềm | 6 (TC047–052) | High | 3 | 2 | 1 | 0 |
| M08 — Xuất Excel | 3 (TC053–055) | Medium | 1 | 1 | 1 | 0 |
| M09 — Làm mới | 2 (TC056–057) | Low | 0 | 0 | 1 | 1 |
| M10 — SLA Cảnh báo | 5 (TC058–062) | High | 0 | 4 | 1 | 0 |
| M11 — Upload & ClamAV | 6 (TC063–068) | High | 3 | 2 | 1 | 0 |
| M12 — API Inbound | 2 (TC069–070) | Medium | 0 | 2 | 0 | 0 |
| M13 — Audit Log | 2 (TC071–072) | High | 2 | 0 | 0 | 0 |
| **TỔNG** | **72** | — | **25** | **28** | **16** | **2** |

### Coverage Matrix (Requirement → Test Cases)

| REQ / Rule | Test Cases bao phủ |
|-----------|--------------------|
| BR-AUTH-01 (xác thực) | TC006 |
| BR-AUTH-08 (phân quyền dữ liệu theo đơn vị) | TC001, TC002, TC003, TC004, TC005 |
| BR-DATA-01 (soft delete) | TC047, TC049, TC050, TC052 |
| BR-DATA-04 (auto-gen mã `HD-YYYYMMDD-SEQ`) | TC024, TC025 |
| BR-DATA-05 (audit trail) | TC024, TC041, TC047, TC071, TC072 |
| BR-DATA-06 (Excel max 10k) | TC054 |
| BR-FLOW-03 (không sửa/xóa sau duyệt) | TC042, TC043, TC044, TC045, TC049 |
| BR-CALC-03 (deadline ngày làm việc) | TC037, TC038 |
| BR-SLA-02 (4 mức cảnh báo) | TC058, TC059, TC060, TC061 |
| ERR-HD-01 (nội dung trống) | TC026 |
| ERR-HD-02 (nội dung > 5000) | TC029 |
| ERR-HD-03 (lĩnh vực không tồn tại) | TC030 |
| ERR-HD-04 (sửa/xóa sau duyệt) | TC042, TC043, TC044, TC045, TC049 |
| WRN-HD-01 (Excel >10k) | TC054 |
| NFR ClamAV | TC067 |
| NFR Audit immutable | TC072 |

### Ambiguities & Assumptions đã giải quyết (giả định để chạy 6 bước liền mạch)

1. ✅ **Q1 — SLA mặc định:** Giả định 5 ngày làm việc cho HOI_DAP (TC037, TC038 verify)
2. ✅ **Q2 — File limit:** ≤20MB/file, định dạng doc/docx/xls/xlsx/pdf, không giới hạn tổng số (TC063-068)
3. ✅ **Q3 — Confirm dialog xóa:** Modal C12 chuẩn (TC047, TC048)
4. ✅ **Q4 — Trường Sửa được:** Tất cả input ngoại trừ `ma_hoi_dap` (readonly), trạng thái (workflow quản lý) (TC041)
5. ✅ **Q5 — Email/SDT optional:** Đúng nhưng nếu nhập phải đúng format (TC032-036)
6. ✅ **Q6 — `CONG_KHAI` không sửa được:** Đúng (TC044)
7. ✅ **Q7 — Excel cột:** Bao gồm tất cả cột UI + nội dung đầy đủ + Email + SDT + DN (TC053)
8. ✅ **Q8 — Pagination giữ trạng thái Refresh:** Có; nếu trang vượt thì về trang 1 (TC056, TC057)
9. ✅ **Q9 — Badge đỏ tab "Mới" trong 24h:** Đúng (TC009, TC010)
10. ✅ **Q10 — Toast success + reload + highlight:** Áp dụng (TC024)
11. ✅ **Q11 — Xóa hàng loạt chỉ tab Tất cả/Mới/Đang xử lý:** Áp dụng (TC050, TC051)
12. ✅ **Q12 — Concurrent edit:** Optimistic lock theo `updated_at`, HTTP 409 (TC046)

### Lưu ý cần xác nhận lại với PO/BA sau khi test

> Các giả định Q1, Q4, Q7, Q11, Q12 được tự suy luận từ pattern hệ thống — đề nghị PO/BA xác nhận để tránh re-test. Đặc biệt **SLA mặc định (Q1) và quy tắc concurrent edit (Q12)** có thể ảnh hưởng đến kết quả test, cần làm rõ trước khi sign-off chính thức.

---

**Hết bộ test cases FR-II-01 — 72 TCs.** Sẵn sàng copy sang Excel/Jira/TestRail. Format bảng đã chuẩn hóa với 9 cột bắt buộc. Test data cụ thể, không placeholder.
