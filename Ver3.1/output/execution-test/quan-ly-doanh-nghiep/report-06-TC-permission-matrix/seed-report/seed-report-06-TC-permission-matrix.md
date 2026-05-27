# Seed Report — 06-TC-permission-matrix

**Date**: 2026-05-09
**TC file**: `06-TC-permission-matrix.md` (33 TC)

## Pre-existing data (verified per role)

| Role | Username | Đơn vị | DN scope visible |
|------|----------|--------|--------:|
| QTHT | qtht_01 | BTP-TW | 27 (toàn cục) |
| CB_NV_TW | cb_nv_tw_01 | BTP-TW | 27 (TW ngoại lệ) |
| CB_NV_DP | cb_nv_dp_01 | STP-AG | 11 (chỉ An Giang) |
| ... khác | per users.csv | various | (untested) |

## Data seeded
KHÔNG seed thêm.

## Block reasons
- TC-DN-PERM-101..104 (BR-AUTH-01 OTP): tested partial qua login flow
- TC-DN-PERM-201..204 (BR-AUTH-EMAIL-01): cross-FR-VIII-22 chuyên trang DN
- TC-DN-PERM-301..306 (MST format negative): cross-FR-VIII-22 đăng ký DN
- TC-DN-PERM-401..404 (AUDIT_LOG): cross-FR-VIII-28 Nhật ký HT
- TC-DN-PERM-601..606 (Edge): defer
