# TEST CASES — FR-II-03: Tiếp nhận xử lý hỏi đáp

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-03 — Tiếp nhận xử lý hỏi đáp (UC12) |
| **Màn hình chính** | SCR-II-02 — Chi tiết & Soạn Phản hồi (action-bar nút "Tiếp nhận") |
| **URL prototype** | `input/prototype/hoi-dap/chi-tiet.html` |
| **Actor** | Cán bộ Nghiệp vụ TW / Bộ Ngành / Địa phương (U) — chỉ vai trò CB NV mới có nút "Tiếp nhận" |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 38 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + prototype `hoi-dap/chi-tiet.html` |

> ⚠️ **Lưu ý prototype:** User đính kèm `input/prototype/bao-cao/hoi-dap.htm` — file này thực tế là `bao-cao/hoi-dap.html`, là màn **Báo cáo thống kê hỏi đáp** (KPI + biểu đồ phân bổ theo lĩnh vực) thuộc nhóm **FR-IX**, **không khớp** với FR-II-03 (action "Tiếp nhận" trên SCR-II-02). Bộ TC dưới đây bám prototype đúng tại `input/prototype/hoi-dap/chi-tiet.html` (action-bar Tiếp nhận / Phân công / Soạn phản hồi + Stepper SM-HOIDAP + Accordion "Thông tin xử lý & Phê duyệt"). Nếu cần TC cho màn báo cáo, xin gọi RBT cho FR-IX-01.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** FR-II-03 là **bước chuyển trạng thái cốt lõi** trong vòng đời hỏi đáp (UC12 — `MOI → TIEP_NHAN`) thuộc state machine `SM-HOIDAP`. Đây là điểm "chính thức" mà CB NV cam kết xử lý hồ sơ và **kích hoạt đồng hồ SLA**. Mọi cảnh báo SLA (FR-II-CROSS-01) đều dựa vào `deadline_sla` được tính tại bước này. Phân quyền dữ liệu theo đơn vị (`BR-AUTH-08`) là **bắt buộc**: CB NV chỉ được tiếp nhận hồ sơ thuộc đơn vị mình.
- **Mục tiêu MVP:**
  1. Nút "Tiếp nhận" chỉ hiện khi `trang_thai = MOI` và user là CB NV cùng đơn vị quản lý hồ sơ.
  2. Sau khi tiếp nhận thành công, hồ sơ chuyển trạng thái `TIEP_NHAN`, tự điền `nguoi_tiep_nhan_id = @user`, `ngay_tiep_nhan = NOW()`, `deadline_sla = NOW() + 5 ngày làm việc` (theo `BR-CALC-03` + `BR-SLA-04` + bảng `NGAY_LE`).
  3. Mức cảnh báo SLA khởi tạo = `BINH_THUONG` (xanh).
  4. Audit log bất biến (`BR-DATA-05`): mỗi thao tác Tiếp nhận đều INSERT vào `AUDIT_LOG`.
  5. Concurrency: 2 CB NV nhấn cùng lúc → optimistic locking; người sau nhận `ERR-TN-03`.
  6. Phân quyền dữ liệu theo đơn vị — Sở TP A không được tiếp nhận hồ sơ của Sở TP B.
- **Scope test:** UI button visibility theo state + vai trò + đơn vị → state transition `MOI → TIEP_NHAN` → tính `deadline_sla` (BR-CALC-03 + ngày lễ + cuối tuần) → set `nguoi_tiep_nhan_id` + `ngay_tiep_nhan` + `muc_do_canh_bao=BINH_THUONG` → ghi `AUDIT_LOG` → error handling (ERR-TN-01/02/03) → integration với FR-II-CROSS-01 → ghi chú tiếp nhận (`ghi_chu_tiep_nhan` optional).

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV ĐP mở chi tiết HD trạng thái `MOI` → nhấn "Tiếp nhận" → state chuyển `TIEP_NHAN`, deadline tính = NOW() + 5 ngày LV |
| **Happy Path 2** | CB NV ĐP nhấn "Tiếp nhận" với `ghi_chu_tiep_nhan` không nhập (NULL) → vẫn tiếp nhận thành công |
| **Happy Path 3** | CB NV TW (Cục) tiếp nhận hồ sơ thuộc Sở TP địa phương → cho phép (cấp trên thấy toàn quốc) |
| **Alternate Path 1** | Tiếp nhận khi tiếp giáp ngày lễ → deadline cộng đủ N ngày LV, bỏ qua ngày lễ |
| **Alternate Path 2** | Tiếp nhận vào thứ 6 chiều → deadline cộng nhảy qua T7/CN |
| **Alternate Path 3** | QTHT đổi cấu hình SLA `HOI_DAP` từ 5 → 7 ngày → tiếp nhận hồ sơ mới áp dụng N=7 |
| **Exception Path 1** | Hồ sơ đã ở trạng thái `TIEP_NHAN/DANG_XU_LY/...` → nút "Tiếp nhận" KHÔNG hiển thị (ERR-TN-01 chỉ phát sinh khi 2 user race-condition) |
| **Exception Path 2** | Hồ sơ đã bị xóa mềm (`is_deleted=1`) → vào URL trực tiếp → 404 hoặc ERR-TN-02 |
| **Exception Path 3** | 2 CB NV cùng nhấn "Tiếp nhận" cùng lúc → optimistic locking → người sau nhận ERR-TN-03 |
| **Exception Path 4** | CB NV Sở TP A vào URL hồ sơ Sở TP B → bị chặn (BR-AUTH-08), không thấy hoặc không bấm được |
| **Exception Path 5** | CB Phê duyệt / QTHT / Tư vấn viên xem chi tiết → không thấy nút "Tiếp nhận" |
| **Exception Path 6** | Mất kết nối khi đang nhấn Tiếp nhận → request fail → trạng thái KHÔNG thay đổi, không tạo audit log |

### Ambiguities & Assumptions (Q&A)

| ID | Câu hỏi | Assumption khi không có phản hồi |
|----|---------|----------------------------------|
| **Q1** | Trường `ghi_chu_tiep_nhan` có giới hạn độ dài tối đa không? Nếu có thì bao nhiêu ký tự? | **Assumption:** Áp dụng max 1.000 ký tự (chuẩn cho text note); test case BVA-01 dùng giá trị 1.000 và 1.001 để xác nhận. |
| **Q2** | Có hộp confirm dialog trước khi xác nhận tiếp nhận không, hay click 1 phát là done? | **Assumption:** Theo prototype không thấy modal confirm cho action "Tiếp nhận" (chỉ có cho Hủy/Phê duyệt) → test 1-click submit. Sẽ có toast "Đã tiếp nhận" sau khi thành công. |
| **Q3** | Khi tính `deadline_sla` rơi đúng vào ngày lễ thì hệ thống xử lý ra sao? Cộng thêm 1 ngày LV nữa hay giữ nguyên? | **Assumption:** Theo BR-CALC-03 + BR-SLA-04, ngày lễ KHÔNG được tính → deadline đẩy sang ngày LV kế tiếp. Test ALT-03 cover. |
| **Q4** | "Cùng đơn vị quản lý" trong guard SM-HOIDAP nghĩa là gì? Khớp `don_vi_id` hay khớp theo cây phân cấp? | **Assumption:** Khớp `don_vi_id` chính xác cho ngang cấp; cấp trên (TW) thấy tất cả qua BR-AUTH-04. Test AUTH-01..05 cover. |
| **Q5** | Có giới hạn rate-limit không (1 user spam click 100 lần)? | **Assumption:** Lần click thứ 2 sẽ disable button hoặc văng ERR-TN-01 do state đã đổi. Test EH-04 cover. |
| **Q6** | API inbound từ Cổng PLQG đẩy hồ sơ mới có tự động set `TIEP_NHAN` luôn không, hay vẫn dừng ở `MOI` chờ CB NV bấm? | **Assumption:** Vẫn dừng ở `MOI` (theo data dictionary HOI_DAP.trang_thai default='MOI'). Test ngoài scope FR-II-03 (đã cover ở FR-II-01 inbound API). |
| **Q7** | Khi đổi cấu hình SLA (UC108) ở thời điểm sau, có áp dụng lùi cho các HD đã tiếp nhận không? | **Assumption:** KHÔNG — chỉ áp dụng cho HD tiếp nhận sau thời điểm cấu hình. Test ALT-04 cover. |
| **Q8** | Format thời gian audit log là gì? UTC hay local time? | **Assumption:** Local time `dd/MM/yyyy HH:mm:ss` (Asia/Ho_Chi_Minh) — theo prototype timeline hiển thị `03/04/2026 10:30`. |

> Toàn bộ assumption trên được **đánh dấu giả định** và sẽ điều chỉnh sau khi PO/BA xác nhận. Test cases dưới đây dùng các giả định này làm cơ sở.

---

## BƯỚC 3 — DECOMPOSITION (PHÂN RÃ MODULE)

| Module | Tên | Mô tả | Dependencies |
|--------|-----|-------|--------------|
| **M1** | Hiển thị & Quyền của nút "Tiếp nhận" | Visibility của button theo state + vai trò + đơn vị | FR-II-01 (tạo HD), FR-I-* (Auth, Roles) |
| **M2** | State Transition `MOI → TIEP_NHAN` | Happy path: cập nhật trạng thái + người tiếp nhận + ngày tiếp nhận | M1, SM-HOIDAP |
| **M3** | Tính `deadline_sla` (BR-CALC-03) | Cộng N ngày LV theo cấu hình SLA, trừ T7/CN/lễ | UC108 (cấu hình SLA), bảng `NGAY_LE` |
| **M4** | Phân quyền dữ liệu (BR-AUTH-08) | Ngang cấp không thấy nhau, TW thấy toàn quốc | BR-AUTH-04, BR-AUTH-08 |
| **M5** | Error Handling (Race condition + Soft delete) | ERR-TN-01 / ERR-TN-02 / ERR-TN-03 | Optimistic locking layer |
| **M6** | Audit Log bất biến (BR-DATA-05) | INSERT vào AUDIT_LOG cho hành động `TIEP_NHAN` | Bảng AUDIT_LOG |
| **M7** | Integration & Post-conditions | UI re-render, kích hoạt FR-II-CROSS-01, mức cảnh báo `BINH_THUONG` | FR-II-CROSS-01, FR-II-06 |

---

## BƯỚC 4 — TRACEABILITY MATRIX & HIGH-LEVEL SCENARIOS

### Traceability Matrix (Module ↔ Requirements)

| Module | REQ ID | Mô tả yêu cầu | TC IDs |
|--------|--------|---------------|--------|
| M1 | REQ-03-01 | Nút "Tiếp nhận" chỉ hiện khi `trang_thai=MOI` | TC-001..005 |
| M1 | REQ-03-02 | Chỉ vai trò CB NV mới thấy nút | TC-006..008 |
| M2 | REQ-03-03 | Click → SET `TIEP_NHAN`, `nguoi_tiep_nhan_id=@user`, `ngay_tiep_nhan=NOW()` | TC-009..012 |
| M2 | REQ-03-04 | `ghi_chu_tiep_nhan` optional (≤1000 ký tự) | TC-013..015 |
| M3 | REQ-03-05 | `deadline_sla = ngay_tiep_nhan + 5 ngày LV` (BR-CALC-03) | TC-016..018 |
| M3 | REQ-03-06 | Bỏ qua T7/CN khi tính N ngày LV (BR-SLA-04) | TC-019..020 |
| M3 | REQ-03-07 | Bỏ qua ngày lễ trong bảng NGAY_LE | TC-021..022 |
| M3 | REQ-03-08 | Đọc cấu hình SLA hiện tại từ CAU_HINH_SLA (UC108) | TC-023 |
| M4 | REQ-03-09 | CB NV cùng đơn vị mới được tiếp nhận (BR-AUTH-08) | TC-024..025 |
| M4 | REQ-03-10 | CB NV TW thấy toàn quốc (BR-AUTH-04) | TC-026 |
| M4 | REQ-03-11 | Ngang cấp KHÔNG thấy nhau | TC-027 |
| M5 | REQ-03-12 | ERR-TN-01: trạng thái không phải `MOI` | TC-028..029 |
| M5 | REQ-03-13 | ERR-TN-02: hồ sơ đã xóa mềm | TC-030 |
| M5 | REQ-03-14 | ERR-TN-03: race condition (optimistic locking) | TC-031..032 |
| M6 | REQ-03-15 | Ghi AUDIT_LOG bất biến cho hành động `TIEP_NHAN` | TC-033..034 |
| M7 | REQ-03-16 | Sau tiếp nhận: ẩn nút "Tiếp nhận", hiện nút "Phân công/Soạn phản hồi" | TC-035..036 |
| M7 | REQ-03-17 | `muc_do_canh_bao` khởi tạo = `BINH_THUONG` (xanh) | TC-037 |
| M7 | REQ-03-18 | Hồ sơ vào danh sách giám sát của FR-II-CROSS-01 (job 30 phút) | TC-038 |

### High-Level Test Scenarios

1. **Visibility (M1):** Verify button matrix theo cross product `{state} × {role} × {don_vi}`.
2. **Happy Path (M2):** Smoke 1-click tiếp nhận với ghi chú đầy đủ / NULL / boundary 1000 ký tự.
3. **SLA Calc (M3):** BVA + state-transition cho deadline với corner cases T7/CN/lễ Tết.
4. **Authorization (M4):** Negative test cho ngang cấp + positive cho cấp trên.
5. **Concurrency (M5):** Race condition giả lập 2 user open cùng URL + nhấn cùng lúc.
6. **Soft delete (M5):** URL trực tiếp tới hồ sơ đã xóa mềm.
7. **Audit (M6):** Verify INSERT-only + nội dung old→new.
8. **Post-conditions (M7):** Verify UI re-render + kích hoạt FR-II-CROSS-01.

---

## BƯỚC 5 — RBT & TC GENERATION (RISK ASSESSMENT)

### Đánh giá Risk Level

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| **M1 — Button visibility** | 🔴 **High** | Sai logic visibility = leak thao tác trái quyền |
| **M2 — State transition** | 🔴 **High** | Sai state = phá vỡ workflow toàn nhóm II |
| **M3 — SLA calc** | 🔴 **High** | Sai 1 ngày = sai toàn bộ cảnh báo SLA, ảnh hưởng KPI |
| **M4 — Authorization** | 🔴 **High** | Vi phạm BR-AUTH-08 = lộ dữ liệu nội bộ giữa các đơn vị |
| **M5 — Error handling** | 🟠 **Medium** | Race condition hiếm gặp nhưng phải handle đúng |
| **M6 — Audit log** | 🟠 **Medium** | Bắt buộc cho compliance, nhưng không trực tiếp ảnh hưởng nghiệp vụ |
| **M7 — Post-conditions** | 🟠 **Medium** | Lỗi UI có thể workaround bằng F5 |

### Kỹ thuật áp dụng

- **Equivalence Partitioning:** Vai trò user, trạng thái HD, đơn vị
- **Boundary Value Analysis:** Độ dài `ghi_chu_tiep_nhan` (0/1/999/1000/1001), số ngày SLA
- **Decision Table:** Cross product `{state, role, don_vi}` → button visibility / behavior
- **State Transition:** SM-HOIDAP transitions từ `MOI`

---

## BƯỚC 6 — TEMPLATE MAPPING (BẢNG TEST CASES)

> **Quy ước:** TC ID format `FR_II_03_TC_XXX`. Test Steps & Expected Result đánh số, dùng `<br>` xuống dòng. Test Data cụ thể, không placeholder.

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|---|---|---|---|---|---|---|---|---|
| FR_II_03_TC_001 | M1 — Button Visibility | High | Hiển thị nút "Tiếp nhận" khi HD đang ở trạng thái MOI | 1. CB NV ĐP đăng nhập (Sở TP Hà Nội)<br>2. Tồn tại HD `HD-20260419-001` thuộc Sở TP Hà Nội, trạng thái = `MOI` | 1. Vào màn DS hỏi đáp<br>2. Click vào hàng `HD-20260419-001` để mở SCR-II-02<br>3. Quan sát action-bar | 1. Mở thành công SCR-II-02<br>2. Action-bar hiển thị nút **[Tiếp nhận]** (primary, enabled)<br>3. Stepper bước "Mới" highlight active, các bước sau xám<br>4. Badge trạng thái = "🔵 Mới" | Critical | username=`canbo.hanoi@bttp.gov.vn`<br>HD ID=`HD-20260419-001` |
| FR_II_03_TC_002 | M1 | High | KHÔNG hiển thị nút "Tiếp nhận" khi HD đã ở trạng thái TIEP_NHAN | CB NV ĐP đăng nhập, HD `HD-20260419-002` đã được tiếp nhận trước đó (trạng thái=TIEP_NHAN) | 1. Mở SCR-II-02 cho HD-20260419-002<br>2. Quan sát action-bar | 1. Action-bar **không hiển thị** nút "Tiếp nhận"<br>2. Hiển thị nút "Phân công" (primary) + "Cập nhật thời hạn" (secondary)<br>3. Stepper bước "Tiếp nhận" có dấu ✓ | Critical | HD ID=`HD-20260419-002` |
| FR_II_03_TC_003 | M1 | High | KHÔNG hiển thị nút "Tiếp nhận" khi HD ở trạng thái DANG_XU_LY | HD `HD-20260419-003` trạng thái=DANG_XU_LY | 1. Mở chi tiết HD-20260419-003 | 1. Action-bar không có nút "Tiếp nhận"<br>2. Hiển thị "Soạn phản hồi" (primary) | High | HD ID=`HD-20260419-003` |
| FR_II_03_TC_004 | M1 | High | KHÔNG hiển thị nút "Tiếp nhận" khi HD ở trạng thái CHO_PHE_DUYET / DA_DUYET / CONG_KHAI / HOAN_THANH / HUY | Lần lượt 5 HD ở 5 trạng thái: CHO_PHE_DUYET, DA_DUYET, CONG_KHAI, HOAN_THANH, HUY | 1. Lặp mở từng HD<br>2. Quan sát action-bar | Cả 5 lần đều **không** hiển thị nút "Tiếp nhận" | High | HD IDs: `HD-...-004` đến `HD-...-008` |
| FR_II_03_TC_005 | M1 | High | Nút "Tiếp nhận" disable / ẩn khi HD đã bị xóa mềm | HD `HD-20260419-009` có `is_deleted=1` (đã xóa) | 1. Truy cập trực tiếp URL `/hoi-dap/HD-20260419-009` | 1. Hệ thống trả về trang lỗi 404 hoặc thông báo `ERR-TN-02` "Hỏi đáp không tồn tại hoặc đã bị xóa"<br>2. KHÔNG hiển thị nút "Tiếp nhận" | High | HD ID=`HD-20260419-009`, is_deleted=1 |
| FR_II_03_TC_006 | M1 | High | CB Phê duyệt KHÔNG thấy nút "Tiếp nhận" | CB PD đăng nhập (Cục BTTP), HD MOI thuộc đơn vị | 1. Mở SCR-II-02 với role=CB PD | Action-bar KHÔNG có nút "Tiếp nhận" (chỉ có nút Phê duyệt khi state=CHO_PHE_DUYET) | Critical | username=`canbo.pheduyet@bttp.gov.vn` |
| FR_II_03_TC_007 | M1 | High | Tư vấn viên / Chuyên gia KHÔNG thấy nút "Tiếp nhận" | Tư vấn viên đăng nhập, HD MOI | 1. Mở chi tiết HD | KHÔNG có nút "Tiếp nhận" | High | username=`tvv.lao_dong@expert.vn` |
| FR_II_03_TC_008 | M1 | High | QTHT / Doanh nghiệp KHÔNG thấy nút "Tiếp nhận" | QTHT hoặc DN đăng nhập | 1. Lần lượt mở chi tiết HD ở trạng thái MOI | Cả 2 vai trò KHÔNG thấy nút "Tiếp nhận" | High | usernames: `admin@system`, `dn@saomai.vn` |
| FR_II_03_TC_009 | M2 — State Transition | High | Happy path — Tiếp nhận thành công, state chuyển MOI → TIEP_NHAN | CB NV ĐP đăng nhập (Sở TP Hà Nội); HD `HD-20260419-010` thuộc Sở TP Hà Nội, trạng thái=MOI; thời điểm hiện tại = 19/04/2026 09:00 (Chủ Nhật → giả lập là Thứ 2 cho test reproducible: 20/04/2026 09:00) | 1. Mở chi tiết HD-20260419-010<br>2. Click nút **[Tiếp nhận]**<br>3. Quan sát toast + UI re-render | 1. Toast "Đã tiếp nhận hồ sơ thành công" hiện trong 3s<br>2. Badge trạng thái đổi từ "🔵 Mới" → "🟢 Tiếp nhận"<br>3. Stepper bước "Tiếp nhận" highlight ✓<br>4. Accordion "Thông tin xử lý & Phê duyệt" tự cập nhật:<br>   • Ngày tiếp nhận = `20/04/2026 09:00`<br>   • Người tiếp nhận = `Nguyễn Thị Hương — CB NV Sở TP Hà Nội`<br>   • Thời hạn xử lý = `27/04/2026` (= 20/04 + 5 ngày LV)<br>5. DB: `HOI_DAP.trang_thai='TIEP_NHAN'`, `nguoi_tiep_nhan_id=<id_huong>`, `ngay_tiep_nhan='2026-04-20 09:00:00'`, `deadline='2026-04-27 23:59:59'`, `muc_do_canh_bao='BINH_THUONG'` | Critical | HD=`HD-20260419-010`<br>user=`huong.nguyen@hanoi.gov.vn` |
| FR_II_03_TC_010 | M2 | High | Tiếp nhận thành công khi `ghi_chu_tiep_nhan` để TRỐNG (NULL) | Như TC-009; HD `HD-20260419-011` | 1. Mở chi tiết HD<br>2. KHÔNG nhập ghi chú tiếp nhận<br>3. Click [Tiếp nhận] | 1. Tiếp nhận thành công như TC-009<br>2. DB: `ghi_chu_tiep_nhan IS NULL` | High | ghi_chu = (để trống) |
| FR_II_03_TC_011 | M2 | High | Tiếp nhận với ghi chú có nội dung văn bản tiếng Việt có dấu | HD `HD-20260419-012` MOI | 1. Mở HD<br>2. Nhập ghi chú: `Hồ sơ ưu tiên — DN trọng điểm, cần phản hồi sớm trong 3 ngày LV. Liên hệ chuyên gia Lao động.`<br>3. Click [Tiếp nhận] | 1. Thành công<br>2. DB: `ghi_chu_tiep_nhan` lưu nguyên văn UTF-8 không sai dấu | High | ghi_chu = chuỗi 95 ký tự có dấu |
| FR_II_03_TC_012 | M2 | High | CB NV TW (Cục BTTP) tiếp nhận hồ sơ thuộc Sở TP địa phương | CB NV Cục BTTP đăng nhập; HD `HD-20260419-013` thuộc Sở TP TP.HCM, trạng thái=MOI | 1. Mở HD-20260419-013<br>2. Click [Tiếp nhận] | 1. Cho phép tiếp nhận thành công (BR-AUTH-04: cấp trên thấy + thao tác toàn quốc)<br>2. `nguoi_tiep_nhan_id` = ID CB Cục, không phải CB Sở | High | user=`tw.canbo@bttp.gov.vn`<br>HD=`HD-20260419-013` (đơn vị TPHCM) |
| FR_II_03_TC_013 | M2 — Input Boundary | Medium | BVA — `ghi_chu_tiep_nhan` đúng 1.000 ký tự (max) | HD MOI | 1. Mở HD<br>2. Nhập đúng 1.000 ký tự (chuỗi `'a'.repeat(1000)`)<br>3. Click [Tiếp nhận] | Tiếp nhận thành công, DB lưu đủ 1.000 ký tự | Medium | ghi_chu = 1.000 × 'a' |
| FR_II_03_TC_014 | M2 | Medium | BVA — `ghi_chu_tiep_nhan` 1.001 ký tự (vượt max) | HD MOI | 1. Nhập 1.001 ký tự<br>2. Click [Tiếp nhận] | 1. Hệ thống chặn submit<br>2. Hiện inline error "Ghi chú tối đa 1.000 ký tự"<br>3. State KHÔNG thay đổi | Medium | ghi_chu = 1.001 × 'a' |
| FR_II_03_TC_015 | M2 | Low | Ghi chú có ký tự đặc biệt / emoji / HTML injection | HD MOI | 1. Nhập: `<script>alert(1)</script> 🚀 — "Test'inject"`<br>2. Click [Tiếp nhận] | 1. Tiếp nhận thành công<br>2. DB lưu raw text (không thực thi script)<br>3. UI hiển thị escape `&lt;script&gt;...` không trigger XSS | High | ghi_chu chứa `<script>...` |
| FR_II_03_TC_016 | M3 — SLA Calc | High | Tính deadline ngày LV chuẩn — Tiếp nhận Thứ 2 → deadline Thứ 2 tuần sau | HD MOI; system clock = `Thứ 2, 20/04/2026 09:00` (giả lập); cấu hình SLA `HOI_DAP=5 ngày LV`; KHÔNG có ngày lễ trong khoảng 20→27/04 | 1. Click [Tiếp nhận] | DB: `deadline = 2026-04-27 23:59:59` (T2 tuần sau, đúng 5 ngày LV: T3-T4-T5-T6-T2) | Critical | clock=20/04/2026 09:00 |
| FR_II_03_TC_017 | M3 | High | Tính deadline khi tiếp nhận Thứ 5 → deadline phải nhảy qua T7+CN | clock = `Thứ 5, 23/04/2026 14:00`; không có ngày lễ | 1. Click [Tiếp nhận] | DB: `deadline = 2026-04-30 23:59:59` (T5 tuần sau)<br>(T6 24/4 + T2 27/4 + T3 28/4 + T4 29/4 + T5 30/4 = 5 ngày LV) | Critical | clock=23/04/2026 14:00 |
| FR_II_03_TC_018 | M3 | High | Tiếp nhận chiều Thứ 6 muộn (16:30) — vẫn tính đủ 5 ngày LV bắt đầu Thứ 2 sau | clock = `Thứ 6, 24/04/2026 16:30`; không có ngày lễ | 1. Click [Tiếp nhận] | DB: `deadline = 2026-05-04 23:59:59` (T2 tuần sau nữa = T2 04/05)<br>(T2 27/4 + T3 28/4 + T4 29/4 + T5 30/4 + T2 04/5 = 5; T6 01/5 là Quốc tế Lao động — bỏ qua) | Critical | clock=24/04/2026 16:30 |
| FR_II_03_TC_019 | M3 | High | Tiếp nhận Thứ 7 / Chủ Nhật vẫn được phép, deadline tính từ T2 kế tiếp | clock = `Thứ 7, 25/04/2026 10:00` (giả định CB NV trực cuối tuần) | 1. Click [Tiếp nhận] | 1. Tiếp nhận thành công, `ngay_tiep_nhan='2026-04-25 10:00'`<br>2. `deadline` tính N ngày LV bắt đầu từ `ngay_tiep_nhan` (T7 không tính LV) → deadline=`2026-05-04 23:59:59` (T2 04/05; T6 01/5 là lễ) | High | clock=25/04/2026 10:00 |
| FR_II_03_TC_020 | M3 | High | Edge — tiếp nhận đúng 23:59 Thứ 6 → deadline tính từ T2 | clock = `Thứ 6, 24/04/2026 23:59` | 1. Click [Tiếp nhận] | `ngay_tiep_nhan='2026-04-24 23:59:00'`, `deadline='2026-05-04 23:59:59'` (giống TC-018) | Medium | clock=24/04/2026 23:59 |
| FR_II_03_TC_021 | M3 — Holidays | High | Tính deadline xuyên ngày lễ — bỏ qua Quốc tế Lao động 01/05 | clock = `T2, 27/04/2026 09:00`; bảng `NGAY_LE` có entry `2026-05-01, 'NGAY_LE', 'Quốc tế Lao động'` | 1. Click [Tiếp nhận] | DB: `deadline = 2026-05-05 23:59:59` (T3 05/5)<br>5 ngày LV: T3 28/4, T4 29/4, T5 30/4, T2 04/5, T3 05/5 (bỏ T6 01/5 = lễ + T7 02/5 + CN 03/5) | Critical | clock=27/04/2026 09:00<br>NGAY_LE: 2026-05-01 |
| FR_II_03_TC_022 | M3 | High | Tính deadline khi gặp NGHI_BU + lễ liên tiếp (Tết) | clock = `T2, 26/01/2026 09:00`; NGAY_LE: `29/01-04/02/2026` (Tết Bính Ngọ — 7 ngày nghỉ) | 1. Click [Tiếp nhận] | DB: `deadline = 2026-02-12 23:59:59` (đúng 5 ngày LV sau Tết)<br>(T3 27/1, T4 28/1 + nghỉ Tết 29/1-4/2 + T5 5/2, T6 6/2, T2 9/2... thực tế đếm: 27/1, 28/1, 5/2, 6/2, 9/2 → deadline=09/02 nếu chỉ 5 LV. Lưu ý: cần verify lại cấu hình NGAY_LE thực tế của QTHT) | Critical | clock=26/01/2026<br>NGAY_LE Tết 29/1-04/2 |
| FR_II_03_TC_023 | M3 — Config Read | High | QTHT đổi cấu hình SLA HOI_DAP từ 5 → 7 ngày LV — tiếp nhận sau cấu hình áp dụng N=7 | QTHT vào UC108 SCR-VIII-06 update `CAU_HINH_SLA[HOI_DAP].thoi_han_ngay = 7`; sau đó CB NV tiếp nhận HD MOI mới tại T2 27/04/2026 09:00 | 1. (QTHT) Đổi cấu hình → save<br>2. (CB NV) Tiếp nhận HD-20260419-014 | DB: `deadline = 2026-05-07 23:59:59` (= 27/4 + 7 LV, tránh 01/5)<br>(T3 28/4, T4 29/4, T5 30/4, T2 04/5, T3 05/5, T4 06/5, T5 07/5) | High | new SLA=7 ngày |
| FR_II_03_TC_024 | M4 — Authorization | High | CB NV Sở TP A KHÔNG được tiếp nhận hồ sơ Sở TP B (ngang cấp) | CB NV Sở TP Hà Nội đăng nhập; HD `HD-20260419-015` thuộc Sở TP TP.HCM, trạng thái=MOI | 1. Vào DS hỏi đáp với filter "Tất cả đơn vị" | 1. HD-20260419-015 KHÔNG xuất hiện trong DS<br>2. Truy cập trực tiếp URL `/hoi-dap/HD-20260419-015` → trang 403 "Bạn không có quyền truy cập hồ sơ này" hoặc 404<br>3. Không thể nhấn nút "Tiếp nhận" | Critical | user=Sở TP Hà Nội<br>HD=Sở TP TP.HCM |
| FR_II_03_TC_025 | M4 | High | CB NV Bộ Ngành KHÔNG thấy hồ sơ địa phương trực thuộc Bộ khác | CB NV Bộ Tư pháp; HD thuộc Bộ Y tế | Truy cập URL HD | 403/404, không có nút Tiếp nhận | High | cross-Bộ |
| FR_II_03_TC_026 | M4 | High | CB NV TW (Cục BTTP) thấy + tiếp nhận được TẤT CẢ hồ sơ toàn quốc | CB Cục đăng nhập; HD thuộc Sở TP Đà Nẵng MOI | 1. Vào DS HD<br>2. Filter đơn vị = "Sở TP Đà Nẵng"<br>3. Mở HD<br>4. Click [Tiếp nhận] | 1. HD hiển thị trong DS<br>2. Mở thành công SCR-II-02<br>3. Tiếp nhận thành công, `nguoi_tiep_nhan_id` = ID CB Cục | High | user=Cục BTTP TW |
| FR_II_03_TC_027 | M4 | High | Khi user thuộc đơn vị bị disable (`don_vi.is_active=0`) — KHÔNG được tiếp nhận | CB NV thuộc đơn vị "Sở TP X" đã bị QTHT khóa (is_active=0) | Đăng nhập + truy cập HD | Hệ thống chặn ngay từ login hoặc khi mở HD trả về 403 | Medium | user inactive |
| FR_II_03_TC_028 | M5 — Error Handling | High | ERR-TN-01 — Race khi user A vừa tiếp nhận, user B vẫn còn nhìn HD ở trạng thái MOI và bấm Tiếp nhận | 2 CB NV cùng đơn vị Sở TP HN cùng mở HD-20260419-016 (state=MOI) ở 2 tab/trình duyệt | 1. (User A) Click [Tiếp nhận] → thành công<br>2. (User B) Sau 30s, không refresh, click [Tiếp nhận] | 1. (B) Hệ thống trả ERR-TN-01<br>2. Toast/Modal hiển thị: "Hỏi đáp đã được tiếp nhận bởi {tên User A}"<br>3. UI auto-refresh trang chi tiết → hiển thị state mới `TIEP_NHAN`, ẩn nút "Tiếp nhận" | Critical | 2 user, optimistic locking |
| FR_II_03_TC_029 | M5 | High | ERR-TN-01 — Khi gọi API trực tiếp (Postman) với HD đã bị tiếp nhận | API token CB NV hợp lệ; HD `HD-20260419-017` đã có `trang_thai=TIEP_NHAN` | POST `/api/hoi-dap/HD-20260419-017/tiep-nhan` | HTTP 409 Conflict, body: `{ "code":"ERR-TN-01", "message":"Hỏi đáp đã được tiếp nhận bởi <name>" }` | High | direct API call |
| FR_II_03_TC_030 | M5 | High | ERR-TN-02 — Tiếp nhận hồ sơ đã xóa mềm | HD `HD-20260419-018` `is_deleted=1` (đã xóa từ FR-II-01) | API: POST `/api/hoi-dap/HD-20260419-018/tiep-nhan` | HTTP 404 hoặc 410 Gone, body: `{"code":"ERR-TN-02","message":"Hỏi đáp không tồn tại hoặc đã bị xóa"}` | High | soft-deleted HD |
| FR_II_03_TC_031 | M5 — Concurrency | High | ERR-TN-03 — 2 request đồng thời (race trong < 100ms) | 2 CB NV cùng nhấn [Tiếp nhận] cùng lúc với HD `HD-20260419-019` MOI; dùng load test tool gửi 2 POST song song | Gửi 2 POST `/api/hoi-dap/HD-20260419-019/tiep-nhan` đồng thời | 1. Đúng 1 request thành công (200 OK), DB cập nhật<br>2. Request còn lại trả 409, body: `{"code":"ERR-TN-03","message":"Bản ghi đã được tiếp nhận bởi người khác"}`<br>3. Audit log có ĐÚNG 1 entry TIEP_NHAN | Critical | 2 concurrent POST |
| FR_II_03_TC_032 | M5 | High | Optimistic locking — version check | Trong DB schema có cột `version` trên `HOI_DAP`; user A load HD (version=5), user B load HD (version=5), A submit thành công (version=6), B submit | 1. (B) submit với version=5 | HTTP 409 ERR-TN-03; DB không thay đổi | High | version=5,5,6 |
| FR_II_03_TC_033 | M6 — Audit | Medium | Audit log INSERT đầy đủ thông tin sau khi tiếp nhận | Như TC-009 | Sau khi tiếp nhận thành công, query `SELECT * FROM AUDIT_LOG WHERE entity='HOI_DAP' AND entity_id='HD-20260419-010' ORDER BY thoi_gian DESC LIMIT 1` | Trả về 1 row:<br>• `hanh_dong = 'TIEP_NHAN'`<br>• `nguoi_thao_tac_id = <id_huong>`<br>• `thoi_gian` ≈ NOW() (sai số <2s)<br>• `gia_tri_cu = '{"trang_thai":"MOI"}'`<br>• `gia_tri_moi = '{"trang_thai":"TIEP_NHAN","nguoi_tiep_nhan_id":<id_huong>,"deadline":"2026-04-27"}'`<br>• `ip_address`, `user_agent` không null | High | DB query AUDIT_LOG |
| FR_II_03_TC_034 | M6 | Medium | Audit log bất biến — không thể UPDATE/DELETE entry đã ghi | Đăng nhập với SQL admin có quyền cao nhất; entry audit từ TC-033 | Thử `DELETE FROM AUDIT_LOG WHERE id=<id>` và `UPDATE AUDIT_LOG SET hanh_dong='X' WHERE id=<id>` | 1. Cả 2 query đều fail (trigger chặn / role thiếu quyền)<br>2. Hoặc: được ghi nhưng entry "tampered" được audit lại | Medium | DB direct SQL |
| FR_II_03_TC_035 | M7 — Post-conditions UI | Medium | Sau tiếp nhận — action-bar re-render: ẩn "Tiếp nhận", hiện "Phân công" + "Soạn phản hồi" + "Hủy yêu cầu" tắt | Như TC-009 | Sau toast thành công | 1. Action-bar mới có:<br>   • [Phân công] (primary, enabled)<br>   • [Cập nhật thời hạn] (secondary)<br>   • [Hủy yêu cầu] không còn (vì state=TIEP_NHAN, không phải MOI)<br>2. Nút [Tiếp nhận] biến mất<br>3. Stepper bước "Tiếp nhận" highlight ✓, bước "Đang xử lý" highlight active | High | UI verify |
| FR_II_03_TC_036 | M7 | Medium | Sau tiếp nhận — Accordion "Thông tin xử lý & Phê duyệt" auto-fill các field mới | Như TC-009 | Quan sát accordion sau khi tiếp nhận | Các field tự điền:<br>• Ngày tiếp nhận: 20/04/2026 09:00<br>• Người tiếp nhận: Nguyễn Thị Hương — CB NV Sở TP Hà Nội<br>• Thời hạn xử lý: 27/04/2026 (badge SLA xanh "🟢 Còn 5 ngày") | Medium | UI verify accordion |
| FR_II_03_TC_037 | M7 | Medium | `muc_do_canh_bao` khởi tạo = `BINH_THUONG` (xanh) — không gửi cảnh báo SLA tại thời điểm tiếp nhận | Như TC-009; subscribe inbox in-app + email mailhog của CB NV | Quan sát ngay sau tiếp nhận | 1. DB: `muc_do_canh_bao = 'BINH_THUONG'`<br>2. Badge SLA trên UI = xanh "🟢 Còn 5 ngày"<br>3. Inbox in-app + email: KHÔNG có notification SLA mới (chỉ có sau khi job FR-II-CROSS-01 chạy và phát hiện vượt ngưỡng) | High | UI + inbox + mailhog |
| FR_II_03_TC_038 | M7 — Integration | Medium | Hồ sơ vừa tiếp nhận xuất hiện trong query của tác vụ FR-II-CROSS-01 sau ≤ 30 phút | TC-009 hoàn tất | Sau ≥30 phút, kiểm tra log/result của job FR-II-CROSS-01 | Job log có entry kiểm tra HD-20260419-010 với `% time used ≈ 0%`, mức = `BINH_THUONG` (không thay đổi). Nếu giả lập deadline đã quá 50% → mức chuyển sang `SAP_HET_HAN` và gửi notification | Medium | wait 30 min job |

---

## Tổng kết

- **Tổng số TC:** 38
- **Phân bổ Risk:**
  - 🔴 High (Critical/High Priority): 26 TCs
  - 🟠 Medium: 11 TCs
  - 🟢 Low: 1 TC
- **Coverage Module:** M1 (8) · M2 (7) · M3 (8) · M4 (4) · M5 (5) · M6 (2) · M7 (4)
- **Coverage Requirement:** 18/18 REQ — 100%
- **Ambiguities flagged:** 8 câu hỏi (Q1-Q8) đã đánh dấu giả định, cần PO/BA xác nhận để chốt logic.

### Khuyến nghị thực thi

1. **Ưu tiên P0:** TC-001, TC-002, TC-009, TC-016, TC-024, TC-026, TC-028, TC-031 — smoke test cho các luồng High Risk.
2. **Cần data setup:** TC-021/022 (NGAY_LE), TC-027 (đơn vị inactive), TC-031 (load test tool), TC-038 (chờ job 30 phút).
3. **Phụ thuộc trước khi chạy:** FR-II-01 phải có HD ở trạng thái MOI; UC108 cần seed `CAU_HINH_SLA[HOI_DAP].thoi_han_ngay=5`; bảng NGAY_LE cần seed lễ Tết 2026.
4. **Tự động hóa:** TC-016..023 + TC-028..032 nên ưu tiên automation vì cần manipulate clock/concurrency — manual khó reproduce.

---

> Bộ TC này được sinh theo workflow `/generate_manual_testcases_rbt` (Mode FULL RBT 6 bước) trong skill `rbt_manual_testing`. Nguồn: SRS NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`.
