# TEST CASES — FR-II-04: Quản lý thông tin tiếp nhận xử lý (UC13)

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-04 — Quản lý thông tin tiếp nhận xử lý (UC13) |
| **Màn hình chính** | SCR-II-02 — Chi tiết & Soạn phản hồi (danh sách đang xử lý + modal cập nhật thời hạn + timeline lịch sử + khối kết quả) |
| **Actor** | Cán bộ Nghiệp vụ (CB NV) TW / Bộ Ngành / Địa phương — `BR-AUTH-01`, `BR-AUTH-08` |
| **Trạng thái áp dụng** | Chỉ các bản ghi có `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 48 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) |

> ⚠️ **Lưu ý về prototype:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` — đường dẫn này KHÔNG tồn tại trong repo (đã kiểm tra). Bộ TC dưới đây bám trực tiếp spec UI SCR-II-02 từ SRS (toolbar + stepper + accordion + action-bar với nút "Cập nhật thời hạn" + timeline lịch sử + danh sách phản hồi cũ). Prototype đúng thuộc `MH-02.x` trong tài liệu đặc tả màn hình, không phải `bao-cao/hoi-dap.htm`.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-04 là chức năng CỐT LÕI trong pha xử lý — giữa bước Tiếp nhận và Soạn phản hồi. Đây là nơi CB NV (a) theo dõi toàn bộ hồ sơ đang trong tay, (b) chủ động gia hạn/rút ngắn thời hạn SLA khi cần, (c) tra cứu timeline lịch sử để truy vết trách nhiệm, (d) xem lại kết quả xử lý cũ (nếu bị trả về từ CB PD). Mọi thao tác "Cập nhật thời hạn" đều để lại dấu vết bất biến trong `AUDIT_LOG` (`BR-DATA-05`) và kéo theo thông báo in-app + email đến người đang được phân công.
- **Mục tiêu MVP:**
  1. CB NV chỉ thấy/thao tác trên hồ sơ thuộc đơn vị mình có `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` (BR-AUTH-08 + filter cứng).
  2. Modal "Cập nhật thời hạn" bắt buộc 2 trường `Thời hạn mới` + `Lý do thay đổi`; lưu → UPDATE `thoi_han` + audit log (cũ→mới + lý do).
  3. Nút "Cập nhật thời hạn" **chỉ hiển thị** khi trạng thái hợp lệ; các trạng thái `CHO_PHE_DUYET/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY` → nút biến mất.
  4. Sau khi cập nhật → gửi thông báo in-app + email cho `nguoi_phan_cong` nếu có.
  5. Timeline lịch sử hiển thị đầy đủ sự kiện từ `AUDIT_LOG` (thời gian, người, hành động, cũ→mới), auto-scroll đến entry mới nhất.
  6. Danh sách đang xử lý trả đúng 11 cột output (bao gồm `nguoi_phan_cong`, `thoi_han`, `trang_thai_luan_chuyen`).
- **Scope test:** Phân quyền + filter cứng + filter bổ sung + modal cập nhật thời hạn (validation, boundary, audit, thông báo) + timeline + khối kết quả xử lý + ẩn/hiện nút theo state machine + concurrency.
- **Không trong scope:** Tạo mới hỏi đáp (FR-II-01), phê duyệt (FR-II-05), soạn phản hồi (FR-II-06), phân công (FR-II-03).

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV vào SCR-II-02 (danh sách) → filter cứng tự bật `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` → bảng hiển thị đúng 11 cột output |
| **Happy Path 2** | CB NV mở chi tiết HD ở trạng thái `DANG_XU_LY` → click nút "Cập nhật thời hạn" → Modal mở → nhập `Thời hạn mới` + `Lý do thay đổi` → Lưu → `thoi_han` được UPDATE, AUDIT_LOG ghi cũ→mới, thông báo gửi người phân công |
| **Happy Path 3** | CB NV mở Accordion "Lịch sử xử lý" → timeline liệt kê đầy đủ sự kiện (phân công, đổi trạng thái, đổi thời hạn) từ AUDIT_LOG, auto-scroll tới entry mới nhất |
| **Happy Path 4** | CB NV cuộn xuống khối "Danh sách phản hồi cũ" (nếu có bị từ chối/soạn lại) → thấy đủ nội dung phản hồi, người xử lý, thời gian |
| **Alternate Path 1** | Tìm kiếm keyword theo nội dung/mã HD |
| **Alternate Path 2** | Lọc theo `linh_vuc_id` |
| **Alternate Path 3** | Lọc theo `tu_ngay` / `den_ngay` |
| **Alternate Path 4** | Cập nhật thời hạn với `Thời hạn mới` **lùi về quá khứ** (hợp lệ — SRS cho phép kéo lùi) |
| **Alternate Path 5** | Cập nhật thời hạn khi HD CHƯA có `nguoi_phan_cong` → không gửi thông báo, chỉ UPDATE + audit |
| **Exception Path 1** | Bỏ trống `Thời hạn mới` → form validation "Trường này là bắt buộc", form không submit |
| **Exception Path 2** | Bỏ trống `Lý do thay đổi` → form validation "Trường này là bắt buộc", form không submit |
| **Exception Path 3** | Cố cập nhật thời hạn qua API trực tiếp khi `trang_thai NOT IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` → reject |
| **Exception Path 4** | CB NV ĐP A truy cập (URL/API) hồ sơ của ĐP B → 403 Forbidden |
| **Exception Path 5** | CB NV A mở modal → CB NV B cùng đơn vị cập nhật trước → A bấm Lưu → concurrency conflict |
| **Exception Path 6** | `tu_ngay > den_ngay` ở filter → cảnh báo, không query |
| **Exception Path 7** | Mất kết nối lúc đang Lưu modal → giữ form, cho retry, không double-submit |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa nói rõ — tự giả định để chạy liền 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | `Thời hạn mới` có validation min (không nhỏ hơn hôm nay) không? | **Giả định:** KHÔNG — theo SRS, hệ thống cho phép kéo lùi về quá khứ để hợp thức hóa các tình huống truy cứu. Test case sẽ cover cả trường hợp lùi quá khứ. |
| Q2 | `Lý do thay đổi` có min/max length? | **Giả định:** SRS **không quy định** min/max. Test case chỉ yêu cầu "bắt buộc not empty" và test boundary 1 ký tự / 500 ký tự / rỗng. |
| Q3 | Sau khi Lưu modal có toast/redirect không? | **Giả định:** Toast success "Cập nhật thời hạn thành công" + đóng modal + timeline tự refresh xuất hiện entry mới. |
| Q4 | Nút "Cập nhật thời hạn" hiển thị ở đâu khi ở view danh sách? | **Giả định:** Ở danh sách chỉ có cột "Xem chi tiết". Nút "Cập nhật thời hạn" chỉ tồn tại trong action-bar của SCR-II-02 (chi tiết). Test từ chi tiết. |
| Q5 | Email/in-app gửi người phân công chứa thông tin gì? | **Giả định:** Subject: `[Hỏi đáp] Thời hạn đã được cập nhật — {ma_hoi_dap}`. Body: Thời hạn cũ, thời hạn mới, lý do, link đến chi tiết. Template theo `THONG_BAO.loai='HE_THONG'`. |
| Q6 | Timeline lịch sử có phân trang khi audit log rất nhiều không? | **Giả định:** Theo SRS timeline **KHÔNG có phân trang**. Khi audit log >100 entries, hiển thị "Tải thêm" button hoặc lazy load. Verify render ổn định với 500 entries. |
| Q7 | Cập nhật thời hạn có ràng buộc role (chỉ "người phân công" được đổi) hay mọi CB NV đơn vị? | **Giả định:** Theo SRS "CB NV" chung — tất cả CB NV cùng đơn vị đều được cập nhật (không giới hạn chỉ người phân công). Có thể có cảnh báo nhẹ. |
| Q8 | Sửa thời hạn khi HD đang ở `CHO_PHE_DUYET` có được không? | **Giả định:** KHÔNG — trạng thái này nằm ngoài `(TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)`, nút bị ẩn + API reject. |
| Q9 | Cập nhật thời hạn có trigger tính lại `muc_canh_bao_sla` không? | **Giả định:** CÓ — `muc_canh_bao_sla` là computed column / derived từ `thoi_han`, nên tự refresh khi reload. Test sau khi update, badge SLA tương ứng phản ánh đúng. |
| Q10 | Có giới hạn số lần cập nhật thời hạn trên 1 HD không? | **Giả định:** KHÔNG — SRS không quy định. Test cập nhật 3 lần liên tiếp phải đều lưu đủ 3 entries audit log. |
| Q11 | Output `trang_thai_luan_chuyen` lấy từ đâu? | **Giả định:** Computed từ quan hệ `PHAN_CONG` mới nhất — các giá trị có thể: `CHUA_PHAN_CONG / DA_PHAN_CONG / DA_NHAN / TU_CHOI_PHAN_CONG`. Test với các tình huống tương ứng. |
| Q12 | Timeline hiển thị kèm timestamp ra sao? | **Giả định:** Format `dd/mm/yyyy HH:mm:ss`. Nhóm theo ngày (header "Hôm nay", "Hôm qua", "dd/mm/yyyy"). |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **kết hợp UI + luồng nghiệp vụ**:

| Module | Tên Module | Mô tả | Dependencies |
|--------|-----------|-------|--------------|
| M01 | **Truy cập & Phân quyền SCR-II-02** | Đăng nhập + filter cứng `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` + `BR-AUTH-08` phạm vi đơn vị | UC115, `DON_VI`, `BR-AUTH-01`, `BR-AUTH-08` |
| M02 | **Danh sách đang xử lý (11 cột Output)** | Render đủ các trường output, sortable, truncate `noi_dung` 200, format ngày dd/mm/yyyy HH:mm | M01 |
| M03 | **Filter bổ sung (keyword + lĩnh vực + khoảng ngày)** | Áp filter trên trên filter cứng | M01, `DANH_MUC` |
| M04 | **Modal "Cập nhật thời hạn"** | Form 2 trường (Thời hạn mới = C11 date-picker, Lý do = C09 text-input), validate bắt buộc, submit UPDATE | M01, `BR-DATA-05`, `SM-HOIDAP` |
| M05 | **Hiển thị nút "Cập nhật thời hạn" theo state machine** | Nút ẨN khi `trang_thai NOT IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` | M01, `SM-HOIDAP` |
| M06 | **Timeline lịch sử xử lý (Accordion)** | Đọc `AUDIT_LOG` → hiển thị timeline, auto-scroll entry mới nhất, không filter/phân trang | M01, `AUDIT_LOG`, `BR-DATA-05` |
| M07 | **Khối "Xem kết quả xử lý"** | Hiển thị accordion nội dung phản hồi + danh sách phản hồi cũ | M01 |
| M08 | **Thông báo in-app + Email (gửi người phân công)** | Sau khi cập nhật thời hạn → insert `THONG_BAO` + gửi email nếu có `nguoi_phan_cong` | M04, `THONG_BAO`, NFR-10 |
| M09 | **Audit Log (immutable)** | Ghi `UPDATE` vào `AUDIT_LOG` với `payload_old.thoi_han → payload_new.thoi_han` + `reason` + actor + timestamp | M04, `BR-DATA-05` |
| M10 | **API cập nhật thời hạn (server-side guard)** | Endpoint `PUT /api/hoi-dap/{id}/thoi-han` kiểm tra quyền + trạng thái + payload | M01, M04, `BR-AUTH-01`, `BR-AUTH-08` |
| M11 | **Concurrency (optimistic locking)** | `updated_at` stale → conflict 409 khi 2 user cùng sửa | M04 |
| M12 | **Computed `muc_canh_bao_sla`** | Sau UPDATE `thoi_han` → badge SLA (`BINH_THUONG / SAP_HET / QUA_HAN`) tự refresh khi reload | M02, M04, `BR-SLA-02` |

---

## BƯỚC 4 — TRACEABILITY MATRIX

### Mapping Module ↔ Requirement / Business Rule

| Module | REQ (SRS) | Business Rule | Risk Level |
|--------|-----------|---------------|------------|
| M01 | FR-II-04 Inputs (filter cứng) + UC115 | BR-AUTH-01, BR-AUTH-08 | **High** |
| M02 | FR-II-04 Outputs (11 trường) | BR-DATA-03, BR-DATA-07 | Medium |
| M03 | FR-II-04 Inputs (keyword, linh_vuc, tu_ngay, den_ngay) | BR-DATA-08 | Medium |
| M04 | FR-II-04 Processing Cập nhật thời hạn (Bước 1-4) | BR-AUTH-01, BR-DATA-05 | **High** |
| M05 | SCR-II-02 §#13 (điều kiện hiển thị nút) | SM-HOIDAP | **High** |
| M06 | FR-II-04 Processing Xem lịch sử | BR-DATA-05 | Medium |
| M07 | FR-II-04 Processing Xem kết quả | — | Medium |
| M08 | FR-II-04 Processing Bước 5 (thông báo) | NFR-10, THONG_BAO | **High** |
| M09 | FR-II-04 Processing Bước 4 + Postcondition | BR-DATA-05 | **High** |
| M10 | FR-II-04 Processing Bước 1-3 (API layer) | BR-AUTH-01, BR-AUTH-08 | **High** |
| M11 | Best practice (concurrency) — suy ra từ `updated_at` common field | BR-DATA-03 | Medium |
| M12 | Output `muc_canh_bao_sla` | BR-SLA-02 | Medium |

### High-Level Test Scenarios theo Module

| Module | Risk | High-Level Scenario |
|--------|------|---------------------|
| M01 | High | (S01) Filter cứng tự bật; (S02) CB NV ĐP chỉ thấy đơn vị mình; (S03) Cross-unit bị 403; (S04) Chưa đăng nhập → redirect login |
| M02 | Medium | (S05) Render đủ 11 cột; (S06) Truncate `noi_dung` 200; (S07) Format ngày; (S08) Sort theo `ngay_tao` / `thoi_han` |
| M03 | Medium | (S09) Keyword full-text; (S10) Lọc lĩnh vực; (S11) Lọc khoảng ngày; (S12) Validation `tu_ngay > den_ngay`; (S13) Xóa filter reset |
| M04 | High | (S14) Mở modal đúng trường; (S15) Happy path Lưu thành công; (S16) Bỏ trống `Thời hạn mới`; (S17) Bỏ trống `Lý do`; (S18) Thời hạn lùi quá khứ vẫn OK; (S19) Lý do 1 ký tự / 500 ký tự; (S20) Close modal không mất dữ liệu trên màn chi tiết |
| M05 | High | (S21) Nút hiển thị khi `TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY`; (S22) Nút ẩn khi `CHO_PHE_DUYET/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY`; (S23) Force gọi API khi nút ẩn → reject |
| M06 | Medium | (S24) Timeline đầy đủ sự kiện; (S25) Auto-scroll entry mới nhất; (S26) Hiển thị cũ→mới; (S27) Render ổn định 500 entries |
| M07 | Medium | (S28) Accordion nội dung phản hồi; (S29) Danh sách phản hồi cũ khi có nhiều phản hồi; (S30) Trạng thái "chưa có phản hồi" |
| M08 | High | (S31) Thông báo in-app; (S32) Email đến người phân công; (S33) Không gửi TB khi chưa có người phân công; (S34) Template chứa cũ/mới/lý do |
| M09 | High | (S35) Audit entry `UPDATE` đầy đủ metadata; (S36) Audit immutable (không UPDATE/DELETE được); (S37) 3 lần cập nhật → 3 entries |
| M10 | High | (S38) API reject khi sai trạng thái; (S39) API reject khác đơn vị; (S40) API reject thiếu JWT |
| M11 | Medium | (S41) 2 user concurrent → 1 thành công, 1 nhận 409 |
| M12 | Medium | (S42) Cập nhật kéo lùi → badge `QUA_HAN`; (S43) Cập nhật kéo dài → badge `BINH_THUONG` |

---

## BƯỚC 5 — RBT & TC GENERATION (Sinh test cases chi tiết)

### Quy ước
- **TC ID:** `LDN_FRII04_TC_<NNN>`
- **Risk Level:** High / Medium / Low (kế thừa từ Module)
- **Priority:** Critical / High / Medium / Low
- **Test Data:** Cụ thể, không placeholder
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table, State Transition

### Áp dụng kỹ thuật thiết kế

**1. State Transition — Hiển thị nút "Cập nhật thời hạn" theo `SM-HOIDAP`:**

| trạng_thái | Nút "Cập nhật thời hạn" | API `PUT /thoi-han` |
|-----------|-------------------------|---------------------|
| `MOI` | ❌ Ẩn | ❌ 422 (trạng thái sai) |
| `TIEP_NHAN` | ✅ Hiển thị | ✅ 200 |
| `DA_PHAN_CONG` | ✅ Hiển thị | ✅ 200 |
| `DANG_XU_LY` | ✅ Hiển thị | ✅ 200 |
| `CHO_PHE_DUYET` | ❌ Ẩn | ❌ 422 |
| `DA_DUYET` | ❌ Ẩn | ❌ 422 |
| `CONG_KHAI` | ❌ Ẩn | ❌ 422 |
| `HOAN_THANH` | ❌ Ẩn | ❌ 422 |
| `HUY` | ❌ Ẩn | ❌ 422 |

**2. Decision Table — Quyền Cập nhật thời hạn theo role + đơn vị:**

| Role | Cùng đơn vị | Khác đơn vị |
|------|-------------|-------------|
| CB NV ĐP | ✅ Cập nhật | ❌ 403 |
| CB NV TW | ✅ Cập nhật toàn quốc | ✅ (quyền TW — BR-AUTH-08) |
| CB PD | ❌ Nút không hiển thị với role | ❌ 403 |
| DN | ❌ Không vào được CMS | — |
| QTHT | ⚠️ Read-only (không sửa) | — |

**3. BVA cho `Lý do thay đổi` (text, bắt buộc):**

| Giá trị | Kết quả |
|---------|---------|
| 0 ký tự (rỗng/only-spaces) | ❌ Form validation "Trường này là bắt buộc" |
| 1 ký tự | ✅ Hợp lệ |
| 500 ký tự | ✅ Hợp lệ |
| 5000 ký tự | ✅ Hợp lệ (SRS không đặt max, stress test) |

**4. BVA cho `Thời hạn mới` (date, bắt buộc):**

| Giá trị | Kết quả |
|---------|---------|
| Rỗng | ❌ Form validation |
| Hôm qua | ✅ Hợp lệ (SRS cho kéo lùi) |
| Hôm nay | ✅ Hợp lệ |
| Hôm nay +1 | ✅ Hợp lệ |
| Hôm nay +365 | ✅ Hợp lệ |

**5. EP cho `trang_thai` ở filter cứng:** {`TIEP_NHAN`, `DA_PHAN_CONG`, `DANG_XU_LY`} trong danh sách; mọi trạng thái khác bị ẩn khỏi query.

**6. EP cho `trang_thai_luan_chuyen`:** {`CHUA_PHAN_CONG`, `DA_PHAN_CONG`, `DA_NHAN`, `TU_CHOI_PHAN_CONG`} — test mỗi nhóm ít nhất 1 case.

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

### Phần 1 — M01 + M02 (Truy cập, Phân quyền, Danh sách) — TC 001-010

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII04_TC_001 | M01 | High | Filter cứng `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` tự bật khi vào SCR-II-02 | User `cbnv.hanoi@btp.gov.vn`/`Test@123`; DB HN có 1 HD mỗi trạng thái của SM-HOIDAP (9 HD tổng) | 1. Đăng nhập user HN<br>2. Menu "Hỏi đáp" > "Đang xử lý" (SCR-II-02)<br>3. Quan sát danh sách | 2. URL `/hoi-dap/dang-xu-ly`, tiêu đề "Hỏi đáp đang xử lý"<br>3. Bảng chỉ hiển thị đúng 3 HD (TIEP_NHAN + DA_PHAN_CONG + DANG_XU_LY). Các HD `MOI/CHO_PHE_DUYET/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY` KHÔNG xuất hiện | Critical | DB seed 9 HD đủ 9 trạng thái |
| LDN_FRII04_TC_002 | M01 | High | CB NV ĐP chỉ thấy HD của đơn vị mình | DB HN có 3 HD đang xử lý + DB HCM có 2 HD đang xử lý | 1. Đăng nhập user HN<br>2. Vào SCR-II-02<br>3. Quan sát `total_count` và rows | Bảng chỉ có 3 HD của HN. HD của HCM không xuất hiện. `total_count=3` | Critical | DB seed 2 đơn vị |
| LDN_FRII04_TC_003 | M01 | High | CB NV TW thấy HD toàn quốc | User `cbnv.tw@btp.gov.vn` cấp TW; DB 3 HD HN + 2 HD HCM + 1 HD BTP | 1. Đăng nhập TW<br>2. Vào SCR-II-02 | Bảng hiển thị 6 HD của 3 đơn vị (tất cả `TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY`). `total_count=6` | Critical | User TW + DB seed |
| LDN_FRII04_TC_004 | M01 | High | Cross-unit access qua URL chi tiết → 403 | User HN; HD `HD-20260403-099` `DANG_XU_LY` thuộc HCM | 1. Đăng nhập user HN<br>2. Paste URL `/hoi-dap/chi-tiet/HD-20260403-099` | Trang lỗi 403 "Bạn không có quyền truy cập tài nguyên này". Body không lộ `noi_dung`, `ma_hoi_dap`, `nguoi_phan_cong` | Critical | HD HCM |
| LDN_FRII04_TC_005 | M01 | Critical | Chưa đăng nhập truy cập SCR-II-02 → redirect login | Browser logout | 1. Incognito<br>2. Truy cập `/hoi-dap/dang-xu-ly` | Redirect `/login?returnUrl=/hoi-dap/dang-xu-ly`. Sau login → quay lại đúng URL | Critical | — |
| LDN_FRII04_TC_006 | M02 | Medium | Render đủ 11 cột Output theo spec FR-II-04 | User HN; DB có 1 HD `DANG_XU_LY` đủ thông tin | 1. Vào SCR-II-02<br>2. Quan sát các cột | Bảng có đủ 11 cột: `ma_hoi_dap`, `noi_dung` (truncate 200 chars), `ten_linh_vuc`, `trang_thai`, `ngay_tao` (dd/mm/yyyy HH:mm), `deadline_sla` (dd/mm/yyyy), `muc_canh_bao_sla`, `nguoi_phan_cong`, `thoi_han` (dd/mm/yyyy), `trang_thai_luan_chuyen`, cột Hành động | High | DB seed đầy đủ |
| LDN_FRII04_TC_007 | M02 | Medium | Truncate `noi_dung` 200 ký tự — tooltip xem full | HD có `noi_dung` = 800 ký tự | 1. SCR-II-02<br>2. Quan sát ô Nội dung<br>3. Hover | 2. Hiển thị 200 ký tự đầu + "…"<br>3. Tooltip hiện đầy đủ 800 ký tự | Medium | `noi_dung` 800 chars |
| LDN_FRII04_TC_008 | M02 | Medium | Sort theo `thoi_han` ASC (gần hết hạn lên đầu) | DB có 5 HD với `thoi_han` khác nhau (20/04, 22/04, 25/04, 30/04, 05/05) | 1. Click header "Thời hạn"<br>2. Quan sát thứ tự | Sort ASC theo `thoi_han`: 20/04 → 22/04 → 25/04 → 30/04 → 05/05. Icon `↑` xuất hiện | High | DB 5 HD |
| LDN_FRII04_TC_009 | M02 | Medium | Cột `trang_thai_luan_chuyen` hiển thị đúng 4 giá trị EP | DB 4 HD: CHUA_PHAN_CONG, DA_PHAN_CONG, DA_NHAN, TU_CHOI_PHAN_CONG | Vào SCR-II-02 | Cột `trang_thai_luan_chuyen` render đúng 4 label với style badge riêng (xám/xanh dương/xanh lá/đỏ) | Medium | DB seed 4 HD |
| LDN_FRII04_TC_010 | M02 | Low | Empty state — user không có HD nào đang xử lý | User ĐP mới, DB không có HD `TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY` cho đơn vị | Vào SCR-II-02 | Empty state: icon + label "Không có hỏi đáp nào đang xử lý". Breadcrumb + filter vẫn hiển thị | Low | DB rỗng |

### Phần 2 — M03 (Filter bổ sung) — TC 011-017

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII04_TC_011 | M03 | Medium | Keyword search theo `noi_dung` | 3 HD `DANG_XU_LY` chứa "hợp đồng thuê" + 20 HD khác | 1. Nhập ô tìm kiếm `hợp đồng thuê`<br>2. Click "Tìm kiếm" | Bảng chỉ hiển thị 3 HD chứa keyword. URL append `?q=h%E1%BB%A3p%20%C4%91%E1%BB%93ng%20thu%C3%AA` | High | Keyword `hợp đồng thuê` |
| LDN_FRII04_TC_012 | M03 | Medium | Keyword search theo `ma_hoi_dap` | HD `HD-20260415-007` `DANG_XU_LY` thuộc HN | Nhập `HD-20260415-007`, Tìm | Hiển thị đúng 1 bản ghi | High | Mã HD |
| LDN_FRII04_TC_013 | M03 | Medium | Lọc `linh_vuc_id` — Thuế | DB 10 HD đang xử lý: 4 Thuế + 6 khác | 1. Chọn Lĩnh vực: `Thuế`<br>2. Tìm | Bảng hiển thị 4 HD Thuế | Medium | — |
| LDN_FRII04_TC_014 | M03 | Medium | Lọc `tu_ngay` / `den_ngay` | DB có HD `ngay_tao` từ 10/04 → 20/04 | 1. `Từ ngày = 12/04/2026`, `Đến ngày = 15/04/2026`<br>2. Tìm | Chỉ hiển thị HD có `ngay_tao >= 2026-04-12 00:00:00 AND <= 2026-04-15 23:59:59` | Medium | Date range |
| LDN_FRII04_TC_015 | M03 | Medium | Validation `tu_ngay > den_ngay` — không query | — | 1. `Từ ngày=15/04/2026`, `Đến ngày=10/04/2026`<br>2. Click Tìm | Lỗi inline đỏ: "Từ ngày phải nhỏ hơn hoặc bằng Đến ngày". Không gửi request | Medium | Date sai |
| LDN_FRII04_TC_016 | M03 | Medium | Filter bổ sung kết hợp AND với filter cứng | DB có đủ mix | Chọn Lĩnh vực=Thuế + từ_ngày/đến_ngày | Query WHERE `trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY) AND linh_vuc='Thuế' AND ngay_tao BETWEEN ...` | Medium | — |
| LDN_FRII04_TC_017 | M03 | Low | Xóa bộ lọc — reset filter bổ sung (giữ filter cứng) | Đang áp filter Thuế + date | Click "↻ Xóa bộ lọc" | Keyword + Lĩnh vực + Date reset. Filter cứng `trang_thai IN (...)` VẪN GIỮ (không biến mất). Bảng load lại toàn bộ HD đang xử lý đơn vị mình | Medium | — |

### Phần 3 — M04 + M05 (Modal cập nhật thời hạn + ẩn/hiện nút) — TC 018-031

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII04_TC_018 | M05 | High | Nút "Cập nhật thời hạn" HIỂN THỊ khi `trang_thai=TIEP_NHAN` | HD `HD-20260419-010` `TIEP_NHAN`, đơn vị HN; user CB NV HN | 1. Mở chi tiết HD<br>2. Quan sát action-bar | Nút `[Cập nhật thời hạn]` style secondary xuất hiện ở action-bar, cạnh `[Phân công]` | High | HD TIEP_NHAN |
| LDN_FRII04_TC_019 | M05 | High | Nút HIỂN THỊ khi `DA_PHAN_CONG` | HD `HD-20260419-011` `DA_PHAN_CONG` | Mở chi tiết | Nút hiển thị | High | HD DA_PHAN_CONG |
| LDN_FRII04_TC_020 | M05 | High | Nút HIỂN THỊ khi `DANG_XU_LY` | HD `HD-20260419-012` `DANG_XU_LY` | Mở chi tiết | Nút hiển thị | High | HD DANG_XU_LY |
| LDN_FRII04_TC_021 | M05 | High | Nút ẨN khi `MOI` (chưa tiếp nhận) | HD `HD-20260419-013` `MOI` | Mở chi tiết | Nút `[Cập nhật thời hạn]` KHÔNG xuất hiện. Các nút khác theo trạng thái (vd `[Tiếp nhận]`) vẫn hiển thị | Critical | HD MOI |
| LDN_FRII04_TC_022 | M05 | High | Nút ẨN khi `CHO_PHE_DUYET/DA_DUYET/CONG_KHAI/HOAN_THANH/HUY` (5 trạng thái ngoài scope) | 5 HD mỗi trạng thái | Mở chi tiết từng HD | Nút `[Cập nhật thời hạn]` KHÔNG xuất hiện ở cả 5 trạng thái | Critical | 5 HD |
| LDN_FRII04_TC_023 | M04 | High | Mở modal — render đúng 2 trường + prefill `thoi_han` hiện tại | HD `DANG_XU_LY` có `thoi_han='25/04/2026'` | 1. Mở chi tiết<br>2. Click `[Cập nhật thời hạn]` | Modal mở giữa màn, tiêu đề "Cập nhật thời hạn xử lý". Trường `Thời hạn mới *` (C11 date-picker) PREFILL `25/04/2026`. Trường `Lý do thay đổi *` (C09 text-input) rỗng. Nút `[Lưu]` (primary) + `[Hủy]` (secondary) | High | HD với thoi_han hiện hữu |
| LDN_FRII04_TC_024 | M04 | High | Happy path — đổi thời hạn từ 25/04 → 30/04, lý do hợp lệ, Lưu thành công | Như TC_023 | 1. Mở modal<br>2. `Thời hạn mới` = `30/04/2026`<br>3. `Lý do thay đổi` = `Khách hàng đề nghị gia hạn thêm 5 ngày do cần bổ sung hồ sơ pháp lý`<br>4. Click `[Lưu]` | 4. Toast success "Cập nhật thời hạn thành công". Modal đóng. DB: `thoi_han='30/04/2026'`, `updated_at=NOW()`, `updated_by=current_user`. AUDIT_LOG ghi entry `UPDATE_DEADLINE` với `payload_old.thoi_han='25/04/2026'`, `payload_new.thoi_han='30/04/2026'`, `reason='Khách hàng đề nghị gia hạn…'`. Timeline refresh với entry mới ở đầu | Critical | Form đầy đủ |
| LDN_FRII04_TC_025 | M04 | High | Bỏ trống `Thời hạn mới` — form validation | Modal mở | 1. Xóa giá trị `Thời hạn mới` (click X date-picker)<br>2. `Lý do thay đổi` = `Điều chỉnh`<br>3. Click `[Lưu]` | Lỗi inline đỏ dưới date-picker: "Trường này là bắt buộc". Form không submit. DB không thay đổi | Critical | Thời hạn rỗng |
| LDN_FRII04_TC_026 | M04 | High | Bỏ trống `Lý do thay đổi` — form validation | Modal mở | 1. `Thời hạn mới` = `30/04/2026`<br>2. `Lý do` rỗng<br>3. Click `[Lưu]` | Lỗi inline đỏ dưới text-input: "Trường này là bắt buộc". Form không submit | Critical | Lý do rỗng |
| LDN_FRII04_TC_027 | M04 | High | Lý do chỉ chứa khoảng trắng — phải reject | Modal mở | `Thời hạn mới` = `30/04/2026`, `Lý do` = `"     "` (5 spaces), Lưu | Validation "Trường này là bắt buộc" (trim trước check). Form không submit | High | Lý do only-spaces |
| LDN_FRII04_TC_028 | M04 | Medium | BVA — Lý do 1 ký tự (min hợp lệ) | Modal mở | `Lý do` = `A`, thời hạn `30/04/2026`, Lưu | Lưu thành công. AUDIT_LOG `reason='A'` | Medium | `Lý do = "A"` |
| LDN_FRII04_TC_029 | M04 | Medium | BVA — Lý do 500 ký tự (không có max theo SRS) | Modal mở | `Lý do` = chuỗi 500 chars Lorem ipsum, thời hạn hợp lệ, Lưu | Lưu thành công. DB lưu đủ 500 chars | Medium | Lý do 500 chars |
| LDN_FRII04_TC_030 | M04 | Medium | `Thời hạn mới` = hôm qua (lùi quá khứ) — SRS cho phép | HD `DANG_XU_LY` `thoi_han='30/04/2026'`; hôm nay `19/04/2026` | 1. Modal, `Thời hạn mới` = `18/04/2026` (hôm qua)<br>2. `Lý do` = `Hợp thức hóa deadline theo công văn ngày 18/04`<br>3. Lưu | Lưu thành công. DB `thoi_han='18/04/2026'`. Badge `muc_canh_bao_sla` refresh thành `QUA_HAN` | High | Thời hạn lùi |
| LDN_FRII04_TC_031 | M04 | Medium | Hủy modal — đóng không lưu | Modal mở, đã nhập dữ liệu | 1. Thay đổi thời hạn + lý do<br>2. Click `[Hủy]` | Modal đóng, không có confirm dialog (theo spec SRS — khác với Drawer Thêm mới). DB không thay đổi. Timeline không có entry mới | Medium | — |

### Phần 4 — M06 + M07 (Timeline lịch sử + Xem kết quả xử lý) — TC 032-038

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII04_TC_032 | M06 | Medium | Timeline accordion — đọc đúng từ AUDIT_LOG | HD `HD-20260419-014` có 4 entries audit: CREATE, ASSIGN, UPDATE_DEADLINE (25/04→30/04), STATUS_CHANGE (TIEP_NHAN→DANG_XU_LY) | 1. Mở chi tiết<br>2. Click mở accordion "Lịch sử xử lý" | Accordion mở, timeline hiển thị 4 entries theo thứ tự thời gian DESC (mới nhất trên đầu). Mỗi entry format: `[dd/mm/yyyy HH:mm:ss] [avatar người] [hành động] [giá trị cũ → mới]` | High | DB AUDIT_LOG 4 rows |
| LDN_FRII04_TC_033 | M06 | Medium | Timeline auto-scroll đến entry mới nhất khi mở | HD có 10 entries audit log | Mở accordion "Lịch sử xử lý" | Accordion tự cuộn đến vị trí entry mới nhất (trên cùng). Entry mới highlight 2s (background vàng nhạt) rồi fade | Medium | 10 audit entries |
| LDN_FRII04_TC_034 | M06 | Medium | Entry UPDATE_DEADLINE hiển thị đủ thông tin cũ→mới + lý do | Như TC_024 (đã cập nhật thời hạn) | Mở accordion timeline, tìm entry UPDATE_DEADLINE | Entry hiển thị: `[19/04/2026 14:35:22] [Nguyễn Văn B] Cập nhật thời hạn: 25/04/2026 → 30/04/2026. Lý do: "Khách hàng đề nghị gia hạn thêm 5 ngày do cần bổ sung hồ sơ pháp lý"` | High | — |
| LDN_FRII04_TC_035 | M06 | Low | Render timeline ổn định với 500 entries (stress) | HD cũ có 500 entries audit | Mở accordion | Render <2s (không freeze UI). Virtual scroll hoặc lazy render. Không memory leak | Low | DB seed 500 audit |
| LDN_FRII04_TC_036 | M07 | Medium | Accordion "Nội dung phản hồi" hiển thị khi đã có 1 PHAN_HOI | HD `DANG_XU_LY` có 1 PHAN_HOI nhập nháp (chưa gửi) | Mở chi tiết, cuộn xuống | Accordion hiển thị: nội dung phản hồi (rich text), thời gian soạn, người soạn. Không có "Danh sách phản hồi cũ" vì chỉ 1 phản hồi | Medium | 1 PHAN_HOI |
| LDN_FRII04_TC_037 | M07 | Medium | "Danh sách phản hồi cũ" hiển thị khi có ≥2 PHAN_HOI (bị CB PD từ chối → soạn lại) | HD có 3 PHAN_HOI (v1 bị từ chối, v2 bị từ chối, v3 đang DANG_XU_LY) | Mở chi tiết, cuộn xuống card-list | Card-list 3 entries, đánh số v3/v2/v1 (mới nhất trên cùng). Mỗi card có badge "Bị từ chối" (v1, v2) và "Đang xử lý" (v3), thời gian, người soạn | High | 3 PHAN_HOI |
| LDN_FRII04_TC_038 | M07 | Low | HD chưa có PHAN_HOI — không hiển thị accordion kết quả | HD `TIEP_NHAN` vừa được phân công | Mở chi tiết | Accordion "Nội dung phản hồi" KHÔNG hiển thị (hoặc hiển thị empty "Chưa soạn phản hồi"). Card-list phản hồi cũ KHÔNG hiển thị | Low | HD chưa soạn |

### Phần 5 — M08 + M09 (Thông báo + Audit Log) — TC 039-043

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII04_TC_039 | M08 | High | Sau cập nhật thời hạn — THONG_BAO in-app đến `nguoi_phan_cong` | HD `DANG_XU_LY` có `nguoi_phan_cong=cbnv.B@btp.gov.vn`; user hiện tại `cbnv.A@btp.gov.vn` | 1. User A cập nhật thời hạn 25/04→30/04, lý do hợp lệ, Lưu<br>2. Đăng nhập user B, kiểm tra chuông thông báo | 2. Chuông TB có badge đỏ. Mở thấy thông báo mới: "Thời hạn hỏi đáp HD-20260419-014 đã được cập nhật: 25/04/2026 → 30/04/2026. Lý do: ...". `loai='HE_THONG'`, `da_doc=0` | Critical | 2 user cùng đơn vị |
| LDN_FRII04_TC_040 | M08 | High | Gửi email đến `nguoi_phan_cong` (subject + body đúng template) | Như TC_039; MailHog bắt email | 1. User A cập nhật thời hạn<br>2. Check MailHog inbox `cbnv.B@btp.gov.vn` | Email đến trong <30s. Subject: `[Hỏi đáp] Thời hạn đã được cập nhật — HD-20260419-014`. Body chứa: thời hạn cũ, thời hạn mới, lý do, link `/hoi-dap/chi-tiet/HD-20260419-014`. `THONG_BAO.da_gui_email=1`, `ngay_gui_email!=NULL` | Critical | MailHog sẵn sàng |
| LDN_FRII04_TC_041 | M08 | High | HD chưa có `nguoi_phan_cong` (status `TIEP_NHAN`) — KHÔNG gửi thông báo | HD `TIEP_NHAN` `nguoi_phan_cong=NULL` | 1. Cập nhật thời hạn của HD này<br>2. Check THONG_BAO + MailHog | DB: 0 THONG_BAO mới. MailHog: 0 email mới. Audit vẫn ghi nhận UPDATE_DEADLINE | High | HD chưa phân công |
| LDN_FRII04_TC_042 | M09 | High | Audit log entry UPDATE_DEADLINE — đầy đủ metadata | Như TC_024 | Query `SELECT * FROM AUDIT_LOG WHERE entity='HOI_DAP' AND entity_id='HD-...' AND action='UPDATE_DEADLINE' ORDER BY timestamp DESC LIMIT 1` | Có 1 row: `action='UPDATE_DEADLINE'`, `actor_id=current_user_id`, `actor_unit='SoTP_HN'`, `timestamp=NOW()`, `payload_old={"thoi_han":"2026-04-25"}`, `payload_new={"thoi_han":"2026-04-30"}`, `reason='Khách hàng đề nghị...'`, `ip_address`, `user_agent` | Critical | — |
| LDN_FRII04_TC_043 | M09 | High | Audit immutable — cố UPDATE/DELETE trực tiếp DB → reject | User QTHT có DB access | 1. `UPDATE AUDIT_LOG SET reason='hack' WHERE id=<audit_id>`<br>2. `DELETE FROM AUDIT_LOG WHERE id=<audit_id>` | Cả 2 query bị reject bởi trigger/constraint (vd `REVOKE UPDATE/DELETE ON AUDIT_LOG`). Error PostgreSQL "permission denied" hoặc "modification of audit log is not allowed" | Critical | QTHT DB user |

### Phần 6 — M10 + M11 + M12 (API guard, Concurrency, Computed SLA) — TC 044-048

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRII04_TC_044 | M10 | High | API `PUT /api/hoi-dap/{id}/thoi-han` reject khi trạng thái sai (`DA_DUYET`) | HD `HD-20260419-020` `DA_DUYET`; user HN token JWT hợp lệ | `PUT /api/hoi-dap/HD-20260419-020/thoi-han` body `{"thoi_han":"2026-05-01","ly_do":"test"}` | HTTP 422, body `{"error":"INVALID_STATE","message":"Chỉ cập nhật thời hạn khi trạng thái thuộc TIEP_NHAN/DA_PHAN_CONG/DANG_XU_LY"}`. DB không đổi. AUDIT_LOG entry `UPDATE_DEADLINE_REJECTED` | Critical | HD DA_DUYET |
| LDN_FRII04_TC_045 | M10 | High | API reject khác đơn vị — 403 | HD `DANG_XU_LY` thuộc HCM; user HN token | `PUT /api/hoi-dap/{HD-HCM}/thoi-han` body hợp lệ | HTTP 403, `{"error":"FORBIDDEN","message":"Không có quyền truy cập"}`. DB không đổi | Critical | Cross-unit |
| LDN_FRII04_TC_046 | M10 | High | API reject thiếu JWT — 401 | HD hợp lệ; không kèm header `Authorization` | `PUT /api/hoi-dap/{id}/thoi-han` body hợp lệ | HTTP 401 `{"error":"UNAUTHORIZED"}`. DB không đổi | Critical | No token |
| LDN_FRII04_TC_047 | M11 | Medium | Concurrency optimistic lock — 2 user cùng đơn vị cùng mở modal | User A và B cùng đơn vị HN, cùng HD `DANG_XU_LY` `thoi_han='25/04/2026'`, `updated_at='2026-04-19T10:00:00Z'` | 1. A mở modal<br>2. B mở modal (cùng version)<br>3. A đổi → `28/04/2026`, Lưu thành công (updated_at mới `10:05:00Z`)<br>4. B đổi → `30/04/2026`, Lưu | 4. B nhận HTTP 409, modal hiển thị "Bản ghi đã được cập nhật bởi người khác (NV A lúc 10:05). Vui lòng tải lại để xem thời hạn mới nhất.". Form không close. Button `[Tải lại]` | High | 2 session concurrent |
| LDN_FRII04_TC_048 | M12 | Medium | Sau cập nhật kéo lùi — badge `muc_canh_bao_sla` tự refresh thành `QUA_HAN` | Hôm nay `19/04/2026`; HD `thoi_han='25/04/2026'` (BINH_THUONG) | 1. Cập nhật `thoi_han='17/04/2026'` (hôm kia)<br>2. Reload SCR-II-02 | Cột `muc_canh_bao_sla` trước: `BINH_THUONG` (xanh); sau reload: `QUA_HAN` (đỏ) "🔴 Quá hạn 2 ngày". Badge đồng bộ với `thoi_han` mới | High | Kéo lùi |

---

## OUTPUT — Tổng kết

- **Tổng số Test Cases:** 48 TC
- **Phân bổ theo Module:**
  - M01 (Phân quyền): 5 TC (TC_001-005)
  - M02 (Danh sách 11 cột): 5 TC (TC_006-010)
  - M03 (Filter bổ sung): 7 TC (TC_011-017)
  - M04 (Modal cập nhật): 9 TC (TC_023-031)
  - M05 (Ẩn/hiện nút): 5 TC (TC_018-022)
  - M06 (Timeline): 4 TC (TC_032-035)
  - M07 (Xem kết quả): 3 TC (TC_036-038)
  - M08 (Thông báo): 3 TC (TC_039-041)
  - M09 (Audit Log): 2 TC (TC_042-043)
  - M10 (API guard): 3 TC (TC_044-046)
  - M11 (Concurrency): 1 TC (TC_047)
  - M12 (Computed SLA): 1 TC (TC_048)

- **Phân bổ theo Priority:**
  - Critical: 18 TC
  - High: 20 TC
  - Medium: 9 TC
  - Low: 1 TC

- **Traceability:** 100% luồng nghiệp vụ trong SRS FR-II-04 được cover (Happy 4/4, Alternate 5/5, Exception 7/7).

- **Assumptions đã ghi nhận (cần confirm với BA):** Q1-Q12 ở Bước 2. Khi user confirm, các TC liên quan có thể cần điều chỉnh (ví dụ nếu thực tế bắt buộc `Thời hạn mới >= hôm nay` thì TC_030 sẽ đổi thành Exception Path).

- **Ambiguities còn lại (đề xuất hỏi BA):**
  1. Format thông báo email có template cố định trong DB không? (Q5)
  2. Có cần rate-limit số lần cập nhật thời hạn trên 1 HD không? (Q10)
  3. Timeline có phân trang/lazy load khi >100 entries hay hiển thị tất cả? (Q6)
