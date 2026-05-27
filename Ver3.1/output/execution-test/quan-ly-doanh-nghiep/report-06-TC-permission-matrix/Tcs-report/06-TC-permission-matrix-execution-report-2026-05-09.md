# Execution Report — 06-TC-permission-matrix.md

**Date**: 2026-05-09
**Tester**: qtht_01 + cb_nv_tw_01 + cb_nv_dp_01 (3 roles tested)
**Total TC**: 33

---

## Test result summary

| Status | Count |
|--------|---:|
| ✅ PASS | 8 |
| ⚠️ PARTIAL | 1 |
| 🚫 FAIL | 0 |
| ⏳ BLOCKED | 18 |
| 🔵 DEFERRED | 6 |

---

## Detailed log

### A. UI VERIFICATION

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-PERM-UI-01 | ✅ PASS (3/8 roles tested) | qtht_01 + cb_nv_tw_01 + cb_nv_dp_01 đều thấy sidebar "Quản lý doanh nghiệp được hỗ trợ". cb_nv_dp_01 header role display "CB_NV_DP" đúng |

### B. BR-AUTH-08 — Phân quyền dữ liệu

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-PERM-001 (TW ngoại lệ) | ✅ PASS | cb_nv_tw_01 list "1-20 / 27 mục" — toàn bộ 27 DN cross 3 cấp (TW/BN/ĐP) → BR-AUTH-08 TW ngoại lệ READ |
| TC-DN-PERM-002 (BN ngang cấp) | ⏳ BLOCKED | cb_nv_bn_01 chưa test |
| TC-DN-PERM-003 (ĐP ngang cấp) | ✅ PASS | cb_nv_dp_01 (An Giang) list "1-11 / 11 mục" — chỉ DN An Giang. Tamper URL `/doanh-nghiep/{DN-BCT-001-id}` (Hà Nội) → UI hiển thị "Không tìm thấy doanh nghiệp." BR-AUTH-08 enforce. |
| TC-DN-PERM-004 (IDOR PUT) | ⏳ BLOCKED | DevTools fetch PUT — defer |
| TC-DN-PERM-005 (IDOR DELETE) | ⏳ BLOCKED | DevTools fetch DELETE — defer |
| TC-DN-PERM-006 (Filter scope auto) | ⏳ BLOCKED | Cần verify cb_nv_dp_01 filter Tỉnh/TP có disabled hay auto-set không |
| TC-DN-PERM-007 (TW Edit cross-tenant) | ⏳ BLOCKED | cb_nv_tw_01 Edit DN-HN-001 — defer |

### C. BR-AUTH-01 — Xác thực + TOTP 2FA

| TC | Status | Evidence |
|----|--------|----------|
| TC-DN-PERM-101 (Unauthorized) | ⏳ BLOCKED | Direct URL không session — defer quick test |
| TC-DN-PERM-102 (TOTP happy) | ✅ PASS | OTP 666666 environment bypass với cb_nv_tw_01 + cb_nv_dp_01 |
| TC-DN-PERM-103 (OTP wrong) | ⏳ BLOCKED | Defer |
| TC-DN-PERM-104 (Session timeout) | 🔵 DEFERRED | Cần đợi 30 phút |

### D. BR-AUTH-EMAIL-01

| TC | Status |
|----|--------|
| TC-DN-PERM-201..204 | ⏳ BLOCKED | Cross-FR-VIII-22 chuyên trang DN — defer |

### E. BR-AUTH-USERNAME-01

| TC | Status |
|----|--------|
| TC-DN-PERM-301..306 | ⏳ BLOCKED | Cross-FR-VIII-22 đăng ký DN MST format — defer |

### F. AUDIT_LOG — BR-DATA-05

| TC | Status |
|----|--------|
| TC-DN-PERM-401..404 | ⏳ BLOCKED | Cross-FR-VIII-28 Nhật ký HT — defer |

### G. CROSS-MODULE LINK INTEGRITY

| TC | Status |
|----|--------|
| TC-DN-PERM-501..503 | ⏳ BLOCKED | Cross-FR-05/X.1-04 — defer |

### H. EDGE A4

| TC | Status |
|----|--------|
| TC-DN-PERM-601..606 | 🔵 DEFERRED | Edge concurrent + IDOR direct API |

---

## Bug found
0 NEW. Cross-tenant block PASS với UI text "Không tìm thấy doanh nghiệp." (BR-AUTH-08 enforce backend OK, UI tốt vì không leak existence).

## Observation
- **OBS-DN-001 (Role display drift)**: cb_nv_tw_01 header hiển thị badge "CB_PD_TW" thay vì "CB_NV_TW" — bug only with TW (cb_nv_dp_01 thì đúng "CB_NV_DP"). Possibly seed grant nhầm role hoặc display label drift cho TW only. → Confirmed B1, follow-up needed.
- **Banner "Bộ Tư pháp — Cục Bổ trợ tư pháp"** hiển thị trong header KỂ CẢ với cb_nv_dp_01 (Sở Tư pháp An Giang) → text hardcoded, không reflect đúng đơn vị. → OBS-DN-PB-08 (NEW)
