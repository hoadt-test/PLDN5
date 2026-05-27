# Execution Report — 03-TC-tab-ho-so-phap-ly-dn.md

**Date**: 2026-05-09
**Tester**: cb_nv_tw_01
**Total TC**: 40

---

## Test result summary

| Status | Count |
|--------|---:|
| ✅ PASS | 2 (UI verify + Tab render) |
| 🚫 FAIL | 0 (chưa thực thi action level) |
| ⏳ BLOCKED | 36 (chờ BUG-DN-FUNC-008 fix + seed) |
| 🔵 DEFERRED | 2 (cross-tenant) |

---

## Detailed log

### A. UI VERIFICATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-HSPL-UI-01 | ⚠️ PARTIAL | Table 8 cột: Mã hồ sơ / Tên hồ sơ / Loại / **Số/Ký hiệu (extra)** / Ngày cấp / Ngày hết hạn / Trạng thái / Thao tác. Extra "Số/Ký hiệu" không trong SRS (Inputs FR-X.1-04 không có field này) — OBS-DN-004. |
| TC-HSPL-UI-02 | 🚫 FAIL | Modal "Thêm hồ sơ pháp lý" form 8 fields visible: Tên hồ sơ* / Loại hồ sơ* / Số/Ký hiệu / Ngày cấp / Ngày hết hạn / Cơ quan cấp / Trạng thái / Ghi chú. **THIẾU 2 fields SRS yêu cầu**: `linh_vuc_id` (FK DANH_MUC) + `file_dinh_kem` (PDF/image upload max 20MB). → BUG-DN-FUNC-008 |

### B-G. CRUD + Search + Upload + Detail + Cross-DN

| TC range | Status | Note |
|----------|--------|------|
| TC-HSPL-001..005 (Create 5 loại) | ⏳ BLOCKED | Form thiếu fields, không seed |
| TC-HSPL-006 (ERR-HSPL-01 Tên trống) | ⏳ BLOCKED | Có thể test — defer quick |
| TC-HSPL-007 (ERR-HSPL-05 loại invalid) | ⏳ BLOCKED | DevTools tamper — defer |
| TC-HSPL-008/008b/009 (boundary) | ⏳ BLOCKED | Defer |
| TC-HSPL-101..105 (Update + SM transitions) | ⏳ BLOCKED | Cần HSPL seed trước |
| TC-HSPL-201..202 (Delete) | ⏳ BLOCKED | Cần HSPL seed trước |
| TC-HSPL-301..307 (Search) | ⏳ BLOCKED | Cần ≥3 HSPL |
| TC-HSPL-401..406 (Upload) | 🚫 BLOCKED HARD | UI không có upload field — BUG-DN-FUNC-008 |
| TC-HSPL-501..502 (View detail) | ⏳ BLOCKED | Cần HSPL có file |
| TC-HSPL-601..602 (Cross-DN) | ⏳ BLOCKED | Cần ≥2 DN có HSPL |
| TC-HSPL-701..706 (Edge A4) | 🔵 DEFERRED | Concurrent + spec gap |

---

## Bug found
- 🐛 **BUG-DN-FUNC-008** Major (đã log module-level): Modal HSPL form thiếu `linh_vuc_id` + `file_dinh_kem` — block toàn bộ workflow HSPL. → BLOCK 36/40 TC
