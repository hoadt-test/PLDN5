# Test Cases — FR-IV-CROSS-01: Tổng hợp điểm đánh giá TVV

> **Framework:** AI-RBT (Risk-Based Testing) — Mode FULL RBT 6 bước.
> **Generated:** 2026-04-20
> **Nguồn SRS:** NotebookLM — notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`.

---

## Bước 1 — Bối cảnh (Context)

| Mục | Nội dung |
|---|---|
| Dự án | Hệ thống Hỗ trợ Pháp lý Doanh nghiệp (LuatDN5) |
| FR ID | **FR-IV-CROSS-01** — Tổng hợp điểm đánh giá TVV |
| Loại | **Cross-cutting / Background job** — tiến trình chạy ngầm |
| Priority / Stability | Essential / High |
| Trigger | Sau khi 1 bản ghi `DANH_GIA_TU_VAN_VIEN` được tạo thành công (qua FR-IV-09) |
| Processing | (1) Tính `AVG(diem)` trên toàn bộ `DANH_GIA_TU_VAN_VIEN.tu_van_vien_id = X`; (2) Cập nhật `TU_VAN_VIEN.diem_danh_gia_tb` của TVV đó |
| Acceptance | Given đánh giá mới được ghi nhận · When xử lý · Then `diem_danh_gia_tb` được cập nhật tự động |
| Business rule | **BR-CALC-06** — Điểm TB TVV = `AVG(diem)` từ tất cả `DANH_GIA_TU_VAN_VIEN` của TVV đó |
| FR trigger | **FR-IV-09** (UC47) — form Đánh giá TVV tại SCR-IV-03 tab "Đánh giá": 3 tiêu chí `diem_chuyen_mon` / `diem_thai_do` / `diem_thoi_gian` (0-10), `diem_tong` = AVG(3 điểm) |
| UI nơi quan sát kết quả | SCR-IV-01 (danh sách — cột "Điểm đánh giá"), SCR-IV-03 header ("Đánh giá: X.X/10 (N đánh giá)"), tab Đánh giá (số lớn điểm tổng hợp) |
| Actor tạo đánh giá | CB NV (cán bộ nghiệp vụ), CB PD (cán bộ phê duyệt), DN (doanh nghiệp) |
| Prototype tham chiếu | `input/prototype/tu-van-vien/danh-sach.html`, `input/prototype/tu-van-vien/chi-tiet.html` |
| Môi trường | `http://103.172.236.130:3000/` (APP), `http://103.172.236.130:8025/` (MailHog), OTP mặc định `666666` |

---

## Bước 2 — Phân tích yêu cầu (Ambiguities + Q&A)

### 2.1 Luồng nghiệp vụ

**Happy Path (HP):**
1. User (CB/DN) mở SCR-IV-03 (chi tiết TVV) → tab "Đánh giá"
2. Nhập 3 điểm (Chuyên môn / Thái độ / Đúng hạn) trong [0–10] + nhận xét (≤5000 ký tự)
3. Hệ thống tự tính `diem_tong = AVG(3 điểm)` → hiển thị preview (không bắt buộc UI)
4. Click "Gửi đánh giá" → backend INSERT `DANH_GIA_TU_VAN_VIEN`
5. **Trigger FR-IV-CROSS-01 (cross-cutting):** tính lại `AVG(diem)` toàn bộ đánh giá của TVV → UPDATE `TU_VAN_VIEN.diem_danh_gia_tb`
6. UI tab Đánh giá refresh: điểm tổng hợp mới = AVG toàn bộ đánh giá
7. Header SCR-IV-03 "Đánh giá: X.X/10 (N đánh giá)" cập nhật
8. SCR-IV-01 (danh sách TVV) cột "Điểm đánh giá" cập nhật

**Alternate Paths:**
- AP-01: TVV chưa có đánh giá nào (N=0) → tạo đánh giá đầu tiên → `diem_danh_gia_tb` = `diem_tong` của lượt đó
- AP-02: Đã có ≥1 đánh giá → tạo thêm → `diem_danh_gia_tb` = AVG của tập mới
- AP-03: Nhiều người đánh giá cùng 1 TVV → hiển thị AVG + list đầy đủ (Acceptance #3)

**Exception Paths:**
- EP-01: Điểm ngoài [0–10] → `ERR-DG-01` — "Điểm đánh giá phải từ 0 đến 10" → **KHÔNG** trigger cross-cutting
- EP-02: `tvv_id` không tồn tại → `ERR-DG-02` — "TVV không tồn tại" → **KHÔNG** trigger
- EP-03: User không có quyền → redirect/403 → **KHÔNG** trigger
- EP-04: DB error trong bước UPDATE `TU_VAN_VIEN` → đánh giá ĐÃ lưu nhưng `diem_danh_gia_tb` chưa refresh → cần rollback hoặc retry (spec SRS không định nghĩa rõ)
- EP-05: Xoá đánh giá (nếu có chức năng) → cần tính lại `diem_danh_gia_tb` không? (spec không đề cập — ambiguity)

### 2.2 Danh sách Ambiguities — Q&A

| # | Câu hỏi | Ngữ cảnh | Assumption tạm | Ưu tiên |
|---|---|---|---|---|
| **Q1** | Công thức chính xác cho `diem_danh_gia_tb`: dùng `AVG(diem)` (điểm tổng của từng lượt đánh giá) hay `AVG` của điểm thành phần? | SRS nói BR-CALC-06 = `AVG(diem)` từ bảng `DANH_GIA_TU_VAN_VIEN`. Field `diem` = điểm tổng = `AVG(3 điểm thành phần)` → có thể hiểu hệ thống AVG 2 lần | **Assume:** `diem_danh_gia_tb` = `AVG(diem)` trong đó `diem` = điểm tổng từng lượt (đã được hệ thống tự tính = AVG 3 tiêu chí) | HIGH |
| **Q2** | Cập nhật có synchronous (ngay trong transaction INSERT) hay eventual (qua job ngầm có độ trễ)? | SRS nói "Tự động cập nhật … ngay sau khi tạo bản ghi" nhưng là cross-cutting | **Assume:** synchronous — UI refresh thấy ngay khi reload trong cùng request/next call | HIGH |
| **Q3** | Làm tròn: giữ bao nhiêu chữ số thập phân? UI prototype hiển thị "8.5/10" (1 chữ số) | Spec chỉ nói thang 0–10. Column DB `number` BETWEEN 0 AND 10 | **Assume:** giữ 1 chữ số thập phân trên UI, DB lưu đầy đủ độ chính xác | MEDIUM |
| **Q4** | Khi điểm ngoài 0–10 → ERR-DG-01 ở client hay server? | Validation có thể hai tầng | **Assume:** cả 2 — UI disable nút Gửi, server cũng reject | MEDIUM |
| **Q5** | Một DN có thể đánh giá cùng 1 TVV nhiều lần không? (ví dụ: 2 vụ việc khác nhau) | Spec: field `vu_viec_id` là NULL-able — ngụ ý có thể đánh giá không gắn vụ việc | **Assume:** Có — mỗi lượt là 1 record, AVG bao gồm tất cả | MEDIUM |
| **Q6** | Xoá / sửa đánh giá có trigger tính lại `diem_danh_gia_tb`? | Spec chỉ nói trigger khi "tạo bản ghi đánh giá mới" | **Assume:** Chỉ INSERT trigger; UPDATE/DELETE nếu có là out-of-scope cho FR-IV-CROSS-01 v1 | LOW |
| **Q7** | Số lượng đánh giá lớn (ví dụ 10.000 records cho 1 TVV) — có cần cache/pagination job không? | SRS: Volume 3.000 records/năm, growth 10%/năm — nhỏ | **Assume:** Không, query AVG trực tiếp đủ cho v1 | LOW |
| **Q8** | Đơn vị sở hữu (tenancy): TVV thuộc đơn vị A, đánh giá từ cán bộ đơn vị B thì có tính vào AVG? | `DANH_GIA_TU_VAN_VIEN.don_vi_id` = đơn vị sở hữu đánh giá; `TU_VAN_VIEN.don_vi_id` = đơn vị sở hữu TVV | **Assume:** Tính AVG toàn bộ đánh giá của TVV bất kể `don_vi_id` của đánh giá (filter theo `tu_van_vien_id` thuần) | MEDIUM |
| **Q9** | Khi TVV ở trạng thái `TAM_DUNG` / `VO_HIEU_HOA` — còn cho đánh giá mới không? | FR-IV-09 KHÔNG chặn theo trạng thái TVV, chỉ check `ERR-DG-02` TVV không tồn tại | **Assume:** Vẫn cho đánh giá; `diem_danh_gia_tb` vẫn cập nhật | LOW |
| **Q10** | Audit log (BR-DATA-05) ghi ở đâu: chỉ INSERT đánh giá, hay cả UPDATE `diem_danh_gia_tb`? | Spec nói "ghi nhật ký thao tác" ở bước 6 của FR-IV-09 | **Assume:** Log cả 2: INSERT đánh giá + UPDATE TVV | MEDIUM |

> ⚠️ Các TC phía dưới dựa trên **assumption** trong Q1–Q10. Nếu user/PO/BA trả lời khác, một số TC cần điều chỉnh.

---

## Bước 3 — Phân rã hệ thống (Decomposition)

| Module | Mô tả | Dependencies |
|---|---|---|
| **M1** — Happy Path Trigger | Tạo đánh giá mới → `diem_danh_gia_tb` cập nhật | FR-IV-09 form, SCR-IV-03 tab Đánh giá |
| **M2** — Công thức AVG (BR-CALC-06) | Tính đúng trung bình, kể cả 1/nhiều/biên | M1 |
| **M3** — Đồng bộ UI | Header detail, tab Đánh giá, danh sách — tất cả phản ánh giá trị mới | M1 |
| **M4** — Biên giá trị & Edge cases | 0 / 10 / decimals / điểm duy nhất / rất nhiều | M2 |
| **M5** — Validation & Error (ERR-DG-01/02) | Khi input sai → không trigger cross-cutting | FR-IV-09 validation |
| **M6** — Phân quyền actor (CB NV/CB PD/DN) | 3 actor đều trigger được, quyền xem khác nhau | FR-IV-09 auth, BR-AUTH-01 |
| **M7** — Audit Log (BR-DATA-05) | Ghi vết INSERT đánh giá + UPDATE TVV | BR-DATA-05 |
| **M8** — Ràng buộc & Edge khác | Tenancy (`don_vi_id`), trạng thái TVV, đồng thời nhiều đánh giá | DB |

---

## Bước 4 — Traceability Matrix & High-level scenarios

| REQ / BR | Module | Scenario cấp cao |
|---|---|---|
| REQ-01 Trigger sau INSERT DANH_GIA_TVV | M1 | Tạo đánh giá đầu tiên & tạo đánh giá bổ sung đều trigger |
| REQ-02 AVG(diem) đúng công thức BR-CALC-06 | M2, M4 | Test công thức với N=1, N=2, N=5; giá trị 0, 10, decimals |
| REQ-03 UPDATE `TU_VAN_VIEN.diem_danh_gia_tb` | M1, M3 | Giá trị lưu đúng; UI header + list đồng bộ |
| REQ-04 Validation điểm 0-10 (ERR-DG-01) | M5 | < 0, > 10, âm, không phải số |
| REQ-05 Kiểm tra TVV tồn tại (ERR-DG-02) | M5 | Direct API với tvv_id rỗng / không tồn tại |
| REQ-06 Quyền tạo đánh giá (BR-AUTH-01) | M6 | CB NV/CB PD/DN có quyền; user chưa login bị redirect |
| REQ-07 Audit log (BR-DATA-05) | M7 | Log row sau mỗi INSERT + UPDATE |
| REQ-08 Tenancy — `don_vi_id` ảnh hưởng gì đến AVG | M8 | Đánh giá từ nhiều đơn vị đều được tính vào AVG TVV |
| REQ-09 Thang 0–10, số thập phân làm tròn UI | M2, M3 | Hiển thị 1 chữ số thập phân; DB đầy đủ |
| REQ-10 Synchronous update | M1, M3 | Reload trong 5s sau Gửi đánh giá → thấy giá trị mới |

**Risk Level đánh giá theo Module:**

| Module | Risk | Lý do |
|---|---|---|
| M1 | **High** | Core business logic; nếu fail, cross-cutting hoàn toàn hỏng |
| M2 | **High** | Sai công thức = sai toàn bộ dashboard / xếp hạng TVV |
| M3 | **Medium** | UI lệch DB gây mất niềm tin user nhưng không mất data |
| M4 | **High** | Biên và edge hay lộ bug tiềm ẩn (precision, rounding) |
| M5 | **Medium** | Validation là first line of defense; nếu thủng → data dirty |
| M6 | **High** | Bảo mật — cross-tenant leak hoặc privilege escalation |
| M7 | **Medium** | Audit là compliance, không block user flow |
| M8 | **Medium** | Edge cases ít gặp trong vận hành bình thường |

---

## Bước 5 — Sinh Test Cases chi tiết (RBT)

### Module M1 — Happy Path & Trigger (Risk: High)

**Pre-requisite chung:**
- Đã có TVV `TVV-001` ở trạng thái `DANG_HOAT_DONG`, `diem_danh_gia_tb` = NULL hoặc giá trị X cụ thể
- Đã login bằng tài khoản `canbo_tw` (CB NV cấp TW) — có quyền đánh giá

### Module M2 — Công thức AVG / BR-CALC-06 (Risk: High)

### Module M3 — Đồng bộ UI (Risk: Medium)

### Module M4 — Biên & Edge cases (Risk: High)

### Module M5 — Validation & Error (Risk: Medium)

### Module M6 — Phân quyền Actor (Risk: High)

### Module M7 — Audit Log (Risk: Medium)

### Module M8 — Tenancy & Concurrent edge (Risk: Medium)

---

## Bước 6 — Bảng Test Cases chuẩn Markdown

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|---|---|---|---|---|---|---|---|---|
| TC-01 | M1 | High | Đánh giá đầu tiên → `diem_danh_gia_tb` được khởi tạo bằng điểm tổng lượt đó | TVV `TVV-001` chưa có đánh giá nào, `diem_danh_gia_tb` = NULL (hoặc 0); user `canbo_tw` đã login | 1. Mở SCR-IV-03 của TVV-001.<br>2. Click tab "Đánh giá".<br>3. Nhập Chuyên môn=8, Thái độ=9, Đúng hạn=7.<br>4. Nhập nhận xét: "TC-01 đánh giá đầu tiên".<br>5. Click "Gửi đánh giá".<br>6. Chờ thông báo thành công.<br>7. Reload SCR-IV-03. | - Toast thành công sau bước 5.<br>- Header "Đánh giá: 8.0/10 (1 đánh giá)" = AVG(8,9,7)=8.0.<br>- Tab Đánh giá hiển thị điểm tổng hợp 8.0.<br>- Có 1 record trong danh sách đánh giá. | Critical | Điểm: 8/9/7; nhận xét: "TC-01 đánh giá đầu tiên" |
| TC-02 | M1 | High | Đánh giá thứ 2 → `diem_danh_gia_tb` = AVG của 2 lượt | Sau TC-01: TVV-001 có 1 đánh giá điểm tổng 8.0 | 1. Tại tab Đánh giá, nhập đánh giá mới: Chuyên môn=6, Thái độ=6, Đúng hạn=6 (tổng=6.0).<br>2. Nhận xét: "TC-02 đánh giá thứ 2".<br>3. Click Gửi đánh giá.<br>4. Reload. | - Header "Đánh giá: 7.0/10 (2 đánh giá)" = AVG(8.0, 6.0) = 7.0.<br>- Danh sách 2 records. | Critical | Điểm: 6/6/6 |
| TC-03 | M1 | High | Đánh giá lượt thứ 5 — AVG đúng với N=5 | Seed TVV-002 có 4 đánh giá điểm tổng: 7.0 / 8.0 / 9.0 / 10.0 → `diem_danh_gia_tb` = 8.5 | 1. Tạo đánh giá thứ 5: 5/5/5 (tổng=5.0).<br>2. Gửi → reload. | - Header "Đánh giá: 7.8/10 (5 đánh giá)" = AVG(7,8,9,10,5)=7.8.<br>- List 5 records. | High | Điểm: 5/5/5 |
| TC-04 | M1 | High | Điểm tổng `diem_tong` = AVG(3 tiêu chí) do hệ thống tự tính, user không sửa | user canbo_tw; TVV-001 | 1. Nhập Chuyên môn=9, Thái độ=6, Đúng hạn=3.<br>2. Quan sát preview/hiển thị điểm tổng (nếu có) trước khi Gửi.<br>3. Click Gửi → đọc detail record vừa tạo. | Record vừa tạo: `diem` = (9+6+3)/3 = 6.0. User không thể nhập tay điểm tổng. | High | 9/6/3 |
| TC-05 | M1 | Medium | Sau khi Gửi, form reset về rỗng và chờ đánh giá mới | TVV-001 | 1. Gửi đánh giá 7/7/7 + nhận xét.<br>2. Quan sát form. | Form clear: 3 star-rating reset về 0, nhận xét rỗng. | Medium | 7/7/7 |
| TC-06 | M1 | High | `diem_danh_gia_tb` sau Gửi phải được ghi ngay (synchronous) — reload <5s thấy giá trị mới | TVV-001 | 1. Ghi nhớ `diem_danh_gia_tb` trước thao tác.<br>2. Gửi đánh giá mới 10/10/10.<br>3. Trong vòng 5 giây, reload SCR-IV-03. | Giá trị header khác giá trị trước thao tác và = AVG mới bao gồm lượt 10.0. | Critical | 10/10/10 |
| TC-07 | M2 | High | AVG chính xác với mix điểm nguyên và điểm biên 0 | TVV-003 chưa có đánh giá | 1. Gửi đánh giá 1: 0/0/0 (tổng=0).<br>2. Gửi đánh giá 2: 10/10/10 (tổng=10).<br>3. Reload. | `diem_danh_gia_tb` = AVG(0,10) = 5.0; header "Đánh giá: 5.0/10 (2 đánh giá)". | Critical | 0/0/0 và 10/10/10 |
| TC-08 | M2 | High | AVG chính xác với decimals thành phần (Chuyên môn=7.5) | TVV-004 chưa có đánh giá; form cho phép nhập thập phân | 1. Gửi: 7.5/8.0/6.5 → `diem_tong` = 7.33…<br>2. Gửi tiếp: 9.0/9.0/9.0 → `diem_tong` = 9.0.<br>3. Reload. | `diem_danh_gia_tb` = AVG(7.33…, 9.0) ≈ 8.17. UI làm tròn 1 chữ số thập phân = 8.2 (hoặc 8.1 tuỳ chính sách round half). Chính xác trong DB. | High | 7.5/8/6.5 và 9/9/9 |
| TC-09 | M2 | High | AVG với nhiều đánh giá (N=10) | Seed TVV-005 với 9 đánh giá điểm tổng: [5,5,5,5,5,5,5,5,5] = 5.0 trung bình | 1. Gửi đánh giá thứ 10: 10/10/10 (tổng=10).<br>2. Reload. | `diem_danh_gia_tb` = AVG(5×9, 10) = (45+10)/10 = 5.5. Header "Đánh giá: 5.5/10 (10 đánh giá)". | High | 10/10/10 |
| TC-10 | M2 | Medium | Đánh giá chỉ nhập 1 tiêu chí không hợp lệ (chỉ 2 trong 3 bắt buộc được nhập) | TVV-001 | 1. Chỉ nhập Chuyên môn=8, để Thái độ & Đúng hạn rỗng.<br>2. Click Gửi. | Validation client: nút Gửi disabled hoặc hiện lỗi "Trường bắt buộc"; không gửi request. `diem_danh_gia_tb` KHÔNG đổi. | High | 8/-/- |
| TC-11 | M3 | Medium | Danh sách TVV (SCR-IV-01) cập nhật cột "Điểm đánh giá" sau đánh giá mới | TVV-001 hiển thị trên trang danh sách; đánh giá mới ở TC-02 vừa thực hiện | 1. Ghi nhớ điểm cột "Điểm đánh giá" của TVV-001 tại /chuyen-gia-tvv/danh-sach.<br>2. Điều hướng vào chi tiết, gửi đánh giá mới 5/5/5.<br>3. Quay lại danh sách, bấm Tìm kiếm / Làm mới. | Giá trị cột "Điểm đánh giá" thay đổi = `diem_danh_gia_tb` mới. Không lệch vs header chi tiết. | High | 5/5/5 |
| TC-12 | M3 | Medium | Tab Đánh giá hiển thị avg 3 progress bar đồng bộ với điểm thành phần | TVV-001 có 2 đánh giá: (8/9/7) và (6/6/6) | 1. Mở tab Đánh giá.<br>2. Đọc 3 progress bar. | Chuyên môn avg = (8+6)/2 = 7.0. Thái độ = (9+6)/2 = 7.5. Đúng hạn = (7+6)/2 = 6.5. Điểm tổng hợp lớn = 7.0 (AVG(8.0,6.0)). | Medium | — |
| TC-13 | M3 | Medium | Số lượng "(N đánh giá)" luôn = số record trong danh sách | TVV-001 | 1. Đếm số row trong danh sách đánh giá tab Đánh giá.<br>2. So với "(N đánh giá)" ở header & score summary. | Hai giá trị khớp nhau. | Medium | — |
| TC-14 | M4 | High | Boundary: cả 3 điểm = 0 → điểm tổng = 0 → AVG giảm đúng | TVV-006 có `diem_danh_gia_tb` = 8.0 (1 đánh giá 8/8/8) | 1. Gửi đánh giá mới 0/0/0.<br>2. Reload. | `diem_danh_gia_tb` = (8+0)/2 = 4.0. | Critical | 0/0/0 |
| TC-15 | M4 | High | Boundary: cả 3 điểm = 10 → điểm tổng = 10 → AVG tăng đúng | TVV-006 sau TC-14 có 2 đánh giá (AVG=4.0) | 1. Gửi 10/10/10.<br>2. Reload. | `diem_danh_gia_tb` = (8+0+10)/3 = 6.0. | Critical | 10/10/10 |
| TC-16 | M4 | High | Boundary inside: 0.1 và 9.9 (nếu form cho phép bước 0.1) | TVV-007 | 1. Gửi 0.1/0.1/0.1 (tổng=0.1).<br>2. Gửi 9.9/9.9/9.9 (tổng=9.9).<br>3. Reload. | `diem_danh_gia_tb` = AVG(0.1, 9.9) = 5.0. | High | 0.1/0.1/0.1 và 9.9/9.9/9.9 |
| TC-17 | M4 | Medium | Precision: giá trị AVG không làm sai lệch DB (so sánh qua API/detail record) | TVV-008 có 3 đánh giá tổng 1/1/1 | 1. Gửi đánh giá tổng 2/2/2.<br>2. Đọc DB/API `diem_danh_gia_tb`. | DB lưu `1.25` hoặc đầy đủ; UI có thể làm tròn "1.3". | Medium | 2/2/2 |
| TC-18 | M4 | High | Edge: TVV có duy nhất 1 đánh giá → `diem_danh_gia_tb` = điểm đánh giá duy nhất | TVV-009 chưa có đánh giá | 1. Gửi 7/8/9 (tổng=8.0).<br>2. Reload. | `diem_danh_gia_tb` = 8.0; N=1. | Critical | 7/8/9 |
| TC-19 | M4 | Medium | Stress nhẹ: gửi 20 đánh giá liên tiếp → AVG cộng dồn vẫn chính xác | TVV-010 chưa có đánh giá | 1. Gửi đánh giá 1..20 với điểm tổng = [1,2,3,…,20]/2 (hoặc cố định 5.0 tất cả).<br>2. Sau mỗi 5 lượt, reload và kiểm tra AVG chạy đúng. | Sau 20 lượt, `diem_danh_gia_tb` = AVG của tập 20 (ví dụ 5.0 nếu toàn 5). | Medium | 5/5/5 × 20 |
| TC-20 | M5 | Medium | Nhập điểm -1 → hiển thị lỗi ERR-DG-01 "Điểm đánh giá phải từ 0 đến 10" → KHÔNG trigger | TVV-001 | 1. Nhập Chuyên môn=-1 (nếu UI cho phép bằng keyboard).<br>2. Click Gửi. | Thông báo lỗi ERR-DG-01. Không có request INSERT thành công. `diem_danh_gia_tb` không đổi. | High | -1/5/5 |
| TC-21 | M5 | Medium | Nhập điểm 11 → lỗi ERR-DG-01 | TVV-001 | 1. Nhập Chuyên môn=11.<br>2. Click Gửi. | Lỗi ERR-DG-01; `diem_danh_gia_tb` không đổi. | High | 11/5/5 |
| TC-22 | M5 | Medium | Nhập chữ vào ô điểm → input reject (kiểu number) hoặc báo lỗi | TVV-001 | 1. Gõ "abc" vào ô Chuyên môn. | Ô không nhận được ký tự chữ hoặc báo "Chỉ nhập số 0-10". | Medium | "abc"/5/5 |
| TC-23 | M5 | Medium | Nhận xét vượt 5000 ký tự → bị truncate hoặc báo lỗi | TVV-001 | 1. Nhập 5001 ký tự.<br>2. Click Gửi. | Truncate xuống 5000 hoặc báo lỗi "Nhận xét tối đa 5000 ký tự"; nếu block → `diem_danh_gia_tb` không đổi. | Medium | string 5001 ký tự |
| TC-24 | M5 | High | Gọi trực tiếp API với `tvv_id` không tồn tại → ERR-DG-02, không trigger cross-cutting | Biết endpoint POST đánh giá | 1. Gửi request với `tvv_id` = UUID ngẫu nhiên không có trong DB, điểm hợp lệ.<br>2. Inspect response + bảng `TU_VAN_VIEN`. | Response 4xx với mã ERR-DG-02. Không có UPDATE nào trên `TU_VAN_VIEN`. | High | payload với tvv_id giả |
| TC-25 | M5 | Medium | Request không có authentication → 401, không trigger | Unauthenticated session | 1. Gửi POST với payload hợp lệ nhưng không header Authorization.<br>2. Observe response. | 401 Unauthorized; không tạo record, không trigger. | High | payload hợp lệ |
| TC-26 | M6 | High | Actor DN (`dn_user`) có thể tạo đánh giá → trigger cross-cutting đúng | dn_user đã login; DN đã có 1 vụ việc với TVV-001 | 1. Login DN.<br>2. Vào SCR-IV-03 TVV-001 (qua link vụ việc hoặc danh sách TVV công khai).<br>3. Gửi đánh giá 9/8/7.<br>4. Reload. | Thành công; `diem_danh_gia_tb` cập nhật. | High | 9/8/7 |
| TC-27 | M6 | High | Actor CB PD (`lanhdao_tw`) có thể tạo đánh giá | lanhdao_tw đã login | 1. Tương tự TC-26 nhưng bằng `lanhdao_tw`. | Thành công; `diem_danh_gia_tb` cập nhật. | High | 8/8/8 |
| TC-28 | M6 | High | Actor không được phép (vd: `tvv_user` — chính TVV đó) → không thấy form Gửi đánh giá hoặc bị 403 | tvv_user là chính TVV-001 | 1. Login tvv_user.<br>2. Vào SCR-IV-03 của chính mình.<br>3. Tab Đánh giá. | Form "Gửi đánh giá mới" không hiển thị, hoặc request bị 403. | High | — |
| TC-29 | M6 | Medium | Actor NHT (`nht_user`) → quyền xem không tạo | nht_user login | 1. Vào SCR-IV-03 TVV-001.<br>2. Tab Đánh giá. | Chỉ xem được danh sách, không có form. | Medium | — |
| TC-30 | M7 | Medium | Audit log có bản ghi thao tác INSERT đánh giá (BR-DATA-05) | Truy cập được AUDIT_LOG (admin/DB) | 1. Ghi nhớ số row AUDIT_LOG với action=INSERT_DANH_GIA_TVV trước thao tác.<br>2. Gửi 1 đánh giá.<br>3. Query lại AUDIT_LOG. | Số row +1; chi tiết record: user_id, tvv_id, timestamp, payload điểm. | Medium | 7/7/7 |
| TC-31 | M7 | Medium | Audit log có bản ghi UPDATE `TU_VAN_VIEN.diem_danh_gia_tb` (theo giả định Q10) | Như TC-30 | 1. Gửi đánh giá.<br>2. Query AUDIT_LOG action=UPDATE_TU_VAN_VIEN hoặc field-level change của `diem_danh_gia_tb`. | Có log thay đổi giá trị old → new. | Medium | — |
| TC-32 | M8 | Medium | Đánh giá từ đơn vị B cho TVV thuộc đơn vị A vẫn được tính AVG | TVV-001 thuộc đơn vị A (Cục BTTP); login `canbo_tinh` (đơn vị Sở TP Hà Nội) | 1. canbo_tinh truy cập SCR-IV-03 TVV-001.<br>2. Gửi đánh giá 6/6/6 (nếu có quyền xem).<br>3. Reload bằng canbo_tw. | Nếu canbo_tinh có quyền tạo → `diem_danh_gia_tb` cập nhật bao gồm lượt này; đơn vị quản lý TVV vẫn là A. Nếu KHÔNG có quyền → 403, AVG không đổi. | Medium | 6/6/6 |
| TC-33 | M8 | Medium | Concurrent: 2 đánh giá Gửi gần như đồng thời → AVG cuối cùng bao gồm cả 2 | 2 browser tab cùng đăng nhập | 1. Tab A: chuẩn bị payload 10/10/10.<br>2. Tab B: chuẩn bị payload 0/0/0.<br>3. Click Gửi đồng thời (±1s).<br>4. Reload. | Có 2 records mới; `diem_danh_gia_tb` mới = AVG bao gồm cả hai, không race condition mất record. | Medium | 10/10/10 + 0/0/0 |
| TC-34 | M8 | Low | TVV ở trạng thái `TAM_DUNG` — vẫn cho đánh giá (assumption Q9) | TVV-011 trạng thái TAM_DUNG | 1. Vào SCR-IV-03.<br>2. Gửi đánh giá 5/5/5. | Thành công; `diem_danh_gia_tb` cập nhật. | Low | 5/5/5 |
| TC-35 | M8 | Low | TVV ở trạng thái `VO_HIEU_HOA` — có chặn đánh giá? | TVV-012 trạng thái VO_HIEU_HOA | 1. Vào SCR-IV-03 + tab Đánh giá.<br>2. Gửi đánh giá. | Theo assumption Q9 → cho phép. Nếu app chặn → cần confirm với PO; KHÔNG vote thành bug trước khi hỏi. | Low | 5/5/5 |
| TC-36 | M2 | High | Rút gọn precision: tổng 3 điểm = 7+7+8 = 22/3 = 7.333… — hiển thị & AVG tầng 2 đúng | TVV-013 chưa có đánh giá | 1. Gửi 7/7/8 (tổng 7.333…).<br>2. Gửi 8/8/8 (tổng 8.0).<br>3. Reload. | UI header ≈ 7.7 (AVG(7.33, 8.0) = 7.666…). DB precision ≥ 2 chữ số. | High | 7/7/8 và 8/8/8 |
| TC-37 | M1 | High | Gửi đánh giá không liên kết vụ việc (vu_viec_id = NULL) → vẫn trigger cross-cutting | TVV-001, user có quyền | 1. Tại form, không chọn vụ việc.<br>2. Nhập 8/8/8 + nhận xét.<br>3. Gửi. | Thành công; `diem_danh_gia_tb` cập nhật bao gồm lượt này. | High | 8/8/8, vu_viec_id=NULL |
| TC-38 | M1 | Medium | Gửi đánh giá có liên kết vụ việc → trigger vẫn đúng + liên kết hiện trong danh sách | Có vụ việc VV-001 gắn TVV-001 | 1. Chọn vụ việc VV-001.<br>2. Nhập 9/9/9.<br>3. Gửi. | `diem_danh_gia_tb` mới; danh sách đánh giá có cột vụ việc hiển thị "VV-001". | High | 9/9/9, vu_viec_id=VV-001 |
| TC-39 | M3 | Medium | Empty state: TVV chưa có đánh giá — header hiển thị "0.0/10 (0 đánh giá)" hoặc "—" | TVV-014 chưa có đánh giá | 1. Mở SCR-IV-03. | Header không crash; hiển thị mặc định "—" hoặc "0.0/10 (0 đánh giá)". | Medium | — |
| TC-40 | M3 | Medium | 3 progress bar cũng empty khi N=0 | TVV-014 | 1. Tab Đánh giá. | Progress bar = 0% hoặc ẩn; số "0 đánh giá". | Medium | — |
| TC-41 | M5 | Medium | Network error khi Gửi → thông báo lỗi; không trigger cross-cutting | Offline/throttled | 1. Chặn network request POST đánh giá.<br>2. Click Gửi.<br>3. Khôi phục network, reload. | Toast lỗi; `diem_danh_gia_tb` không đổi; không có record mới. | Medium | 5/5/5 |
| TC-42 | M2 | High | AVG recompute sau nhiều đánh giá hỗn hợp (positive + negative + zero) — tính chính xác | TVV-015 chưa có đánh giá | 1. Gửi lần lượt: 1/1/1, 10/10/10, 5/5/5, 0/0/0, 7/7/7.<br>2. Sau mỗi lần, ghi lại `diem_danh_gia_tb`. | Sau lần 1: 1.0; lần 2: 5.5; lần 3: 5.33; lần 4: 4.0; lần 5: 4.6. | Critical | 1, 10, 5, 0, 7 |
| TC-43 | M6 | Medium | DN đánh giá TVV không thuộc vụ việc của mình — có bị chặn? | dn_user chưa từng có vụ việc nào với TVV-016 | 1. dn_user login.<br>2. Truy cập SCR-IV-03 TVV-016.<br>3. Cố gắng Gửi đánh giá. | Có thể bị ẩn form hoặc 403 (spec không rõ — ghi nhận assumption). Nếu cho phép → thành công + trigger. | Medium | 8/8/8 |
| TC-44 | M7 | Medium | `ngay_danh_gia` tự set = NOW(); TVV's `diem_danh_gia_tb` update cùng timestamp tương đương (±1s) | Bảng AUDIT_LOG / detail records | 1. Gửi đánh giá.<br>2. Query `DANH_GIA_TU_VAN_VIEN.ngay_danh_gia` và thời điểm update `diem_danh_gia_tb`. | Hai timestamp chênh lệch ≤ 1 giây. | Medium | — |
| TC-45 | M1 | High | Sau Gửi đánh giá thành công, nếu tab là "Đánh giá" đang mở → tab auto-refresh (UX) hoặc cần manual reload | TVV-001 | 1. Ghi nhớ header `diem_danh_gia_tb` ở state 1.<br>2. Gửi đánh giá 3/3/3 trong cùng trang, không reload toàn bộ.<br>3. Quan sát header + danh sách. | Nếu UX có auto-refresh → header + list tự cập nhật trong 3s. Nếu không → cần manual reload nhưng vẫn phải cập nhật đúng sau reload. | High | 3/3/3 |

---

## Traceability Matrix (map TC ↔ REQ / BR / Module)

| TC ID | Module | REQ | BR | Ambiguity ref |
|---|---|---|---|---|
| TC-01 | M1 | REQ-01/03 | BR-CALC-06 | Q2 |
| TC-02 | M1 | REQ-01/02/03 | BR-CALC-06 | Q2 |
| TC-03 | M1 | REQ-02 | BR-CALC-06 | — |
| TC-04 | M1 | REQ-02 | — | — |
| TC-05 | M1 | — | — | — |
| TC-06 | M1 | REQ-10 | — | Q2 |
| TC-07 | M2 | REQ-02 | BR-CALC-06 | — |
| TC-08 | M2 | REQ-02/09 | BR-CALC-06 | Q1, Q3 |
| TC-09 | M2 | REQ-02 | BR-CALC-06 | — |
| TC-10 | M2 | REQ-04 | — | — |
| TC-11 | M3 | REQ-03 | BR-CALC-06 | — |
| TC-12 | M3 | REQ-03 | — | Q3 |
| TC-13 | M3 | REQ-03 | — | — |
| TC-14 | M4 | REQ-02 | BR-CALC-06 | — |
| TC-15 | M4 | REQ-02 | BR-CALC-06 | — |
| TC-16 | M4 | REQ-02/09 | — | Q3 |
| TC-17 | M4 | REQ-09 | — | Q3 |
| TC-18 | M4 | REQ-02 | BR-CALC-06 | — |
| TC-19 | M4 | REQ-02 | — | Q7 |
| TC-20 | M5 | REQ-04 | — | — |
| TC-21 | M5 | REQ-04 | — | — |
| TC-22 | M5 | REQ-04 | — | — |
| TC-23 | M5 | REQ-04 | — | — |
| TC-24 | M5 | REQ-05 | — | — |
| TC-25 | M5 | REQ-06 | BR-AUTH-01 | — |
| TC-26 | M6 | REQ-06 | BR-AUTH-01 | — |
| TC-27 | M6 | REQ-06 | BR-AUTH-01 | — |
| TC-28 | M6 | REQ-06 | BR-AUTH-01 | — |
| TC-29 | M6 | REQ-06 | BR-AUTH-01 | — |
| TC-30 | M7 | REQ-07 | BR-DATA-05 | Q10 |
| TC-31 | M7 | REQ-07 | BR-DATA-05 | Q10 |
| TC-32 | M8 | REQ-08 | — | Q8 |
| TC-33 | M8 | REQ-02/03 | — | — |
| TC-34 | M8 | REQ-06 | — | Q9 |
| TC-35 | M8 | REQ-06 | — | Q9 |
| TC-36 | M2 | REQ-02/09 | BR-CALC-06 | Q3 |
| TC-37 | M1 | REQ-01 | — | — |
| TC-38 | M1 | REQ-01 | — | — |
| TC-39 | M3 | REQ-03 | — | — |
| TC-40 | M3 | REQ-03 | — | — |
| TC-41 | M5 | — | — | — |
| TC-42 | M2 | REQ-02 | BR-CALC-06 | — |
| TC-43 | M6 | REQ-06 | BR-AUTH-01 | — |
| TC-44 | M7 | REQ-07 | BR-DATA-05 | Q10 |
| TC-45 | M1 | REQ-10 | — | Q2 |

---

## Ambiguities đã giải quyết (theo assumption để chạy test)

Xem **Bước 2 §2.2** — Q1..Q10 đều đã ghi rõ assumption. Nếu PO/BA chỉnh khác, review lại TC-01 → TC-08, TC-23, TC-34, TC-35, TC-43, TC-45.

---

## Ghi chú triển khai (Implementation notes cho automation)

1. **TVV seed data:** nên có 5 TVV riêng cho các trường hợp (TVV-001 nhiều đánh giá; TVV-003..015 fresh). Nếu không seed được trực tiếp, phải chọn TVV `DANG_HOAT_DONG` trên môi trường và đếm baseline đánh giá trước khi thao tác.
2. **Oracle cho AVG:** test nên tự tính AVG từ list đánh giá hiển thị trên UI (hoặc API) và so với `diem_danh_gia_tb` ở header — tránh hardcode giá trị.
3. **Tenancy:** nếu canbo_tw không thấy TVV của đơn vị khác → dùng `canbo_tinh` hoặc `canbo_bn` cho TC tenancy.
4. **Audit log:** nếu không có quyền truy cập AUDIT_LOG → mark `test.fixme()` cho TC-30/TC-31/TC-44 với lý do cụ thể trong test_report.
