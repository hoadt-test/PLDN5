# Seed Report — 06-TC-permission-matrix

**Run date**: 2026-05-11

## Pre-conditions

- HĐ HDTV-20260511-0001 + HDTV-20260510-0001 đang ở `donViId=00000000-0000-4000-8000-000000000001` (BTP TW).
- Không có HĐ thuộc BN/DP để test scope BR-AUTH-08.

## Tài khoản dùng/cần dùng

| Role | Username | Tested? | Note |
|------|----------|---------|------|
| CB_NV_TW | cb_nv_tw_01 | ✅ | Verified CRUD scope TW |
| CB_PD_TW | cb_pd_tw_01 | 🚫 not tested | Switch role block do rate-limit |
| QTHT | qtht_01 | 🚫 not tested | — |
| NHT | nht_01 | 🚫 not tested | — |
| TVV | tvv_01 | 🚫 not tested | — |
| CG | cg_01 | 🚫 not tested | — |
| DN | dn_01 | 🚫 not tested | — |
| CB_NV_DP | cb_nv_dp_01 | 🚫 not tested | — |
| CB_PD_BN | cb_pd_bn_01 | 🚫 not tested | — |
| CB_PD_DP | cb_pd_dp_01 | 🚫 not tested | — |
| CB_NV_BN | cb_nv_bn_01 | 🚫 not tested | — |

## Block

- 11/12 role không test được do rate-limit `/api/v1/auth/login` 429 sau ~5 lần switch trong 1h. Cần env stabilize hoặc disable rate limit cho test env.

*Generated 2026-05-11*
