# Bug Report — 06-TC-permission-matrix

**Date**: 2026-05-09

## Bugs phát hiện trong B6
0 NEW VALID bug.

## Observations B6-specific:
- **OBS-DN-PB-08 (NEW)**: Banner header "Bộ Tư pháp — Cục Bổ trợ tư pháp" HARDCODED — không reflect đúng đơn vị của user login (cb_nv_dp_01 thuộc Sở Tư pháp An Giang per users.csv). UI cosmetic issue, không ảnh hưởng business. Log SPEC-CLARIFY.
- **OBS-DN-001 cross-ref**: Role badge "CB_PD_TW" cho cb_nv_tw_01 (CB_NV_TW seed) — TW only (cb_nv_dp_01 đúng "CB_NV_DP"). Likely seed grant bug hoặc display-label drift cho TW.

---

**Status**: 0 NEW bug. Cross-tenant security verified OK.
