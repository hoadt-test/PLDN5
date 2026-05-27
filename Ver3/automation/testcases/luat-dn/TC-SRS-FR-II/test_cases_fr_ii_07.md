# TEST CASES — FR-II-07: Phản hồi câu hỏi

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-07 — Phản hồi câu hỏi (UC16) |
| **Màn hình chính** | SCR-II-02 — Chi tiết & Soạn Phản hồi (khối "Nội dung phản hồi") |
| **Actor** | Cán bộ Nghiệp vụ (TW / Bộ Ngành / Địa phương) được phân công hoặc cùng đơn vị |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 62 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + UX spec SCR-II-02 |

> ⚠️ **Lưu ý về prototype đính kèm:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` (thực tế là `bao-cao/hoi-dap.html`) — đây là màn **Báo cáo thống kê hỏi đáp pháp lý** (KPI + biểu đồ + bảng thống kê theo đơn vị) thuộc nhóm FR-IX (Báo cáo), **KHÔNG khớp** với FR-II-07 (Soạn phản hồi câu hỏi).
>
> Bộ TC này bám **SRS (authoritative)** cho FR-II-07 = Khối "Nội dung phản hồi" trong SCR-II-02 theo UX-Spec MH-02.2. Nếu cần TC cho màn báo cáo `bao-cao/hoi-dap.html`, xin gọi RBT riêng cho FR-IX-0x (Báo cáo hỏi đáp).

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-07 là **điểm tạo giá trị nghiệp vụ** của vòng đời Hỏi đáp — sau khi bản ghi đã `DA_PHAN_CONG/DANG_XU_LY`, CB NV soạn phản hồi và quyết định đóng gói gửi duyệt. Đặc trưng đặc biệt: **BR-FLOW-01 auto-transition** — tích ô "Đã trả lời" là tự động nhảy `DA_TRA_LOI → CHO_PHE_DUYET` (không có nút "Trình"). Đây là rủi ro cao vì thao tác một-click có thể gây ngộ nhận trạng thái.
- **Mục tiêu MVP:**
  1. Load form phản hồi đúng dữ liệu câu hỏi gốc, phân quyền theo người được phân công + cùng đơn vị (BR-AUTH-08).
  2. Validate đầy đủ: bắt buộc `noi_dung_phan_hoi` không rỗng (ERR-PH-01), chặn trạng thái sai (ERR-PH-02), cảnh báo không phải người phân công (WRN-PH-01) — KHÔNG block.
  3. Rich-text editor sanitize HTML chống XSS (SEC-06), giới hạn 5.000 ký tự, counter realtime.
  4. Upload file chuẩn: doc/docx/xls/xlsx/pdf, ≤20MB/file, quét ClamAV (BR-EC-03) trước khi lưu storage.
  5. Lưu nháp: INSERT/UPDATE `PHAN_HOI` với `trang_thai='DU_THAO'`, giữ `HOI_DAP.trang_thai = DANG_XU_LY`, KHÔNG trigger auto-transition.
  6. Gửi phản hồi + tích "Đã trả lời": auto-transition `HOI_DAP.trang_thai = CHO_PHE_DUYET`, `PHAN_HOI.trang_thai = CHO_PHE_DUYET`, gửi notif in-app + email cho CB PD cùng cấp (BR-AUTH-05) ≤ 5 phút.
  7. Optimistic Locking (BR-EC-01): 2 CB cùng gửi → người sau nhận ERR-SYS-02.
  8. Ghi `AUDIT_LOG` bất biến cho mọi thao tác (BR-DATA-05) — INSERT PHAN_HOI, UPDATE HOI_DAP, thay đổi trạng thái.
  9. Mẫu phản hồi: dropdown searchable từ `MAU_PHAN_HOI` filter theo `linh_vuc_id` của hỏi đáp + `don_vi_id` của user, chọn → prefill editor.
- **Scope test:** Mở form phản hồi từ nút "Soạn phản hồi" + dropdown chèn mẫu + rich-text editor + textarea VBPL/gợi ý + upload file + checkbox "Đã trả lời" + nút Lưu nháp + nút Gửi phản hồi + state transition + optimistic lock + notification + audit log + phân quyền dữ liệu + danh sách phản hồi cũ (khi bị từ chối) + exception paths.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV được phân công → vào SCR-II-02 (HOI_DAP `DA_PHAN_CONG`) → click "Soạn phản hồi" → nhập `noi_dung_phan_hoi` → click "Lưu nháp" → INSERT PHAN_HOI trạng thái `DU_THAO`, UPDATE `HOI_DAP.trang_thai = DANG_XU_LY` |
| **Happy Path 2** | HOI_DAP `DANG_XU_LY` → soạn tiếp nội dung → tích "Đã trả lời" → hiển thị cảnh báo xác nhận → Submit "Gửi phản hồi" → auto-transition `HOI_DAP.trang_thai = CHO_PHE_DUYET`, `PHAN_HOI.trang_thai = CHO_PHE_DUYET`, gửi notif CB PD cùng cấp |
| **Happy Path 3** | Chọn mẫu phản hồi từ dropdown → prefill nội dung vào editor → chỉnh sửa → Submit thành công |
| **Happy Path 4** | Soạn kèm file đính kèm hợp lệ (pdf ≤ 20MB) → ClamAV OK → INSERT FILE_DINH_KEM (`entity_type='PHAN_HOI'`) → Submit thành công |
| **Happy Path 5** | Phản hồi bị CB PD từ chối (từ HP-2) → HOI_DAP quay `DANG_XU_LY` → CB NV soạn phản hồi mới → INSERT PHAN_HOI mới, danh sách phản hồi cũ vẫn hiển thị |
| **Alternate Path 1** | CB NV **cùng đơn vị** nhưng **không phải người phân công** → mở form → hiển thị `WRN-PH-01` "Bạn không phải người được phân công. Vẫn muốn phản hồi?" → xác nhận → tiếp tục soạn bình thường |
| **Alternate Path 2** | Lưu nháp nhiều lần → mỗi lần UPDATE cùng bản ghi PHAN_HOI `DU_THAO` (không tạo thêm record mới) |
| **Alternate Path 3** | Nhập đủ VBPL + Gợi ý nhưng nội dung chính rỗng → click "Gửi phản hồi" → ERR-PH-01 (nội dung bắt buộc) |
| **Alternate Path 4** | Tích "Đã trả lời" rồi bỏ tick trước khi submit → click Lưu nháp → giữ `DU_THAO` + `DANG_XU_LY`, không auto-transition |
| **Alternate Path 5** | Đổi mẫu phản hồi sau khi đã nhập thủ công → cảnh báo "Nội dung sẽ bị ghi đè?" → user xác nhận → prefill ghi đè |
| **Exception Path 1** | Submit không nội dung phản hồi → ERR-PH-01 |
| **Exception Path 2** | Mở form khi HOI_DAP đã chuyển sang `DA_DUYET/CONG_KHAI/HOAN_THANH` (do tab khác duyệt) → ERR-PH-02 |
| **Exception Path 3** | CB NV **khác đơn vị** cố submit qua API → 403 (BR-AUTH-08) |
| **Exception Path 4** | 2 CB NV cùng đơn vị cùng mở form, cùng submit → người thứ 2 ERR-SYS-02 (optimistic lock BR-EC-01) |
| **Exception Path 5** | Upload file vượt 20MB → reject FE + ERR-FILE-01 nếu bypass BE |
| **Exception Path 6** | Upload file sai định dạng (ví dụ .exe/.zip) → reject FE |
| **Exception Path 7** | Upload file nhiễm virus → ClamAV phát hiện → ERR-FILE-02, không lưu storage |
| **Exception Path 8** | Upload file OK nhưng quota đơn vị đầy (100%) → ERR-FILE-01 (BR-EC-04) |
| **Exception Path 9** | Nhập 5.001 ký tự nội dung → FE chặn ≤ 5000 + counter đỏ |
| **Exception Path 10** | Nội dung rich-text chứa payload XSS `<script>alert(1)</script>` → sanitize, lưu text-only, không thực thi |
| **Exception Path 11** | Mất kết nối lúc Submit → giữ form + nút retry, không double-submit (idempotent theo `hoi_dap_id + updated_at`) |
| **Exception Path 12** | SMTP fail khi gửi email CB PD → BR-EC-11: đánh dấu email `THAT_BAI` + tạo in-app notif cho CB PD + alert QTHT |
| **Exception Path 13** | CB PD được gửi notif thuộc **đơn vị cha** (do CB NV tỉnh → lên TW) → BR-AUTH-05: KHÔNG vượt cấp, chỉ gửi CB PD cùng Sở |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa nói rõ — tự giả định để chạy liền 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Khi tích "Đã trả lời" có hiển thị dialog cảnh báo trước không? | **Giả định:** Có — C12 confirm "Tích 'Đã trả lời' sẽ tự động chuyển hồ sơ sang 'Chờ phê duyệt' và KHÔNG thể chỉnh sửa lại. Bạn chắc chắn?", 2 nút [Hủy] / [Xác nhận]. |
| Q2 | Giới hạn ký tự các textarea VBPL và Gợi ý? | **Giả định:** VBPL max 2.000 ký tự, Gợi ý max 2.000 ký tự, cho phép rỗng. |
| Q3 | Số lượng file đính kèm tối đa trên 1 phản hồi? | **Giả định:** Max 10 file/phản hồi, tổng ≤ 100MB. |
| Q4 | Dropdown chèn mẫu có search không? | **Giả định:** Có — searchable theo `ten_mau`, filter theo `linh_vuc_id` của HOI_DAP + `don_vi_id` của user. |
| Q5 | Nội dung rich-text lưu HTML hay plaintext? | **Giả định:** Lưu HTML đã sanitize bằng whitelist (DOMPurify allowlist: p, strong, em, u, ol, ul, li, a, br, h1-h3, blockquote, table, tr, td, th). Không cho `<script>`, `<iframe>`, event handlers. |
| Q6 | Counter ký tự tính theo text thuần hay cả HTML? | **Giả định:** Tính theo **textContent (text thuần)**, không tính HTML tag. |
| Q7 | Khi lưu nháp, có cảnh báo rời trang nếu form dirty không? | **Giả định:** Có — `beforeunload` warning "Có thay đổi chưa lưu. Rời trang?" khi dirty. |
| Q8 | Gửi phản hồi rồi, có cho phép edit nữa không? | **Giả định:** KHÔNG — khi `HOI_DAP.trang_thai = CHO_PHE_DUYET` thì form readonly. Chỉ soạn mới sau khi bị từ chối. |
| Q9 | Toast thành công hiển thị gì? | **Giả định:** Lưu nháp → "Đã lưu nháp lúc {HH:mm}" / Gửi phản hồi → "Đã gửi phản hồi, đang chờ phê duyệt" (3s auto-dismiss). |
| Q10 | Phân trang danh sách phản hồi cũ? | **Giả định:** Không phân trang, max 10 bản ghi, scroll trong accordion. |
| Q11 | File đính kèm có xóa được sau khi lưu nháp không? | **Giả định:** Có — trước khi submit "Gửi phản hồi", user có nút X để xóa từng file trong danh sách đã upload. Sau khi `CHO_PHE_DUYET` → readonly. |
| Q12 | Email notif CB PD template? | **Giả định:** Subject `[PLDN] Yêu cầu phê duyệt phản hồi {ma_hoi_dap}`; Body có deep-link đến SCR-II-02, người soạn, tóm tắt nội dung (200 ký tự đầu), thời gian gửi. |
| Q13 | CB PD cùng cấp = cùng `don_vi_id` hay cùng cấp hành chính? | **Giả định:** Cùng `don_vi_id` (ví dụ CB NV Sở Hà Nội → CB PD Sở Hà Nội). Không vượt Sở. |
| Q14 | Nếu đơn vị không có CB PD nào khả dụng? | **Giả định:** Vẫn cho submit, notif fallback sang người có role "Trưởng đơn vị" + alert QTHT. |

---

## BƯỚC 3 — DECOMPOSITION (PHÂN RÃ HỆ THỐNG)

### Mô-đun con & Phụ thuộc

| Mã | Module | Phạm vi | Phụ thuộc |
|----|--------|---------|-----------|
| **M1** | Truy cập form & phân quyền (BR-AUTH-01, BR-AUTH-08, WRN-PH-01) | Nút "Soạn phản hồi", check trạng thái HOI_DAP, check người phân công, cảnh báo WRN-PH-01 | SCR-II-02 |
| **M2** | Dropdown chèn mẫu phản hồi | Filter theo `linh_vuc_id + don_vi_id`, searchable, prefill editor | M1 + MAU_PHAN_HOI |
| **M3** | Rich-text editor nội dung phản hồi | WYSIWYG, max 5.000 ký tự, counter, XSS sanitize (SEC-06), bắt buộc | M1 |
| **M4** | Textarea VBPL & Gợi ý cho DN | Optional, max 2.000 ký tự mỗi trường | M1 |
| **M5** | Upload file đính kèm | ≤ 20MB/file, định dạng doc/docx/xls/xlsx/pdf, ClamAV (BR-EC-03), quota (BR-EC-04) | M1 + FILE_DINH_KEM |
| **M6** | Checkbox "Đã trả lời" + cảnh báo C12 | Tick → hiển thị cảnh báo trước auto-transition | M3 |
| **M7** | Nút "Lưu nháp" | INSERT/UPDATE PHAN_HOI `DU_THAO`, SET HOI_DAP `DANG_XU_LY`, KHÔNG auto-transition | M3 + M4 + M5 |
| **M8** | Nút "Gửi phản hồi" (auto-transition BR-FLOW-01) | Validate → INSERT/UPDATE PHAN_HOI → nếu `da_tra_loi=true` → SET `CHO_PHE_DUYET` → gửi notif CB PD | M3 + M6 + M9 + M10 |
| **M9** | Optimistic Locking (BR-EC-01) | Check `updated_at` trước UPDATE → conflict ERR-SYS-02 | M7 + M8 |
| **M10** | Notification CB PD cùng cấp (BR-AUTH-05) | In-app + email, fallback SMTP fail (BR-EC-11), scope đơn vị (BR-AUTH-05) | M8 |
| **M11** | Audit Log (BR-DATA-05) | Ghi mọi CUD PHAN_HOI + UPDATE HOI_DAP, immutable | M7 + M8 |
| **M12** | Lịch sử xử lý & Danh sách phản hồi cũ | Accordion timeline từ AUDIT_LOG + card-list PHAN_HOI cũ (khi có nhiều do bị từ chối) | M11 + HOI_DAP/PHAN_HOI |

### Dependencies Graph (mô tả)

- **M1** là gate — mọi module phía sau phụ thuộc (quyền + trạng thái).
- **M7, M8** đều dùng **M3/M4/M5** làm input, dùng **M9** để khóa bản ghi, ghi **M11**.
- **M8** bắt buộc kích hoạt **M10** khi `da_tra_loi=true`.
- **M12** là view cuối, không tác động dữ liệu.

---

## BƯỚC 4 — TRACEABILITY (ĐẢM BẢO ĐỘ BAO PHỦ)

### Ma trận truy vết Module ↔ Yêu cầu (REQ)

| Module | REQ / BR / ERR | Nguồn SRS |
|--------|---------------|-----------|
| M1 | BR-AUTH-01, BR-AUTH-08, WRN-PH-01, ERR-PH-02, Preconditions `HOI_DAP.trang_thai IN (DA_PHAN_CONG, DANG_XU_LY)` | FR-II-07 §Preconditions, SCR-II-02 row 11, BR-AUTH table |
| M2 | SCR-II-02 row 19 (Dropdown chèn mẫu), MAU_PHAN_HOI entity | SCR-II-02 UX-Spec |
| M3 | SCR-II-02 row 20 (Rich-text editor), ERR-PH-01, SEC-06 (XSS) | Inputs field #2, Error table E1 |
| M4 | SCR-II-02 row 21, 22 (textarea VBPL/Gợi ý) | Inputs fields #3, #4 |
| M5 | SCR-II-02 row 23 (file upload), BR-EC-03 (ClamAV), BR-EC-04 (quota), FILE_DINH_KEM | Inputs field #7, EC Rules |
| M6 | SCR-II-02 row 24 (checkbox), BR-FLOW-01 | Inputs field #5, BR-FLOW table |
| M7 | SCR-II-02 row 25 (nút Lưu nháp), PHAN_HOI `trang_thai=DU_THAO`, SM-HOIDAP `DA_PHAN_CONG → DANG_XU_LY` | Processing step 5-7, PHAN_HOI entity |
| M8 | SCR-II-02 row 26 (nút Gửi phản hồi), BR-FLOW-01 auto-transition, BR-AUTH-05, notif CB PD | Processing step 8-9, BR-FLOW-01 |
| M9 | BR-EC-01 (Optimistic Lock), ERR-SYS-02 | EC Rules |
| M10 | BR-AUTH-05 (phê duyệt cùng cấp), BR-EC-11 (Email Fail Escalation), NFR-NOTIF-01 | BR-AUTH table, EC Rules |
| M11 | BR-DATA-05 (Audit trail immutable), AUDIT_LOG entity | BR-DATA table, SEC-05 |
| M12 | SCR-II-02 row 27 (Lịch sử), row 28 (Danh sách phản hồi cũ) | SCR-II-02 UX-Spec |

### Gap Analysis (phát hiện thiếu sót)

| Gap | Xử lý |
|-----|-------|
| SRS không định rõ số file tối đa trên 1 phản hồi | Áp Q3 (max 10 file, tổng ≤ 100MB) |
| SRS không nói editor lưu HTML hay plaintext | Áp Q5 (HTML sanitize whitelist) + test XSS case |
| SRS không định rõ scope "CB PD cùng cấp" | Áp Q13 (cùng `don_vi_id`) + test edge case multi-cấp |
| SRS không nói readonly sau CHO_PHE_DUYET | Áp Q8 (form readonly) + test negative case |

### High-Level Test Scenarios (theo Module)

- **M1 — Phân quyền:** trạng thái hợp lệ / trạng thái đã duyệt / đúng người phân công / cùng đơn vị WRN-PH-01 / khác đơn vị 403.
- **M2 — Dropdown mẫu:** filter đúng lĩnh vực / prefill editor / ghi đè cảnh báo / không có mẫu phù hợp.
- **M3 — Rich-text editor:** rỗng → ERR-PH-01 / boundary 4999/5000/5001 ký tự / XSS payload / HTML format / copy-paste Word.
- **M4 — VBPL & Gợi ý:** rỗng OK / max 2000 ký tự / Unicode.
- **M5 — Upload file:** đúng định dạng / sai định dạng / 20MB / 20MB+1 byte / virus / quota đầy / xóa file đã upload.
- **M6 — Checkbox "Đã trả lời":** tick → cảnh báo C12 hiện / confirm tick / cancel untick / bỏ tick trước submit.
- **M7 — Lưu nháp:** save lần 1 INSERT / save lần 2 UPDATE / giữ `DANG_XU_LY`.
- **M8 — Gửi phản hồi:** auto-transition / gửi notif / validate nội dung / submit khi trạng thái sai.
- **M9 — Optimistic lock:** 2 user cùng submit.
- **M10 — Notification:** in-app + email / SMTP fail / scope đơn vị.
- **M11 — Audit log:** đầy đủ action / immutable / JSON diff.
- **M12 — Lịch sử & Phản hồi cũ:** hiển thị đúng thứ tự / khi bị từ chối hiển thị nhiều bản ghi.

---

## BƯỚC 5 — RBT & TC GENERATION (SINH TEST CASE CHI TIẾT)

### Đánh giá Risk Level từng Module

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 | **High** | Gate bảo mật — lọt khung hình gây vi phạm phân quyền dữ liệu |
| M2 | Medium | UX hỗ trợ, sai không ảnh hưởng data integrity |
| M3 | **High** | Core content + XSS attack surface + validation bắt buộc |
| M4 | Low | Trường optional, ít rủi ro |
| M5 | **High** | File upload = vector virus/DoS; quota & antivirus critical |
| M6 | **High** | Trigger auto-transition — sai 1 tick là sai trạng thái workflow |
| M7 | Medium | Draft, không commit state cuối |
| M8 | **High** | State machine + notification + BR-FLOW-01 — điểm chốt nghiệp vụ |
| M9 | **High** | Race condition — lỗi race = data corruption |
| M10 | **High** | Thông báo trễ = SLA miss; scope sai = leak thông tin đơn vị khác |
| M11 | **High** | Audit bắt buộc compliance + immutable = truy vết pháp lý |
| M12 | Medium | View-only, ít tác động data |

> **Chiến lược:** Module High → test kỹ (happy + boundary + negative + security); Module Medium/Low → happy + 1-2 negative chính.

---

## BƯỚC 6 — TEMPLATE MAPPING (BẢNG TEST CASES CHUẨN)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------------|------------|---------------|-----------|-----------------|----------|-----------|
| PLDN_FR2_07_TC_001 | M1 | High | Người được phân công đích danh mở form thành công | TK `cbnv_hn_01` là `nguoi_phan_cong_id` của HOI_DAP `HD-20260419-0001` (trạng thái `DA_PHAN_CONG`) | 1. Đăng nhập `cbnv_hn_01`/OTP `666666`<br>2. Vào SCR-II-02 của `HD-20260419-0001`<br>3. Quan sát nút "Soạn phản hồi"<br>4. Click "Soạn phản hồi" | 1. Đăng nhập thành công<br>2. Load chi tiết hỏi đáp<br>3. Nút "Soạn phản hồi" hiển thị primary, không disabled<br>4. Cuộn xuống form phản hồi, focus vào editor, KHÔNG hiển thị WRN-PH-01 | Critical | user=cbnv_hn_01; ma_hoi_dap=HD-20260419-0001; trang_thai=DA_PHAN_CONG |
| PLDN_FR2_07_TC_002 | M1 | High | CB NV cùng đơn vị (không phải người phân công) → hiển thị WRN-PH-01 | TK `cbnv_hn_02` cùng Sở Hà Nội với người phân công `cbnv_hn_01`; HOI_DAP `HD-20260419-0002` (`DANG_XU_LY`) `nguoi_phan_cong_id=cbnv_hn_01` | 1. Đăng nhập `cbnv_hn_02`<br>2. Vào SCR-II-02 của `HD-20260419-0002`<br>3. Click "Soạn phản hồi" | 1. Đăng nhập OK<br>2. Load chi tiết OK<br>3. Hiển thị cảnh báo modal WRN-PH-01 "Bạn không phải người được phân công. Vẫn muốn phản hồi?" với 2 nút [Hủy] / [Tiếp tục]; click [Tiếp tục] → cuộn xuống editor | High | user=cbnv_hn_02 (cùng đơn vị); owner=cbnv_hn_01 |
| PLDN_FR2_07_TC_003 | M1 | High | CB NV khác đơn vị cố soạn qua API → 403 | TK `cbnv_hcm_01` thuộc Sở TP.HCM; HOI_DAP `HD-20260419-0003` thuộc Sở Hà Nội | 1. Đăng nhập `cbnv_hcm_01`<br>2. Gọi trực tiếp API `POST /phan-hoi` với `hoi_dap_id=HD-20260419-0003`<br>3. Kiểm tra response | 1-2. Thực hiện request<br>3. HTTP 403 với message "Bạn không có quyền truy cập hỏi đáp của đơn vị khác" (BR-AUTH-08) | Critical | user=cbnv_hcm_01 (khác đơn vị); target=Sở HN |
| PLDN_FR2_07_TC_004 | M1 | High | Trạng thái HOI_DAP = DA_DUYET → nút "Soạn phản hồi" ẩn | HOI_DAP `HD-20260419-0004` trạng thái `DA_DUYET` | 1. Đăng nhập `cbnv_hn_01` (cùng đơn vị)<br>2. Vào SCR-II-02 `HD-20260419-0004`<br>3. Quan sát action bar | 1-2. Load OK<br>3. Nút "Soạn phản hồi" KHÔNG hiển thị; thay vào đó hiển thị nút "Công khai" (theo row 16 UX-Spec) | High | trang_thai=DA_DUYET |
| PLDN_FR2_07_TC_005 | M1 | High | Submit phản hồi khi HOI_DAP vừa bị tab khác set CHO_PHE_DUYET → ERR-PH-02 | Mở 2 tab cùng HOI_DAP `HD-20260419-0005` (`DANG_XU_LY`); tab A soạn, tab B tích "Đã trả lời" + submit trước | 1. Tab B: tích + submit → thành công, `CHO_PHE_DUYET`<br>2. Tab A (không refresh): nhập nội dung<br>3. Tab A: click "Gửi phản hồi" | 1. Tab B OK<br>2. Tab A vẫn nhập được (FE chưa biết)<br>3. BE trả ERR-PH-02 "Hỏi đáp ở trạng thái 'CHO_PHE_DUYET' không thể phản hồi", toast đỏ, form disable, gợi ý reload | High | 2 browser tab concurrent |
| PLDN_FR2_07_TC_006 | M2 | Medium | Dropdown chèn mẫu load đúng mẫu theo lĩnh vực + đơn vị | HOI_DAP `linh_vuc_id='LV_LDN'` thuộc Sở HN; MAU_PHAN_HOI có 3 mẫu LDN/HN, 2 mẫu LDN/TP.HCM, 1 mẫu Luật LĐ/HN | 1. Mở form phản hồi<br>2. Click dropdown "Chèn mẫu"<br>3. Quan sát danh sách | 1-2. OK<br>3. Chỉ hiển thị 3 mẫu LDN/HN, đúng thứ tự `ten_mau ASC`; không thấy mẫu của TP.HCM và mẫu Luật LĐ | High | linh_vuc_id=LV_LDN; don_vi_id=SO_HN |
| PLDN_FR2_07_TC_007 | M2 | Medium | Chọn mẫu → prefill editor | Dropdown đang hiển thị mẫu `MAU_LDN_001` có `noi_dung_mau="Theo Điều 5 Luật DN 2020, DN cần..."` | 1. Click mẫu `MAU_LDN_001`<br>2. Quan sát editor | 1. OK<br>2. Editor tự fill nội dung đầy đủ `Theo Điều 5 Luật DN 2020, DN cần...`; counter ký tự cập nhật; checkbox "Sử dụng mẫu" tự tick; `mau_phan_hoi_id` ghi vào payload | High | MAU_LDN_001 |
| PLDN_FR2_07_TC_008 | M2 | Medium | Đổi mẫu sau khi đã nhập thủ công → cảnh báo ghi đè | User đã nhập 200 ký tự tay vào editor | 1. Click dropdown mẫu → chọn mẫu khác | 1. Hiển thị modal "Nội dung hiện tại sẽ bị ghi đè. Bạn chắc chắn?" với [Hủy]/[Ghi đè]; chọn [Hủy] → giữ nguyên; chọn [Ghi đè] → thay nội dung | Medium | nội dung dirty + chọn mẫu |
| PLDN_FR2_07_TC_009 | M2 | Medium | Không có mẫu nào cho lĩnh vực này → dropdown empty state | HOI_DAP lĩnh vực `LV_HIEM` chưa có mẫu | 1. Click dropdown mẫu | 1. Hiển thị empty state "Chưa có mẫu phản hồi cho lĩnh vực này" | Low | LV_HIEM |
| PLDN_FR2_07_TC_010 | M3 | High | Submit nội dung rỗng → ERR-PH-01 | Form mở, editor trống, user không nhập gì | 1. Click "Gửi phản hồi" | 1. Hiển thị inline error đỏ dưới editor "Nội dung phản hồi là bắt buộc" (ERR-PH-01); focus vào editor; KHÔNG gọi API | Critical | noi_dung_phan_hoi="" |
| PLDN_FR2_07_TC_011 | M3 | High | Submit nội dung chỉ có whitespace → ERR-PH-01 | Form mở | 1. Nhập `   ` (3 space) + enter + `\n\n`<br>2. Click "Gửi phản hồi" | 1. Trim whitespace → vẫn rỗng<br>2. ERR-PH-01 | Critical | noi_dung_phan_hoi="   \n\n" |
| PLDN_FR2_07_TC_012 | M3 | High | Boundary - nhập đúng 5.000 ký tự (max) | Form mở | 1. Paste chuỗi 5000 ký tự 'a'<br>2. Quan sát counter<br>3. Click "Lưu nháp" | 1. OK, counter `5000/5000`, màu xanh<br>2. OK<br>3. Lưu thành công; PHAN_HOI.noi_dung = chuỗi 5000 'a' | High | chuỗi 5000 'a' |
| PLDN_FR2_07_TC_013 | M3 | High | Boundary - nhập 5.001 ký tự (vượt max) | Form mở | 1. Paste chuỗi 5001 ký tự<br>2. Quan sát | 1. FE chặn ký tự cuối, counter `5000/5000` màu đỏ, tooltip "Đã đạt giới hạn 5000 ký tự"; ký tự thừa không được thêm | High | chuỗi 5001 'a' |
| PLDN_FR2_07_TC_014 | M3 | High | BE reject nếu bypass FE và gửi > 5000 ký tự | Gửi trực tiếp API với noi_dung 5001 ký tự | 1. POST `/phan-hoi` body `noi_dung_phan_hoi` = 5001 ký tự | 1. HTTP 400 với `{error: "ERR-PH-01", message: "Nội dung vượt quá 5000 ký tự"}` | High | payload bypass FE |
| PLDN_FR2_07_TC_015 | M3 | High | XSS — nhập payload `<script>` → sanitize | Form mở | 1. Nhập `Hello <script>alert('XSS')</script> world`<br>2. Click "Lưu nháp"<br>3. Reload trang, mở lại phản hồi | 1-2. OK, submit thành công<br>3. Hiển thị text `Hello  world` (thẻ `<script>` bị strip); KHÔNG có alert popup; DB lưu HTML đã sanitize | Critical | payload XSS |
| PLDN_FR2_07_TC_016 | M3 | High | XSS — img onerror sanitize | Form mở | 1. Nhập `<img src=x onerror="alert(1)">`<br>2. Lưu và reload | 1-2. Thuộc tính `onerror` bị strip, tag `<img>` hợp lệ có thể giữ nhưng không có event handler; không alert | Critical | payload onerror |
| PLDN_FR2_07_TC_017 | M3 | High | Format rich-text hợp lệ (bold, list) được giữ | Form mở | 1. Bôi đen text, bấm Bold<br>2. Chọn "Danh sách có thứ tự"<br>3. Lưu và reload | 1-2. Hiển thị `<strong>`, `<ol><li>`<br>3. Render đúng format bold + ordered list | Medium | rich-text formatting |
| PLDN_FR2_07_TC_018 | M3 | Medium | Copy-paste từ Word giữ format sạch | Copy text từ MS Word có track changes + comments | 1. Paste vào editor<br>2. Quan sát HTML | 1-2. Editor strip Word-specific tags (`<o:p>`, `mso-*` styles); giữ bold/italic/list; counter đếm text thuần | Medium | paste from Word |
| PLDN_FR2_07_TC_019 | M3 | Medium | Counter tính theo text thuần, không tính HTML | Nhập format bold nặng tag | 1. Nhập `<p><strong>Hello</strong></p>` (rendered) | 1. Counter hiển thị `5/5000` (text `Hello`), không phải độ dài raw HTML | Medium | format + counter |
| PLDN_FR2_07_TC_020 | M4 | Low | VBPL + Gợi ý rỗng → submit OK | Form mở, chỉ nhập nội dung chính | 1. Nhập noi_dung hợp lệ, bỏ trống VBPL và Gợi ý<br>2. Click "Gửi phản hồi" (chưa tick "Đã trả lời")<br>3. Click "Lưu nháp" | 1-3. Lưu thành công, PHAN_HOI.van_ban_phap_luat=null, PHAN_HOI.goi_y=null | High | optional fields empty |
| PLDN_FR2_07_TC_021 | M4 | Low | VBPL boundary 2000 ký tự | Form mở | 1. Paste 2000 ký tự vào VBPL<br>2. Lưu nháp | 1-2. OK, lưu thành công | Medium | VBPL=2000 chars |
| PLDN_FR2_07_TC_022 | M4 | Low | VBPL 2001 ký tự → FE chặn | Form mở | 1. Paste 2001 ký tự | 1. Counter đỏ, chặn ký tự thứ 2001 | Medium | VBPL=2001 chars |
| PLDN_FR2_07_TC_023 | M4 | Low | Gợi ý chứa Unicode (emoji, dấu tiếng Việt) | Form mở | 1. Nhập `Chúc bạn thành công 🎉 Trần Văn Tèo`<br>2. Lưu nháp | 1-2. Lưu đúng Unicode, hiển thị đúng sau reload | Medium | Unicode + emoji |
| PLDN_FR2_07_TC_024 | M5 | High | Upload file PDF hợp lệ ≤ 20MB | Form mở | 1. Click "Chọn file" chọn `vbpl_dieu5.pdf` (5MB)<br>2. Đợi upload | 1. ClamAV scan → Clean<br>2. Upload thành công, hiển thị trong danh sách: tên, 5MB, nút X xóa; progress bar 100%; chưa commit DB (chỉ khi submit mới INSERT FILE_DINH_KEM) | Critical | vbpl_dieu5.pdf, 5MB, PDF |
| PLDN_FR2_07_TC_025 | M5 | High | Upload DOCX đúng định dạng | Form mở | 1. Chọn `mau_tra_loi.docx` (2MB) | 1. Upload OK, hiển thị icon Word | High | .docx, 2MB |
| PLDN_FR2_07_TC_026 | M5 | High | Upload boundary — file đúng 20MB | Form mở | 1. Chọn file `report_20MB.pdf` (20971520 bytes) | 1. Upload OK | High | 20MB PDF |
| PLDN_FR2_07_TC_027 | M5 | High | Upload file 20MB + 1 byte → reject | Form mở | 1. Chọn file `report_20MB_1B.pdf` (20971521 bytes) | 1. FE reject ngay, toast đỏ "File vượt quá 20MB"; nếu bypass FE → BE HTTP 400 `ERR-FILE-01` | Critical | 20MB+1B |
| PLDN_FR2_07_TC_028 | M5 | High | Upload file sai định dạng (.exe) → reject | Form mở | 1. Chọn file `malware.exe` | 1. FE reject ngay "Chỉ chấp nhận doc/docx/xls/xlsx/pdf"; không upload lên server | Critical | .exe |
| PLDN_FR2_07_TC_029 | M5 | High | Upload file .zip → reject | Form mở | 1. Chọn file `archive.zip` | 1. FE reject (không nằm trong whitelist) | High | .zip |
| PLDN_FR2_07_TC_030 | M5 | High | File chứa virus (EICAR) → ClamAV phát hiện | Form mở | 1. Upload file EICAR test virus (định dạng .pdf có signature virus) | 1. FE chấp nhận định dạng, upload lên server<br>2. ClamAV scan → Infected<br>3. BE trả `ERR-FILE-02` "File chứa mã độc, bị từ chối"<br>4. Không lưu storage, không INSERT FILE_DINH_KEM | Critical | EICAR test |
| PLDN_FR2_07_TC_031 | M5 | High | Upload đủ 10 file → file thứ 11 reject | Đã upload 10 file | 1. Cố upload file thứ 11 | 1. FE reject "Tối đa 10 file/phản hồi" | Medium | 11 files |
| PLDN_FR2_07_TC_032 | M5 | High | Đơn vị đạt 100% quota → upload reject | Đơn vị đã dùng 10GB/10GB | 1. Upload file 1MB | 1. BE trả `ERR-FILE-01` "Đơn vị đã đạt hạn mức lưu trữ" (BR-EC-04); FE hiển thị toast + link liên hệ QTHT | High | quota 100% |
| PLDN_FR2_07_TC_033 | M5 | High | Đơn vị 90% quota → cảnh báo, vẫn upload được | Đơn vị đã dùng 9GB/10GB | 1. Upload file 100MB (đạt 91%) | 1. Upload thành công; banner cảnh báo vàng "Đơn vị đã sử dụng 91% dung lượng lưu trữ" (BR-EC-04) | Medium | quota 90% → 91% |
| PLDN_FR2_07_TC_034 | M5 | High | Xóa file đã upload trước khi submit | Đã upload 2 file | 1. Click X trên file thứ 1<br>2. Submit | 1. File biến mất khỏi danh sách, storage dọn<br>2. FILE_DINH_KEM chỉ INSERT file thứ 2 | Medium | delete staged file |
| PLDN_FR2_07_TC_035 | M6 | High | Tick "Đã trả lời" hiển thị cảnh báo C12 | Form có nội dung đầy đủ, chưa tick | 1. Tick checkbox "Đã trả lời" | 1. Hiển thị dialog C12 "Tích 'Đã trả lời' sẽ tự động chuyển hồ sơ sang 'Chờ phê duyệt' và KHÔNG thể chỉnh sửa lại. Bạn chắc chắn?" với [Hủy]/[Xác nhận]; nếu Hủy → checkbox quay về untick | Critical | tick checkbox |
| PLDN_FR2_07_TC_036 | M6 | High | Confirm tick "Đã trả lời" → chip trạng thái "Sẽ gửi duyệt" | Form có nội dung | 1. Tick → C12 hiện<br>2. Click [Xác nhận] | 1-2. Checkbox giữ tick; hiển thị chip info "Khi Gửi phản hồi, hệ thống sẽ tự động chuyển trạng thái sang CHỜ PHÊ DUYỆT"; nút "Lưu nháp" đổi nhạt (secondary) | High | tick + confirm |
| PLDN_FR2_07_TC_037 | M6 | High | Bỏ tick "Đã trả lời" sau khi đã tick → chip biến mất | Đã tick và confirm C12 | 1. Bỏ tick checkbox | 1. KHÔNG hiện C12 lần nữa; chip info biến mất; form quay về chế độ lưu nháp | Medium | untick |
| PLDN_FR2_07_TC_038 | M7 | Medium | Lưu nháp lần đầu — INSERT PHAN_HOI DU_THAO | HOI_DAP `DA_PHAN_CONG`, chưa có PHAN_HOI nào | 1. Nhập nội dung 100 ký tự<br>2. KHÔNG tick "Đã trả lời"<br>3. Click "Lưu nháp" | 1-2. OK<br>3. Toast "Đã lưu nháp lúc {HH:mm}"; INSERT PHAN_HOI `trang_thai=DU_THAO`, `nguoi_tra_loi_id=@user`, `don_vi_id=Sở HN`, `ngay_tra_loi=NOW()`; UPDATE HOI_DAP `trang_thai=DANG_XU_LY`; KHÔNG gửi notif CB PD; AUDIT_LOG: 2 entries (INSERT PHAN_HOI + UPDATE HOI_DAP) | Critical | first save draft |
| PLDN_FR2_07_TC_039 | M7 | Medium | Lưu nháp lần 2 — UPDATE cùng bản ghi | Đã lưu nháp 1 lần (PHAN_HOI id=X) | 1. Thêm 50 ký tự<br>2. Click "Lưu nháp" | 1-2. UPDATE PHAN_HOI id=X, KHÔNG tạo bản ghi mới; AUDIT_LOG ghi action `UPDATE` với JSON diff `noi_dung` | High | second save draft |
| PLDN_FR2_07_TC_040 | M7 | Medium | Lưu nháp từ trạng thái DANG_XU_LY → giữ DANG_XU_LY | HOI_DAP đã ở `DANG_XU_LY` | 1. Sửa nội dung<br>2. Click "Lưu nháp" | 1-2. UPDATE PHAN_HOI; HOI_DAP.trang_thai GIỮ `DANG_XU_LY` (không đổi) | High | already DANG_XU_LY |
| PLDN_FR2_07_TC_041 | M7 | Medium | beforeunload warning khi form dirty | Form đã nhập 50 ký tự, chưa save | 1. Click tab khác / đóng tab | 1. Browser hiện dialog "Có thay đổi chưa lưu. Rời trang?" (beforeunload) | Low | dirty form close |
| PLDN_FR2_07_TC_042 | M8 | High | Gửi phản hồi với "Đã trả lời" → auto-transition CHO_PHE_DUYET | HOI_DAP `DANG_XU_LY`, đã lưu nháp PHAN_HOI `DU_THAO` | 1. Tick "Đã trả lời" + C12 confirm<br>2. Click "Gửi phản hồi" | 1-2. UPDATE PHAN_HOI `trang_thai=CHO_PHE_DUYET`, `ngay_tra_loi=NOW()`; UPDATE HOI_DAP `trang_thai=CHO_PHE_DUYET`; tạo notif CB PD cùng đơn vị (in-app + email); AUDIT_LOG 3 entries; Toast "Đã gửi phản hồi, đang chờ phê duyệt"; form chuyển readonly | Critical | submit with da_tra_loi=true |
| PLDN_FR2_07_TC_043 | M8 | High | Submit từ trạng thái DA_PHAN_CONG → auto DANG_XU_LY rồi CHO_PHE_DUYET | HOI_DAP `DA_PHAN_CONG`, chưa có PHAN_HOI | 1. Nhập nội dung<br>2. Tick "Đã trả lời" + confirm<br>3. Click "Gửi phản hồi" | 1-3. INSERT PHAN_HOI `CHO_PHE_DUYET` trực tiếp (không qua DU_THAO); UPDATE HOI_DAP `trang_thai=CHO_PHE_DUYET` (nhảy qua `DA_TRA_LOI` thoáng qua theo BR-FLOW-01); AUDIT_LOG ghi đủ chain transition | Critical | DA_PHAN_CONG → CHO_PHE_DUYET direct |
| PLDN_FR2_07_TC_044 | M8 | High | Submit KHÔNG tick "Đã trả lời" → hoạt động như Lưu nháp | HOI_DAP `DANG_XU_LY` | 1. Nhập nội dung<br>2. KHÔNG tick "Đã trả lời"<br>3. Click "Gửi phản hồi" | 1-3. Hệ thống nhận diện `da_tra_loi=false` → thực tế là LƯU NHÁP, PHAN_HOI giữ `DU_THAO`, HOI_DAP giữ `DANG_XU_LY`, KHÔNG gửi notif; Toast "Đã lưu nháp" (BR-FLOW-01 không trigger) | High | submit without da_tra_loi |
| PLDN_FR2_07_TC_045 | M8 | High | Gửi phản hồi lần 2 sau khi bị từ chối | PHAN_HOI cũ bị từ chối, HOI_DAP quay về `DANG_XU_LY`, có `ly_do_tu_choi`; user đọc lý do | 1. Nhập nội dung mới khắc phục<br>2. Tick "Đã trả lời" + confirm<br>3. Submit | 1-3. INSERT PHAN_HOI **mới** (id khác) `CHO_PHE_DUYET`; PHAN_HOI cũ vẫn tồn tại trong danh sách (trạng thái `TU_CHOI`); HOI_DAP đẩy lại `CHO_PHE_DUYET`; notif CB PD lại | High | retry after rejection |
| PLDN_FR2_07_TC_046 | M8 | High | Form readonly sau khi đã CHO_PHE_DUYET | HOI_DAP đã `CHO_PHE_DUYET` sau submit ở TC-042 | 1. Reload SCR-II-02<br>2. Cuộn xuống form phản hồi | 1-2. Editor, textarea, upload, checkbox đều disabled; nút "Lưu nháp", "Gửi phản hồi" ẩn; hiển thị banner info "Hồ sơ đang chờ phê duyệt — không thể chỉnh sửa" | High | form readonly |
| PLDN_FR2_07_TC_047 | M9 | High | Optimistic Lock — 2 user submit đồng thời | 2 browser khác nhau cùng đăng nhập `cbnv_hn_01` (hoặc 2 user cùng đơn vị) mở cùng HOI_DAP `HD-0006` (`DANG_XU_LY`) | 1. Cả 2 tab cùng nhập nội dung<br>2. Tab A: tick + Submit trước (thành công `CHO_PHE_DUYET`)<br>3. Tab B: tick + Submit ngay sau | 1. OK<br>2. Tab A: thành công<br>3. Tab B: BE check `updated_at` mismatch → HTTP 409 `ERR-SYS-02` "Bản ghi đã được người khác cập nhật. Vui lòng tải lại."; KHÔNG ghi đè PHAN_HOI của Tab A | Critical | optimistic lock conflict |
| PLDN_FR2_07_TC_048 | M9 | High | Double-click "Gửi phản hồi" liên tiếp → idempotent | Form có nội dung | 1. Click "Gửi phản hồi" 2 lần nhanh trong 100ms | 1. Request thứ 2 bị chặn FE (button disabled sau click) hoặc BE idempotency key theo `hoi_dap_id + updated_at` → chỉ 1 PHAN_HOI được INSERT; KHÔNG double notif | High | double-click idempotency |
| PLDN_FR2_07_TC_049 | M10 | High | Notif in-app + email gửi ≤ 5 phút cho CB PD cùng đơn vị | CB PD `cbpd_hn_01` cùng Sở Hà Nội với `cbnv_hn_01`; SMTP hoạt động | 1. `cbnv_hn_01` submit phản hồi (TC-042)<br>2. Đăng nhập `cbpd_hn_01` trong 5 phút<br>3. Kiểm tra badge chuông topbar + hộp thư email | 1. Submit OK<br>2. OK<br>3. Badge chuông +1, entry "{cbnv_hn_01} vừa gửi phản hồi cho {ma_hoi_dap}. Yêu cầu phê duyệt"; click → điều hướng SCR-II-02; email đến trong 5 phút với subject `[PLDN] Yêu cầu phê duyệt phản hồi {ma_hoi_dap}` | Critical | notification CB PD |
| PLDN_FR2_07_TC_050 | M10 | High | KHÔNG gửi notif cho CB PD đơn vị khác (BR-AUTH-05) | CB PD `cbpd_hcm_01` Sở TP.HCM | 1. `cbnv_hn_01` submit<br>2. Kiểm tra notif của `cbpd_hcm_01` | 1. OK<br>2. KHÔNG có notif; KHÔNG có email gửi đến cbpd_hcm_01 | Critical | scope đơn vị |
| PLDN_FR2_07_TC_051 | M10 | High | KHÔNG gửi notif lên cấp trên (BR-AUTH-05) | CB PD TW `cbpd_tw_01` cấp Bộ Tư pháp | 1. `cbnv_hn_01` (cấp Sở) submit<br>2. Kiểm tra notif cbpd_tw_01 | 1. OK<br>2. KHÔNG vượt cấp, TW không nhận notif phản hồi cấp Sở | High | không vượt cấp |
| PLDN_FR2_07_TC_052 | M10 | High | SMTP fail 3 lần → BR-EC-11 | SMTP mock trả 500 liên tục | 1. Submit phản hồi<br>2. Đợi worker retry 3 lần<br>3. Kiểm tra | 1. Submit thành công (UPDATE HOI_DAP commit bình thường)<br>2. Worker retry 3 lần theo BR-EC-11<br>3. Email đánh dấu `THAT_BAI` trong queue; in-app notif vẫn có cho CB PD; alert QTHT dashboard | High | SMTP fail escalation |
| PLDN_FR2_07_TC_053 | M10 | Medium | Đơn vị không có CB PD khả dụng → fallback Trưởng đơn vị | Sở HN đơn vị cạn CB PD active | 1. Submit | 1. Notif gửi đến role `TRUONG_DON_VI`; alert QTHT "Đơn vị {SoHN} không có CB PD, fallback Trưởng đơn vị" | Medium | fallback notif |
| PLDN_FR2_07_TC_054 | M11 | High | Audit log ghi đủ action + immutable | HOI_DAP đã trải qua: INSERT PHAN_HOI draft → UPDATE PHAN_HOI submit → UPDATE HOI_DAP state | 1. Query AUDIT_LOG với `entity_id=HOI_DAP.id`<br>2. Thử UPDATE trực tiếp trên AUDIT_LOG | 1. Trả về các entry chronological: `INSERT_PHAN_HOI`, `UPDATE_PHAN_HOI (DU_THAO→CHO_PHE_DUYET)`, `UPDATE_HOI_DAP (DANG_XU_LY→CHO_PHE_DUYET)`, mỗi entry có `user_id`, `timestamp`, `ip`, `old_value/new_value` JSON diff<br>2. DB reject UPDATE trên AUDIT_LOG (immutable theo SEC-05) | Critical | audit trail immutable |
| PLDN_FR2_07_TC_055 | M11 | High | Audit log ghi IP và user-agent | User submit qua IP `10.0.0.5` Chrome 120 | 1. Submit phản hồi<br>2. Query AUDIT_LOG mới nhất | 1. OK<br>2. Entry có `ip=10.0.0.5`, `user_agent` chứa "Chrome/120"; giữ 5 năm (SEC-05) | High | IP + UA capture |
| PLDN_FR2_07_TC_056 | M12 | Medium | Timeline "Lịch sử xử lý" cuộn đến entry mới nhất | HOI_DAP có 10 entries trong AUDIT_LOG | 1. Mở SCR-II-02<br>2. Expand accordion "Lịch sử xử lý" | 1-2. Timeline render 10 entry theo thứ tự `timestamp ASC`; tự động cuộn đến entry mới nhất (bottom); mỗi entry: thời gian, người, hành động, `old_value → new_value` | Medium | timeline scroll |
| PLDN_FR2_07_TC_057 | M12 | Medium | Danh sách phản hồi cũ hiển thị khi có nhiều PHAN_HOI | HOI_DAP có 3 PHAN_HOI (2 TU_CHOI + 1 CHO_PHE_DUYET hiện tại) | 1. Expand accordion "Danh sách phản hồi cũ" | 1. Card-list 3 bản ghi, mới nhất trên cùng, badge trạng thái (`CHO_PHE_DUYET`, `TU_CHOI`, `TU_CHOI`); mỗi card: số thứ tự, người trả lời, ngày, lý do từ chối (nếu có) | Medium | multi-PHAN_HOI display |
| PLDN_FR2_07_TC_058 | M12 | Medium | Không hiển thị accordion "Danh sách phản hồi cũ" nếu chỉ có 1 PHAN_HOI | HOI_DAP chỉ có 1 PHAN_HOI | 1. Mở SCR-II-02 | 1. Accordion "Danh sách phản hồi cũ" KHÔNG hiển thị (conditional `khi có nhiều phản hồi`) | Low | single response hide |
| PLDN_FR2_07_TC_059 | M1 | High | Preconditions — user chưa đăng nhập truy cập URL trực tiếp → redirect login | Chưa đăng nhập | 1. Paste URL `/hoi-dap/HD-20260419-0001` vào trình duyệt | 1. Redirect `/login?redirect=/hoi-dap/HD-20260419-0001` (BR-AUTH-01) | Critical | unauth direct URL |
| PLDN_FR2_07_TC_060 | M3 + M5 | High | Submit thành công với cả nội dung + file + mẫu + VBPL + Gợi ý (full happy) | HOI_DAP `DA_PHAN_CONG`, `linh_vuc=LV_LDN`, có mẫu MAU_LDN_001 | 1. Chọn mẫu MAU_LDN_001<br>2. Sửa nội dung<br>3. Nhập VBPL "NĐ01/2021/NĐ-CP"<br>4. Nhập Gợi ý "DN nên tham vấn Luật sư"<br>5. Upload `phu_luc.pdf` 3MB<br>6. Tick "Đã trả lời" + confirm<br>7. Submit | 1-6. OK<br>7. INSERT PHAN_HOI với `su_dung_mau=true`, `mau_phan_hoi_id=MAU_LDN_001`, `noi_dung`, `van_ban_phap_luat`, `goi_y`; INSERT FILE_DINH_KEM (`entity_type=PHAN_HOI`, `entity_id=new.id`); UPDATE HOI_DAP `CHO_PHE_DUYET`; gửi notif CB PD; AUDIT_LOG 4 entries; Toast success | Critical | full happy path |
| PLDN_FR2_07_TC_061 | M1 + M9 | High | Mất kết nối giữa submit → retry không double-submit | Mid submit | 1. Click "Gửi phản hồi"<br>2. Network: throttle offline ngay sau khi click<br>3. Network khôi phục 10s sau<br>4. Click "Retry" | 1-2. Request pending, FE hiện loading<br>3. Request timeout, toast đỏ "Mất kết nối, thử lại?"<br>4. BE dùng idempotency key `hoi_dap_id + updated_at` → nếu request đầu đã commit → trả 200 (recovery); nếu chưa commit → INSERT bình thường; chỉ 1 PHAN_HOI tồn tại | Critical | network drop + retry |
| PLDN_FR2_07_TC_062 | M6 + M8 | High | Tick "Đã trả lời" + upload file lỗi ClamAV → rollback, checkbox giữ tick nhưng PHAN_HOI không submit | Form có nội dung + đã tick "Đã trả lời" + upload file virus (EICAR) | 1. Click "Gửi phản hồi" | 1. Upload → ClamAV scan → Infected → `ERR-FILE-02`; toast đỏ "File chứa mã độc, bị từ chối"; PHAN_HOI KHÔNG INSERT, HOI_DAP KHÔNG chuyển `CHO_PHE_DUYET`; form giữ nguyên, user xóa file virus và retry | Critical | rollback on file error |

---

## 📊 THỐNG KÊ TEST CASES

| Risk Level | Số TC | Tỷ lệ |
|------------|-------|-------|
| **Critical** | 17 | 27.4% |
| **High** | 33 | 53.2% |
| **Medium** | 11 | 17.7% |
| **Low** | 1 | 1.6% |
| **Tổng** | **62** | **100%** |

| Module | Số TC | Risk Level |
|--------|-------|-----------|
| M1 — Truy cập & phân quyền | 7 | High |
| M2 — Dropdown mẫu | 4 | Medium |
| M3 — Rich-text editor | 10 | High |
| M4 — VBPL & Gợi ý | 4 | Low |
| M5 — Upload file | 11 | High |
| M6 — Checkbox "Đã trả lời" | 3 | High |
| M7 — Lưu nháp | 4 | Medium |
| M8 — Gửi phản hồi | 5 | High |
| M9 — Optimistic lock | 2 | High |
| M10 — Notification | 5 | High |
| M11 — Audit log | 2 | High |
| M12 — Lịch sử & phản hồi cũ | 3 | Medium |
| **Kết hợp nhiều module** | 2 | High |

---

## ✅ TRACEABILITY MATRIX — REQ ↔ TC

| REQ / BR / ERR | Test Cases |
|----------------|-----------|
| Preconditions (đăng nhập + người phân công / cùng đơn vị + trạng thái hợp lệ) | TC-001, TC-002, TC-003, TC-004, TC-005, TC-059 |
| Inputs #2 noi_dung_phan_hoi bắt buộc, max 5000 | TC-010, TC-011, TC-012, TC-013, TC-014 |
| Inputs #3 VBPL optional, max 2000 | TC-020, TC-021, TC-022 |
| Inputs #4 Gợi ý optional | TC-020, TC-023 |
| Inputs #5 da_tra_loi boolean + trigger | TC-035, TC-036, TC-037, TC-042, TC-043, TC-044 |
| Inputs #6 mau_phan_hoi_id | TC-006, TC-007, TC-008, TC-009, TC-060 |
| Inputs #7 file_dinh_kem max 20MB + định dạng | TC-024, TC-025, TC-026, TC-027, TC-028, TC-029 |
| ERR-PH-01 (nội dung rỗng) | TC-010, TC-011, TC-014 |
| ERR-PH-02 (trạng thái không cho phản hồi) | TC-005 |
| WRN-PH-01 (không phải người phân công) | TC-002 |
| BR-FLOW-01 (Auto-transition Đã trả lời → CHO_PHE_DUYET) | TC-035, TC-036, TC-042, TC-043, TC-044 |
| BR-AUTH-01 (Xác thực bắt buộc) | TC-059 |
| BR-AUTH-05 (Phê duyệt cùng cấp, notif CB PD cùng đơn vị) | TC-049, TC-050, TC-051 |
| BR-AUTH-08 (Phân quyền dữ liệu theo đơn vị) | TC-003, TC-050 |
| BR-DATA-03 (Common fields) | TC-038 |
| BR-DATA-05 (Audit trail immutable) | TC-054, TC-055 |
| BR-EC-01 (Optimistic Locking → ERR-SYS-02) | TC-047, TC-048 |
| BR-EC-03 (File Antivirus Scan) | TC-030, TC-062 |
| BR-EC-04 (Storage Quota) | TC-032, TC-033 |
| BR-EC-11 (Email Fail Escalation) | TC-052 |
| SEC-05 (Audit logging immutable) | TC-054, TC-055 |
| SEC-06 (Input validation - XSS) | TC-015, TC-016 |
| SM-HOIDAP state transitions | TC-038, TC-040, TC-042, TC-043, TC-045, TC-046 |
| NFR-NOTIF-01 (notif ≤ 5 phút) | TC-049 |

---

## 🎯 GHI CHÚ VẬN HÀNH

1. **Dữ liệu test đã fix:**
   - User đăng nhập: `cbnv_hn_01`, `cbnv_hn_02`, `cbnv_hcm_01`, `cbpd_hn_01`, `cbpd_hcm_01`, `cbpd_tw_01`. Mật khẩu mặc định + OTP `666666`.
   - Mã HOI_DAP: `HD-20260419-0001` đến `HD-20260419-0006` (mỗi mã 1 trạng thái khác nhau).
   - Mẫu phản hồi: `MAU_LDN_001`, `MAU_LDN_002`, `MAU_LDN_003`, `MAU_LLD_001`.
2. **Thứ tự chạy khuyến nghị:** M1 → M3 (content core) → M5 (files) → M6 (checkbox trigger) → M7 (save draft) → M8 (submit) → M9/M10/M11 (concurrency/notif/audit) → M12 (view).
3. **Không cover trong scope này:**
   - FR-II-08 (Phê duyệt) — TC cho CB PD.
   - FR-IX (Báo cáo thống kê — prototype `bao-cao/hoi-dap.html` đính kèm).
   - SSO VNeID login (thuộc FR-VIII-20).
4. **Kỹ thuật áp dụng:**
   - **EP:** Nhóm file hợp lệ/sai định dạng, trạng thái HOI_DAP cho/không cho phản hồi.
   - **BVA:** 4999/5000/5001 ký tự editor; 2000/2001 ký tự VBPL; 20MB/20MB+1B file.
   - **Decision Table:** `da_tra_loi × trang_thai_hien_tai × ket_qua_submit` (TC-042, TC-043, TC-044).
   - **State Transition:** `DA_PHAN_CONG → DANG_XU_LY → CHO_PHE_DUYET` qua Lưu nháp + Submit.

---

**Hoàn thành 6 bước RBT cho FR-II-07. File sẵn sàng copy sang Excel/Jira/TestRail.**
