# Deep Review Report: So sánh 2 file ma trận phân quyền

**File 1 (older v2.1):** [`output/ma-tran-nguoi/Ma-tran-Phan-quyen.md`](../Ma-tran-Phan-quyen.md)  
  - Tổ chức theo UC (202 use case × 14 vai trò)
  - Dùng action codes: `C/R/U/D/A/P/X/W` — có semantic workflow (A=phê duyệt, P=công khai, X=execute)
  - Ngày cập nhật: 2026-04-02

**File 2 (newer v3.1, mình vừa generate):** [`output/permission-matrix-by-role.md`](../../permission-matrix-by-role.md)  
  - Tổ chức theo Role (11 role × 198 function × SRS matrix §3.4.2)
  - Dùng SRS codes: `C/R/R*/U/D/C†` (scope-aware)
  - Ngày cập nhật: 2026-04-21

**Nguồn so sánh:** Match theo UC number (UC99, UC100, ...). Chuẩn hóa action codes: Ma-tran `A/P/X` ≈ SRS `U*` (đều là update workflow state).

---

## ⚡ Executive Summary — Nhìn nhanh

| Số liệu | Giá trị |
|---------|---------|
| Tổng UC so sánh | 184 |
| UC chỉ có trong Ma-tran (file cũ) | 3 |
| UC chỉ có trong SRS-by-role (file mới) | 34 |
| UC có ≥1 discrepancy | 182 / 184 |
| Tổng discrepancy rows | 1403 |

**Breakdown loại lỗi:**

| Loại | Count | Nghĩa |
|------|-------|-------|
| `MATRAN_DENY_SRS_ALLOW` | 1011 | Ma-tran không liệt kê role, nhưng SRS cho phép (role có quyền trong entity matrix) |
| `MISMATCH` | 336 | Cả 2 có role nhưng action level khác nhau (vd Ma-tran R vs SRS CRUD*) |
| `SRS_DENY_MATRAN_ALLOW` | 38 | SRS nói `—` (không quyền), Ma-tran cho phép — có thể là bug 1 trong 2 file |
| `SRS_MISSING` | 18 | UC xuất hiện ở Ma-tran nhưng không có trong SRS-by-role |
| `EXTERNAL_ROLE` | 0 | Role hệ thống ngoài (Cổng PLQG, HT TTHC) — không nằm trong 11 SRS role |

### 🎯 Kết luận ngắn gọn

**3 nhóm nguyên nhân chính** gây ra 1,400+ discrepancy:

1. **[Bản chất khác nhau của 2 file]** Ma-tran mô tả *quyền truy cập UI screen* (ai mở được màn hình), SRS §3.4.2 mô tả *quyền truy cập entity data* (ai query được data). Hai view đều đúng nhưng không thể so sánh 1-1.

2. **[Lỗi file mới — mapping function → entity quá thô]** File mới `permission-matrix-by-role.md` gán entity cho function theo heuristic, nên 1 search UC (vd UC2 "Tìm kiếm vụ việc") bị ghi là entity VU_VIEC với quyền CRUD*, trong khi thực tế chỉ là R-only screen.

3. **[Lỗi file cũ — thiếu R cho các role khác]** Ma-tran v2.1 không ghi R cho CB_NV/CB_PD/NHT/TVV/CG/DN trên Danh mục (UC99-UC117). Thực tế ai cũng cần R để dùng dropdown lĩnh vực, loại hình hỗ trợ... trong form khác. SRS §3.4.2 ghi đúng.

---

## 🔴 Pattern 1 — Danh mục dùng chung: Ma-tran thiếu R cho 10/11 role

**UC ảnh hưởng:** UC99, UC100, UC101, UC102, UC103, UC104, UC105, UC106, UC107, UC110, UC111, UC116, UC117 (13 UC)

**Lỗi ở file nào:** **Ma-tran v2.1** thiếu — cần thêm R cho 10 role còn lại.

**Lý do:** Ma-tran chỉ ghi quyền **quản lý screen** (QTHT CRUD). Nhưng tất cả role khác cần R entity DANH_MUC để render dropdown (chọn lĩnh vực pháp lý khi tạo HOI_DAP, chọn loại hình HT khi tạo VU_VIEC, v.v.). SRS §3.4.2 ghi đúng: `DANH_MUC | CRUD | R | R | R | R | R | R | R | R | R | R`.

| UC | Chức năng | Ma-tran v2.1 | SRS §3.4.2 (file mới) | Verdict |
|----|-----------|--------------|----------------------|---------|
| UC99 | DM Lĩnh vực pháp lý | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC100 | DM Loại hình hỗ trợ | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC101 | DM Chương trình hỗ trợ | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC102 | DM Tình trạng vụ việc | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC103 | DM Cơ quan đơn vị | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC104 | DM Tổ chức tư vấn | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC105 | DM Loại doanh nghiệp | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC106 | DM Hồ sơ đề nghị HT | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC107 | DM Hồ sơ đề nghị TT | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC110 | DM Tiêu chí ĐG chi phí | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC111 | DM Loại tài khoản | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC116 | DM Loại hình tiếp nhận | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |
| UC117 | DM Kênh tiếp nhận | QTHT: CRUD | QTHT: CRUD + 10 role khác: R | 🔴 Ma-tran cần bổ sung R cho 10 role |

**Action recommend:**
- [ ] Update Ma-tran-Phan-quyen.md section 3.1 (Nhóm VIII): thêm ghi chú "Tất cả role khác: R (qua entity DANH_MUC — dùng để render dropdown UI)".
- [ ] Khi test phân quyền Danh mục: QTHT test CRUD screen. Các role khác test quyền R qua API `GET /danh-muc?loai=...` chứ không test screen access (screen = QTHT only).

---

## 🟡 Pattern 2 — Search/List UC: File mới over-grant CRUD*, thực tế chỉ R

**UC ảnh hưởng (ví dụ):** UC11, UC14, UC19 (tìm kiếm hỏi đáp), UC21/UC25/UC27/UC29/UC31 (tìm kiếm đào tạo), UC40/UC48/UC58/UC82 (tìm kiếm VV/DN).

**Lỗi ở file nào:** **File mới (permission-matrix-by-role.md)** — primary_entity mapping quá thô.

**Lý do:** File mới gán mỗi function 1 primary_entity (vd UC11 "Tìm kiếm hỏi đáp" → entity HOI_DAP → CRUD* cho CB_NV). Nhưng UC tìm kiếm chỉ R-only screen (không Create/Update/Delete). Entity HOI_DAP có CRUD* là toàn bộ lifecycle (qua nhiều UC khác như UC10, UC12, UC16), không phải UC tìm kiếm.

**Ví dụ UC2 "Tìm kiếm Vụ việc đã tiếp nhận":**

| Role | Ma-tran v2.1 | File mới (SRS) | Thực tế nên là |
|------|--------------|---------------|----------------|
| CB_NV_TW/BN/DP | R | CRUD* (sai — dùng entity VU_VIEC) | R-only |
| CB_PD_TW/BN/DP | R | RU* | R-only |

**Action recommend:**
- [ ] File mới cần **secondary_operation** column cho mỗi function. UC "Tìm kiếm X" → operation = R, không dùng quyền entity đầy đủ.
- [ ] Tester: khi test UC search, verify chỉ có button R (Xem/Tìm kiếm), KHÔNG có Create/Delete button dù entity cho phép.

**Pattern tương tự — bảng tổng:**

| UC | Chức năng | Ma-tran CB_NV | File mới CB_NV (sai) | Thực tế |
|----|-----------|----------------|----------------------|---------|
| UC2 | TH Vụ việc đã tiếp nhận | R | CRUD* | R-only |
| UC3 | TH Vụ việc đang hỗ trợ | R | CRUD* | R-only |
| UC4 | TH Vụ việc đã hoàn thành | R | CRUD* | R-only |
| UC5 | TH Khóa ĐT đang diễn ra | R | CRUD* | R-only |
| UC6 | TH Khóa ĐT đã diễn ra | R | CRUD* | R-only |
| UC7 | TH Số CG/TVV | R | CRUD* | R-only |
| UC11 | Tìm kiếm hỏi đáp TH | R | CRU*D | R-only |
| UC14 | Tìm kiếm hỏi đáp đã TN | R | CRU*D | R-only |
| UC21 | Tìm kiếm CTĐT | R | CRUD* | R-only |
| UC25 | Tìm kiếm kết quả ĐT | R | CRU* | R-only |
| UC27 | Tìm kiếm tài liệu ĐT | R | CRUD* | R-only |
| UC29 | Tìm kiếm NH câu hỏi | R | CRUD* | R-only |
| UC31 | Tìm kiếm giảng viên | R | CRUD* | R-only |
| UC40 | Tìm kiếm TVV | R | CRUD* | R-only |
| UC48 | QL lịch sử hỗ trợ TVV | R | CRUD* | R-only |
| UC58 | Tìm kiếm hồ sơ VV | R | CRUD* | R-only |
| UC82 | Tìm kiếm DN | R | CRUD* | R-only |
| UC165 | Tìm kiếm CT HTPL | R | CRUD* | R-only |

---

## 🟡 Pattern 3 — Dashboard (UC1-UC9): File mới không map đúng (FR-01 Dashboard)

**UC ảnh hưởng:** UC1-UC9 (Nhóm I — Bảng điều khiển)

**Lỗi ở file nào:** **File mới** có note "Dashboard reads data from nhiều entity — không có primary". Hiện tại gán entity mismatching (vd UC2 → VU_VIEC CRUD*).

**Ma-tran đúng:** Dashboard R-only, data lọc theo VPD.

**Action recommend:**
- [ ] File mới FR-01 functions cần override primary_entity = None + gán quyền thủ công `R` cho CB_NV/CB_PD, — cho các role khác.

| UC | Chức năng | Ma-tran | File mới | Đúng |
|----|-----------|---------|----------|------|
| UC1 | TH Hỏi đáp, vướng mắc | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRU*D, CB_NV_BN:CRU*D, CB_NV_DP:CRU*D, CB_PD_TW:R, CB_PD_BN:R*, | Ma-tran ✓ |
| UC2 | TH Vụ việc đã tiếp nhận | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRUD*, CB_NV_BN:CRUD*, CB_NV_DP:CRUD*, CB_PD_TW:RU*, CB_PD_BN:R | Ma-tran ✓ |
| UC3 | TH Vụ việc đang hỗ trợ | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRUD*, CB_NV_BN:CRUD*, CB_NV_DP:CRUD*, CB_PD_TW:RU*, CB_PD_BN:R | Ma-tran ✓ |
| UC4 | TH Vụ việc đã hoàn thành | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRUD*, CB_NV_BN:CRUD*, CB_NV_DP:CRUD*, CB_PD_TW:RU*, CB_PD_BN:R | Ma-tran ✓ |
| UC5 | TH Khóa ĐT đang diễn ra | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRUD*, CB_NV_BN:CRUD*, CB_NV_DP:CRUD*, CB_PD_TW:RU*, CB_PD_BN:R | Ma-tran ✓ |
| UC6 | TH Khóa ĐT đã diễn ra | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRUD*, CB_NV_BN:CRUD*, CB_NV_DP:CRUD*, CB_PD_TW:RU*, CB_PD_BN:R | Ma-tran ✓ |
| UC7 | TH Số CG/TVV | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | QTHT:R, CB_NV_TW:CRUD*, CB_NV_BN:CRUD*, CB_NV_DP:CRUD*, CB_PD_TW:RU*, CB_PD_BN:R | Ma-tran ✓ |
| UC8 | Biểu đồ ĐG hiệu quả | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R |  | Ma-tran ✓ |
| UC9 | Biểu đồ CL đào tạo | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R |  | Ma-tran ✓ |

---

## 🟡 Pattern 4 — Báo cáo (UC120-UC142): File mới over-grant CU, thực tế R-only

**UC ảnh hưởng:** UC120-UC142 (23 UC báo cáo).

**Lỗi:** File mới gán entity BAO_CAO với quyền `CRU*` cho CB_NV và `RU*` cho CB_PD (theo SRS matrix BAO_CAO row). Thực tế báo cáo chỉ R (xem + xuất), không Create/Update record báo cáo.

**Ma-tran đúng:** Chỉ R cho CB_NV và CB_PD.

**Nguyên nhân:** SRS §3.4.2 entity BAO_CAO có CRU* nghĩa là "có thể tạo/sửa definition báo cáo (template)", không phải "tạo record báo cáo". UC120-UC142 là xem kết quả báo cáo (R).

**Action recommend:**
- [ ] File mới override FR-11 functions: quyền = R thay vì entity full CRU*.
- [ ] Hoặc: dùng secondary_operation = R cho mọi UC "BC *".

| UC | Chức năng | Ma-tran | File mới (sai) | Đúng |
|----|-----------|---------|----------------|------|
| UC120 | BC Hỏi đáp/vướng mắc | CB_NV/CB_PD: R | CB_NV: CRU*, CB_PD: RU* | CB_NV/CB_PD: R |
| UC121 | BC VV đã tiếp nhận | CB_NV/CB_PD: R | CB_NV: CRU*, CB_PD: RU* | CB_NV/CB_PD: R |
| UC122 | BC VV đang hỗ trợ | CB_NV/CB_PD: R | CB_NV: CRU*, CB_PD: RU* | CB_NV/CB_PD: R |
| UC128 | BC Kết quả ĐT | CB_NV/CB_PD: R | CB_NV: CRU*, CB_PD: RU* | CB_NV/CB_PD: R |
| UC131 | BC Đánh giá hiệu quả | CB_NV/CB_PD: R | CB_NV: CRU*, CB_PD: RU* | CB_NV/CB_PD: R |
| UC142 | — | CB_NV/CB_PD: R | CB_NV: CRU*, CB_PD: RU* | CB_NV/CB_PD: R |

---

## 🔴 Pattern 5 — Xung đột nghiêm trọng cần verify với BA

### 5.1. UC191 — Đăng ký tài khoản (self-registration DN)

**Ma-tran v2.1:**
- DN: C (self-register) ✓
- QTHT: CRUD ✓

**File mới (SRS-by-role):**
- QTHT: CRUD ✓
- DN: `—` (KHÔNG quyền trên entity TAI_KHOAN) ✗

**Xung đột:** Ma-tran đúng với use case (DN tự đăng ký qua cổng PLQG → tạo TAI_KHOAN). SRS entity matrix §3.4.2 ghi DN: — trên TAI_KHOAN là đúng dưới góc độ "DN không truy cập bảng TAI_KHOAN trong CMS" — nhưng UC191 là flow tạo tài khoản qua API inbound.

**Kết luận:** Cả 2 đúng theo góc nhìn riêng. Tester cần test:
- DN: tạo tài khoản qua `POST /api/v1/auth/register` (Cổng PLQG) — OK
- DN login CMS → truy cập Quản lý tài khoản NSD → 403 (đúng với SRS matrix)

### 5.2. UC194 — Đồng bộ tài khoản VNeID

**Ma-tran v2.1:**
- QTHT: CRUD (trigger thủ công) ✓
- Tất cả người dùng đã đăng nhập: R (xem trạng thái đồng bộ?)

**File mới:** QTHT: CRUD, các role khác: — (theo entity TAI_KHOAN)

**Verdict:** Ma-tran v2.1 cho "Tất cả người dùng R" không khớp entity TAI_KHOAN (các role đều `—` trên TAI_KHOAN). Likely Ma-tran v2.1 lỗi — UC194 là background job + QTHT trigger, không phải end-user feature.

**Action:** Verify với BA. Nếu Ma-tran v2.1 đúng → SRS matrix cần add "R on TAI_KHOAN" cho các role khác (cho xem trạng thái VNeID của chính mình).

### 5.3. UC192, UC193 — Đăng nhập/xuất VNeID

**Ma-tran v2.1:**
- TVV: X, CG: X, NHT: X

**File mới:** TVV/CG/NHT: — (theo entity TAI_KHOAN)

**Verdict:** Ma-tran đúng — TVV/CG/NHT phải login VNeID được (tier 3 SSO). SRS entity matrix có gap vì không có action "login/logout" trong CRUD code. Cần bổ sung riêng.

---

## 🔵 Pattern 6 — UC chỉ có trong Ma-tran (18 UC)

Các UC này có trong Ma-tran nhưng không có trong file mới vì:
- Role external (Cổng PLQG, HT TTHC, HT khác, Hệ thống tự động) — nằm ngoài 11 SRS role
- Hoặc UC không được SRS v3.1 FR files cover (vd UC147-153 TV Chuyên sâu nhóm X.1)

| UC | Chức năng | Role Ma-tran | Lý do không trong file mới |
|----|-----------|--------------|------------------------------|
| UC8 | Biểu đồ ĐG hiệu quả | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | UC chưa map trong SRS-by-role |
| UC9 | Biểu đồ CL đào tạo | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | UC chưa map trong SRS-by-role |
| UC163e | Tìm kiếm HĐ tư vấn | CB_NV_TW:R, CB_NV_BN:R, CB_NV_DP:R, CB_PD_TW:R, CB_PD_BN:R, CB_PD_DP:R | UC chưa map trong SRS-by-role |

---

## 🔵 Pattern 7 — UC chỉ có trong file mới (34 UC)

File mới parse từ SRS v3.1 FR files có 34 UC không có trong Ma-tran v2.1 — phần lớn là UC mới (v3.0, v3.1) hoặc function không có UC number.

| UC | Chức năng (từ SRS v3.1) | FR code |
|----|------------------------|---------|
| UC53 | Tiếp nhận hồ sơ qua DVC | FR-V.I-03 |
| UC55 | Tiếp nhận hồ sơ từ hệ thống khác | FR-V.I-05 |
| UC62 | Thông báo kết quả tiếp nhận | FR-V.I-12 |
| UC68 | Tiếp nhận hồ sơ từ DVC | FR-V.II-01 |
| UC71 | Thông báo kết quả kiểm tra qua DVC | FR-V.II-04 |
| UC77 | Thông báo kết quả thẩm định | FR-V.II-10 |
| UC98 | Chia sẻ biểu mẫu qua API trực tiếp | FR-VII-07 |
| UC132 | BC Vụ việc theo loại hình DN | FR-IX-13 |
| UC133 | BC Vụ việc theo thời gian chi tiết | FR-IX-14 |
| UC134 | BC Chi phí chi trả hỗ trợ | FR-IX-15 |
| UC135 | BC Chi phí theo đơn vị | FR-IX-16 |
| UC136 | BC Chi phí theo lĩnh vực | FR-IX-17 |
| UC137 | BC Chi phí theo loại hình DN | FR-IX-18 |
| UC138 | BC Chi phí theo thời gian | FR-IX-19 |
| UC139 | BC Số lượng CT hỗ trợ | FR-IX-20 |
| UC140 | BC CT theo đơn vị | FR-IX-21 |
| UC141 | BC CT theo lĩnh vực | FR-IX-22 |
| UC142 | BC CT theo thời gian | FR-IX-23 |
| UC149 | Tiếp nhận nội dung tư vấn với chuyên gia | FR-X.1-03 |
| UC151 | Tiếp nhận hồ sơ pháp lý doanh nghiệp | FR-X.1-05 |
| UC153 | Tiếp nhận đánh giá chất lượng tư vấn với chuyên gia | FR-X.1-07 |
| UC173 | API Chia sẻ đào tạo | FR-XII-03 |
| UC174 | API Tìm kiếm đào tạo | FR-XII-04 |
| UC175 | API Chia sẻ CG/TVV | FR-XII-05 |
| UC176 | API Tìm kiếm CG/TVV | FR-XII-06 |
| UC177 | API Chia sẻ vụ việc | FR-XII-07 |
| UC178 | API Tìm kiếm vụ việc | FR-XII-08 |
| UC179 | API Chia sẻ đánh giá hiệu quả | FR-XII-09 |
| UC181 | API Chia sẻ biểu mẫu | FR-XII-11 |
| UC182 | API Tìm kiếm biểu mẫu | FR-XII-12 |
| UC185 | API Chia sẻ CT HTPLDN | FR-XII-15 |
| UC186 | API Tìm kiếm CT HTPLDN | FR-XII-16 |
| UC189 | API Chia sẻ hồ sơ pháp lý DN | FR-XII-17 |
| UC190 | API Tìm kiếm hồ sơ pháp lý DN | FR-XII-18 |

**Action:** Ma-tran v2.1 cần bổ sung các UC mới này (v3.0/v3.1 scope). BA cần review và update.

---

## 🔴 Pattern 8 — SRS nói DENY (`—`) nhưng Ma-tran cho phép (38 rows)

Cả 2 file disagree dứt khoát — 1 trong 2 phải sai. Đây là case quan trọng nhất cần fix.

| UC | Chức năng | Role | Ma-tran nói | SRS nói | Ghi chú verify |
|----|-----------|------|-------------|---------|----------------|
| UC27 | Tìm kiếm tài liệu | TVV | R | — | Verify với BA |
| UC27 | Tìm kiếm tài liệu | CG | R | — | Verify với BA |
| UC41 | QL đăng ký tham gia MLTV | NHT | C | — | Verify với BA |
| UC42 | Cập nhật hồ sơ năng lực | NHT | U | — | Verify với BA |
| UC60 | Xác nhận tham gia HT | TVV | X | — | Verify với BA |
| UC81 | QL hồ sơ DN | NHT | R | — | Verify với BA |
| UC118 | Đăng nhập | CB_NV_TW | X | — | Verify với BA |
| UC118 | Đăng nhập | CB_NV_BN | X | — | Verify với BA |
| UC118 | Đăng nhập | CB_NV_DP | X | — | Verify với BA |
| UC118 | Đăng nhập | CB_PD_TW | X | — | Verify với BA |
| UC118 | Đăng nhập | CB_PD_BN | X | — | Verify với BA |
| UC118 | Đăng nhập | CB_PD_DP | X | — | Verify với BA |
| UC119 | Đăng xuất | CB_NV_TW | X | — | Verify với BA |
| UC119 | Đăng xuất | CB_NV_BN | X | — | Verify với BA |
| UC119 | Đăng xuất | CB_NV_DP | X | — | Verify với BA |
| UC119 | Đăng xuất | CB_PD_TW | X | — | Verify với BA |
| UC119 | Đăng xuất | CB_PD_BN | X | — | Verify với BA |
| UC119 | Đăng xuất | CB_PD_DP | X | — | Verify với BA |
| UC147 | QL nội dung tư vấn với CG | NHT | R | — | Verify với BA |
| UC148 | Tìm kiếm nội dung TV với CG | NHT | R | — | Verify với BA |
| UC150 | QL hồ sơ PL doanh nghiệp | NHT | C+D+R+U | — | Verify với BA |
| UC191 | Đăng ký tài khoản | DN | C | — | DN self-register qua API — Ma-tran đúng (flow), SRS đúng (CMS access) |
| UC192 | Đăng nhập VNeID | NHT | X | — | VNeID SSO login — Ma-tran đúng |
| UC192 | Đăng nhập VNeID | TVV | X | — | VNeID SSO login — Ma-tran đúng |
| UC192 | Đăng nhập VNeID | CG | X | — | VNeID SSO login — Ma-tran đúng |
| UC193 | Đăng xuất VNeID | NHT | X | — | VNeID SSO login — Ma-tran đúng |
| UC193 | Đăng xuất VNeID | TVV | X | — | VNeID SSO login — Ma-tran đúng |
| UC193 | Đăng xuất VNeID | CG | X | — | VNeID SSO login — Ma-tran đúng |
| UC194 | Đồng bộ tài khoản VNeID | CB_NV_TW | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | CB_NV_BN | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | CB_NV_DP | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | CB_PD_TW | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | CB_PD_BN | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | CB_PD_DP | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | DN | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | NHT | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | TVV | R | — | Verify với BA |
| UC194 | Đồng bộ tài khoản VNeID | CG | R | — | Verify với BA |

---

## 📋 Chi tiết full per-UC (tra cứu)

Để tester tra cứu chi tiết từng UC. Chỉ show UC có ≥1 discrepancy.

### UC10 — QL thông tin hỏi đáp

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRU*D | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRU*D | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRU*D | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC12 — Tiếp nhận xử lý

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+U | CRU*D | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_DP` | C+U | CRU*D | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_TW` | C+U | CRU*D | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC13 — QL thông tin tiếp nhận

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRU*D | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRU*D | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRU*D | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC15 — Phân công xử lý

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRU*D | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRU*D | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRU*D | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC16 — Phản hồi câu hỏi

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+U | CRU*D | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_DP` | C+U | CRU*D | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_TW` | C+U | CRU*D | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC17 — Công khai phản hồi

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A+P | R* | 🟡 thêm ['U'] trong Ma-tran + thêm ['R'] trong SRS |
| `CB_PD_DP` | A+P | R* | 🟡 thêm ['U'] trong Ma-tran + thêm ['R'] trong SRS |
| `CB_PD_TW` | A+P | R | 🟡 thêm ['U'] trong Ma-tran + thêm ['R'] trong SRS |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC18 — QL câu hỏi đã xử lý

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | R | R* | ✅ Khớp |
| `CB_PD_DP` | R | R* | ✅ Khớp |
| `CB_PD_TW` | R | R | ✅ Khớp |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC19 — Tìm kiếm CQ đã xử lý

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | R | R* | ✅ Khớp |
| `CB_PD_DP` | R | R* | ✅ Khớp |
| `CB_PD_TW` | R | R | ✅ Khớp |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC20 — QL chương trình ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC22 — QL đăng ký ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R+U | RU* | ✅ Khớp |
| `CB_NV_DP` | R+U | RU* | ✅ Khớp |
| `CB_NV_TW` | R+U | RU* | ✅ Khớp |
| `CB_PD_BN` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `CB_PD_DP` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `CB_PD_TW` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC23 — Đăng ký tham gia học tập

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | C | R | 🟡 thêm ['C'] trong Ma-tran + thêm ['R'] trong SRS |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC24 — QL kiểm tra, ĐG KQ

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC26 — QL kho tài liệu

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC28 — QL ngân hàng câu hỏi

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC30 — QL giảng viên

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC32 — QL đề xuất ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | R* | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_NV_DP` | C+D+R+U | R* | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_NV_TW` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | C†RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC33 — Lập kế hoạch ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_NV_DP` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_NV_TW` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC34 — Phê duyệt kế hoạch ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC35 — Công khai kế hoạch

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC36 — Ghi nhận kết quả

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_DP` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_TW` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC37 — Phê duyệt kết quả ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC38 — Công bố kết quả ĐT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | P | CRU* | 🟡 thêm ['C', 'R'] trong SRS |
| `CB_NV_DP` | P | CRU* | 🟡 thêm ['C', 'R'] trong SRS |
| `CB_NV_TW` | P | CRU* | 🟡 thêm ['C', 'R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC39 — QL tư vấn viên

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC41 — QL đăng ký tham gia MLTV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | C | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC42 — Cập nhật hồ sơ năng lực

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | U | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC43 — QL hồ sơ TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_DP` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_TW` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC44 — Thẩm định hồ sơ TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC45 — Phê duyệt hồ sơ TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC46 — Cập nhật DS MLTV công khai

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC47 — Đánh giá TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_DP` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_TW` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC49 — Cập nhật thông tin TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC50 — Cập nhật TT hoạt động TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC51 — QL hồ sơ yêu cầu HTPL

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC52 — Gửi hồ sơ yêu cầu (DN)

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | C | R* | 🟡 thêm ['C'] trong Ma-tran + thêm ['R'] trong SRS |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC53 — Tiếp nhận HS qua DVC

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC54 — Nhập HS yêu cầu thủ công

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C | CRUD* | 🟡 thêm ['D', 'R', 'U'] trong SRS |
| `CB_NV_DP` | C | CRUD* | 🟡 thêm ['D', 'R', 'U'] trong SRS |
| `CB_NV_TW` | C | CRUD* | 🟡 thêm ['D', 'R', 'U'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC55 — Tiếp nhận HS từ HT khác

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC56 — Kiểm tra hồ sơ yêu cầu

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_DP` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_TW` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC57 — QL hồ sơ vụ việc

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC59 — Lựa chọn người hỗ trợ

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC60 — Xác nhận tham gia HT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | X | RU* | 🟡 thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | X | — | 🔴 SRS deny, Ma-tran allow |

### UC61 — Trình phê duyệt VV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC62 — Thông báo KQ tiếp nhận

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC63 — Phê duyệt hồ sơ VV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC64 — DN nhận thông báo

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | R | R* | ✅ Khớp |
| `NHT` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC65 — NHT cập nhật KQ VV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | C+U | CRU* | 🟡 thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC66 — CB NV cập nhật KQ VV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC67 — Đánh giá KQ vụ việc

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `CB_PD_DP` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `CB_PD_TW` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `DN` | C+U | R* | 🟡 thêm ['C', 'U'] trong Ma-tran + thêm ['R'] trong SRS |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC68 — Tiếp nhận HS từ DVC

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC69 — QL HS đề nghị HT chi phí

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC70 — Kiểm tra HS đề nghị

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_DP` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_TW` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC71 — Thông báo KQ kiểm tra

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC72 — Đánh giá HS theo tiêu chí

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_DP` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_NV_TW` | C+U | CRUD* | 🟡 thêm ['D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC73 — QL HS đề nghị thanh toán

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC74 — Gửi HS đề nghị thanh toán

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC75 — Nhận TB KQ thanh toán

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | R | R* | ✅ Khớp |

### UC76 — Thẩm định HS thanh toán

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC77 — Thông báo KQ thẩm định

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC78 — Trình PD hồ sơ TT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC79 — Phê duyệt HS thanh toán

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC80 — Cập nhật KQ xử lý HS

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | U | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C†R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC81 — QL hồ sơ DN

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | R | R* | ✅ Khớp |
| `CB_PD_DP` | R | R* | ✅ Khớp |
| `CB_PD_TW` | R | R* | ✅ Khớp |
| `DN` | R | RU* | 🟡 thêm ['U'] trong SRS |
| `NHT` | R | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC83 — Lập kế hoạch đánh giá

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_NV_DP` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_NV_TW` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC84 — Thiết lập tiêu chí ĐG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+R+U | R* | 🟡 thêm ['C', 'U'] trong Ma-tran |
| `CB_NV_DP` | C+R+U | R* | 🟡 thêm ['C', 'U'] trong Ma-tran |
| `CB_NV_TW` | C+R+U | R* | 🟡 thêm ['C', 'U'] trong Ma-tran |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC85 — Phân công người ĐG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | R | 🟡 thêm ['U'] trong Ma-tran + thêm ['R'] trong SRS |
| `CB_NV_DP` | X | R | 🟡 thêm ['U'] trong Ma-tran + thêm ['R'] trong SRS |
| `CB_NV_TW` | X | R | 🟡 thêm ['U'] trong Ma-tran + thêm ['R'] trong SRS |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | CRUD | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC86 — Phê duyệt phân công

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC87 — Chọn vụ việc đánh giá

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_DP` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_NV_TW` | R+U | CRUD* | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC88 — Thực hiện đánh giá

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+U | CRU* | 🟡 thêm ['R'] trong SRS |
| `CB_NV_DP` | C+U | CRU* | 🟡 thêm ['R'] trong SRS |
| `CB_NV_TW` | C+U | CRU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC89 — Lập báo cáo đánh giá

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+R+U | CRU* | ✅ Khớp |
| `CB_NV_DP` | C+R+U | CRU* | ✅ Khớp |
| `CB_NV_TW` | C+R+U | CRU* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC90 — Trình PD báo cáo ĐG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC91 — Phê duyệt báo cáo ĐG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC92 — QL thư mục biểu mẫu

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC93 — Tìm kiếm thư mục BM

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_NV_DP` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_NV_TW` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_PD_BN` | R | R* | ✅ Khớp |
| `CB_PD_DP` | R | R* | ✅ Khớp |
| `CB_PD_TW` | R | R* | ✅ Khớp |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC94 — Công khai thư mục BM

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC95 — QL biểu mẫu, hợp đồng

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC96 — Tìm kiếm biểu mẫu

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_NV_DP` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_NV_TW` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_PD_BN` | R | R* | ✅ Khớp |
| `CB_PD_DP` | R | R* | ✅ Khớp |
| `CB_PD_TW` | R | R* | ✅ Khớp |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC97 — Nhập biểu mẫu hàng loạt

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC98 — Chia sẻ BM qua API

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC108 — Cấu hình SLA

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | C+D+R+U | CRUD | ✅ Khớp |

### UC109 — DM Tiêu chí ĐG hiệu quả

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | C+D+R+U | CRUD | ✅ Khớp |

### UC112 — Quản lý vai trò

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | C+D+R+U | CRUD | ✅ Khớp |

### UC114 — Phân quyền dữ liệu

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | C+R+U | CRUD | 🟡 thêm ['D'] trong SRS |

### UC115 — Phân quyền chức năng

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | C+R+U | CRUD | 🟡 thêm ['D'] trong SRS |

### UC118 — Đăng nhập

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_DP` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_TW` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_BN` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_DP` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_TW` | X | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | X | CRUD | 🟡 thêm ['C', 'D', 'R'] trong SRS |

### UC119 — Đăng xuất

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_DP` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_TW` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_BN` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_DP` | X | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_TW` | X | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | X | CRUD | 🟡 thêm ['C', 'D', 'R'] trong SRS |

### UC147 — QL nội dung tư vấn với CG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | R | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC148 — Tìm kiếm nội dung TV với CG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_NV_DP` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_NV_TW` | R | CRUD* | 🟡 thêm ['C', 'D', 'U'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | R | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC149 — Tiếp nhận nội dung TV với CG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC150 — QL hồ sơ PL doanh nghiệp

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | C+D+R+U | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC151 — Tiếp nhận hồ sơ PL DN

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC152 — QL tư liệu PL của vụ việc

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_NV_DP` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_NV_TW` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | CRUD | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC153 — Tiếp nhận ĐG chất lượng TV với CG

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC158 — QL kho câu hỏi/tư vấn

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_NV_DP` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_NV_TW` | C+D+R+U | R | 🟡 thêm ['C', 'D', 'U'] trong Ma-tran |
| `CB_PD_BN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | CRUD | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC159 — QL tư vấn nhanh

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_NV_DP` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_NV_TW` | C+R+U | CRUD* | 🟡 thêm ['D'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC160 — DN gửi câu hỏi

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | C | R | 🟡 thêm ['C'] trong Ma-tran + thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC161 — DN tìm kiếm phản hồi

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | R | R | ✅ Khớp |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC162 — DN đánh giá nội dung

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | C+U | R | 🟡 thêm ['C', 'U'] trong Ma-tran + thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC163e — Tìm kiếm HĐ tư vấn

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_DP` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_TW` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_BN` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_DP` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_TW` | R | — | 🔴 SRS deny, Ma-tran allow |

### UC163 — QL Hợp đồng tư vấn

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC164 — QL chương trình HTPL

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC166 — Trình PD chương trình

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | X | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC167 — Phê duyệt CT HTPL

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC168 — Công bố kế hoạch CT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | P | CRUD* | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC169 — Lập BC kết quả CT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+R+U | CRU* | ✅ Khớp |
| `CB_NV_DP` | C+R+U | CRU* | ✅ Khớp |
| `CB_NV_TW` | C+R+U | CRU* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC170 — Trình PD báo cáo CT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRU* | 🟡 thêm ['C', 'R'] trong SRS |
| `CB_NV_DP` | X | CRU* | 🟡 thêm ['C', 'R'] trong SRS |
| `CB_NV_TW` | X | CRU* | 🟡 thêm ['C', 'R'] trong SRS |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC171 — Gửi KQ lên TW

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | X | CRU*D | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_DP` | X | CRU*D | 🟡 thêm ['C', 'D', 'R'] trong SRS |
| `CB_NV_TW` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC172 — TW tổng hợp BC

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU*D | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | R+U | CRU*D | 🟡 thêm ['C', 'D'] trong SRS |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | C† | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC173 — API Chia sẻ hỏi đáp

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC174 — API Tìm kiếm hỏi đáp

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC175 — API Chia sẻ đào tạo

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC176 — API Tìm kiếm đào tạo

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CG` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC177 — API Chia sẻ CG/TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC178 — API Tìm kiếm CG/TVV

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC179 — API Chia sẻ vụ việc TGPL

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC181 — API Chia sẻ đánh giá

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC182 — API Tìm kiếm đánh giá

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `NHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC185 — API Chia sẻ TV chuyên sâu

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC186 — API Tìm kiếm TV CS

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC189 — API Chia sẻ hồ sơ pháp lý DN

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC190 — API Tìm kiếm hồ sơ pháp lý DN

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRUD* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | R* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `DN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC191 — Đăng ký tài khoản

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `DN` | C | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | C+D+R+U | CRUD | ✅ Khớp |

### UC192 — Đăng nhập VNeID

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CG` | X | — | 🔴 SRS deny, Ma-tran allow |
| `NHT` | X | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | CRUD | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | X | — | 🔴 SRS deny, Ma-tran allow |

### UC193 — Đăng xuất VNeID

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CG` | X | — | 🔴 SRS deny, Ma-tran allow |
| `NHT` | X | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | — | CRUD | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `TVV` | X | — | 🔴 SRS deny, Ma-tran allow |

### UC194 — Đồng bộ tài khoản VNeID

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_DP` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_NV_TW` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_BN` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_DP` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CB_PD_TW` | R | — | 🔴 SRS deny, Ma-tran allow |
| `CG` | R | — | 🔴 SRS deny, Ma-tran allow |
| `DN` | R | — | 🔴 SRS deny, Ma-tran allow |
| `NHT` | R | — | 🔴 SRS deny, Ma-tran allow |
| `QTHT` | C+D+R+U | CRUD | ✅ Khớp |
| `TVV` | R | — | 🔴 SRS deny, Ma-tran allow |

### UC195 — QL đợt báo cáo CT HTPLDN

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_DP` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_NV_TW` | C+D+R+U | CRUD* | ✅ Khớp |
| `CB_PD_BN` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_DP` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_TW` | — | RU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

### UC196 — PD BC kết quả thực hiện CT

| Role | Ma-tran v2.1 | File mới (SRS) | Trạng thái |
|------|--------------|----------------|------------|
| `CB_NV_BN` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_DP` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_NV_TW` | — | CRU* | 🟡 Ma-tran không liệt kê, SRS cho phép |
| `CB_PD_BN` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_DP` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `CB_PD_TW` | A | RU* | 🟡 thêm ['R'] trong SRS |
| `QTHT` | — | R | 🟡 Ma-tran không liệt kê, SRS cho phép |

---

## 💡 Recommendation — Hành động cần làm

### Ưu tiên cao (fix trước khi test phân quyền):

1. **[Ma-tran v2.1]** Thêm R cho 10 role trên Danh mục (UC99-UC117, trừ UC108 SLA + UC109 tiêu chí ĐG hiệu quả) — **Pattern 1**.
2. **[File mới]** Override primary_entity cho search UC (UC11/14/19/21/25/27/29/31/40/48/58/82/165) → quyền R-only thay vì entity CRUD — **Pattern 2**.
3. **[File mới]** Override FR-01 Dashboard functions (UC1-UC9) → R-only cho CB_NV/CB_PD — **Pattern 3**.
4. **[File mới]** Override FR-11 Báo cáo functions (UC120-UC142) → R-only — **Pattern 4**.
5. **[Cả 2 file]** Verify với BA: UC191 (DN self-register), UC192/193/194 (VNeID flow). Cần bổ sung SRS entity matrix thêm action "login/sync" hoặc Ma-tran xác nhận sai — **Pattern 5**.

### Ưu tiên trung bình:

6. **[Ma-tran v2.1]** Bổ sung 34 UC v3.0/v3.1 (FR-X-NEW-01, FR-II-NEW-01, FR-II-NEW-02, v.v.) — **Pattern 7**.
7. **[File mới]** Bổ sung external role (Cổng PLQG, HT TTHC, HT khác) cho 18 UC API/inbound — **Pattern 6**.

### Cho tester:

**Trong thời gian chưa fix:**
- Dùng **Ma-tran v2.1** làm source of truth cho **quyền truy cập SCREEN** (who can click which menu).
- Dùng **file mới (permission-matrix-by-role.md)** làm source cho **quyền truy cập DATA** (who can query which API/entity).
- Xung đột nghiêm trọng (Pattern 5, Pattern 8) → STOP, escalate BA.

---

## 📎 Appendix: Action code translation key

| Ma-tran code | SRS code tương đương | Nghĩa |
|--------------|----------------------|-------|
| `C` | `C` | Create — tạo bản ghi mới |
| `R` | `R` hoặc `R*` | Read — xem/tìm kiếm (R* = scoped theo đơn vị) |
| `U` | `U` | Update — sửa bản ghi |
| `D` | `D` | Delete soft — xóa mềm |
| `A` (Phê duyệt) | `U*` workflow | Update trường status sang "Đã duyệt" |
| `P` (Công khai) | `U*` workflow | Update trường `la_cong_khai=true` |
| `X` (Execute/Submit) | `C` hoặc `U*` | Tùy context: phân công = U*, gửi hồ sơ = C |
| `W` (API write) | `C†` | Create via API inbound |
| `—` | `—` | Không quyền — truy cập → 403 |

---

*Report generated: 2026-04-21 | Script: `/tmp/gen_report.py` | Source: deep-compare {matran_data.json, srs_data.json}*