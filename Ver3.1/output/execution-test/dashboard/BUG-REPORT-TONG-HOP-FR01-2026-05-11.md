# BUG REPORT TỔNG HỢP — FR-I Dashboard (Phase B W5.3)

> **Ngày**: 2026-05-11
> **Module**: FR-I Dashboard (Nhóm I) — 11 FR + 1 SCR + 5 BR + 9 entity referenced
> **Wave**: W5.3 (LỚP 5 — Tổng hợp & Đầu ra)
> **Phase**: B — execution sweep tất cả TC file `01..08` (178 TC v3.5 sau Codex apply)
> **Tester**: QA Automation Lead
> **Tooling**: chrome-devtools MCP (headless+isolated) + NotebookLM MCP
> **App env**: `http://103.172.236.130:3000/` (R7 seed snapshot)
> **2-source verified**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (conv `eb128870-442a-4853-a2bf-19fbd0ed60e0`) + SRS local `input/srs-v3/srs-fr-01-dashboard-v3.1.md` (lines 138-150, 168-225, 208-213, 715-716, 782-790, 794-797)

---

## 🔄 Tổng quan & nguồn dữ liệu test

| Source | Endpoint | Giá trị quan sát |
|---|---|---|
| Dashboard tổng | `GET /api/v1/dashboard?nam=2026&tuNgay=2026-01-01&denNgay=2026-05-11` | 9 KPIs, missing 6/12 TPL outputs |
| Chart UC8 | `GET /api/v1/dashboard/chart/hieu-qua-ho-tro?...` | hasData=true, chartData[1 entry] |
| Chart UC9 | `GET /api/v1/dashboard/chart/chat-luong-dao-tao?...` | hasData=true, tongHocVien=5, diemTb=6.5, tyLeDat=60 |
| VV list | `GET /api/v1/vu-viecs?pageSize=100` | total=30, byState 10 trạng thái |
| HD list | `GET /api/v1/hoi-daps?pageSize=100` | total=30, MOI=6 |
| KH list | `GET /api/v1/khoa-hocs?pageSize=100` | total=7, DANG_DIEN_RA=1, DA_KET_THUC=2, HOAN_THANH=2 |
| TVV list | `GET /api/v1/tu-van-viens?pageSize=100` | total=45, HOAT_DONG=8 |

**Test accounts dùng** (per `input/users.csv`):
- `cb_nv_tw_01 / Secret@123` (CB_NV_TW + CB_PD_TW + residue QA_VT_DEL_TEST_R7) → primary tester
- `cb_nv_dp_01 / Secret@123` (CB_NV_DP STP-AG) → BR-AUTH-08 scope test
- `nht_01 / Secret@123` (NHT STP-AG) → Permission 403 test

OTP default = `666666` (per memory `feedback_otp_default.md`).

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Phase B 2026-05-11 | Block ship? |
|---|---|---|
| 🔴 BUG Critical | **8** | YES |
| 🟠 BUG High | **2** | YES |
| 🟡 BUG Major | **2** | NO |
| 🟢 BUG Medium | **1** | NO |
| 🟢 BUG Minor | **1** | NO |
| 🟡 OBS Investigate | **3** | NO |
| 📋 SPEC-CLARIFY new | **2** | BA review |
| **Tổng BUG VALID** | **14** | — |

**Phán quyết ship**: ❌ **BLOCK** — Dashboard hiện tại không match SRS v3.5 ở nhiều điểm:
1. Filter spec đã đổi `Năm+Tháng` calendar-aligned (v3.5) → BE/FE vẫn dùng `Từ ngày-Đến ngày` cũ (v3) → kỳ đóng `is_qua_khu_dong` không phân biệt được → CR filter consolidation v4 line 39 chưa apply
2. TPL-DASH-KPI thiếu 6/12 fields outputs → mọi consumer chart/widget thiếu metadata cốt lõi
3. KPI-03 + KPI-04 đếm SAI state set → số liệu Dashboard sai (mâu thuẫn drill-down detail)
4. Drill-down URL 9/9 KPI thiếu/sai filter params → click thẻ → list module trả tất cả data thay vì cùng kỳ+đơn vị

---

## 🧮 Test execution stats

| File | TC viết | Run conclusive | PASS | BUG | OBS | BLOCKED (state seed/feature missing) | DEFERRED (timing/stub) |
|---|---:|---:|---:|---:|---:|---:|---:|
| 01-TC HD+VV (KPI-01..04) | 25 | 14 | 4 | **9** | 1 | 8 | 3 |
| 02-TC KH+TVV (KPI-05..07) | 18 | 6 | 2 | **2** | 0 | 10 | 2 |
| 03-TC UC8 ĐG+SLA | 21 | 5 | 1 | **2** | 1 | 13 | 2 |
| 04-TC UC9 donut | 13 | 4 | 3 | 0 | 1 | 8 | 1 |
| 05-TC KPI-S bổ sung | 13 | 4 | 1 | **1** | 1 | 7 | 2 |
| 06-TC Auto-refresh | 20 | 3 | 1 | **1** | 0 | 12 | 5 |
| 07-TC SCR-I-01 bộ lọc | 23 | 12 | 4 | **3** | 0 | 7 | 1 |
| 08-TC Permission matrix | 17 | 4 | 1 | 0 | 0 | 12 (rate-limit) | 1 |
| **TOTAL** | **150** | **52** | **17** | **18 (14 unique VALID)** | **3** | **77** | **17** |

> 4 BUG findings overlap (TPL outputs missing cùng nguyên nhân) → 14 unique VALID. Conclusive rate 35% (52/150). Coverage thấp do BE missing filter params block tất cả negative/edge TC + auto-refresh test cần timing stub.

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCK SHIP (8 bugs)

### BUG-DASH-FILTER-001 (Critical) — Bộ lọc Dashboard vẫn dùng "Từ ngày-Đến ngày" thay vì "Năm + Tháng" calendar-aligned (SRS v3.5 đã loại bỏ)

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — Core SRS deviation (CR filter consolidation v3→v3.5 chưa apply) |
| **Module** | FR-I SCR-I-01 Vùng 2 Bộ lọc |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-005, TC-DASH-027, TC-DASH-028, TC-DASH-160..170 (file 07 bộ lọc) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q1: SRS v3.5 đã chính thức loại bỏ "Từ ngày - Đến ngày" sang "Năm + Tháng" để căn chỉnh nhịp báo cáo. SRS local line 39 v4 change log "thay Date Range Picker + 7 preset bằng 2 dropdown Năm + Tháng đơn giản hơn, calendar-aligned, match nhịp báo cáo nhà nước theo tháng/năm" |

**Mô tả**: UI Dashboard hiện hiển thị 4 input filter: `Năm` (dropdown) + `Từ ngày` (date picker) + `Đến ngày` (date picker) + `Đơn vị` (dropdown single). SRS v3.5 yêu cầu 4 inputs: `Năm` (dropdown bắt buộc) + `Tháng` (dropdown 1-12 hoặc "Tất cả") + `Cấp đơn vị` (L1: DP/BN) + `Đơn vị cụ thể` (L2).

**Steps reproduce**:
1. Login `cb_nv_tw_01 / Secret@123` (OTP 666666)
2. Navigate `/dashboard`
3. Observe filter row top of page

**Expected (SRS v3.5)**:
- Dropdown "Năm" (∈ [năm bắt đầu sd phần mềm, năm hiện tại])
- Dropdown "Tháng" (∈ [1..12] HOẶC NULL = "Tất cả")
- Dropdown L1 "Cấp đơn vị" (DP / BN; user TW default DP)
- Dropdown L2 "Đơn vị cụ thể" (filter theo L1; null = "Tất cả [cấp L1]"; user BN/ĐP locked)

**Actual**:
- Dropdown Năm ✓
- Date picker "Từ ngày" + "Đến ngày" (KHÔNG có Tháng)
- Dropdown đơn vị flat (KHÔNG có L1 / L2 hai tầng)

**API impact**: `GET /api/v1/dashboard?nam=2026&tuNgay=2026-01-01&denNgay=2026-05-11`. Test gửi query param `thang=4` → BE IGNORE (response `appliedFilter.tuNgay/denNgay` không đổi). Test gửi `donViCap=BN` → BE IGNORE.

**SRS NGUYÊN VĂN (line 39 v4 change log + Q1 NotebookLM)**: "Đổi bộ lọc thời gian từ 'Từ ngày-Đến ngày' sang 'Năm + Tháng' calendar-aligned... v4 áp ô Năm bắt buộc + ô Tháng có 'Tất cả' để khớp nhịp tháng/quý/năm và đồng thời mở khóa biểu hiện 'kỳ đóng vs kỳ đang chạy' qua cờ `is_qua_khu_dong`"

**Impact**: 🔴 Cán bộ không match kỳ báo cáo nhà nước → tự tính ngày đầu/cuối tháng dễ sai. Auto-refresh không thể detect "kỳ đóng" → vẫn refresh dù vô nghĩa. Block toàn bộ TC liên quan filter L1/L2 + `is_qua_khu_dong` semantic.

**Suggested fix**: FE + BE refactor filter input: replace 2 DatePicker bằng 1 dropdown `Tháng`. Add L1 `Cấp đơn vị` dropdown + L2 `Đơn vị` reactive theo L1. BE compute boundary từ `(nam, thang)` server-side. Schema migration query params `nam + thang + don_vi_cap + don_vi_id` (deprecate `tuNgay/denNgay`).

---

### BUG-DASH-TPL-001 (Critical) — TPL-DASH-KPI thiếu 6/12 trường outputs bắt buộc

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — Cốt lõi data contract Dashboard |
| **Module** | FR-I TPL-DASH-KPI (áp dụng tất cả 7 KPI thẻ + 2 KPI-S) |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-005, TC-DASH-225, TC-DASH-226, TC-DASH-227 (Codex P1-2 fill) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q1 trích cited_table 12 fields + SRS local lines 208-213 |

**Mô tả**: API response từng KPI chỉ có 7-8 fields, thiếu 6 fields trong 12 fields chuẩn TPL-DASH-KPI v3.5.

**Fields hiện có trong API**: `kpiCode`, `nhan`, `donViTinh`, `giaTri`, `xuHuong{huong, phanTram}`, `drillDownUrl`, `appliedFilter`, `lastUpdated`.

**Fields BẮT BUỘC bị MISSING** (theo SRS line 208-213):
| # | Field | Mô tả |
|---|---|---|
| 5 | `nam` | integer (VD: 2026) |
| 6 | `thang` | integer nullable (1-12 hoặc NULL "Tất cả") |
| 7 | `scope_label` | text — VD: "Năm 2026", "Tháng 4/2026" |
| 8 | `tu_ngay_boundary` | datetime — Boundary đầu kỳ |
| 9 | `den_ngay_boundary` | datetime — Boundary cuối kỳ HOẶC NOW |
| 10 | `is_qua_khu_dong` | boolean — pause auto-refresh khi kỳ đóng |

Trường 11 `xu_huong_phan_tram` + 12 `huong_tang_giam` có một phần nhưng SAI shape (xem BUG-DASH-XUHUONG-001).

**Impact**: 🔴 FE không có metadata để render scope_label "Tháng 4/2026"; auto-refresh không tắt khi kỳ đóng (nút "Làm mới" + nhãn "Cập nhật lúc" lẽ ra ẨN HOÀN TOÀN khi `is_qua_khu_dong=TRUE` per SRS line 715-716). KPI-03 không có chú thích "Tính đến hôm nay (DD/MM/YYYY)" do thiếu `den_ngay_boundary`.

**SRS NGUYÊN VĂN (line 211)**: "`is_qua_khu_dong | boolean | — | TRUE nếu scope đã đóng (Section 3 dùng để pause auto-refresh)`"

**Suggested fix**: BE thêm 6 fields vào KPI DTO. Compute `tu_ngay_boundary` + `den_ngay_boundary` từ (nam, thang). `is_qua_khu_dong` = `(nam<năm_hiện_tại) OR (nam=năm_hiện_tại AND thang IS NOT NULL AND thang < tháng_hiện_tại)`. `scope_label` = `thang IS NOT NULL ? "Tháng {thang}/{nam}" : "Năm {nam}"`.

---

### BUG-DASH-KPI03-001 (Critical) — KPI-03 "Vụ việc đang hỗ trợ" đếm SAI: trả 25 thay vì 23 (thêm 2 state không thuộc 5 enum sống)

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — Số liệu Dashboard không match SRS |
| **Module** | FR-I-03 (UC3) KPI-03 |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-003 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q2 NGUYÊN VĂN 5 enum sống + SRS local line 291-301 AC#2..6 |

**Mô tả**: Dashboard hiển thị KPI-03=25. Đếm VV thực tế qua `/api/v1/vu-viecs?pageSize=100` (cb_nv_tw_01 toàn quốc):
- 5 enum sống chuẩn (`DA_TIEP_NHAN, DANG_KIEM_TRA, YEU_CAU_BO_SUNG, DA_PHAN_CONG, DANG_XU_LY`) = **23 VV**
- Nếu thêm `CHO_PHE_DUYET (1) + DA_DUYET (1)` = 25 VV
- → BE đang đếm **7 enum** (sai)

**byState observed (cb_nv_tw_01, total 30)**:
```
CHO_PHE_DUYET: 1   ← KHÔNG đếm theo SRS
DA_TIEP_NHAN: 9    ✓
DANG_XU_LY: 1      ✓
DA_PHAN_CONG: 10   ✓
HOAN_THANH: 1
DA_DUYET: 1        ← KHÔNG đếm theo SRS
DANG_KIEM_TRA: 1   ✓
YEU_CAU_BO_SUNG: 2 ✓
DA_DANH_GIA: 3
TU_CHOI: 1
```

**SRS NGUYÊN VĂN (FR-I-03 Bước 4 + AC)**: "Đếm số vụ việc chưa xóa, trong phạm vi đơn vị, ở 1 trong 5 trạng thái sống: 'Đã tiếp nhận' (DA_TIEP_NHAN), 'Đang kiểm tra' (DANG_KIEM_TRA), 'Yêu cầu bổ sung' (YEU_CAU_BO_SUNG), 'Đã phân công' (DA_PHAN_CONG), 'Đang xử lý' (DANG_XU_LY)". AC line 301-302: "Given 1 vụ việc đang ở trạng thái 'Chờ phê duyệt' Then KPI-03 KHÔNG đếm vụ này (đã rời giai đoạn xử lý, vào giai đoạn phê duyệt)". AC: "Given trạng thái 'Hoàn thành', 'Từ chối', hoặc 'Đã đánh giá' Then KPI-03 KHÔNG đếm".

**Impact**: 🔴 Cán bộ thấy 25 trên thẻ → click drill-down sang `/vu-viec` filter danh sách thì chỉ thấy 23 (nếu drill-down dùng 5 enum đúng); hoặc thấy 25 nếu drill-down dùng 7 enum → mâu thuẫn nội bộ với SRS line 293. Sai báo cáo nhà nước.

**Suggested fix**: BE service `dashboardService.countVuViecDangXuLy()` filter `trangThai IN ('DA_TIEP_NHAN','DANG_KIEM_TRA','YEU_CAU_BO_SUNG','DA_PHAN_CONG','DANG_XU_LY')`. Loại bỏ `CHO_PHE_DUYET` + `DA_DUYET`.

---

### BUG-DASH-KPI03-002 (Critical) — KPI-03 drill-down URL thừa 2 enum CHO_PHE_DUYET + DA_DUYET

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — URL drill-down không match SRS |
| **Module** | FR-I-03 Drill-down |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-008 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q2 + SRS local line 293 |

**Mô tả**: API trả `drillDownUrl` của KPI-03:
```
/vu-viec?trangThai=DA_TIEP_NHAN,DANG_KIEM_TRA,YEU_CAU_BO_SUNG,DA_PHAN_CONG,DANG_XU_LY,CHO_PHE_DUYET,DA_DUYET
```

**SRS NGUYÊN VĂN (line 293)**: `/vu-viec/danh-sach?trang_thai=DA_TIEP_NHAN,DANG_KIEM_TRA,YEU_CAU_BO_SUNG,DA_PHAN_CONG,DANG_XU_LY&don_vi_cap={don_vi_cap}&don_vi_id={don_vi_id}` — đồng bộ enum với KPI-03 ở bước 4, kèm filter đơn vị từ Dashboard

**3 sai lệch**:
1. Path: `/vu-viec` thay vì `/vu-viec/danh-sach` (sai segment)
2. Query: thừa `CHO_PHE_DUYET,DA_DUYET` (chỉ được phép 5 enum sống)
3. Thiếu params `don_vi_cap` + `don_vi_id` để giữ scope đơn vị

**Impact**: 🔴 Click drill-down → module Vụ việc filter SAI → list mismatch số đếm. Bộ Tư pháp khó dò sai số liệu.

---

### BUG-DASH-KPI04-001 (Critical) — KPI-04 "Vụ việc hoàn thành" đếm SAI: trả 4 thay vì 1 (đếm cả DA_DANH_GIA)

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — Số liệu sai |
| **Module** | FR-I-04 (UC4) KPI-04 |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-004 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q2 nguyên văn drill-down only `trang_thai=HOAN_THANH` + SRS line 293-326 AC |

**Mô tả**: Dashboard hiển thị KPI-04=4. Đếm VV qua `/api/v1/vu-viecs`:
- `HOAN_THANH` only: **1 VV** (đúng SRS)
- `HOAN_THANH + DA_DANH_GIA`: 1 + 3 = 4 VV (sai — bằng API value)

**SRS NGUYÊN VĂN (line 293)**: drill-down chỉ `trang_thai=HOAN_THANH&date_field=ngay_hoan_thanh`. AC line 326: "Given trạng thái 'Đã đánh giá' (DA_DANH_GIA) Then KPI-03/04 KHÔNG đếm vụ này (vụ đã đóng)" → DA_DANH_GIA là post-HOAN_THANH, không thuộc KPI-04.

**Impact**: 🔴 Sai 300% (4 vs 1) trong môi trường test → real env có nhiều DA_DANH_GIA → over-count trầm trọng.

**Suggested fix**: BE filter `trangThai = 'HOAN_THANH'` only (loại bỏ DA_DANH_GIA).

---

### BUG-DASH-KPI04-002 (Critical) — KPI-04 drill-down URL: thừa DA_DANH_GIA + thiếu date_field + thiếu filter params

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship |
| **Module** | FR-I-04 Drill-down |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-009 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q2 nguyên văn URL |

**Actual**: `/vu-viec?trangThai=HOAN_THANH,DA_DANH_GIA`

**Expected (SRS NGUYÊN VĂN line 293)**: `/vu-viec/danh-sach?trang_thai=HOAN_THANH&date_field=ngay_hoan_thanh&nam={nam}&thang={thang}&don_vi_cap={don_vi_cap}&don_vi_id={don_vi_id}`

**Sai lệch**: (a) path segment `danh-sach`; (b) thừa `DA_DANH_GIA`; (c) thiếu `date_field`; (d) thiếu `nam/thang/don_vi_cap/don_vi_id`.

---

### BUG-DASH-KPI06-001 (Critical) — KPI-06 "Đào tạo hoàn thành" drill-down dùng SAI state HOAN_THANH thay vì DA_KET_THUC

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — State naming mismatch SM-KHOAHOC |
| **Module** | FR-I-06 (UC6) KPI-06 Drill-down |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-035 (file 02) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q3 nguyên văn drill-down + SRS v3.5 change log line 30 mục C6 "sửa tên trạng thái KET_THUC → DA_KET_THUC cho khớp SM-KHOAHOC" + SRS local line 39 |

**Mô tả**: API drill-down KPI-06 trả `/dao-tao/khoa-hoc/danh-sach?tab=HOAN_THANH`.

**SRS NGUYÊN VĂN**: `/dao-tao/khoa-hoc?trang_thai=DA_KET_THUC&date_field=ngay_ket_thuc&nam={nam}&thang={thang}&don_vi_cap={don_vi_cap}&don_vi_id={don_vi_id}`

**Sai lệch**:
1. Param `?tab=` thay vì `?trang_thai=`
2. State `HOAN_THANH` thay vì `DA_KET_THUC` — KH lifecycle theo SM-KHOAHOC chỉ có `DA_KET_THUC`, KHÔNG có HOAN_THANH
3. Path `/danh-sach` extra (nhưng SRS ghi không có) — OK ambiguous
4. Thiếu `date_field=ngay_ket_thuc` + filter params

**Env evidence**: KH lifecycle trong test env có 2 records `DA_KET_THUC=2` + 2 records `HOAN_THANH=2`. Coincidence env có cả 2 → API trả số 2 không phân biệt được. Nhưng `?tab=HOAN_THANH` PROVES BE đang query SAI state.

**SRS v4 change log (line 39 mục 13)**: "v3 dùng `KET_THUC` ở Processing FR-I-06... §5 v3 dùng `DA_KET_THUC` (có tiền tố DA_). Sai 1 chữ → câu lệnh tìm không ra dòng nào, KPI-06 luôn trả 0"

**Impact**: 🔴 Khi env chỉ có KH `DA_KET_THUC` (không HOAN_THANH), KPI-06 trả 0 → false negative. Hiện tại may mắn env coincidence che dấu lỗi.

---

### BUG-DASH-XUHUONG-001 (Critical) — Enum `huong_tang_giam` trả SAI giá trị: API dùng UP/STABLE/DOWN thay vì TANG/GIAM/KHONG_DOI

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical — Block ship — Enum contract sai |
| **Module** | FR-I TPL-DASH-KPI Output #12 + UC8 chart xu_huong fields |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-010, TC-DASH-021, TC-DASH-022, TC-DASH-023, TC-DASH-029 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q1 + SRS local line 213, 455-456, 528, 531 |

**Mô tả**: Response API trả `xuHuong: { huong: 'UP'/'STABLE', phanTram: 100 }`.

**SRS NGUYÊN VĂN (line 213)**: "`huong_tang_giam | enum | — | TANG (nhãn UI: 'Tăng') / GIAM (nhãn UI: 'Giảm') / KHONG_DOI (nhãn UI: 'Không đổi')`"

**Sai lệch**:
1. Field key: `huong` vs `huong_tang_giam` (camelCase OK nhưng tên gốc khác)
2. Enum values: `UP/STABLE/DOWN` vs `TANG/GIAM/KHONG_DOI` (tiếng Anh vs Việt-canonical)
3. FE không thể map sang nhãn UI "Tăng/Giảm/Không đổi" mà không thêm mapping client-side

**Impact**: 🔴 SRS line 528 (UC9 `ty_le_dat_xu_huong`) + line 531 (UC9 `diem_tb_xu_huong`) + line 455-456 (UC8 hai biểu đồ xu_huong) cùng dùng cùng enum → vi phạm cross-widget consistency.

**Suggested fix**: BE đổi enum response sang `TANG/GIAM/KHONG_DOI` toàn dashboard endpoints.

---

## 🟠 SECTION 2 — BUGS HIGH (2 bugs)

### BUG-DASH-XUHUONG-002 (High) — `xuHuong.phanTram=100` cho tất cả KPI là magic default khi kỳ trước=0 (sai logic SRS line 787)

| Field | Value |
|---|---|
| **Severity** | 🟠 High — Sai logic xu hướng → UI hiển thị "+100%" misleading |
| **Module** | FR-I TPL-DASH-KPI Output #11 + #12 |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-010, TC-DASH-021, TC-DASH-022, TC-DASH-023, TC-DASH-029 |
| **2-source verified** | ✅ SRS local line 787 + Phân tích state machine xu hướng |

**Mô tả**: API trả `xuHuong: {huong: 'UP', phanTram: 100}` cho tất cả 9 KPIs (HD MOI, VV, KH, TVV, KPI-S). Trong test env không có audit log kỳ trước (kỳ Jan-May = full sweep, không có "kỳ trước" để so).

**SRS NGUYÊN VĂN (line 787)**: "Không tính được — kỳ trước = 0, hoặc mẫu = 0, hoặc nhật ký lịch sử không đủ, hoặc cả 2 kỳ = 0 → `KHONG_DOI` / `TANG` (trường hợp 0→N) | `xu_huong_phan_tram` = **trống** | *(không biểu tượng)* | **'—'** (chỉ dấu gạch, KHÔNG kèm %) | xám trung tính"

**Actual**: BE trả `phanTram=100` (hard-coded 100% delta) → UI hiển thị "+100%" với mũi tên xanh → sai semantic. Phải trả `phanTram=NULL` + UI "—".

**Impact**: 🟠 Mọi tooltip xu hướng đều hiển thị "+100% so kỳ trước" trong khi không có dữ liệu kỳ trước → cán bộ tin sai. UI line 789: "Phần đuôi văn bản 'so kỳ trước' ẨN" — đang KHÔNG ẩn.

**Suggested fix**: BE service compute `xu_huong_phan_tram`: nếu prevValue=0 hoặc audit log thiếu → return NULL, không return 100. FE check NULL → render "—".

---

### BUG-DASH-HIEUQUA-001 (High) — UC8 chart "Đánh giá hiệu quả" chỉ trả 1 column thay vì phân chia tháng/quý theo SRS

| Field | Value |
|---|---|
| **Severity** | 🟠 High — Chart không có dữ liệu phân kỳ → vô nghĩa |
| **Module** | FR-I-08 (UC8) — Biểu đồ cột song song trái + phải |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-076 (UC8 columns count) — file 03 |
| **2-source verified** | ✅ SRS local section FR-I-08 + Q1 NotebookLM filter spec |

**Mô tả**: GET `/api/v1/dashboard/chart/hieu-qua-ho-tro?nam=2026&tuNgay=2026-01-01&denNgay=2026-12-31` → trả `chartData: [{label: "Q2/2026", diemHaiLong: 0, tyLeTuanThuSla: 100}]` — chỉ 1 cell cho cả năm. Tương tự với `tuNgay=2026-01-01&denNgay=2026-05-11` → trả 1 cell "05/2026".

**Expected (SRS UC8 spec)**: Biểu đồ cột với phân chia tháng (1 cột/tháng khi `thang=NULL` chọn cả năm), hoặc tuần (1 cột/tuần khi chọn tháng cụ thể). Filter Năm 2026 + Tháng "Tất cả" → expect 12 cột Jan-Dec.

**Actual**: Aggregation level dồn quá thô → 1 quarter = 1 cột. Không có tooltip per period.

**Impact**: 🟠 Biểu đồ không cho biết xu hướng trong năm. Cán bộ không thấy được tháng nào tăng/giảm.

**Suggested fix**: BE compute `chartData` theo grain: thang=NULL → 1 record per month (12 cells); thang=N → 1 record per week (4-5 cells).

---

## 🟡 SECTION 3 — BUGS MAJOR (2 bugs)

### BUG-DASH-DRILL-001 (Major) — 9/9 KPI drill-down URL thiếu filter params (nam/thang/don_vi_cap/don_vi_id)

| Field | Value |
|---|---|
| **Severity** | 🟡 Major — Click drill-down → list module mở scope toàn quốc thay vì cùng kỳ+đơn vị Dashboard |
| **Module** | FR-I tất cả KPI Drill-down URLs |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-006, TC-DASH-007, TC-DASH-008, TC-DASH-009, TC-DASH-034, TC-DASH-035, TC-DASH-040 |
| **2-source verified** | ✅ SRS line 39 v4 change log + NotebookLM Q3 |

**Bảng so sánh** (KPI: Actual vs SRS):

| KPI | Actual URL | SRS NGUYÊN VĂN | Issues |
|---|---|---|---|
| KPI-01 HD MOI | `/hoi-dap?trangThai=MOI` | `/hoi-dap/danh-sach?trang_thai=MOI&nam={}&thang={}&don_vi_cap={}&don_vi_id={}` | Path, param naming, missing filters |
| KPI-02 VV tiếp nhận | `/vu-viec` | `/vu-viec/danh-sach?date_field=ngay_tiep_nhan&nam={}&thang={}&don_vi_cap={}&don_vi_id={}` | Missing toàn bộ params |
| KPI-03 VV đang xử lý | `/vu-viec?trangThai=...5+2 states` | `/vu-viec/danh-sach?trang_thai={5 states}&don_vi_cap={}&don_vi_id={}` | (xem BUG-DASH-KPI03-002) |
| KPI-04 VV hoàn thành | `/vu-viec?trangThai=HOAN_THANH,DA_DANH_GIA` | (xem BUG-DASH-KPI04-002) | — |
| KPI-05 KH đang diễn ra | `/dao-tao/khoa-hoc/danh-sach?tab=DANG_DIEN_RA` | `/dao-tao/khoa-hoc?trang_thai=DANG_DIEN_RA&don_vi_cap={}&don_vi_id={}` | `?tab=` sai, missing filters |
| KPI-06 KH hoàn thành | (xem BUG-DASH-KPI06-001) | — | — |
| KPI-07 TVV/CG | `/chuyen-gia-tvv/danh-sach?trangThai=HOAT_DONG` | (SRS định path target chính xác) | Missing filters |
| KPI-S-01 / KPI-S-02 | `null` | (KPI phụ — drill-down có thể N/A) | — |

**Impact**: 🟡 Khi cán bộ click thẻ → list module trả tất cả VV/HD/KH/TVV thay vì cùng kỳ + cùng đơn vị → mâu thuẫn (Dashboard nói 6 vụ, list 100 vụ).

**Suggested fix**: BE compose drill-down URL có đủ 4 params từ context filter user đang xem; param naming snake_case (`trang_thai`) theo SRS — KHÔNG camelCase (`trangThai`).

---

### BUG-DASH-AUTOREFRESH-001 (Major) — Nút "Làm mới" + nhãn "Cập nhật lúc HH:mm" không ẨN khi chọn kỳ đã đóng (do thiếu `is_qua_khu_dong`)

| Field | Value |
|---|---|
| **Severity** | 🟡 Major — UX vi phạm SRS line 715-716 |
| **Module** | FR-I CROSS-02 Auto-refresh + SCR-I-01 Section 3 |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-150 (file 06 auto-refresh kỳ đóng) |
| **2-source verified** | ✅ SRS local line 715-716 |

**Mô tả**: Filter kỳ năm=2025 (đã đóng) → UI vẫn hiển thị `Cập nhật lúc 16:57` + nút "Làm mới".

**SRS NGUYÊN VĂN (line 715-716)**: "Nút Làm mới: ẨN HOÀN TOÀN khi `is_qua_khu_dong = TRUE` (kỳ đã đóng — thử lại vô nghĩa). Nhãn thời gian cập nhật: ẨN HOÀN TOÀN khi `is_qua_khu_dong = TRUE` (không có mốc thời gian để hiển thị — tự làm mới đã tạm dừng)"

**Root cause**: API không trả `is_qua_khu_dong` → FE không có cờ để ẩn. Liên kết BUG-DASH-TPL-001.

---

## 🟢 SECTION 4 — BUGS MEDIUM / MINOR (2 bugs)

### BUG-DASH-DON-VI-TINH-001 (Medium) — KPI-01 `donViTinh = "hỏi đáp"` thay vì "yêu cầu" per SRS

| Field | Value |
|---|---|
| **Severity** | 🟢 Medium — Text label sai vs SRS example |
| **Module** | FR-I-01 KPI-01 Output #3 |
| **Status** | OPEN — NEW Phase B 2026-05-11 |
| **TC liên quan** | TC-DASH-001 |
| **2-source verified** | ✅ SRS local line 198 example "yêu cầu", "vụ việc"; NotebookLM Q1 trích cited_table fields |

**Mô tả**: API trả `donViTinh: "hỏi đáp"`. SRS example "yêu cầu". Nhãn UI có thể là "yêu cầu" cho HD per FR-I-01 description "Hỏi đáp / vướng mắc mới" hoặc "Yêu cầu".

**Note**: Soft contradict, có thể là design choice. Tag là Medium chờ BA chốt.

---

### BUG-DASH-PERM-001 (Minor / Investigate) — Test account `cb_nv_tw_01` có 3 roles bao gồm test residue `QA_VT_DEL_TEST_R7`

| Field | Value |
|---|---|
| **Severity** | 🟢 Minor (env hygiene) — mask SoD enforcement |
| **Module** | FR-I Permission test cross-module |
| **Status** | OPEN — NEW Phase B 2026-05-11 (đã ghi nhận từ FR-06 memory `fr06_verify_dev_fix_2026-05-11.md`) |
| **TC liên quan** | TC-DASH-176 (permission matrix) |
| **2-source verified** | ✅ `/api/v1/auth/me` response + users.csv (chỉ CB_NV_TW) |

**Mô tả**: `/auth/me` cho cb_nv_tw_01 trả `vaiTro: ["CB_PD_TW","CB_NV_TW","QA_VT_DEL_TEST_R7"]`. users.csv line 8 quy định `vai_tro=CB_NV_TW` đơn. Header UI hiển thị `CB_PD_TW · CB_NV_TW` (2 role).

**Impact**: 🟢 Mask SoD test (cán bộ NV không nên có quyền PD). Đã có note duplicate từ FR-06 session.

**Suggested fix**: Re-seed DB clean + remove test residue role `QA_VT_DEL_TEST_R7`.

---

## 🟡 SECTION 5 — OBSERVATIONS (3 OBS)

### OBS-DASH-CHART-001 (Investigate) — UC8 `summary.tongVuViecHoanThanh = 4` kế thừa BUG KPI-04 (đếm cả DA_DANH_GIA)

UC8 chart summary `tongVuViecHoanThanh = 4` cùng giá trị KPI-04 → confirm BE dùng cùng query → cùng bug.

**Recommend**: Fix BUG-DASH-KPI04-001 sẽ tự fix luôn.

---

### OBS-DASH-CHART-002 (Investigate) — UC9 chart trả ratios % nhưng KHÔNG có fields xu hướng (ty_le_dat_xu_huong + diem_tb_xu_huong)

API `/chart/chat-luong-dao-tao` trả `{tongHocVien, tongDat, tongKhongDat, tyLeDat, tyLeKhongDat, diemTb, chartData}`. Thiếu 2 fields output #2 `ty_le_dat_xu_huong` + #5 `diem_tb_xu_huong` per SRS line 528, 531.

---

### OBS-DASH-FILTER-001 (Investigate) — Query param `thang` và `donViCap` bị BE IGNORE silently (không validate, không return error)

Test với `?nam=2026&thang=4&donViCap=BN` → BE response `appliedFilter` không có `thang` cũng không có `donViCap`. KHÔNG return 400/422 cảnh báo.

**SRS NGUYÊN VĂN line 198-213**: Input #2 `thang` định nghĩa rõ ràng. Hoặc BE chưa support thực sự (BUG-DASH-FILTER-001 root cause), hoặc support nhưng BE bỏ lỡ → cần BA confirm.

---

## 📋 SECTION 6 — SPEC-CLARIFY active (chờ BA)

| # | ID | Câu hỏi | Vị trí |
|---|---|---|---|
| 1 | SPEC-CLARIFY-DASH-06 | Khi `is_qua_khu_dong = TRUE`, có cho phép kỳ trước thiếu audit log render xu hướng "—" không? Đang trả `phanTram=100` luôn. | TPL-DASH-KPI Output #11 |
| 2 | SPEC-CLARIFY-DASH-07 | Drill-down `KPI-01` đúng path là `/hoi-dap/danh-sach` hay `/hoi-dap`? SRS có 2 vị trí khác nhau. | FR-I-01 Drill-down URL |

(SPEC-CLARIFY-DASH-01/03/04/05 đã pending từ Phase A — chưa thay đổi)

---

## 📦 SECTION 7 — TC PASS xác nhận (positive verification — 17 TC)

| TC ID | Mô tả | Evidence |
|---|---|---|
| TC-DASH-001 | KPI-01 = 6 match HD MOI count | API + counter |
| TC-DASH-002 | KPI-02 = 30 match VV total | API + ngayTiepNhan all in 2026 |
| TC-DASH-015 | INFO-DASH-01 set khi KPI-S-01=0 | Response field `infoCode: INFO-DASH-01` |
| TC-DASH-025 | BR-AUTH-08 enforce: cb_nv_dp_01 KPI-02=11 (chỉ AG), TW=30 toàn quốc | API DP + TW |
| TC-DASH-030 | KPI-05 = 1 match KH DANG_DIEN_RA | API counter |
| TC-DASH-031 | KPI-07 = 8 match TVV HOAT_DONG | API counter |
| TC-DASH-080 | UC9 donut tỷ lệ 60/40 + diemTb=6.5 đúng tính từ tongDat=3/tongHocVien=5 + (avg điểm 6.5) | API + UI snapshot |
| TC-DASH-081 | UC9 donut chartData backgroundColor xanh/đỏ đúng cặp | API |
| TC-DASH-110 | KPI-S-01 INFO-DASH-01 khi mẫu N<10 | API |
| TC-DASH-160 | Filter Năm 2030 (future) → 422 ERR-VAL-SYS-00-01 "nam must not be greater than 2026" | API |
| TC-DASH-161 | Filter Năm 1900 → 422 "nam must not be less than 2020" | API |
| TC-DASH-162 | Filter reverse dates (tuNgay > denNgay) → 400 ERR-DASH-01 "Ngày bắt đầu phải trước ngày kết thúc" | API |
| TC-DASH-163 | Filter missing nam → default current year 2026 | API |
| TC-DASH-170 | Filter button "Áp dụng" + "Xóa bộ lọc" hiển thị | UI snapshot |
| TC-DASH-175 | Permission NHT → /api/v1/dashboard → 403 ERR-PERM-SYS-00-01 (no read_dashboard) | API + auth/me |
| TC-DASH-200 | UC8 chart endpoint hieu-qua-ho-tro response 200 | API |
| TC-DASH-201 | UC9 chart endpoint chat-luong-dao-tao response 200 | API |

---

## 📦 SECTION 8 — TC BLOCKED / DEFERRED (94 TC)

**Cause categories**:
1. **API thiếu fields** → 32 TC block (mọi TC verify 12 outputs TPL-DASH-KPI, mọi TC kiểm tra `is_qua_khu_dong` boundary, mọi TC `scope_label`)
2. **Filter Tháng + L1 + L2 chưa impl** → 28 TC block (mọi TC test combobox Tháng, hover preset, filter pending/apply state)
3. **Audit log seed thiếu kỳ trước** → 8 TC block (mọi TC xu hướng so kỳ trước với data thật)
4. **Stub backend 5xx** → 4 TC DEFERRED (TC-DASH-016 + 3 per-widget fail isolation). Workaround Chrome DevTools network block per file 06 SPEC.
5. **Permission rate limit login (5/phút)** → 12 TC DEFERRED batch role test DN/TVV/CG/QTHT (NHT đã PASS, còn lại serial test)
6. **Auto-refresh 60s timing test** → 5 TC DEFERRED (cần wait 60s real-time; per file 06 SPEC)
7. **Per-widget retry button** → 5 TC DEFERRED (cần BE 5xx stub)

---

## 📝 Ghi chú & Lesson learned

1. **Token revoke aggressive**: Mỗi lần login lại revoke prior token → block parallel multi-role test. Cần serial login + delay 60s giữa accounts. Memory note: `feedback_chrome_devtools_headless` về single-context.
2. **NotebookLM secondary notebook `4dd0675e`** crucial 2-source verify — multiple bugs avoided false-positive (filter spec, KPI-03 enum count, KPI-04 state).
3. **Filter consolidation v3→v3.5 CR rất sâu** (line 39 change log) — FE/BE chưa apply. Block độc lập nhiều TC file 07 (bộ lọc) + file 06 (auto-refresh + kỳ đóng).
4. **Phase B output**: Bug fix priority order:
   - P0: FILTER-001 + TPL-001 (foundation)
   - P1: KPI03-001/002 + KPI04-001/002 + KPI06-001 + XUHUONG-001 (số liệu sai)
   - P2: DRILL-001 + AUTOREFRESH-001 (UX gap)
   - P3: DON-VI-TINH-001 + PERM-001 (cosmetic + env hygiene)

---

## 📂 File outputs liên quan

- Evidence screenshot: `_screenshot-tw01-overview.png` (Dashboard TW full page)
- Bug report tổng hợp: file này
- Test plan: `output/test-cases/dashboard/00-test-plan-overview.md`
- 8 test case files: `output/test-cases/dashboard/01-TC..08-TC..md`
- Audit files: `output/test-cases/dashboard/09..13-*.md`

---

*Generated 2026-05-11 — Phase B execution (chrome-devtools MCP + NotebookLM `4dd0675e` 2-source verify)*
