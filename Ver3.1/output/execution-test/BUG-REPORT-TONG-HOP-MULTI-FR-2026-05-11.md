# BUG REPORT TỔNG HỢP — Multi-FR (FR-01 Dashboard / FR-06 Chi trả / FR-11 Báo cáo TK / FR-12 TVCS)

> **Ngày tổng hợp**: 2026-05-11
> **Phạm vi**: 4 module Phase B execution kết quả ngày 2026-05-11
> **Tester**: QA Automation Lead
> **Tooling**: Chrome DevTools MCP (headless + isolated) + NotebookLM MCP `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (2-source verify)
> **App env**: `http://103.172.236.130:3000/`
> **OTP**: `666666` (fixed default per memory)

---

## 🔎 Nguồn báo cáo gốc (link)

| FR | Module | File báo cáo nguồn |
|---|--------|--------------------|
| **FR-01** | Dashboard (Nhóm I, W5.3) | [`dashboard/BUG-REPORT-TONG-HOP-FR01-2026-05-11.md`](dashboard/BUG-REPORT-TONG-HOP-FR01-2026-05-11.md) |
| **FR-06** | Chi trả (W4.2, UC79 verify fix R2) | [`chi-tra/BUG-FR06-FUNC-004-DEV-REPORT-2026-05-11.md`](chi-tra/BUG-FR06-FUNC-004-DEV-REPORT-2026-05-11.md) |
| **FR-11** | Báo cáo Thống kê (Nhóm IX, W5.2) | [`bao-cao/BUG-REPORT-TONG-HOP-FR11-2026-05-11.md`](bao-cao/BUG-REPORT-TONG-HOP-FR11-2026-05-11.md) |
| **FR-12** | Tư vấn Chuyên sâu (W3.3) | [`tv-chuyen-sau/BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`](tv-chuyen-sau/BUG-REPORT-TONG-HOP-FR12-2026-05-11.md) |

---

## 📊 TÓM TẮT QUẢN LÝ TỔNG (Executive summary cross-FR)

| Phân loại | FR-01 Dashboard | FR-06 Chi trả | FR-11 Báo cáo | FR-12 TVCS | **TỔNG VALID** | **Block ship** |
|-----------|----------------:|--------------:|---------------:|-----------:|---------------:|---------------:|
| 🔴 BUG Critical | 8 | 0 | 3 | 2 | **13** | YES |
| 🟠 BUG High | 2 | 0 | 0 | 0 | **2** | YES (Dashboard) |
| 🟡 BUG Major | 2 | 0 | 1 | 3 | **6** | High priority |
| 🟢 BUG Medium | 1 | 1 (PARTIAL FIX) | 1 | 1 | **4** | NO |
| 🟢 BUG Minor | 1 | 0 | 0 | 0 | **1** | NO |
| 🟡 OBS Investigate | 3 | 0 | 3 | 8 | **14** | NO |
| 📋 SPEC-CLARIFY active | 2 | 0 | 2 | 8 | **12** | BA review |
| **TỔNG findings VALID** | **17** | **1** | **8** | **22** | **48** | — |

### 🚨 Phán quyết ship 4 module

❌ **BLOCK SHIP** — Tổng **15 BUG Critical + High** trên 4 FR:

| # | FR | Bug ID | Mô tả 1 dòng |
|---|----|--------|--------------|
| 1 | FR-01 | BUG-DASH-FILTER-001 | Bộ lọc còn "Từ ngày-Đến ngày" thay vì "Năm + Tháng" (CR v3→v3.5 chưa apply) |
| 2 | FR-01 | BUG-DASH-TPL-001 | TPL-DASH-KPI thiếu 6/12 fields outputs bắt buộc |
| 3 | FR-01 | BUG-DASH-KPI03-001 | KPI-03 đếm SAI: 25 thay vì 23 (thừa 2 enum CHO_PHE_DUYET+DA_DUYET) |
| 4 | FR-01 | BUG-DASH-KPI03-002 | KPI-03 drill-down URL thừa 2 enum + thiếu filter params |
| 5 | FR-01 | BUG-DASH-KPI04-001 | KPI-04 đếm SAI 300%: 4 thay vì 1 (đếm cả DA_DANH_GIA) |
| 6 | FR-01 | BUG-DASH-KPI04-002 | KPI-04 drill-down thừa DA_DANH_GIA + thiếu date_field + filter |
| 7 | FR-01 | BUG-DASH-KPI06-001 | KPI-06 drill-down dùng HOAN_THANH thay vì DA_KET_THUC (SM-KHOAHOC) |
| 8 | FR-01 | BUG-DASH-XUHUONG-001 | Enum `huong_tang_giam` trả UP/STABLE/DOWN thay vì TANG/GIAM/KHONG_DOI |
| 9 | FR-01 | BUG-DASH-XUHUONG-002 | `phanTram=100` hard-coded khi kỳ trước=0 (phải NULL → "—") |
| 10 | FR-01 | BUG-DASH-HIEUQUA-001 | UC8 chart chỉ 1 column thay vì 12 tháng/4-5 tuần |
| 11 | FR-11 | BUG-BC-OUT-001 | UI MISSING 6/7 output fields per TPL-REPORT-FULL (cascade 23 BC) |
| 12 | FR-11 | BUG-BC-PERM-003 | CB_NV_DP thấy data TOÀN QUỐC vi phạm BR-AUTH-08 (cross-tenant leak) |
| 13 | FR-11 | BUG-BC-EXP-001 | `maxRows: 50000` vi phạm BR-DATA-06 formal §6 (cap 10K) |
| 14 | FR-12 | BUG-TVCS-NEW-004 | Export TVCS API endpoint `/noi-dung-tu-van-cs/export` 404 |
| 15 | FR-12 | BUG-TVCS-NEW-005 | UC152 TLPL backend toàn module MISSING (21 TC BLOCKED) |

---

## 📈 Coverage tổng hợp 4 FR

| FR | TC viết | Run conclusive | PASS | FAIL/BUG | BLOCKED | DEFERRED | N/A | Conclusive % |
|----|--------:|---------------:|-----:|---------:|--------:|---------:|----:|-------------:|
| FR-01 Dashboard | 150 | 52 | 17 | 18 (14 unique) | 77 | 17 | 0 | 35% |
| FR-06 Chi trả (verify R2) | 1 finding | 1 | 0 | 1 (PARTIAL) | 0 | 0 | 0 | 100% |
| FR-11 Báo cáo TK | 129 | 33 | 22 | 11 | 90 | — | 6 | 26% |
| FR-12 TVCS | 134 | 52 | 49 | 3 | 74 | 8 | 0 | 39% |
| **TỔNG** | **414** | **138** | **88** | **33** | **241** | **25** | **6** | **33%** |

---

## 🔴 SECTION 1 — Critical bugs BLOCK SHIP (15 bugs)

### A. FR-01 Dashboard (10 Critical + High)

#### BUG-DASH-FILTER-001 (Critical) — Bộ lọc dùng "Từ ngày-Đến ngày" thay vì "Năm + Tháng" calendar-aligned
- **Module**: SCR-I-01 Vùng 2 Bộ lọc | **SRS**: line 39 v4 change log
- **Detail**: UI 4 inputs `Năm + TuNgay + DenNgay + DonVi`. SRS v3.5 yêu cầu `Năm + Thang + L1 + L2`. BE ignore `thang`/`donViCap` silently.
- **Impact**: Foundation block — cascade `is_qua_khu_dong`, scope_label, auto-refresh kỳ đóng, drill-down filter params.
- **Fix**: FE+BE refactor schema query params `nam+thang+don_vi_cap+don_vi_id`, deprecate `tuNgay/denNgay`.

#### BUG-DASH-TPL-001 (Critical) — TPL-DASH-KPI thiếu 6/12 fields outputs
- **Module**: Áp dụng tất cả 7 KPI + 2 KPI-S | **SRS**: line 208-213
- **Missing fields**: `nam`, `thang`, `scope_label`, `tu_ngay_boundary`, `den_ngay_boundary`, `is_qua_khu_dong`
- **Impact**: FE không có metadata render "Tháng 4/2026" + auto-refresh không tắt khi kỳ đóng.
- **Fix**: BE compute từ (nam, thang), thêm 6 fields vào KPI DTO.

#### BUG-DASH-KPI03-001 (Critical) — KPI-03 đếm SAI: 25 thay vì 23
- **Detail**: BE đếm 7 enum thay vì 5 enum sống. Thừa `CHO_PHE_DUYET (1) + DA_DUYET (1)`.
- **SRS**: line 291-301 — chỉ đếm `DA_TIEP_NHAN, DANG_KIEM_TRA, YEU_CAU_BO_SUNG, DA_PHAN_CONG, DANG_XU_LY`.
- **Fix**: BE `WHERE trang_thai IN (5 enum)`, loại CHO_PHE_DUYET + DA_DUYET.

#### BUG-DASH-KPI03-002 (Critical) — KPI-03 drill-down URL sai 3 điểm
- **Actual**: `/vu-viec?trangThai=...7 states` | **Expected**: `/vu-viec/danh-sach?trang_thai=...5 states&don_vi_cap=&don_vi_id=`
- **Fix**: Path `/danh-sach`, snake_case, đủ 4 filter params.

#### BUG-DASH-KPI04-001 (Critical) — KPI-04 đếm SAI 300%: 4 thay vì 1
- **Detail**: BE đếm `HOAN_THANH + DA_DANH_GIA`. SRS line 326: DA_DANH_GIA là post-HOAN_THANH, không thuộc KPI-04.
- **Fix**: BE filter `trangThai = 'HOAN_THANH'` only.

#### BUG-DASH-KPI04-002 (Critical) — KPI-04 drill-down 4 sai lệch
- **Detail**: Path missing `/danh-sach`, thừa DA_DANH_GIA, thiếu `date_field=ngay_hoan_thanh`, thiếu `nam/thang/don_vi_cap/don_vi_id`.

#### BUG-DASH-KPI06-001 (Critical) — KPI-06 dùng HOAN_THANH thay vì DA_KET_THUC
- **Detail**: KH lifecycle SM-KHOAHOC chỉ có `DA_KET_THUC`. Env coincidence che dấu lỗi (có cả 2 state).
- **SRS**: v3.5 change log mục C6 "sửa tên trạng thái KET_THUC → DA_KET_THUC".
- **Fix**: BE query `trang_thai = DA_KET_THUC` + thêm `date_field=ngay_ket_thuc`.

#### BUG-DASH-XUHUONG-001 (Critical) — Enum `huong_tang_giam` sai
- **Actual**: `huong: 'UP'/'STABLE'/'DOWN'` | **Expected (SRS:213)**: `TANG/GIAM/KHONG_DOI`
- **Cascade**: UC8 + UC9 chart cùng dùng enum này.
- **Fix**: BE chuẩn hoá `TANG/GIAM/KHONG_DOI` toàn dashboard.

#### BUG-DASH-XUHUONG-002 (High) — `phanTram=100` magic default khi kỳ trước=0
- **SRS:787**: Kỳ trước=0 → `xu_huong_phan_tram = trống`, UI render "—". Hiện BE hard-code 100.
- **Impact**: Tooltip "+100% so kỳ trước" misleading.

#### BUG-DASH-HIEUQUA-001 (High) — UC8 chart 1 column thay vì 12 tháng/tuần
- **Actual**: `chartData[1 entry "Q2/2026"]` | **Expected**: 1 cột/tháng khi `thang=NULL`, 1 cột/tuần khi `thang=N`.
- **Fix**: BE compute grain theo filter.

---

### B. FR-11 Báo cáo Thống kê (3 Critical)

#### BUG-BC-OUT-001 (Critical) — UI MISSING 6/7 output fields per TPL-REPORT-FULL
- **Module**: Cascade trên TOÀN BỘ 23 BC (UC124-UC146) | **SRS**: srs-fr-11:155-165
- **Detail**: API trả đầy đủ 7 fields (tổng, đã trả lời, chờ, tỷ lệ, theo lĩnh vực, theo đơn vị, theo kỳ). UI chỉ render Donut by lĩnh vực + bảng linh_vuc. **MISSING**: 4 summary cards + bảng theo đơn vị + Trend Line + Header BC.
- **NotebookLM verified**: "UI chỉ hiển thị theo_linh_vuc là không đủ và vi phạm đặc tả đầu ra".
- **Fix**: FE component `BaoCaoView` render đủ 4 cards + bảng đơn vị + Line Trend + Header.

#### BUG-BC-PERM-003 (Critical Security) — Cross-tenant data leak BR-AUTH-08
- **Detail**: cb_nv_dp_01 (AG scope) gọi `/bao-cao/hoi-dap` → `tongHoiDap=26 (toàn quốc)` thay vì ~2 AG-only. Cascade 23 BC nguy cơ.
- **SRS**: srs-fr-11:1258-1262 BR-AUTH-08 + srs-v3 BR-AUTH-03.
- **NotebookLM**: "Chắc chắn vi phạm nghiêm trọng BR-AUTH-08 + BR-AUTH-03".
- **Fix**: BE controller `/bao-cao/*` enforce scope từ JWT, force `WHERE don_vi_id = user.donViId` cho BN/DP, ignore query param.

#### BUG-BC-EXP-001 (Critical) — `maxRows: 50000` vi phạm BR-DATA-06 cap 10K
- **Detail**: `/api/v1/bao-cao/loai` trả `maxRows: 50000` cho 23/23 BC. BR-DATA-06 formal §6 cap **10,000 rows**.
- **Memory rule**: "UI vs business → theo business" KHÔNG áp dụng (TPL inline vs BR formal, không phải UI vs business). BR formal authoritative.
- **Fix**: BE config `maxRows: 10000` cho 23 BC. Hoặc BA chốt update BR formal lên 50K.

---

### C. FR-12 TVCS (2 Critical)

#### BUG-TVCS-NEW-004 (Critical) — Export TVCS endpoint 404
- **Detail**: UI SCR-X1-01 có button "Xuất Excel". API `GET /api/v1/noi-dung-tu-van-cs/export` trả **404**. Comparison HSPL `/ho-so-phap-ly-dns/export` 200 với xlsx (HSPL WORKS).
- **Fix**: BE implement endpoint theo pattern HSPL.

#### BUG-TVCS-NEW-005 (Critical) — UC152 TLPL backend toàn module MISSING
- **Detail**: Probe 15+ endpoint patterns (`/tu-lieu-phap-luat`, `/tlpl`, sub-resource `/{id}/tu-lieu`,…) đều 404. Accordion UI có nhưng không connect được.
- **SRS**: srs-fr-12:793+ UC152 CRUD TLPL + Công khai BR-FLOW-07 + WRN-TLPL-01.
- **Block**: Toàn bộ 21 TC UC152 BLOCKED.
- **Fix**: Dev implement theo HSPL pattern. Hoặc clarify TLPL deprecated → update SRS.

---

## 🟡 SECTION 2 — Major + Medium bugs (10 bugs)

### FR-01 Dashboard

| Bug ID | Severity | Module | 1-liner |
|--------|----------|--------|---------|
| BUG-DASH-DRILL-001 | Major | Tất cả KPI drill-down | 9/9 KPI URL thiếu `nam/thang/don_vi_cap/don_vi_id` + camelCase sai chuẩn |
| BUG-DASH-AUTOREFRESH-001 | Major | CROSS-02 Auto-refresh | Nút "Làm mới" + nhãn cập nhật không ẨN khi kỳ đóng (cascade TPL-001) |
| BUG-DASH-DON-VI-TINH-001 | Medium | KPI-01 | `donViTinh = "hỏi đáp"` thay vì "yêu cầu" per SRS example |
| BUG-DASH-PERM-001 | Minor | Permission cross-module | cb_nv_tw_01 có 3 roles (test residue QA_VT_DEL_TEST_R7) → mask SoD |

### FR-11 Báo cáo TK

| Bug ID | Severity | Module | 1-liner |
|--------|----------|--------|---------|
| BUG-BC-CHART-001 | Major | Chart rendering 8 BC | Trend Line chart MISSING cho UC124/125/128/130/133/142/143/146 |
| BUG-BC-DD-001 | Medium | Dropdown grouped | UC133 BC Chất lượng đào tạo sai optgroup ("Đào tạo" thay vì "Đánh giá") |

### FR-12 TVCS

| Bug ID | Severity | Module | 1-liner |
|--------|----------|--------|---------|
| BUG-TVCS-007 | Major | UC147 form CREATE | Form thiếu field "Ngày tư vấn" (date, required) — SRS:111+1124 |
| BUG-TVCS-NEW-001 | Major | UC147 detail page | UI thiếu UPDATE form entry (BE PATCH works, UI không expose nút Sửa) |
| BUG-TVCS-NEW-006 | Major | UC149/151/153 endpoints | Phiên TV + Đánh giá CL + Nhật ký endpoints MISSING — accordion UI có nhưng không connect |
| BUG-TVCS-NEW-002 | Medium | UC147 BE validator | `noi_dung_tu_van` 51201 byte → 201 success (đáng lẽ 422), vi phạm BR-DATA cap 50KB |

### FR-06 Chi trả

| Bug ID | Severity | Module | 1-liner |
|--------|----------|--------|---------|
| **BUG-FR06-FUNC-004** | Medium ⚠️ PARTIAL FIX | UC79 Phê duyệt SCR-V.II-02 | Spinbox "Số tiền duyệt" khoá cứng `valuemax=0` khi DN vượt trần năm — CB PD không duyệt đặc cách qua UI được |

**Detail FR-06 BUG-FUNC-004**:
- HSCT200001 (Bình Minh AG, Siêu nhỏ, trần 10M, đã dùng hết) đề nghị thêm 8M
- BE trả `soTienDuocDuyet = 0` + warning "Hồ sơ vượt trần... CB PD vui lòng xem xét"
- FE set spinbox `valuemax="0"` → CB PD không nhập số > 0 được (mũi tên ↑ disabled, gõ trực tiếp blur reset về 0)
- **Workflow break**: CB PD không thể duyệt đặc cách 1 phần (VD 3M) qua UI
- **Fix**: FE fallback `valuemax = soTienDeNghi` khi `soTienDuocDuyet ∈ {0, null}` (giữ warning, chỉ unblock input)

---

## 🟡 SECTION 3 — Observations (14 OBS) + SPEC-CLARIFY (12)

### Cross-module observations (gộp 3 OBS lặp lại)

#### OBS-CROSS-MULTIROLE-001 (Investigate) — cb_nv_tw_01 multi-role + test residue
- **Xuất hiện**: FR-06 (OBS-CT-PD-002), FR-11 (OBS-BC-AUTH-001), FR-01 (BUG-DASH-PERM-001)
- **Detail**: `/auth/me` trả `vaiTro: ["CB_PD_TW","CB_NV_TW","QA_VT_DEL_TEST_R7"]`. users.csv chỉ CB_NV_TW.
- **Impact**: Mask SoD enforcement (CB_PD có quyền phê duyệt, CB_NV chỉ nghiệp vụ). QA_VT_DEL_TEST_R7 không có trong DM Vai trò chuẩn.
- **Action**: Re-seed DB strictly per users.csv + clean test residue. Track ở FR-10 QTHT, không log lặp ở 3 FR.

#### OBS-CROSS-TOKEN-REVOKE-001 (Investigate) — Token revoke aggressive
- **Xuất hiện**: FR-11 (OBS-BC-AUTH-002), FR-15 (BUG-AUTH-W24-002), FR-01 (DEFERRED 12 TC permission)
- **Detail**: Sau ~5 phút hoặc rapid sequential API calls qua Chrome DevTools `evaluate_script`, cookie bị revoke với `ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"`. UI redirect /login.
- **Impact**: Block parallel multi-role test, cần serial login + delay 60s giữa accounts → DEFERRED nhiều TC permission matrix.
- **Action**: Cross-module Auth investigation, trace ở BR-AUTH-01 / FR-VIII-20. Không log lặp.

### OBS theo FR (tóm tắt)

| OBS ID | FR | Severity | 1-liner |
|--------|----|---------|---------|
| OBS-DASH-CHART-001 | FR-01 | Investigate | UC8 `tongVuViecHoanThanh=4` kế thừa BUG-KPI04-001 (cùng query sai) |
| OBS-DASH-CHART-002 | FR-01 | Investigate | UC9 chart thiếu fields `ty_le_dat_xu_huong` + `diem_tb_xu_huong` |
| OBS-DASH-FILTER-001 | FR-01 | Investigate | `thang` + `donViCap` bị BE IGNORE silently (không validate, không 422) |
| OBS-BC-DD-002 | FR-11 | Low | Optgroup "VV phân tích" rút gọn vs SRS "VV theo chiều phân tích" — PASS per memory rule |
| OBS-TVCS-LIST-001 | FR-12 | Investigate | Tab UI 4 vs SRS 3 (function MATCH, label rename + thêm Tất cả) |
| OBS-TVCS-MODAL-CG-001 | FR-12 | Investigate | Modal Phân công không pre-load TOP 5 CG (search-only vs SRS spec) |
| OBS-TVCS-AUDIT-001 | FR-12 | Investigate | Nhật ký accordion empty sau workflow (cascade BUG-TVCS-NEW-006) |
| OBS-TVCS-LIST-002 | FR-12 | Trivial | Nút "+ Tạo mới" vs SRS "+ Thêm yêu cầu TV" — PASS per memory rule |
| OBS-TVCS-LIST-003 | FR-12 | Low | Cột "Ngày bắt đầu" rename (liên quan BUG-TVCS-007) |
| OBS-TVCS-DETAIL-ACTION-001 | FR-12 | Low | Detail page thiếu nút [Sửa] (merged BUG-TVCS-NEW-001) |
| OBS-TVCS-BATCH-001 | FR-12 | Low | Action-bar batch chỉ 1 button thay vì 3 (Công khai HL + Hủy CK HL có thể conditional) |
| OBS-TVCS-MA-AUTOGEN-001 | FR-12 | Info | BE force auto-gen mã, ignore user override (BR-DATA-04 enforce OK) |

### SPEC-CLARIFY active (chờ BA — 12 total)

| # | ID | FR | Câu hỏi |
|---|----|----|---------|
| 1 | SPEC-CLARIFY-DASH-06 | FR-01 | `is_qua_khu_dong=TRUE` + kỳ trước thiếu audit → xu hướng "—" hay "+100%"? |
| 2 | SPEC-CLARIFY-DASH-07 | FR-01 | KPI-01 drill-down `/hoi-dap/danh-sach` hay `/hoi-dap`? |
| 3 | SPEC-CLARIFY-BC-02 | FR-11 | E9 ERR-RPT-07 "Template hỏng" không reproduce qua UI |
| 4 | SPEC-CLARIFY-BC-03 | FR-11 | QTHT bypass BR-AUTH-08 — BC cho phép QTHT xem hay 403? |
| 5 | SPEC-CLARIFY-TVCS-LIST-TAB-01 | FR-12 | 4 tab UI (Tất cả + 3 group) vs SRS 3 tab |
| 6 | SPEC-CLARIFY-TVCS-LIST-COL-01 | FR-12 | Cột bảng list `ngay_tu_van` (SRS) vs `ngay_bat_dau` (UI) |
| 7 | SPEC-CLARIFY-TVCS-MODAL-CG-01 | FR-12 | Modal Phân công pre-load TOP 5 CG (SRS) vs search-only (UI) |
| 8 | SPEC-CLARIFY-TVCS-NHATKY-01 | FR-12 | Accordion Nhật ký scope = AUDIT_LOG hay business message log |
| 9 | SPEC-CLARIFY-API-IN-01 | FR-12 | Đánh giá CL inline trên TVCS hay separate entity |
| 10 | SPEC-CLARIFY-API-IN-02 | FR-12 | Phiên TV cần expose UI hay chỉ internal entity |
| 11 | SPEC-CLARIFY-TVCS-TK-01..04 | FR-12 | Whitespace trim + deep page clamp + filter persist + empty wording |
| 12 | SPEC-CLARIFY-TVCS-MA-AUTOGEN-01 | FR-12 | BE auto-gen mã ignore user input — TC-040 ERR-TVCS-05 design re-write? |

---

## 🔗 SECTION 4 — Cross-module patterns & lessons

### Pattern 1: Multi-role residue (3 FR)
- Same root cause, 1 fix sẽ giải quyết toàn bộ. **Owner**: FR-10 QTHT / DB seed team.

### Pattern 2: Token revoke aggressive (3 FR)
- Block test method, không phải app bug per se nhưng impact QA throughput. **Owner**: Auth team (FR-VIII-20).

### Pattern 3: BR-AUTH-08 scope enforcement (2 FR Critical)
- FR-11 BUG-BC-PERM-003 (DP thấy toàn quốc) + FR-06 BUG-CT-PERM-001 (qtht scope opposite issue — đã FIXED).
- **Lesson**: BR-AUTH-08 cần audit toàn bộ endpoint nghiệp vụ, không chỉ test 1 module.

### Pattern 4: SRS v3→v3.5 CR chưa apply (FR-01 foundation block)
- Filter consolidation (Năm+Tháng calendar-aligned) + KPI state enum corrections + drill-down URL spec đều là v3.5 CR.
- **Lesson**: CR v3.5 apply có thể đã miss trên Dashboard module specifically — cần audit FE/BE roadmap.

### Pattern 5: API data đủ nhưng UI không render đủ (FR-01 + FR-11)
- BUG-DASH-TPL-001 (6/12 fields KPI) + BUG-BC-OUT-001 (6/7 TPL-REPORT-FULL outputs)
- Cùng pattern: BE works, FE component incomplete. Suggest cùng pattern code review checklist.

### Pattern 6: Endpoint MISSING cascade (FR-12)
- BUG-TVCS-NEW-004 Export + BUG-TVCS-NEW-005 TLPL + BUG-TVCS-NEW-006 UC149/151/153
- Block toàn module nhưng UI đã render accordion/button → BE roadmap mismatch UI roadmap.

---

## 🎯 SECTION 5 — Action plan ưu tiên ship

### Priority P0 (BLOCK SHIP — fix trước UAT)

1. **FR-01 BUG-DASH-FILTER-001 + BUG-DASH-TPL-001** — foundation, fix 2 bug này unblock 32+28 TC + cascade auto-refresh/scope_label
2. **FR-01 KPI 03/04/06 + XUHUONG-001** — số liệu sai → báo cáo nhà nước SAI
3. **FR-11 BUG-BC-OUT-001** — UI render đủ 6/7 fields → cascade 23 BC chức năng
4. **FR-11 BUG-BC-PERM-003** — Security cross-tenant leak (vi phạm NĐ69/2024)
5. **FR-11 BUG-BC-EXP-001** — BR-DATA-06 violation (cần BA escalate hoặc BE config 10K)
6. **FR-12 BUG-TVCS-NEW-004** — Export endpoint 404
7. **FR-12 BUG-TVCS-NEW-005** — UC152 TLPL module

### Priority P1 (Major — fix trước go-live)

8. FR-01 XUHUONG-002 + HIEUQUA-001 (UC8 chart granularity)
9. FR-01 DRILL-001 + AUTOREFRESH-001
10. FR-11 BUG-BC-CHART-001 (Trend Line 8 BC)
11. FR-12 BUG-TVCS-007 (Form thiếu Ngày TV)
12. FR-12 BUG-TVCS-NEW-001 (UPDATE entry UI)
13. FR-12 BUG-TVCS-NEW-006 (UC149/151/153 endpoints)
14. **FR-06 BUG-FUNC-004** (Spinbox over-cap fallback — FE simple fix)

### Priority P2 (Medium/Minor — post-ship acceptable)

15. FR-01 DON-VI-TINH-001 + PERM-001
16. FR-11 BUG-BC-DD-001 (UC133 optgroup)
17. FR-12 BUG-TVCS-NEW-002 (50KB cap enforce)

### BA escalation (12 SPEC-CLARIFY)

BA review 12 SPEC-CLARIFY trong Section 3 trước khi resume Phase B Round 2 trên 4 FR.

### Test infrastructure (Cross-module)

- **Re-seed DB** clean per users.csv + remove `QA_VT_DEL_TEST_R7` residue
- **Token revoke investigation** — trace ở BR-AUTH-01, có thể adjust TTL hoặc skip revoke trong rapid API mode

---

## 📊 SECTION 6 — Resume scope sau dev fix

| FR | Sau fix P0 | TC unblock dự kiến |
|----|-----------|--------------------|
| FR-01 Dashboard | 77 BLOCKED → ~50 unblock (filter + TPL fields cascade) | ~67 TC re-run |
| FR-11 Báo cáo TK | 90 DEFERRED → ~30 unblock (UI fields + permission scope) | ~60 TC re-run |
| FR-12 TVCS | 74 BLOCKED → ~40 unblock (Export + TLPL + endpoints) | ~85 TC re-run |
| FR-06 Chi trả | 1 BUG re-verify | TC-CT-PD-005 spinbox |

**Tổng dự kiến**: ~213 TC re-run sau dev fix P0 + P1.

---

## 📚 SECTION 7 — Reference

### Memory cross-reference (cùng pattern)
- `feedback_business_spec_priority.md` — UI vs business rule (resolve OBS wording)
- `feedback_ui_pass_enough_api_contract.md` — UI pass đủ cho i18n/error code (resolve TC-BC-REP-025 + OBS-HSPL-005)
- `fr06_verify_dev_fix_2026-05-11.md` — FR-06 5 BUG verify (1 PARTIAL FUNC-004)
- `fr06_chi_tra_seed_state_2026-05-10.md` — FR-06 seed state
- `cgtvv_phase_b_session_2026-05-09.md` — FR-04 W2.2 BUG cross-ref
- `vv_execution_sequence.md` — FR-05 W3.2 VV upstream dependency

### SRS references
- **FR-01**: `srs-fr-01-dashboard-v3.1.md` lines 39 (CR filter), 138-150, 168-225 (TPL-DASH-KPI), 208-213 (12 fields), 291-301 (KPI-03 AC), 326 (KPI-04 AC), 528/531 (UC9 xu_huong), 715-716 (kỳ đóng UI), 782-790 (xu_huong null), 794-797
- **FR-11**: `srs-fr-11-bao-cao-v3.1.md` lines 55-176 (TPL-REPORT-FULL), 1023-1090 (SCR-IX-01), 1242-1280 (BR formal master), 1258-1262 (BR-AUTH-08), 1270-1274 (BR-DATA-06)
- **FR-12**: `srs-fr-12-tv-chuyen-sau-v3.1.md` lines 108-137 (entity + BR-DATA), 793+ (UC152 TLPL), 1054-1090 (SCR-X1 UI spec), 1124 (form fields), 1134 (UPDATE mode), 1135 (modal CG)
- **FR-06**: `srs-fr-06-chi-tra-v3.1.md` UC79 + BR-CALC-02 (trần năm) + WRN-CT-PD-01

### NotebookLM session IDs (audit trail)
- FR-01: conv `eb128870-442a-4853-a2bf-19fbd0ed60e0`
- FR-11: sessions `eb128870`
- FR-12: defer cross-check (notebook reference `4dd0675e`)

---

*Generated 2026-05-11 — Multi-FR consolidated bug report (FR-01 + FR-06 + FR-11 + FR-12 Phase B execution day 2026-05-11) — Chrome DevTools MCP + NotebookLM 2-source verify*
