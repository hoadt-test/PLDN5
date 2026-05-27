# BUG REPORT TỔNG HỢP — FR-11 Báo cáo Thống kê (W5.2 Phase B)

> **Ngày tạo**: 2026-05-11
> **Module**: FR-11 Báo cáo Thống kê (Nhóm IX SRS — 23 FR UC124-UC146 trên 1 màn hình SCR-IX-01)
> **Strategy** (per todo.md W5.2): "1 đại diện + smoke" — 5 file TC / 129 TC total
> **Sessions cumulative**:
> - **Phase B Initial** (2026-05-11): 5 BUG + 3 OBS — `_findings-tracker-2026-05-11.md` + 5 Tcs-report
>
> **Total TC executed**: 17 PASS / 11 FAIL / 90 DEFERRED / 11 N/A (out of 129)
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (sessions `eb128870`) + SRS local `srs-fr-11-bao-cao-v3.1.md`
> **Test method**: Chrome DevTools MCP UI navigation + `evaluate_script` fetch API verification + multi-role login (cb_nv_tw_01, nht_01, cb_nv_dp_01)

---

## 🔄 Recon — SCR-IX-01 module overview

- **URL**: `http://103.172.236.130:3000/bao-cao`
- **Sidebar**: Báo cáo thống kê (button flat, không sub-menu)
- **Breadcrumb**: "Trang chủ > Báo cáo thống kê" ✓
- **Tiêu đề**: "Báo cáo Thống kê" + nút "Làm mới" ✓
- **Filter bar**: Dropdown loại BC (searchable, 8 nhóm, 23 options) + Dropdown kỳ BC (Tuần/Tháng/Quý/Năm/Khoảng) + Đơn vị (TW=combobox, BN/DP=disabled locked input) + filter đặc thù dynamic per BC
- **Action bar**: [Xem báo cáo] [Xuất Excel disabled→enabled] [Xuất PDF disabled→enabled]
- **Content**: Chart (Donut/Bar/...) + Bảng (sortable header) + Toggle "Ẩn biểu đồ"
- **API registry**: `/api/v1/bao-cao/loai` returns 23 BC metadata (slug/ucCode/tenHienThi/nhom/filterDacThu/chartTypes/maxRows=50000)
- **User context test**: cb_nv_tw_01 JWT vai trò `["CB_PD_TW","CB_NV_TW","QA_VT_DEL_TEST_R7"]` — multi-role + test residue (xem OBS-BC-AUTH-001)

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Phase B Initial | Cumulative VALID | Block ship |
|-----------|-----------------|------------------|------------|
| 🔴 BUG Critical | 3 (BUG-BC-OUT-001, BUG-BC-PERM-003, BUG-BC-EXP-001) | **3** | YES |
| 🟠 BUG Major | 1 (BUG-BC-CHART-001) | **1** | NO |
| 🟡 BUG Medium | 1 (BUG-BC-DD-001) | **1** | NO |
| 🟡 OBS Investigate | 3 (BC-AUTH-001 multi-role, BC-AUTH-002 token revoke, BC-DD-002 wording) | **3** | NO |
| 📋 SPEC-CLARIFY active | 4 (BC-01 resolved → BUG, BC-02, BC-03, BC-11 resolved → confirm SLA enums) | **2** still pending | BA review |
| **Tổng VALID** | — | **5 BUG + 3 OBS + 2 SPEC** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCKER (BLOCK SHIP)

### BUG-BC-OUT-001 (Critical, Phase B 2026-05-11) — UI MISSING 6/7 output fields per TPL-REPORT-FULL

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Core functionality gap |
| **Module** | FR-11 SCR-IX-01 — TOÀN BỘ 23 BC (UC124-UC146) |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-BC-REP-001/008/009, TC-BC-SM-02/05, TC-BC-CHART-001 (cascade trên 23 BC) |
| **2-source verified** | ✅ NotebookLM `eb128870` + SRS srs-fr-11:155-165 (Output đặc thù FR-IX-01) + 1038-1052 (SCR-IX-01 components) |
| **Detail file** | [`report-01-TC-tpl-report-full-representative/bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md`](report-01-TC-tpl-report-full-representative/bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md) |

**Mô tả**: API GET `/api/v1/bao-cao/hoi-dap?kyBaoCao=THANG&...` trả đầy đủ 7 fields (tongHoiDap=26, daTraLoi=7, choTraLoi=19, tyLeTraLoi=26.9%, theoLinhVuc[5], theoDonVi[3], theoKy[2]). UI render **chỉ Donut by lĩnh vực + bảng linh_vuc**. **MISSING**: 4 summary cards + bảng theo đơn vị + Trend Line + Header BC (tên BC/kỳ/đơn vị/ngày tạo/người tạo).

**Steps**: Login cb_nv_tw_01 → /bao-cao → chọn BC HD + kỳ Tháng → Xem.

**SRS NGUYÊN VĂN (srs-fr-11:155-165)**: Output đặc thù FR-IX-01 có 7 trường với Điều kiện = "Luôn" — bắt buộc hiển thị. NotebookLM verified: "UI chỉ hiển thị theo_linh_vuc là **không đủ** và vi phạm đặc tả đầu ra".

**Impact**: 🔴 Cascade trên TOÀN BỘ 23 BC — user mất summary metrics + cross-tab dimensions + trend. Block module.

**Suggested fix**: FE component `BaoCaoView` render đủ 4 cards summary + bảng theo đơn vị + Line Trend chart + Header BC. BE đã trả đủ data, chỉ cần FE.

---

### BUG-BC-PERM-003 (Critical Security, Phase B 2026-05-11) — CB_NV_DP thấy data TOÀN QUỐC vi phạm BR-AUTH-08 + BR-AUTH-03

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical Security — Block ship — Cross-tenant data leak |
| **Module** | FR-11 Backend scope enforcement on TOÀN BỘ 23 BC |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-BC-PERM-020, TC-BC-PERM-021, TC-BC-PERM-022 |
| **2-source verified** | ✅ NotebookLM `eb128870` + SRS srs-fr-11:1258-1262 (BR-AUTH-08) + srs-v3 BR-AUTH-03 |
| **Detail file** | [`report-03-TC-permission-2tier-bc/bug-report/BUG-BC-PERM-003-dp-scope-bypass.md`](report-03-TC-permission-2tier-bc/bug-report/BUG-BC-PERM-003-dp-scope-bypass.md) |

**Mô tả**: cb_nv_dp_01 (vai trò CB_NV_DP, donViId=AG, capDonVi=DP) gọi API `/bao-cao/hoi-dap` → `tongHoiDap=26 (TOÀN QUỐC)` thay vì ~2 HD AG-only. UI render breakdown identical với TW user: Lao động 16, DN 5, Đất đai 3, SHTT 1, Đầu tư 1 (total 26). Vi phạm BR-AUTH-08 + BR-AUTH-03.

**SRS NGUYÊN VĂN (srs-fr-11:1258-1262)**: "BR-AUTH-08: Chính sách phân quyền dữ liệu theo đơn vị: TW thấy toàn quốc, **BN thấy BN, ĐP thấy ĐP**. Áp dụng cho MỌI bảng có cột don_vi_id"

**NotebookLM**: "Nếu CB_NV_DP của An Giang thấy được 26 hồ sơ toàn quốc thay vì chỉ ~2 hồ sơ của riêng An Giang, điều này **chắc chắn vi phạm nghiêm trọng quy tắc BR-AUTH-08**. Đồng thời vi phạm BR-AUTH-03 (Ngang cấp KHÔNG thấy nhau)."

**Impact**: 🔴 Cross-tenant data leak / IDOR. Possibly cascade lên 23 BC. Vi phạm NĐ69/2024 + PRD phân quyền dữ liệu.

**Suggested fix**: BE controller `/api/v1/bao-cao/*` enforce scope từ JWT: BN/DP → force WHERE don_vi_id = user.donViId, ignore query param. Apply cho 23 BC.

---

### BUG-BC-EXP-001 (Critical, Phase B 2026-05-11) — `maxRows: 50000` vi phạm BR-DATA-06 formal §6 (cap 10,000)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Spec violation |
| **Module** | FR-11 Export config trên TOÀN BỘ 23 BC |
| **Status** | OPEN (NEW Phase B 2026-05-11) — SPEC-CLARIFY-BC-01 RE-OPEN verify path RESOLVED |
| **TC liên quan** | TC-BC-EXP-004/005/006/013 |
| **2-source verified** | ✅ NotebookLM + SRS srs-fr-11:1270-1274 (BR-DATA-06 formal) + Codex F-01 prior review |
| **Detail file** | [`report-04-TC-export-xlsx-pdf-tt17/bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md`](report-04-TC-export-xlsx-pdf-tt17/bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md) |

**Mô tả**: API `/api/v1/bao-cao/loai` returns `maxRows: 50000` cho 23/23 BC. Mâu thuẫn BR-DATA-06 formal §6 line 1274 cap **10,000 rows**.

**SRS NGUYÊN VĂN (srs-fr-11:1274)**: "BR-DATA-06: Export Excel max **10,000 rows/file**. Áp dụng toàn bộ FR-IX."

**SPEC-CLARIFY-BC-01**: Per memory rule "UI vs business → theo business" KHÔNG áp dụng đây (TPL inline vs BR formal, không phải UI vs business). BR formal §6 authoritative → BE config sai.

**Impact**: 🔴 Vi phạm BR-DATA-06 cứng. Export file Excel có thể vượt cap 10K → vi phạm performance + TT17/2025 cap.

**Suggested fix**: BE config `maxRows: 10000` cho 23 BC. Update WRN-RPT-01 text về "vượt 10,000 dòng". Hoặc BA chốt update BR formal lên 50K → cập nhật SRS.

---

## 🟠 SECTION 2 — BUGS MAJOR

### BUG-BC-CHART-001 (Major, Phase B 2026-05-11) — Trend Line chart MISSING cho BC có spec "X + Trend"

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — Functional gap |
| **Module** | FR-11 SCR-IX-01 chart rendering — 8 BC affected (UC124, UC125, UC128, UC130, UC133, UC142, UC143, UC146) |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-BC-CHART-001/002, TC-BC-REP-001, TC-BC-SM-02/05 |
| **2-source verified** | ✅ NotebookLM + SRS srs-fr-11:1054-1080 (Mapping table chart spec column) |
| **Detail file** | [`report-05-TC-bieu-do-charts/bug-report/BUG-BC-CHART-001-trend-line-missing.md`](report-05-TC-bieu-do-charts/bug-report/BUG-BC-CHART-001-trend-line-missing.md) |

**Mô tả**: Per SRS Mapping table, 8 BC có spec chart bao gồm Trend/Line. API trả đủ data (theoKy[]/data[trend]/trendData[]). UI render **CHỈ chart đầu** (Donut/Bar), **MISSING Trend Line chart** hoàn toàn.

**Impact**: 🟠 BC mất chiều phân tích xu hướng. FR-IX-05/19/23 (chỉ có Line chart) → UI không render chart nào cả.

**Suggested fix**: Add `<LineChart>` component khi `chartType` chứa "LINE", dùng `theoKy[]`/`data[]`/`trendData[]` data source.

---

## 🟡 SECTION 3 — BUGS MEDIUM

### BUG-BC-DD-001 (Medium, Phase B 2026-05-11) — UC133 BC Chất lượng đào tạo sai optgroup ("Đào tạo" thay vì "Đánh giá")

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium — Spec mismatch — UX clarity |
| **Module** | FR-11 SCR-IX-01 dropdown grouped |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **TC liên quan** | TC-BC-SM-XC-01 |
| **2-source verified** | ✅ NotebookLM + SRS srs-fr-11:1066-1067 |
| **Detail file** | [`report-02-TC-smoke-23-loai-bc/bug-report/BUG-BC-DD-001-uc133-wrong-optgroup.md`](report-02-TC-smoke-23-loai-bc/bug-report/BUG-BC-DD-001-uc133-wrong-optgroup.md) |

**Mô tả**: Dropdown loại BC phân UC133 vào optgroup "Đào tạo" (BE config `nhom: "Đào tạo"`). SRS srs-fr-11:1066-1067 chốt "Đánh giá" optgroup.

**Suggested fix**: BE config table `bao_cao_loai` update UC133 → `nhom: "Đánh giá"`.

---

## 🟡 SECTION 4 — OBS / INVESTIGATE

### OBS-BC-AUTH-001 (Investigate, Phase B 2026-05-11) — cb_nv_tw_01 multi-role + test residue cross-module

**Mô tả**: API `/auth/me` cho cb_nv_tw_01 trả `vaiTro: ["CB_PD_TW","CB_NV_TW","QA_VT_DEL_TEST_R7"]`. Vi phạm users.csv (chỉ CB_NV_TW). Cross-module observation — same pattern OBS-CT-PD-002 trong FR-06 Chi trả.

**Impact**: Mask SoD enforcement (CB_PD_TW có quyền phê duyệt, CB_NV_TW chỉ nghiệp vụ). Test residue `QA_VT_DEL_TEST_R7` không có trong DM Vai trò chuẩn.

**Recommendation**: Re-seed DB strictly per users.csv + clean test residue. Track ở module FR-10 (Quản trị HT) hoặc audit job, không log lại trong FR-11.

---

### OBS-BC-AUTH-002 (Investigate, Phase B 2026-05-11) — Token revoke pattern lặp lại

**Mô tả**: Trong session test, sau ~5 phút hoặc sau rapid sequential API calls qua Chrome DevTools evaluate_script, cookie bị revoke với error `ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"`. Sau khi revoke, UI redirect /login. Pattern lặp lại 2 lần.

**Same pattern**: BUG-AUTH-W24-002 (FR-15 CT HTPLDN GĐ1 Phase B 2026-05-11) — token revoke sau 5xx/422.

**Recommendation**: Cross-module Auth investigation — không log lại trong FR-11. Trace ở module Auth (BR-AUTH-01 / FR-VIII-20).

---

### OBS-BC-DD-002 (Low, Phase B 2026-05-11) — Optgroup label "VV phân tích" rút gọn vs SRS "VV theo chiều phân tích"

**Mô tả**: BE config `nhom: "VV phân tích"`. SRS srs-fr-11:1068 mapping table dùng "VV theo chiều phân tích".

**Resolution**: Per memory rule `feedback_business_spec_priority.md` — UI shortcut wording acceptable, không vi phạm business. **NOT LOGGED AS BUG**.

---

## 📋 SECTION 5 — SPEC-CLARIFY status

| # | ID | Câu hỏi | Status sau Phase B |
|---|---|---------|-------------------|
| 1 | **SPEC-CLARIFY-BC-01** | BR-DATA-06 cap 10K (formal) vs TPL inline 50K | **RESOLVED qua test → BUG-BC-EXP-001** (BE config = 50K, vi phạm BR formal) |
| 2 | **SPEC-CLARIFY-BC-02** | E9 ERR-RPT-07 "Template hỏng" không reproduce qua UI | Pending — N/A trong env (manual injection) |
| 3 | **SPEC-CLARIFY-BC-03** | QTHT bypass BR-AUTH-08 — BC có cho phép QTHT xem hay 403? | Pending — chưa test với qtht_01 (cross-ref BUG-CT-PERM-001 FR-06 cho thấy QTHT bị scoped sai → opposite issue trong FR-06) |
| 4 | **SPEC-CLARIFY-BC-04** | Format PDF Times New Roman fallback | Pending — file download không inspect được headless |
| 5 | **SPEC-CLARIFY-BC-05** | API outbound BC | Pending — không có endpoint outbound |
| 6 | **SPEC-CLARIFY-BC-11** | BR-SLA-02 ngưỡng % FR-IX-03:249 vs BR-SLA-02:1280 | **RESOLVED qua test**: FE implement 4 enums (BINH_THUONG/SAP_HET/QUA_HAN/QUA_HAN_NGHIEM_TRONG) follow BR formal §6 |

---

## ✅ SECTION 6 — TC PASS / PASS-DEVIATE summary

**Cross-cutting checks PASS**:
- TC-BC-PERM-000: unauth redirect /login ✓
- TC-BC-PERM-030: nht_01 → 403 + toast "Bạn không có quyền truy cập" + sidebar không có BC ✓ (PASS per UI rule, code naming ERR-PERM-SYS-00-01 thay vì ERR-RPT-05 nhưng tiếng Việt đúng)
- TC-BC-SM-XC-03: filter đặc thù dynamic render đúng khi đổi loại BC ✓
- TC-BC-SM-XC-05: nút Xuất disabled khi chưa Xem ✓
- TC-BC-SM-XC-06: breadcrumb + tiêu đề + Làm mới ✓
- TC-BC-SM-XC-08: sticky header + sort column ✓
- TC-BC-REP-044: đổi loại BC re-render filter ✓
- TC-BC-REP-045: toggle "Ẩn biểu đồ" hiện ✓
- TC-BC-REP-054: deep-link URL parse query params ✓
- TC-BC-CHART-020: toggle Ẩn biểu đồ ✓
- TC-BC-PERM-022: DP đơn vị field locked ✓ (UI ok nhưng BE bypass — xem BUG-BC-PERM-003)

**PASS-DEVIATE** (functional equivalent):
- TC-BC-SM-XC-01: dropdown 23 options 8 nhóm ✓ — phát hiện 1 sub-bug BUG-BC-DD-001
- TC-BC-SM-XC-04: nút Xem enabled nhưng inline validation chặn submit ✓
- TC-BC-REP-025: NHT 403 ERR-PERM-SYS-00-01 (UI tiếng Việt đúng, code naming sai theo SRS)
- 13 BC khác (FR-IX-03..23): API data complete, UI render cascade BUG-BC-OUT-001

---

## 📊 SECTION 7 — TC Execution Total Statistics

| File | Total | PASS | FAIL | DEFERRED | N/A |
|------|-------|------|------|----------|-----|
| 01-TC-tpl-report-full-representative | 39 | 5 | 4 | 25 | 5 |
| 02-TC-smoke-23-loai-bc | 40 | 9 | 4 | 27 | 0 |
| 03-TC-permission-2tier-bc | 19 | 4 | 1 | 14 | 0 |
| 04-TC-export-xlsx-pdf-tt17 | 19 | 1 | 0 | 17 | 1 |
| 05-TC-bieu-do-charts | 12 | 3 | 2 | 7 | 0 |
| **TOTAL** | **129** | **22** | **11** | **90** | **6** |

**Conclusive rate**: 33/129 = 25.6% (PASS + FAIL).

**DEFERRED breakdown**:
- 35 TC: data seed gap (env không có 10K row / năm nhuận / kỳ empty / role specific roles thiếu / đợt soft-deleted / DA_DUYET-CHO_DUYET phân biệt)
- 27 TC: file download verify headless không feasible (XLSX/PDF binary inspect)
- 15 TC: role switch cần OTP login lặp lại (BN, CB_PD, GV roles) — token revoke pattern blocks rapid switching
- 8 TC: manual injection (template hỏng, timeout 30s, BE error inject)
- 5 TC: date picker manual + responsive resize

**N/A breakdown**:
- 6 TC: chỉ manual injection mới reproduce được (TC-BC-REP-023/024/027, TC-BC-EXP-021, etc.)

---

## 🚨 SECTION 8 — BLOCK SHIP CHECKLIST

🔴 **BLOCK SHIP**:
1. ✅ BUG-BC-OUT-001 Critical — UI MISSING 6/7 output fields → core BC chức năng không sử dụng được.
2. ✅ BUG-BC-PERM-003 Critical Security — Cross-tenant data leak BR-AUTH-08 vi phạm.
3. ✅ BUG-BC-EXP-001 Critical — BR-DATA-06 cap violation (BE config 50K vs BR 10K) — pending BA escalation.

🟠 **NICE-TO-FIX BEFORE SHIP**:
4. BUG-BC-CHART-001 Major — Trend Line MISSING 8 BC affected.

🟡 **POST-SHIP ACCEPTABLE**:
5. BUG-BC-DD-001 Medium — UC133 wrong optgroup.

---

## 📚 SECTION 9 — Reference

### Memory cross-reference

- `OBS-CT-PD-002` (FR-06 Chi trả) — cb_nv_tw_01 multi-role residue, same pattern → OBS-BC-AUTH-001.
- `BUG-AUTH-W24-002` (FR-15 CT GĐ1) — token revoke sau 5xx, same pattern → OBS-BC-AUTH-002.
- `BUG-CT-PERM-001` (FR-06 Chi trả Phase B 2026-05-10) — qtht scope issue, opposite direction → cross-ref BUG-BC-PERM-003.

### SRS Reference

- `srs-fr-11-bao-cao-v3.1.md` — lines 55-176 (TPL-REPORT-FULL), 130-1019 (23 FR), 1023-1090 (SCR-IX-01), 1242-1280 (BR formal: BR-AUTH-01, BR-AUTH-08, BR-DATA-05, BR-DATA-06, BR-SLA-02).
- `srs-v3.md` — Phụ lục B (BR formal master), BR-AUTH-03.

### Test files

- `output/test-cases/bao-cao-tk/00-test-plan-overview.md` (plan)
- `output/test-cases/bao-cao-tk/01-TC-tpl-report-full-representative.md` (39 TC)
- `output/test-cases/bao-cao-tk/02-TC-smoke-23-loai-bc.md` (40 TC)
- `output/test-cases/bao-cao-tk/03-TC-permission-2tier-bc.md` (19 TC)
- `output/test-cases/bao-cao-tk/04-TC-export-xlsx-pdf-tt17.md` (19 TC)
- `output/test-cases/bao-cao-tk/05-TC-bieu-do-charts.md` (12 TC)

### Report files generated 2026-05-11

- `_findings-tracker-2026-05-11.md` (recon + API registry)
- `report-01.../Tcs-report/Tcs-report-01-TC-tpl-report-full-representative.md`
- `report-02.../Tcs-report/Tcs-report-02-TC-smoke-23-loai-bc.md`
- `report-03.../Tcs-report/Tcs-report-03-TC-permission-2tier-bc.md`
- `report-04.../Tcs-report/Tcs-report-04-TC-export-xlsx-pdf-tt17.md`
- `report-05.../Tcs-report/Tcs-report-05-TC-bieu-do-charts.md`
- `report-01.../bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md`
- `report-03.../bug-report/BUG-BC-PERM-003-dp-scope-bypass.md`
- `report-04.../bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md`
- `report-05.../bug-report/BUG-BC-CHART-001-trend-line-missing.md`
- `report-02.../bug-report/BUG-BC-DD-001-uc133-wrong-optgroup.md`

---

*Generated 2026-05-11 — FR-11 W5.2 Báo cáo Thống kê Phase B Session #1 — Chrome DevTools MCP + NotebookLM 2-source verify*
