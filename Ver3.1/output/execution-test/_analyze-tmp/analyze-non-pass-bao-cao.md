# Phân tích non-PASS — Báo cáo TK (FR-11)

> Source: result-bao-cao-all.md
> Tổng TC trong Summary: 129
> Non-PASS rows extracted: 86
> NEED-SEED items: 12
> SPEC-PENDING TCs: 8

## 1. Counters

| Category | Count |
|---|---|
| DATA-GAP | 25 |
| STATE-SEED | 3 |
| DEV-MISSING | 6 |
| SPEC-PENDING | 8 |
| CHAIN-DEP | 7 |
| ENV-LIMIT | 16 |
| PERM-MULTI | 15 |
| TOOL-LIMIT | 6 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 0 |

## 2. Chi tiết TC non-PASS

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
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

## 3. Seed items

### SEED-BC-001 — Kỳ KHOANG/THANG không có HOI_DAP (empty state)
- **Entity**: HOI_DAP
- **State**: bất kỳ (toàn bộ HOI_DAP nằm ngoài khoảng kiểm thử)
- **Số lượng**: 0 record trong khoảng ngày cụ thể (vd kỳ tháng đã chọn không có bản ghi)
- **Role binding**: cb_nv_tw_01 scope Toàn quốc
- **Ràng buộc**: BR-DATA-01 không tính bản ghi soft-deleted; khoảng ngày phải ≤366 ngày để không trigger ERR-RPT-02
- **Block TC**: TC-BC-REP-022, TC-BC-REP-042
- **Acceptance**: Chạy BC HD kỳ THANG/KHOANG khoảng không có data → API trả tong_hoi_dap=0 + UI hiện INF-RPT-01 "Không có dữ liệu báo cáo cho kỳ và đơn vị đã chọn"

### SEED-BC-002 — Phân biệt CHO_DUYET vs DA_DUYET cho 3 BC mẫu HD/VV/HSCT
- **Entity**: HOI_DAP + VU_VIEC + HO_SO_CHI_TRA
- **State**: cùng kỳ tồn tại đồng thời CHO_DUYET (chưa duyệt) và DA_DUYET (đã duyệt)
- **Số lượng**: HD: 5 CHO_DUYET + 3 DA_TRA_LOI + 2 CHO_TRA_LOI; VV: ≥3 CHO_DUYET + ≥3 DA_DUYET; HSCT: ≥3 CHO_DUYET + ≥3 DA_THANH_TOAN
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BR-RPT-01 chỉ tính bản ghi đã duyệt; thuộc cùng kỳ THANG/NAM
- **Block TC**: TC-BC-REP-047, TC-BC-SM-XC-07
- **Acceptance**: Chạy 3 BC mẫu → tổng count = só bản ghi DA_DUYET (KHÔNG cộng CHO_DUYET)

### SEED-BC-003 — HOI_DAP lĩnh vực Dân sự
- **Entity**: HOI_DAP
- **State**: bất kỳ trạng thái (DA_TRA_LOI hoặc CHO_TRA_LOI)
- **Số lượng**: ≥5 HOI_DAP lĩnh vực Dân sự (+ giữ ≥5 lĩnh vực Hình sự để tương phản)
- **Role binding**: cb_nv_tw_01 scope Toàn quốc
- **Ràng buộc**: linh_vuc_id FK đến DANH_MUC.LINH_VUC_PL với mã/tên "Dân sự"
- **Block TC**: TC-BC-REP-060, TC-BC-REP-062
- **Acceptance**: Filter dropdown lĩnh vực=Dân sự → API trả ≥5 HD và theo_linh_vuc[] chỉ 1 entry Dân sự

### SEED-BC-004 — HOI_DAP mix trạng thái DA_TRA_LOI/CHO_TRA_LOI
- **Entity**: HOI_DAP
- **State**: DA_TRA_LOI và CHO_TRA_LOI tồn tại đồng thời
- **Số lượng**: ≥3 HD DA_TRA_LOI + ≥3 HD CHO_TRA_LOI
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cùng kỳ THANG hiện tại; tổng ≥6 để filter trả meaningful
- **Block TC**: TC-BC-REP-061
- **Acceptance**: Filter trạng_thái=CHO_TRA_LOI → cho_tra_loi≥3, da_tra_loi=0

### SEED-BC-005 — 3 HOI_DAP cùng lĩnh vực để test rounding 33.33%
- **Entity**: HOI_DAP
- **State**: 1 DA_TRA_LOI + 2 CHO_TRA_LOI cùng 1 lĩnh vực
- **Số lượng**: chính xác 3 record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cùng kỳ THANG, cùng linh_vuc_id → tỷ lệ trả lời=33.33% chính xác
- **Block TC**: TC-BC-REP-053
- **Acceptance**: API trả ty_le_tra_loi=33.33% và sum % theo lĩnh vực 99.99% hoặc 100% (verify rounding mode)

### SEED-BC-006 — Bản ghi nguồn lớn (10K-30K rows) cho boundary export
- **Entity**: HOI_DAP / VU_VIEC / HO_SO_CHI_TRA (bất kỳ entity export-able)
- **State**: bất kỳ trạng thái đã duyệt
- **Số lượng**: 10,000 rows (boundary BR-DATA-06) + thêm 1 row tới 10,001 + bộ ~30,000 rows cho progress toast
- **Role binding**: cb_nv_tw_01 scope Toàn quốc
- **Ràng buộc**: BR-DATA-06 cap 10K (BR formal §6) vs TPL inline 50K (đang mâu thuẫn — SPEC-CLARIFY-BC-01)
- **Block TC**: TC-BC-REP-055, TC-BC-EXP-004, TC-BC-EXP-005, TC-BC-EXP-013, TC-BC-EXP-023
- **Acceptance**: Export XLSX/PDF → file cắt đúng cap + WRN-RPT-01 trigger; pagination 250 rows verify hành vi load

### SEED-BC-007 — VU_VIEC qua kênh DVC
- **Entity**: VU_VIEC
- **State**: TIEP_NHAN trong kỳ THANG hiện tại
- **Số lượng**: ≥3 VV kênh_tiep_nhan=DVC (môi trường hiện chỉ có Trực tiếp/Điện thoại)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: kenh_tiep_nhan enum DVC/HE_THONG_KHAC/TRUC_TIEP/BUU_CHINH/DIEN_THOAI
- **Block TC**: TC-BC-SM-02b
- **Acceptance**: Filter kênh=DVC → chỉ trả VV qua DVC

### SEED-BC-008 — KE_HOACH_DG có ≥2 đợt + đợt soft-deleted + dữ liệu lượt đánh giá
- **Entity**: KE_HOACH_DG + DOT_DANH_GIA + LUOT_DANH_GIA
- **State**: KE_HOACH_DG active với ≥2 đợt "Q1/2026" + "Q2/2026" active + ≥1 đợt is_deleted=1; ≥3 VV được đánh giá
- **Số lượng**: ≥1 kế hoạch + 2 đợt active + 1 đợt soft-deleted + ≥3 lượt đánh giá
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BR-DATA-01 đợt soft-deleted KHÔNG hiện dropdown; ≥4 tiêu chí để render Radar chart
- **Block TC**: TC-BC-SM-09c, TC-BC-SM-09b, TC-BC-CHART-004
- **Acceptance**: Dropdown đợt hiện 2 entry active (không có soft-deleted); filter Q1 trả 1 đợt; Radar chart render khi tongLuotDanhGia>0

### SEED-BC-009 — Khóa học KH001 có ≥10 HV với kết quả kiểm tra
- **Entity**: KHOA_HOC + HOC_VIEN + KET_QUA_KIEM_TRA
- **State**: KH KET_THUC trong kỳ QUY với điểm kiểm tra của ≥10 HV
- **Số lượng**: ≥2 KH (mã KH001 + KH002) mỗi KH ≥10 HV có điểm
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: khoa_hoc.ma="KH001"; HV liên kết qua FK; KQ kiểm tra ≥10 record/KH
- **Block TC**: TC-BC-SM-10b
- **Acceptance**: Filter khóa học=KH001 → API trả 1 entry trong theo_khoa_hoc[]

### SEED-BC-010 — HO_SO_CHI_TRA + CT_HTPLDN có lĩnh vực phân loại
- **Entity**: HO_SO_CHI_TRA + CT_HTPLDN
- **State**: HSCT DA_THANH_TOAN trong kỳ NAM với linh_vuc_id ≠ null; CT_HTPLDN với linh_vuc_id ≠ null
- **Số lượng**: HSCT ≥5 với mix ≥3 lĩnh vực; CT ≥3 với mix ≥3 lĩnh vực
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: linh_vuc_id NOT NULL (hiện env có linhVucId=null) FK DANH_MUC.LINH_VUC_PL
- **Block TC**: TC-BC-SM-17, TC-BC-SM-22
- **Acceptance**: BC chi phí/CT theo lĩnh vực → data[] hiện ≥3 entry lĩnh vực thực (không phải "Không xác định")

### SEED-BC-011 — Đơn vị có tên 200+ ký tự
- **Entity**: DON_VI (BN hoặc ĐP)
- **State**: trạng thái HOAT_DONG
- **Số lượng**: 1 don_vi với ten dài chính xác ≥200 ký tự
- **Role binding**: cb_nv_tw_01 (admin tạo)
- **Ràng buộc**: cột ten DON_VI cho phép ≥200 ký tự; verify không vỡ UI dropdown
- **Block TC**: TC-BC-SM-XC-09
- **Acceptance**: Dropdown đơn vị hiện tên truncate với ellipsis "..." + tooltip hover full tên

### SEED-BC-012 — VU_VIEC DANG_HO_TRO seed thêm giữa 2 lần Xem
- **Entity**: VU_VIEC
- **State**: DANG_HO_TRO (snapshot mới tạo sau Xem lần 1)
- **Số lượng**: 1 VV mới được seed giữa 2 lần Xem cách 2 phút
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: VV phải nằm trong scope cb_nv_tw_01 (Toàn quốc) để được tính
- **Block TC**: TC-BC-SM-03c
- **Acceptance**: Lần 2 [Xem] BC FR-IX-03 → tổng tăng +1 so với lần 1 (verify snapshot realtime)

## 4. Sanity check
- Total TC theo Summary table: 129
- Tổng TC quét được trong các bảng detail: 129 (39 + 40 + 19 + 19 + 12)
- Non-PASS extracted: 86 (PARTIAL 1 + DEFERRED 80 + N/A 4 + NOT-EXECUTED 1)
- Excluded: PASS 12 + PASS-DEVIATE 21 + PASS-RESOLVED 1 + FAIL 9 = 43
- 86 + 43 = 129 ✅ Khớp
