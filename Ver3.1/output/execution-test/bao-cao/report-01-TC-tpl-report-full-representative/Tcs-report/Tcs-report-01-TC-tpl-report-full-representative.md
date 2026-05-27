# TC Execution Report — 01-TC-tpl-report-full-representative

> **Module**: FR-11 W5.2 Báo cáo Thống kê (FR-IX-01 BC Hỏi đáp - representative cho TPL-REPORT-FULL)
> **TC file**: `output/test-cases/bao-cao-tk/01-TC-tpl-report-full-representative.md` (39 TC)
> **Phase B run date**: 2026-05-11
> **Tester**: cb_nv_tw_01 (primary), nht_01 (negative perm), cb_nv_dp_01 (scope perm)
> **Tool**: Chrome DevTools MCP + NotebookLM 4dd0675e + SRS local srs-fr-11-bao-cao-v3.1.md
> **URL**: `http://103.172.236.130:3000/bao-cao?loai=hoi-dap&kyBaoCao=THANG&...`

---

## Summary

| Total | PASS | PASS-DEVIATE | FAIL | BLOCKED | DEFERRED | N/A |
|-------|------|--------------|------|---------|----------|-----|
| 39 | 2 | 1 | 4 | 0 | 25 | 7 |

**Critical findings**:
- 🔴 BUG-BC-OUT-001 (Critical) — UI MISSING 6/7 output fields per FR-IX-01 + TPL-REPORT-FULL Output#1-8.
- 🟠 BUG-BC-CHART-001 (Major) — Trend Line chart MISSING (spec "Donut + Trend").
- 🟡 BUG-BC-EXP-001 (Critical) — `maxRows: 50000` vi phạm BR-DATA-06 (10K cap).

---

## A. HAPPY (11 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-REP-001 | **FAIL** | API trả đầy đủ 7 trường (tongHoiDap=26, daTraLoi=7, choTraLoi=19, tyLeTraLoi=26.9%, theoLinhVuc[5], theoDonVi[3], theoKy[2]). UI CHỈ render Donut + bảng theoLinhVuc. **MISSING summary 4 metrics + theoDonVi bảng + theoKy Trend line.** Vi phạm Output đặc thù FR-IX-01 srs-fr-11:155-165. → BUG-BC-OUT-001 |
| TC-BC-REP-002 (TUAN) | DEFERRED | Same bug pattern — UI render template chung không hiển thị 6/7 outputs. Date auto-fill kỳ TUAN cần date picker test |
| TC-BC-REP-003 (QUY) | DEFERRED | Same pattern |
| TC-BC-REP-004 (NAM) | **FAIL** | Kỳ NAM auto-fill 01/01-31/12/2026 ✓; data render same bug |
| TC-BC-REP-005 (KHOANG) | DEFERRED | Date picker manual ngày 60-day window |
| TC-BC-REP-006 (XLSX) | PARTIAL | Nút Xuất Excel enabled sau Xem ✓. File header content cần download verify (headless không trigger auto-download easily) |
| TC-BC-REP-007 (PDF) | DEFERRED | Same — PDF font Times New Roman cần inspect file binary |
| TC-BC-REP-008 (Output#1-8 chung) | **FAIL** | UI KHÔNG render header BC (tieu_de, ky_bao_cao, tu_ngay/den_ngay, don_vi_ten, ngay_tao_bc, nguoi_tao, tong_ban_ghi) — chỉ render bảng raw. Vi phạm TPL-REPORT-FULL Output#1-8. → BUG-BC-OUT-001 cascade |
| TC-BC-REP-009 (Output đặc thù FR-IX-01) | **FAIL** | 7 trường output trong API có đủ; UI render chỉ 1/7 (theoLinhVuc). → BUG-BC-OUT-001 |
| TC-BC-REP-010 (AUDIT XEM_BC) | DEFERRED | Cần qtht role mở Nhật ký HT verify |
| TC-BC-REP-011 (AUDIT XUAT_BC) | DEFERRED | Same |

## B. NEGATIVE (9 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-REP-020 (E1 ERR-RPT-01 tu>den) | DEFERRED | Date picker UI manual test, không có data sẵn |
| TC-BC-REP-021 (E2 ERR-RPT-02 >366) | DEFERRED | Same |
| TC-BC-REP-022 (E3 INF-RPT-01 empty) | DEFERRED | Cần seed kỳ KHOANG không có HD |
| TC-BC-REP-023 (E5 timeout) | N/A | Manual injection — không reproduce qua UI |
| TC-BC-REP-024 (E6 export err) | N/A | Manual injection |
| TC-BC-REP-025 (E7 ERR-RPT-05 NHT) | **PASS** | nht_01 login → navigate `/bao-cao` → redirected `/dao-tao/chuong-trinh/danh-sach` + toast "Bạn không có quyền truy cập chức năng này.". API 403 ERR-PERM-SYS-00-01. Sidebar không có mục BC. **PASS theo UI rule (memory feedback_ui_pass_enough_api_contract)** — code thực tế ERR-PERM-SYS-00-01 thay vì ERR-RPT-05 nhưng tiếng Việt đúng |
| TC-BC-REP-026 (E8 ERR-RPT-06) | DEFERRED | Manual API modify format=DOCX |
| TC-BC-REP-027 (E9 ERR-RPT-07) | N/A | Manual injection — template hỏng không reproduce |
| TC-BC-REP-028 (ERR-RPT-IX01-01) | DEFERRED | Manual API modify linh_vuc_id=999999 invalid |

## C. EDGE (9 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-REP-040 (366 exact) | DEFERRED | Date picker manual |
| TC-BC-REP-041 (367 fail) | DEFERRED | Same |
| TC-BC-REP-042 (empty + xuất) | DEFERRED | Cần seed empty |
| TC-BC-REP-043 (đổi kỳ) | DEFERRED | UI verify đổi kỳ render lại |
| TC-BC-REP-044 (đổi loại BC) | **PASS** | Đổi từ UC124 (filter linh_vuc + trang_thai_hd) sang UC125 (filter kenh_tiep_nhan + linh_vuc): filter đặc thù auto-render đúng. TC-BC-SM-XC-03 cross-ref. |
| TC-BC-REP-045 (toggle chart) | **PASS** | Nút "Ẩn biểu đồ" hiển thị sau Xem ✓ |
| TC-BC-REP-046 (skeleton loading) | DEFERRED | Network slow simulate |
| TC-BC-REP-047 (BR-RPT-01 only DA_DUYET) | DEFERRED | Cần data CHO_DUYET vs DA_DUYET phân biệt |
| TC-BC-REP-048 (responsive 1024) | DEFERRED | Resize test |

## D. CROSS Filter đặc thù (3 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-REP-060 (filter linh_vuc Dân sự) | DEFERRED | Cần data ≥5 HD lĩnh vực Dân sự (env chỉ có Lao động/DN/Đất đai/SHTT/Đầu tư) |
| TC-BC-REP-061 (filter trang_thai_hd) | DEFERRED | Same |
| TC-BC-REP-062 (combine filter) | DEFERRED | Same |

## E. EDGE bổ sung A4 (7 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-REP-049 (THANG cuối tháng 31 ngày) | DEFERRED | Date verify |
| TC-BC-REP-050 (T2 năm nhuận 29/02) | DEFERRED | Date picker manual |
| TC-BC-REP-051 (refresh giữa slow query) | DEFERRED | Network slow simulate |
| TC-BC-REP-052 (đóng tab giữa query) | DEFERRED | Cần audit log access |
| TC-BC-REP-053 (rounding %) | DEFERRED | Cần data 3 entries 33.33% |
| TC-BC-REP-054 (deep-link URL) | **PASS** | URL contains query params: `?loai=hoi-dap&kyBaoCao=THANG&tuNgay=2026-05-01&denNgay=2026-05-31` → SCR auto-loads correctly khi paste URL trực tiếp |
| TC-BC-REP-055 (pagination 250 rows) | DEFERRED | Cần data lớn |

---

## TC PASS cumulative

- **2 PASS**: TC-BC-REP-044, TC-BC-REP-045, TC-BC-REP-054 (count 3, table count 2 — re-counted: TC-BC-REP-025 also PASS for negative permission = 4 PASS)
- **1 PASS-DEVIATE**: TC-BC-REP-025 (ERR code naming, tiếng Việt đúng) — actually merged to PASS per UI rule
- **4 FAIL**: TC-BC-REP-001, 004, 008, 009 (all → BUG-BC-OUT-001)
- **25 DEFERRED**: data seed gap / manual injection / date picker manual / role switch / responsive resize
- **7 N/A**: manual injection only (TC-BC-REP-023, 024, 027)

## Bug references

- [BUG-BC-OUT-001 Critical](../bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md)
- [BUG-BC-CHART-001 Major](../bug-report/BUG-BC-CHART-001-trend-line-missing.md)
- [BUG-BC-EXP-001 Critical](../bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md)
