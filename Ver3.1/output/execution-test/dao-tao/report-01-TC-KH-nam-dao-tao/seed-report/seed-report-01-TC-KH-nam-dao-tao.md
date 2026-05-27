# Seed Report — B1 KH năm

## Pre-existing seed (2026-05-11 11:00 UTC)

| Mã | Tên | Trạng thái | Cấp | donViId |
|----|-----|-----------|-----|---------|
| KH-20260509-0003 | KH ĐT năm 2026 - DP STP BG - R9 | NHAP | DP | ...8002-...0008 |
| KH-20260509-0002 | KH ĐT năm 2026 - BN BTC - R9 | TU_CHOI | BN | ...8001-...0002 |
| KH-20260509-0001 | KH ĐT năm 2026 - TW BTP - R9 | NHAP | TW | ...8000-...0001 |
| KH-20260508-0006 | KH ĐT năm 2026 - DP STP BG - R8 | DA_CONG_KHAI | DP | — |
| KH-20260508-0005 | KH ĐT năm 2026 - BN BTC - R8 | DA_CONG_KHAI | BN | — |
| KH-20260508-0004 | KH ĐT năm 2026 - TW BTP - R8 | DA_DUYET | TW | — |
| KH-20260508-0001 | KH ĐT năm 2026 - TW BTP | DA_CONG_KHAI | TW | — |

Coverage: NHAP/TU_CHOI/DA_DUYET/DA_CONG_KHAI ✅ — thiếu CHO_DUYET (tạo runtime).

## Records created/modified during B1 execution

| Action | Mã | ID | Status sau |
|--------|----|----|-----------|
| CREATE then DELETE (cleanup) | KH-20260511-0001 (empty name BUG repro) | da2528d7-... | deleted 204 |
| CREATE then DELETE (cleanup) | KH-20260511-0002 (zero budget) | 290a2926-... | deleted 204 |
| CREATE then DELETE (cleanup) | KH-20260511-0003 (update test) | 220cd594-... | deleted 204 |
| Advance | KH-20260509-0001 (R9 TW) | 5819d2b7-... | NHAP → CHO_DUYET → DA_DUYET → DA_CONG_KHAI → DA_DUYET (unpublish) |

## State coverage achieved
- NHAP / CHO_DUYET / DA_DUYET / TU_CHOI / DA_CONG_KHAI (full)
- Soft-delete verified

## Blocker
- Cross-tenant negative cần switch user (cb_nv_bn_01 / cb_pd_bn_01) — DEFERRED Wave permission.
