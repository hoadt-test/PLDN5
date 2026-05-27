# Execution Report — 04-TC-tab-lich-su-ho-tro.md

**Date**: 2026-05-09
**Tester**: cb_nv_tw_01
**Total TC**: 19

---

## Test result summary

| Status | Count |
|--------|---:|
| ✅ PASS | 4 |
| ⚠️ PARTIAL | 1 |
| 🚫 FAIL | 1 |
| ⏳ BLOCKED | 9 |
| 🔵 DEFERRED | 4 |

---

## Detailed log

### A. UI VERIFICATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-LS-UI-01 | ✅ PASS | DN-BCT-001 Tab 3: 3 KPI cards "Tổng vụ việc=3, VV hoàn thành=0, Tổng chi phí=0 ₫" — chính xác per SRS:382 |
| TC-LS-UI-02 | ✅ PASS | Table 4 cols: Mã / Tiêu đề / Trạng thái / Ngày tiếp nhận. 3 row VV hiển thị (VV-006/005/001 + DA_PHAN_CONG + 7/5/2026) |
| TC-LS-UI-03 | 🚫 FAIL | Mã VV `VV-BTP-TW-20260507-006` là **StaticText**, KHÔNG phải link/button → click không navigate sang FR-05 chi tiết VV. → BUG-DN-FUNC-009 |

### B. KPI ACCURACY

| TC | Status | Evidence |
|----|--------|----------|
| TC-LS-001 | ✅ PASS | KPI 1 = 3 (đếm VV active của DN-BCT-001) — chính xác cột "Số lần HT" trong list (DN-BCT-001 = 3) |
| TC-LS-002 | ⏳ BLOCKED | Cần VV state HOAN_THANH — env 0 |
| TC-LS-003 | ⚠️ PARTIAL | Tổng chi phí = 0₫ (DN-BCT-001 không có VV với chi phí). Format VND có "₫" symbol đúng SRS |
| TC-LS-004 | ⏳ BLOCKED | DN không có VV → cần test với DN-NEW-SN1 (DN với 0 VV) — defer |
| TC-LS-005 | 🔵 DEFERRED | Counter sync — cross-FR-05 |
| TC-LS-006 | 🔵 DEFERRED | Counter sync after delete — cross-FR-05 |

### C. PAGINATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-LS-101 | ⏳ BLOCKED | Cần DN có ≥21 VV |
| TC-LS-102 | ✅ PASS | Sort default (3 VV ngày 7/5 cùng nhau) — verified at DN-BCT-001 |
| TC-LS-103 | ✅ PASS | Cross-DN isolation — DN-BCT-001 chỉ thấy 3 VV của mình |

### D. PERMISSION

| TC | Status |
|----|--------|
| TC-LS-201..203 | 🔵 DEFERRED | Cần test với cb_nv_dp/cb_pd cross-tenant — B6 task |

### E. EDGE A4

| TC | Status |
|----|--------|
| TC-LS-301..305 | ⏳ BLOCKED | Counter desync, performance 1000 VV — env không support |

---

## Bug found
- 🐛 **BUG-DN-FUNC-009** Medium (đã log module-level): Mã VV không clickable trong Tab Lịch sử
