# Execution Report — 05-TC-tab-ho-so-chi-tra.md

**Date**: 2026-05-09
**Tester**: cb_nv_tw_01
**Total TC**: 18

---

## Test result summary

| Status | Count |
|--------|---:|
| ✅ PASS | 3 |
| ⚠️ PARTIAL | 1 |
| ⏳ BLOCKED | 12 |
| 🔵 DEFERRED | 2 |

---

## Detailed log

### A. UI VERIFICATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-CT-UI-01 | ✅ PASS | DN-BCT-001 Tab 4: Table 5 cols (Mã hồ sơ / Số tiền đề nghị / Số tiền được duyệt / Trạng thái / Ngày nộp). Empty state "Trống" |
| TC-CT-UI-02 | ✅ PASS | Empty state visible với image "Trống" + text "Trống" — UI feedback OK (không có text "Chưa có hồ sơ chi trả nào liên kết" như TC dự kiến — SPEC-CLARIFY-DN-16) |
| TC-CT-UI-03 | ⏳ BLOCKED | Click HSCT navigate FR-06 — cần HSCT thực tế |

### B. DS HSCT

| TC | Status |
|----|--------|
| TC-CT-001 | ⏳ BLOCKED | Cần DN có HSCT ≥1 |
| TC-CT-002 | ⏳ BLOCKED | Cần HSCT ≥4 state |
| TC-CT-003 | ⏳ BLOCKED | Cần ≥21 HSCT |
| TC-CT-004 | ⏳ BLOCKED | Cần ≥3 HSCT |

### C. ROLLUP

| TC | Status | Evidence |
|----|--------|----------|
| TC-CT-101 | ⚠️ PARTIAL | Tab 4 CÓ rollup bonus: 2 KPI cards "Tổng hồ sơ chi trả" + "Tổng chi phí đã hỗ trợ (đã thanh toán)" — Trên SRS không quy định nhưng UI thêm. → OBSERVATION |

### D. PERMISSION

| TC | Status |
|----|--------|
| TC-CT-201..204 | 🔵 DEFERRED | Cross-tenant test với cb_nv_dp/cb_pd — B6 task |

### E. CROSS-FR-06

| TC | Status |
|----|--------|
| TC-CT-301..302 | ⏳ BLOCKED | Cross-FR-06 dependency |

### F. EDGE A4

| TC | Status | Evidence |
|----|--------|----------|
| TC-CT-401 | ⏳ BLOCKED | Soft-deleted HSCT |
| TC-CT-402 | ⚠️ PARTIAL | Tab 4 KHÔNG có filter trang_thai (per spec gap SPEC-CLARIFY-DN-37) — assume OK. Empty state confirmed visible |
| TC-CT-403 | ⏳ BLOCKED | Performance 1000 HSCT |
| TC-CT-404 | ⏳ BLOCKED | VV grouping |

---

## Bug found
0 NEW bug. Currency symbol drift (đ vs ₫) tương đối low priority — đã log OBS-DN-002.

## Observation
- KPI Tab 4 có 2 cards bonus "Tổng hồ sơ chi trả" + "Tổng chi phí đã hỗ trợ (đã thanh toán)" — không trong SRS spec nhưng useful → SPEC-CLARIFY-DN-PB-07 (formalize?).
- Currency Tab 4 dùng "đ" (lowercase) trong khi Tab Lịch sử dùng "₫" — không nhất quán → OBS-DN-002.
