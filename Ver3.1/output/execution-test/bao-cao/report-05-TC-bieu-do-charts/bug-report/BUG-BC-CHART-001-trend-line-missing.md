# BUG-BC-CHART-001 — Trend Line chart MISSING cho BC có spec "X + Trend"

| Field | Value |
|-------|-------|
| **Severity** | 🟠 Major — Functional gap |
| **Module** | FR-11 (W5.2 Báo cáo Thống kê) — SCR-IX-01 chart rendering |
| **TC liên quan** | TC-BC-CHART-001, TC-BC-CHART-002, TC-BC-REP-001, TC-BC-SM-02, TC-BC-SM-05 |
| **Status** | OPEN (NEW Phase B 2026-05-11) |
| **2-source verified** | ✅ NotebookLM + SRS srs-fr-11:1054-1080 (Mapping 23 BC chartType column) |

---

## Mô tả

Per SRS srs-fr-11:1054-1080 mapping table, **8 BC** có spec chart bao gồm Trend/Line:

| UC | BC | Chart spec |
|---|---|---|
| UC124 (FR-IX-01) | BC HD | **Donut + Trend** |
| UC125 (FR-IX-02) | BC VV tiếp nhận | **Bar + Trend** |
| UC128 (FR-IX-05) | BC VV theo thời gian | **Line chart trend** |
| UC130 (FR-IX-07) | BC KH đã DR | **Bar + Trend** |
| UC133 (FR-IX-10) | BC Chất lượng ĐT | **Bar + Line** |
| UC142 (FR-IX-19) | BC Chi phí theo TG | **Line chart trend** |
| UC143 (FR-IX-20) | BC Số lượng CT | **Bar + Trend** |
| UC146 (FR-IX-23) | BC CT theo TG | **Line chart trend** |

API backend returns `theoKy[]` / `data[trend]` / `trendData[]` array đầy đủ data points (verified API responses cho cả 8 BC trên).

UI render **CHỈ chart đầu** (Donut/Bar/...) — **MISSING Trend Line chart** hoàn toàn.

Ví dụ FR-IX-01 BC HD:
- API: `theoKy: [{ky:"2026-05",soLuong:20},{ky:null,soLuong:6}]` ✓
- UI: Donut by lĩnh vực render ✓. Line trend KHÔNG render ❌.

Ví dụ FR-IX-05 BC VV theo thời gian (spec chỉ có Line chart):
- API: `data: [trend points]`, `chartType: "LINE"` ✓
- UI: chart Line KHÔNG render ❌

---

## SRS NGUYÊN VĂN

**SRS srs-fr-11:1058**: BC Số lượng hỏi đáp → Biểu đồ: **Donut + Trend**

**SRS srs-fr-11:1062**: BC Vụ việc theo thời gian → Biểu đồ: **Line chart trend**

**SRS srs-fr-11:1076**: BC Chi phí theo thời gian → Biểu đồ: **Line chart trend**

---

## Reproduce

1. Login `cb_nv_tw_01`.
2. `/bao-cao` → chọn "BC Số lượng hỏi đáp" → kỳ Tháng → Xem.
3. Observe: chỉ Donut hiển thị, không có Line trend.

Repeat cho 7 BC còn lại trong bảng trên — tất cả MISSING Trend Line.

---

## Impact

- 🟠 BC mất chiều phân tích xu hướng theo kỳ — không phù hợp mục đích báo cáo định kỳ.
- 🟠 FR-IX-05, FR-IX-19, FR-IX-23 (chỉ có Line chart, không có chart khác) → UI không render chart nào cả (sau khi click Xem, chỉ có bảng raw).

---

## Suggested fix

Add `<LineChart>` component vào BaoCaoView khi `chartType` chứa "LINE" hoặc `chartTypes` array có "LINE", dùng `theoKy[]` / `data[]` / `trendData[]` từ API response làm data source.
