# TEST CASES — FR-II-CROSS-01: Cấu hình & Kiểm soát SLA Hỏi đáp

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp (Nhóm II — Quản lý Hỏi đáp) |
| **Chức năng** | FR-II-CROSS-01 — Background job kiểm soát SLA |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 38 |
| **Nguồn yêu cầu** | SRS NotebookLM + Q&A với PO (Q1–Q12) |

---

## TỔNG HỢP RISK LEVEL

| Module | Tên | Risk Level | Số TC |
|--------|-----|-----------|-------|
| **M3 + M4** | SLA Calculation + Threshold Evaluation | 🔴 **Critical** | 15 |
| **M6** | Notification Dispatcher | 🟠 High | 11 |
| **M2** | Data Query & Filter | 🟠 High | 4 |
| **M5** | Status Update | 🟠 High | 3 |
| **M7** | Deadline Recalc on Reject | 🟠 High | 3 |
| **M1** | Job Scheduler | 🟡 Medium | 2 |
| **Tổng** | | | **38** |

---

## TRACEABILITY MATRIX (REQ → TC)

| REQ | Mô tả ngắn | Test Cases |
|-----|-----------|-----------|
| REQ-01 | Job 30' trong giờ LV | M1_001, M1_002 |
| REQ-02 | Filter trạng thái hợp lệ + is_deleted=0 | M2_001, M2_002, M2_003, M2_004 |
| REQ-03 | Tính % theo giờ LV | HD_SLA_001, 002, 003, 015 |
| REQ-04 | Loại T7/CN + ngày lễ | HD_SLA_004, 005 |
| REQ-05 | 4 mức BR-SLA-02 (BVA 50/100/200) | HD_SLA_006–014 |
| REQ-06 | Update khi chuyển nặng hơn; không chuyển ngược | M5_001, M5_002, M5_003, M6_011 |
| REQ-07 | Cờ email | M6_001, M6_002, M6_003, M6_004 |
| REQ-08 | Cờ in-app | M6_001, M6_002, M6_003, M6_004 |
| REQ-09 | Recipient theo mức | M6_005, M6_006, M6_007 |
| REQ-10 | Gửi riêng từng email | M6_008 |
| REQ-11 | SMTP fail → skip | M6_010 |
| REQ-13 | Mức ĐEN không escalate thêm | M6_007 |
| REQ-14 | Múi giờ VN (GMT+7) | (ngầm định trong tất cả TC có NOW) |
| REQ-15 | Nội dung thông báo tối thiểu | M6_009 |
| REQ-16 | Deadline tính lại khi từ chối | M7_001, M7_002, M7_003 |

---

## PRE-CONDITION CHUNG

- DB có bảng `CAU_HINH_SLA` với loại `HOI_DAP`: `thoi_han_ngay=5`, `canh_bao_1_phan_tram=50`, `qua_han_phan_tram=100`, `qua_han_he_so=200`, `gui_email_canh_bao=1`, `gui_thong_bao_app=1`
- Bảng `NGAY_LE`: seed **30/04/2026 (GP Miền Nam)**, **01/05/2026 (Quốc tế LĐ)**
- Giờ làm việc = **8h–18h (10h/ngày), T2–T6, múi giờ GMT+7**
- `thoi_han_ngay=5` → **50h LV** → Ngưỡng: VÀNG ≥ 25h LV (≥50%), ĐỎ > 50h LV (>100%), ĐEN > 100h LV (>200%)
- Tài khoản test: `user_cbnv_01` (CB Nghiệp vụ), `user_cbpd_01` (CB Phê duyệt)
- HD test có trạng thái `DANG_XU_LY` trừ khi TC chỉ định khác

---

## BẢNG TEST CASES CHI TIẾT

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|-----------------|----------|-----------|
| **M1_001** | M1 | Medium | Job trigger đúng tần suất 30' trong giờ LV | Job scheduler đang chạy, thời điểm hiện tại trong giờ LV | 1. Theo dõi log job từ 09:00 đến 11:00 T3 14/04/2026<br>2. Kiểm tra các timestamp trong log | 1. Có entry log tại 09:00, 09:30, 10:00, 10:30, 11:00<br>2. Không có entry lệch khỏi chu kỳ 30' | High | Ngày test: T3 14/04/2026<br>Khoảng thời gian: 09:00–11:00 |
| **M1_002** | M1 | Medium | Job KHÔNG chạy ngoài giờ LV | Job scheduler đang chạy | 1. Theo dõi log job từ 18:30 T6 17/04 đến 07:30 T2 20/04/2026<br>2. Kiểm tra log trong khoảng T7 18/04 và CN 19/04<br>3. Kiểm tra log ngày lễ 30/04 | 1. Không có entry log từ 18:30 T6 đến 07:30 T2<br>2. Không chạy T7/CN<br>3. Không chạy 30/04 (ngày lễ) | High | Khoảng: T6 17/04/2026 18:30 → T2 20/04 07:30<br>Ngày lễ 30/04/2026 |
| **M2_001** | M2 | High | Loại hồ sơ trạng thái MOI | HD-M2-01 có `trang_thai=MOI` | 1. Chạy job tại NOW<br>2. Query `muc_canh_bao_sla` của HD-M2-01 | 1. Job bỏ qua HD-M2-01<br>2. `muc_canh_bao_sla` giữ NULL/giá trị gốc, không thay đổi | High | HD-M2-01, `trang_thai=MOI`<br>NOW=T4 15/04/2026 10:00 |
| **M2_002** | M2 | High | Loại hồ sơ CHO_PHE_DUYET/DA_DUYET/HOAN_THANH/HUY | 4 HD lần lượt có trạng thái: HD-M2-02a=CHO_PHE_DUYET, HD-M2-02b=DA_DUYET, HD-M2-02c=HOAN_THANH, HD-M2-02d=HUY (tất cả có deadline đã vượt 100%) | 1. Chạy job tại NOW<br>2. Query mức của cả 4 HD | Cả 4 HD giữ nguyên `muc_canh_bao_sla`, không bị update | High | 4 HD nêu trên<br>Tất cả có ngay_tiep_nhan đủ lâu để vượt 100%<br>NOW=T4 15/04/2026 10:00 |
| **M2_003** | M2 | High | Loại hồ sơ đã soft-deleted | HD-M2-03 có `trang_thai=DANG_XU_LY`, `is_deleted=1`, % vượt 50% | 1. Chạy job tại NOW<br>2. Query mức HD-M2-03 | HD-M2-03 bị bỏ qua, `muc_canh_bao_sla` không thay đổi | High | HD-M2-03, `is_deleted=1`<br>ngay_tiep_nhan=T6 10/04/2026 10:00<br>NOW=T4 15/04/2026 10:00 |
| **M2_004** | M2 | High | Xử lý cả 3 trạng thái hợp lệ | 3 HD: HD-M2-04a=TIEP_NHAN, HD-M2-04b=DA_PHAN_CONG, HD-M2-04c=DANG_XU_LY; tất cả đã dùng ~60% SLA | 1. Chạy job tại NOW<br>2. Query mức cả 3 | Cả 3 HD được đánh giá và chuyển sang **SAP_HET_HAN (VÀNG)** | Critical | 3 HD nêu trên<br>Tất cả ngay_tiep_nhan=T5 09/04/2026 13:00 (~60%)<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_001** | M3 | High | Tính % trong cùng 1 ngày LV | HD-001 tồn tại | 1. Chạy job tại NOW<br>2. Query `muc_canh_bao_sla` | 1. Job xử lý HD-001<br>2. % đã dùng = 4h/50h = 8% → `muc_canh_bao_sla = BINH_THUONG` | High | HD-001<br>ngay_tiep_nhan=T3 14/04/2026 09:00<br>NOW=T3 14/04/2026 13:00 |
| **HD_SLA_002** | M3 | High | Loại trừ giờ ngoài 8h-18h (qua đêm) | HD-002 tồn tại | 1. Chạy job tại NOW<br>2. Kiểm tra mức | 17:00–18:00 (1h) + 08:00–09:00 (1h) = **2h / 50h = 4%** → **BINH_THUONG** (không tính 18:00–08:00 hôm sau) | High | HD-002<br>ngay_tiep_nhan=T3 14/04/2026 17:00<br>NOW=T4 15/04/2026 09:00 |
| **HD_SLA_003** | M3 | Medium | Tiếp nhận ngoài giờ LV (sau 18:00) | HD-003 tồn tại | 1. Chạy job tại NOW<br>2. Kiểm tra mức | Tiếp nhận 18:30 (ngoài giờ) → đếm từ 08:00 hôm sau → tại 10:00 = **2h / 50h = 4%** → **BINH_THUONG** | Medium | HD-003<br>ngay_tiep_nhan=T3 14/04/2026 18:30<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_004** | M3 | High | Qua cuối tuần (T7+CN bỏ qua) | HD-004 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | T6 10/04 (15:00→18:00)=3h + T7+CN=0h + T2 13/04 (08:00→10:00)=2h = **5h/50h = 10%** → **BINH_THUONG** | High | HD-004<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T2 13/04/2026 10:00 |
| **HD_SLA_005** | M3 | High | Qua ngày lễ trong NGAY_LE | HD-005 tồn tại; NGAY_LE có 30/04+01/05/2026 | 1. Chạy job tại NOW<br>2. Query mức | T4 29/04 (08:00→18:00)=10h + T5 30/04 lễ=0h + T6 01/05 lễ=0h + T7/CN=0h + T2 04/05 (08:00→10:00)=2h = **12h/50h = 24%** → **BINH_THUONG** | High | HD-005<br>ngay_tiep_nhan=T4 29/04/2026 08:00<br>NOW=T2 04/05/2026 10:00 |
| **HD_SLA_006** | M3+M4 | Critical | BVA ngưỡng 50% — ngay dưới (49%) | HD-006 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 24.5h/50h = **49%** → **BINH_THUONG** (còn > 50% thời hạn) | Critical | HD-006<br>ngay_tiep_nhan=T6 10/04/2026 15:30<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_007** | M3+M4 | Critical | BVA ngưỡng 50% — đúng 50% | HD-007 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 25h/50h = **50%** → **SAP_HET_HAN (VÀNG)** (còn ≤ 50%) | Critical | HD-007<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_008** | M3+M4 | Critical | BVA ngưỡng 50% — ngay trên (51%) | HD-008 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 25.5h/50h = **51%** → **SAP_HET_HAN (VÀNG)** | Critical | HD-008<br>ngay_tiep_nhan=T6 10/04/2026 14:30<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_009** | M3+M4 | Critical | BVA ngưỡng 100% — dưới 100% (98%) | HD-009 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 49h/50h = **98%** → vẫn **SAP_HET_HAN (VÀNG)** (chưa > 100%) | Critical | HD-009<br>ngay_tiep_nhan=T5 09/04/2026 11:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_010** | M3+M4 | Critical | BVA ngưỡng 100% — đúng 100% | HD-010 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 50h/50h = **100%** → vẫn **SAP_HET_HAN (VÀNG)** (SRS: ">100% mới là ĐỎ") | Critical | HD-010<br>ngay_tiep_nhan=T5 09/04/2026 10:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_011** | M3+M4 | Critical | BVA ngưỡng 100% — trên 100% (102%) | HD-011 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 51h/50h = **102%** → **QUA_HAN (ĐỎ)** | Critical | HD-011<br>ngay_tiep_nhan=T5 09/04/2026 09:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_012** | M3+M4 | Critical | BVA ngưỡng 200% — dưới 200% (198%) | HD-012 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 99h/50h = **198%** → vẫn **QUA_HAN (ĐỎ)** | Critical | HD-012<br>ngay_tiep_nhan=T2 30/03/2026 11:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_013** | M3+M4 | Critical | BVA ngưỡng 200% — đúng 200% | HD-013 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 100h/50h = **200%** → vẫn **QUA_HAN (ĐỎ)** (SRS: ">200% mới là ĐEN") | Critical | HD-013<br>ngay_tiep_nhan=T2 30/03/2026 10:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_014** | M3+M4 | Critical | BVA ngưỡng 200% — trên 200% (202%) | HD-014 tồn tại | 1. Chạy job tại NOW<br>2. Query mức | 101h/50h = **202%** → **QUA_HAN_NGHIEM_TRONG (ĐEN)** | Critical | HD-014<br>ngay_tiep_nhan=T2 30/03/2026 09:00<br>NOW=T4 15/04/2026 10:00 |
| **HD_SLA_015** | M3 | Medium | HD với `thoi_han_ngay` khác seed | HD-015 có `thoi_han_ngay=3` (không phải 5) | 1. Chạy job tại NOW<br>2. Query mức | Tổng SLA = 3×10 = 30h LV. Đã dùng 16h/30h = **53%** → **SAP_HET_HAN (VÀNG)** | Medium | HD-015<br>thoi_han_ngay=3<br>ngay_tiep_nhan=T2 13/04/2026 12:00<br>NOW=T4 15/04/2026 10:00 |
| **M5_001** | M5 | High | Chuyển mức nặng hơn → UPDATE | HD-M5-01 đã có `muc_canh_bao_sla=BINH_THUONG` từ lần job trước (30% đã dùng) | 1. Đặt NOW sao cho % = 55% (>50%)<br>2. Chạy job<br>3. Query mức + AUDIT_LOG | 1. `muc_canh_bao_sla` được UPDATE thành `SAP_HET_HAN`<br>2. Có ghi vết thay đổi | Critical | HD-M5-01<br>ngay_tiep_nhan=T6 10/04/2026 13:00<br>NOW=T4 15/04/2026 10:30 |
| **M5_002** | M5 | High | Chuyển mức ngược → KHÔNG UPDATE | HD-M5-02 đã ở `QUA_HAN`; CB NV vừa dùng FR-II-04 kéo deadline dài thêm → % mới = 40% | 1. Chạy job tại NOW<br>2. Query mức | `muc_canh_bao_sla` **giữ nguyên = QUA_HAN** (không hạ xuống BINH_THUONG dù % = 40%) | High | HD-M5-02<br>muc_canh_bao_sla=QUA_HAN<br>deadline mới: % đã dùng = 40%<br>NOW=T4 15/04/2026 10:00 |
| **M5_003** | M5 | High | Mức không đổi giữa 2 lần job → không gửi lặp | HD-M5-03 đã ở `SAP_HET_HAN`; % hiện 60% | 1. Chạy job lần 1, check email/in-app<br>2. Chờ 30' (không đổi deadline)<br>3. Chạy job lần 2, check email/in-app | 1. Lần 1: KHÔNG gửi email/in-app (vì mức đã là VÀNG từ trước)<br>2. Lần 2: KHÔNG gửi email/in-app<br>3. `muc_canh_bao_sla` giữ SAP_HET_HAN | High | HD-M5-03<br>muc_canh_bao_sla đã = SAP_HET_HAN<br>ngay_tiep_nhan=T6 10/04/2026 10:00 |
| **M6_001** | M6 | High | Cờ email=ON + app=ON → gửi cả 2 | CAU_HINH_SLA: `gui_email_canh_bao=1, gui_thong_bao_app=1`; HD-M6-01 chuyển từ XANH→VÀNG | 1. Chạy job tại NOW<br>2. Kiểm tra inbox CB NV<br>3. Kiểm tra thông báo in-app của CB NV | 1. CB NV nhận **1 email** về HD-M6-01<br>2. CB NV nhận **1 thông báo in-app** về HD-M6-01 | Critical | HD-M6-01<br>CB NV = user_cbnv_01<br>email=user_cbnv_01@test.vn<br>ngay_tiep_nhan=T6 10/04/2026 15:00 → 50%<br>NOW=T4 15/04/2026 10:00 |
| **M6_002** | M6 | High | Cờ email=OFF → chỉ in-app | CAU_HINH_SLA: `gui_email_canh_bao=0, gui_thong_bao_app=1`; HD-M6-02 chuyển XANH→VÀNG | 1. Chạy job<br>2. Check inbox<br>3. Check in-app | 1. CB NV **KHÔNG** nhận email<br>2. CB NV nhận **1 in-app** về HD-M6-02 | High | HD-M6-02<br>Cấu hình email OFF, app ON<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_003** | M6 | High | Cờ app=OFF → chỉ email | CAU_HINH_SLA: `gui_email_canh_bao=1, gui_thong_bao_app=0`; HD-M6-03 chuyển XANH→VÀNG | 1. Chạy job<br>2. Check inbox<br>3. Check in-app | 1. CB NV nhận **1 email**<br>2. CB NV **KHÔNG** nhận in-app | High | HD-M6-03<br>Cấu hình email ON, app OFF<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_004** | M6 | High | Cả 2 cờ OFF → không gửi, vẫn update | CAU_HINH_SLA: `gui_email_canh_bao=0, gui_thong_bao_app=0`; HD-M6-04 chuyển XANH→VÀNG | 1. Chạy job<br>2. Check inbox + in-app<br>3. Query `muc_canh_bao_sla` | 1. Không email, không in-app<br>2. `muc_canh_bao_sla` vẫn được UPDATE = SAP_HET_HAN | High | HD-M6-04<br>Cấu hình email OFF, app OFF<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_005** | M6 | High | Mức VÀNG → chỉ CB NV | Cả 2 cờ ON; HD-M6-05 chuyển XANH→VÀNG; HD có CB NV + CB PD đã định | 1. Chạy job<br>2. Check inbox CB NV<br>3. Check inbox CB PD | 1. CB NV: nhận 1 email + 1 in-app<br>2. CB PD: **KHÔNG** nhận gì | Critical | HD-M6-05<br>CB NV=user_cbnv_01<br>CB PD=user_cbpd_01<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_006** | M6 | High | Mức ĐỎ → CB NV + CB PD | Cả 2 cờ ON; HD-M6-06 chuyển VÀNG→ĐỎ | 1. Chạy job<br>2. Check inbox CB NV<br>3. Check inbox CB PD | 1. CB NV: 1 email + 1 in-app<br>2. CB PD: 1 email + 1 in-app | Critical | HD-M6-06<br>muc_canh_bao_sla trước đó=SAP_HET_HAN<br>ngay_tiep_nhan=T5 09/04/2026 09:00 (>100%)<br>NOW=T4 15/04/2026 10:00 |
| **M6_007** | M6 | High | Mức ĐEN → CB NV + CB PD, KHÔNG có người thứ 3 | Cả 2 cờ ON; HD-M6-07 chuyển ĐỎ→ĐEN; có user_lanhdao_01 là Trưởng đơn vị của CB NV | 1. Chạy job<br>2. Check inbox CB NV, CB PD, user_lanhdao_01<br>3. Check in-app 3 user | 1. CB NV: 1 email + 1 in-app<br>2. CB PD: 1 email + 1 in-app<br>3. user_lanhdao_01: **KHÔNG** nhận gì | Critical | HD-M6-07<br>ngay_tiep_nhan=T2 30/03/2026 09:00 (>200%)<br>NOW=T4 15/04/2026 10:00 |
| **M6_008** | M6 | Medium | 20 HD cùng CB NV chuyển VÀNG → 20 email riêng | 20 HD (HD-M6-08-01 → HD-M6-08-20) cùng gán CB NV=user_cbnv_01, tất cả sắp chuyển XANH→VÀNG | 1. Chạy job<br>2. Đếm số email trong inbox user_cbnv_01 | 1. Inbox có **đúng 20 email riêng biệt** (không phải 1 email tóm tắt)<br>2. Mỗi email có mã HD khác nhau | Medium | 20 HD nêu trên<br>Tất cả ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_009** | M6 | Medium | Email/in-app có đủ thông tin tối thiểu | Cấu hình mặc định; HD-M6-09 chuyển XANH→VÀNG | 1. Chạy job<br>2. Mở email nhận được<br>3. Mở in-app notification | Cả email và in-app chứa:<br>• Mã HD (HD-M6-09)<br>• Deadline: [dd/mm/yyyy HH:mm]<br>• Mức CB: SAP_HET_HAN (VÀNG)<br>• Link đến SCR-II-02 chi tiết HD | High | HD-M6-09<br>ma_hoi_dap=HD-20260410-0009<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_010** | M6 | Medium | SMTP fail → vẫn update mức, skip email, không retry | SMTP config sai (host=invalid.smtp.test); HD-M6-10 chuyển XANH→VÀNG; app ON | 1. Chạy job<br>2. Kiểm tra log job<br>3. Query `muc_canh_bao_sla`<br>4. Check in-app<br>5. Chờ 30' chạy job lần 2, kiểm tra có retry gửi email không | 1. Log ghi "SMTP fail" nhưng không crash<br>2. `muc_canh_bao_sla` VẪN UPDATE = SAP_HET_HAN<br>3. In-app VẪN được gửi (1 bản ghi THONG_BAO)<br>4. Lần 2: **KHÔNG** retry email (đã chấp nhận mất) | Medium | HD-M6-10<br>SMTP host=invalid.smtp.test<br>ngay_tiep_nhan=T6 10/04/2026 15:00<br>NOW=T4 15/04/2026 10:00 |
| **M6_011** | M6 | Medium | Chuyển mức ngược → không gửi notification | HD-M6-11 đang ở ĐỎ; CB NV vừa dùng FR-II-04 kéo deadline → % mới = 40% | 1. Chạy job<br>2. Check inbox<br>3. Check in-app<br>4. Query mức | 1. Không email, không in-app<br>2. `muc_canh_bao_sla` giữ = QUA_HAN (không hạ) | High | HD-M6-11<br>muc_canh_bao_sla=QUA_HAN<br>deadline mới: % = 40%<br>NOW=T4 15/04/2026 10:00 |
| **M7_001** | M7 | High | CB PD từ chối → deadline được tính lại | HD-M7-01 đang ở `CHO_PHE_DUYET`, đã vượt deadline gốc (% = 120%); CB PD đăng nhập | 1. CB PD vào SCR-II-02, nhấn "Từ chối" (nhập lý do ≥10 ký tự)<br>2. HD chuyển về `DANG_XU_LY`<br>3. Ghi nhận `ngay_tiep_nhan` hoặc mốc tính SLA mới<br>4. Chạy job ở lần kế tiếp<br>5. Query `muc_canh_bao_sla` | 1. Sau từ chối, mốc tính SLA được reset (ngày từ chối)<br>2. Ở lần job kế tiếp, % tính lại từ mốc mới → có thể < mức cũ<br>3. Ghi AUDIT_LOG việc reset deadline | High | HD-M7-01<br>trang_thai_truoc=CHO_PHE_DUYET<br>ngay_tiep_nhan_cu=T2 30/03/2026<br>Thời điểm từ chối=T4 15/04/2026 09:00<br>Lý do từ chối="Nội dung phản hồi chưa đủ căn cứ pháp lý" |
| **M7_002** | M7 | High | Sau reset, mức SLA giảm → không update + không gửi | Sau M7_001: HD-M7-02 đang ở QUA_HAN; mốc tính lại sao cho % mới = 20% (thấp hơn hẳn) | 1. Chạy job tại NOW kế tiếp (10:30)<br>2. Query mức<br>3. Check email/in-app | 1. `muc_canh_bao_sla` **giữ QUA_HAN** (không hạ về BINH_THUONG)<br>2. Không email, không in-app (Q3) | High | HD-M7-02<br>muc_canh_bao_sla trước=QUA_HAN<br>Reset thành ngay_tiep_nhan=T4 15/04/2026 09:00<br>NOW=T4 15/04/2026 10:30 |
| **M7_003** | M7 | High | Sau reset, mức SLA không đổi hoặc tăng → update bình thường | HD-M7-03 bị từ chối nhưng đã rất trễ; dù reset mốc vẫn đạt % = 110% | 1. Chạy job<br>2. Query mức<br>3. Check email/in-app | 1. `muc_canh_bao_sla` = QUA_HAN (có thể từ VÀNG → ĐỎ nếu tăng)<br>2. Nếu tăng → gửi email + in-app cho CB NV + CB PD<br>3. Nếu không đổi → không gửi (tránh lặp) | High | HD-M7-03<br>Reset thành ngay_tiep_nhan=T3 07/04/2026 09:00<br>NOW=T4 15/04/2026 10:00 (% = 110%) |

---

## KỸ THUẬT TEST CASE ĐÃ ÁP DỤNG

| Kỹ thuật | Áp dụng tại TC |
|---------|---------------|
| **Boundary Value Analysis (BVA)** | HD_SLA_006→014 (3 ngưỡng × 3 điểm = 9 TC tại 49/50/51%, 98/100/102%, 198/200/202%) |
| **Equivalence Partitioning (EP)** | M2_001–004 (phân vùng trạng thái hợp lệ/không hợp lệ), M6_001–004 (4 tổ hợp cờ email×app) |
| **Decision Table** | M6_005–007 (mức × recipient); M6_001–004 (cờ × hành động) |
| **State Transition** | M5_001–003 (XANH→VÀNG→ĐỎ→ĐEN; chuyển ngược); M7_001–003 (CHO_PHE_DUYET → DANG_XU_LY) |

---

## DANH SÁCH AMBIGUITIES ĐÃ GIẢI QUYẾT (từ Bước 2)

| # | Câu hỏi | Quyết định của PO |
|---|---------|--------------------|
| Q1 | Đơn vị tính % | Theo giờ làm việc (8h-18h, 10h/ngày LV) |
| Q2 | Snapshot cấu hình SLA | Bỏ qua (không test) |
| Q3 | Chuyển mức ngược có thông báo? | Không gửi |
| Q4 | Mức ĐEN có escalate lên cấp trên? | Không — chỉ CB NV + CB PD |
| Q5a | Chống gửi email trùng khi job crash/chạy lại | Không có cơ chế |
| Q5b | SMTP fail → retry? | Bỏ qua, không retry |
| Q6 | Cấu hình invalid fallback | Bỏ qua |
| Q7 | Job chạy & gửi thời điểm nào | Trong giờ LV (8h-18h T2-T6) |
| Q8a | HD ở CHO_PHE_DUYET/DA_DUYET có được đánh giá không | Không |
| Q8b | HD bị từ chối → DANG_XU_LY → có tính lại deadline? | Có |
| Q8c | HD soft-deleted có bị loại không | Có |
| Q9 | Gom batch email khi nhiều HD cùng CB NV | Không — gửi riêng từng email |
| Q10 | Múi giờ | GMT+7 (Việt Nam) |
| Q11 | Tần suất 30' hard-code hay cấu hình | Hard-code (tạm thời) |
| Q12 | Template email/in-app | Không cố định, đủ thông tin tối thiểu |

---

## DANH SÁCH SCENARIOS BỊ LOẠI (khó giả lập)

| ID cũ | Mô tả | Lý do loại |
|-------|-------|-----------|
| TZ-01 | Test giả lập server UTC → tính theo GMT+7 | Cần thay đổi server timezone — ngoài tầm QA manual |
| TZ-02 | Tiếp nhận 23:59 giờ VN, NOW 00:01 | Cần can thiệp timestamp DB hoặc chờ đến giờ cụ thể |
| EH-02 | In-app insert fail (DB constraint) | Khó gây lỗi có kiểm soát |
| EH-03 | Job bị kill giữa chừng | Không thể reproducibly kill đúng thời điểm |

---

## GHI CHÚ THỰC THI

1. **Cần công cụ trigger job thủ công** (admin UI hoặc CLI) để kiểm soát thời điểm NOW — nếu không có, phải chờ chu kỳ 30' tự nhiên.
2. **Cần DB seed script** để setup `ngay_tiep_nhan` chính xác đến phút (không thể tạo qua UI vì UI dùng NOW).
3. **M1_001, M1_002 cần chạy thực tế theo chu kỳ 30'** — không thể fake timestamp, cần test observability qua log job.
4. Các TC **BVA giờ LV** (HD_SLA_006–014) rất nhạy cảm với công thức tính — nếu hệ thống tính khác đơn vị giờ LV (ví dụ dùng giây), cần recalc test data.

---

**Trạng thái:** ✅ Hoàn thành 6 bước AI-RBT. Sẵn sàng import vào Jira/TestRail/Excel.
