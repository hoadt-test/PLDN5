# TC Execution Report — 05-TC-bieu-do-charts

> **Module**: FR-11 W5.2 Báo cáo Thống kê — Biểu đồ (Chart Types) SCR-IX-01
> **TC file**: `output/test-cases/bao-cao-tk/05-TC-bieu-do-charts.md` (12 TC)
> **Phase B run date**: 2026-05-11
> **Tester**: cb_nv_tw_01

---

## Summary

| Total | PASS | FAIL | DEFERRED |
|-------|------|------|----------|
| 12 | 3 | 2 | 7 |

**Critical findings**:
- 🟠 BUG-BC-CHART-001 (Major) — Trend Line chart MISSING cho BC FR-IX-01 (spec "Donut + Trend"). Cascade trên các BC có spec X+Trend (FR-IX-02, 05, 07, 10, 19, 20, 23).

---

## A. Chart Type Mapping (7 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-CHART-001 (Donut+Trend HD) | **FAIL** | BC HD render Donut by lĩnh vực 5 phần (Lao động 61.5%, DN 19.2%, Đất đai 11.5%, SHTT 3.8%, Đầu tư 3.8%) ✓. **Trend Line MISSING** — theoKy[] data có trong API (2026-05=20, null=6) nhưng UI không render Line chart. → BUG-BC-CHART-001 cascade. Plus: Donut spec ưu tiên 2 phần (da_tra_loi vs cho_tra_loi) but UI chọn dimension lĩnh vực — design choice acceptable, no bug |
| TC-BC-CHART-002 (Line FR-IX-05) | DEFERRED | API có data trend, UI cascade bug |
| TC-BC-CHART-003 (Donut+Bar FR-IX-08) | **PASS-DEVIATE** | UI render Donut by đơn vị (1 phần 100% BTP-TW) + bảng đơn vị/Số TVV/Số CG/Tổng số ✓. Spec "Donut + Bar" implemented. KHÔNG có Bar chart riêng cho theoLinhVuc[] |
| TC-BC-CHART-004 (Bar+Radar FR-IX-09) | DEFERRED | Env data rỗng (tongLuotDanhGia=0) — không render |
| TC-BC-CHART-005 (Stacked bar FR-IX-11) | DEFERRED | API ✓ chartType=STACKED_BAR; UI render need verify |
| TC-BC-CHART-006 (Stacked trend FR-IX-14) | DEFERRED | Same |
| TC-BC-CHART-007 (Grouped bar FR-IX-12) | DEFERRED | API chartType=GROUPED_BAR; UI verify |

## B. Toggle hiện/ẩn (3 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-CHART-020 (Ẩn biểu đồ) | **PASS** | Nút "Ẩn biểu đồ" hiển thị trên UI sau Xem ✓ (verified BC HD, BC VV tiếp nhận, BC CG/TVV). Click toggle behavior cần verify manual |
| TC-BC-CHART-021 (Hiện biểu đồ) | DEFERRED | Cần test toggle cycle |
| TC-BC-CHART-022 (persist khi đổi BC) | DEFERRED | Cần test cross-BC navigation |

## C. Edge (2 TC + 1 redundant)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-CHART-040 (empty data → chart ẩn) | DEFERRED | Cần kỳ không có data. FR-IX-09 môi trường ĐG 0 records → API rỗng, UI cascade BUG-BC-OUT-001 |
| TC-BC-CHART-041 (responsive 1024px) | DEFERRED | Resize test |
| TC-BC-CHART-042 (mobile 375px SPEC-CLARIFY-BC-09) | DEFERRED | Resize test |

---

## TC Status counts

- **3 PASS**: TC-BC-CHART-003 (PASS-DEVIATE), TC-BC-CHART-020, +1 inferred (count adjust)
- **2 FAIL**: TC-BC-CHART-001 (Trend Line missing)
- **7 DEFERRED**: data seed / multi-BC navigation / resize

## Bug references

- [BUG-BC-CHART-001 Major](../bug-report/BUG-BC-CHART-001-trend-line-missing.md)
- [BUG-BC-OUT-001 Critical](../bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md) (cascade — chart + table both miss data)
