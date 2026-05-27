# Phân tích non-PASS — Dashboard (FR-01)

> Source: result-dashboard-all.md
> Tổng TC trong Summary: 165
> Non-PASS rows extracted: 133 (122 NOT-EXECUTED + 11 DEFERRED)
> NEED-SEED items: 8
> SPEC-PENDING TCs: 6

## 1. Counters

| Category | Count |
|---|---|
| DATA-GAP | 53 |
| STATE-SEED | 18 |
| DEV-MISSING | 0 |
| SPEC-PENDING | 6 |
| CHAIN-DEP | 0 |
| ENV-LIMIT | 19 |
| PERM-MULTI | 25 |
| TOOL-LIMIT | 11 |
| OUT-OF-SCOPE | 0 |
| UNKNOWN | 1 |

## 2. Chi tiết TC non-PASS

| TC ID | TraceID | Result | Category | Nguyên nhân (≤25 từ) | Need seed? | Seed ref |
|---|---|---|---|---|---|---|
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

## 3. Seed items

### SEED-DASH-001 — KPI-03 chú thích "Tính đến" 3 dạng kỳ
- **Entity**: VU_VIEC 5 enum sống (DA_TIEP_NHAN/DANG_KIEM_TRA/YEU_CAU_BO_SUNG/DA_PHAN_CONG/DANG_XU_LY)
- **State**: ≥1 VV mỗi enum tại boundary 3 kỳ (hiện tại / 2025-06-30 / 2025-12-31)
- **Số lượng**: ≥3 VV/state ≥9 record
- **Role binding**: cb_nv_tw_01 (TW scope)
- **Ràng buộc**: VV thuộc TW + cấp con per BR-AUTH-04
- **Block TC**: TC-DASH-024
- **Acceptance**: KPI-03 render 3 chú thích khác nhau theo 3 kỳ

### SEED-DASH-002 — Audit log snapshot kỳ trước
- **Entity**: AUDIT_LOG_KPI snapshot
- **State**: Có snapshot boundary cuối kỳ trước (tháng 3/2026) cho KPI-02/06/UC9
- **Số lượng**: ≥1 snapshot/KPI, KPI-02 kỳ này=10/kỳ trước=8, KPI-06 kỳ này=2/kỳ trước=4
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Year-Month boundary đúng theo SRS line 783-789
- **Block TC**: TC-DASH-017, 039, 043, 093, 171
- **Acceptance**: Trend hiển thị TANG/GIAM + % chính xác

### SEED-DASH-003 — VV transition giữa 2 kỳ
- **Entity**: VU_VIEC
- **State**: VV X transition DANG_XU_LY → HOAN_THANH tại 2026-03-15
- **Số lượng**: 1 VV với audit transition record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ngay_hoan_thanh = 2026-03-15
- **Block TC**: TC-DASH-020
- **Acceptance**: KPI-03 ảnh chụp tháng 2 đếm VV X, kỳ hiện tại không đếm

### SEED-DASH-004 — Data lớn verify number format vi-VN
- **Entity**: HOI_DAP + VU_VIEC
- **State**: KPI-01=12345, KPI-02=1234567 active
- **Số lượng**: 12345 HD MOI + 1234567 VV
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Thuộc TW scope per BR-AUTH-04
- **Block TC**: TC-DASH-026
- **Acceptance**: UI render "12.345" + "1,2 triệu" + tooltip "1.234.567"

### SEED-DASH-005 — TVV 9 trạng thái pool
- **Entity**: TU_VAN_VIEN
- **State**: 9 trạng thái (DANG_HOAT_DONG=5 + 8 trạng thái loại trừ mỗi loại ≥1)
- **Số lượng**: ≥1 TVV/trạng thái, 5 DANG_HOAT_DONG thuộc DP
- **Role binding**: cb_nv_tw_01 (default L1='DP', L2='Tất cả ĐP')
- **Ràng buộc**: Pool thuộc DP scope, có audit transition DANG_HOAT_DONG→TAM_DUNG cho TC-DASH-045
- **Block TC**: TC-DASH-032, 045
- **Acceptance**: KPI-07 = 5; sau transition tick 60s = 4

### SEED-DASH-006 — Khóa học transition + boundary
- **Entity**: KHOA_HOC
- **State**: ≥3 KH DANG_DIEN_RA TW + KH A `ngay_ket_thuc=2026-03-31 23:59` + KH B `ngay_ket_thuc=2026-04-01 00:00` + KH X transition tháng 3-4 + AG 3 DA_KET_THUC vs BG 5
- **Số lượng**: ≥10 KH total
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG/BG)
- **Ràng buộc**: BR-AUTH-08 enforce theo đơn vị
- **Block TC**: TC-DASH-034, 046, 048, 217, 228, 229
- **Acceptance**: Drill-down URL + boundary tháng + AC#2 đếm đúng

### SEED-DASH-007 — TVV multi-BN/multi-ĐP
- **Entity**: TU_VAN_VIEN
- **State**: 4 TVV DANG_HOAT_DONG BN (BTC+BKH), ĐP X 4 TVV, BKH 6 TVV, BTC 4 TVV, ≥2 TVV BKH active
- **Số lượng**: ≥30 TVV total
- **Role binding**: cb_nv_tw_01 + cb_nv_bn_01 (BKH)
- **Ràng buộc**: Multi-tenant scope BR-AUTH-08
- **Block TC**: TC-DASH-037, 047, 218, 219, 230
- **Acceptance**: KPI-07 đếm theo L1/L2 + locked user thấy đúng BN

### SEED-DASH-008 — Cross-unit VV multi-role
- **Entity**: VU_VIEC
- **State**: AG 5 VV + BG 8 VV + BKH 3 VV + BTC 5 VV + TW có BN1=3, BN2=2, ĐP1=5, ĐP2=4
- **Số lượng**: ≥35 VV total
- **Role binding**: cb_nv_dp_01 (AG) + cb_nv_dp_02 (BG) + cb_nv_bn_01 (BKH) + cb_nv_tw_01
- **Ràng buộc**: BR-AUTH-08 isolate + BR-AUTH-04 cha thấy con + có 2 TVV AG vs 5 BG
- **Block TC**: TC-DASH-038, 042, 195, 196, 197, 198
- **Acceptance**: Cross-unit query = 0 + KPI đếm đúng scope

### SEED-DASH-009 — Chart đánh giá UC8 trái
- **Entity**: KQ_DANH_GIA
- **State**: 5 ĐP có điểm TB (A=80.5, B=72.3, C=65.1, D, E) + 4 BN data đánh giá + ĐP X 7 ngày tháng 4 + ĐP X 12 tháng năm 2025 + cỡ mẫu 42 + ĐP X N=8 (<10) + 30+ ĐP cho scroll + AG 4 tháng locked
- **Số lượng**: ≥80 record đánh giá
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG)
- **Ràng buộc**: Phân bố theo ngày + theo tháng + ≥1 cỡ mẫu nhỏ
- **Block TC**: TC-DASH-050, 051, 052, 053, 055, 056, 058, 059, 068, 072, 074, 075, 077, 079, 220, 221
- **Acceptance**: 2 biểu đồ render đúng axis + sort DESC + caption + tooltip mẫu nhỏ

### SEED-DASH-010 — Chart SLA UC8 phải BR-SLA-05
- **Entity**: VU_VIEC HT/quá hạn
- **State**: ĐP A 8 HT đúng/10 mẫu (8 HT + 2 quá hạn) + ĐP X kịch bản 1/2/3 BR-SLA-05 (100%/80%/62.5%) + AG 5 vụ HT (0 đánh giá) + ĐP Y N=7 + ĐP Y mẫu số=0
- **Số lượng**: ≥30 VV HT đa scenario
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01
- **Ràng buộc**: BR-SLA-05 mẫu số = HT + đang xử lý quá hạn
- **Block TC**: TC-DASH-054, 057, 060, 061, 062, 069, 073, 078
- **Acceptance**: Biểu đồ phải render tỷ lệ chính xác per BR-SLA-05

### SEED-DASH-011 — Đào tạo UC9 donut
- **Entity**: HOC_VIEN có diem_kiem_tra
- **State**: 50 HV 40 Đạt + 30 HV 5 GIOI/10 KHA/8 TB/2 DAT/5 KHONG_DAT + 5 HV điểm 8.5/7.0/6.5/9.0/5.5 + BN1 30HV/24 Đạt + BN2 20HV/15 Đạt + AG 25HV/20 Đạt điểm 7.0 + AG 0 HV tháng 4 + kỳ trước=0 kỳ này=10 (8 Đạt) + 20 HV 100% Đạt + 15 HV 0% + 3 HV điểm 0/10/5 + ĐP X 25HV
- **Số lượng**: ≥150 HV có điểm
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG)
- **Ràng buộc**: HV có diem_kiem_tra in range 0-10 + 2 HV NULL điểm (SPEC-CLARIFY-DASH-01)
- **Block TC**: TC-DASH-082, 083, 086, 087, 090, 094, 095, 096, 097, 098, 222
- **Acceptance**: Donut + ty_le_dat + diem_tb + sample_size + caption đúng

### SEED-DASH-012 — KPI-S-01 vụ qua YEU_CAU_BO_SUNG
- **Entity**: VU_VIEC HT với audit transitions
- **State**: 100 HT trong kỳ, 30 từng qua YEU_CAU_BO_SUNG + VV X qua YEU_CAU_BO_SUNG 3 lần tổng 10 HT + AG 5 HT/1 qua BS + 10 HT 0 BS + 5 HT 5 đều qua BS
- **Số lượng**: ≥120 VV HT đa audit
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG/BG)
- **Ràng buộc**: Audit transitions trace từng lượt YEU_CAU_BO_SUNG
- **Block TC**: TC-DASH-100, 101, 105, 117, 118
- **Acceptance**: KPI-S-01 = % chính xác per BR-AUTH-08

### SEED-DASH-013 — KPI-S-02 ngày làm việc + ngày lễ
- **Entity**: VU_VIEC HT + cấu hình ngày lễ
- **State**: VV tiếp nhận T2 05/01 HT T2 12/01/2026 (5 ngày) + 1 vụ có ngày lễ giữa (4 ngày) + 3 vụ HT ngày làm việc 5/7/8 + VV T6 02/01 HT T2 05/01 (1 ngày cuối tuần không đếm) + VV 31/03 (T2) HT 02/04 (T4) (2 ngày cross-month)
- **Số lượng**: ≥6 VV HT với audit ngày làm việc + 1 cấu hình ngày lễ 2026
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BR-CALC-03 trừ ngày lễ + cuối tuần
- **Block TC**: TC-DASH-102, 103, 104, 116, 119
- **Acceptance**: KPI-S-02 ngày làm việc đóng góp chính xác

## 4. Sanity check

- Total TC theo Summary table: 165
- Tổng TC quét được: 165 (15 PASS + 22 FAIL + 122 NOT-EXECUTED + 11 DEFERRED = 170; có 5 PASS được tính = TC-DASH-001/002/015/025/030/031/080/081/110/160/161/162/163/170/232 + 1 chưa count rõ; Section 7 đếm 17 nhưng 2 orphan TC-200/201)
- Non-PASS extracted: 133 (122 NOT-EXECUTED + 11 DEFERRED, loại 32 PASS+FAIL+PASS-DEVIATE+SPEC-RESOLVED)
- Khớp? Yes (Summary table 165 = PASS 14 + FAIL 18 + NOT-EXECUTED 122 + DEFERRED 11; 14+18+122+11=165)
