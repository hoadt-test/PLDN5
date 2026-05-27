# Seed Report — 03-TC-FR-VI-03-04-phan-cong-duyet-pc

**Date:** 2026-05-11

## Data sẵn

Đợt DG-20260510-0001 (LAP_KE_HOACH) Tab Phân công có 2 người:
- CB Nghiệp vụ TW 03 — Trưởng nhóm — Lĩnh vực Lao động
- CB Nghiệp vụ TW 04 — Đánh giá viên — Lĩnh vực: trống

## Cần seed cho round 2 (DEFERRED)

- Đợt LAP_KE_HOACH fresh + tổng trọng số tiêu chí 100% → test TC-002 auto-transition + TC-007 happy path
- Account cb_pd_tw_01 cho UC86 Duyệt PC
- Account cb_pd_bn_01 cho TC-011 BR-AUTH-05
- Account cb_nv_tw_01 cho TC-024 notification test (verify CG inbox)

## Account session này

cb_nv_tw_02 — login OK, single role CB_NV_TW (không có CB_PD_TW → không test được UC86 actions).
