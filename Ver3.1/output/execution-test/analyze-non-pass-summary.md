# Báo cáo phân tích TC chưa PASS — Toàn 16 module FR

> Ngày tổng hợp: 2026-05-12
> Phạm vi: Result ∈ {PARTIAL, BLOCKED, DEFERRED, N/A, SKIP, SPEC-PENDING, NOT-EXECUTED}
> Tổng TC quét: 3206 (Summary table) / 3216 (rows thực tế — DN 183 vs 193) — Tổng TC non-PASS: 2512 — Cần seed data: 145 seed items
> Ref seed file: `seed-request-to-dev.md`

## 1. Bảng tổng hợp 16 module

| # | Module | Total TC | Non-PASS | DATA-GAP | STATE-SEED | DEV-MISSING | SPEC-PENDING | CHAIN-DEP | ENV-LIMIT | PERM-MULTI | TOOL-LIMIT | OUT-OF-SCOPE | UNKNOWN | NEED-SEED items |
|---|--------|----------|----------|----------|------------|-------------|--------------|-----------|-----------|------------|------------|--------------|---------|-----------------|
| 1 | Báo cáo TK (FR-11) | 129 | 86 | 25 | 3 | 6 | 8 | 7 | 16 | 15 | 6 | 0 | 0 | 12 |
| 2 | Biểu mẫu (FR-09) | 92 | 34 | 3 | 0 | 2 | 3 | 1 | 13 | 5 | 5 | 2 | 0 | 5 |
| 3 | Chi trả (FR-06) | 137 | 108 | 6 | 60 | 11 | 13 | 4 | 4 | 10 | 0 | 0 | 0 | 7 |
| 4 | Chuyên gia/TVV (FR-04) | 275 | 165 | 23 | 56 | 11 | 4 | 14 | 18 | 29 | 0 | 2 | 8 | 11 |
| 5 | CT HTPLDN GĐ1 (FR-15 W2.4) | 100 | 68 | 9 | 17 | 0 | 6 | 4 | 5 | 25 | 0 | 0 | 2 | 11 |
| 6 | CT HTPLDN GĐ2 (FR-15 W5.1) | 73 | 59 | 9 | 24 | 0 | 10 | 3 | 7 | 6 | 0 | 0 | 0 | 11 |
| 7 | Đánh giá HQ (FR-08) | 169 | 161 | 6 | 90 | 11 | 6 | 5 | 8 | 28 | 0 | 0 | 7 | 6 |
| 8 | Đào tạo (FR-03) | 359 | 261 | 71 | 58 | 0 | 10 | 4 | 38 | 49 | 0 | 17 | 14 | 14 |
| 9 | Dashboard (FR-01) | 165 | 133 | 53 | 18 | 0 | 6 | 0 | 19 | 25 | 11 | 0 | 1 | 8 |
| 10 | Hỏi đáp (FR-02) | 200 | 192 | 28 | 65 | 22 | 8 | 12 | 39 | 10 | 6 | 0 | 2 | 6 |
| 11 | Hợp đồng TV (FR-14) | 85 | 57 | 5 | 0 | 6 | 2 | 22 | 8 | 14 | 0 | 0 | 0 | 5 |
| 12 | QTHT (FR-10) | 714 | 599 | 86 | 14 | 50 | 0 | 95 | 121 | 23 | 0 | 17 | 193 | 11 |
| 13 | Quản lý DN (FR-07) | 183/193 | 171 | 56 | 26 | 21 | 0 | 14 | 18 | 28 | 0 | 0 | 8 | 10 |
| 14 | TV chuyên sâu (FR-12) | 134 | 87 | 4 | 21 | 36 | 1 | 0 | 5 | 17 | 2 | 0 | 1 | 11 |
| 15 | TV nhanh (FR-13) | 100 | 53 | 4 | 5 | 8 | 9 | 5 | 14 | 6 | 0 | 0 | 2 | 6 |
| 16 | Vụ việc (FR-05) | 291 | 278 | 30 | 13 | 8 | 3 | 199 | 13 | 5 | 4 | 0 | 3 | 11 |
| **Tổng** | | **3206/3216** | **2512** | **418** | **470** | **192** | **89** | **389** | **346** | **295** | **34** | **38** | **241** | **145** |

## 2. Chi tiết per module

### 2.1. Báo cáo TK (FR-11)

> Source: result-bao-cao-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 129 / 86 / 12 / 8

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-BC-REP-002 | FR-IX-01 / TPL.Input#1 (kỳ TUAN) | DEFERRED | CHAIN-DEP | Same bug pattern UI render template thiếu 6/7 outputs; date auto-fill kỳ TUAN cần date picker test | — | — |
| TC-BC-REP-003 | FR-IX-01 / TPL.Input#1 (kỳ QUY) | DEFERRED | CHAIN-DEP | Same pattern BUG-BC-OUT-001 | — | — |
| TC-BC-REP-005 | FR-IX-01 / TPL.Input#1 (kỳ KHOANG) | DEFERRED | ENV-LIMIT | Date picker manual ngày 60-day window | — | — |
| TC-BC-REP-006 | FR-IX-01 / TPL.Input#5 + AC#2 | PARTIAL | TOOL-LIMIT | Headless không trigger auto-download để verify nội dung file header | — | — |
| TC-BC-REP-007 | FR-IX-01 / TPL.Input#5 + AC#3 | DEFERRED | TOOL-LIMIT | PDF font Times New Roman cần inspect file binary | — | — |
| TC-BC-REP-010 | FR-IX-01 / TPL.Process step 10 | DEFERRED | PERM-MULTI | Cần qtht role mở Nhật ký HT verify audit log | — | — |
| TC-BC-REP-011 | FR-IX-01 / TPL.Process step 10 | DEFERRED | PERM-MULTI | Same — cần qtht role mở Nhật ký HT | — | — |
| TC-BC-REP-020 | FR-IX-01 / E1 ERR-RPT-01 | DEFERRED | ENV-LIMIT | Date picker UI manual test, không có data sẵn | — | — |
| TC-BC-REP-021 | FR-IX-01 / E2 ERR-RPT-02 | DEFERRED | ENV-LIMIT | Date picker UI manual test boundary 380 ngày | — | — |
| TC-BC-REP-022 | FR-IX-01 / E3 INF-RPT-01 | DEFERRED | DATA-GAP | Cần seed kỳ KHOANG không có HOI_DAP để verify empty state INF-RPT-01 | ✅ | SEED-BC-001 |
| TC-BC-REP-023 | FR-IX-01 / E5 ERR-RPT-03 | N/A | ENV-LIMIT | Manual injection timeout 35s — không reproduce qua UI | — | — |
| TC-BC-REP-024 | FR-IX-01 / E6 ERR-RPT-04 | N/A | ENV-LIMIT | Manual injection lỗi tạo file XLSX | — | — |
| TC-BC-REP-026 | FR-IX-01 / E8 ERR-RPT-06 | DEFERRED | ENV-LIMIT | Manual API modify format=DOCX qua DevTools | — | — |
| TC-BC-REP-027 | FR-IX-01 / E9 ERR-RPT-07 | N/A | ENV-LIMIT | Manual injection template hỏng, không reproduce | — | — |
| TC-BC-REP-028 | FR-IX-01 / E1 ERR-RPT-IX01-01 | DEFERRED | ENV-LIMIT | Manual API modify linh_vuc_id=999999 invalid | — | — |
| TC-BC-REP-040 | FR-IX-01 / TPL.Input#2-3 boundary | DEFERRED | ENV-LIMIT | Date picker manual boundary 366 ngày exact | — | — |
| TC-BC-REP-041 | FR-IX-01 / TPL.Input#2-3 boundary | DEFERRED | ENV-LIMIT | Date picker manual boundary 367 ngày | — | — |
| TC-BC-REP-042 | FR-IX-01 / TPL.Process step 7-8 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-BC-06 behavior export khi empty pending + cần seed empty | ✅ | SEED-BC-001 |
| TC-BC-REP-043 | FR-IX-01 / TPL.Input#1 | DEFERRED | CHAIN-DEP | UI verify đổi kỳ render lại — same cascade BUG-BC-OUT-001 | — | — |
| TC-BC-REP-046 | SCR-IX-01 row#12 | DEFERRED | TOOL-LIMIT | Network slow simulate skeleton loading | — | — |
| TC-BC-REP-047 | TPL.Process step 4 + BR-RPT-01 | DEFERRED | DATA-GAP | Cần data HOI_DAP phân biệt CHO_DUYET vs DA_DUYET (5+3+2) | ✅ | SEED-BC-002 |
| TC-BC-REP-048 | SCR-IX-01 row#11 | DEFERRED | ENV-LIMIT | Resize browser 1024px test scroll-x | — | — |
| TC-BC-REP-060 | FR-IX-01 / Input đặc thù #1 | DEFERRED | DATA-GAP | Env chỉ Lao động/DN/Đất đai/SHTT/Đầu tư, không có ≥5 HD lĩnh vực Dân sự | ✅ | SEED-BC-003 |
| TC-BC-REP-061 | FR-IX-01 / Input đặc thù #2 | DEFERRED | DATA-GAP | Cần ≥3 HD DA_TRA_LOI + ≥3 HD CHO_TRA_LOI để filter trạng thái | ✅ | SEED-BC-004 |
| TC-BC-REP-062 | FR-IX-01 / Combined filter | DEFERRED | DATA-GAP | Combine filter linh_vuc=Dân sự + trang_thai=DA_TRA_LOI — phụ thuộc seed lĩnh vực | ✅ | SEED-BC-003 |
| TC-BC-REP-049 | TPL.Input#2 boundary date | DEFERRED | ENV-LIMIT | Date picker verify cuối tháng 31 ngày auto fill | — | — |
| TC-BC-REP-050 | TPL.Input#2 boundary date | DEFERRED | ENV-LIMIT | Date picker manual 29/02/2024 năm nhuận | — | — |
| TC-BC-REP-051 | TPL.Process step 1-6 | DEFERRED | TOOL-LIMIT | Network slow simulate F5 giữa loading | — | — |
| TC-BC-REP-052 | TPL.Process / A4 E4 / A7 | DEFERRED | PERM-MULTI | Cần audit log access verify entry XEM_BC start without follow-up | — | — |
| TC-BC-REP-053 | TPL.Output#4 ty_le | DEFERRED | DATA-GAP | Cần data 3 HD cùng lĩnh vực (1 DA + 2 CHO) để test rounding 33.33% | ✅ | SEED-BC-005 |
| TC-BC-REP-055 | TPL.Output#8 data[] | DEFERRED | DATA-GAP | Cần data lớn 250 rows + SPEC-CLARIFY-BC-10 pagination hành vi pending | ✅ | SEED-BC-006 |
| TC-BC-SM-01 | FR-IX-01 / UC124 | NOT-EXECUTED | CHAIN-DEP | Không tìm thấy ID trong report (đã rep file 01) | — | — |
| TC-BC-SM-02b | FR-IX-02 / Kênh DVC | DEFERRED | DATA-GAP | Env không có VU_VIEC qua kênh DVC | ✅ | SEED-BC-007 |
| TC-BC-SM-03b | FR-IX-03 / BR-SLA-02 | DEFERRED | CHAIN-DEP | API supports filter QUA_HAN, UI render cascade bug BUG-BC-OUT-001 | — | — |
| TC-BC-SM-09c | FR-IX-09 / A6 G1 fill | DEFERRED | DATA-GAP | Env chỉ có 1 đợt đánh giá, không có Q1/Q2 phân biệt | ✅ | SEED-BC-008 |
| TC-BC-SM-10b | FR-IX-10 / A6 G2 fill | DEFERRED | DATA-GAP | KH001 (khóa học có kết quả kiểm tra ≥10 HV) không tồn tại trong env | ✅ | SEED-BC-009 |
| TC-BC-SM-08b | FR-IX-08 / Filter loại CG | DEFERRED | CHAIN-DEP | Env có sẵn CG nhưng filter UI cascade bug | — | — |
| TC-BC-SM-17 | FR-IX-17 / UC140 | DEFERRED | DATA-GAP | Env không có HSCT có lĩnh vực — tongHoSo=0, tongChiPhi=0 | ✅ | SEED-BC-010 |
| TC-BC-SM-22 | FR-IX-22 / UC145 | DEFERRED | DATA-GAP | CT data có 1 entry "Không xác định" (linhVucId=null) — data seed gap | ✅ | SEED-BC-010 |
| TC-BC-SM-XC-02 | SCR-IX-01 row#3 | DEFERRED | ENV-LIMIT | Searchable dropdown working, không stress test thêm | — | — |
| TC-BC-SM-XC-07 | TPL.Process step 4 + BR-RPT-01 | DEFERRED | DATA-GAP | Cần seed CHO_DUYET vs DA_DUYET cho 3 BC mẫu HD/VV/HSCT | ✅ | SEED-BC-002 |
| TC-BC-SM-XC-09 | SCR-IX-01 row#5 | DEFERRED | DATA-GAP | Env không có don_vi tên 200+ ký tự để test ellipsis dropdown | ✅ | SEED-BC-011 |
| TC-BC-SM-XC-10 | SCR-IX-01 row#3 | DEFERRED | ENV-LIMIT | UI dropdown search behavior accent-aware manual | — | — |
| TC-BC-SM-03c | FR-IX-03 / A4 E13 | DEFERRED | STATE-SEED | Cần seed VV DANG_HO_TRO mới giữa 2 lần Xem để verify snapshot consistency | ✅ | SEED-BC-012 |
| TC-BC-SM-09b | FR-IX-09 / A4 E15 | DEFERRED | STATE-SEED | Cần seed đợt đánh giá is_deleted=1 để verify dropdown filter | ✅ | SEED-BC-008 |
| TC-BC-PERM-002 | BR-AUTH-08 / TW filter BN | DEFERRED | ENV-LIMIT | Cần test dropdown đơn vị mở rộng + chọn BN cụ thể manual | — | — |
| TC-BC-PERM-003 | BR-AUTH-08 / TW filter ĐP | DEFERRED | ENV-LIMIT | Cần test dropdown đơn vị + chọn ĐP cụ thể manual | — | — |
| TC-BC-PERM-004 | BR-AUTH-08 / TW + CB_PD | DEFERRED | PERM-MULTI | Cần switch sang cb_pd_tw_01 verify PD_TW xem được giống NV_TW | — | — |
| TC-BC-PERM-010 | BR-AUTH-08 / BN scope | DEFERRED | PERM-MULTI | Cần switch cb_nv_bn_01 (Bộ KH&ĐT) verify BN scope | — | — |
| TC-BC-PERM-011 | SCR-IX-01 row#5 | DEFERRED | PERM-MULTI | Cần switch cb_nv_bn_01 verify dropdown đơn vị locked | — | — |
| TC-BC-PERM-012 | BR-AUTH-08 / BN cross IDOR | DEFERRED | PERM-MULTI | Cần switch cb_nv_bn_01 + DevTools modify don_vi_id cross-tenant | — | — |
| TC-BC-PERM-013 | BR-AUTH-08 / BN + CB_PD_BN | DEFERRED | PERM-MULTI | Cần switch cb_pd_bn_01 verify BN scope | — | — |
| TC-BC-PERM-021 | BR-AUTH-08 / DP vs BN | DEFERRED | CHAIN-DEP | Cascade BUG-BC-PERM-003 DP đã thấy toàn bộ data → cũng thấy BN | — | — |
| TC-BC-PERM-023 | BR-AUTH-08 / DP + CB_PD | DEFERRED | PERM-MULTI | Cần switch cb_pd_dp_01 verify ĐP scope locked | — | — |
| TC-BC-PERM-031 | E7 ERR-RPT-05 (TVV) | DEFERRED | PERM-MULTI | Cần switch tvv_01 verify 403 | — | — |
| TC-BC-PERM-032 | E7 ERR-RPT-05 (CG) | DEFERRED | PERM-MULTI | Cần switch cg_01 verify 403 | — | — |
| TC-BC-PERM-033 | E7 ERR-RPT-05 (DN) | DEFERRED | PERM-MULTI | Cần switch dn_01 verify 403 | — | — |
| TC-BC-PERM-034 | E7 ERR-RPT-05 (GV) | DEFERRED | PERM-MULTI | Env không có gv_01 role specific | — | — |
| TC-BC-PERM-040 | BR-AUTH-08 / QTHT bypass | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-BC-03 QTHT bypass hay 403 pending verify | — | — |
| TC-BC-PERM-041 | BR-AUTH-08 / Export scope | DEFERRED | CHAIN-DEP | Cascade BUG-BC-PERM-003: nếu DP xem toàn quốc thì export cũng leak | — | — |
| TC-BC-EXP-001 | FR-IX / Export.XLSX | DEFERRED | TOOL-LIMIT | File download không trigger Chrome DevTools headless mode | — | — |
| TC-BC-EXP-002 | FR-IX / Export.XLSX | DEFERRED | TOOL-LIMIT | Cần download verify sticky header data table | — | — |
| TC-BC-EXP-003 | FR-IX / Export.XLSX | DEFERRED | TOOL-LIMIT | Cần download verify filename pattern timestamp | — | — |
| TC-BC-EXP-004 | BR-DATA-06 / Codex F-01 | DEFERRED | DATA-GAP | Cần manual seed 10K records — không feasible. BE config maxRows=50K | ✅ | SEED-BC-006 |
| TC-BC-EXP-005 | BR-DATA-06 / WRN-RPT-01 | DEFERRED | DATA-GAP | Cần manual seed 10,001 records. BE config 50K thay vì 10K | ✅ | SEED-BC-006 |
| TC-BC-EXP-010 | FR-IX / Export.PDF | DEFERRED | TOOL-LIMIT | File PDF download không trigger headless mode | — | — |
| TC-BC-EXP-011 | FR-IX / Export.PDF | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-BC-04 font Times New Roman fallback Arial/Calibri | — | — |
| TC-BC-EXP-012 | FR-IX / Export.PDF | DEFERRED | TOOL-LIMIT | Cần download verify PDF embed biểu đồ Donut | — | — |
| TC-BC-EXP-013 | FR-IX / Export.PDF cap | DEFERRED | DATA-GAP | Cần data 10,001 rows. Same vi phạm BR-DATA-06 | ✅ | SEED-BC-006 |
| TC-BC-EXP-020 | E8 ERR-RPT-06 | DEFERRED | ENV-LIMIT | Manual API modify format=DOCX via DevTools | — | — |
| TC-BC-EXP-021 | E6 ERR-RPT-04 | N/A | ENV-LIMIT | Manual injection BE lỗi tạo file — không reproduce qua UI | — | — |
| TC-BC-EXP-022 | TPL.Output#5 | DEFERRED | DATA-GAP | Cần download verify XLSX header ngay_tao_bc + nguoi_tao | — | — |
| TC-BC-EXP-023 | SCR-IX-01 row#14 | DEFERRED | DATA-GAP | Cần data lớn ~30K rows để quan sát toast progress | ✅ | SEED-BC-006 |
| TC-BC-EXP-024 | FR-IX / Export / A4 E5 | DEFERRED | ENV-LIMIT | Multi-tab race test — cần concurrent test setup | — | — |
| TC-BC-EXP-025 | FR-IX / Export / A4 E6 | DEFERRED | ENV-LIMIT | Manual filename inspect sanitize ký tự đặc biệt | — | — |
| TC-BC-EXP-026 | FR-IX / Export / A4 E12 | DEFERRED | TOOL-LIMIT | Cần download verify XLSX cells locale VN | — | — |
| TC-BC-EXP-027 | TPL.Output#5 ngay_tao_bc | DEFERRED | DATA-GAP | Cần download verify XLSX header timezone UTC+7 | — | — |
| TC-BC-CHART-002 | FR-IX-05 / chart Line | DEFERRED | DEV-MISSING | API có data trend, UI cascade bug BUG-BC-OUT-001 (Line chart chưa render) | — | — |
| TC-BC-CHART-004 | FR-IX-09 / chart Bar + Radar | DEFERRED | DATA-GAP | Env data rỗng tongLuotDanhGia=0 — Radar không render | ✅ | SEED-BC-008 |
| TC-BC-CHART-005 | FR-IX-11 / chart Stacked bar | DEFERRED | DEV-MISSING | API chartType=STACKED_BAR ✓; UI render need verify | — | — |
| TC-BC-CHART-006 | FR-IX-14 / chart Stacked bar trend | DEFERRED | DEV-MISSING | UI render Stacked bar trend chưa verify | — | — |
| TC-BC-CHART-007 | FR-IX-12 / chart Grouped bar | DEFERRED | DEV-MISSING | API chartType=GROUPED_BAR; UI verify pending | — | — |
| TC-BC-CHART-021 | SCR-IX-01 row#10 | DEFERRED | ENV-LIMIT | Cần test toggle cycle Ẩn/Hiện biểu đồ | — | — |
| TC-BC-CHART-022 | SCR-IX-01 row#10 | DEFERRED | ENV-LIMIT | Cần test toggle persist cross-BC navigation | — | — |
| TC-BC-CHART-040 | SCR-IX-01 row#13 | DEFERRED | DEV-MISSING | FR-IX-09 môi trường ĐG 0 records → API rỗng, UI cascade BUG-BC-OUT-001 | — | — |
| TC-BC-CHART-041 | SCR-IX-01 row#11 | DEFERRED | ENV-LIMIT | Resize 1024px test chart responsive | — | — |
| TC-BC-CHART-042 | SCR-IX-01 row#11 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-BC-09 mobile 375px spec chưa rõ | — | — |

### 2.2. Biểu mẫu (FR-09)

> Source: result-bieu-mau-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 92 / 34 / 5 / 3

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-TM-021 | FR-VII-01 / Inputs#1 | DEFER | PERM-MULTI | Cần login khác account `cb_nv_bn_01` để verify cross-don_vi unique. Defer hoặc B7 cover gián tiếp. | No | — |
| TC-TM-023 | FR-VII-01 / SPEC-CLARIFY-BM-11 | SPEC-CLARIFY-BM-11 | SPEC-PENDING | SRS không quy định trim trailing/leading whitespace → flag SPEC-CLARIFY-BM-11 cho BA quyết định trim policy. | No | — |
| TC-TM-024 | FR-VII-01 / Inputs#3 | DEFER | SPEC-PENDING | SRS không có ràng buộc max ở BE (chỉ UI maxlength=2000). Theo rule UI-vs-business → BE allow đúng spec. | No | — |
| TC-TM-027 | FR-VII-01 / AC#2 | PARTIAL | DEV-MISSING | GET /thu-muc-bieu-maus/{id} thiếu relation linhVuc nested (list có, detail thiếu). Defer BA → OBS-MEDIUM. | No | — |
| TC-BM-304 | ERR-CK-01 / BR-BM-05 | PARTIAL | CHAIN-DEP | Code đúng nhưng msg drift wording → BUG-BM-FUNC-002 Low đã log. Same bug pattern message drift. | No | — |
| TC-BM-305 | ERR-CK-02 / SPEC-CLARIFY-BM-15 | DEFER | TOOL-LIMIT | Cần mock Cổng PLQG endpoint trả 500. Không có toggle network throttle backend trên staging. | No | — |
| TC-BM-309 | ERR-CK-02 / network timeout | DEFER | TOOL-LIMIT | Network timeout BE outbound không thể test với client throttle. SPEC-CLARIFY-BM-13. | No | — |
| TC-BM-306 | WRN-CK-01 | PARTIAL | CHAIN-DEP | Msg đúng nhưng warning code drift WRN-STATE-VII-94-04 → BUG-BM-FUNC-003 Medium đã log. | No | — |
| TC-BM-307 | FR-VII-03 / BR-EC-19 | DEFER | DATA-GAP | Cần seed 105 TM cùng đơn vị TW có ≥1 BM. Env hiện chỉ 13 TM. | Yes | SEED-BM-001 |
| TC-BM-418 | BR-BM-09 / Switch ON no upload | DEFER | DATA-GAP | Switch ON nhưng không upload ảnh — BE behavior khi anh_dai_dien=NULL chưa test (cần case test riêng). | No | — |
| TC-BM-401b | FR-VII-04 AC5 / BR-BM-03 | DEFER | STATE-SEED | Cần re-seed BM TC-BM-401 (đã bị xóa bởi TC-BM-406). PATCH endpoint đã verify qua TC-BM-405. | Yes | SEED-BM-002 |
| TC-BM-402 | FR-VII-04 AC4 | DEFER | ENV-LIMIT | Preview docx→PDF cần UI test thực tế, defer verify render PDF viewer. | No | — |
| TC-BM-407 | ERR-BM-01 | PARTIAL | CHAIN-DEP | Code drift ERR-VAL-FILE-04/03 thay ERR-BM-01. Cần verify ở create-BM endpoint phía main file. | No | — |
| TC-BM-408 | ERR-BM-02 / BR-BM-03 | PARTIAL | DEV-MISSING | Code drift ERR-SYS-00-00-01 + msg English thay ERR-BM-02 Vietnamese → OBS-Medium drift. | No | — |
| TC-BM-410 | ERR-BM-07 / BR-EC-03 | DEFER | ENV-LIMIT | Cần file EICAR test signature trong .docx. Happy path ClamAV đã verify (trangThaiQuet=SACH). | No | — |
| TC-BM-420 | ERR-BM-04 | DEFER | ENV-LIMIT | Cần file corrupt magic bytes. Covered indirectly bởi TC-BM-407 cùng cơ chế. | No | — |
| TC-BM-416 | BR-BM-03 / SPEC-CLARIFY-BM-16 | PARTIAL | SPEC-PENDING | Cần real DOCX với extension uppercase để verify case-insensitive vs strict. SPEC-CLARIFY-BM-16 pending BA. | No | — |
| TC-BM-411 | EC-01 / ERR-BM-06 | DEFER | TOOL-LIMIT | Network throttle Offline simulation cần manual UI test trong DevTools, automation không trigger được. | No | — |
| TC-BM-412 | EC-03 | DEFER | TOOL-LIMIT | Cần mock Cổng PLQG endpoint fail 500 để test queue retry sync. | No | — |
| TC-BM-414 | BR-BM-09 / EC ảnh đại diện | DEFER | ENV-LIMIT | Cần file .bmp 8MB. UI tooltip sai "20MB" → BUG-BM-FUNC-005 Medium đã log. | No | — |
| TC-BM-419 | EC-04 / cascade delete CONG_KHAI | DEFER | TOOL-LIMIT | Cascade delete CONG_KHAI cần mock Cổng PLQG fail 500 verify rollback path. | No | — |
| TC-BM-424 | FR-VII-04 / SM-BIEUMAU lifecycle | DEFER | STATE-SEED | SM 6 transitions cần test full cycle nhiều BM. SPEC-CLARIFY-BM-19 (Switch OFF có set AN?) — behavior độc lập. | Yes | SEED-BM-003 |
| TC-BM-605 | ERR-IMP-03 / BR-BM-07 | DEFER | ENV-LIMIT | Cannot test upload 30 file × 18MB = 540MB via browser API automation. | No | — |
| TC-BM-608 | FR-VII-06 / metadata mismatch | DEFER | OUT-OF-SCOPE | UI thực tế KHÔNG có Excel metadata field → SRS simplified. OBS-BM-FUNC-009 spec drift, test N/A. | No | — |
| TC-BM-609 | FR-VII-06 / SPEC-CLARIFY-BM-12 | DEFER | ENV-LIMIT | Cần file content thực để upload 2 file cùng tên khác content. SPEC-CLARIFY-BM-12. | No | — |
| TC-BM-610 | FR-VII-06 / metadata size boundary | DEFER | OUT-OF-SCOPE | UI KHÔNG có Excel metadata field → boundary >5MB N/A theo UI thực tế. | No | — |
| TC-BM-606 | EC-01 / BR-EC-04 | DEFER | DATA-GAP | Storage quota 100% cần seed donVi storage = 10GB. Env chưa seed gần ngưỡng. | Yes | SEED-BM-004 |
| TC-BM-607 | BR-EC-03 | DEFER | ENV-LIMIT | Cần file EICAR test signature. Happy path ClamAV verify trangThaiQuet=SACH. | No | — |
| TC-BM-PERM-002 | BR-AUTH-08 ngoại lệ | DEFER | ENV-LIMIT | qtht_01 login bị rate-limit (429). Inferred: QTHT scope toàn quốc. Defer sau cooldown. | No | — |
| TC-BM-PERM-008 | BR-FLOW-05 / DN download | DEFER | ENV-LIMIT | DN download Cổng PLQG cần Tier 2 SSO simulation. Không có công cụ test SSO trên staging. | No | — |
| TC-BM-PERM-004 | BR-AUTH-08 / Permission low-priv | DEFER | DATA-GAP | cb_nv_tw_03 role chưa biết permissions chính xác. Cần seed account role tinh giản BIEU_MAU không CRUD. | Yes | SEED-BM-005 |
| TC-BM-PERM-006 | BR-AUTH-01 / Tier 2 | DEFER | ENV-LIMIT | dn_01 rate-limited (429). DN không truy cập CMS direct per BR-AUTH-11. Defer. | No | — |
| TC-BM-PERM-007 | BR-AUTH-08 / cross-don_vi same-cấp | DEFER | PERM-MULTI | cb_nv_bn_01 rate-limited. Defer ngang cấp test BN_A (BKHĐT) vs BN_B (BTC). | No | — |
| TC-BM-PERM-010 | BR-AUTH-01 / NHT-TVV-CG block | TC-SOURCE-INCORRECT | OUT-OF-SCOPE | TC source viết SAI. Permission Matrix authoritative NHT=R. BE thực tế đúng. Action: update TC source (Phase C). | No | — |


### 2.3. Chi trả (FR-06)

> Source: result-chi-tra-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 137 / 108 / 7 / 13

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-CT-LIST-005 | BR-DATA-07 | N/A | DATA-GAP | Env chỉ 5 HSCT < 21 nên không test pagination trang 2 | Yes | SEED-CT-001 |
| TC-CT-LIST-006 | BR-AUTH-08, AC#1 | DEFERRED | PERM-MULTI | Scope DP — defer batch B10 cần login cb_nv_dp_01 | No | — |
| TC-CT-TIEP-NHAN-001 | SM-CHITRA, BR-DATA-05 | BLOCKED | STATE-SEED | Env 0 HSCT CHO_TIEP_NHAN, admin/seed endpoint 404 | Yes | SEED-CT-002 |
| TC-CT-TIEP-NHAN-002 | ERR-CT-TN-01 | BLOCKED | STATE-SEED | Cần CHO_TIEP_NHAN baseline → DANG_KIEM_TRA, env không seed | Yes | SEED-CT-002 |
| TC-CT-TIEP-NHAN-003 | BR-AUTH-08 | BLOCKED | STATE-SEED | Cần HSCT CHO_TIEP_NHAN của BG, env không có | Yes | SEED-CT-002 |
| TC-CT-RUT-001 | SM-CHITRA, BR-NOTIF-01 | BLOCKED | DATA-GAP | DN owner HSCT là "Cty Hữu Nghị TW", users.csv không có DN match | Yes | SEED-CT-007 |
| TC-CT-RUT-002 | ERR-CT-RUT-01 | BLOCKED | DATA-GAP | Cùng lý do RUT-001 — không có DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-RUT-003 | BR-AUTH-08 | BLOCKED | DATA-GAP | Cùng lý do RUT-001 — không có DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-LIST-008 | AC#3 | DEFERRED | ENV-LIMIT | Reverse range UI test client validation, defer khi có time | No | — |
| TC-CT-LIST-009 | BR-DATA-07 | N/A | DATA-GAP | Env <100 HSCT, sort + pagination trang 2 không meaningful | Yes | SEED-CT-001 |
| TC-CT-LIST-010 | ERR-CT-TN-01, BR-EC-01 | BLOCKED | STATE-SEED | Race condition CHO_TIEP_NHAN, env không có | Yes | SEED-CT-002 |
| TC-CT-RUT-004 | srs-fr-06:211 | BLOCKED | DATA-GAP | Cùng lý do RUT-001 — không có DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-KT-001 | AC#1 | BLOCKED | STATE-SEED | UI section 3 verify cần HSCT DANG_KIEM_TRA, env 0 record | Yes | SEED-CT-003 |
| TC-CT-KT-002 | SM-CHITRA, BR-DATA-05 | BLOCKED | STATE-SEED | Happy path tick 5/5 + Đạt, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-003 | ERR-CT-KT-02 | BLOCKED | STATE-SEED | YCBS validation, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-004 | SM-CHITRA | BLOCKED | STATE-SEED | YCBS happy path, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-005 | AC#1 | BLOCKED | STATE-SEED | bo_sung_count=2 highlight, env không có HSCT bo_sung_count=2 | Yes | SEED-CT-003 |
| TC-CT-KT-006 | srs-fr-06:1184 | BLOCKED | STATE-SEED | bo_sung_count=3 cap guard, env không có | Yes | SEED-CT-003 |
| TC-CT-KT-007 | SM-CHITRA | BLOCKED | STATE-SEED | Không đạt → TU_CHOI, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-008 | BR-FLOW-04, AC#3 | BLOCKED | STATE-SEED | Validation lý do trống, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-009 | AC#1 | BLOCKED | STATE-SEED | UI conditional cần HSCT CHO_TIEP_NHAN, env 0 record | Yes | SEED-CT-002 |
| TC-CT-KT-011 | SPEC-CLARIFY-CT-02 | BLOCKED | SPEC-PENDING | UI cảnh báo tick 5/5 + YCBS, env 0 record + SPEC-CLARIFY-CT-02 | Yes | SEED-CT-003 |
| TC-CT-KT-012 | BR-EC-13 | BLOCKED | STATE-SEED | XSS payload, env 0 DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-KT-013 | SPEC-CLARIFY-CT-03 | BLOCKED | SPEC-PENDING | Max length lý do, env 0 record + SPEC-CLARIFY-CT-03 | Yes | SEED-CT-003 |
| TC-CT-KT-014 | SM-CHITRA | BLOCKED | STATE-SEED | Multi-loop YCBS → DK, env không có YCBS với file đính kèm | Yes | SEED-CT-003 |
| TC-CT-KT-015 | SPEC-CLARIFY-CT-13 | BLOCKED | SPEC-PENDING | UI checklist 5 vs 18 trường, env 0 DANG_KIEM_TRA + SPEC-CLARIFY-CT-13 | Yes | SEED-CT-003 |
| TC-CT-DG-001 | BR-CALC-01, BR-CALC-02 | BLOCKED | STATE-SEED | UI section 4 verify cần HSCT DANG_DANH_GIA, env 0 record | Yes | SEED-CT-004 |
| TC-CT-DG-002 | SM-CHITRA, BR-DATA-05 | BLOCKED | STATE-SEED | BR-CALC-01 SIEU_NHO=100%, env không có quy mô SIEU_NHO | Yes | SEED-CT-004 |
| TC-CT-DG-003 | BR-CALC-01, BR-CALC-02 | BLOCKED | STATE-SEED | BR-CALC-01 NHO=30%, cần DANG_DANH_GIA NHO | Yes | SEED-CT-004 |
| TC-CT-DG-004 | BR-CALC-02, AC#2 | BLOCKED | STATE-SEED | BR-CALC-01 VUA=10%, env không có VUA | Yes | SEED-CT-004 |
| TC-CT-DG-005 | BR-CALC-01, AC#3, EC-05 | BLOCKED | STATE-SEED | BR-CALC-02 formula MIN, cần DANG_DANH_GIA + hết trần năm | Yes | SEED-CT-004 |
| TC-CT-DG-006 | EC-01 | BLOCKED | STATE-SEED | Đánh giá ghi chú, cần DANG_DANH_GIA + phí=0đ | Yes | SEED-CT-004 |
| TC-CT-DG-007 | BR-CALC-02 | BLOCKED | STATE-SEED | Transition DANG_DANH_GIA → DANG_THAM_DINH, cần state | Yes | SEED-CT-004 |
| TC-CT-DG-008 | EC-04 | BLOCKED | STATE-SEED | Snapshot quy mô khi đổi, cần HSCT + DN đổi quy mô | Yes | SEED-CT-004 |
| TC-CT-DG-009 | ERR-CT-DG-01 | BLOCKED | STATE-SEED | Force API state khác, cần HSCT DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-DG-010 | ERR-CT-DG-02 | BLOCKED | STATE-SEED | quy_mo_dn=NULL data corruption seed thủ công | Yes | SEED-CT-004 |
| TC-CT-DG-011 | BR-CALC-01 | BLOCKED | STATE-SEED | Reset trần năm 1/1, cần HS DA_THANH_TOAN 2025 + HS mới 2026 | Yes | SEED-CT-006 |
| TC-CT-DG-013 | BR-CALC-02 | BLOCKED | STATE-SEED | Boundary đề nghị > phí×%, cần DANG_DANH_GIA NHO | Yes | SEED-CT-004 |
| TC-CT-DG-014 | BR-CALC-01, BR-CALC-02 | BLOCKED | STATE-SEED | Boundary trần năm 1đ, cần DANG_DANH_GIA + đã hỗ trợ 4.999.999đ | Yes | SEED-CT-004 |
| TC-CT-DG-015 | srs-fr-06:1166 | BLOCKED | STATE-SEED | Phí TV âm data corruption, cần seed thủ công | Yes | SEED-CT-004 |
| TC-CT-DG-016 | BR-EC-13 | BLOCKED | STATE-SEED | XSS payload ghi chú đánh giá, cần DANG_DANH_GIA | Yes | SEED-CT-004 |
| TC-CT-DG-017 | BR-CALC-01 aggregate | BLOCKED | STATE-SEED | Aggregate scope 2 HS cùng năm, cần HS_A DA_THANH_TOAN + HS_B DANG_DANH_GIA | Yes | SEED-CT-006 |
| TC-CT-DG-018 | BR-CALC-01, BR-CALC-02, AC#2 | BLOCKED | STATE-SEED | Case AC chuẩn SRS, cần DANG_DANH_GIA NHO + đã hỗ trợ 3M | Yes | SEED-CT-004 |
| TC-CT-DG-019 | BR-CALC-03 | BLOCKED | STATE-SEED | Deadline SLA tính ngày lễ, cần CHO_TIEP_NHAN ngày cụ thể | Yes | SEED-CT-002 |
| TC-CT-TD-001 | AC#1 | BLOCKED | STATE-SEED | UI section 5 verify cần HSCT DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-002 | SM-CHITRA | BLOCKED | STATE-SEED | Đối chiếu 4 checklist + DAT, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-003 | ERR-CT-TD-02 | BLOCKED | STATE-SEED | KHONG_DAT validation, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-004 | SM-CHITRA | BLOCKED | STATE-SEED | KHONG_DAT → TU_CHOI, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-006 | srs-fr-06:1208 | BLOCKED | STATE-SEED | UPDATE 1:1 sau CAN_BO_SUNG, cần DANG_THAM_DINH ket_qua=CAN_BO_SUNG | Yes | SEED-CT-005 |
| TC-CT-TD-007 | ERR-CT-TD-01 | BLOCKED | STATE-SEED | Force API state khác, cần HSCT DANG_DANH_GIA | Yes | SEED-CT-004 |
| TC-CT-TD-008 | AC#1 | BLOCKED | STATE-SEED | UI conditional section 6, cần DANG_THAM_DINH ket_qua=DAT | Yes | SEED-CT-005 |
| TC-CT-TD-009 | srs-fr-06:585 | BLOCKED | STATE-SEED | Boundary so_tien=0, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TD-010 | SPEC-CLARIFY-CT-04 | BLOCKED | SPEC-PENDING | Over-cap so_tien_de_xuat, cần DANG_THAM_DINH + SPEC-CLARIFY-CT-04 | Yes | SEED-CT-005 |
| TC-CT-TD-011 | srs-fr-06:1216 | BLOCKED | STATE-SEED | UPDATE 1:1 audit, cần DANG_THAM_DINH đã ket_qua=DAT | Yes | SEED-CT-005 |
| TC-CT-TD-012 | SPEC-CLARIFY-CT-05 | BLOCKED | SPEC-PENDING | Tick 0/4 + Đạt, cần DANG_THAM_DINH + SPEC-CLARIFY-CT-05 | Yes | SEED-CT-005 |
| TC-CT-TD-013 | BR-EC-13 | BLOCKED | STATE-SEED | XSS payload nhận xét, cần DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-TRINH-001 | SM-CHITRA, BR-AUTH-05 | BLOCKED | STATE-SEED | Cần HSCT DANG_THAM_DINH + ket_qua=DAT, env không có | Yes | SEED-CT-005 |
| TC-CT-TRINH-002 | ERR-CT-TRINH-01 | BLOCKED | STATE-SEED | Cần HSCT DANG_THAM_DINH + ket_qua=KHONG_DAT, env không có | Yes | SEED-CT-005 |
| TC-CT-PD-004 | SM-CHITRA, BR-FLOW-04 | BLOCKED | CHAIN-DEP | HSCT000068 đã DA_DUYET nên không thể test trả về thẩm định | No | — |
| TC-CT-PD-007 | srs-fr-06:684 | BLOCKED | STATE-SEED | Multi-loop trình lại sau trả về, env không có HSCT đã trả về | Yes | SEED-CT-005 |
| TC-CT-PD-008 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Cross-cấp DP cần login cb_pd_dp_01, defer batch B10 | No | — |
| TC-CT-PD-010 | BR-AUTH-05 role | DEFERRED | PERM-MULTI | Pure CB_NV_TW không có CB_PD_TW role, cb_nv_tw_01 có cả 2 role | No | — |
| TC-CT-PD-011 | SPEC-CLARIFY-CT-06, EC-02 | DEFERRED | SPEC-PENDING | Over-cap so_tien_duyet, HSCT đã DA_DUYET + SPEC-CLARIFY-CT-06 | No | — |
| TC-CT-PD-012 | srs-fr-06:1237 | DEFERRED | CHAIN-DEP | Zero so_tien_duyet, HSCT đã DA_DUYET + backend reject "must be positive" | No | — |
| TC-CT-PD-013 | ERR-CT-PD-01, BR-EC-01 | DEFERRED | PERM-MULTI | Race condition optimistic lock, defer test concurrency | No | — |
| TC-CT-PD-014 | srs-fr-06:1227-1244 | BLOCKED | STATE-SEED | Multi-loop reject + duyệt cuối, cần seed history (env không có) | Yes | SEED-CT-005 |
| TC-CT-PD-015 | SPEC-CLARIFY-CT-07 | DEFERRED | SPEC-PENDING | Max length lý do từ chối, SPEC-CLARIFY-CT-07 | No | — |
| TC-CT-TT-002 | SM-CHITRA, BR-DATA-05 | PARTIAL | CHAIN-DEP | Happy path đi qua TT-005 path (future date không reject) — dữ liệu không sạch | No | — |
| TC-CT-TT-005 | srs-fr-06:998 | SPEC-CLARIFY | SPEC-PENDING | POST ngày tương lai 200 + DA_THANH_TOAN, SPEC-CLARIFY-CT-12 forward BA | No | — |
| TC-CT-TT-006 | SM-CHITRA, SPEC-CLARIFY-CT-01 | BLOCKED | STATE-SEED | Cần HSCT DA_DUYET (chưa thanh toán), state đã chuyển | Yes | SEED-CT-006 |
| TC-CT-TT-008 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-cấp scope cần cb_nv_dp_01, defer batch B10 | No | — |
| TC-CT-TT-010 | SPEC-CLARIFY-CT-09 | DEFERRED | SPEC-PENDING | Ngày TT trước ngày PD, SPEC-CLARIFY-CT-09 forward BA | No | — |
| TC-CT-TT-011 | SPEC-CLARIFY-CT-10 | DEFERRED | SPEC-PENDING | Số biên nhận trùng, SPEC-CLARIFY-CT-10 forward BA | No | — |
| TC-CT-TT-012 | srs-fr-06:997 | DEFERRED | ENV-LIMIT | Number type non-digit input UI test, defer | No | — |
| TC-CT-BS-001 | SM-CHITRA, BR-NOTIF-01 | BLOCKED | DEV-MISSING | DN bổ sung qua DVC — endpoint local CMS không expose (3 variants 404) | No | — |
| TC-CT-BS-002 | ERR-CT-BS-02 | BLOCKED | DEV-MISSING | File >10MB validation, không có endpoint local | No | — |
| TC-CT-BS-003 | ERR-CT-BS-02 | BLOCKED | DEV-MISSING | Sai định dạng file, không có endpoint local | No | — |
| TC-CT-BS-004 | ERR-CT-BS-03 | BLOCKED | DEV-MISSING | Quá 5 ngày LV, không có endpoint local | No | — |
| TC-CT-BS-005 | ERR-CT-BS-01 | BLOCKED | DEV-MISSING | State guard, không có endpoint | No | — |
| TC-CT-BS-006 | BR-AUTH-08 DN scope | BLOCKED | DATA-GAP | DN cross-tenant, DN account không match HSCT owner | Yes | SEED-CT-007 |
| TC-CT-BS-007 | SPEC-CLARIFY-CT-11 | BLOCKED | DEV-MISSING | Tổng dung lượng, endpoint missing + SPEC-CLARIFY-CT-11 | No | — |
| TC-CT-BS-008 | SPEC-CLARIFY-CT-12 | BLOCKED | DEV-MISSING | Boundary 5 ngày LV, endpoint missing + SPEC-CLARIFY-CT-12 | No | — |
| TC-CT-BS-009 | BR-DATA-03 | BLOCKED | DEV-MISSING | Unicode filename, endpoint missing | No | — |
| TC-CT-BS-010 | srs-fr-06:855 | BLOCKED | DEV-MISSING | Boundary 10MB exact, endpoint missing | No | — |
| TC-CT-TB-001 | AC#1, BR-DATA-07 | PARTIAL | PERM-MULTI | API thông báo verify TW, cần test login tvv_01 verify scope (session timeout) | No | — |
| TC-CT-TB-002 | AC#2 | DEFERRED | PERM-MULTI | Click TB mark daDoc, UI test cần login tvv, defer | No | — |
| TC-CT-TB-003 | srs-fr-06:540-542 | DEFERRED | PERM-MULTI | Tải file đính kèm UI test, cần login tvv, defer | No | — |
| TC-CT-TB-004 | BR-AUTH-08 TVV scope | DEFERRED | PERM-MULTI | Scope TVV cần login tvv_02, defer | No | — |
| TC-CT-TB-005 | AC#1 empty | DEFERRED | PERM-MULTI | Empty state cần login tvv_03 (BNI), defer | No | — |
| TC-CT-TB-006 | BR-DATA-07 | N/A | PERM-MULTI | Pagination > 100 TB cho TVV, defer | No | — |
| TC-CT-API-001 | BR-AUTH-09, BR-DATA-04 | BLOCKED | DEV-MISSING | LGSP inbound trigger admin/seed endpoint 404 | No | — |
| TC-CT-API-002 | BR-RETRY-01 | BLOCKED | STATE-SEED | LGSP outbound trigger qua kiểm tra UC70, env không có DANG_KIEM_TRA | Yes | SEED-CT-003 |
| TC-CT-API-003 | srs-fr-06:484-491 | BLOCKED | DEV-MISSING | DN gửi đề nghị TT qua DVC, LGSP inbound không expose | No | — |
| TC-CT-API-004 | BR-NOTIF-01 | BLOCKED | STATE-SEED | TB UC77 sau thẩm định, env 0 HSCT DANG_THAM_DINH | Yes | SEED-CT-005 |
| TC-CT-API-005 | ERR-CT-02 | BLOCKED | ENV-LIMIT | Idempotent test, không có endpoint trigger LGSP push | No | — |
| TC-CT-API-006 | BR-RETRY-01 | BLOCKED | ENV-LIMIT | Timeout 3 lần, không có cách mock LGSP | No | — |
| TC-CT-API-007 | ERR-CT-LGSP-02 | BLOCKED | ENV-LIMIT | DVC reject 4xx, không có cách mock | No | — |
| TC-CT-PERM-001 | BR-AUTH-08 | DEFERRED | PERM-MULTI | qtht_01 read DS verified 5 HSCT, action button presence check defer | No | — |
| TC-CT-PERM-006 | BR-AUTH-05 | DEFERRED | STATE-SEED | cb_pd_tw_01 duyệt HSCT AG, cần seed HSCT AG CHO_PHE_DUYET | Yes | SEED-CT-005 |
| TC-CT-PERM-007 | BR-AUTH-05 | DEFERRED | STATE-SEED | cb_pd_dp_01 duyệt HSCT AG, cần HSCT AG CHO_PHE_DUYET seed | Yes | SEED-CT-005 |
| TC-CT-PERM-008 | BR-AUTH-01 role | DEFERRED | PERM-MULTI | dn_01 force CMS chi-tra, cần login dn_01 | No | — |
| TC-CT-PERM-009 | BR-AUTH-08 DN scope | DEFERRED | DATA-GAP | dn_01 chuyên trang HS của tôi, cần seed DN flow | Yes | SEED-CT-007 |
| TC-CT-PERM-010 | BR-AUTH-08 | DEFERRED | DATA-GAP | dn_01 rút HS dn_02, cần DN account match HSCT | Yes | SEED-CT-007 |
| TC-CT-PERM-011 | BR-AUTH-01 role | DEFERRED | PERM-MULTI | tvv_01 force CMS, cần login tvv | No | — |
| TC-CT-PERM-012 | BR-AUTH-08 | DEFERRED | PERM-MULTI | tvv_01 đọc TB tvv_02, cần login tvv | No | — |
| TC-CT-PERM-014 | BR-AUTH-01 role | DEFERRED | PERM-MULTI | dn_01 force POST kiểm tra, cần login dn_01 | No | — |
| TC-CT-PERM-015 | BR-AUTH-01 session | DEFERRED | ENV-LIMIT | Session timeout 30 phút idle, observed implicit ~15 phút | No | — |
| TC-CT-PERM-018 | BR-AUTH-08 DN scope | DEFERRED | DEV-MISSING | dn_01 force POST bổ sung HS dn_02, endpoint không expose CMS | No | — |

### 2.4. Chuyên gia / TVV (FR-04)

> Source: result-chuyen-gia-tu-van-vien-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 275 / 165 / 11 / 4

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-TVV-UI-01 | FR-IV-01 / SCR-IV-01 / UI | PARTIAL | DEV-MISSING | 10 tabs vs spec 7 (extra CHO_KICH_HOAT/TU_CHOI/VO_HIEU_HOA), thiếu tooltip, cột Công khai dư. | No | - |
| TC-TVV-UI-03 | FR-IV-01 / Tab counter | PARTIAL | STATE-SEED | CHO_THAM_DINH/DANG_THAM_DINH/TAM_DUNG=0 record để verify counter. | Yes | SEED-CGTV-001 |
| TC-TVV-004 | FR-IV-01 / Pagination | PARTIAL | DATA-GAP | HOAT_DONG có 14 record. Spec yêu cầu test ≥25 — môi trường thiếu data. | Yes | SEED-CGTV-002 |
| TC-TVV-106 | FR-IV-01 / E6 | DEFERRED | ENV-LIMIT | Headless browser không thể upload file lớn dễ dàng — cần helper script. | No | - |
| TC-TVV-107 | FR-IV-01 / E7 | DEFERRED | ENV-LIMIT | Cần 11 file PDF physical — cùng lý do TC-106. | No | - |
| TC-TVV-108 | FR-IV-01 / E8 | DEFERRED | ENV-LIMIT | Cần generate physical file EICAR.pdf. | No | - |
| TC-TVV-302 | FR-IV-01 / E5 | N/A | DATA-GAP | Tất cả TVV có soVuViecDaXuLy=0 — không có TVV nào đang có VV. | Yes | SEED-CGTV-003 |
| TC-TVV-401 | FR-IV-01 / Action visibility | PARTIAL | STATE-SEED | TAM_DUNG/CHO_THAM_DINH/DANG_THAM_DINH/CHO_PHE_DUYET/VO_HIEU_HOA = 0 record. | Yes | SEED-CGTV-001 |
| TC-TVV-402 | FR-IV-01 / TVV/CG self-view | DEFERRED | ENV-LIMIT | tvv_01/cg_01 login fail 401 + rate limit. Cần chuyên trang riêng — chưa explore. | No | - |
| TC-TVV-501 | EDGE-A4-a / Concurrency | N/A | ENV-LIMIT | Single browser, race khó simulate đồng thời. Cần 2 session đồng thời. | No | - |
| TC-TVV-505 | EDGE-A4-k / Filter Đã xóa | DEFERRED | UNKNOWN | Chưa explore — TVV-BTP-TW-0037 đã soft delete sẵn. | No | - |
| TC-TVV-506 | EDGE-A4-l / Restore admin only | DEFERRED | CHAIN-DEP | Tied with TC-TVV-505. | No | - |
| TC-TIMKIEM-003 | FR-IV-02 / Search by CCCD | DEFERRED | UNKNOWN | Chưa test do bandwidth — v2 report chỉ liệt kê 12 TC DEFERRED. | No | - |
| TC-TIMKIEM-004 | FR-IV-02 / Search empty | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-102 | FR-IV-02 / Filter Đơn vị | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-103 | FR-IV-02 / Filter Tổ chức | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-104 | FR-IV-02 / Filter Ngày | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-105 | FR-IV-02 / Combine 4 filter | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-202 | FR-IV-02 / WRN-TVV-01 | DEFERRED | DATA-GAP | Cần ≥10001 TVV để trigger warning >10K rows. | Yes | SEED-CGTV-004 |
| TC-TIMKIEM-302 | EDGE-A4-k / Filter Đã xóa | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-303 | EDGE-A4-n / Page boundary | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-304 | EDGE-A4-o / Sort secondary | DEFERRED | DATA-GAP | Cần 5 TVV created cùng giây để verify tie-breaker. | Yes | SEED-CGTV-005 |
| TC-TIMKIEM-305 | EDGE-A4-p / Timezone | DEFERRED | DATA-GAP | Cần TVV ngay_cong_nhan boundary UTC+7. | Yes | SEED-CGTV-005 |
| TC-TIMKIEM-306 | EDGE-A4-q / Reversed date | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-TIMKIEM-307 | EDGE-A4-jj / Export 0 record | DEFERRED | UNKNOWN | Chưa test do bandwidth. | No | - |
| TC-DK-UI-01 | FR-IV-03 / SCR-IV-02 form NHT | BLOCKED | DEV-MISSING | UI entry /chuyen-gia-tvv/tao-moi 403 cho NHT → BUG-CGTVV-025. | No | - |
| TC-DK-UI-02 | FR-IV-13 / Action header | OBS | SPEC-PENDING | Header MOI_DANG_KY thiếu nút Tiếp nhận → OBS-CGTVV-033 (D.2.1 SPEC-CLARIFY-27). | No | - |
| TC-DK-001 | FR-IV-03 / AC1+AC2 | DEFERRED | PERM-MULTI | NHT in AG, no AG TC TV; backend ERR-NL-01 cross-tenant block. | No | - |
| TC-DK-003 | FR-IV-03 / E2 | DEFERRED | ENV-LIMIT | Physical 11MB file. | No | - |
| TC-DK-004 | FR-IV-03 / E3 | DEFERRED | ENV-LIMIT | Form upload UI. | No | - |
| TC-DK-005 | FR-IV-03 / E5 | DEFERRED | ENV-LIMIT | Tổng 50MB physical. | No | - |
| TC-DK-006 | FR-IV-03 / E6 | DEFERRED | ENV-LIMIT | EICAR file. | No | - |
| TC-TN-001a | FR-IV-13 / Transition 1 | N/A | OUT-OF-SCOPE | D.2.1 OUT gộp với Bắt đầu thẩm định. | No | - |
| TC-TN-001b | FR-IV-13 / CHO_THAM_DINH→DANG_THAM_DINH | N/A | OUT-OF-SCOPE | Cùng D.2.1 OUT. | No | - |
| TC-TN-002 | FR-IV-13 / YEU_CAU_BO_SUNG→DANG_THAM_DINH | DEFERRED | STATE-SEED | Cần TVV state YEU_CAU_BO_SUNG để test auto trigger. | Yes | SEED-CGTV-001 |
| TC-TN-003 | FR-IV-13 / E3 BO_SUNG_XONG no change | DEFERRED | STATE-SEED | Cần TVV state YEU_CAU_BO_SUNG. | Yes | SEED-CGTV-001 |
| TC-TN-004 | FR-IV-13 / Transition 3 TU_CHOI→CHO_THAM_DINH | DEFERRED | ENV-LIMIT | TVV chuyên trang chưa explore. | No | - |
| TC-TN-005 | FR-IV-13 / NO cooldown | DEFERRED | ENV-LIMIT | TVV chuyên trang. | No | - |
| TC-DK-501 | EDGE-A4-b / Race auto-trigger | DEFERRED | ENV-LIMIT | Race auto-trigger cần 2 user đồng thời. | No | - |
| TC-DK-503 | EDGE-A4-u / 0-byte file | DEFERRED | ENV-LIMIT | 0-byte file physical. | No | - |
| TC-DK-504 | EDGE-A4-v / Extension mismatch | DEFERRED | ENV-LIMIT | Extension mismatch malware file. | No | - |
| TC-TN-601 | A6-FILL / ERR-CT-02 explicit | DEFERRED | PERM-MULTI | Cross-tenant TVV; cần tvv chuyên trang khác đơn vị. | No | - |
| TC-NL-UI-02 | FR-IV-04 / Read-only TVV/CG | DEFERRED | ENV-LIMIT | TVV/CG account login failed. Cần khám phá chuyên trang. | No | - |
| TC-NL-001 | FR-IV-04 / AC1+AC2 | DEFERRED | PERM-MULTI | cb_nv_tw_01 PATCH /nang-luc → 403 ERR-NL-01 endpoint NHT-only. Cần NHT TW account. | No | - |
| TC-NL-003 | FR-IV-04 / E2 >10MB | DEFERRED | ENV-LIMIT | Physical file requirement. | No | - |
| TC-NL-004 | FR-IV-04 / E3 >50MB | DEFERRED | ENV-LIMIT | Physical file requirement. | No | - |
| TC-NL-005 | FR-IV-04 / E4 Virus scan | DEFERRED | ENV-LIMIT | EICAR file. | No | - |
| TC-NL-006 | FR-IV-04 / E5 VO_HIEU_HOA | N/A | STATE-SEED | 0 TVV VO_HIEU_HOA trong env. Không seed được state. | Yes | SEED-CGTV-001 |
| TC-NL-007 | FR-IV-04 / Auto trigger | DEFERRED | PERM-MULTI | YEU_CAU_BO_SUNG có sẵn nhưng cb_nv_tw_01 403; cần NHT TW. | No | - |
| TC-NL-008 | FR-IV-04 / Update không đụng LV | DEFERRED | PERM-MULTI | Cùng lý do TC-NL-007 (cần NHT TW). | No | - |
| TC-NL-009 | FR-IV-04 / Update LV junction | DEFERRED | PERM-MULTI | Cùng lý do (cần NHT TW). | No | - |
| TC-NL-010 | FR-IV-04 / Sanitize XSS | DEFERRED | PERM-MULTI | Cần NHT submit XSS payload. | No | - |
| TC-NL-501 | EDGE-A4-b / Race | N/A | ENV-LIMIT | Single browser race. | No | - |
| TC-NL-601 | A6-FILL / BR-FLOW-03 sau approval | DEFERRED | PERM-MULTI | Cùng lý do — cần NHT cùng đơn vị. | No | - |
| TC-CT-UI-01 | FR-IV-05 / SCR-IV-03 5 tab | PARTIAL | DEV-MISSING | 6 tabs vs 5 (extra HĐ tư vấn); Tab Thẩm định disabled drift wording. | No | - |
| TC-CT-UI-02 | FR-IV-10 / Tab Lịch sử UI | PARTIAL | DEV-MISSING | 3 filter ✅; KHÔNG có timeline component (OBS); cột drift. | No | - |
| TC-CT-001 | FR-IV-05 / AC1 Tab Hồ sơ | PARTIAL | DEV-MISSING | Tab Hồ sơ đầy đủ fields. Drift: Giới tính raw enum "NU" → OBS-031. | No | - |
| TC-CT-002 | FR-IV-05 / Tab Năng lực | PARTIAL | DEV-MISSING | Tab Năng lực 6 fields chính. file_the_hanh_nghe link explicit không thấy. | No | - |
| TC-CT-003 | FR-IV-05 / Tab Thẩm định visibility | PARTIAL | DEV-MISSING | Tab Thẩm định disabled khi HOAT_DONG (drift wording → OBS-030). | No | - |
| TC-LS-001 | FR-IV-10 / AC1 Lịch sử VV | DEFERRED | DATA-GAP | env không có TVV với VV (0 phân công gắn). | Yes | SEED-CGTV-003 |
| TC-LS-002 | FR-IV-10 / Filter time | DEFERRED | DATA-GAP | env không có VV. | Yes | SEED-CGTV-003 |
| TC-LS-003 | FR-IV-10 / Pagination | DEFERRED | DATA-GAP | env không có VV. | Yes | SEED-CGTV-003 |
| TC-TD-007 | FR-IV-06 / E3 ERR-TD-04 | DEFERRED | STATE-SEED | TVV-BTP-TW-0036 đã CHO_PHE_DUYET — không reset về DANG_THAM_DINH. Cần seed thêm. | Yes | SEED-CGTV-001 |
| TC-TD-012 | FR-IV-06 / Round-half-up | DEFERRED | DEV-MISSING | Response body không expose diemTongThamDinh field. Chưa verify rounding logic. | No | - |
| TC-TD-014 | FR-IV-06 / Auto CHO_THAM_DINH→DANG | N/A | STATE-SEED | 0 TVV CHO_THAM_DINH trong env. Cần seed qua FR-IV-13 R7.2.5. | Yes | SEED-CGTV-001 |
| TC-TD-015 | FR-IV-06 / Lưu nháp | DEFERRED | SPEC-PENDING | Lưu nháp partial chưa thử submit. SPEC-CLARIFY-CGTVV-04. | No | - |
| TC-PD-UI-02 | FR-IV-07 / SCR-IV-01 batch | DEFERRED | STATE-SEED | Only 1 CHO_PHE_DUYET TVV — cần ≥3. | Yes | SEED-CGTV-006 |
| TC-PD-002 | FR-IV-07 / AC5 SM-TVV CHO_KICH_HOAT | DEFERRED | ENV-LIMIT | Email link kích hoạt + chuyên trang TVV. | No | - |
| TC-PD-101 | FR-IV-07 / E3 ERR-PD-04 OptLock | DEFERRED | ENV-LIMIT | OptLock 2 CB PD đồng thời. | No | - |
| TC-PD-201 | FR-IV-07 / E1 BR-AUTH-05 | DEFERRED | DATA-GAP | Cross-cấp TVV không có data. | Yes | SEED-CGTV-006 |
| TC-PD-202 | FR-IV-07 / Cùng cấp ĐP | DEFERRED | STATE-SEED | DP TVV CHO_PHE_DUYET không có. | Yes | SEED-CGTV-006 |
| TC-PD-301 | FR-IV-07 / AC4 Từ chối | DEFERRED | STATE-SEED | Sau approve không còn CHO_PHE_DUYET. | Yes | SEED-CGTV-006 |
| TC-PD-402 | FR-IV-07 / W1 WRN-PD-01 | DEFERRED | ENV-LIMIT | MailHog mock fail. | No | - |
| TC-PD-501 | FR-IV-07 / BR-FLOW-02 batch | DEFERRED | STATE-SEED | Batch ≥3 TVV CHO_PHE_DUYET. | Yes | SEED-CGTV-006 |
| TC-PD-502 | FR-IV-07 / BR-FLOW-02 negative | DEFERRED | STATE-SEED | Action bar visibility cần batch ≥3. | Yes | SEED-CGTV-006 |
| TC-PD-503 | FR-IV-07 / Batch partial fail | DEFERRED | ENV-LIMIT | Batch partial fail mail mock. | No | - |
| TC-PD-601 | EDGE-A4-cc / Batch size limit | DEFERRED | DATA-GAP | Batch ≥50 TVV CHO_PHE_DUYET. | Yes | SEED-CGTV-006 |
| TC-PD-602 | EDGE-A4-dd / Batch mixed cấp | DEFERRED | STATE-SEED | Batch mixed cấp TW+ĐP. | Yes | SEED-CGTV-006 |
| TC-PD-603 | EDGE-A4-ee / Reload OptLock | DEFERRED | ENV-LIMIT | OptLock retry. | No | - |
| TC-PD-604 | EDGE-A4-ff / Token expired | DEFERRED | ENV-LIMIT | Token expired 30+ ngày. | No | - |
| TC-PD-605 | EDGE-A4-j / SQL injection | DEFERRED | DEV-MISSING | Modal Phê duyệt không có field so_quyet_dinh (BUG-023). | No | - |
| TC-PD-606 | EDGE-A4-x / Mail server fail | DEFERRED | ENV-LIMIT | Mail server fail giữa batch. | No | - |
| TC-CK-UI-01 | FR-IV-08 / Modal MD-CONG-KHAI | PARTIAL | DEV-MISSING | Modal có 2 fields ✅. Title drift; File format pdf/doc/docx (drift vs spec PDF only). | No | - |
| TC-CK-UI-02 | FR-IV-08 / SCR-IV-01 batch | DEFERRED | DATA-GAP | Batch action bar cần ≥3 TVV HOAT_DONG checked. | Yes | SEED-CGTV-002 |
| TC-CK-006 | FR-IV-08 / WRN-CK-01 retry | DEFERRED | ENV-LIMIT | Mock Cổng PLQG retry. | No | - |
| TC-CK-101 | FR-IV-08 / TC TV HOAT_DONG | DEFERRED | CHAIN-DEP | TC TV công khai endpoint cần TC TV HOAT_DONG. | Yes | SEED-CGTV-007 |
| TC-CK-102 | FR-IV-08 / TC TV không HOAT_DONG | DEFERRED | STATE-SEED | TC TV CHO_PHE_DUYET state. | Yes | SEED-CGTV-007 |
| TC-CK-201 | FR-IV-08 / Batch Công khai | DEFERRED | DATA-GAP | Batch công khai 3 TVV. | Yes | SEED-CGTV-002 |
| TC-CK-202 | FR-IV-08 / BR-LEGAL-09 toàn quốc | DEFERRED | ENV-LIMIT | Cổng PLQG public view. | No | - |
| TC-CK-203 | FR-IV-08 / VO_HIEU_HOA tự gỡ | DEFERRED | STATE-SEED | VO_HIEU_HOA tự gỡ Cổng cần TVV cong_khai=1 + transition. | Yes | SEED-CGTV-001 |
| TC-CK-204 | FR-IV-08 / Tab Lịch sử công khai | DEFERRED | CHAIN-DEP | AUDIT_LOG via FR-VIII-28. | No | - |
| TC-CK-301 | EDGE-A4-c / Race | DEFERRED | ENV-LIMIT | Race 2 user đồng thời. | No | - |
| TC-CK-302 | EDGE-A4-w / API Cổng timeout | DEFERRED | ENV-LIMIT | API timeout 30s + retry mock. | No | - |
| TC-CK-303 | EDGE-A4-dd / Batch mixed states | DEFERRED | STATE-SEED | Batch mixed states 5 TVV mixed. | Yes | SEED-CGTV-002 |
| TC-DG-UI-01 | FR-IV-09 / Tab Đánh giá UI | DEFERRED | ENV-LIMIT | DN chuyên trang form rating UI. | No | - |
| TC-DG-001 | FR-IV-09 / AC1 DN happy | DEFERRED | PERM-MULTI | DN role + VV chưa đánh giá. | No | - |
| TC-DG-003 | FR-IV-09 / E2 ERR-DG-02 | DEFERRED | DEV-MISSING | Field diemThoiGian drift cản test. | No | - |
| TC-DG-004 | FR-IV-09 / E3 nhận xét >5000 ký | DEFERRED | ENV-LIMIT | Token revoke during batch — re-test pending. | No | - |
| TC-DG-005 | FR-IV-09 / Sanitize XSS | DEFERRED | ENV-LIMIT | Token revoke during batch. | No | - |
| TC-DG-007 | FR-IV-09 / Boundary 5.0 | DEFERRED | ENV-LIMIT | Token revoke pending. | No | - |
| TC-CROSS-001 | FR-IV-CROSS-01 / Round-half-up | DEFERRED | DATA-GAP | Cần 2+ DANH_GIA_SAU_VU_VIEC per TVV. | Yes | SEED-CGTV-008 |
| TC-CROSS-101 | EDGE-A4-y / Round-half-up 3 tie | DEFERRED | DATA-GAP | 3 tie cases đánh giá. | Yes | SEED-CGTV-008 |
| TC-CROSS-102 | EDGE-A4-z / 1 đánh giá no-round | DEFERRED | DATA-GAP | 1 đánh giá no-round. | Yes | SEED-CGTV-008 |
| TC-CNTT-UI-01 | FR-IV-11 / Tab Hồ sơ Edit | DEFERRED | PERM-MULTI | Form NHT update fields UI cần NHT account. | No | - |
| TC-CNTT-UI-02 | FR-IV-12 / Modal MD-TAM-DUNG | DEFERRED | DEV-MISSING | MD-TAM-DUNG / MD-VO-HIEU-HOA modal UI chưa verify. | No | - |
| TC-CNTT-001 | FR-IV-11 / AC1 NHT cập nhật | DEFERRED | PERM-MULTI | NHT cập nhật endpoint (need NHT account). | No | - |
| TC-CNTT-002 | FR-IV-11 / E1 ERR-CN-01 | DEFERRED | PERM-MULTI | Email invalid via NHT. | No | - |
| TC-CNTT-003 | FR-IV-11 / E2 ERR-CN-02 | DEFERRED | PERM-MULTI | NHT khác đơn vị. | No | - |
| TC-CNTT-004 | FR-IV-11 / E3 ERR-CN-03 | DEFERRED | STATE-SEED | TVV VO_HIEU_HOA edit. | Yes | SEED-CGTV-001 |
| TC-CNTT-005 | FR-IV-11 / E4 ERR-CN-04 | DEFERRED | PERM-MULTI | Email duplicate via NHT. | No | - |
| TC-CNTT-006 | FR-IV-11 / TVV/CG readonly | DEFERRED | ENV-LIMIT | TVV chuyên trang. | No | - |
| TC-CNTT-106 | FR-IV-12 / TAM_DUNG→VO_HIEU_HOA | DEFERRED | STATE-SEED | TAM_DUNG → VO_HIEU_HOA. | Yes | SEED-CGTV-001 |
| TC-CNTT-107 | FR-IV-12 / VO_HIEU_HOA→HOAT_DONG | DEFERRED | STATE-SEED | VO_HIEU_HOA → HOAT_DONG khôi phục. | Yes | SEED-CGTV-001 |
| TC-CNTT-111 | FR-IV-12 / Push realtime | DEFERRED | ENV-LIMIT | Push realtime cross-user. | No | - |
| TC-CNTT-112 | FR-IV-12 / SPEC-CLARIFY guard HOI_DAP | DEFERRED | SPEC-PENDING | Guard scope HOI_DAP filter enum. | No | - |
| TC-CNTT-501 | EDGE-A4-gg / CHO_KICH_HOAT vô hiệu | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CGTVV-16: SM-TVV không có transition explicit. | No | - |
| TC-TC-UI-01 | FR-IV-NEW-01 / SCR-IV-NEW-01 DS | PARTIAL | DEV-MISSING | KHÔNG có filter "Đơn vị quản lý" và "Lĩnh vực"; Table 6 cột thiếu Hành động → BUG-004. | No | - |
| TC-TC-UI-02 | FR-IV-NEW-01 / Form 17 fields | DEFERRED | UNKNOWN | TC-TC-001 cover form Thêm — 16 control rendered, chưa verify đủ 17. | No | - |
| TC-TC-001 | FR-IV-NEW-01 / AC1+AC2 | PARTIAL | UNKNOWN | Form 16 control PASS render nhưng chưa submit thực tế. | No | - |
| TC-TC-002 | FR-IV-NEW-01 / E1 ERR-TCTV-01 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-003 | FR-IV-NEW-01 / NĐ 77/2008 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-004 | FR-IV-NEW-01 / E5 ERR-TCTV-05 | DEFERRED | ENV-LIMIT | File 21MB physical. | No | - |
| TC-TC-005 | FR-IV-NEW-01 / E6 ERR-TCTV-06 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-006 | FR-IV-NEW-01 / E7 ERR-TCTV-07 | DEFERRED | UNKNOWN | Validation chưa test sâu. | No | - |
| TC-TC-007 | FR-IV-NEW-01 / E8 ERR-TCTV-08 | DEFERRED | ENV-LIMIT | EICAR file. | No | - |
| TC-TC-102 | FR-IV-NEW-01 / Detail | DEFERRED | UNKNOWN | Detail chưa test sâu. | No | - |
| TC-TC-103 | FR-IV-NEW-01 / BR-AUTH-08 | DEFERRED | PERM-MULTI | cb_nv_dp_01 scope chưa test sâu. | No | - |
| TC-TC-201 | FR-IV-NEW-01 / Update | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-202 | FR-IV-NEW-01 / BR-FLOW-03 | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-301 | FR-IV-NEW-01 / Delete soft | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-302 | FR-IV-NEW-01 / E2 ERR-TCTV-02 | DEFERRED | STATE-SEED | TC TV có TVV liên kết — cần seed. | Yes | SEED-CGTV-007 |
| TC-TC-501 | FR-IV-NEW-01 / AC3 Công khai | DEFERRED | CHAIN-DEP | Chưa test sâu. | No | - |
| TC-TC-502 | FR-IV-NEW-01 / E3 ERR-TCTV-03 | DEFERRED | STATE-SEED | TC TV không HOAT_DONG cần state. | Yes | SEED-CGTV-007 |
| TC-TC-601 | EDGE-A4-f / Mã diacritics URL | DEFERRED | UNKNOWN | Chưa test sâu. | No | - |
| TC-TC-602 | EDGE-A4-bb / IDOR don_vi_id | DEFERRED | PERM-MULTI | Cross-tenant IDOR cần test sâu. | No | - |
| TC-TC-603 | EDGE-A4-kk / Export PL2 legacy | DEFERRED | DATA-GAP | TC TV legacy so_giay_dkhd=NULL. | Yes | SEED-CGTV-007 |
| TC-TC-701 | A6-FILL / WRN-TCTV-04 API Cổng | DEFERRED | ENV-LIMIT | Mock Cổng API down. | No | - |
| TC-TCPD-UI-01 | FR-IV-NEW-04 / 3 nút action | DEFERRED | STATE-SEED | Verify mỗi state action header — cần TC TV per state. | Yes | SEED-CGTV-007 |
| TC-TCPD-004 | FR-IV-NEW-02 / E2 GUARD | DEFERRED | STATE-SEED | TC TV có TVV liên kết HOAT_DONG. | Yes | SEED-CGTV-007 |
| TC-TCPD-006 | FR-IV-NEW-02 / E1 invalid transition | DEFERRED | ENV-LIMIT | DevTools API tamper invalid transition. | No | - |
| TC-TCPD-102 | FR-IV-NEW-04 / BR-AUTH-05 khác cấp | DEFERRED | STATE-SEED | DP TC TV CHO_PHE_DUYET. | Yes | SEED-CGTV-007 |
| TC-TCPD-103 | FR-IV-NEW-04 / E2 Từ chối | DEFERRED | STATE-SEED | TC TV CHO_PHE_DUYET cần seed. | Yes | SEED-CGTV-007 |
| TC-TCPD-104 | FR-IV-NEW-04 / E3 OptLock | DEFERRED | ENV-LIMIT | OptLock 2 CB PD đồng thời. | No | - |
| TC-TCPD-106 | FR-IV-NEW-04 / TU_CHOI→CHO_PHE_DUYET | DEFERRED | STATE-SEED | TC TV TU_CHOI state. | Yes | SEED-CGTV-007 |
| TC-TCPD-501 | EDGE-A4-d / Concurrent SM-TCTV | DEFERRED | ENV-LIMIT | Concurrent 2 user race. | No | - |
| TC-TCPD-601 | A6-FILL / TU_CHOI explicit | DEFERRED | STATE-SEED | TC TV CHO_PHE_DUYET seed. | Yes | SEED-CGTV-007 |
| TC-NHT-UI-02 | FR-IV-NHT-01 / Form 5 fields | DEFERRED | UNKNOWN | UI form không test riêng. | No | - |
| TC-NHT-002 | FR-IV-NHT-01 / AC2 Mail kích hoạt | DEFERRED | ENV-LIMIT | MailHog kích hoạt. | No | - |
| TC-NHT-101 | FR-IV-NHT-01 / AC3 Update LV | DEFERRED | PERM-MULTI | Update LV detail tab cần NHT. | No | - |
| TC-NHT-102 | FR-IV-NHT-01 / E4 ERR-NHT-04 | DEFERRED | STATE-SEED | NHT có VV đang phụ trách — chưa seed state. | Yes | SEED-CGTV-009 |
| TC-NHT-202 | FR-IV-NHT-02 / AC2 Filter đơn vị | DEFERRED | PERM-MULTI | Search Đơn vị filter. | No | - |
| TC-NHT-203 | FR-IV-NHT-02 / Multi filter | DEFERRED | PERM-MULTI | Multi filter. | No | - |
| TC-NHT-204 | FR-IV-NHT-02 / Pagination | DEFERRED | DATA-GAP | Pagination >25 NHT. | Yes | SEED-CGTV-010 |
| TC-NHT-401 | EDGE-A4-hh / Email cross-entity | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CGTVV-19: TK email UNIQUE conflict hoặc share TK. | No | - |
| TC-NHT-402 | EDGE-A4-ii / NHT vô hiệu giữa form | DEFERRED | ENV-LIMIT | Concurrent OptLock. | No | - |
| TC-PERM-UI-01 | BR-AUTH-01 / Sidebar visibility | PARTIAL | PERM-MULTI | Sidebar visibility verified 4/8 roles. cb_nv_tw_01 hiển thị "CB_PD_TW" → BUG-CGTVV-027. | No | - |
| TC-PERM-002 | BR-AUTH-08 / BN ngang cấp | DEFERRED | PERM-MULTI | BN role + BN data. | No | - |
| TC-PERM-005 | BR-AUTH-08 / NHT scope | DEFERRED | DEV-MISSING | NHT scope auto don_vi_id (BUG-025 entry point block). | No | - |
| TC-PERM-102 | BR-AUTH-05 / TVV khác cấp | DEFERRED | STATE-SEED | DP TVV CHO_PHE_DUYET data. | Yes | SEED-CGTV-006 |
| TC-PERM-103 | BR-AUTH-05 / TC TV cùng cấp | DEFERRED | STATE-SEED | DP cấp TC TV CHO_PHE_DUYET. | Yes | SEED-CGTV-007 |
| TC-PERM-104 | BR-AUTH-05 / BN phân cấp | DEFERRED | STATE-SEED | BN phân cấp TC TV CHO_PHE_DUYET. | Yes | SEED-CGTV-007 |
| TC-PERM-301 | BR-LEGAL-09 / Toàn quốc | DEFERRED | ENV-LIMIT | Cổng PLQG public view. | No | - |
| TC-PERM-401 | BR-AUTH-08 / TVV self-only | DEFERRED | ENV-LIMIT | TVV chuyên trang. | No | - |
| TC-PERM-502 | EDGE-A4-s / Session expired | DEFERRED | ENV-LIMIT | Session expired draft restore. | No | - |
| TC-PERM-503 | EDGE-A4-t / Real-time perm change | DEFERRED | ENV-LIMIT | Real-time permission change. | No | - |

### 2.5. CT HTPLDN GĐ1 (FR-15 W2.4)

> Source: result-ct-htpldn-gd1-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 100 / 68 / 11 / 6

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-CT-CRUD-006 | FR-XI-01 / AC#1 + BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần cb_nv_dp_01 session verify scope BR-AUTH-08 cross-đơn vị | No | — |
| TC-CT-CRUD-017 | FR-XI-01 / BR-EC-01 | DEFERRED | ENV-LIMIT | Concurrent UPDATE 2 tab token revoked (BUG-AUTH-W24-002) trước khi run | No | — |
| TC-CT-AUDIT-001 | FR-XI-01 / BR-DATA-05 | DEFERRED | CHAIN-DEP | Audit log E2E cần verify qua FR-10 W1.1 Nhật ký HT endpoint | No | — |
| TC-CT-TK-004 | FR-XI-02 / Inputs#2 + BR-AUTH-08 | DEFERRED | PERM-MULTI | Filter đơn vị scoped cần cb_nv_dp_01 session | No | — |
| TC-CT-TK-006 | FR-XI-02 / AC Xuất Excel#1 | DEFERRED | ENV-LIMIT | Export Excel token revoked trước khi run được, re-test session #2 | No | — |
| TC-CT-TK-007 | FR-XI-02 / AC Xuất Excel#3 | DEFERRED | DATA-GAP | Env <10k record (chỉ 8), không thể test cap 10k | Yes | SEED-CTGD1-001 |
| TC-CT-TK-008 | FR-XI-02 / AC Xuất Excel#2 | DEFERRED | ENV-LIMIT | Export Excel empty token revoked | No | — |
| TC-CT-TK-012 | FR-XI-02 / Inputs#4-5 | OBS | UNKNOWN | Backend không reject date range ngược — chỉ UI validation, OBS-CT-W24-003 Low | No | — |
| TC-LC-001 | FR-XI-01 / Kích hoạt step 1-5 | DEFERRED | STATE-SEED | Cần DA_DUYET CT KHÔNG-mine (SoD self-approve cản) | Yes | SEED-CTGD1-002 |
| TC-LC-002 | FR-XI-01 / Kích hoạt | DEFERRED | STATE-SEED | Env không có DA_CONG_BO CT để kích hoạt | Yes | SEED-CTGD1-003 |
| TC-LC-003b | FR-XI-01 / Kích hoạt E1 ERR-XI-01-KH-01 | DEFERRED | PERM-MULTI | Cần cb_pd_tw_02 single-role user (dual-role không suy luận negative perm) | No | — |
| TC-LC-003c | FR-XI-01 / Kích hoạt guard kế hoạch chi tiết | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-05 cần BA xác nhận field UI mapping cho guard | No | — |
| TC-LC-004 | FR-XI-01 / Tạm dừng | DEFERRED | STATE-SEED | Cần DANG_THUC_HIEN CT KHÔNG-mine + CB_PD user | Yes | SEED-CTGD1-004 |
| TC-LC-006 | FR-XI-01 / Tạm dừng W1 WRN-XI-01-TD-01 | DEFERRED | CHAIN-DEP | Defer GĐ2 (đợt BC DANG_LAP_BC chỉ tồn tại GĐ2) | No | — |
| TC-LC-007 | FR-XI-01 / Tiếp tục step 1-4 | DEFERRED | STATE-SEED | Env không có TAM_DUNG CT để test tiếp tục | Yes | SEED-CTGD1-005 |
| TC-LC-004b | FR-XI-01 / Tạm dừng CB_NV | DEFERRED | PERM-MULTI | Cần CB_NV-only user + DANG_THUC_HIEN CT | Yes | SEED-CTGD1-004 |
| TC-LC-004c | FR-XI-01 / Tạm dừng E1 ERR-XI-01-TD-01 | DEFERRED | PERM-MULTI | NHT/TVV không có quyền Tạm dừng, cần nht_01 | No | — |
| TC-LC-004d | FR-XI-01 / Tạm dừng E2 ERR-XI-01-TD-02 | DEFERRED | STATE-SEED | Cần TAM_DUNG CT (env không có) | Yes | SEED-CTGD1-005 |
| TC-LC-007b | FR-XI-01 / Tiếp tục CB_NV | DEFERRED | PERM-MULTI | Cần CB_NV-only user + TAM_DUNG CT | Yes | SEED-CTGD1-005 |
| TC-LC-007c | FR-XI-01 / Tiếp tục E1 ERR-XI-01-TT-01 | DEFERRED | PERM-MULTI | TVV không có quyền Tiếp tục, cần tvv_01 | No | — |
| TC-LC-009 | FR-XI-01 / Hoàn thành E1 ERR-XI-01-HT-01 | DEFERRED | PERM-MULTI | CB NV không hoàn thành, cần CB_NV-only user (dual-role không phân biệt) | No | — |
| TC-LC-010 | FR-XI-01 / Hoàn thành E3 ERR-XI-01-HT-03 | DEFERRED | STATE-SEED | Cần CT DANG_THUC_HIEN + đợt BC ≠ DA_TONG_HOP | Yes | SEED-CTGD1-006 |
| TC-LC-011 | FR-XI-01 / Hoàn thành step 1-5 | DEFERRED | CHAIN-DEP | Hoàn thành CT cross-phase GĐ2 đợt BC DA_TONG_HOP | No | — |
| TC-LC-011b | FR-XI-01 / Hoàn thành E2 ERR-XI-01-HT-02 | DEFERRED | STATE-SEED | POST /complete trên DA_DUYET cần verify ERR-STATE state guard | Yes | SEED-CTGD1-002 |
| TC-LC-012 | FR-XI-01 / Hủy step 1-5 | DEFERRED | ENV-LIMIT | Cần CB_NV-only user, test in next session | No | — |
| TC-LC-013b | FR-XI-01 / Hủy E1 ERR-XI-01-HC-01 | DEFERRED | PERM-MULTI | Cần CB_PD-only user để test negative Hủy | No | — |
| TC-LC-014 | FR-XI-01 / Rút trình step 1-4 | BUG | UNKNOWN | POST /withdraw 500 ERR-SYS-00-00-01 ship-blocker BUG-CT-W24-001 | No | — |
| TC-LC-016 | FR-XI-01 / Rút trình + FR-XI-03 | BLOCKED | CHAIN-DEP | Block bởi BUG-CT-W24-001 cycle Trình→Rút→Trình lại | No | — |
| TC-LC-017 | FR-XI-04 + BR-FLOW-04 | DEFERRED | PERM-MULTI | Cycle Trình→Từ chối→Sửa→Trình lại cần CB_PD-only user khác | No | — |
| TC-TR-CT-002 | FR-XI-03 / Processing step 5 | DEFERRED | PERM-MULTI | Notification CB PD cùng cấp cần 2-session để verify notification panel | No | — |
| TC-TR-CT-004 | FR-XI-03 / Processing step 3 | DEFERRED | STATE-SEED | Cần tạo CT thiếu doiTuong rồi attempt submit pre-validate completeness | Yes | SEED-CTGD1-007 |
| TC-TR-CT-005 | FR-XI-03 / Permission | DEFERRED | PERM-MULTI | Cần CB_PD-only user (cb_pd_tw_02 single role) | No | — |
| TC-TR-CT-006 | FR-XI-03 / Concurrency | DEFERRED | ENV-LIMIT | Token issue trong session này, concurrent submit không test được | No | — |
| TC-PD-CT-001 | FR-XI-04 / Processing step 1-6 | BLOCKED-BY-SOD | PERM-MULTI | SoD enforced, cần cb_pd_tw_02 single-role để test happy approve path | No | — |
| TC-PD-CT-002 | FR-XI-04 / Processing step 4 | DEFERRED | PERM-MULTI | Reject happy path cần khác user (SoD) | No | — |
| TC-PD-CT-010 | FR-XI-04 / Processing step 5 | DEFERRED | PERM-MULTI | Notif CB NV sau khi PD duyệt cần 2-session | No | — |
| TC-PD-CT-004 | FR-XI-04 / E3 ERR-XI-04-03 + BR-AUTH-05 | DEFERRED | PERM-MULTI | CB PD ĐP duyệt CT BN cần cb_pd_dp_01 | No | — |
| TC-PD-CT-005 | FR-XI-04 / BR-AUTH-05 cross-đơn vị | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-01 cần BA xác nhận rule "cùng cấp" toàn quốc | No | — |
| TC-PD-CT-006 | FR-XI-04 / Permission | DEFERRED | PERM-MULTI | CB NV approve reject cần CB_NV-only user | No | — |
| TC-PD-CT-008 | FR-XI-04 / Concurrency | DEFERRED | PERM-MULTI | 2 CB PD duyệt cùng lúc cần 2 CB_PD user + race condition | No | — |
| TC-PD-CT-009 | FR-XI-04 / SCR-XI-01 row#21 | DEFERRED | ENV-LIMIT | Modal duyệt UI verify cần Phase B re-run with stable session | No | — |
| TC-CB-CT-001 | FR-XI-05 / Công bố step 1-5 | DEFERRED | STATE-SEED | Block bởi SoD trên CT mình tạo + cần Cổng PLQG outbound API mock | Yes | SEED-CTGD1-008 |
| TC-CB-CT-002 | FR-XI-05 / E2 ERR-XI-05-02 | DEFERRED | DATA-GAP | Cần mock outbound API Cổng PLQG trả 5xx để test rollback | Yes | SEED-CTGD1-009 |
| TC-CB-CT-003 | FR-XI-05 / Hủy công bố step 1-3 | DEFERRED | STATE-SEED | Env không có DA_CONG_BO CT để test unpublish | Yes | SEED-CTGD1-003 |
| TC-CB-CT-005 | FR-XI-05 / Permission | DEFERRED | PERM-MULTI | CB PD không publish (chỉ CB_NV), cần CB_PD-only user | No | — |
| TC-CB-CT-006 | FR-XI-05 / BR-AUTH-08 | DEFERRED | PERM-MULTI | CB NV BN không publish CT ĐP cần cb_nv_bn_01 + CT ĐP DA_DUYET | Yes | SEED-CTGD1-008 |
| TC-CB-CT-008 | FR-XI-05 / Concurrency | DEFERRED | DATA-GAP | 2 tab publish concurrent cần race condition + Cổng PLQG mock | Yes | SEED-CTGD1-009 |
| TC-CB-CT-009 | FR-XI-05 / Preconditions | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-04 cần BA xác nhận behavior publish CT quá hạn | No | — |
| TC-DOT-BC-001 | FR-XI-05a / Processing step 1-9 | DEFERRED | ENV-LIMIT | Token revoked sau BUG-CT-W24-001 trước khi run, pending session #2 | No | — |
| TC-DOT-BC-002 | FR-XI-05a / Processing Cập nhật | DEFERRED | CHAIN-DEP | Depend B7-001 (TC-DOT-BC-001) tạo đợt trước | No | — |
| TC-DOT-BC-003 | FR-XI-05a / Processing Xóa step 7 | DEFERRED | CHAIN-DEP | Depend B7-001 (TC-DOT-BC-001) tạo đợt trước | No | — |
| TC-DOT-BC-004 | FR-XI-05a / AC#1 + BR-DATA-07 | DEFERRED | DATA-GAP | Cần ≥25 đợt seeded để verify phân trang 20/page | Yes | SEED-CTGD1-010 |
| TC-DOT-BC-005 | FR-XI-05a / Preconditions + E1 | DEFERRED | STATE-SEED | Test tạo đợt khi CT ≠ DANG_THUC_HIEN/HOAN_THANH, pending | Yes | SEED-CTGD1-011 |
| TC-DOT-BC-006 | FR-XI-05a / E3 ERR-XI-05a-03 | DEFERRED | CHAIN-DEP | Depend B7-001 + cần đợt DANG_LAP_BC để test xóa reject | No | — |
| TC-DOT-BC-007 | FR-XI-05a / E2 ERR-XI-05a-02 | DEFERRED | DATA-GAP | Cần CT có sẵn đợt cùng kỳ + range để test trùng kỳ | Yes | SEED-CTGD1-012 |
| TC-DOT-BC-008 | FR-XI-05a / Inputs#5 deadline TT17 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-02 strict validate deadline TT17 hay chỉ info | No | — |
| TC-DOT-BC-009 | FR-XI-05a / Preconditions | DEFERRED | STATE-SEED | Env không có HOAN_THANH CT để test tạo đợt boundary | Yes | SEED-CTGD1-013 |
| TC-DOT-BC-010 | FR-XI-05a / Inputs#6-7 | DEFERRED | DATA-GAP | tu_ngay > den_ngay validation đợt BC pending session | No | — |
| TC-DOT-BC-011 | FR-XI-05a / Processing step 6 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-CT-06 ERR code riêng cho sửa sai state | No | — |
| TC-DOT-BC-012 | FR-XI-05a / Inputs bắt buộc | DEFERRED | DATA-GAP | Test 6 case thiếu 6 trường bắt buộc đợt BC pending | No | — |
| TC-PERM-CT-001 | BR-AUTH-08 + FR-XI-01 | DEFERRED | PERM-MULTI | CB NV ĐP chỉ thấy CT đơn vị mình cần cb_nv_dp_01 session | No | — |
| TC-PERM-CT-002 | BR-AUTH-05 + FR-XI-04 | DEFERRED | PERM-MULTI | CB PD TW không duyệt CT BN cần cb_pd_tw_02 | No | — |
| TC-PERM-CT-003 | BR-AUTH-08 + FR-XI-05 | DEFERRED | PERM-MULTI | CB NV BN không publish CT ĐP cần cb_nv_bn_01 | No | — |
| TC-PERM-CT-004 | BR-AUTH-01 + Permission | DEFERRED | PERM-MULTI | NHT/TVV/CG/DN không truy cập module cần 4 user role test | No | — |
| TC-PERM-CT-005 | BR-AUTH-01 + Permission | DEFERRED | PERM-MULTI | QTHT chỉ READ cần qtht_01 verify sidebar entry + nút action ẩn | No | — |
| TC-PERM-CT-006 | BR-AUTH-01 / Login | DEFERRED | ENV-LIMIT | Unauthenticated redirect /login cần logout + deep-link test | No | — |
| TC-PERM-CT-007 | BR-AUTH-01 / Matrix §2.3 | DEFERRED | PERM-MULTI | CB_PD positive Read DS CT cần cb_pd_tw_02 single-role | No | — |
| TC-PERM-CT-008 | BR-AUTH-01 / Matrix §2.3 | DEFERRED | PERM-MULTI | CB_PD KHÔNG có quyền Hủy/Rút trình/Công bố cần cb_pd_tw_02 | No | — |
| TC-PERM-CT-009 | BR-AUTH-01 / Matrix §2.3 | DEFERRED | PERM-MULTI | QTHT KHÔNG có lifecycle action cần qtht_01 | No | — |

### 2.6. CT HTPLDN GĐ2 (FR-15 W5.1)

> Source: result-ct-htpldn-gd2-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 73 / 59 / 11 / 10

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-LBC-002 | SM-DOT-BC guard "Đợt đã hoàn chỉnh" | SPEC-CLARIFY | SPEC-PENDING | SRS guard mơ hồ, không định nghĩa fields BẮT BUỘC. SPEC-CLARIFY-CT-GD2-01 chờ BA. | No | — |
| TC-LBC-003 | FR-XI-06 Inputs auto-fill | PARTIAL | ENV-LIMIT | UI tab logout chặn verify form so_lieu/nhan_xet rỗng. API auto-fill đã OK. | No | — |
| TC-LBC-011 | BR-AUTH-08 + BR-AUTH-01 | BLOCKED | PERM-MULTI | Cần login nht_01 verify 403. Session friction token revoke 1-2 phút. | No | — |
| TC-LBC-012 | SM-DOT-BC idempotency double-click | PARTIAL | ENV-LIMIT | Click 2 lần UI chưa verify do tab logout. BE race protection inferred. | No | — |
| TC-LBC-013 | SM-KH-CTHTPL guard CT TAM_DUNG | BLOCKED | DATA-GAP | Env không có CT TAM_DUNG có đợt BC TAO_DOT. SPEC-CLARIFY-CT-GD2-06 open. | Yes | SEED-CTGD2-001 |
| TC-BC-002 | FR-XI-06 biểu mẫu 21b | BLOCKED | DATA-GAP | Env chỉ có MAU_21A. Cần seed đợt BC bieuMauSuDung=MAU_21B. | Yes | SEED-CTGD2-002 |
| TC-BC-003 | FR-XI-06 biểu mẫu CA_HAI | BLOCKED | DATA-GAP | Env không có đợt CA_HAI. Cần seed đợt BC bieuMauSuDung=CA_HAI. | Yes | SEED-CTGD2-003 |
| TC-BC-004 | FR-XI-06 nhan_xet optional | PARTIAL | ENV-LIMIT | Verify đầu session PATCH 200 OK; UI verify đầy đủ không thực hiện được. | No | — |
| TC-BC-005 | FR-XI-06 gợi ý số liệu | BLOCKED | DATA-GAP | Cascade VV HOAN_THANH + chi trả DA_DUYET không có. SPEC-CLARIFY-CT-GD2-03 open. | Yes | SEED-CTGD2-004 |
| TC-BC-010 | FR-XI-06 ERR-XI-06-01 | BLOCKED | STATE-SEED | Cần đợt mới với BC soLieuTongHop=null. DOT-1-2 đã có data. | Yes | SEED-CTGD2-005 |
| TC-BC-011 | SM-BC BC ≠ DU_THAO/TU_CHOI | BLOCKED | STATE-SEED | Cần BC ở CHO_PHE_DUYET test read-only. DOT-1-2 đã transition DA_DUYET_KQ. | Yes | SEED-CTGD2-006 |
| TC-BC-012 | FR-XI-06 nhan_xet >5000 ký tự | BLOCKED | ENV-LIMIT | UI counter chưa verify. Test API direct 5001 ký tự chưa exec. | No | — |
| TC-BC-013 | BR-EC-13 XSS sanitize nhan_xet | DEFERRED | ENV-LIMIT | XSS sanitize cần UI render. Tab UI logout chặn verify. | No | — |
| TC-BC-014 | BR-EC-01 concurrent edit | DEFERRED | ENV-LIMIT | Race condition 2 tab simul + timing — defer. | No | — |
| TC-BC-015 | FR-XI-06 boundary số liệu lớn | BLOCKED | ENV-LIMIT | PATCH large number trong soLieuTongHop chưa exec. | No | — |
| TC-BC-016 | FR-XI-06 auto-save | DEFERRED | SPEC-PENDING | SRS không nói explicit auto-save; UI verify cần tab Đợt báo cáo. | No | — |
| TC-TPD-002 | FR-XI-07 AC#1 read-only | DEFERRED | ENV-LIMIT | UI tab logout chặn verify form read-only sau Trình. | No | — |
| TC-TPD-003 | FR-XI-07 gửi TB CB PD cùng cấp | DEFERRED | ENV-LIMIT | MCP không capture POST /notifications trong session. Async queue. | No | — |
| TC-TPD-010 | FR-XI-07 ERR-XI-07-01 | BLOCKED | STATE-SEED | Cần BC soLieuTongHop=null ở DANG_LAP_BC. Phụ thuộc BUG-CT-GD2-001 fix. | Yes | SEED-CTGD2-005 |
| TC-TPD-012 | BR-AUTH-08 khác đơn vị | BLOCKED | PERM-MULTI | Cần login cb_nv_dp_02 (Sở TP BG) test cross-đơn vị. Session friction. | No | — |
| TC-TPD-013 | FR-XI-07 idempotency 2 lần Trình | PARTIAL | ENV-LIMIT | Verify gián tiếp pattern khác có ERR-VAL-SYS. Không exec direct. | No | — |
| TC-TPD-014 | FR-XI-07 network failure rollback | DEFERRED | ENV-LIMIT | Intercept /submit-bc fail 500 cần Network throttling/MCP override. | No | — |
| TC-PD-BC-003 | SM-DOT-BC từ chối happy path | BLOCKED | STATE-SEED | Cần đợt thứ 2 ở CHO_DUYET_KQ test reject path. DOT-1-2 đã DA_DUYET_KQ. | Yes | SEED-CTGD2-006 |
| TC-PD-BC-004 | FR-XI-07a postcondition sửa + trình lại | BLOCKED | CHAIN-DEP | Cycle Trình → Từ chối → Sửa → Trình lại. Phụ thuộc TC-PD-BC-003 setup. | No | — |
| TC-PD-BC-011 | FR-XI-07a ERR-XI-07a-02 | BLOCKED | STATE-SEED | Cần đợt CHO_DUYET_KQ test reject lyDoTuChoi="". Seed gap. | Yes | SEED-CTGD2-006 |
| TC-PD-BC-012 | FR-XI-07a ERR-XI-07a-03 cấp khác | BLOCKED | STATE-SEED | Cần đợt ĐP CHO_DUYET_KQ. cb_nv_dp_01 phải trình trước. | Yes | SEED-CTGD2-007 |
| TC-PD-BC-013 | BR-AUTH-05 cùng cấp ĐP cross-đơn vị | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-02 cùng cấp "cùng đơn vị" chưa rõ. Pending BA. | Yes | SEED-CTGD2-007 |
| TC-PD-BC-014 | BR-EC-13 XSS ly_do_tu_choi | DEFERRED | ENV-LIMIT | Render escape cần UI banner "Bị từ chối" — tab logout chặn. | No | — |
| TC-PD-BC-015 | FR-XI-07a ly_do >5000 ký tự | BLOCKED | SPEC-PENDING | SRS không explicit max length lyDoTuChoi. SPEC-CLARIFY-CT-GD2-07 open. | No | — |
| TC-PD-BC-016 | FR-XI-07a audit dual entry | DEFERRED | CHAIN-DEP | Audit log table 2 entries verify cần navigate /quan-tri/audit-log + filter. | No | — |
| TC-GTW-001 | SM-DOT-BC DA_DUYET_KQ → DA_GUI_TW | BLOCKED | STATE-SEED | Cần đợt ĐP DA_DUYET_KQ end-to-end. Login cb_nv_dp_01 + cb_pd_dp_01. | Yes | SEED-CTGD2-008 |
| TC-GTW-002 | FR-XI-08 TW thấy BC vừa gửi | BLOCKED | CHAIN-DEP | Phụ thuộc TC-GTW-001. | No | — |
| TC-GTW-003 | FR-XI-08 happy từ BN | BLOCKED | STATE-SEED | Đợt BN DA_DUYET_KQ (cb_nv_bn_01 + cb_pd_bn_01) cần seed. | Yes | SEED-CTGD2-009 |
| TC-GTW-012 | FR-XI-08 idempotency 2 lần Gửi | PARTIAL | STATE-SEED | Inferred state ≠ DA_DUYET_KQ. Cần đợt DA_DUYET_KQ ĐP/BN verify direct. | Yes | SEED-CTGD2-008 |
| TC-GTW-013 | FR-XI-08 network failure | DEFERRED | ENV-LIMIT | Không có evidence intercept POST /gui-tw 500 trong report. | No | — |
| TC-GTW-014 | FR-XI-08 notification scope | BLOCKED | STATE-SEED | Notification scope verify cần BN/ĐP flow + capture. | Yes | SEED-CTGD2-008 |
| TC-TH-001 | SM-DOT-BC DA_GUI_TW → DA_TONG_HOP | BLOCKED | STATE-SEED | Cần ≥2 BC từ BN/ĐP daGuiTw=true cùng kỳ chưa tổng hợp. | Yes | SEED-CTGD2-010 |
| TC-TH-002 | FR-XI-09 DS BC từ BN/ĐP phân trang | PARTIAL | STATE-SEED | Endpoint /tong-hop trả 1 entry; cần ≥25 BC DA_GUI_TW verify phân trang 20/page. | Yes | SEED-CTGD2-010 |
| TC-TH-003 | FR-XI-09 auto-SUM | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-05 formula SUM/max/min/text chưa định nghĩa. Cần ≥2 BC. | Yes | SEED-CTGD2-010 |
| TC-TH-004 | FR-XI-09 CB NV chỉnh sửa SUM | BLOCKED | CHAIN-DEP | Cần sau Tổng hợp lưu rồi CHỈNH SỬA via PATCH /chinh-sua-tong-hop. | No | — |
| TC-TH-005 | FR-XI-09 xuất Excel TT17 | BLOCKED | STATE-SEED | Cần BC tổng hợp đã lưu. Endpoint /export tồn tại. | Yes | SEED-CTGD2-011 |
| TC-TH-006 | FR-XI-09 xuất Word TT17 | BLOCKED | STATE-SEED | Tương tự Excel — cần BC tổng hợp đã lưu. | Yes | SEED-CTGD2-011 |
| TC-TH-010 | FR-XI-09 ERR-XI-09-01 không chọn BC | PARTIAL | ENV-LIMIT | Schema verify chưa exec POST /tong-hop baoCaoIds:[]. | No | — |
| TC-TH-012 | FR-XI-09 WRN-XI-09-01 schema khác version | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-04 cơ chế nhận diện "mẫu cũ" chưa rõ. | No | — |
| TC-TH-013 | BR-EC-19 batch >100 BC | BLOCKED | DATA-GAP | Cần seed >100 BC DA_GUI_TW — không feasible. | No | — |
| TC-TH-014 | BR-DATA-06 1 BC boundary min | BLOCKED | STATE-SEED | Cần BC từ BN/ĐP DA_GUI_TW. | Yes | SEED-CTGD2-010 |
| TC-TH-015 | FR-XI-09 cross-kỳ | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-08 tổng hợp cross-kỳ block hay cho phép — pending BA. | No | — |
| TC-TH-016 | FR-XI-09 đợt DA_TONG_HOP idempotency | PARTIAL | STATE-SEED | Verify gián tiếp; cần đợt DA_TONG_HOP + đợt DA_GUI_TW mới đồng thời. | Yes | SEED-CTGD2-010 |
| TC-TH-017 | FR-XI-09 xuất file DRY-RUN | DEFERRED | SPEC-PENDING | Behavior unclear preview pre-Lưu. UI verify cần form. | No | — |
| TC-TH-018 | BR-EC-12 pagination guard | DEFERRED | ENV-LIMIT | Pagination guard [1,100] UI verify chưa thực hiện. | No | — |
| TC-TH-019 | FR-XI-09 loai=TONG_HOP_TW field gap | BLOCKED | SPEC-PENDING | SPEC-CLARIFY-CT-GD2-09 entity BAO_CAO_CT_HTPL không có column loai. Pending BA. | No | — |
| TC-PERM-001 | Matrix CB_NV scope đơn vị | OBS | PERM-MULTI | Không verify được CB NV ĐP scope; chỉ test được TW oversight all. | No | — |
| TC-PERM-003 | Matrix QTHT read-only | DEFERRED | PERM-MULTI | Chưa login qtht_01 verify read-only mọi state. | No | — |
| TC-PERM-010 | Matrix NHT/TVV/CG/DN/GV block | BLOCKED | PERM-MULTI | Chưa login đủ 5 role test 403 module. | No | — |
| TC-PERM-012 | Matrix BN/ĐP không Tổng hợp | BLOCKED | PERM-MULTI | Chưa login DP/BN test 403 /tong-hop-tw. | No | — |
| TC-PERM-013 | Matrix DN/GV không thấy module | BLOCKED | PERM-MULTI | Chưa login dn_03 + gv_03 test 403 + sidebar. | No | — |
| TC-PERM-014 | Matrix session expired | DEFERRED | ENV-LIMIT | Session timeout 1-2 phút verify implicit; mid-action simulate khó cleanly. | No | — |
| TC-PERM-015 | Matrix TK TAM_KHOA active session | BLOCKED | DATA-GAP | Cần admin lock TK cb_nv_dp_03.trang_thai=TAM_KHOA qua DB seed. | No | — |
| TC-PERM-016 | Matrix CB_PD_BN positive | BLOCKED | STATE-SEED | cb_pd_bn_03 approve BC BN cùng đơn vị. Cần seed BN CHO_DUYET_KQ. | Yes | SEED-CTGD2-009 |

### 2.7. Đánh giá HQ (FR-08)

> Source: result-danh-gia-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 169 / 161 / 6 / 6

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-DG-KH-002 | SCR row #6 | BLOCKED | DEV-MISSING | UI dùng 11 tabs thay dropdown filter trạng thái (OBS-04), per memory không log bug | No |  |
| TC-DG-KH-003 | SCR row #4-5 | DEFERRED | ENV-LIMIT | Time crunch — chưa run test 2 filter đồng thời | No |  |
| TC-DG-KH-004 | SCR row #7 | DEFERRED | ENV-LIMIT | Time crunch — chưa test date range filter | No |  |
| TC-DG-KH-005 | SCR row #3 | DEFERRED | ENV-LIMIT | Time crunch — chưa test search keyword tên đợt | No |  |
| TC-DG-KH-006 | UC83 happy | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field co_quan_duoc_danh_gia_id MISSING form v3.5 CR-10 | No |  |
| TC-DG-KH-008 | ERR-DG-KH-02 | DEFERRED | ENV-LIMIT | Time crunch — chưa test tu_ngay>=den_ngay | No |  |
| TC-DG-KH-010 | SCR row #23 | DEFERRED | ENV-LIMIT | Time crunch — chưa test default tần suất theo tháng | No |  |
| TC-DG-KH-011 | AC-3 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 cột Hành động icon MISSING bảng danh sách | No |  |
| TC-DG-KH-012 | SCR row #18 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 icon column missing — không click Sửa được | No |  |
| TC-DG-KH-013 | AC-4 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 icon Xóa column missing | No |  |
| TC-DG-KH-014 | SCR row #18 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 icon column missing guard xóa | No |  |
| TC-DG-KH-015 | SM-DANHGIA #10 | DEFERRED | ENV-LIMIT | Cần test trên detail page — chưa thực hiện | No |  |
| TC-DG-KH-017 | SCR row #2 | DEFERRED | ENV-LIMIT | Cần test click button + verify XLSX export | No |  |
| TC-DG-KH-018 | SCR row #20 | BLOCKED | DATA-GAP | Env chỉ 3 đợt — không seed được 25 nhanh để verify pagination | Yes | SEED-DG-001 |
| TC-DG-KH-019 | UC83 input #1 max 500 | DEFERRED | ENV-LIMIT | Time crunch — chưa test boundary 500 chars | No |  |
| TC-DG-KH-020 | UC83 input #1 | DEFERRED | ENV-LIMIT | Time crunch — chưa test 501 chars block | No |  |
| TC-DG-KH-021 | UC83 input #7 max 2000 | DEFERRED | ENV-LIMIT | Time crunch — chưa test ghi_chu 2000 chars | No |  |
| TC-DG-KH-022 | ERR-DG-KH-02 | DEFERRED | ENV-LIMIT | Time crunch — chưa test tu_ngay=den_ngay boundary | No |  |
| TC-DG-KH-023 | BR-DATA-04 SEQ | BLOCKED | ENV-LIMIT | MCP single context không support parallel session 2 tab cùng user | No |  |
| TC-DG-KH-024 | BR-DATA-01 | DEFERRED | ENV-LIMIT | Time crunch — chưa test soft-delete cycle ma_dot reuse | No |  |
| TC-DG-KH-025 | SM-DANHGIA guard | BLOCKED | STATE-SEED | Env không có đợt state HOAN_THANH | Yes | SEED-DG-002 |
| TC-DG-KH-026 | Security baseline | DEFERRED | ENV-LIMIT | Time crunch — chưa test XSS payload ten_dot | No |  |
| TC-DG-KH-027 | KE_HOACH col #15 | BLOCKED | DEV-MISSING | BUG-DG-KH-002 field file_dinh_kem MISSING v3.5 CR-07 | No |  |
| TC-DG-KH-028 | Col #15 ràng buộc | BLOCKED | DEV-MISSING | BUG-DG-KH-002 field upload không tồn tại | No |  |
| TC-DG-KH-029 | Col #16 bắt buộc | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field co_quan_duoc_danh_gia_id MISSING trên form | No |  |
| TC-DG-KH-030 | Col #16 ràng buộc | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field MISSING — không test được loại trừ don_vi_id | No |  |
| TC-DG-KH-031 | ERR-DG-KH-01 | DEFERRED | ENV-LIMIT | Time crunch — single-field PASS-DEVIATE giống TC-007 | No |  |
| TC-DG-KH-032 | ERR-DG-KH-01 | DEFERRED | ENV-LIMIT | Time crunch — single-field ten_dot | No |  |
| TC-DG-KH-033 | UC83 input #6 enum | DEFERRED | ENV-LIMIT | Cần forced submit API doi_tuong enum invalid | No |  |
| TC-DG-KH-034 | KE_HOACH col #15 | BLOCKED | DEV-MISSING | BUG-DG-KH-002 file upload field MISSING | No |  |
| TC-DG-KH-035 | KE_HOACH col #16 | BLOCKED | DEV-MISSING | BUG-DG-KH-001 field MISSING UI/API | No |  |
| TC-DG-KH-036 | SCR §3.7 | DEFERRED | ENV-LIMIT | Time crunch — env 3 đợt observable nhưng chưa verify sort | No |  |
| TC-DG-KH-037 | SCR row #19 | BLOCKED | DEV-MISSING | BUG-DG-KH-003 Checkbox column MISSING batch delete | No |  |
| TC-DG-TC-002 | UC84 happy | DEFERRED | DATA-GAP | Cần seed thêm tiêu chí — time crunch | Yes | SEED-DG-003 |
| TC-DG-TC-003 | BR-CALC-04 | DEFERRED | DATA-GAP | Cần seed 4 tiêu chí tổng 100% | Yes | SEED-DG-003 |
| TC-DG-TC-005 | AC §3.7 | DEFERRED | CHAIN-DEP | Cần chain Tab Phân công + Trình duyệt PC | No |  |
| TC-DG-TC-006 | SCR row #29 | DEFERRED | ENV-LIMIT | Time crunch — chưa test inline edit tên tiêu chí | No |  |
| TC-DG-TC-007 | UC84 | DEFERRED | ENV-LIMIT | Time crunch — chưa test xóa tiêu chí | No |  |
| TC-DG-TC-008 | SCR row #29 drag-drop | BLOCKED | DEV-MISSING | UI thiếu cột "Thứ tự" + drag handle (OBS-002) | No |  |
| TC-DG-TC-009 | ERR-DG-TC-03 | DEFERRED | ENV-LIMIT | Time crunch — chưa validate diem_toi_da=0 | No |  |
| TC-DG-TC-010 | SCR row #32-33 | DEFERRED | ENV-LIMIT | Chưa verify popup DM UC109 "Nhập từ danh mục" | No |  |
| TC-DG-TC-011 | BR-CALC-04 boundary | DEFERRED | ENV-LIMIT | Time crunch — boundary trong_so=100 1 tiêu chí | No |  |
| TC-DG-TC-012 | UC84 input #4 1-100 | DEFERRED | ENV-LIMIT | Time crunch — chưa test trong_so=101 block | No |  |
| TC-DG-TC-013 | ERR-DG-TC-01 tolerance | DEFERRED | ENV-LIMIT | Time crunch — tolerance ±0.01% | No |  |
| TC-DG-TC-014 | UC84 input #2 max 500 | DEFERRED | ENV-LIMIT | Time crunch — boundary ten_tieu_chi 500 chars | No |  |
| TC-DG-TC-015 | Security baseline | DEFERRED | ENV-LIMIT | Time crunch — XSS payload mo_ta | No |  |
| TC-DG-TC-016 | BR-CALC-04 floating | DEFERRED | ENV-LIMIT | Time crunch — decimal 33.33×3 = 100 | No |  |
| TC-DG-TC-018 | UC84 input #5 | DEFERRED | ENV-LIMIT | Time crunch — diem_toi_da decimal/negative | No |  |
| TC-DG-TC-019 | UC84 input #6 | DEFERRED | ENV-LIMIT | Time crunch — thu_tu duplicate/empty | No |  |
| TC-DG-PC-002 | UC85 happy | DEFERRED | ENV-LIMIT | Session constraint: env auto-logout + rate limit + token budget exhausted | No |  |
| TC-DG-PC-003 | ERR-DG-PC-02 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-004 | ERR-DG-PC-01 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-005 | ERR-DG-PC-03 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-006 | BR-AUTH-08 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-007 | SM-DANHGIA #3 | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-008 | UC86 happy | DEFERRED | PERM-MULTI | Multi-role test (cb_pd_tw_01) chưa thực hiện | No |  |
| TC-DG-PC-009 | ERR-DG-PD-02 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-010 | UC86 reject | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-011 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 cb_pd_bn_01 | No |  |
| TC-DG-PC-012 | ERR-DG-PD-01 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-013 | SM-DANHGIA flow | DEFERRED | ENV-LIMIT | Session constraint: token budget exhausted | No |  |
| TC-DG-PC-014 | Cycle BR-AUTH-05 | DEFERRED | PERM-MULTI | Cycle 4 state transitions, multi-role chưa thực hiện | No |  |
| TC-DG-PC-015 | BR-FLOW-04 boundary | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-016 | BR-FLOW-04 boundary | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-017 | BR-FLOW-04 | DEFERRED | PERM-MULTI | Multi-role test pending Round 2 | No |  |
| TC-DG-PC-018 | ERR-DG-TC-01 cross-tab | DEFERRED | CHAIN-DEP | Cross-tab guard pending Round 2 | No |  |
| TC-DG-PC-019 | UC85 | DEFERRED | ENV-LIMIT | Session constraint pending Round 2 | No |  |
| TC-DG-PC-020 | SPEC-CLARIFY-DG-02 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-02 pending BA self-assign | No |  |
| TC-DG-PC-021 | SM-DANHGIA #11 | DEFERRED | ENV-LIMIT | Cancel test pending Round 2 | No |  |
| TC-DG-PC-022 | ERR-DG-PC-04 | DEFERRED | ENV-LIMIT | Guard pending Round 2 | No |  |
| TC-DG-PC-023 | UC85 CRUD | DEFERRED | ENV-LIMIT | Session constraint pending Round 2 DELETE row PC | No |  |
| TC-DG-PC-024 | FR-VI-03 step 6 | DEFERRED | PERM-MULTI | Notification test multi-role pending Round 2 | No |  |
| TC-DG-PC-025 | FR-VI-03 input #5 | DEFERRED | ENV-LIMIT | Boundary test ghi_chu 500 chars pending | No |  |
| TC-DG-PC-026 | FR-VI-03 input #5 | DEFERRED | ENV-LIMIT | Boundary test 501 chars pending | No |  |
| TC-DG-PC-027 | FR-VI-04 input #2 enum | DEFERRED | PERM-MULTI | Multi-role + force API pending Round 2 | No |  |
| TC-DG-PC-028 | FR-VI-03 input #4 | DEFERRED | ENV-LIMIT | Force API array FK pending Round 2 | No |  |
| TC-DG-DG-001 | SCR row #41-43 | DEFERRED | CHAIN-DEP | Chain dependency: cần đợt state THUC_HIEN sau duyệt PC | Yes | SEED-DG-004 |
| TC-DG-DG-002 | UC87 process step 2 | DEFERRED | CHAIN-DEP | Chain dependency: cần state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-003 | UC87 step 5 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN + VV-001 thuộc đợt khác | Yes | SEED-DG-004 |
| TC-DG-DG-004 | SCR row #42 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-005 | UC88 happy | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN + 4 tiêu chí 100% | Yes | SEED-DG-004 |
| TC-DG-DG-006 | ERR-DG-DG-01 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-007 | ERR-DG-DG-01 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-008 | UC88 step 7 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-009 | SCR row #45 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-010 | SM-DANHGIA #6 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-011 | SCR row #43 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-012 | ERR-DG-TC-02 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-013 | UC88 step 2 | DEFERRED | PERM-MULTI | Multi-role cg_05 outside PC + chain dep | Yes | SEED-DG-004 |
| TC-DG-DG-014 | WRN-DG-VV-01 | DEFERRED | CHAIN-DEP | Chain dependency + kỳ 2027 chưa có VV | Yes | SEED-DG-004 |
| TC-DG-DG-015 | UC88 input #3 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-016 | UC88 input #3 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-017 | UC88 input #4 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-018 | UC88 input #4 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-019 | UC88 input #5 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-020 | SCR row #43 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-021 | SCR row #43 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-022 | SPEC-CLARIFY-DG-03 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-03 pending BA + multi-session | No |  |
| TC-DG-DG-023 | UC87 step 4 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-DG-024 | SPEC-CLARIFY-DG-08 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-08 pending BA bỏ chọn VV đã chấm | No |  |
| TC-DG-DG-025 | SM-DANHGIA #12 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN + 5 VV + 2 chấm | Yes | SEED-DG-004 |
| TC-DG-DG-026 | ERR-DG-VV-01 | DEFERRED | ENV-LIMIT | Guard test pending Round 2 | No |  |
| TC-DG-DG-027 | WRN-DG-VV-02 | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN 0 VV | Yes | SEED-DG-004 |
| TC-DG-DG-028 | FR-VI-06 E2 | DEFERRED | CHAIN-DEP | Cross-tab guard pending | No |  |
| TC-DG-DG-029 | FR-VI-05 Outputs | DEFERRED | CHAIN-DEP | Chain dependency state THUC_HIEN | Yes | SEED-DG-004 |
| TC-DG-BC-001 | UC89 process step 4 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO sau chấm điểm xong (B4 block) | Yes | SEED-DG-005 |
| TC-DG-BC-002 | UC89 13 cột | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO + scope TW | Yes | SEED-DG-005 |
| TC-DG-BC-003 | UC89 input #2 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-004 | UC89 input #3 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-005 | UC89 input #4-5 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-006 | UC90 happy | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO + BC đầy đủ | Yes | SEED-DG-005 |
| TC-DG-BC-007 | WRN-DG-TR-01 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-008 | UC91 happy | DEFERRED | PERM-MULTI | Multi-role cb_pd_tw_01 + chain dep CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-BC-009 | ERR-DG-PD-04 | DEFERRED | PERM-MULTI | Multi-role + chain dep CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-BC-010 | UC91 reject | DEFERRED | PERM-MULTI | Multi-role + chain dep CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-BC-011 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Multi-role cross-cấp cb_pd_bn_01 | Yes | SEED-DG-005 |
| TC-DG-BC-012 | SCR row #53 | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH XLSX export | Yes | SEED-DG-006 |
| TC-DG-BC-013 | SCR row #53 | DEFERRED | CHAIN-DEP | Chain dep DOCX export | Yes | SEED-DG-006 |
| TC-DG-BC-014 | Cycle BR-AUTH-05 | DEFERRED | PERM-MULTI | Multi-role + chain dep cycle 4 transitions | Yes | SEED-DG-005 |
| TC-DG-BC-015 | BR-FLOW-04 boundary | DEFERRED | PERM-MULTI | Multi-role pending boundary 10 chars | No |  |
| TC-DG-BC-016 | BR-FLOW-04 | DEFERRED | PERM-MULTI | Multi-role pending boundary 9 chars | No |  |
| TC-DG-BC-017 | UC89 input #2 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-018 | UC89 input #3 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-019 | BAO_CAO_DG col #8 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO | Yes | SEED-DG-005 |
| TC-DG-BC-020 | SPEC-CLARIFY-DG-04 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-04 pending BA | No |  |
| TC-DG-BC-021 | SPEC-CLARIFY-DG-05 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-05 pending BA | No |  |
| TC-DG-BC-022 | WRN-DG-TR-01 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO BC trống | Yes | SEED-DG-005 |
| TC-DG-BC-023 | FR-VI-09 Outputs #3 | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH | Yes | SEED-DG-006 |
| TC-DG-BC-024 | SM-DANHGIA | DEFERRED | PERM-MULTI | Multi-role + chain dep cycle reject | No |  |
| TC-DG-BC-025 | SM-DANHGIA #13 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO hủy | Yes | SEED-DG-005 |
| TC-DG-BC-026 | ERR-DG-BC-01 | DEFERRED | CHAIN-DEP | Chain dep state THUC_HIEN guard mở Tab BC | Yes | SEED-DG-004 |
| TC-DG-BC-027 | ERR-DG-TR-01 | DEFERRED | ENV-LIMIT | Force API pending trình BC | No |  |
| TC-DG-BC-028 | ERR-DG-PD-03 | DEFERRED | PERM-MULTI | Multi-role + force API state BAO_CAO chưa trình | Yes | SEED-DG-005 |
| TC-DG-BC-029 | SPEC-CLARIFY-DG-07 | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DG-07 pending BA DELETE BC | No |  |
| TC-DG-BC-030 | FR-VI-07 Bảng | DEFERRED | DATA-GAP | Chain dep + seed phức hợp (2 KH + 1 hội nghị + 3 VV + 2 TV + 5 HSCT) | Yes | SEED-DG-007 |
| TC-DG-BC-031 | FR-VI-09 input #2 enum | DEFERRED | PERM-MULTI | Multi-role + force API enum invalid duyệt BC | No |  |
| TC-DG-BC-032 | FR-VI-07 input #4-5 | DEFERRED | CHAIN-DEP | Chain dep state BAO_CAO + boundary 100KB + XSS | Yes | SEED-DG-005 |
| TC-DG-NK-001 | UC FR-VI-10 happy | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH (sau B5 phê duyệt BC) | Yes | SEED-DG-006 |
| TC-DG-NK-002 | UC FR-VI-10 read-only | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH | Yes | SEED-DG-006 |
| TC-DG-NK-003 | ERR-DG-10 | DEFERRED | PERM-MULTI | Multi-role cross-tenant + chain dep | Yes | SEED-DG-006 |
| TC-DG-NK-004 | ERR-DG-11 | DEFERRED | PERM-MULTI | Multi-role + chain dep state CHO_PHE_DUYET | Yes | SEED-DG-005 |
| TC-DG-NK-005 | FR-VI-10 Outputs | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH XLSX export | Yes | SEED-DG-006 |
| TC-DG-NK-006 | FR-VI-10 Outputs | DEFERRED | CHAIN-DEP | Chain dep state HOAN_THANH read-only | Yes | SEED-DG-006 |
| TC-DG-NK-007 | ERR-DG-11 HUY | DEFERRED | PERM-MULTI | Multi-role + chain dep state HUY | Yes | SEED-DG-006 |
| TC-DG-NK-008 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Multi-role + chain dep đợt A read + B lập | Yes | SEED-DG-006 |
| TC-DG-PERM-001 | BR-AUTH-01 | DEFERRED | PERM-MULTI | Multi-role chain rate limit 429 + auto-logout chặn re-login | No |  |
| TC-DG-PERM-002 | BR-AUTH-01 | DEFERRED | PERM-MULTI | Multi-role chain dn_01 pending Round 2 | No |  |
| TC-DG-PERM-003 | qtht=R | DEFERRED | PERM-MULTI | Multi-role chain qtht_01 read-only pending Round 2 | No |  |
| TC-DG-PERM-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Multi-role chain cb_nv_dp_01 scope BKH pending Round 2 | No |  |
| TC-DG-PERM-005 | BR-AUTH-05 cross-cấp | DEFERRED | PERM-MULTI | Multi-role chain cb_pd_dp_01 pending Round 2 | No |  |
| TC-DG-PERM-006 | BR-AUTH-05+08 | DEFERRED | PERM-MULTI | Multi-role chain cb_pd_bn_01 BKH BTC pending Round 2 | No |  |
| TC-DG-PERM-007 | BR-NOTIF-01 | DEFERRED | PERM-MULTI | Multi-role + notification chain pending Round 2 | No |  |
| TC-DG-PERM-008 | BR-NOTIF-01 | DEFERRED | PERM-MULTI | Multi-role + notification chain pending Round 2 | No |  |
| TC-DG-PERM-009 | BR-AUTH-01 session | DEFERRED | CHAIN-DEP | Chain dep + session manipulation expire token | No |  |
| TC-DG-PERM-010 | Security CSRF | DEFERRED | PERM-MULTI | Multi-role + force API CSRF pending | No |  |
| TC-DG-PERM-011 | BR-AUTH-08 IDOR | DEFERRED | PERM-MULTI | Multi-role chain cb_nv_dp_01 IDOR pending | No |  |
| TC-DG-PERM-012 | qtht=R deny cell | DEFERRED | PERM-MULTI | Multi-role chain cb_pd_tw_01 deny tạo đợt pending | No |  |
| TC-DG-PERM-013 | qtht=R | DEFERRED | PERM-MULTI | Multi-role chain qtht_01 deny sửa tiêu chí pending | No |  |
| TC-DG-PERM-014 | BR-AUTH-01 IDOR | DEFERRED | PERM-MULTI | Multi-role chain tvv_01 force POST duyệt PC pending | No |  |
| TC-DG-PERM-015 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Multi-role chain cg_05 outside PC pending | Yes | SEED-DG-004 |
| TC-DG-PERM-016 | BR-DATA-05 | DEFERRED | PERM-MULTI | Multi-role + full chain + audit-log qtht_01 pending | Yes | SEED-DG-006 |

### 2.8. Đào tạo (FR-03)

> Source: result-dao-tao-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 359 / 261 / 14 / 10

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-KH-NAM-H-004 | FR-III-14 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần switch user cb_nv_bn_01 để verify scope BN | No | — |
| TC-KH-NAM-N-009 | FR-III-14 Inputs r2 | N/A | OUT-OF-SCOPE | Mô hình A v3.5 đảo chiều, KH năm bỏ FK ctdt_id | No | — |
| TC-KH-NAM-N-014 | FR-III-14 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần switch user CB_NV_BN cross-cấp | No | — |
| TC-KH-NAM-S-019 | FR-III-15 AC2 | DEFERRED | STATE-SEED | KH-001 đã advance DA_DUYET, cần seed CHO_DUYET mới | Yes | SEED-DT-001 |
| TC-KH-NAM-S-025 | FR-III-16 BR-FLOW-05 | DEFERRED | ENV-LIMIT | Cần mock outbound Cổng PLQG trả 503 | No | — |
| TC-KH-NAM-P-026 | Permission DN | DEFERRED | PERM-MULTI | Switch role DN | No | — |
| TC-KH-NAM-E-028 | FR-III-16 idempotency | DEFERRED | ENV-LIMIT | UI race condition double-click | No | — |
| TC-KH-NAM-E-029 | BR-EC-01 | DEFERRED | PERM-MULTI | Concurrent multi-session 2 CB_PD_TW | No | — |
| TC-CTDT-H-001 | FR-III-01 UI | DEFERRED | ENV-LIMIT | UI inspect chưa load, execution dùng API mode | No | — |
| TC-CTDT-H-002 | FR-III-01 Form | DEFERRED | ENV-LIMIT | UI inspect form chưa thực hiện | No | — |
| TC-CTDT-H-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-CTDT-H-005 | Expandable | DEFERRED | ENV-LIMIT | UI test endpoint khoa-hocs filter ctdtId | No | — |
| TC-CTDT-X-012 | Cross FR-10 DM | DEFERRED | ENV-LIMIT | UI dropdown verify chưa thực hiện | No | — |
| TC-CTDT-X-013 | DM Hình thức | N/A | OUT-OF-SCOPE | Field Hình thức ở KH level, không CTĐT | No | — |
| TC-CTDT-N-017 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_BN | No | — |
| TC-CTDT-X-020 | Soft-delete cascade | DEFERRED | STATE-SEED | Cần orchestration KH soft delete first | Yes | SEED-DT-002 |
| TC-CTDT-N-026 | ERR-EXP-01 10k row | DEFERRED | DATA-GAP | Cần seed >10000 CTĐT record | Yes | SEED-DT-003 |
| TC-CTDT-P-027 | Public DN/NHT | DEFERRED | PERM-MULTI | Switch role DN + endpoint public chuyên trang | No | — |
| TC-CTDT-E-030 | Concurrent | DEFERRED | PERM-MULTI | Multi-session concurrent 2 CB_NV_TW | No | — |
| TC-CTDT-X-031 | Cross-module DM cascade | DEFERRED | CHAIN-DEP | Cần FR-10 DM soft-delete orchestration | No | — |
| TC-DEXUAT-H-001 | UI Tab Đề xuất | DEFERRED | ENV-LIMIT | UI Tab verify, execution dùng API mode | No | — |
| TC-DEXUAT-H-002 | Cổng PLQG DN | DEFERRED | ENV-LIMIT | External Cổng PLQG không test được env | No | — |
| TC-DEXUAT-H-003 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_TW chính thức | No | — |
| TC-DEXUAT-H-004 | Filter trạng thái | BLOCKED | DATA-GAP | Còn 1 record DA_TIEP_NHAN residue + 0 MOI | Yes | SEED-DT-004 |
| TC-DEXUAT-H-005 | Output truncate | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-DEXUAT-H-007 | NHT source | DEFERRED | ENV-LIMIT | External Cổng PLQG | No | — |
| TC-DEXUAT-N-011 | ERR-DX-02 | DEFERRED | PERM-MULTI | External DN role | No | — |
| TC-DEXUAT-H-013 | SM transition | DEFERRED | STATE-SEED | Cần seed đề xuất DA_TIEP_NHAN + KH năm | Yes | SEED-DT-005 |
| TC-DEXUAT-P-014 | Cross-cấp | DEFERRED | PERM-MULTI | Switch role CB_NV_BN | No | — |
| TC-DEXUAT-E-015 | Idempotency | DEFERRED | ENV-LIMIT | External DN flow Cổng | No | — |
| TC-DEXUAT-E-016 | Concurrency receive | DEFERRED | STATE-SEED | Cần seed MOI + multi-session | Yes | SEED-DT-004 |
| TC-DEXUAT-E-017 | Boundary nội dung | DEFERRED | ENV-LIMIT | External DN flow Cổng | No | — |
| TC-LICH-H-001 | UI Tab Lịch học | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-LICH-H-002 | Edit-rule readonly | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-LICH-H-004 | Tỷ lệ chuyên cần | DEFERRED | STATE-SEED | Cần seed HV + điểm danh đầy đủ | Yes | SEED-DT-006 |
| TC-LICH-H-005 | Empty state | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA 0 buổi | Yes | SEED-DT-007 |
| TC-LICH-H-008 | Edit-rule violation | DEFERRED | STATE-SEED | Cần seed KH state DA_CONG_KHAI | Yes | SEED-DT-008 |
| TC-LICH-H-009 | Sửa buổi học | DEFERRED | STATE-SEED | Cần seed buổi học cụ thể | Yes | SEED-DT-009 |
| TC-LICH-H-010 | Edit-rule DA_KET_THUC | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC + buổi học | Yes | SEED-DT-010 |
| TC-LICH-H-012 | Xóa buổi có điểm danh | DEFERRED | STATE-SEED | Cần seed buổi học + điểm danh | Yes | SEED-DT-009 |
| TC-LICH-S-013 | Auto-transition cron | DEFERRED | ENV-LIMIT | Cron job test không chạy được env | No | — |
| TC-LICH-S-014 | Auto-transition cron | DEFERRED | ENV-LIMIT | Cron job test không chạy được env | No | — |
| TC-LICH-S-015 | AT idempotency | DEFERRED | ENV-LIMIT | Cron job test không chạy được env | No | — |
| TC-LICH-N-019 | Boundary overlap | DEFERRED | STATE-SEED | Cần multi lich-hoc seed cùng GV | Yes | SEED-DT-009 |
| TC-KH-H-001 | Tab Thông tin UI | DEFERRED | ENV-LIMIT | UI inspect chưa load | No | — |
| TC-KH-H-003 | Expandable | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-KH-H-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-KH-H-007 | Dropdown CTĐT | DEFERRED | ENV-LIMIT | UI dropdown verify | No | — |
| TC-KH-H-008 | Cross FR-04 GV | DEFERRED | ENV-LIMIT | UI dropdown verify TVV | No | — |
| TC-KH-N-016 | SM guard HV | DEFERRED | DATA-GAP | Chưa test guard COUNT HV vì cần seed 5 HV | Yes | SEED-DT-011 |
| TC-KH-S-018 | T2 approve | BLOCKED | PERM-MULTI | Self-approve blocked SoD, cần user cb_pd_tw_02 | No | — |
| TC-KH-S-021 | T5 start | DEFERRED | STATE-SEED | /start không test risk corruption seed | Yes | SEED-DT-008 |
| TC-KH-S-022 | T6 finish | DEFERRED | STATE-SEED | /finish không test risk corruption | Yes | SEED-DT-010 |
| TC-KH-S-023 | T7 submit-result | DEFERRED | STATE-SEED | /submit-result chưa test, cần seed đủ điểm | Yes | SEED-DT-006 |
| TC-KH-S-024 | T8 approve-result | DEFERRED | STATE-SEED | /approve-result chưa test | Yes | SEED-DT-012 |
| TC-KH-S-025 | T9 reject-result | DEFERRED | STATE-SEED | /reject-result chưa test | Yes | SEED-DT-012 |
| TC-KH-N-030 | SM invalid | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-N-031 | ERR-PD-01 cấp | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-N-032 | ERR-PD-02 lý do | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-N-033 | SM guard cancel | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-P-036 | Public DN/NHT | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-P-037 | Cross-cấp | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-038 | Optimistic lock | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-039 | Edge công khai | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-040 | Edge guard HV | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-041 | SEQ auto-gen | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-042 | Audit lifecycle | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-X-043 | Cross FR-04 cascade | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-E-044 | Token demote | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-KH-S-045 | Race AT submit | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-DK-UI-01 | Tab Học viên UI | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-DK-UI-02 | Cổng PLQG form | DEFERRED | ENV-LIMIT | External Cổng PLQG | No | — |
| TC-DK-002 | Filter trạng thái | DEFERRED | DATA-GAP | Cần seed DK đa trạng thái | Yes | SEED-DT-013 |
| TC-DK-003 | DN view list | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-H-001 | DN cử HV | DEFERRED | ENV-LIMIT | External Cổng PLQG | No | — |
| TC-DK-H-002 | NHT đăng ký | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-H-003 | TVV đăng ký | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-H-004 | Thêm thủ công | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA | Yes | SEED-DT-006 |
| TC-DK-H-005 | Import Excel | DEFERRED | DATA-GAP | Cần file Excel mẫu + 10 HV seed | Yes | SEED-DT-014 |
| TC-DK-H-006 | Duyệt ĐK | DEFERRED | STATE-SEED | Cần seed DK CHO_DUYET | Yes | SEED-DT-013 |
| TC-DK-H-007 | Từ chối ĐK | DEFERRED | STATE-SEED | Cần seed DK CHO_DUYET | Yes | SEED-DT-013 |
| TC-DK-N-001 | ERR-DK-DT-03 slot full | DEFERRED | DATA-GAP | Cần seed slot full 20 DK + Cổng | Yes | SEED-DT-015 |
| TC-DK-N-002 | ERR-DK-DT-02 trùng | DEFERRED | STATE-SEED | Cần seed DK trước + Cổng | Yes | SEED-DT-013 |
| TC-DK-N-003 | ERR-DK-DT-01 chưa công khai | DEFERRED | STATE-SEED | Cần seed KH DA_DUYET không công khai | Yes | SEED-DT-016 |
| TC-DK-N-004 | BR-FLOW-04 reject empty | DEFERRED | STATE-SEED | Cần seed DK CHO_DUYET | Yes | SEED-DT-013 |
| TC-DK-N-005 | Email format | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-P-001 | BR-AUTH-08 cross-cấp | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-DK-P-002 | CB_PD không duyệt | DEFERRED | PERM-MULTI | Switch role CB_PD_TW | No | — |
| TC-DK-E-001 | Concurrency slot cuối | DEFERRED | ENV-LIMIT | External Cổng + multi-session | No | — |
| TC-DK-E-002 | Hủy KH notify | DEFERRED | STATE-SEED | Cần seed KH có 5 DK DA_DUYET | Yes | SEED-DT-011 |
| TC-DK-E-003 | Boundary thời gian | DEFERRED | ENV-LIMIT | External Cổng + cron test | No | — |
| TC-DK-E-004 | Hủy self-service | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-E-005 | Idempotency double-click | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-DK-E-006 | Concurrency approve | DEFERRED | PERM-MULTI | Multi-session 2 CB_NV_TW | No | — |
| TC-DK-N-006 | Special character XSS | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-KQ-UI-01 | UI Tab Lịch học | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-KQ-UI-02 | UI Tab KQ KT | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-KQ-002 | Filter họ tên DAT | DEFERRED | STATE-SEED | Cần seed KH HOAN_THANH 10 HV | Yes | SEED-DT-017 |
| TC-KQ-003 | Pagination | DEFERRED | DATA-GAP | Cần seed ≥25 KQ | Yes | SEED-DT-017 |
| TC-KQ-H-001 | Điểm danh cell | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA + HV | Yes | SEED-DT-006 |
| TC-KQ-H-002 | Bulk attendance | DEFERRED | STATE-SEED | Cần seed KH + HV bulk | Yes | SEED-DT-006 |
| TC-KQ-H-003 | Import Excel KQ | DEFERRED | DATA-GAP | Cần file Excel mẫu | Yes | SEED-DT-014 |
| TC-KQ-H-004 | Nhập điểm 8.5 KHA | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC HV | Yes | SEED-DT-010 |
| TC-KQ-H-005 | Điểm 9.5 GIOI | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-H-006 | Điểm 4.5 KHONG_DAT | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-H-007 | Điểm 5.0 boundary | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-KQ-03 boundary 5.0 DAT/TB | Yes | SEED-DT-010 |
| TC-KQ-S-001 | Trình KQ happy | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC đủ điểm | Yes | SEED-DT-010 |
| TC-KQ-S-002 | Guard điểm danh thiếu | DEFERRED | STATE-SEED | Cần seed KH thiếu điểm danh | Yes | SEED-DT-010 |
| TC-KQ-S-003 | Guard điểm KT thiếu | DEFERRED | STATE-SEED | Cần seed KH thiếu điểm KT | Yes | SEED-DT-010 |
| TC-KQ-S-004 | SM invalid | DEFERRED | STATE-SEED | Cần seed KH DANG_DIEN_RA | Yes | SEED-DT-006 |
| TC-KQ-N-001 | Điểm <0 | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC | Yes | SEED-DT-010 |
| TC-KQ-N-002 | Điểm >10 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-N-003 | Sửa sau CHO_DUYET_KQ | DEFERRED | STATE-SEED | Cần seed KH CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-KQ-N-004 | Sửa sau DA_KET_THUC | DEFERRED | STATE-SEED | Cần seed KH DA_KET_THUC | Yes | SEED-DT-010 |
| TC-KQ-N-005 | Import sai format | DEFERRED | DATA-GAP | Cần file Excel sai | Yes | SEED-DT-014 |
| TC-KQ-N-006 | Import mã HV sai | DEFERRED | DATA-GAP | Cần file Excel có mã sai | Yes | SEED-DT-014 |
| TC-KQ-P-001 | CB_PD chỉ READ | DEFERRED | PERM-MULTI | Switch role CB_PD_TW | No | — |
| TC-KQ-P-002 | BR-AUTH-08 cross-cấp | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-KQ-P-003 | DN view-only | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-KQ-E-001 | Boundary 0 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-E-002 | Boundary 10 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-E-003 | Điểm lẻ 7.5 | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-KQ-E-004 | Half-class điểm danh | DEFERRED | STATE-SEED | Cần seed 6 HV × 6 buổi | Yes | SEED-DT-006 |
| TC-KQ-E-005 | Concurrency điểm | DEFERRED | PERM-MULTI | Multi-session 2 CB | No | — |
| TC-KQ-E-006 | Chuyên cần <50% threshold | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending BA | No | — |
| TC-KQ-E-007 | KH 0 HV trình KQ | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending BA | No | — |
| TC-KQ-E-008 | Idempotency import | DEFERRED | DATA-GAP | Cần file Excel | Yes | SEED-DT-014 |
| TC-KQ-N-007 | Special character nhận xét | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-010 |
| TC-CB-001 | Tab ẨN CHO_DUYET_KQ | DEFERRED | STATE-SEED | Cần seed KH CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-CB-002 | Tab HIỂN THỊ HOAN_THANH | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-CB-003 | Filter xếp loại DAT | DEFERRED | STATE-SEED | Cần seed KH HOAN_THANH 5 HV mix | Yes | SEED-DT-017 |
| TC-CB-H-001 | CB PD duyệt KQ | DEFERRED | STATE-SEED | Cần seed KH CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-CB-H-002 | CB PD từ chối KQ | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-H-003 | Auto-gen mã CN | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-H-004 | Mass 50 HV | DEFERRED | DATA-GAP | Cần seed 50 HV DAT | Yes | SEED-DT-018 |
| TC-CB-H-005 | KHONG_DAT no CN | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-H-006 | Tải PDF CN | DEFERRED | STATE-SEED | Cần auto-gen CHUNG_NHAN entity | Yes | SEED-DT-017 |
| TC-CB-H-007 | DN tải PDF | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-CB-N-001 | ERR-PD-01 khác cấp | DEFERRED | PERM-MULTI | Switch role CB_PD_DP | No | — |
| TC-CB-N-002 | Reject empty lý do | DEFERRED | STATE-SEED | Cần seed CHO_DUYET_KQ | Yes | SEED-DT-012 |
| TC-CB-N-003 | Reject <10 ký lý do | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-012 |
| TC-CB-N-004 | KHONG_DAT no CN | DEFERRED | STATE-SEED | Cần seed | Yes | SEED-DT-017 |
| TC-CB-N-005 | Signing service fail | DEFERRED | ENV-LIMIT | Mock signing service không có | No | — |
| TC-CB-P-001 | CB NV không duyệt KQ | DEFERRED | PERM-MULTI | Switch role | No | — |
| TC-CB-P-002 | DN scope CN | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-CB-P-003 | NHT scope CN | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-CB-E-001 | Mass 100 HV | DEFERRED | DATA-GAP | Cần heavy seed 100 HV | Yes | SEED-DT-018 |
| TC-CB-E-002 | Reject rồi resubmit | DEFERRED | STATE-SEED | Cần seed CHO_DUYET_KQ đã reject | Yes | SEED-DT-012 |
| TC-CB-E-003 | SEQ continuity | DEFERRED | STATE-SEED | Cần seed 2 KH | Yes | SEED-DT-012 |
| TC-CB-E-004 | Idempotency cấp lại | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending BA | No | — |
| TC-CB-E-005 | Storage 429 rate | DEFERRED | ENV-LIMIT | Mock storage không có | No | — |
| TC-CB-E-006 | Idempotency download | DEFERRED | ENV-LIMIT | External Cổng | No | — |
| TC-BG-UI-02 | Form Thêm/Sửa BG | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-BG-002 | Filter VIDEO | DEFERRED | DATA-GAP | Cần seed BG mix loại | Yes | SEED-DT-019 |
| TC-BG-003 | Filter cong_khai | DEFERRED | DATA-GAP | Cần seed BG mix cong_khai | Yes | SEED-DT-019 |
| TC-BG-004 | Search AND | DEFERRED | DATA-GAP | Cần seed BG mix | Yes | SEED-DT-019 |
| TC-BG-007 | PDF 19.5MB | DEFERRED | DATA-GAP | Cần file PDF upload vật lý | Yes | SEED-DT-014 |
| TC-BG-008 | PDF orphan | DEFERRED | DATA-GAP | Cần file upload | Yes | SEED-DT-014 |
| TC-BG-009 | VIDEO YouTube short | DEFERRED | ENV-LIMIT | Cần test create video | No | — |
| TC-BG-010 | VIDEO YouTube full | DEFERRED | ENV-LIMIT | Cần test create | No | — |
| TC-BG-011 | Sửa metadata BG | DEFERRED | STATE-SEED | Cần seed BG-001 PDF | Yes | SEED-DT-019 |
| TC-BG-012 | Replace file PDF | DEFERRED | DATA-GAP | Cần upload file mới | Yes | SEED-DT-014 |
| TC-BG-013 | Xóa BG orphan | DEFERRED | STATE-SEED | Cần seed BG-003 orphan | Yes | SEED-DT-019 |
| TC-BG-014 | Xóa BG đang dùng | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-14 + seed | Yes | SEED-DT-019 |
| TC-BG-015 | Toggle cong_khai | DEFERRED | STATE-SEED | Cần seed BG-005 | Yes | SEED-DT-019 |
| TC-BG-016 | Toggle cong_khai off | DEFERRED | STATE-SEED | Cần seed BG-006 | Yes | SEED-DT-019 |
| TC-BG-017 | Preview PDF inline | DEFERRED | STATE-SEED | Cần seed BG-007 PDF | Yes | SEED-DT-019 |
| TC-BG-018 | Preview YouTube | DEFERRED | STATE-SEED | Cần seed BG-008 VIDEO | Yes | SEED-DT-019 |
| TC-BG-019 | File >20MB reject | DEFERRED | DATA-GAP | Cần upload file 21MB vật lý | Yes | SEED-DT-014 |
| TC-BG-020 | File sai format | DEFERRED | DATA-GAP | Cần upload xlsx | Yes | SEED-DT-014 |
| TC-BG-021 | URL YT invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-022 | Tên BG trống | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-023 | SLIDE no file | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-024 | VIDEO no URL | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-BG-025 | BR-AUTH-08 scope DP | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-BG-026 | TVV no menu | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-BG-027 | CB_PD read-only | DEFERRED | PERM-MULTI | Switch role CB_PD | No | — |
| TC-BG-028 | Boundary 20MB | DEFERRED | DATA-GAP | Cần upload file boundary | Yes | SEED-DT-014 |
| TC-BG-029 | Upload đứt mạng | DEFERRED | ENV-LIMIT | DevTools Network toggle | No | — |
| TC-BG-030 | Filename Unicode | DEFERRED | DATA-GAP | Cần upload file | Yes | SEED-DT-014 |
| TC-BG-031 | File 0 byte | DEFERRED | DATA-GAP | Cần upload 0 byte | Yes | SEED-DT-014 |
| TC-NHCH-UI-01 | UI 2 tabs | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-NHCH-UI-02 | Form NHCH | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-NHCH-UI-03 | Form Đề KT | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-NHCH-001 | Pagination NHCH | DEFERRED | DATA-GAP | Cần seed ≥25 NHCH | Yes | SEED-DT-020 |
| TC-NHCH-002 | Filter LV+KHO | DEFERRED | DATA-GAP | Cần seed NHCH mix LV/muc_do | Yes | SEED-DT-020 |
| TC-NHCH-003 | Filter loại multi | DEFERRED | DATA-GAP | Cần seed | Yes | SEED-DT-020 |
| TC-DEKT-002 | Click chi tiết đề | DEFERRED | STATE-SEED | Cần seed DEKT-001 THU_CONG 5 câu | Yes | SEED-DT-021 |
| TC-NHCH-005 | TRAC_NGHIEM_NHIEU | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-NHCH-006 | TU_LUAN | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-NHCH-007 | Sửa NHCH NHAP | DEFERRED | STATE-SEED | Cần seed NHCH-001 NHAP | Yes | SEED-DT-020 |
| TC-NHCH-008 | Sửa NHCH đang dùng | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-17 + seed | Yes | SEED-DT-021 |
| TC-NHCH-010 | Xóa NHCH đang dùng | DEFERRED | STATE-SEED | Cần seed NHCH-004 + 2 đề KT | Yes | SEED-DT-021 |
| TC-DEKT-003 | Đề THU_CONG 5 câu | DEFERRED | DATA-GAP | Cần seed ≥5 NHCH CONG_KHAI | Yes | SEED-DT-020 |
| TC-DEKT-004 | Đề NGAU_NHIEN 10 | DEFERRED | DATA-GAP | Cần seed ≥30 NHCH | Yes | SEED-DT-020 |
| TC-DEKT-005 | Boundary pool 7 | DEFERRED | DATA-GAP | Cần seed 7 câu | Yes | SEED-DT-020 |
| TC-DEKT-006 | Sửa đề NHAP | DEFERRED | STATE-SEED | Cần seed DEKT-002 NHAP | Yes | SEED-DT-021 |
| TC-DEKT-007 | Sửa đề DA_PHAN_PHOI | DEFERRED | STATE-SEED | Cần seed DEKT-003 DA_PHAN_PHOI | Yes | SEED-DT-021 |
| TC-DEKT-008 | Xóa đề NHAP | DEFERRED | STATE-SEED | Cần seed DEKT-004 NHAP | Yes | SEED-DT-021 |
| TC-DEKT-009 | Xóa đề DA_PHAN_PHOI | DEFERRED | STATE-SEED | Cần seed DEKT-005 | Yes | SEED-DT-021 |
| TC-DEKT-010 | Phân phối đề | DEFERRED | STATE-SEED | Cần seed đề+KH+BG | Yes | SEED-DT-021 |
| TC-DEKT-011 | Phân phối lại | DEFERRED | STATE-SEED | Cần seed DEKT DA_PHAN_PHOI | Yes | SEED-DT-021 |
| TC-NHCH-013 | NHCH no đúng | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-DEKT-012 | Đề 0 câu | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-DEKT-013 | Re-distribute reject | DEFERRED | STATE-SEED | Cần seed DEKT-008 | Yes | SEED-DT-021 |
| TC-NHCH-014 | Scope BN | DEFERRED | PERM-MULTI | Switch role CB_NV_BN | No | — |
| TC-NHCH-015 | DN no menu | DEFERRED | PERM-MULTI | Switch role DN | No | — |
| TC-DEKT-014 | TVV no menu | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-NHCH-016 | Boundary 0/200 câu | DEFERRED | STATE-SEED | Cần seed pool | Yes | SEED-DT-020 |
| TC-NHCH-017 | Cross FR-10 cascade | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending | No | — |
| TC-DEKT-015 | Cross FR-03 cascade | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending | No | — |
| TC-GV-UI-01 | UI list GV | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-GV-UI-02 | Form Thêm GV | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-GV-002 | Filter LV+vai_tro | DEFERRED | DATA-GAP | Cần seed GV mix | Yes | SEED-DT-022 |
| TC-GV-003 | Detail tab Thông tin | DEFERRED | ENV-LIMIT | UI test | No | — |
| TC-GV-004 | Lịch sử giảng dạy | DEFERRED | STATE-SEED | Cần KH gắn GV-002 | Yes | SEED-DT-022 |
| TC-GV-006 | Link TVV | DEFERRED | DATA-GAP | Cần seed TVV DANG_HOAT_DONG | Yes | SEED-DT-022 |
| TC-GV-007 | Picker filter TVV active | DEFERRED | DATA-GAP | Cần seed TVV mix state | Yes | SEED-DT-022 |
| TC-GV-009 | Sửa GV linked TVV | DEFERRED | SPEC-PENDING | SPEC-CLARIFY-DT-27 + seed | No | — |
| TC-GV-011 | Xóa GV đang dạy | DEFERRED | STATE-SEED | Cần seed GV-006 đang dạy 2 KH | Yes | SEED-DT-022 |
| TC-GV-012 | Vai trò aggregate | DEFERRED | STATE-SEED | Cần seed GV-007 multi vai trò | Yes | SEED-DT-022 |
| TC-GV-015 | FK TVV invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-GV-017 | Scope DP | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-GV-018 | TVV no menu | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-GV-019 | CB_PD read-only | DEFERRED | PERM-MULTI | Switch role CB_PD | No | — |
| TC-GV-020 | Cross FR-04 cascade | DEFERRED | SPEC-PENDING | SPEC-CLARIFY pending | No | — |
| TC-GV-021 | Empty linh_vuc | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-GV-022 | Concurrency rename | DEFERRED | PERM-MULTI | Multi-session 2 CB | No | — |
| TC-GV-023 | Email invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-XUAT-H-001 | UI button Xuất | DEFERRED | ENV-LIMIT | UI test chưa thực hiện | No | — |
| TC-XUAT-H-002 | Button ẨN DU_THAO | DEFERRED | ENV-LIMIT | UI test | No | — |
| TC-XUAT-H-004 | Xuất DOCX DA_CONG_KHAI | DEFERRED | CHAIN-DEP | Block by BUG-EXP-001 feature DOCX missing | No | — |
| TC-XUAT-H-005 | Xuất DOCX HOAN_THANH | DEFERRED | CHAIN-DEP | Block by BUG-EXP-001 | No | — |
| TC-XUAT-H-007 | Verify PDF signature | DEFERRED | CHAIN-DEP | Block by BUG-EXP-002 PDF 500 | No | — |
| TC-XUAT-H-008 | Verify DOCX signature | DEFERRED | CHAIN-DEP | Block by BUG-EXP-001 | No | — |
| TC-XUAT-N-009 | Service down ERR-EXP-02 | DEFERRED | ENV-LIMIT | Mock signing service không có | No | — |
| TC-XUAT-N-010 | Template missing | DEFERRED | ENV-LIMIT | Cần infra thao tác xóa template | No | — |
| TC-XUAT-N-011 | DU_THAO reject | DEFERRED | STATE-SEED | Cần seed CTĐT DU_THAO | Yes | SEED-DT-002 |
| TC-XUAT-N-012 | dinh_dang invalid | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-XUAT-N-018 | dinh_dang empty | DEFERRED | ENV-LIMIT | Cần test direct | No | — |
| TC-XUAT-P-013 | DP cố xuất TW 403 | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-XUAT-P-014 | CB_PD xuất 403 | DEFERRED | PERM-MULTI | Switch role CB_PD | No | — |
| TC-XUAT-E-015 | CTĐT lớn 50KH 5MB | DEFERRED | DATA-GAP | Block BUG-EXP-001 + seed | No | — |
| TC-XUAT-E-016 | Timeout 30s | DEFERRED | ENV-LIMIT | Mock signing service delay | No | — |
| TC-XUAT-E-017 | Race xuất | DEFERRED | PERM-MULTI | Multi-session + block BUG | No | — |
| TC-PERM-P-001 | Cross-cấp TW→BN | DEFERRED | PERM-MULTI | Multi-role test cb_nv_tw_03 | No | — |
| TC-PERM-N-004 | DN no module | DEFERRED | PERM-MULTI | Switch role DN | No | — |
| TC-PERM-N-005 | NHT CRUD reject | DEFERRED | PERM-MULTI | Switch role NHT | No | — |
| TC-PERM-N-006 | TVV/CG public view | DEFERRED | PERM-MULTI | Switch role TVV/CG | No | — |
| TC-PERM-N-007 | CG CRUD reject | DEFERRED | PERM-MULTI | Switch role CG | No | — |
| TC-PERM-P-009 | FK outside scope | DEFERRED | PERM-MULTI | Switch role CB_NV_DP | No | — |
| TC-PERM-P-011 | CB_PD_DP duyệt BN | DEFERRED | PERM-MULTI | Switch role CB_PD_DP | No | — |
| TC-PERM-P-012 | CB_PD_TW duyệt DP | DEFERRED | PERM-MULTI | Switch role CB_PD_TW | No | — |
| TC-PERM-P-013 | TVV public view | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-PERM-P-014 | TVV self ĐK | DEFERRED | PERM-MULTI | Switch role TVV | No | — |
| TC-PERM-P-015 | Public anonymous CTĐT | DEFERRED | ENV-LIMIT | External public API | No | — |
| TC-PERM-P-016 | Public no private fields | DEFERRED | ENV-LIMIT | External public API | No | — |
| TC-PERM-P-017 | QTHT read-only | DEFERRED | PERM-MULTI | Switch role QTHT | No | — |
| TC-PERM-E-019 | Public rate limit 1000 | DEFERRED | ENV-LIMIT | External + load test | No | — |

### 2.9. Dashboard (FR-01)

> Source: result-dashboard-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 165 / 133 / 8 / 6

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-DASH-016 | FR-I-01..04 / E3 ERR-DASH-02 | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx — Chrome DevTools network block chưa setup được. | No | — |
| TC-DASH-017 | FR-I-01..04 / E2 INFO-DASH-04 | NOT-EXECUTED | DATA-GAP | Audit log thiếu data tại boundary cuối kỳ trước. | Yes | SEED-DASH-002 |
| TC-DASH-020 | FR-I-03 / Processing step 3 | NOT-EXECUTED | STATE-SEED | Cần VV transition DANG_XU_LY→HOAN_THANH tại 2026-03-15. | Yes | SEED-DASH-003 |
| TC-DASH-024 | FR-I-03 / SRS line 794 | NOT-EXECUTED | DATA-GAP | Cần data 3 kỳ (hiện tại + 2025/6 + 2025/cả năm) verify chú thích "Tính đến". | Yes | SEED-DASH-001 |
| TC-DASH-026 | FR-I-01..04 / number format | NOT-EXECUTED | DATA-GAP | Cần data lớn KPI-01=12345, KPI-02=1234567 verify format vi-VN. | Yes | SEED-DASH-004 |
| TC-DASH-032 | FR-I-07 / AC#1 SRS line 390 | NOT-EXECUTED | STATE-SEED | Seed đủ 9 trạng thái TVV thuộc DP scope (5 DANG_HOAT_DONG + 8 loại trừ). | Yes | SEED-DASH-005 |
| TC-DASH-033 | FR-I-07 / AC#3 SRS line 397 | NOT-EXECUTED | DATA-GAP | Verify default user TW vừa login L1='DP' + L2='Tất cả ĐP'. | No | — |
| TC-DASH-034 | FR-I-05 / Drill-down | NOT-EXECUTED | DATA-GAP | Cần ≥3 KH DANG_DIEN_RA TW scope verify URL drill-down. | Yes | SEED-DASH-006 |
| TC-DASH-035 | FR-I-06 / Drill-down | NOT-EXECUTED | DEV-MISSING | Linked BUG-DASH-KPI06-001 BE dùng SAI state HOAN_THANH thay DA_KET_THUC. | No | — |
| TC-DASH-036 | FR-I-07 / Drill-down | NOT-EXECUTED | DATA-GAP | Verify URL drill-down KPI-07 không kèm time params. | No | — |
| TC-DASH-037 | FR-I-07 / AC#5 SRS line 399 | NOT-EXECUTED | DATA-GAP | Cần 4 TVV DANG_HOAT_DONG thuộc BN (BTC+BKH). | Yes | SEED-DASH-007 |
| TC-DASH-038 | FR-I-07 / AC#7 SRS line 401 | NOT-EXECUTED | PERM-MULTI | Cần cb_nv_dp_01 (AG) login + AG có 2 TVV, BG có 5. | Yes | SEED-DASH-008 |
| TC-DASH-039 | FR-I-05..07 / TPL Outputs#11 | NOT-EXECUTED | DATA-GAP | Cần data 2 kỳ KPI-06 kỳ này=2, kỳ trước=4. | Yes | SEED-DASH-002 |
| TC-DASH-042 | FR-I-05..07 / E1 INFO-DASH-01 | NOT-EXECUTED | DATA-GAP | Cần đơn vị X 0 TVV DANG_HOAT_DONG verify empty state. | Yes | SEED-DASH-008 |
| TC-DASH-043 | FR-I-05..07 / E2 INFO-DASH-04 | NOT-EXECUTED | DATA-GAP | Audit log thiếu snapshot tại boundary KPI-05 kỳ trước. | Yes | SEED-DASH-002 |
| TC-DASH-045 | FR-I-07 / AC#2 SRS line 396 | NOT-EXECUTED | STATE-SEED | Cần trigger TVV transition DANG_HOAT_DONG→TAM_DUNG lúc t=10s + auto-refresh tick. | Yes | SEED-DASH-005 |
| TC-DASH-046 | FR-I-05 / Processing step 3 | NOT-EXECUTED | STATE-SEED | Cần KH X transition giữa 2 kỳ tháng 3-4. | Yes | SEED-DASH-006 |
| TC-DASH-047 | FR-I-07 / SRS line 397 | NOT-EXECUTED | DATA-GAP | Cần 5 TVV ĐP + 4 TVV BN active để verify switch filter. | Yes | SEED-DASH-007 |
| TC-DASH-048 | FR-I-06 / Boundary | NOT-EXECUTED | DATA-GAP | Cần 2 KH `ngay_ket_thuc` 2026-03-31 23:59 + 2026-04-01 00:00. | Yes | SEED-DASH-006 |
| TC-DASH-049 | FR-I-07 / Drill-down | NOT-EXECUTED | PERM-MULTI | Cần cb_nv_dp_01 (AG locked) verify URL drill-down có don_vi_id AG. | No | — |
| TC-DASH-050 | FR-I-08 / AC#1 SRS line 480 | NOT-EXECUTED | DATA-GAP | Cần 5 ĐP có data đánh giá trong kỳ. | Yes | SEED-DASH-009 |
| TC-DASH-051 | FR-I-08 / AC#3 SRS line 482 | NOT-EXECUTED | DATA-GAP | ĐP X data đánh giá 7 ngày trong tháng 4. | Yes | SEED-DASH-009 |
| TC-DASH-052 | FR-I-08 / AC#4 SRS line 483 | NOT-EXECUTED | DATA-GAP | ĐP X có data 12 tháng năm 2025. | Yes | SEED-DASH-009 |
| TC-DASH-053 | FR-I-08 / Outputs#5-6 | NOT-EXECUTED | DATA-GAP | 3 ĐP điểm TB cụ thể (80.5/72.3/65.1) verify sort DESC. | Yes | SEED-DASH-009 |
| TC-DASH-054 | FR-I-08 / Outputs#6 BR-SLA-05 | NOT-EXECUTED | DATA-GAP | ĐP A 8 HT đúng/10 mẫu số (8 HT + 2 đang xử lý quá hạn) → 80%. | Yes | SEED-DASH-010 |
| TC-DASH-055 | FR-I-08 / Outputs#7-8 | NOT-EXECUTED | DATA-GAP | Điểm TB kỳ này/trước 75/70, SLA 85/90 verify header trend. | Yes | SEED-DASH-009 |
| TC-DASH-056 | FR-I-08 / Component #23 | NOT-EXECUTED | DATA-GAP | Verify trục Y 0-100 điểm đánh giá biểu đồ trái. | Yes | SEED-DASH-009 |
| TC-DASH-057 | FR-I-08 / Component #24 | NOT-EXECUTED | DATA-GAP | Verify trục Y 0-100% SLA biểu đồ phải. | Yes | SEED-DASH-010 |
| TC-DASH-058 | FR-I-08 / SRS line 822-823 | NOT-EXECUTED | DATA-GAP | so_luong_danh_gia=42, so_luong_vu_viec_sla=56 verify chú thích chân. | Yes | SEED-DASH-009 |
| TC-DASH-059 | FR-I-08 / SRS line 825 | NOT-EXECUTED | DATA-GAP | Verify 2 biểu đồ tách biệt KHÔNG dual axis Y. | Yes | SEED-DASH-009 |
| TC-DASH-060 | FR-I-08 / BR-SLA-05 KB1 | NOT-EXECUTED | DATA-GAP | ĐP X 5 HT đúng / 0 trễ / 0 quá hạn → 100%. | Yes | SEED-DASH-010 |
| TC-DASH-061 | FR-I-08 / BR-SLA-05 KB2 | NOT-EXECUTED | DATA-GAP | ĐP X 4 HT đúng / 1 trễ → 80%. | Yes | SEED-DASH-010 |
| TC-DASH-062 | FR-I-08 / BR-SLA-05 KB3 | NOT-EXECUTED | DATA-GAP | ĐP X 5 HT đúng / 0 trễ / 3 quá hạn → 62.5%. | Yes | SEED-DASH-010 |
| TC-DASH-068 | FR-I-08 / E1 INFO-DASH-02 | NOT-EXECUTED | DATA-GAP | AG có 0 đánh giá trong tháng 4 verify empty caption. | Yes | SEED-DASH-009 |
| TC-DASH-069 | FR-I-08 / E1 partial empty | NOT-EXECUTED | DATA-GAP | AG có 0 đánh giá nhưng 5 vụ HT — biểu đồ phải vẫn render. | Yes | SEED-DASH-010 |
| TC-DASH-072 | FR-I-08 / SRS line 442 | NOT-EXECUTED | DATA-GAP | ĐP X có 8 đánh giá (<10) verify asterisk + tooltip mẫu nhỏ. | Yes | SEED-DASH-009 |
| TC-DASH-073 | FR-I-08 / SRS line 442 | NOT-EXECUTED | DATA-GAP | ĐP Y có 7 vụ verify tooltip mẫu nhỏ biểu đồ phải. | Yes | SEED-DASH-010 |
| TC-DASH-074 | FR-I-08 / SRS line 442 | NOT-EXECUTED | DATA-GAP | Chỉ ĐP A có data trong phạm vi nhiều ĐP. | Yes | SEED-DASH-009 |
| TC-DASH-075 | FR-I-08 / SRS line 442 | NOT-EXECUTED | DATA-GAP | ĐP X data ngày 5/10/15 trong tháng 4. | Yes | SEED-DASH-009 |
| TC-DASH-077 | FR-I-08 / Cuộn ngang | NOT-EXECUTED | DATA-GAP | Cần 30+ ĐP có data đánh giá verify scroll horizontal. | Yes | SEED-DASH-009 |
| TC-DASH-078 | FR-I-08 / BR-SLA-05 | NOT-EXECUTED | DATA-GAP | ĐP Y 0 HT + 0 quá hạn → mẫu số = 0. | Yes | SEED-DASH-010 |
| TC-DASH-079 | FR-I-08 / Cross-year | NOT-EXECUTED | DATA-GAP | Data tháng 12/2025 + tháng 1/2026 verify cross-year trend. | Yes | SEED-DASH-009 |
| TC-DASH-082 | FR-I-09 / Processing step 3 | NOT-EXECUTED | DATA-GAP | 5 HV điểm cụ thể 8.5/7.0/6.5/9.0/5.5 → mean=7.3. | Yes | SEED-DASH-011 |
| TC-DASH-083 | FR-I-09 / Outputs#7 | NOT-EXECUTED | DATA-GAP | 50 HV có điểm trong kỳ verify sample_size. | Yes | SEED-DASH-011 |
| TC-DASH-084 | FR-I-09 / Component #25 | NOT-EXECUTED | DATA-GAP | Verify bố cục thẻ UC9 chia 3 cột. | No | — |
| TC-DASH-085 | FR-I-09 / Outputs#2-3 AC#6 | NOT-EXECUTED | DEV-MISSING | Linked OBS-DASH-CHART-002 UC9 thiếu 2 fields xu_huong. | No | — |
| TC-DASH-086 | FR-I-09 / AC#3 SRS line 545 | NOT-EXECUTED | DATA-GAP | BN1 30HV/24 Đạt, BN2 20HV/15 Đạt verify aggregate. | Yes | SEED-DASH-011 |
| TC-DASH-087 | FR-I-09 / AC#4 BR-AUTH-08 | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 AG 25HV+20 Đạt+điểm 7.0, BG 30HV. | Yes | SEED-DASH-011 |
| TC-DASH-090 | FR-I-09 / E1 INFO-DASH-03 | NOT-EXECUTED | DATA-GAP | AG có 0 HV điểm trong tháng 4 verify donut trống. | Yes | SEED-DASH-011 |
| TC-DASH-093 | FR-I-09 / AC#7 SRS line 549 | NOT-EXECUTED | DATA-GAP | Audit log thiếu data boundary kỳ trước. | Yes | SEED-DASH-002 |
| TC-DASH-094 | FR-I-09 / Outputs boundary | NOT-EXECUTED | DATA-GAP | Kỳ trước=0 HV, kỳ này=10 HV (8 Đạt). | Yes | SEED-DASH-011 |
| TC-DASH-095 | FR-I-09 / 100% | NOT-EXECUTED | DATA-GAP | 20 HV đều Đạt verify donut 100%. | Yes | SEED-DASH-011 |
| TC-DASH-096 | FR-I-09 / 0% | NOT-EXECUTED | DATA-GAP | 15 HV đều KHONG_DAT verify donut 0% Đạt. | Yes | SEED-DASH-011 |
| TC-DASH-097 | FR-I-09 / boundary điểm | NOT-EXECUTED | DATA-GAP | 3 HV điểm 0/10/5 → mean=5.0. | Yes | SEED-DASH-011 |
| TC-DASH-098 | FR-I-09 / NULL điểm | NOT-EXECUTED | SPEC-PENDING | SPEC-CLARIFY-DASH-01 chờ BA: NULL điểm vào sample_size? | Yes | SEED-DASH-011 |
| TC-DASH-100 | KPI-S-01 / AC#1 SRS line 588 | NOT-EXECUTED | DATA-GAP | 100 VV HT trong đó 30 từng qua YEU_CAU_BO_SUNG. | Yes | SEED-DASH-012 |
| TC-DASH-101 | KPI-S-01 / AC#2 SRS line 589 | NOT-EXECUTED | STATE-SEED | VV X qua YEU_CAU_BO_SUNG 3 lần trước HT, tổng 10 HT. | Yes | SEED-DASH-012 |
| TC-DASH-102 | KPI-S-02 / AC#1 SRS line 617 | NOT-EXECUTED | STATE-SEED | VV tiếp nhận T2 05/01, HT T2 12/01/2026. | Yes | SEED-DASH-013 |
| TC-DASH-103 | KPI-S-01..02 / BR-CALC-03 | NOT-EXECUTED | STATE-SEED | VV với 1 ngày lễ giữa kỳ verify trừ ngày lễ. | Yes | SEED-DASH-013 |
| TC-DASH-104 | KPI-S-02 / SRS line 608 | NOT-EXECUTED | DATA-GAP | 3 VV HT ngày làm việc 5/7/8 → mean=6.7. | Yes | SEED-DASH-013 |
| TC-DASH-105 | KPI-S-01..02 / AC#4 BR-AUTH-08 | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 AG 5 VV HT/1 qua BS, BG 10 VV. | Yes | SEED-DASH-012 |
| TC-DASH-106 | KPI-S-01..02 / SRS 585+614 | NOT-EXECUTED | DATA-GAP | Verify click KPI-S-01/02 KHÔNG navigate (no drill-down). | No | — |
| TC-DASH-111 | KPI-S-02 / SRS 608 AC#3 | NOT-EXECUTED | DATA-GAP | 0 VV HT trong kỳ verify UI "—". | No | — |
| TC-DASH-116 | KPI-S-02 / Boundary T6→T2 | NOT-EXECUTED | STATE-SEED | VV tiếp nhận T6 02/01, HT T2 05/01 verify cuối tuần không đếm. | Yes | SEED-DASH-013 |
| TC-DASH-117 | KPI-S-01 / 0% | NOT-EXECUTED | DATA-GAP | 10 HT, 0 qua bổ sung → 0%. | Yes | SEED-DASH-012 |
| TC-DASH-118 | KPI-S-01 / 100% | NOT-EXECUTED | DATA-GAP | 5 HT, 5 đều qua bổ sung → 100%. | Yes | SEED-DASH-012 |
| TC-DASH-119 | KPI-S-02 / cross-month | NOT-EXECUTED | STATE-SEED | VV tiếp nhận 31/03 (T2), HT 02/04 (T4) verify cross-month. | Yes | SEED-DASH-013 |
| TC-DASH-120 | FR-I-CROSS-02 / AC#1 | NOT-EXECUTED | ENV-LIMIT | Cần wait 60s tick auto-refresh + inspect 12 widget song song. | No | — |
| TC-DASH-121 | FR-I-CROSS-02 / AC#2 | NOT-EXECUTED | ENV-LIMIT | Switch tab hidden 90s — Chrome DevTools headless tab visibility limit. | No | — |
| TC-DASH-122 | FR-I-CROSS-02 / AC#3 | NOT-EXECUTED | ENV-LIMIT | Tab visible trở lại sau hidden 30s — env limit visibility. | No | — |
| TC-DASH-123 | FR-I-CROSS-02 / AC#4 | NOT-EXECUTED | DEV-MISSING | Linked BUG-DASH-TPL-001 + BUG-DASH-AUTOREFRESH-001 (thiếu is_qua_khu_dong). | No | — |
| TC-DASH-124 | FR-I-CROSS-02 / AC#5 | NOT-EXECUTED | DATA-GAP | Đổi filter kỳ đóng → kỳ hiện tại verify auto-refresh chạy lại. | No | — |
| TC-DASH-125 | FR-I-CROSS-02 / AC#11 | NOT-EXECUTED | ENV-LIMIT | Click "Làm mới" verify button disabled + spinner timing. | No | — |
| TC-DASH-126 | FR-I-CROSS-02 / AC#6 | NOT-EXECUTED | ENV-LIMIT | Wait 60s tick + verify filter pending KHÔNG overwrite. | No | — |
| TC-DASH-130 | FR-I-CROSS-02 / AC#8 | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx — Chrome DevTools network block setup chưa available. | No | — |
| TC-DASH-131 | FR-I-CROSS-02 / Trạng thái 29 | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx sau lần load thành công. | No | — |
| TC-DASH-132 | FR-I-CROSS-02 / Trạng thái 30 | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx 6/12 endpoint cùng fail. | No | — |
| TC-DASH-133 | FR-I-CROSS-02 / Trạng thái 30 persistent | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx + chờ 3 phút real-time. | No | — |
| TC-DASH-134 | FR-I-CROSS-02 / Trạng thái 30 hide | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx + unblock verify banner ẨN. | No | — |
| TC-DASH-135 | FR-I-CROSS-02 / AC#7 | NOT-EXECUTED | ENV-LIMIT | Sysop revoke role giữa phiên verify auto logout (cần coordination). | No | — |
| TC-DASH-140 | FR-I-CROSS-02 / AC#9 | NOT-EXECUTED | ENV-LIMIT | Sysop disable ĐP giữa phiên verify L2 fallback. | No | — |
| TC-DASH-141 | FR-I-CROSS-02 / 5/12 fail | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx 5/12 endpoint. | No | — |
| TC-DASH-142 | FR-I-CROSS-02 / 2 tab concurrent | NOT-EXECUTED | ENV-LIMIT | Mở 2 tab cùng `/dashboard` verify timer độc lập. | No | — |
| TC-DASH-144 | FR-I-CROSS-02 / Banner 5 chu kỳ | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx + chờ 5 phút real-time. | No | — |
| TC-DASH-145 | FR-I-CROSS-02 / Hidden sau Apply | NOT-EXECUTED | ENV-LIMIT | Switch tab hidden NGAY sau Apply filter pending. | No | — |
| TC-DASH-146 | FR-I-CROSS-02 / F5 trong load | NOT-EXECUTED | ENV-LIMIT | F5 reload trong khi 12 widget đang tải. | No | — |
| TC-DASH-147 | FR-I-CROSS-02 / Multi widget timeout | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx 3 endpoint cùng lúc. | No | — |
| TC-DASH-148 | FR-I-CROSS-02 / Tải lại banner | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx + click banner Tải lại. | No | — |
| TC-DASH-149 | FR-I-CROSS-02 / Thử lại widget | DEFERRED | TOOL-LIMIT | Cần stub backend 5xx + unblock verify widget reload. | No | — |
| TC-DASH-150 | SCR-I-01 / Vùng 1 #1-5 | NOT-EXECUTED | DATA-GAP | Verify Vùng 1 render đủ 5 thành phần header. | No | — |
| TC-DASH-151 | SCR-I-01 / Chip mapping | NOT-EXECUTED | PERM-MULTI | Cần 5 scenario chip phạm vi gồm cb_nv_dp_01 locked. | No | — |
| TC-DASH-152 | SCR-I-01 / Năm dropdown | NOT-EXECUTED | DATA-GAP | Verify options Năm = [2024..2026], default 2026. | No | — |
| TC-DASH-153 | SCR-I-01 / Tháng dropdown | NOT-EXECUTED | DATA-GAP | Verify Tháng options enabled 1-5, disabled 6-12, default "Tất cả". | No | — |
| TC-DASH-154 | SCR-I-01 / Năm quá khứ | NOT-EXECUTED | DATA-GAP | Đổi nam=2025 verify Tháng bật cả 12 tháng. | No | — |
| TC-DASH-155 | SCR-I-01 / L1 dropdown | NOT-EXECUTED | DATA-GAP | Verify L1 options [Địa phương, Bộ ngành], default Địa phương. | No | — |
| TC-DASH-156 | SCR-I-01 / L2 dropdown | NOT-EXECUTED | DATA-GAP | Verify L2 options "Tất cả ĐP" + danh sách ĐP. | No | — |
| TC-DASH-157 | SCR-I-01 / Pending state | NOT-EXECUTED | DATA-GAP | Đổi Năm pending → Apply commit verify 12 widget reload. | No | — |
| TC-DASH-158 | SCR-I-01 / Apply mờ no pending | NOT-EXECUTED | DATA-GAP | Verify Apply button mờ khi không có pending. | No | — |
| TC-DASH-159 | SCR-I-01 / Trở về mặc định | NOT-EXECUTED | DATA-GAP | Đổi filter rồi click Trở về mặc định verify reset + commit. | No | — |
| TC-DASH-165 | SCR-I-01 / Chip truncate | NOT-EXECUTED | DATA-GAP | ĐP tên dài "Sở Tư pháp tỉnh Bà Rịa - Vũng Tàu" verify truncate. | No | — |
| TC-DASH-166 | SCR-I-01 / User BN/DP locked | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 login verify L1/L2 disabled KHÔNG nhãn phụ. | No | — |
| TC-DASH-167 | SCR-I-01 / URL share | NOT-EXECUTED | DATA-GAP | Mở URL `/dashboard?nam=2025&thang=4&don_vi_cap=BN&don_vi_id=BTC`. | No | — |
| TC-DASH-168 | SCR-I-01 / URL invalid năm | NOT-EXECUTED | SPEC-PENDING | SPEC-CLARIFY-DASH-04 chờ BA: rewrite URL hay giữ URL invalid? | No | — |
| TC-DASH-169 | SCR-I-01 / URL don_vi_id invalid | NOT-EXECUTED | DATA-GAP | Mở URL với don_vi_id=99999 verify silently fallback. | No | — |
| TC-DASH-171 | SCR-I-01 / Cross-year | NOT-EXECUTED | DATA-GAP | nam=2026, thang=1 verify kỳ trước = Tháng 12 năm Y-1. | Yes | SEED-DASH-002 |
| TC-DASH-172 | SCR-I-01 / Năm bắt đầu sd | NOT-EXECUTED | DATA-GAP | nam=2024 (năm bắt đầu sd) verify accept. | No | — |
| TC-DASH-173 | SCR-I-01 / Disable tháng tương lai | NOT-EXECUTED | DATA-GAP | Try click Tháng 6 (mờ) verify không select. | No | — |
| TC-DASH-174 | SCR-I-01 / Boundary scope | NOT-EXECUTED | DATA-GAP | 5 scenario boundary scope Năm/Tháng. | No | — |
| TC-DASH-175 | SCR-I-01 / Reset toàn bộ | NOT-EXECUTED | DATA-GAP | Đổi filter rồi Trở về mặc định verify reset toàn bộ. | No | — |
| TC-DASH-176 | SCR-I-01 / URL nam<sd | NOT-EXECUTED | DATA-GAP | URL nam=2020 < năm bắt đầu sd verify fallback. | No | — |
| TC-DASH-177 | SCR-I-01 / Mismatch L1/L2 | NOT-EXECUTED | DATA-GAP | URL `don_vi_cap=DP&don_vi_id=BTC_BN_ID` mismatch verify fallback. | No | — |
| TC-DASH-178 | SCR-I-01 / Nhãn timestamp | NOT-EXECUTED | ENV-LIMIT | Wait 60s tick verify nhãn "Cập nhật lúc HH:mm" cập nhật. | No | — |
| TC-DASH-179 | SCR-I-01 / Tháng default | NOT-EXECUTED | DATA-GAP | Default rồi đổi Năm=2025 verify Tháng giữ "Tất cả". | No | — |
| TC-DASH-180 | Permission / P1 QTHT | NOT-EXECUTED | PERM-MULTI | qtht_01 login verify SCR-I-01 render + L1/L2 KHÔNG locked. | No | — |
| TC-DASH-181 | Permission / P1 TW | NOT-EXECUTED | PERM-MULTI | cb_nv_tw_01 + cb_pd_tw_01 verify default L1='DP' L2='Tất cả ĐP'. | No | — |
| TC-DASH-182 | Permission / P1 BN | NOT-EXECUTED | PERM-MULTI | cb_nv_bn_01 + cb_pd_bn_01 verify L1/L2 locked BN. | No | — |
| TC-DASH-183 | Permission / P1 DP | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 + cb_pd_dp_01 verify L1/L2 locked DP. | No | — |
| TC-DASH-185 | Permission / P1 DN | NOT-EXECUTED | PERM-MULTI | dn_01 login URL `/dashboard` verify redirect Cổng DN. | No | — |
| TC-DASH-186 | Permission / P1 NHT | NOT-EXECUTED | PERM-MULTI | nht_01 verify redirect form public NHT. | No | — |
| TC-DASH-187 | Permission / P1 TVV | NOT-EXECUTED | PERM-MULTI | tvv_01 verify redirect view TVV. | No | — |
| TC-DASH-188 | Permission / P1 CG | NOT-EXECUTED | PERM-MULTI | cg_01 verify redirect view CG. | No | — |
| TC-DASH-190 | Permission / P2 7 vai trò | NOT-EXECUTED | PERM-MULTI | 7 vai trò active đều đổi Năm + Tháng được. | No | — |
| TC-DASH-191 | Permission / P3 locked | NOT-EXECUTED | PERM-MULTI | BN/DP locked, TW/QTHT free verify 7 role login lần lượt. | No | — |
| TC-DASH-192 | Permission / P4 Làm mới | NOT-EXECUTED | PERM-MULTI | 7 vai trò click "Làm mới" được. | No | — |
| TC-DASH-193 | Permission / P5 KPI-01 | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 locked AG click KPI-01 verify URL filter đúng. | No | — |
| TC-DASH-194 | Permission / P5-P8 4 link | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 locked AG click KPI-01..07 verify 4 URL drill-down. | No | — |
| TC-DASH-195 | BR-AUTH-08+03 | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 AG vs cb_nv_dp_02 BG verify cross-unit không đếm. | Yes | SEED-DASH-008 |
| TC-DASH-196 | BR-AUTH-08+03 BN | NOT-EXECUTED | PERM-MULTI | cb_nv_bn_01 BKH vs BTC verify cross-unit không đếm. | Yes | SEED-DASH-008 |
| TC-DASH-197 | BR-AUTH-04 TW | NOT-EXECUTED | DATA-GAP | TW có BN1=3, BN2=2, ĐP1=5, ĐP2=4 verify thấy cấp con. | Yes | SEED-DASH-008 |
| TC-DASH-198 | BR-AUTH-04 L1 switch | NOT-EXECUTED | PERM-MULTI | TW switch L1='BN' verify KPI-02 đếm BN1+BN2. | Yes | SEED-DASH-008 |
| TC-DASH-199 | Permission / P3 PATCH URL | NOT-EXECUTED | SPEC-PENDING | SPEC-CLARIFY-DASH-05: locked user URL `don_vi_id` cross-unit. | No | — |
| TC-DASH-217 | FR-I-06 / AC#2 SRS 370 | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 AG 3 KH DA_KET_THUC, BG 5 verify BR-AUTH-08. | Yes | SEED-DASH-006 |
| TC-DASH-218 | FR-I-07 / AC#6 SRS 400 | NOT-EXECUTED | DATA-GAP | ĐP X có 4 TVV DANG_HOAT_DONG verify chọn L2 cụ thể. | Yes | SEED-DASH-007 |
| TC-DASH-219 | FR-I-07 / AC#7 SRS 401 | NOT-EXECUTED | PERM-MULTI | cb_nv_bn_01 BKH 6 TVV, BTC 4 verify locked. | Yes | SEED-DASH-007 |
| TC-DASH-220 | FR-I-08 / AC#2 SRS 481 | NOT-EXECUTED | DATA-GAP | 4 BN có data đánh giá verify switch L1='BN'. | Yes | SEED-DASH-009 |
| TC-DASH-221 | FR-I-08 / AC#5 SRS 484 | NOT-EXECUTED | PERM-MULTI | cb_nv_dp_01 AG data 4 tháng verify locked chuỗi thời gian. | Yes | SEED-DASH-009 |
| TC-DASH-222 | FR-I-09 / AC#2 SRS 544 | NOT-EXECUTED | DATA-GAP | ĐP X có 25 HV (20 Đạt + 5 KHONG_DAT, điểm TB=7.2). | Yes | SEED-DASH-011 |
| TC-DASH-223 | Permission / P5 BN | NOT-EXECUTED | PERM-MULTI | cb_nv_bn_01 BKH KPI-01=3 HD MOI verify URL drill-down BN. | No | — |
| TC-DASH-228 | FR-I-05 / TPL Outputs | NOT-EXECUTED | DATA-GAP | ≥1 KH DANG_DIEN_RA verify 12 fields + chú thích "Tính đến". | Yes | SEED-DASH-006 |
| TC-DASH-229 | FR-I-06 / TPL Outputs | NOT-EXECUTED | DATA-GAP | ≥3 KH DA_KET_THUC tháng 4 verify 12 fields KHÔNG chú thích. | Yes | SEED-DASH-006 |
| TC-DASH-230 | FR-I-07 / TPL Outputs locked | NOT-EXECUTED | PERM-MULTI | cb_nv_bn_01 BKH ≥2 TVV DANG_HOAT_DONG verify locked + 12 fields. | Yes | SEED-DASH-007 |
| TC-DASH-231 | Permission / P5-P8 QTHT | NOT-EXECUTED | PERM-MULTI | qtht_01 click KPI-01..07 verify full scope P5-P8 không khóa. | No | — |
| TC-DASH-233 | Permission / P5-P8 CB_PD_BN | NOT-EXECUTED | PERM-MULTI | cb_pd_bn_01 BKH click KPI-01/02/05/07 verify locked BN. | No | — |
| TC-DASH-234 | Permission / P5-P8 CB_PD_DP | NOT-EXECUTED | PERM-MULTI | cb_pd_dp_01 AG click KPI-01/02/05/07 verify locked DP. | No | — |

### 2.10. Hỏi đáp (FR-02)

> Source: result-hoi-dap-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 200 / 192 / 6 / 8

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-HD-002 | FR-II-01 / AC #4 | DEFERRED | DEV-MISSING | Form thiếu radio muc_do_phuc_tap, block bởi BUG-HD-001 | No | — |
| TC-HD-003 | FR-II-01 / Edit MOI | DEFERRED | CHAIN-DEP | Cần record MOI thứ 2, chạy sau TC-HD-001 | No | — |
| TC-HD-004 | FR-II-01 / Xóa MOI | DEFERRED | DATA-GAP | Cần tạo thêm MOI throwaway để xóa | Yes | SEED-HD-001 |
| TC-HD-006 | FR-II-01 / Export Excel | DEFERRED | DATA-GAP | Cần seed ≥50 records TW để verify pagination + footer | Yes | SEED-HD-002 |
| TC-HD-007 | FR-II-01 / AC #8 | DEFERRED | ENV-LIMIT | Refresh AJAX giữ filter cần focused interaction test | No | — |
| TC-HD-100 | FR-II-01 / E1 | DEFERRED | ENV-LIMIT | Empty content negative cần re-mở drawer standalone | No | — |
| TC-HD-101 | FR-II-01 / E2 | DEFERRED | TOOL-LIMIT | Paste 5001 ký cần evaluate_script MCP | No | — |
| TC-HD-102 | FR-II-01 / E3 | DEFERRED | TOOL-LIMIT | linh_vuc_id invalid force qua DevTools API | No | — |
| TC-HD-103 | FR-II-01 / E4 | BLOCKED | STATE-SEED | Cần seed HD state DA_DUYET | Yes | SEED-HD-003 |
| TC-HD-104 | FR-II-01 / E4 + F-19 | BLOCKED | STATE-SEED | Cần seed HD state CONG_KHAI | Yes | SEED-HD-004 |
| TC-HD-105 | FR-II-01 / E5 | DEFERRED | DATA-GAP | Env 19 records cần seed 10K bulk SQL | Yes | SEED-HD-005 |
| TC-HD-106 | FR-II-01 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-tenant cần switch user re-login dp_02 | No | — |
| TC-HD-200 | FR-II-01 / Inputs #2 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-201 | FR-II-01 / Inputs #4-6 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-202 | FR-II-01 / Inputs #5 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-203 | FR-II-01 / Inputs #6 | DEFERRED | ENV-LIMIT | 12 edge cases cần infra + focused session | No | — |
| TC-HD-205 | FR-II-01 / ClamAV | DEFERRED | ENV-LIMIT | EICAR upload cần ClamAV infra + focused session | No | — |
| TC-HD-206 | FR-II-01 / Inputs #9 | DEFERRED | ENV-LIMIT | Upload 11 file vượt limit cần infra | No | — |
| TC-HD-207 | FR-II-01 / Inputs #9 | DEFERRED | ENV-LIMIT | Upload 21MB cần infra | No | — |
| TC-HD-208 | FR-II-01 / Inputs #9 | DEFERRED | ENV-LIMIT | Upload 0 byte cần infra | No | — |
| TC-HD-209 | FR-II-01 / row 30a | DEFERRED | ENV-LIMIT | Mock backend 503 cần infra | No | — |
| TC-HD-210 | FR-II-01 / row 30 v4 | DEFERRED | ENV-LIMIT | Empty state filter cần focused session | No | — |
| TC-HD-211 | FR-II-01 / Excel structure | DEFERRED | ENV-LIMIT | Verify Excel structure cần focused session | No | — |
| TC-HD-220 | FR-II-01 / Batch xóa | BLOCKED | DATA-GAP | Cần seed ≥5 records same state same đơn vị | Yes | SEED-HD-006 |
| TC-HD-221 | FR-II-01 / E6 | BLOCKED | DATA-GAP | Cần seed ≥5 records same state same đơn vị | Yes | SEED-HD-006 |
| TC-HD-222 | FR-II-01 / E7 | DEFERRED | DATA-GAP | Cần seed ≥5 records same state same đơn vị | Yes | SEED-HD-006 |
| TC-HD-223 | FR-II-01 / E8 | DEFERRED | ENV-LIMIT | Concurrent edit cần 2 sessions đồng thời | No | — |
| TC-HD-230 | FR-II-01 / Inputs #7 | DEFERRED | DATA-GAP | Cần DOANH_NGHIEP đã soft-deleted | Yes | SEED-HD-007 |
| TC-HD-231 | FR-II-01 / BR-DATA-04 | DEFERRED | ENV-LIMIT | Race 2 tab CREATE đồng thời cần infra | No | — |
| TC-HD-232 | FR-II-01 / UX | DEFERRED | ENV-LIMIT | Browser back behavior cần focused | No | — |
| TC-HD-233 | FR-II-01 / SPEC-CLARIFY-HD-04 | DEFERRED | SPEC-PENDING | Whitespace trim noi_dung pending BA | No | — |
| TC-HD-234 | FR-II-01 / EC-03 | DEFERRED | ENV-LIMIT | Batch 100 conflict cần concurrent infra | No | — |
| TC-HD-235 | FR-II-01 / SCR-II-01 d4 | DEFERRED | ENV-LIMIT | Concurrent filter load cần infra | No | — |
| TC-HD-236 | FR-II-01 / SM HUY | DEFERRED | DATA-GAP | Cần HD state MOI chưa có PHAN_HOI | Yes | SEED-HD-001 |
| TC-HD-237 | FR-II-01 / Permission CB_PD | DEFERRED | PERM-MULTI | CB_PD CREATE attempt cần re-login cb_pd_tw_01 | No | — |
| TC-HD-238 | FR-II-01 / Permission DN/GV | DEFERRED | PERM-MULTI | DN access HOI_DAP cần re-login dn_01 | No | — |
| TC-HDTK-001 | FR-II-02 / AC #1 | DEFERRED | ENV-LIMIT | Search keyword cần dedicated session | No | — |
| TC-HDTK-002 | FR-II-02 / AC #2 | DEFERRED | ENV-LIMIT | Multi-filter AND test cần dedicated session | No | — |
| TC-HDTK-003 | FR-II-02 / Filter row 15 | DEFERRED | DATA-GAP | Env 0 records TVN_BRIDGE | Yes | SEED-HD-008 |
| TC-HDTK-004 | FR-II-02 / Filter row 15a | DEFERRED | DEV-MISSING | Filter Mức độ broken bởi BUG-HD-001 | No | — |
| TC-HDTK-005 | FR-II-02 / row 18 | DEFERRED | ENV-LIMIT | Reset filter standalone defer | No | — |
| TC-HDTK-010 | FR-II-05 / Tab Đang xử lý | PASS | — | — | — | — |
| TC-HDTK-011 | FR-II-05 / AC #2 | DEFERRED | ENV-LIMIT | Search + filter trong tab cần standalone | No | — |
| TC-HDTK-020 | FR-II-10 / Tab Hoàn thành | DEFERRED | DATA-GAP | Env chỉ 2 HOAN_THANH, cần seed thêm | Yes | SEED-HD-009 |
| TC-HDTK-021 | FR-II-10 / read-only | DEFERRED | DATA-GAP | Env chỉ 2 HOAN_THANH | Yes | SEED-HD-009 |
| TC-HDTK-022 | FR-II-10 / date filter | DEFERRED | DATA-GAP | Env chỉ 2 HOAN_THANH | Yes | SEED-HD-009 |
| TC-HDTK-100 | FR-II-02 / E2 | DEFERRED | ENV-LIMIT | Date range negative defer | No | — |
| TC-HDTK-101 | FR-II-02 / E1 | DEFERRED | ENV-LIMIT | Empty result negative defer | No | — |
| TC-HDTK-102 | FR-II-10 / E3 | DEFERRED | PERM-MULTI | Cross-tenant cần re-login dp_02 | No | — |
| TC-HDTK-200 | FR-II-04 / Inputs #2 | DEFERRED | ENV-LIMIT | Keyword 200 ký boundary defer | No | — |
| TC-HDTK-201 | FR-II-04 / SPEC-CLARIFY-HDTK-02 | DEFERRED | SPEC-PENDING | Keyword 201 ký behavior pending BA | No | — |
| TC-HDTK-202 | FR-II-04 / Pagination | DEFERRED | DATA-GAP | Cần seed ≥150 HD | Yes | SEED-HD-002 |
| TC-HDTK-203 | FR-II-02 / SQL inject | DEFERRED | ENV-LIMIT | SQL inject sanitize defer | No | — |
| TC-HDTK-204 | FR-II-02 / Unicode | DEFERRED | ENV-LIMIT | Unicode tiếng Việt defer | No | — |
| TC-HDTK-205 | FR-II-02 / URL state | DEFERRED | ENV-LIMIT | URL state defer | No | — |
| TC-HDTK-206 | FR-II-02 / vô hiệu bypass | DEFERRED | ENV-LIMIT | URL bypass defer | No | — |
| TC-HDTK-207 | FR-II-02 / boundary | DEFERRED | ENV-LIMIT | Cùng ngày boundary defer | No | — |
| TC-HDTK-208 | FR-II-02 / Filter ALL | DEFERRED | ENV-LIMIT | 5 filter đồng thời defer | No | — |
| TC-HDTK-209 | FR-II-02 / NFC NFD | DEFERRED | SPEC-PENDING | Unicode NFD pending verify SPEC-CLARIFY | No | — |
| TC-TN-002 | FR-II-03 / PHUC_TAP | BLOCKED | DEV-MISSING | Block bởi BUG-HD-001 form thiếu radio | No | — |
| TC-TN-003 | FR-II-03 / Tab Mới | DEFERRED | CHAIN-DEP | Duplicate với file 01 TC-HD-005 | No | — |
| TC-TN-004 | FR-II-03 / Inputs #2 | DEFERRED | DEV-MISSING | Modal Tiếp nhận thiếu textarea ghi_chu | No | — |
| TC-TN-100 | FR-II-03 / E1 | DEFERRED | TOOL-LIMIT | Force PUT API qua DevTools | No | — |
| TC-TN-101 | FR-II-03 / E2 | BLOCKED | ENV-LIMIT | Concurrent xóa giữa chừng cần 2 user | No | — |
| TC-TN-102 | FR-II-03 / EC-01 | BLOCKED | ENV-LIMIT | Concurrent 2 CB tiếp nhận đồng thời | No | — |
| TC-TN-103 | FR-II-03 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-tenant cần re-login dp_02 | No | — |
| TC-TN-104 | FR-II-03 / CB_PD | DEFERRED | PERM-MULTI | CB_PD cần re-login cb_pd_tw_01 | No | — |
| TC-TN-200 | FR-II-03 / BR-SLA-04 | BLOCKED | DATA-GAP | Cần seed DM_NGAY_LE + deadline strategic | Yes | SEED-HD-010 |
| TC-TN-201 | FR-II-03 / ngày lễ | BLOCKED | DATA-GAP | Env không có DM_NGAY_LE seed | Yes | SEED-HD-010 |
| TC-TN-202 | FR-II-03 / Inputs #2 | BLOCKED | DEV-MISSING | Modal thiếu textarea (OBS-FR03-001) | No | — |
| TC-TN-203 | FR-II-03 / Inputs #2 | BLOCKED | DEV-MISSING | Modal thiếu textarea (OBS-FR03-001) | No | — |
| TC-TN-204 | FR-II-03 / FR-II-CROSS-01 | BLOCKED | ENV-LIMIT | Backend cron SLA scheduled 30 phút | No | — |
| TC-TN-205 | FR-II-03 / Missing ID | DEFERRED | ENV-LIMIT | 404 verify standalone defer | No | — |
| TC-TN-206 | FR-II-03 / Same-day | DEFERRED | ENV-LIMIT | Boundary same-day defer | No | — |
| TC-TN-207 | FR-II-03 / ClamAV pending | DEFERRED | ENV-LIMIT | File ClamAV PENDING defer | No | — |
| TC-TN-208 | FR-II-03 / 23:59:59 | DEFERRED | ENV-LIMIT | Boundary timestamp defer | No | — |
| TC-DXL-001 | FR-II-04 / Cập nhật thời hạn | DEFERRED | ENV-LIMIT | Modal Cập nhật thời hạn cần dedicated session | No | — |
| TC-DXL-002 | FR-II-04 / Xem lịch sử | DEFERRED | ENV-LIMIT | Click Accordion lịch sử cần focused | No | — |
| TC-DXL-100 | FR-II-04 / E5 | DEFERRED | ENV-LIMIT | Negative path defer | No | — |
| TC-DXL-101 | FR-II-04 / E6 | DEFERRED | ENV-LIMIT | Negative path defer | No | — |
| TC-DXL-102 | FR-II-04 / E6 | DEFERRED | ENV-LIMIT | Negative path defer | No | — |
| TC-DXL-103 | FR-II-04 / E7 | DEFERRED | ENV-LIMIT | Negative defer | No | — |
| TC-DXL-104 | FR-II-04 / E4 | DEFERRED | ENV-LIMIT | Concurrent infra defer | No | — |
| TC-DXL-110 | FR-II-04 / BR-CALC-04 | BLOCKED | DEV-MISSING | Nút Đổi mức độ MISSING (BUG-HD-001) | No | — |
| TC-DXL-111 | FR-II-04 / reverse | BLOCKED | DEV-MISSING | BUG-HD-001 nút missing | No | — |
| TC-DXL-112 | FR-II-04 / state ngoài | BLOCKED | DEV-MISSING | BUG-HD-001 nút missing | No | — |
| TC-DXL-113 | FR-II-04 / ly_do | BLOCKED | DEV-MISSING | BUG-HD-001 nút missing | No | — |
| TC-DXL-200 | FR-II-04 / E1 filter | DEFERRED | ENV-LIMIT | Filter negative defer | No | — |
| TC-DXL-201 | FR-II-04 / E2 INF | DEFERRED | ENV-LIMIT | Filter negative defer | No | — |
| TC-DXL-202 | FR-II-04 / E3 | DEFERRED | ENV-LIMIT | Filter negative defer | No | — |
| TC-DXL-203 | FR-II-04 / Inputs #2 | DEFERRED | ENV-LIMIT | Boundary date defer | No | — |
| TC-DXL-204 | FR-II-04 / row 26 | DEFERRED | DATA-GAP | Cần seed deadline strategic mức QUA_HAN | Yes | SEED-HD-011 |
| TC-DXL-205 | FR-II-04 / cron | DEFERRED | ENV-LIMIT | Backend cron defer | No | — |
| TC-DXL-206 | FR-II-04 / boundary | DEFERRED | ENV-LIMIT | Boundary edge defer | No | — |
| TC-DXL-207 | FR-II-04 / SPEC-CLARIFY-DXL-04 | DEFERRED | SPEC-PENDING | Lịch sử ≥100 entries UX pending BA | No | — |
| TC-DXL-208 | FR-II-04 / spam | DEFERRED | ENV-LIMIT | Spam đổi mức độ defer | No | — |
| TC-DXL-209 | FR-II-04 / SPEC-CLARIFY-DXL-03 | DEFERRED | SPEC-PENDING | thoi_han_moi 10 năm pending BA | No | — |
| TC-DXL-210 | FR-II-04 / BR-SLA-02 | DEFERRED | DATA-GAP | Cần seed deadline quá 200% | Yes | SEED-HD-011 |
| TC-DXL-211 | FR-II-04 / BR-SLA-03 email | DEFERRED | ENV-LIMIT | Email MailHog verify defer | No | — |
| TC-PC-002 | FR-II-06 / NHT | BLOCKED | DEV-MISSING | Filter linh_vuc broken (OBS-PC-003) | No | — |
| TC-PC-003 | FR-II-06 / sort | BLOCKED | DATA-GAP | Env workload all zero, cần seed workload>0 | Yes | SEED-HD-012 |
| TC-PC-004 | FR-II-06 / Phân công lại | DEFERRED | DATA-GAP | Cần thêm record DANG_XU_LY cùng đơn vị | Yes | SEED-HD-013 |
| TC-PC-010 | FR-II-06 / TC TV | BLOCKED | DATA-GAP | Cần seed TC TV + TVV mapping | Yes | SEED-HD-014 |
| TC-PC-011 | FR-II-06 / Bảng 4c | BLOCKED | CHAIN-DEP | DEPEND on TC-PC-010 (TC TV seed) | Yes | SEED-HD-014 |
| TC-PC-100 | FR-II-06 / E1 | BLOCKED | DATA-GAP | Cần seed TVV trang_thai=VO_HIEU_HOA | Yes | SEED-HD-015 |
| TC-PC-101 | FR-II-06 / E3 | BLOCKED | ENV-LIMIT | Concurrent test infra | No | — |
| TC-PC-102 | FR-II-06 / E4 | BLOCKED | CHAIN-DEP | DEPEND on TC TV seed + TC-XYZ TAM_DUNG | Yes | SEED-HD-014 |
| TC-PC-103 | FR-II-06 / E5 | BLOCKED | TOOL-LIMIT | Force API qua DevTools | No | — |
| TC-PC-104 | FR-II-06 / E6 | BLOCKED | TOOL-LIMIT | Force API qua DevTools | No | — |
| TC-PC-105 | FR-II-06 / E7 | BLOCKED | TOOL-LIMIT | Force API qua DevTools | No | — |
| TC-PC-106 | FR-II-06 / E2 WRN | DEFERRED | DATA-GAP | Partial verified, cần seed workload=15 | Yes | SEED-HD-012 |
| TC-PC-107 | FR-II-06 / CB_PD | DEFERRED | PERM-MULTI | OBS-PC-002 cần re-login cb_pd_tw_01 | No | — |
| TC-PC-108 | FR-II-06 / SPEC-CLARIFY-PC-01 | DEFERRED | SPEC-PENDING | Linh_vuc NULL fallback pending BA | No | — |
| TC-PC-200 | FR-II-06 / LIMIT 10 | DEFERRED | DEV-MISSING | OBS-PC-001 LIMIT 10 broken | No | — |
| TC-PC-201 | FR-II-06 / CB NV bypass | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-202 | FR-II-06 / Empty 4a | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-203 | FR-II-06 / Empty 4c | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-204 | FR-II-06 / thoi_han custom | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-205 | FR-II-06 / BR-AUTH-08 | DEFERRED | PERM-MULTI | Cross-tenant cần re-login dp_01 | No | — |
| TC-PC-206 | FR-II-06 / Notification | DEFERRED | ENV-LIMIT | Email MailHog defer | No | — |
| TC-PC-207 | FR-II-06 / Tab switch | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-208 | FR-II-06 / Data integrity | DEFERRED | DATA-GAP | Cần seed TVV data corruption edge | Yes | SEED-HD-015 |
| TC-PC-209 | FR-II-06 / Race | DEFERRED | ENV-LIMIT | Race concurrent admin TAM_DUNG | No | — |
| TC-PC-210 | FR-II-06 / Rapid-fire | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-211 | FR-II-06 / SPEC-CLARIFY-PC-02 | DEFERRED | SPEC-PENDING | NULL deadline behavior pending BA | No | — |
| TC-PC-212 | FR-II-06 / Modal cleanup | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PC-213 | FR-II-06 / 4 tiêu chí | DEFERRED | DEV-MISSING | Auto-filter chỉ 1/4 implement (BUG-PC-001) | No | — |
| TC-PH-002 | FR-II-07 / Lưu nháp | NEED-RE-VERIFY | UNKNOWN | Click không trigger API session race | No | — |
| TC-PH-003 | FR-II-07 / Auto-save 60s | BLOCKED | ENV-LIMIT | Wait 60s session expire | No | — |
| TC-PH-004 | FR-II-07 / Load draft | BLOCKED | CHAIN-DEP | DEPEND on TC-PH-002 success | No | — |
| TC-PH-005 | FR-II-07 / CHO_PHE_DUYET | NEED-RE-VERIFY | UNKNOWN | Session expired 401 during click | No | — |
| TC-PH-006 | FR-II-07 / F-18 cancel | BLOCKED | CHAIN-DEP | DEPEND on TC-PH-005 | No | — |
| TC-PH-007 | FR-II-07 / Chèn mẫu | BLOCKED | DATA-GAP | Cần seed MAU_PHAN_HOI 3 TW + 2 DP | Yes | SEED-HD-016 |
| TC-PH-008 | FR-II-07 / Chọn mẫu | BLOCKED | CHAIN-DEP | DEPEND TC-PH-007 (mẫu seed) | Yes | SEED-HD-016 |
| TC-PH-010 | FR-II-07 / NHT | BLOCKED | PERM-MULTI | Cần re-login nht_01 | No | — |
| TC-PH-011 | FR-II-07 / NHT khác | BLOCKED | PERM-MULTI | Cần re-login nht_02 | No | — |
| TC-PH-100 | FR-II-07 / E1 | DEFERRED | CHAIN-DEP | DEPEND on Lưu nháp working | No | — |
| TC-PH-101 | FR-II-07 / E2 | DEFERRED | STATE-SEED | Cần record CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PH-102 | FR-II-07 / XSS | DEFERRED | CHAIN-DEP | DEPEND Lưu nháp | No | — |
| TC-PH-103 | FR-II-07 / XSS onclick | DEFERRED | CHAIN-DEP | DEPEND Lưu nháp | No | — |
| TC-PH-104 | FR-II-07 / XSS javascript | DEFERRED | CHAIN-DEP | DEPEND Lưu nháp | No | — |
| TC-PH-200 | FR-II-07 / boundary | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-201 | FR-II-07 / concurrent | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-202 | FR-II-07 / file upload | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-203 | FR-II-07 / SM skip | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-204 | FR-II-07 / CB_PD | DEFERRED | PERM-MULTI | Cần re-login cb_pd_tw_01 | No | — |
| TC-PH-205 | FR-II-07 / Mẫu vô hiệu | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-206 | FR-II-07 / Session expired | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-207 | FR-II-07 / revoke quyền | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-208 | FR-II-07 / Auto-save race | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-209 | FR-II-07 / Page Visibility | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-210 | FR-II-07 / SPEC-CLARIFY-PH-02 | DEFERRED | SPEC-PENDING | Chèn mẫu overwrite/append pending BA | No | — |
| TC-PH-211 | FR-II-07 / Untick | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PH-212 | FR-II-07 / Reload upload | DEFERRED | ENV-LIMIT | Skip env constraint | No | — |
| TC-PD-001 | FR-II-08 / Phê duyệt | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-002 | FR-II-08 / Tab CHO_PD | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-010 | FR-II-08 / Từ chối | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-011 | FR-II-08 / E2 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-012 | FR-II-08 / E2 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-013 | FR-II-08 / E2 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-100 | FR-II-08 / E1 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-101 | FR-II-08 / E3 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-102 | FR-II-08 / CB_NV | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET seed | Yes | SEED-HD-017 |
| TC-PD-020 | FR-II-08 / Công khai | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API Cổng PLQG | Yes | SEED-HD-018 |
| TC-PD-021 | FR-II-08 / EC-04 | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-022 | FR-II-08 / Hủy CK | BLOCKED | STATE-SEED | Cần CONG_KHAI + mock API | Yes | SEED-HD-019 |
| TC-PD-023 | FR-II-08 / E6 | BLOCKED | STATE-SEED | Cần CONG_KHAI + mock API | Yes | SEED-HD-019 |
| TC-PD-024 | FR-II-08 / E7 F-42 | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-025 | FR-II-08 / XSS | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-026 | FR-II-08 / boundary 2000 | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-027 | FR-II-08 / CB_NV | BLOCKED | STATE-SEED | Cần DA_DUYET | Yes | SEED-HD-018 |
| TC-PD-030 | FR-II-08 / Đóng hồ sơ | BLOCKED | STATE-SEED | Cần DA_DUYET scope TW | Yes | SEED-HD-018 |
| TC-PD-031 | FR-II-08 / CB PD path | BLOCKED | STATE-SEED | Cần CONG_KHAI scope ĐP | Yes | SEED-HD-019 |
| TC-PD-032 | FR-II-08 / AC #8 | BLOCKED | STATE-SEED | Cần DA_DUYET 6 tháng cũ | Yes | SEED-HD-018 |
| TC-PD-033 | FR-II-08 / cross-cấp | BLOCKED | STATE-SEED | Cần DA_DUYET scope ĐP | Yes | SEED-HD-018 |
| TC-PD-040 | FR-II-08 / Batch duyệt | BLOCKED | STATE-SEED | Cần ≥3 CHO_PHE_DUYET cùng cấp | Yes | SEED-HD-017 |
| TC-PD-041 | FR-II-08 / Batch >100 | BLOCKED | STATE-SEED | Cần ≥101 CHO_PHE_DUYET | Yes | SEED-HD-017 |
| TC-PD-042 | FR-II-08 / WRN | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET mix scope | Yes | SEED-HD-017 |
| TC-PD-043 | FR-II-08 / ERR-BATCH | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET + concurrent | Yes | SEED-HD-017 |
| TC-PD-050 | FR-II-08 / Batch CK | BLOCKED | STATE-SEED | Cần ≥3 DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-051 | FR-II-08 / cấp lẫn | BLOCKED | STATE-SEED | Cần DA_DUYET mix scope | Yes | SEED-HD-018 |
| TC-PD-052 | FR-II-08 / API fail mix | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-060 | FR-II-09 / Tab Hoàn thành | BLOCKED | DATA-GAP | Env chỉ 2 HOAN_THANH, cần ≥5 | Yes | SEED-HD-009 |
| TC-PD-061 | FR-II-09 / Empty state | BLOCKED | ENV-LIMIT | Đơn vị mới setup defer | No | — |
| TC-PD-062 | FR-II-09 / 404 | BLOCKED | ENV-LIMIT | URL invalid standalone defer | No | — |
| TC-PD-063 | FR-II-08 / EC-01 escalate | BLOCKED | ENV-LIMIT | Backend cron defer | No | — |
| TC-PD-064 | FR-II-08 / SM cycle | BLOCKED | STATE-SEED | Cần DA_DUYET + mock API | Yes | SEED-HD-018 |
| TC-PD-065 | FR-II-08 / Idempotency | BLOCKED | ENV-LIMIT | Backend infra defer | No | — |
| TC-PD-066 | FR-II-08 / Banner HUY | BLOCKED | DATA-GAP | Env 4 HUY có sẵn, cần mở chi tiết | No | — |
| TC-PD-067 | FR-II-08 / Batch lock | BLOCKED | ENV-LIMIT | Concurrent infra | No | — |
| TC-PD-068 | FR-II-08 / SPEC-CLARIFY-PD-08 | BLOCKED | SPEC-PENDING | Draft NULL hiển thị CB PD pending BA | No | — |
| TC-PD-069 | FR-II-08 / Idempotency cycle | BLOCKED | STATE-SEED | Cần cycle CONG_KHAI mock | Yes | SEED-HD-019 |
| TC-PD-070 | FR-II-08 / undo prevent | BLOCKED | STATE-SEED | Cần HOAN_THANH vừa đóng | Yes | SEED-HD-009 |
| TC-PD-071 | FR-II-08 / Batch CK filter | BLOCKED | STATE-SEED | Cần DA_DUYET + CHO_PHE_DUYET | Yes | SEED-HD-018 |
| TC-PD-072 | FR-II-08 / Inputs ảnh | BLOCKED | STATE-SEED | Cần DA_DUYET | Yes | SEED-HD-018 |
| TC-PD-073 | FR-II-09 / cross-tenant | BLOCKED | PERM-MULTI | Cần re-login dp_02 + HOAN_THANH AG | Yes | SEED-HD-009 |
| TC-PD-074 | FR-II-08 / TTL 30s | BLOCKED | ENV-LIMIT | Mock API hang infra | No | — |
| TC-PD-075 | FR-II-08 / Layer 3 sanitize | BLOCKED | STATE-SEED | Cần DA_DUYET + inspect outbound | Yes | SEED-HD-018 |
| TC-PD-076 | FR-II-08 / cross-unit BN | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET scope BN | Yes | SEED-HD-017 |

### 2.11. Hợp đồng TV (FR-14)

> Source: result-hop-dong-tv-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 85 / 57 / 5 / 2

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-HDTV-006 | FR-X.3-01/Excel | BLOCKED | ENV-LIMIT | Export 401 token revoked sau API stress, cần env stabilize | No | — |
| TC-HDTV-014 | FR-X.3-01/E4 | BLOCKED | DEV-MISSING | UI thiếu accordion liên kết VV, session vỡ không xác nhận state | No | — |
| TC-HDTV-021 | FR-X.3-01/SCR-X3-01 | BLOCKED | DATA-GAP | Env không có HĐ KT ≤ NOW+30d, cần seed HĐ ngắn hạn | Yes | SEED-HDTV-001 |
| TC-HDTV-023 | FR-X.3-01/Inputs#3 | BLOCKED | PERM-MULTI | Cần cb_nv_dp_01 login verify ben_a auto, UI textbox BUG-FUNC-001 | No | — |
| TC-HDTV-026 | FR-X.3-01/Inputs#11 | BLOCKED | DEV-MISSING | Form modal thiếu field file_dinh_kem, BUG-FUNC-004 Major SRS:90 | No | — |
| TC-HDTV-028 | FR-X.3-01/Excel+BR-AUTH-08 | BLOCKED | PERM-MULTI | Cần cb_nv_dp_01 test Excel scope, session revoked + rate-limit | No | — |
| TC-HDTV-029 | FR-X.3-01/Excel filter | BLOCKED | ENV-LIMIT | Export endpoint 401 token issue, không test filter được | No | — |
| TC-MTD-001 | FR-X.3-01/Mốc step 5 | BLOCKED | ENV-LIMIT | Click [+Thêm mốc] session token revoke, inline-edit không reach | No | — |
| TC-MTD-002 | FR-X.3-01/Mốc inline | BLOCKED | CHAIN-DEP | Phụ thuộc TC-MTD-001 chưa tạo được mốc | No | — |
| TC-MTD-003 | FR-X.3-01/Mốc xóa | BLOCKED | CHAIN-DEP | Không có evidence trong report, phụ thuộc tạo mốc | No | — |
| TC-MTD-010 | FR-X.3-01/Mốc Inputs#2 | BLOCKED | CHAIN-DEP | ten_moc trống không reach inline-edit, phụ thuộc TC-001 | No | — |
| TC-MTD-011 | FR-X.3-01/Mốc Inputs#3 | BLOCKED | CHAIN-DEP | ngay_du_kien trống không reach, phụ thuộc TC-001 | No | — |
| TC-MTD-020 | FR-X.3-01/Mốc Inputs#5 | BLOCKED | CHAIN-DEP | trang_thai_moc default không tạo được mốc | No | — |
| TC-MTD-021 | FR-X.3-01/ngay_thuc_te | BLOCKED | CHAIN-DEP | ngay_thuc_te < ngay_du_kien không tạo được mốc | No | — |
| TC-MTD-022 | FR-X.3-01/enum invalid | BLOCKED | CHAIN-DEP | enum invalid không submit được do mốc chưa tạo | No | — |
| TC-MTD-023 | FR-X.3-01/JSON order | BLOCKED | CHAIN-DEP | Thứ tự mốc không tạo được, phụ thuộc TC-001 | No | — |
| TC-TTGD-001 | FR-X.3-01/TT step 4-5 | BLOCKED | ENV-LIMIT | Click [+Thêm giai đoạn] token revoke, inline-edit không reached | No | — |
| TC-TTGD-002 | FR-X.3-01/Σ≤giá trị | BLOCKED | CHAIN-DEP | Boundary Σ=gia_tri phụ thuộc TC-001 | No | — |
| TC-TTGD-003 | FR-X.3-01/progress bar | BLOCKED | CHAIN-DEP | Progress bar update phụ thuộc TC-002 | No | — |
| TC-TTGD-010 | FR-X.3-01/E3 | BLOCKED | CHAIN-DEP | Σ>gia_tri ERR-HDTV-03, shape payload chưa biết | No | — |
| TC-TTGD-011 | FR-X.3-01/Inputs#3 | BLOCKED | CHAIN-DEP | so_tien=0 phụ thuộc inline-edit | No | — |
| TC-TTGD-012 | FR-X.3-01/Inputs#2 | BLOCKED | CHAIN-DEP | giai_doan trống phụ thuộc inline-edit | No | — |
| TC-TTGD-020 | FR-X.3-01/progress 100% | BLOCKED | CHAIN-DEP | Progress 100% phụ thuộc tạo GĐ | No | — |
| TC-TTGD-021 | FR-X.3-01/Σ giảm | BLOCKED | CHAIN-DEP | Σ giảm sau xóa GĐ phụ thuộc tạo GĐ | No | — |
| TC-TTGD-022 | FR-X.3-01/A4 merged | BLOCKED | CHAIN-DEP | Sửa gia_tri<Σ phụ thuộc tạo GĐ | No | — |
| TC-TTGD-023 | FR-X.3-01/boundary | BLOCKED | CHAIN-DEP | Σ=gia_tri exact phụ thuộc tạo GĐ | No | — |
| TC-TTGD-024 | FR-X.3-01/partial | BLOCKED | CHAIN-DEP | Progress bar partial phụ thuộc tạo GĐ | No | — |
| TC-LVV-001 | FR-X.3-01/step 6 | BLOCKED | DEV-MISSING | Modal Edit thiếu accordion VV+nút [+Liên kết VV], BUG-LVV-001 Critical | No | — |
| TC-LVV-002 | FR-X.3-01/N:N | BLOCKED | CHAIN-DEP | N:N test phụ thuộc TC-LVV-001 liên kết được | No | — |
| TC-LVV-003 | FR-X.3-01/Bỏ liên kết | BLOCKED | CHAIN-DEP | Bỏ liên kết phụ thuộc accordion VV | No | — |
| TC-LVV-010 | FR-X.3-01/E4 | BLOCKED | DEV-MISSING | Cố Xóa HĐ linked qua UI không thể, token revoke / DELETE lock | No | — |
| TC-LVV-011 | FR-X.3-01/BR-AUTH-08 | BLOCKED | PERM-MULTI | Role cb_nv_dp_01 scope, cần switch role | No | — |
| TC-LVV-020 | FR-X.3-01/idempotent | BLOCKED | CHAIN-DEP | Idempotent re-link phụ thuộc liên kết được | No | — |
| TC-LVV-021 | FR-X.3-01/unlink audit | BLOCKED | DEV-MISSING | Nhật ký accordion thiếu, BUG-AUDIT-001 block | Yes | SEED-HDTV-004 |
| TC-LVV-022 | FR-X.3-01/cascade | BLOCKED | DATA-GAP | Cần VV soft-delete để test cascade hide accordion | Yes | SEED-HDTV-002 |
| TC-LVV-023 | FR-X.3-01/VV back-ref | BLOCKED | CHAIN-DEP | VV detail back-ref to HĐ phụ thuộc liên kết được | No | — |
| TC-LVV-024 | FR-X.3-01/TVV back-ref | BLOCKED | CHAIN-DEP | TVV detail back-ref phụ thuộc liên kết được | No | — |
| TC-LVV-025 | FR-X.3-01/N:N many | BLOCKED | SPEC-PENDING | Scope đơn vị N:N SPEC-CLARIFY pending BA | No | — |
| TC-HDTK-003 | FR-X.3-02/AC#3 | BLOCKED | DATA-GAP | All HĐ có BĐ cùng range 05-06/2026, cần HĐ ngày đa dạng | Yes | SEED-HDTV-003 |
| TC-HDTK-010 | FR-X.3-02/E1 | BLOCKED | DEV-MISSING | Date picker UI không block input ngày sai thứ tự, chưa verify | No | — |
| TC-HDTK-020 | FR-X.3-02/BR-AUTH-08 | BLOCKED | PERM-MULTI | cb_nv_dp_01 login test BR-AUTH-08, switch role rate-limit | No | — |
| TC-HDTK-021 | FR-X.3-02/AND logic | BLOCKED | CHAIN-DEP | AND logic phụ thuộc TVV filter BUG-HDTK-001 | No | — |
| TC-HDTK-022 | FR-X.3-02/BR-DATA-07 | BLOCKED | DATA-GAP | Cần ≥21 record TW test page 2 boundary, env chỉ 6 | Yes | SEED-HDTV-005 |
| TC-HDTK-025 | FR-X.3-02/Unicode | BLOCKED | DATA-GAP | Không có HĐ tên Unicode dấu Việt test collation rule | Yes | SEED-HDTV-006 |
| TC-PERM-002 | Permission/CB_PD_TW | BLOCKED | PERM-MULTI | Switch role rate-limit 429 trên /auth/login | No | — |
| TC-PERM-003 | Permission/QTHT | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-010 | Permission/NHT | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-011 | Permission/TVV | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-012 | Permission/CG | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-013 | Permission/DN | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-014 | Permission/CB_PD CRUD | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-015 | Permission/cross-tenant | BLOCKED | PERM-MULTI | Switch role rate-limit 429 | No | — |
| TC-PERM-020 | Permission/GV | BLOCKED | PERM-MULTI | Rate-limit + GV role chưa rõ có account | No | — |
| TC-PERM-021 | Permission/cross-DP | BLOCKED | PERM-MULTI | Rate-limit DP horizontal isolation | No | — |
| TC-PERM-022 | Permission/NHT embedded | BLOCKED | PERM-MULTI | Rate-limit NHT embedded drawer | No | — |
| TC-PERM-023 | Permission/CB_NV_BN | BLOCKED | PERM-MULTI | Rate-limit CB_NV_BN scope | No | — |
| TC-PERM-024 | Permission/CB_PD_BN | BLOCKED | PERM-MULTI | Rate-limit CB_PD_BN | No | — |
| TC-PERM-025 | Permission/CB_PD_DP | BLOCKED | PERM-MULTI | Rate-limit CB_PD_DP | No | — |
| TC-PERM-026 | Permission/Excel block | BLOCKED | ENV-LIMIT | Rate-limit + GV role chưa rõ account | No | — |

### 2.12. QTHT (FR-10)

> Source: result-QTHT-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 714 / 599 / 11 / 0

> Lưu ý: 308 NOT-EXECUTED chủ yếu do report dùng ID rút gọn không match ID gốc test-case (ENV-LIMIT mapping + UNKNOWN khi report missing folder). 125 SKIP đa số là "Mutation create/update/delete tránh pollute env" → ENV-LIMIT policy.

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-CH-SLA-001..043 (27 TC) | FR-VIII-10 + BR-SLA | NOT-EXECUTED | ENV-LIMIT | Report dùng ID rút gọn TC-SLA-001/002 (5 orphan), không match ID gốc TC-CH-SLA | No | — |
| TC-CH-PC-001..003 (3 TC) | CAUHINH-01 + entity bỏ | N/A | OUT-OF-SCOPE | BA Q11 chốt 2026-05-07 bỏ FR-II-NEW-01 + entity CAU_HINH_PHAN_CONG | No | — |
| TC-CH-MPH-001..069 (41 TC) | FR-II-NEW-02 + BR | NOT-EXECUTED | ENV-LIMIT | Report 6 orphan IDs TC-MPH-001/CRUD-Add/Search không match TC-CH-MPH gốc | No | — |
| TC-CH-QT-001..032 (12 TC) | line 1673-1697 | BLOCKED | DEV-MISSING | Tab Quy trình hỗ trợ KHÔNG TỒN TẠI — feature not implemented (BUG-QUYTRINH-001 High) | No | — |
| TC-CH-NL-001..051 (22 TC) | FR-VIII-29 | NOT-EXECUTED | ENV-LIMIT | Report 6 orphan IDs TC-NL-001/CRUD/CAL/IMP/BONUS/INT-01 không match TC-CH-NL gốc | No | — |
| TC-CH-PERM-001..043 (20 TC) | line 1685-1693 + BR-AUTH | NOT-EXECUTED | UNKNOWN | Chưa có Phase B execution report (folder report-06 MISSING) | No | — |
| TC-LV-002 | FR-VIII-01 / BR-DATA-07 | BLOCKED | DATA-GAP | Env 10 record, cần 21+ test pagination size 20 | Yes | SEED-QTHT-001 |
| TC-LV-003 | line 1460 | BLOCKED | DATA-GAP | Không record có mo_ta >100 ký tự để test truncate | Yes | SEED-QTHT-001 |
| TC-LV-005 | BR-DATA-07 | BLOCKED | DATA-GAP | Cần ≥150 record test boundary 100 rows/page | Yes | SEED-QTHT-001 |
| TC-LV-006 | line 86 | PARTIAL | DATA-GAP | Sort thu_tu primary verified; secondary ten ASC cần 3 record cùng thu_tu | Yes | SEED-QTHT-001 |
| TC-LV-007 | SCR-VIII-01 line 1462 | BLOCKED | DATA-GAP | Không thể clear hết 10 seed record để test empty state | No | — |
| TC-LV-010, 014, 015, 017 | FR-VIII-01 + ERR-DM | BLOCKED | CHAIN-DEP | Cascade BUG-DM-001 enum whitelist LINH_VUC_PL khóa CREATE | No | — |
| TC-LV-011 | E4 | PARTIAL | DEV-MISSING | BE không trả ERR-DM-02 nguyên văn, generic 422 text deviation | No | — |
| TC-LV-020 | line 107 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-002: ma field disabled trong modal Edit | No | — |
| TC-LV-024, 031, EDGE-004 | E6 + BR-DATA-01 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-003 DELETE 500 — không thể soft delete | No | — |
| TC-LV-026 | SPEC-CLARIFY-DM-28 | DEFERRED | ENV-LIMIT | Concurrent edit cần 2 session — defer batch | No | — |
| TC-LV-029, 030 | line 200 + BR-AUTH | BLOCKED | CHAIN-DEP | Cascade BUG-DM-003 DELETE 500 | No | — |
| TC-LV-033 | BR-DATA-05 | DEFERRED | CHAIN-DEP | Cross-ref audit log W1.1 — defer batch | No | — |
| TC-LV-041 | BR-EC-13 boundary | PARTIAL | DEV-MISSING | FE không có maxlength=200; BE accept 201 không truncate (SPEC-CLARIFY-DM-NEW-06) | No | — |
| TC-LV-046, 047 | E1 + E2 BR-AUTH-06 | DEFERRED | PERM-MULTI | CB_NV_TW reject 403 defer batch + Session 30min idle không khả thi | No | — |
| TC-LV-EDGE-001, EDGE-002, EDGE-003, EDGE-007, EDGE-008 | E3 + charset + DM-20 + BR-DATA-07 + line 86 | BLOCKED | CHAIN-DEP | Race CREATE + Unicode + Whitespace + Pagination 21 + Sort secondary — chặn bởi BUG-DM-001 hoặc thiếu seed | Yes | SEED-QTHT-001 |
| TC-LV-EDGE-005 | BR-EC-13 | DEFERRED | CHAIN-DEP | XSS in mo_ta UPDATE — sanitize verified consistent qua TC-LV-039 | No | — |
| TC-LV-FILL-003 | BR-DATA-03 + BR-DATA-05 | DEFERRED | CHAIN-DEP | Cross-ref Nhật ký HT W1.1 audit log — defer batch | No | — |
| TC-LH-003 | E3 | PARTIAL | DEV-MISSING | Duplicate POST 409 OK nhưng UI silent (không hiện error message) | No | — |
| TC-LDN-002 | UC105 line 396-399 | FAIL | DEV-MISSING | Modal generic 6 fields — MISSING tieu_chi_doanh_thu / tieu_chi_lao_dong (BUG-DM-004) | No | — |
| TC-LDN-003, 004, 005 | UC105 | DEFERRED | CHAIN-DEP | Cascade BUG-DM-004 — modal incomplete | No | — |
| TC-HSHT-002 | UC106 line 403-419 | FAIL | DEV-MISSING | Modal generic — MISSING thanh_phan_bat_buoc/thanh_phan_tuy_chon JSON (BUG-DM-005) | No | — |
| TC-HSHT-003, 004, 005 | UC106 | DEFERRED | CHAIN-DEP | Cascade BUG-DM-005 | No | — |
| TC-HSTT-002 | UC107 line 422-436 | FAIL | DEV-MISSING | Modal MISSING thanh_phan_ho_so JSON (BUG-DM-005 pattern) | No | — |
| TC-HSTT-003, 004, 005 | UC107 | DEFERRED | CHAIN-DEP | Cascade BUG-DM-005 | No | — |
| TC-LTK-001 | UC111 line 591 | PASS-DEVIATE | DATA-GAP | List 6 record (vs spec 11) | Yes | SEED-QTHT-002 |
| TC-LTK-003 | E3 | PARTIAL | DEV-MISSING | UI silent fail trên duplicate (same TC-LH-003) | No | — |
| TC-LHTN-002..005, TC-KTN-002..005 (8 TC) | UC116/UC117 | DEFERRED | UNKNOWN | Modal layout match TPL — defer to dev test (mass-defer pattern) | No | — |
| TC-CT-SM-002 | UC101 line 271-280 | FAIL | DEV-MISSING | Modal MISSING ngay_bat_dau/ngay_ket_thuc/don_vi_chu_tri (BUG-DM-006) | No | — |
| TC-CT-SM-003, 004, 005 | UC101 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-006 + DM empty không seed được | Yes | SEED-QTHT-003 |
| TC-TT-SM-002 | UC102 | FAIL | DEV-MISSING | Modal MISSING mau HEX color picker + thu_tu enforcement (BUG-DM-007) | No | — |
| TC-TT-SM-003, 004, 005 | UC102 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-007 | No | — |
| TC-TCCP-SM-002 | UC110 line 553-571 | FAIL | DEV-MISSING | Modal show UC109 fields thay vì UC110 (quy_mo_dn/muc_chi_phi/ty_le) — BUG-DM-008 Critical | No | — |
| TC-TCCP-SM-003, 004, 005 | UC110 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-008 | No | — |
| TC-CQDV-001..005 (5 TC) | BR-AUTH-02 + line 1476 | FAIL | DEV-MISSING | Modal không có cap enum + loai_don_vi + tree control — BUG-DM-009 UC103 implementation gap | No | — |
| TC-CQDV-006..032 + EDGE-001..003 + FILL-001..003 (33 TC) | BR-AUTH-02 + ERR-DV | BLOCKED | DEV-MISSING | UC103 Cơ quan ĐV implementation gap — toàn bộ CRUD/SM/Edge không test được | No | — |
| TC-TCHQ-007..018, EDGE-001/002 (14 TC) | UC109 line 519-549 | NOT-EXECUTED | ENV-LIMIT | Report dùng TC-DG-HQ-001..024 không match TC-TCHQ gốc | No | — |
| TC-TCHQ-010 | E2 line 549 | PARTIAL | SPEC-PENDING | BR-CALC-04 enforce mode unclear — BE save dù WRN — cần BA/Architect | No | — |
| TC-TCHQ-011 | E2 | PARTIAL | DEV-MISSING | Column TRỌNG SỐ không hiện trên list (column THỨ TỰ thay) | No | — |
| TC-TCHQ-FILL-001, 002, 003 | line 532-534 | BLOCKED | ENV-LIMIT | Need >2 sessions concurrency + multiple weight scenarios | No | — |
| TC-TCHQ-FILL-004 | line 541-543 | DEFERRED | PERM-MULTI | Audit cross-ref + login switch B10 | No | — |
| TC-TCCP-002, 003, 004, 005 | UC110 | FAIL | DEV-MISSING | Modal hiện UC109 fields thay UC110 — BUG-DM-008 (deep duplicate) | No | — |
| TC-TCCP-006..015 + EDGE-001/002 + FILL-001/002 (14 TC) | UC110 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-008 — toàn bộ UC110 NĐ18/2026 không thể test | No | — |
| TC-CT-002, 003, 004 | UC101 | FAIL | DEV-MISSING | Modal MISSING ngay_bat_dau/ket_thuc/don_vi_chu_tri (BUG-DM-006) | No | — |
| TC-CT-005..010 + EDGE-001 (7 TC) | UC101 + BR-CALC-03 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-006 — date validation + don_vi lookup không test được | No | — |
| TC-TT-002, 003, 004 | UC102 | FAIL | DEV-MISSING | Modal MISSING mau HEX (BUG-DM-007) + thu_tu enforcement | No | — |
| TC-TT-005..010 + EDGE-001 (7 TC) | UC102 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-007 — badge cascade + delete + WRN không test | No | — |
| TC-LDN-DEEP-002, 003, 004 | UC105 line 393-396 | FAIL | DEV-MISSING | Modal MISSING tieu_chi_doanh_thu/lao_dong (BUG-DM-004) + seed sai SRS + dirty residue | No | — |
| TC-LDN-DEEP-005..010 (6 TC) | UC105 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-004 — NĐ39/2018 thresholds không test | No | — |
| TC-HS-002, 003 | UC106 | FAIL | DEV-MISSING | Modal HSHT MISSING JSON repeater (BUG-DM-005) | No | — |
| TC-HS-004..008 (5 TC) | UC106 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-005 JSON repeater | No | — |
| TC-HS-010, 011 | UC107 | FAIL | DEV-MISSING | Modal HSTT MISSING JSON repeater (BUG-DM-005) | No | — |
| TC-HS-012, 013, 014, 015 + EDGE-001 (5 TC) | UC107 | BLOCKED | CHAIN-DEP | Cascade BUG-DM-005 | No | — |
| TC-PERM-005, 006, 007 | E1 + BR-AUTH-01 | BLOCKED | PERM-MULTI | Cần login switch cb_nv_tw_01 / cb_pd_tw_01 verify ERR-AUTH-01 | No | — |
| TC-PERM-009..015 (7 TC) | BR-AUTH-01 Tier 2 | DEFERRED | PERM-MULTI | Cross-tenant + Tier 2 user — defer batch | No | — |
| TC-NK-101..144 (33 TC) | FR-VIII-28 | NOT-EXECUTED | ENV-LIMIT | Report dùng TC-NKHT-001..046 + TC-NK-V31-01..06 không match TC-NK gốc | No | — |
| TC-NK-EXP-001..012 (12 TC) | FR-VIII-28 step 6 | NOT-EXECUTED | UNKNOWN | Không có Phase B execution report cho file 02; cross-ref 1 TC trong report file 01 | No | — |
| TC-NK-PERM-001..009 (9 TC) | BR-AUTH-01 + AC | NOT-EXECUTED | UNKNOWN | Không có Phase B execution report cho file 03 | No | — |
| TC-VT-102..119 + 124..136 (23 TC) | FR-VIII-14 + ERR-VT + BR-EC-13 | SKIP | ENV-LIMIT | Mutation create/update/delete + boundary + security — tránh pollute env | No | — |
| TC-VT-123 | ERR-VT-02 | PARTIAL | DEV-MISSING | DELETE role có TK gán → 409 OK nhưng UI silent (BUG-VT-001) | No | — |
| TC-VT-137 | A6 fill | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-VT-138 | A6 fill cap field | N/A | OUT-OF-SCOPE | App lock system roles icon — spec không có flag is_system → OBS-VT-LOCK | No | — |
| TC-TK-102 | SCR-VIII-03 #15 | PARTIAL | DATA-GAP | Tab Tạm khóa empty — env không có TK TAM_KHOA seed | Yes | SEED-QTHT-004 |
| TC-TK-103..114 (12 TC) | SCR-VIII-03 search/filter | SKIP | ENV-LIMIT | Search/filter UI present, không test full flow | No | — |
| TC-TK-115..119 (5 TC) | FR-VIII-15 AC2 | SKIP | ENV-LIMIT | Mutation create/update — tránh pollute env | No | — |
| TC-TK-130..142 (13 TC) | SM-T1..T12 | SKIP | STATE-SEED | Lifecycle SM transitions — cần seed cho mỗi state + clock-mock 7/30 ngày | Yes | SEED-QTHT-005 |
| TC-TK-150..156 (7 TC) | ERR-TK-01..04 + boundary | SKIP/PARTIAL | ENV-LIMIT | Mutation security/validation — tránh pollute env. TC-154/155/156 PARTIAL validation generic | No | — |
| TC-TK-157..170 (8 TC) | input boundary + edge | SKIP | ENV-LIMIT | Mutation boundary + edge cases | No | — |
| TC-TK-180..198 (16 TC) | BR-AUTH-08 + BR-EC-13 + BR-DATA-05 + SM | SKIP | ENV-LIMIT | Mutation cross-tenant + sanitize + audit + race + batch — tránh pollute | No | — |
| TC-TK-199 | BR-DATA-03 Codex R2 | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-TK-V31-01 (mapped) | self-reg legacy | N/A | OUT-OF-SCOPE | Cần real DN self-reg flow — defer | No | — |
| TC-TK-V31-02 (mapped) | mutation phân quyền | N/A | STATE-SEED | Cần TK CHO_PHAN_QUYEN seed | Yes | SEED-QTHT-006 |
| TC-PQDL-101 | FR-VIII-16 AC1 | PARTIAL | DEV-MISSING | Spec ghi 3 cấp đệ quy "TW→BN→ĐP" — app render 2 cấp (v3.1 BR-AUTH-02). Spec TC outdated | No | — |
| TC-PQDL-103..107 (5 TC) | FR-VIII-16 AC2 + cascade | SKIP | ENV-LIMIT | Mutation check/uncheck + tag remove + transaction — tránh pollute | No | — |
| TC-PQDL-120..125 (6 TC) | ERR-PQ-01 + BR-AUTH-03 | SKIP | PERM-MULTI | Permission verify cross-role — cần multi-login | No | — |
| TC-PQDL-131..136 (6 TC) | A4 cache/cascade/audit | SKIP | ENV-LIMIT | Save mutation transaction + cache invalidation | No | — |
| TC-PQDL-135 | A4 entity_type | PARTIAL | DEV-MISSING | Spec 3 cấp đệ quy, app 2 cấp (v3.1 BR-AUTH-02) | No | — |
| TC-PQDL-137, 138 | A6 fill | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-PQCN-101 | FR-VIII-17 AC1 | FAIL | DEV-MISSING | App dùng flat fine-grained 309 checkbox by 15 module, KHÔNG phải ma trận 6 cột (BUG-PQCN-001) | No | — |
| TC-PQCN-102..107 (6 TC) | FR-VIII-17 + cascade | SKIP | DEV-MISSING | Mutation cha-con — design khác spec, không có "cha menu" UI | No | — |
| TC-PQCN-108 | A6 fill 16 module | N/A | OUT-OF-SCOPE | Không có dependency Xem/Thêm trong fine-grained design | No | — |
| TC-PQCN-120..136 (8 TC) | ERR-PQ-02 + A4 | SKIP | ENV-LIMIT | Save mutation + race + cascade + audit | No | — |
| TC-PQCN-137, 138 | A4 + A6 fill | NOT-EXECUTED | ENV-LIMIT | Không tìm thấy ID trong report | No | — |
| TC-PWD-102, 103 | FR-VIII-26 AC1/AC2 | SKIP | ENV-LIMIT | Workflow kích hoạt TVV/NHT lần đầu — cần real email link click + MailHog | No | — |
| TC-PWD-104 | step 5-9 | PARTIAL | ENV-LIMIT | Page UI confirm message ✅, full reset cần real email link | No | — |
| TC-PWD-105, 106 | step 11 SM-T2/same | SKIP | STATE-SEED | Self-reg DN cũ CHO_PHAN_QUYEN + token vĩnh viễn — cần seed + clock-mock | Yes | SEED-QTHT-006 |
| TC-PWD-121, 122 | ERR-PWD-02 | SKIP | STATE-SEED | TK TAM_KHOA/VO_HIEU_HOA seed | Yes | SEED-QTHT-007 |
| TC-PWD-123..128 (6 TC) | ERR-PWD-03..06 | SKIP | ENV-LIMIT | Mock clock 30 phút expiry + form đặt MK + real link click | No | — |
| TC-PWD-129..143 (15 TC) | A4 token/regex/SM trigger | SKIP | ENV-LIMIT | Token security + rate limit + SMTP fail + SM-TVV/NHT trigger | No | — |
| TC-PWD-144..150 (7 TC) | SPEC-CLARIFY + A4 + A6 + audit | SKIP/NOT-EXECUTED | ENV-LIMIT | Spam rate-limit + token reuse + sanitize + audit log + link format | No | — |
| TC-PWD-151, 152 | BR-EC-13 boundary Codex R2 | NOT-EXECUTED | ENV-LIMIT | Email 200/201 ký tự boundary — không tìm thấy ID | No | — |
| TC-TKPQ-PERM-001..051 (21 TC) | BR-AUTH-01 + BR-DATA-05 + AC | NOT-EXECUTED | UNKNOWN | Chưa có Phase B execution report cho file 06-permission-matrix | No | — |
| TC-IDOR-VT-001..PERM-006 (16 TC) | BR-AUTH-01 + ERR-PQ + SM guard | NOT-EXECUTED | OUT-OF-SCOPE | Security/IDOR suite tách riêng — security team chạy, không trong B-block Phase B | No | — |
| TC-REG-101..245 (80 TC) | FR-VIII-22 UC120 | NOT-EXECUTED | UNKNOWN | Không có folder report-12-self-reg/Tcs-report theo template strict; Phase B report ở sibling test-cases dir | No | — |

### 2.13. Quản lý DN (FR-07)

> Source: result-quan-ly-doanh-nghiep-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 183 (Summary) / 193 (rows thực tế) / 171 / 10 / 0

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-DN-UI-02 | SCR-V.III-01 / Filter bar 6 trường | PARTIAL | DEV-MISSING | UI Lĩnh vực KD là TEXTBOX (BUG-DN-FUNC-001), thêm field "Ngành nghề" extra không trong SRS | No | — |
| TC-DN-UI-03 | SCR-V.III-01 / Table 8 cột | PARTIAL | DEV-MISSING | Table thiếu checkbox per row (BUG-DN-FUNC-002), thêm cột "Ngành nghề" extra | No | — |
| TC-DN-UI-05 | SCR-V.III-02 / Tab Thông tin 28 trường | PARTIAL | DEV-MISSING | Form MISSING "File đính kèm" + "Mã DN" readonly (BUG-DN-FUNC-003 + 004) | No | — |
| TC-DN-003 | FR-V.III-01 / ERR-DN-02 | PARTIAL | UNKNOWN | NGUYÊN VĂN error message drift ("trong hệ thống" vs SRS) | No | — |
| TC-DN-004 | FR-V.III-01 / WRN-DN-01 quy mô | BLOCKED | ENV-LIMIT | Auto-suggest quy mô interaction chưa test, defer batch | No | — |
| TC-DN-005 | FR-V.III-01 / Auto-suggest quy mô | BLOCKED | ENV-LIMIT | Quy mô auto-fill 4 tier — defer batch | No | — |
| TC-DN-006 | BR-CALC-05 / Quy mô SIEU_NHO | BLOCKED | ENV-LIMIT | Quy mô auto-fill — defer batch | No | — |
| TC-DN-007 | BR-CALC-05 / Quy mô NHO | BLOCKED | ENV-LIMIT | Quy mô auto-fill — defer batch | No | — |
| TC-DN-008 | BR-CALC-05 / Quy mô VUA | BLOCKED | ENV-LIMIT | Quy mô auto-fill — defer batch | No | — |
| TC-DN-009 | FR-V.III-01 / Email format | BLOCKED | ENV-LIMIT | Email format invalid quick test possible — defer | No | — |
| TC-DN-010 | FR-V.III-01 / la_nu_lam_chu | BLOCKED | ENV-LIMIT | Toggle checkbox quick — defer | No | — |
| TC-DN-011 | FR-V.III-01 / so_lao_dong_nu CHECK | BLOCKED | ENV-LIMIT | Form không thấy CHECK constraint client-side — defer | No | — |
| TC-DN-012 | FR-V.III-01 / so_lao_dong_khuyet_tat | BLOCKED | ENV-LIMIT | Tương tự CHECK — defer | No | — |
| TC-DN-013 | FR-V.III-01 / Tổng nguồn vốn ≥0 | BLOCKED | ENV-LIMIT | spinbutton min=0 block tự động — defer | No | — |
| TC-DN-014 | FR-V.III-01 / Multi-select linh_vuc_kd | FAIL | DEV-MISSING | UI Lĩnh vực KD TEXTBOX, không multi-select picker (BUG-DN-FUNC-001) | No | — |
| TC-DN-015 | FR-V.III-01 / DOANH_NGHIEP_LINH_VUC UNIQUE | FAIL | DEV-MISSING | Cùng lý do TC-014 (BUG-DN-FUNC-001) | No | — |
| TC-DN-015b | Codex P0-003 / Remove linh_vuc | FAIL | DEV-MISSING | Untick LV — không có UI multi-select (BUG-DN-FUNC-001) | No | — |
| TC-DN-015c | Codex P0-003 / Cascade soft-delete | DEFERRED | DATA-GAP | Cần admin DELETE thật + verify junction soft-delete | Yes | SEED-DN-001 |
| TC-DN-016 | FR-V.III-01 / File đính kèm upload | FAIL | DEV-MISSING | Form KHÔNG có "File đính kèm" upload field (BUG-DN-FUNC-003) | No | — |
| TC-DN-017 | FR-V.III-01 / DOANH_NGHIEP.email | DEFERRED | CHAIN-DEP | Cross-FR-VIII chuyên trang DN tự đăng ký | No | — |
| TC-DN-019 | A6-fill BR-DATA-03 / Common fields | BLOCKED | ENV-LIMIT | DevTools fetch deeper, defer | No | — |
| TC-DN-019b | A6-fill / la_nu_lam_chu badge | BLOCKED | ENV-LIMIT | Cần check list visual indicator — defer | No | — |
| TC-DN-101 | FR-V.III-01 / Delete happy | BLOCKED | DATA-GAP | Cần seed DN test riêng để xóa | Yes | SEED-DN-002 |
| TC-DN-102 | FR-V.III-01 / ERR-DN-03 | DEFERRED | STATE-SEED | Cần DN có VV active để click Delete (DN-BCT-001 có 3 VV) | Yes | SEED-DN-003 |
| TC-DN-103 | BR-DATA-01 / Soft delete | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 Nhật ký HT verify AUDIT_LOG | No | — |
| TC-DN-104 | FR-V.III-01 / Cancel delete | BLOCKED | ENV-LIMIT | Quick test — defer | No | — |
| TC-DN-105 | FR-V.III-01 / Delete DN có VV HOAN_THANH | DEFERRED | STATE-SEED | Env không có VV state HOAN_THANH cho DN | Yes | SEED-DN-004 |
| TC-DN-201 | FR-V.III-01 / View detail readonly | PARTIAL | DEV-MISSING | Form EDITABLE khi xem chi tiết, không readonly (BUG-DN-FUNC-006) | No | — |
| TC-DN-202 | FR-V.III-01 / View 404 | BLOCKED | ENV-LIMIT | URL DN-NOT-EXIST tamper quick — defer | No | — |
| TC-DN-203 | BR-AUTH-08 / View cross-tenant | DEFERRED | PERM-MULTI | cb_nv_dp_HN_01 cross-tenant — B6 task | No | — |
| TC-DN-301 | EDGE-A4-a / Concurrency Edit | DEFERRED | ENV-LIMIT | Cần 2 user concurrent — defer | No | — |
| TC-DN-302 | EDGE-A4-b / Unicode tên DN | BLOCKED | ENV-LIMIT | Quick test possible — defer | No | — |
| TC-DN-303 | EDGE-A4-c / Whitespace trim | BLOCKED | ENV-LIMIT | Quick test — defer | No | — |
| TC-DN-304 | EDGE-A4-d / XSS ten_doanh_nghiep | BLOCKED | ENV-LIMIT | Quick test XSS — defer | No | — |
| TC-DN-305 | EDGE-A4-e / SQL injection MST | BLOCKED | ENV-LIMIT | Quick test — defer | No | — |
| TC-DN-306 | EDGE-A4-f / MST 10 chữ số | BLOCKED | ENV-LIMIT | Quick test format — defer | No | — |
| TC-DN-307 | EDGE-A4-g / File 0-byte upload | FAIL | DEV-MISSING | Form không có upload field (BUG-DN-FUNC-003) | No | — |
| TC-DN-308 | EDGE-A4-h / Race CREATE same MST | DEFERRED | ENV-LIMIT | Concurrent test — defer | No | — |
| TC-DN-309 | EDGE-A4-i / Soft-deleted DN restore | DEFERRED | DATA-GAP | Admin tool needed để restore — defer | Yes | SEED-DN-001 |
| TC-DN-TK-UI-01 | FR-V.III-02 / 6 filter components | PARTIAL | DEV-MISSING | Filter bar 7 fields (extra Ngành nghề) + 3 nút action vs SRS | No | — |
| TC-DN-TK-UI-02 | FR-V.III-02 / linh_vuc multi-select | FAIL | DEV-MISSING | Lĩnh vực KD TEXTBOX vs SRS multi-select (BUG-DN-FUNC-001) | No | — |
| TC-DN-TK-002 | FR-V.III-02 / Search by MST | BLOCKED | ENV-LIMIT | MST search quick test — defer | No | — |
| TC-DN-TK-003 | FR-V.III-02 / Filter quy_mo | BLOCKED | DATA-GAP | Cần ≥3 DN SIEU_NHO + 2 NHO + 1 VUA | Yes | SEED-DN-005 |
| TC-DN-TK-004 | FR-V.III-02 / Filter tinh_thanh | BLOCKED | DATA-GAP | Cần DN đa tỉnh để filter | Yes | SEED-DN-005 |
| TC-DN-TK-005 | FR-V.III-02 / Filter linh_vuc multi | FAIL | DEV-MISSING | UI không có multi-select (BUG-DN-FUNC-001) | No | — |
| TC-DN-TK-006 | FR-V.III-02 / Filter ngày | BLOCKED | DATA-GAP | Cần DN có VV ngày khác nhau để filter range | Yes | SEED-DN-005 |
| TC-DN-TK-007 | FR-V.III-02 / E1 INF-DN-TK-01 | BLOCKED | ENV-LIMIT | 0 result quick — defer | No | — |
| TC-DN-TK-101 | FR-V.III-02 / AC4 AND multi-filter | BLOCKED | DATA-GAP | Cần data mixed cho 3 filter combine | Yes | SEED-DN-005 |
| TC-DN-TK-102 | FR-V.III-02 / Combine 5 filter | BLOCKED | DATA-GAP | Cần data đa dạng cho 5 filter | Yes | SEED-DN-005 |
| TC-DN-TK-202 | BR-DATA-07 / Page 2 | BLOCKED | DATA-GAP | Cần ≥21 DN | Yes | SEED-DN-006 |
| TC-DN-TK-203 | BR-DATA-07 / Max 100/page | BLOCKED | DATA-GAP | Cần ≥101 DN | Yes | SEED-DN-006 |
| TC-DN-TK-204 | BR-DATA-07 / Sort default | PARTIAL | DATA-GAP | Sort verified implied, cần timestamp explicit | No | — |
| TC-DN-TK-302 | FR-V.III-01 Excel / ERR-DN-04 10K | BLOCKED | DATA-GAP | Cần >10K data — cannot seed runtime | Yes | SEED-DN-006 |
| TC-DN-TK-303 | FR-V.III-01 / Export 0 record | BLOCKED | ENV-LIMIT | Export 0 record quick test — defer | No | — |
| TC-DN-TK-304 | FR-V.III-01 / Export 9999 | BLOCKED | DATA-GAP | Cần 9999 DN — cannot seed | Yes | SEED-DN-006 |
| TC-DN-TK-305 | FR-V.III-01 / Export 10000 | BLOCKED | DATA-GAP | Cần 10000 DN — cannot seed | Yes | SEED-DN-006 |
| TC-DN-TK-306 | FR-V.III-01 / Export 10001 | BLOCKED | DATA-GAP | Cần 10001 DN — cannot seed | Yes | SEED-DN-006 |
| TC-DN-TK-401 | FR-V.III-02 / URL param persist | BLOCKED | ENV-LIMIT | URL param tamper quick — defer | No | — |
| TC-DN-TK-402 | FR-V.III-02 / Back button preserve | BLOCKED | ENV-LIMIT | Browser back quick — defer | No | — |
| TC-DN-TK-501..507 (7 TC) | EDGE-A4-j..p | DEFERRED | UNKNOWN | Không có evidence trong report — gộp range | No | — |
| TC-HSPL-UI-01 | SCR-V.III-02 Tab 2 / Table 8 cột | PARTIAL | DEV-MISSING | Table extra "Số/Ký hiệu" không trong SRS — OBS-DN-004 | No | — |
| TC-HSPL-UI-02 | FR-X.1-04 / Form 11 trường | FAIL | DEV-MISSING | Modal form thiếu 2 fields: linh_vuc_id + file_dinh_kem (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-001..005 (5 TC) | FR-X.1-04 / Create 5 loại | BLOCKED | DEV-MISSING | Form thiếu fields, không seed được (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-006 | FR-X.1-04 / ERR-HSPL-01 | BLOCKED | ENV-LIMIT | Có thể test — defer quick | No | — |
| TC-HSPL-007 | FR-X.1-04 / ERR-HSPL-05 | BLOCKED | ENV-LIMIT | DevTools tamper — defer | No | — |
| TC-HSPL-008 | FR-X.1-04 / ten_ho_so 500 char | BLOCKED | ENV-LIMIT | Defer boundary | No | — |
| TC-HSPL-009 | FR-X.1-04 / ten_ho_so 501 over | BLOCKED | ENV-LIMIT | Defer | No | — |
| TC-HSPL-008b | A6-fill ERR-HSPL-02 / DN soft-deleted | BLOCKED | DATA-GAP | Cần soft-delete DN race condition | Yes | SEED-DN-001 |
| TC-HSPL-101..105 (5 TC) | FR-X.1-04 / Update + SM-HSPL | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-201, 202 | FR-X.1-04 / Delete + Cancel | BLOCKED | STATE-SEED | Cần HSPL seed trước | Yes | SEED-DN-007 |
| TC-HSPL-301..307 (7 TC) | FR-X.1-04 / Search + Filter | BLOCKED | STATE-SEED | Cần ≥3 HSPL mixed | Yes | SEED-DN-007 |
| TC-HSPL-401..406 (6 TC) | FR-X.1-04 / Upload + ERR-HSPL | BLOCKED | DEV-MISSING | UI không có upload field (BUG-DN-FUNC-008) | No | — |
| TC-HSPL-501, 502 | FR-X.1-04 / View + Download file | BLOCKED | DATA-GAP | Cần HSPL có file đính kèm | Yes | SEED-DN-008 |
| TC-HSPL-601, 602 | FR-X.1-04 / Liên kết + Pagination | BLOCKED | DATA-GAP | Cần ≥2 DN có HSPL + DN có ≥21 HSPL | Yes | SEED-DN-007 |
| TC-HSPL-701..706 (6 TC) | EDGE-A4-q..v | DEFERRED | ENV-LIMIT | Edge concurrent + spec gap — defer | No | — |
| TC-LS-UI-03 | SCR-V.III-02 Tab 3 / Click VV navigate | FAIL | DEV-MISSING | Mã VV là StaticText, không link/button (BUG-DN-FUNC-009) | No | — |
| TC-LS-002 | FR-V.III-01 / VV hoàn thành count | BLOCKED | STATE-SEED | Cần VV state HOAN_THANH — env có 0 | Yes | SEED-DN-004 |
| TC-LS-003 | FR-V.III-01 / Tổng chi phí SUM | PARTIAL | DATA-GAP | DN-BCT-001 không có VV có chi phí | Yes | SEED-DN-003 |
| TC-LS-004 | FR-V.III-01 / DN không có VV | BLOCKED | DATA-GAP | Cần DN-NEW (DN với 0 VV) | Yes | SEED-DN-002 |
| TC-LS-005, 006 | FR-V.III-01 / Counter sync | DEFERRED | CHAIN-DEP | Counter sync cross-FR-05 | No | — |
| TC-LS-101 | BR-DATA-07 / Default 20/page | BLOCKED | DATA-GAP | Cần DN có ≥21 VV | Yes | SEED-DN-003 |
| TC-LS-201..203 | BR-AUTH-08 / Tab 3 scope + cross | DEFERRED | PERM-MULTI | Test cross-tenant — B6 task | No | — |
| TC-LS-301..305 (5 TC) | EDGE-A4-w..aa | BLOCKED | ENV-LIMIT | Env không support edge — defer | No | — |
| TC-CT-UI-03 | SCR-V.III-02 Tab 4 / Click HSCT | BLOCKED | DATA-GAP | Cần HSCT thực tế để click navigate | Yes | SEED-DN-009 |
| TC-CT-001..004 (4 TC) | SCR-V.III-02 Tab 4 / Linked + States + Pagination + Sort | BLOCKED | DATA-GAP | Cần DN có HSCT ≥1 + ≥4 state + ≥21 record + ≥3 | Yes | SEED-DN-009 |
| TC-CT-101 | SPEC-CLARIFY-DN-18 / Total chi phí | PARTIAL | DEV-MISSING | UI thêm 2 KPI rollup không có trong SRS — OBSERVATION | No | — |
| TC-CT-201..204 | BR-AUTH-08 / cross-tenant Tab 4 | DEFERRED | PERM-MULTI | Cross-tenant test — B6 task | No | — |
| TC-CT-301, 302 | Cross-FR-06 / HSCT sync | BLOCKED | CHAIN-DEP | Cross-FR-06 dependency | No | — |
| TC-CT-401 | EDGE-A4-bb / HSCT soft-deleted | BLOCKED | STATE-SEED | Soft-deleted HSCT state seed | Yes | SEED-DN-009 |
| TC-CT-402 | EDGE-A4-cc / Filter trang_thai | PARTIAL | DEV-MISSING | Tab 4 KHÔNG có filter (spec gap SPEC-CLARIFY-DN-37) | No | — |
| TC-CT-403, 404 | EDGE-A4-dd, ee / Performance + VV grouping | BLOCKED | ENV-LIMIT | Performance 1000 HSCT + VV grouping spec gap | No | — |
| TC-DN-PERM-002 | BR-AUTH-08 / BN ngang cấp HN | BLOCKED | PERM-MULTI | cb_nv_bn_01 chưa test | No | — |
| TC-DN-PERM-004, 005 | BR-AUTH-08 / IDOR PUT + DELETE | BLOCKED | PERM-MULTI | DevTools fetch cross-tenant — defer | No | — |
| TC-DN-PERM-006, 007 | BR-AUTH-08 / Filter scope + TW xuyên scope | BLOCKED | PERM-MULTI | Cần verify cb_nv_dp filter + cb_nv_tw_01 Edit DN-HN-001 | No | — |
| TC-DN-PERM-008 | A6-fill / DN role redirect CMS | BLOCKED | UNKNOWN | Không có evidence trong report 06 | No | — |
| TC-DN-PERM-101..104 (4 TC) | BR-AUTH-01 / Unauthorized + OTP + Session | BLOCKED | ENV-LIMIT | Direct URL không session + OTP + Session timeout — defer | No | — |
| TC-DN-PERM-201..204 (4 TC) | BR-AUTH-EMAIL-01 / Đăng ký + UNIQUE | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 chuyên trang DN — defer | No | — |
| TC-DN-PERM-301..306 (6 TC) | BR-AUTH-USERNAME + MST format | BLOCKED | CHAIN-DEP | Cross-FR-VIII-22 đăng ký DN MST format | No | — |
| TC-DN-PERM-401..404 (4 TC) | BR-DATA-05 / AUDIT_LOG | BLOCKED | CHAIN-DEP | Cross-FR-VIII-28 Nhật ký HT — defer | No | — |
| TC-DN-PERM-501..503 (3 TC) | Cross-FR-05/X.1-04 / FK + NHT scope HSPL | BLOCKED | PERM-MULTI | Cross-FR-05/X.1-04 NHT scope test | No | — |
| TC-DN-PERM-601..606 (6 TC) | EDGE-A4-ff..kk / Session + OTP + Conflict + IDOR | DEFERRED | ENV-LIMIT | Edge concurrent + IDOR — defer | No | — |

### 2.14. TV chuyên sâu (FR-12)

> Source: result-tv-chuyen-sau-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 134 / 87 / 11 / 1

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-TVCS-007 | line 303 ERR-TVCS-02 | BLOCKED | DATA-GAP | Seed gap CG trạng thái VO_HIEU_HOA chưa có. | Yes | SEED-TVCS-001 |
| TC-TVCS-009 | line 156-158 T2 | PARTIAL | DATA-GAP | 4/4 CG có lvIds rỗng, search modal Phân công 0 result. | Yes | SEED-TVCS-002 |
| TC-TVCS-010 | line 162-170 T3 | BLOCKED | STATE-SEED | Cần CG login + seed PHAN_CONG; cascade T2 chặn. | Yes | SEED-TVCS-003 |
| TC-TVCS-011 | line 174-181 T4 | BLOCKED | STATE-SEED | Cần CG login + seed PHAN_CONG; cascade T2. | Yes | SEED-TVCS-003 |
| TC-TVCS-012 | line 183-192 T5 | BLOCKED | STATE-SEED | Cần CG login + seed DANG_TU_VAN; cascade T2/T3. | Yes | SEED-TVCS-004 |
| TC-TVCS-013 | line 191 T6 | BLOCKED | STATE-SEED | Cascade T5; seed HOAN_THANH không có. | Yes | SEED-TVCS-005 |
| TC-TVCS-014 | line 196-204 T7 | BLOCKED | STATE-SEED | Cần CB PD login + seed CHO_PHE_DUYET; cascade. | Yes | SEED-TVCS-006 |
| TC-TVCS-015 | line 198 T7 | BLOCKED | PERM-MULTI | Cần CB PD DP login + seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-016 | line 208-215 T8 | BLOCKED | STATE-SEED | Cần CB PD login + seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-017 | line 212 BR-FLOW-04 | BLOCKED | STATE-SEED | Cascade — cần seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-019 | line 224 T10 | BLOCKED | PERM-MULTI | Multi-actor flow + seed DANG_TU_VAN. | Yes | SEED-TVCS-004 |
| TC-TVCS-021 | line 305 invalid trans | BLOCKED | STATE-SEED | Cần seed HOAN_THANH (cascade T5). | Yes | SEED-TVCS-005 |
| TC-TVCS-022 | BR-EC-01 lock | BLOCKED | PERM-MULTI | Multi-tab + seed CHO_PHE_DUYET. | Yes | SEED-TVCS-006 |
| TC-TVCS-023 | line 229-238 BR-PUBLIC | BLOCKED | STATE-SEED | Cần seed DA_DUYET owner cb_nv_tw_01. | Yes | SEED-TVCS-007 |
| TC-TVCS-024 | line 240-248 | BLOCKED | STATE-SEED | Cascade từ TC-023; cần DA_DUYET. | Yes | SEED-TVCS-007 |
| TC-TVCS-025 | line 234 BR-PUBLIC-01 | BLOCKED | STATE-SEED | Cascade DA_DUYET không có trong env. | Yes | SEED-TVCS-007 |
| TC-TVCS-026 | line 1613 BR-PUBLIC-03 | BLOCKED | STATE-SEED | Cascade DA_DUYET. | Yes | SEED-TVCS-007 |
| TC-TVCS-027 | BR-EC-20 rollback | BLOCKED | ENV-LIMIT | Cascade DA_DUYET + mock infra API Cổng PLQG fail. | Yes | SEED-TVCS-007 |
| TC-TVCS-029 | BR-EC-19 batch 100/101 | BLOCKED | DATA-GAP | Env 27 record, cần seed 101 TIEP_NHAN cho boundary. | Yes | SEED-TVCS-008 |
| TC-TVCS-030 | line 108 max 50KB | BLOCKED | ENV-LIMIT | Boundary triple inline 50KB-1/exact/+1 defer A4. | No | — |
| TC-TVCS-031 | line 108 BR-DATA-08 | BLOCKED | ENV-LIMIT | Unicode emoji + RTL + ZWS defer A4. | No | — |
| TC-TVCS-032 | BR-EC-01 race | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET state seed cho double-click race. | Yes | SEED-TVCS-006 |
| TC-TVCS-033 | BR-AUTH-01 | BLOCKED | ENV-LIMIT | Cần multi-tab + token mock session expire. | No | — |
| TC-TVCS-034 | line 208-215 | BLOCKED | STATE-SEED | Cần CHO_PHE_DUYET state để test browser back. | Yes | SEED-TVCS-006 |
| TC-TVCS-035 | BR-EC-01 race CK | BLOCKED | PERM-MULTI | Cascade DA_DUYET + multi-tab 2 user. | Yes | SEED-TVCS-007 |
| TC-TVCS-036 | BR-EC file size | BLOCKED | STATE-SEED | Cascade DA_DUYET + file 100MB+. | Yes | SEED-TVCS-007 |
| TC-TVCS-037 | line 250-257 dashboard | NOT-EXECUTED | UNKNOWN | Dashboard URL chưa khám phá; không có row trong report. | No | — |
| TC-TVCS-040 | line 306 ERR-TVCS-05 | NOT-EXECUTED | SPEC-PENDING | BE auto-gen ma_noi_dung, TC design INVALID — SPEC-CLARIFY-TVCS-MA-AUTOGEN-001. | No | — |
| TC-TVCS-042 | line 115 anh_dai_dien | BLOCKED | STATE-SEED | Cascade DA_DUYET + accordion Công khai. | Yes | SEED-TVCS-007 |
| TC-TVCS-043 | line 1297 cross-FR | BLOCKED | CHAIN-DEP | Cần HD-TV seed FR-14 link hop_dong_tv_id. | Yes | SEED-TVCS-009 |
| TC-TVCS-044 | line 1553 BR-DATA-04 | BLOCKED | ENV-LIMIT | Cần concurrent 5 request parallel, defer. | No | — |
| TC-TVCS-TK-011 | line 343 ERR-TK-01 | DEFERRED | TOOL-LIMIT | Session expire trước khi click textbox calendar. | No | — |
| TC-TVCS-TK-014 | line 1531-1535 BR-AUTH-08 | BLOCKED | PERM-MULTI | Cần login cb_nv_dp_01 (AG) test isolation. | No | — |
| TC-TVCS-TK-015 | BR-DATA-06 export 10k | DEFERRED | DATA-GAP | Env 23 records (<<10k), không test cap được. | Yes | SEED-TVCS-008 |
| TC-TVCS-TK-019 | line 1073 retain filter | DEFERRED | TOOL-LIMIT | Session expire mid-test khi click tab. | No | — |
| TC-HSPL-005 | line 588-595 DELETE | PARTIAL | DEV-MISSING | POST empty tenHoSo trả "max 500" thay vì "required" — wording confusing. | No | — |
| TC-HSPL-011 | ERR-HSPL-03/04 | BLOCKED | ENV-LIMIT | UI tab Hồ sơ PL + file upload defer. | No | — |
| TC-HSPL-014 | line 1531-1535 BR-AUTH-08 | BLOCKED | PERM-MULTI | Cần NHT account login verify BR-AUTH-10. | No | — |
| TC-HSPL-015 | line 669-671 BR-AUTH-10 | BLOCKED | PERM-MULTI | Cần NHT login; defer session role switch. | No | — |
| TC-HSPL-016 | ERR-HSPL-03 boundary | DEFERRED | ENV-LIMIT | UI tab + form + file upload defer. | No | — |
| TC-HSPL-017 | ERR-HSPL-03/04 corrupt | DEFERRED | ENV-LIMIT | Tab nav + form + network throttle defer. | No | — |
| TC-HSPL-018 | line 540 date | DEFERRED | ENV-LIMIT | UI navigate tab Hồ sơ PL DN form defer. | No | — |
| TC-HSPL-019 | BR-DATA-08 Unicode | BLOCKED | ENV-LIMIT | Cascade UI navigate + form upload defer. | No | — |
| TC-TLPL-001..021 (21 TC) | UC152 line 784-949 | BLOCKED | DEV-MISSING | Backend MISSING endpoint UC152, 16 path đều 404. | No | — |
| TC-PERM-005..014 (10 TC) | BR-AUTH cross-cấp + role | BLOCKED | PERM-MULTI | Cần cross-role + SSO VNeID + multi-tab — defer | No | — |
| TC-API-IN-001..015 (15 TC) | UC149/151/153 inbound | BLOCKED | DEV-MISSING | Endpoint inbound + DG MISSING cascade | No | — |

### 2.15. TV nhanh (FR-13)

> Source: result-tv-nhanh-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 100 / 53 / 6 / 9

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-KHO-002 | FR-X.2-01 / SCR row 3 | PARTIAL | DEV-MISSING | Tab không hiển thị badge số đếm vi phạm spec line 527; tab Chờ duyệt gộp CHO_DUYET+NHAP | No | — |
| TC-KHO-004 | FR-X.2-01 / Inputs | BUG-KHO-001 | DEV-MISSING | Modal Thêm Q&A thiếu 3 field upload anh_dai_dien/mo_ta/file_dinh_kem theo SRS line 109-111 | No | — |
| TC-KHO-005 | FR-X.2-01 / SCR row 8 | OBS-KHO-001 | SPEC-PENDING | Modal thiếu nút Lưu nháp/Gửi duyệt tách biệt; default CHO_DUYET conflict TC-KHO-005 | No | — |
| TC-KHO-013 | FR-X.2-01 / Processing 4 | DEFERRED | DATA-GAP | Cần file .xlsx thực tế để verify endpoint Nhập Excel | Yes | SEED-TVN-001 |
| TC-KHO-018 | BR-DATA-05 | DEFERRED | PERM-MULTI | GET /audit-logs 403 với cb_nv_tw_01; cần QTHT verify cross-FR-10 W1.1 | No | — |
| TC-KHO-103 | FR-X.2-01 / E4 | DEFERRED | DATA-GAP | Endpoint POST /import chưa lộ; cần test UI modal upload file .csv | Yes | SEED-TVN-001 |
| TC-KHO-104 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần switch login dp_02 test cross-tenant; defer B6 permission-matrix | No | — |
| TC-KHO-105 | BR-AUTH-05 | DEFERRED | PERM-MULTI | Cần CB_PD_TW chỉ duyệt cấp TW không thấy CHO_DUYET cấp ĐP; defer B6 | No | — |
| TC-KHO-200 | A4 edge boundary | OBS-KHO-002 | SPEC-PENDING | 5001 char không reject; SRS không khai báo cap cau_hoi/cau_tra_loi | No | — |
| TC-KHO-201 | SRS line 110 | BLOCKED | CHAIN-DEP | Modal Thêm thiếu field anh_dai_dien block bởi BUG-KHO-001 | No | — |
| TC-KHO-202 | SRS line 112 | BLOCKED | CHAIN-DEP | Modal Thêm thiếu field file_dinh_kem block bởi BUG-KHO-001 | No | — |
| TC-KHO-203 | SRS line 112 whitelist | BLOCKED | CHAIN-DEP | Modal Thêm thiếu field upload block bởi BUG-KHO-001 | No | — |
| TC-KHO-205 | A4 edge | OBS-KHO-003 | SPEC-PENDING | Cap thực tế 20 tags; SRS chưa khai báo cap tu_khoa | No | — |
| TC-KHO-301 | GAP-ATTR-01 (A5) | DEFERRED | SPEC-PENDING | Endpoint API view-event chưa rõ; SPEC-CLARIFY-TVN-11 pending BA | No | — |
| TC-PHIEN-008 | SM trans #6 | DEFERRED | CHAIN-DEP | Test ở file 04 FR-X.2-05 API inbound | No | — |
| TC-PHIEN-009 | SM trans #7 | DEFERRED | CHAIN-DEP | Test ở file 04 | No | — |
| TC-PHIEN-010 | SM trans #4 + ERR-TVN-01 | DEFERRED | DATA-GAP | Kho 25 records không thể seed rỗng nhanh; SPEC-CLARIFY scope batch | Yes | SEED-TVN-002 |
| TC-PHIEN-101 | BR-AUTH-08 | DEFERRED | PERM-MULTI | Cần dp_02 login test cross-tenant; defer B6 | No | — |
| TC-PHIEN-202 | SPEC-CLARIFY-TVN-06 | DEFERRED | SPEC-PENDING | Threshold % chưa BA chốt; response API không expose nguonTraLoi | No | — |
| TC-PHIEN-203 | A4 edge | DEFERRED | ENV-LIMIT | Không thể seed cross-midnight record trong session | No | — |
| TC-DN-001 | FR-X.2-03 / Processing 3 | DEFERRED | ENV-LIMIT | mTLS endpoint POST /tu-van-nhanhs 401 ERR-AUTH-MTLS-02; workaround tạo CB_TRA_LOI | No | — |
| TC-DN-002 | FR-X.2-03 / Processing 4 | PARTIAL | SPEC-PENDING | KHÔNG tạo HOI_DAP bridge sang Nhóm II FR-02; SPEC-CLARIFY-TVN-01 pending BA | No | — |
| TC-DN-004 | FR-X.2-04 / Processing 2 | DEFERRED | ENV-LIMIT | Endpoint mTLS /api/v1/public/kho-cau-hoi/search không test được; SPEC-CLARIFY-TVN-03 | No | — |
| TC-DN-005 | FR-X.2-04 / Processing 2 | DEFERRED | ENV-LIMIT | Endpoint mTLS không test trực tiếp | No | — |
| TC-DN-101 | FR-X.2-04 / E1 | DEFERRED | ENV-LIMIT | Endpoint mTLS không test | No | — |
| TC-DN-200 | SPEC-CLARIFY-TVN-07 | DEFERRED | ENV-LIMIT | Endpoint mTLS; SPEC-CLARIFY-TVN-07 duplicate question pending | No | — |
| TC-DN-300 | GAP-ERR-01 (A5) | DEFERRED | ENV-LIMIT | Endpoint mTLS search no-results không test | No | — |
| TC-DGTV-002 | FR-X.2-05 / Processing 3 | DEFERRED | STATE-SEED | Cần seed 4 DG đã có cho QA cụ thể verify cột Điểm TB tăng | Yes | SEED-TVN-003 |
| TC-DGTV-003 | SCR-X2-03 row 10 | DEFERRED | DEV-MISSING | UI accordion DG chưa có section Đánh giá CL với phân bố sao; cần dev confirm | No | — |
| TC-DGTV-004 | FR-X.2-05 / AC2 + Idempotency | PARTIAL | DEV-MISSING | Idempotency lần 2 không return danh_gia_id cũ; impl khác spec line 371 | No | — |
| TC-DGTV-005 | FR-X.2-05 / Idempotency | OBS-DGTV-002 | SPEC-PENDING | Phiên HOAN_THANH block multi-DG; SPEC-CLARIFY-TVN-04 default impl=block | No | — |
| TC-DGTV-007 | SCR-X2-03 row 10 | DEFERRED | DEV-MISSING | UI có button Xuất Excel; chưa test endpoint export DG specific | No | — |
| TC-DGTV-103 | FR-X.2-05 / API spec | DEFERRED | ENV-LIMIT | cms-proxy bearer auth không enforce X-API-Key; cần mTLS Cổng PLQG | No | — |
| TC-DGTV-104 | SRS line 367 | OBS-DGTV-003 | SPEC-PENDING | cms-proxy không enforce header Idempotency-Key; SPEC-CLARIFY pending BA | No | — |
| TC-DGTV-200 | A4 edge + SRS line 371 | DEFERRED | ENV-LIMIT | Cần test cache TTL 24h không thể trigger trong session | No | — |
| TC-DGTV-201 | SPEC-CLARIFY-TVN-08 | DEFERRED | STATE-SEED | Cần phiên HET_HAN; SPEC-CLARIFY-TVN-08 reject/accept pending | Yes | SEED-TVN-004 |
| TC-DGTV-202 | A4 edge | DEFERRED | ENV-LIMIT | Cần đối chiếu cache logic Idempotency body khác same key | No | — |
| TC-DGTV-300 | GAP-ERR-02 + SRS line 368 | DEFERRED | ENV-LIMIT | Missing field path/JSON malformed trả 404/422 thay 400; behavior diff | No | — |
| TC-DGTV-301 | SRS line 368 | PARTIAL | STATE-SEED | Test trên phiên HOAN_THANH→409 state; cần phiên DA_GOI_Y mới validate doanh_nghiep_id | Yes | SEED-TVN-005 |
| TC-CK-002 | FR-X.2-06 / SCR row 12 | DEFERRED | CHAIN-DEP | Cần Q&A có ảnh+mô tả+file để verify modal preview; block bởi BUG-KHO-001 | No | — |
| TC-CK-003 | FR-X.2-06 / Processing CK 3 | DEFERRED | ENV-LIMIT | Network capture không thấy request Cổng PLQG; có thể stub/mock layer | No | — |
| TC-CK-006 | SRS line 430 + 693 | DEFERRED | ENV-LIMIT | Cần delay mock API Cổng PLQG observe transient state | No | — |
| TC-CK-008 | BR-DATA-05 + Processing 6 | DEFERRED | PERM-MULTI | Cần QTHT login mở /quan-tri/audit-log verify cross-FR-10 W1.1 | No | — |
| TC-CK-100 | FR-X.2-06 / E1 + BR-FLOW-05 | DEFERRED | ENV-LIMIT | Cần mock infrastructure force 500 từ Cổng PLQG; cms-API tests đều 200 | No | — |
| TC-CK-101 | FR-X.2-06 / E2 + BR-FLOW-05 | DEFERRED | ENV-LIMIT | Same as 100; cần mock fail DELETE Cổng PLQG | No | — |
| TC-CK-200 | A4 edge | DEFERRED | ENV-LIMIT | Cần 2 session đồng thời race; version optimistic lock assumed PASS | No | — |
| TC-CK-201 | A4 edge | DEFERRED | ENV-LIMIT | Mock infrastructure timeout 30s không thể trigger | No | — |
| TC-CK-202 | A4 edge | DEFERRED | ENV-LIMIT | Multi-timezone test không thể trigger trong session | No | — |
| TC-CK-203 | SPEC-CLARIFY-TVN-09 | DEFERRED | SPEC-PENDING | CK Q&A nguon=TU_DONG ảnh default; SPEC-CLARIFY-TVN-09 pending BA | No | — |
| TC-PERM-001 | BR-AUTH-01 + Permission Matrix | DEFERRED | PERM-MULTI | Login qtht_01 bị 429 rate limit; cần test riêng hoặc bypass | No | — |
| TC-PERM-003 | Permission Matrix | DEFERRED | PERM-MULTI | dn_01 login 429; DN yêu cầu SSO VNeID không U/P login | No | — |
| TC-PERM-004 | BR-AUTH-08 | DEFERRED | PERM-MULTI | cb_nv_dp_02 login 429 rate limit; test session khác | No | — |
| TC-PERM-005 | BR-AUTH-05 | DEFERRED | PERM-MULTI | cb_pd_tw_01 login 429 re-login; test session khác | No | — |
| TC-PERM-006 | BR-AUTH-05 | DEFERRED | PERM-MULTI | cb_pd_dp_01 login 429 rate limit; test session khác | No | — |

### 2.16. Vụ việc (FR-05)

> Source: result-vu-viec-all.md
> Total/Non-PASS/NEED-SEED/SPEC-PENDING: 291 / 278 / 11 / 3

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|-------|---------|--------|----------|---------------------|------------|----------|
| TC-VV-DS-UI-01 | FR-V.I-01/SCR-V.I-01 | PARTIAL | DEV-MISSING | Tab không có badge count; BUG-DS-002 STILL OPEN | No | — |
| TC-VV-DS-UI-02 | FR-V.I-01 cột 17 | DEFERRED | DATA-GAP | Env không có VV phân công TO_CHUC | Yes | SEED-VV-001 |
| TC-VV-DS-UI-03 | FR-V.I-01 cột 20 | PARTIAL | DATA-GAP | Không VV SAP_HET/QUA_HAN trong env để verify 4 mức badge | Yes | SEED-VV-002 |
| TC-VV-DS-103 | FR-V.I-01 AC3 | PARTIAL | DATA-GAP | Env <45 VV không verify multi-page navigation | Yes | SEED-VV-003 |
| TC-VV-DS-105, 106, 201 | sort + export + INF | DEFERRED | UNKNOWN | Sort + download Excel + INF-VV-01 wording chưa test | No | — |
| TC-VV-DS-301 | FR-V.I-01/D | BLOCKED | DATA-GAP | Cần user thuộc đơn vị 0 VV; switch user single-session limit | Yes | SEED-VV-004 |
| TC-VV-DS-302 | BR-AUTH-03/04 | BLOCKED | PERM-MULTI | Cross-unit BR-AUTH-08 defer B14 permission-matrix run | No | — |
| TC-VV-DS-303 | FR-V.I-01 batch | BLOCKED | STATE-SEED | Cần ≥2 VV state DANG_XU_LY; env=0 | Yes | SEED-VV-005 |
| TC-VV-DS-304, 305 | BR-EC-01 + 500 mock | BLOCKED | TOOL-LIMIT | Optimistic lock + BE 500 mock — MCP không có equivalent | No | — |
| TC-VV-DS-306, 309 | combo filter + sort multi | DEFERRED | UNKNOWN | Combo 5 filter + sort multi-column chưa test | No | — |
| TC-VV-DS-307 | FR-V.I-01 realtime | BLOCKED | CHAIN-DEP | Cascade BUG-VV-DS-002 tab badge count | No | — |
| TC-VV-DN-UI-01..308 (23 TC) | FR-V.I-02/Acc + AC + ERR-GHS + BR-CALC | BLOCKED | ENV-LIMIT | DN role yêu cầu VNeID Tier 2; env không có stub | No | — |
| TC-VV-NH-UI-02 | FR-V.I-04 modal DN | PARTIAL | DEV-MISSING | Chưa verify modal có 2 input riêng MST + Tên DN + footer | No | — |
| TC-VV-NH-UI-03 | FR-V.I-04 uu_tien | DEFERRED | CHAIN-DEP | uu_tien field không tồn tại; block BUG-002 | No | — |
| TC-VV-NH-101 | FR-V.I-04 AC1+AC2 | BLOCKED | DATA-GAP | Cần MST 1234567890 + đủ field BR-CALC-04 | Yes | SEED-VV-006 |
| TC-VV-NH-102..107 (6 TC) | FR-V.I-04 not-found + cross-ref + flow + nháp + audit | DEFERRED | CHAIN-DEP | Block BUG-001/002 + cần seed DN data | No | — |
| TC-VV-NH-201..307 (16 TC) | ERR-NH + boundary + JPG/PNG + dropdown + BR-SLA-01 + EICAR + cuộn ngang | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-HK-UI-01 + TC-VV-HK-101..305 (16 TC) | FR-V.I-05/SCR + AC + ERR + EC + XSS + audit | BLOCKED | DATA-GAP | Env 0 VV kênh HE_THONG_KHAC; cần seed ≥3 VV qua API stub | Yes | SEED-VV-007 |
| TC-VV-KT-UI-02 | BR-EC-15 counter | BLOCKED | CHAIN-DEP | Counter không tồn tại; block BUG-001 | No | — |
| TC-VV-KT-UI-03 + TC-VV-KT-103..306 (15 TC) | FR-V.I-06 state + AC + ERR-KT + XSS + auto-TC + lock + cycle | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-KT-101 | FR-V.I-06 AC1 | PARTIAL | TOOL-LIMIT | Side effects LICH_SU/NOTIF không verify do session reset | No | — |
| TC-VV-KT-102 | FR-V.I-06 AC3 | BLOCKED | DEV-MISSING | UI checklist Đạt/Không đạt thiếu; BUG-001 | No | — |
| TC-VV-QL-UI-01 + UI-02..306 (20 TC) | FR-V.I-07/SCR + AC + ERR-VV + XSS + file 20MB EICAR + lock + IDOR | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-UI-01 | FR-V.I-09 modal | PARTIAL | DEV-MISSING | Thiếu 3 cột phân công per spec v3.5; FIX-PARTIAL BUG-VV-A3-001 | No | — |
| TC-VV-PC-UI-02 + XN-UI-03 + PC/XN 101..307 (25 TC) | FR-V.I-09 + FR-V.I-10 NHT + điểm + AC + ERR-PC + lock + reassign | NOT-EXECUTED | UNKNOWN | Không tìm thấy ID trong report | No | — |
| TC-VV-PC-102 | FR-V.I-09 NHT HTPL | DEFERRED | STATE-SEED | Cần seed VV mới ở DANG_KIEM_TRA; chưa click thẻ Tổ chức TV | Yes | SEED-VV-008 |
| TC-VV-PC-103 | FR-V.I-09 Tổ chức | DEFERRED | UNKNOWN | Verify modal re-assign chưa test | No | — |
| TC-VV-PC-201 | FR-V.I-09 ERR-PC-01 | DEFERRED | UNKNOWN | Submit modal dropdown rỗng chưa test | No | — |
| TC-VV-PC-301 | BR-EC-01 lock | BLOCKED | PERM-MULTI | Cần switch user cb_nv_dp_01 verify scope BR-AUTH-08 | No | — |
| TC-VV-PC-302 | BR-AUTH NHT scope | BLOCKED | STATE-SEED | Cần env có TVV state TAM_DUNG/VHH | Yes | SEED-VV-009 |
| TC-VV-PD-UI-01..306 (22 TC) | FR-V.I-11 trình PD + FR-V.I-13 PD + FR-V.I-12 TB | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 08 | No | — |
| TC-VV-KQ-UI-01..306 (22 TC) | FR-V.I-15 NHT + FR-V.I-16 CB NV + ERR-KQ + lock + audit + spec-clarify | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 09 (3 TC SPEC-PENDING) | No | — |
| TC-VV-DG-UI-01..304 (18 TC) | FR-V.I-17 + AC + ERR-DG-VV + XSS + cross-cấp + lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 10 | No | — |
| TC-VV-CK-UI-01..307 (25 TC) | FR-V.I-NEW-05 action + form + BR-PUBLIC + ERR-CK-VV + XSS + EICAR + atomic + lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 11 | No | — |
| TC-VV-BS-UI-01..302 + TB-UI-01..307 (24 TC) | FR-V.I-NEW-02 DN + FR-V.I-14 SCR + AC + ERR-VV-BS + BR-EC + filter + escalate | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 12 | No | — |
| TC-VV-CFQT-UI-01..302 (10 TC) | FR-V.I-NEW-01 form + AC + UPDATE + version + DELETE + ERR-QT + cascade + lock | NOT-EXECUTED | CHAIN-DEP | Chưa có Phase B execution report file 13 | No | — |


## 3. Tổng kết theo Category

| Category | Count | Top 3 module bị ảnh hưởng |
|----------|-------|------------------------|
| DATA-GAP | 418 | QTHT (86), Đào tạo (71), Quản lý DN (56) |
| STATE-SEED | 470 | Đánh giá HQ (90), Hỏi đáp (65), Chi trả (60) |
| DEV-MISSING | 192 | QTHT (50), TV chuyên sâu (36), Hỏi đáp (22) |
| SPEC-PENDING | 89 | Chi trả (13), Đào tạo (10), CT HTPLDN GĐ2 (10) |
| CHAIN-DEP | 389 | Vụ việc (199), QTHT (95), Hợp đồng TV (22) |
| ENV-LIMIT | 346 | QTHT (121), Hỏi đáp (39), Đào tạo (38) |
| PERM-MULTI | 295 | Đào tạo (49), Chuyên gia/TVV (29), Đánh giá+DN (28 mỗi) |
| TOOL-LIMIT | 34 | Dashboard (11), Báo cáo TK (6), Hỏi đáp (6) |
| OUT-OF-SCOPE | 38 | Đào tạo (17), QTHT (17), Biểu mẫu (2) |
| UNKNOWN | 241 | QTHT (193), Đào tạo (14), Quản lý DN+CG-TVV (8 mỗi) |
| **Tổng** | **2512** | — |

## 4. Action items đề xuất

- **Cho Dev (seed data)**: file `seed-request-to-dev.md` — **145 seed items** đã được catalog, gom theo 16 module. Mỗi module có 5-14 seed (Entity / State / Số lượng / Role binding / Ràng buộc / Block TC / Acceptance). Tổng category DATA-GAP (418 TC) + STATE-SEED (470 TC) = **888 TC sẽ unblock** ngay khi seed apply.
- **Cho BA (SPEC-PENDING)**: **89 TCs** cần chốt spec. Top 3 module: Chi trả (13), Đào tạo + CT HTPLDN GĐ2 (10 mỗi). Bao gồm SPEC-CLARIFY-CT-01..13, SPEC-CLARIFY-CT-GD2-01..09, SPEC-CLARIFY-DG-02..08, SPEC-CLARIFY-DT-14/17/27/KQ-03, SPEC-CLARIFY-BM-11..19, SPEC-CLARIFY-TVN-01..11, SPEC-CLARIFY-PC-01/02, SPEC-CLARIFY-PH-02, SPEC-CLARIFY-DXL-03/04, SPEC-CLARIFY-HD-04, SPEC-CLARIFY-HDTK-02, SPEC-CLARIFY-DASH-01/04/05.
- **Cho DevOps (ENV-LIMIT)**: **346 TCs** có thể tự fix qua infrastructure work — bao gồm mock Cổng PLQG (5xx + timeout + retry), mock SSO VNeID Tier 2 (DN role login), mock LGSP inbound/outbound, network throttle stub Chrome DevTools, MailHog mock fail, ClamAV EICAR fixture, clock-mock 7/30 ngày token expiry, test fixture inject (file 21MB/0-byte/Unicode filename), session timeout simulation, rate-limit relax cho test accounts.
- **Cho QA (TOOL-LIMIT)**: **34 TCs** cân nhắc đổi tool / chấp nhận manual verify — chủ yếu Chrome DevTools headless không trigger file download (PDF/XLSX inspect filename/header/binary content), network block stub 5xx layer cho Dashboard auto-refresh, evaluate_script paste 5001 ký, force PUT/POST qua DevTools, mock backend response Cổng PLQG fail 500.

## 5. Sanity check log

- **Quản lý DN (FR-07)**: Agent gốc đã note discrepancy Summary table = 183 vs detail rows = 193 (PASS 22 + PARTIAL 11 + FAIL 9 + BLOCKED 114 + DEFERRED 37). Khả năng Summary file source under-count file 01 thực tế có 45 TC vs Summary ghi 41. Báo cáo dùng số rows thực tế 193 / non-PASS 171.
- **QTHT (FR-10)**: Có **193 TC UNKNOWN** chủ yếu do MISSING file Phase B execution report folder (report-06 permission-matrix, report-12 self-reg/Tcs-report theo template strict, plus orphan IDs TC-NK-EXP/PERM-001..012 file 02-03). 308 NOT-EXECUTED chủ yếu do report dùng ID rút gọn không match ID gốc test-case (TC-CH-SLA, TC-CH-MPH, TC-CH-NL, TC-NK, TC-REG). Cần dev/QA rebuild report mapping → ID gốc trước khi re-classify.
- **Vụ việc (FR-05)**: 199 TC CHAIN-DEP "Chưa có Phase B execution report file 08-13" — module có 13 file test case, chỉ file 01-07 đã có execution report; file 08-13 (PD/KQ/DG/CK/BS-TB/CFQT) chờ Wave 3 PHE_DUYET seed cascade unblock.
- **Báo cáo TK (FR-11)**: Tất cả counters cộng = 86 khớp non-PASS extracted. Sanity PASSED.
- **Đánh giá HQ (FR-08)**: 169 TC tổng = PASS 4 + PASS-DEVIATE 2 + FAIL 2 + BLOCKED 16 + DEFERRED 145 → Non-PASS extracted 161. Khớp.
- **Đào tạo (FR-03)**: 14 TC NOT-EXECUTED (TC-KH-N-030..045) "Không tìm thấy ID trong report" — agent đánh dấu UNKNOWN. Cần kiểm tra ID mapping report file vs test case file SM/permission/edge.
- **Lưu ý chung**: 241 UNKNOWN tổng (193 QTHT + còn lại) — chỉ ~9.6% tổng non-PASS, KHÔNG block quá trình seed/spec/dev fix triage. Nên priority dev rebuild QTHT report folder Phase B trước khi rerun analyze.
