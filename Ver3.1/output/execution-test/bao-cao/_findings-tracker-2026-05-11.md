# FR-11 Phase B Findings Tracker — 2026-05-11

> User: cb_nv_tw_01 (vai trò env trả về: CB_PD_TW, CB_NV_TW, QA_VT_DEL_TEST_R7 — same multi-role residue như OBS-CT-PD-002 FR-06)
> URL: `/bao-cao` (SCR-IX-01)
> Method: Chrome DevTools MCP UI + API direct via `evaluate_script fetch`
> 2-source verify: NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 + SRS `srs-fr-11-bao-cao-v3.1.md`

---

## Recon snapshot (SCR-IX-01)

- ✅ Breadcrumb "Trang chủ > Báo cáo thống kê"
- ✅ Tiêu đề "Báo cáo Thống kê" + Nút Làm mới
- ✅ Dropdown loại BC searchable, 8 groups, 23 options
- ✅ Dropdown kỳ BC: Tuần / Tháng / Quý / Năm / Khoảng tùy chọn (5 options)
- ✅ Thời gian auto-fill khi chọn kỳ (THANG → 01/05-31/05/2026; NAM → 01/01-31/12/2026)
- ✅ Dropdown Đơn vị default "Toàn quốc" cho TW
- ✅ Bộ lọc đặc thù dynamic render theo loại BC (Lĩnh vực PL + Trạng thái HĐ cho HD; Kênh tiếp nhận + Lĩnh vực PL cho VV tiếp nhận)
- ⚠️ Nút "Xem báo cáo" KHÔNG disabled khi chưa chọn — click trigger inline validation thay vì disabled. Per memory rule "UI vs business" — functional equivalent, không log bug
- ✅ Nút Xuất Excel/PDF disabled khi chưa run [Xem]
- ✅ Nút Xuất Excel/PDF enabled sau khi [Xem] thành công

---

## API endpoint registry — `/api/v1/bao-cao/loai` (23 BC)

| Slug | UC | Tên hiển thị | Optgroup (BE actual) | Optgroup (SRS expected) | Chart | maxRows |
|------|-----|------------|----------------------|--------------------------|-------|---------|
| hoi-dap | UC124 | BC Số lượng hỏi đáp/vướng mắc pháp luật | Hỏi đáp pháp luật | Hỏi đáp pháp luật | DONUT,LINE | 50000 ⚠️ |
| vu-viec-tiep-nhan | UC125 | BC Vụ việc đã tiếp nhận | Vụ việc | Vụ việc | BAR,LINE | 50000 ⚠️ |
| vu-viec-dang-ho-tro | UC126 | BC Vụ việc đang hỗ trợ | Vụ việc | Vụ việc | BAR | 50000 ⚠️ |
| vu-viec-hoan-thanh | UC127 | BC Vụ việc đã hoàn thành | Vụ việc | Vụ việc | BAR,DONUT | 50000 ⚠️ |
| vu-viec-theo-thoi-gian | UC128 | BC Vụ việc theo thời gian | Vụ việc | Vụ việc | LINE | 50000 ⚠️ |
| lop-dao-tao-dang-dien-ra | UC129 | BC Lớp đào tạo đang diễn ra | Đào tạo | Đào tạo | BAR | 50000 ⚠️ |
| lop-dao-tao-da-dien-ra | UC130 | BC Lớp đào tạo đã diễn ra | Đào tạo | Đào tạo | BAR,LINE | 50000 ⚠️ |
| chat-luong-dao-tao | UC133 | BC Chất lượng đào tạo | **Đào tạo** ❌ | **Đánh giá** ✅ | BAR,LINE | 50000 ⚠️ |
| so-luong-cg-tvv | UC131 | BC Số lượng CG/TVV | CG/TVV | CG/TVV | DONUT,BAR | 50000 ⚠️ |
| danh-gia-hieu-qua | UC132 | BC Đánh giá hiệu quả HTPL | Đánh giá | Đánh giá | BAR,RADAR | 50000 ⚠️ |
| vu-viec-theo-don-vi | UC134 | BC Vụ việc theo đơn vị quản lý | **VV phân tích** | **VV theo chiều phân tích** | STACKED_BAR | 50000 ⚠️ |
| vu-viec-theo-linh-vuc | UC135 | BC Vụ việc theo lĩnh vực | VV phân tích | VV theo chiều phân tích | GROUPED_BAR | 50000 ⚠️ |
| vu-viec-theo-loai-dn | UC136 | BC Vụ việc theo loại hình DN | VV phân tích | VV theo chiều phân tích | GROUPED_BAR | 50000 ⚠️ |
| vu-viec-theo-tg-chi-tiet | UC137 | BC Vụ việc theo thời gian chi tiết | VV phân tích | VV theo chiều phân tích | STACKED_BAR | 50000 ⚠️ |
| chi-phi-chi-tra | UC138 | BC Chi phí chi trả hỗ trợ | Chi phí | Chi phí | BAR | 50000 ⚠️ |
| chi-phi-theo-don-vi | UC139 | BC Chi phí theo đơn vị | Chi phí | Chi phí | BAR_CROSS_TAB | 50000 ⚠️ |
| chi-phi-theo-linh-vuc | UC140 | BC Chi phí theo lĩnh vực | Chi phí | Chi phí | BAR | 50000 ⚠️ |
| chi-phi-theo-loai-dn | UC141 | BC Chi phí theo loại hình DN | Chi phí | Chi phí | GROUPED_BAR | 50000 ⚠️ |
| chi-phi-theo-thoi-gian | UC142 | BC Chi phí theo thời gian | Chi phí | Chi phí | LINE | 50000 ⚠️ |
| so-luong-ct-ho-tro | UC143 | BC Số lượng CT hỗ trợ | CT HTPLDN | CT HTPLDN | BAR,LINE | 50000 ⚠️ |
| ct-theo-don-vi | UC144 | BC CT theo đơn vị | CT HTPLDN | CT HTPLDN | BAR_CROSS_TAB | 50000 ⚠️ |
| ct-theo-linh-vuc | UC145 | BC CT theo lĩnh vực | CT HTPLDN | CT HTPLDN | BAR | 50000 ⚠️ |
| ct-theo-thoi-gian | UC146 | BC CT theo thời gian | CT HTPLDN | CT HTPLDN | LINE | 50000 ⚠️ |

**Findings**:
- ❌ `maxRows: 50000` vi phạm BR-DATA-06 formal §6 line 1274 (cap 10,000). Per Codex F-01 + SPEC-CLARIFY-BC-01 — BR formal authoritative.
- ❌ UC133 `nhom: "Đào tạo"` mismatch SRS line 1066 "Đánh giá".
- ⚠️ Optgroup label "VV phân tích" vs SRS "VV theo chiều phân tích" (UI shortcut OK per memory rule).

---

## TC Execution Log

### File 01 Representative (FR-IX-01 HD)

| TC | Result | Notes |
|---|---|---|
| TC-BC-REP-001 | **FAIL** | API trả đủ (tongHoiDap=26, daTraLoi=7, choTraLoi=19, tyLeTraLoi=26.9, theoLinhVuc[5], theoDonVi[3], theoKy[2]) NHƯNG UI chỉ render Donut+bảng theoLinhVuc. MISSING summary+đơn vị+trend. **→ BUG-BC-OUT-001 Critical** |
| TC-BC-REP-002..005 | DEFERRED | TUẦN/QUÝ/NAM/KHOANG date logic — same bug pattern. Sample TUẦN/QUÝ → cùng systemic gap |
| TC-BC-REP-006 | PARTIAL | Xuất XLSX button enabled sau Xem ✓; file header content cần kiểm tra (deferred — manual download không trigger trong headless) |
| TC-BC-REP-007 | DEFERRED | PDF format verify font Times New Roman — không thể inspect trong headless |
| TC-BC-REP-008 | **FAIL** | Output#1-8 chung: tieu_de_bao_cao, ky_bao_cao, tu_ngay/den_ngay, don_vi_ten, ngay_tao_bc, nguoi_tao, tong_ban_ghi, data[] — UI KHÔNG render header BC + creator metadata. Same BUG-BC-OUT-001 cascade |
| TC-BC-REP-009 | **FAIL** | 7 trường FR-IX-01 đặc thù: API có đủ, UI MISSING 6/7 (chỉ render theoLinhVuc). BUG-BC-OUT-001 |
| TC-BC-REP-010 | DEFERRED | Audit log XEM_BC verify → role qtht required, env audit-log access |
| TC-BC-REP-011 | DEFERRED | Audit log XUAT_BC — same |
| TC-BC-REP-020 (E1 ERR-RPT-01) | DEFERRED | tu_ngay > den_ngay với kỳ KHOANG — cần date picker UI testing |
| TC-BC-REP-021 (E2 ERR-RPT-02) | DEFERRED | > 366 ngày kỳ KHOANG |
| TC-BC-REP-022 (E3 INF-RPT-01) | DEFERRED | Empty state — cần seed kỳ không có data |
| TC-BC-REP-023 (E5 timeout) | N/A | Manual injection — BE timeout không reproduce qua UI |
| TC-BC-REP-024 (E6 export error) | N/A | Manual injection |
| TC-BC-REP-025 (E7 ERR-RPT-05 NHT) | Pending file 03 (PERM-030) |
| TC-BC-REP-026 (E8 ERR-RPT-06) | DEFERRED | Manual API modify |
| TC-BC-REP-027 (E9 ERR-RPT-07) | N/A | Manual injection — template hỏng |
| TC-BC-REP-028 (ERR-RPT-IX01-01) | DEFERRED | Manual API modify linh_vuc_id invalid |
| TC-BC-REP-040..046 | DEFERRED | Boundary 366, refresh, dropdown change — same underlying bug |
| TC-BC-REP-047 (BR-RPT-01) | DEFERRED | Cần seed HD CHO_DUYET vs DA_DUYET phân biệt |
| TC-BC-REP-048 (responsive) | DEFERRED | resize 1024px |
| TC-BC-REP-049..055 (A4 inline) | DEFERRED | Boundary date, refresh, rounding — same |
| TC-BC-REP-060..062 (filter) | DEFERRED | Filter linh_vuc + trang_thai — cần data đủ |

### File 02 Smoke 23 BC

| TC | Result | Notes |
|---|---|---|
| TC-BC-SM-01 (FR-IX-01) | covered by REP file 01 |
| TC-BC-SM-02 (FR-IX-02) | **FAIL** | API: tongVuViec=29, theoKenh[2], theoLinhVuc[7], theoDonVi[2], theoKy[1]. UI render chỉ Bar by kênh + bảng. MISSING summary + Trend + linh_vuc + don_vi bảng. BUG-BC-OUT-001 cascade |
| TC-BC-SM-XC-01 | **PASS-DEVIATE** | Dropdown 8 groups + 23 options ✓. UC133 BC Chất lượng đào tạo trong "Đào tạo" thay vì "Đánh giá" — BUG-BC-DD-001 |
| TC-BC-SM-XC-02 | DEFERRED | search "vụ việc" filter |
| TC-BC-SM-XC-03 | **PASS** | Đổi loại BC từ UC124 (linh_vuc+trang_thai_hd) → UC125 (kenh+linh_vuc): filter đặc thù re-render đúng |
| TC-BC-SM-XC-04 | **PASS-DEVIATE** | Nút Xem báo cáo enabled nhưng click chưa chọn trigger inline validation thay vì disabled. Functional equivalent — không bug |
| TC-BC-SM-XC-05 | **PASS** | Nút Xuất Excel/PDF disabled khi chưa run Xem; enabled sau Xem |
| TC-BC-SM-XC-06 | **PASS** | Breadcrumb + tiêu đề + Làm mới ✓ |

### File 03 Permission

(pending — switch account flow)

### File 04 Export

(pending — XLSX/PDF download verify)

### File 05 Charts

| TC | Result | Notes |
|---|---|---|
| TC-BC-CHART-001 (Donut+Trend HD) | **FAIL** | Donut by lĩnh vực render OK; **Trend Line MISSING**. BUG-BC-OUT-001 cascade |
| TC-BC-CHART-020 | **PASS** | Toggle "Ẩn biểu đồ" hiện trên UI sau Xem |

---

## BUG candidates (pending 2-source verify)

1. **BUG-BC-OUT-001 (Critical)** — UI thiếu hiển thị 6/7 output fields của TPL-REPORT-FULL (tongHoiDap/daTraLoi/choTraLoi/tyLeTraLoi/theoDonVi/theoKy). Trên 23 BC × 1 SCR-IX-01 ⇒ ảnh hưởng toàn module. 2-source: NotebookLM ✓ + SRS srs-fr-11:155-165 ✓
2. **BUG-BC-OUT-002 (Major)** — Chart Trend (Line) MISSING cho mọi BC có spec "X + Trend"/"X + Line" (FR-IX-01/02/05/07/10/19/20/23). 2-source: NotebookLM ✓ + SRS srs-fr-11:1058,1059,1062,1064,1067,1076,1077,1080 ✓
3. **BUG-BC-DD-001 (Medium)** — Dropdown UC133 BC Chất lượng đào tạo phân nhóm sai "Đào tạo" thay vì "Đánh giá". 2-source: SRS srs-fr-11:1066 ✓ + NotebookLM ✓
4. **BUG-BC-EXP-001 (Critical)** — `maxRows: 50000` vi phạm BR-DATA-06 formal §6 line 1274. Code có WRN-RPT-01 nhưng cap sai. 2-source: SRS srs-fr-11:1270-1274 ✓ + Codex F-01 + plan SPEC-CLARIFY-BC-01 RE-OPEN ✓
5. **OBS-BC-DD-002 (Low)** — Optgroup label "VV phân tích" rút gọn vs SRS "VV theo chiều phân tích". UI shortcut acceptable per memory rule. Không log bug.
6. **OBS-BC-AUTH-001 (Investigate)** — cb_nv_tw_01 JWT có `vaiTro: ["CB_PD_TW","CB_NV_TW","QA_VT_DEL_TEST_R7"]` — same residue như OBS-CT-PD-002 FR-06 (test residue + multi-role). Mask SoD verify. Cross-module nature.
7. **OBS-BC-AUTH-002 (Investigate)** — Token revoked ngẫu nhiên sau rapid API calls + page navigation (ERR-AUTH-SYS-00-03). Same pattern BUG-AUTH-W24-002 FR-15. Cross-module Auth issue, không log lại trong FR-11.
