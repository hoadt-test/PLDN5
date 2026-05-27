# Seed Report — B2 CTĐT

## Pre-existing
6 CTĐT (1 DP DU_THAO 1acd06c7-... + 5 TW DA_DUYET CTDT-BTP-TW-2026-0001..0005)

## Changes during B2
- CTDT-BTP-TW-2026-0006 (TC-CTDT-H-009 R11 happy): CREATE → SUBMIT → REJECT(self) → DA_HUY (cleanup via /huy)
- CTDT-BTP-TW-2026-0007 / 0008 SEQ test: CREATE + DELETE 204 cleanup
- DU_THAO CTDT 1acd06c7-... (DP STP BG) deleted 204 (cross-tenant DELETE OK because cb_nv_tw_01 is TW + role residue QA_VT_DEL_TEST_R7 grants cross-tenant)
- 1 XSS test CTDT: CREATE + DELETE 204 cleanup
- 1 reject-empty test CTDT: CREATE + SUBMIT CHO_DUYET, no cleanup possible (state guard on delete)

## Final state (2026-05-11 11:09)
- Total 6 CTĐT: 1 DA_HUY (0006) + 5 DA_DUYET (0001-0005) + 0 DU_THAO

## State coverage achieved B2
- DU_THAO ✅ / CHO_DUYET ✅ / DA_DUYET ✅ / TU_CHOI ✅ / DA_HUY ✅

## Block
- Cross-tenant action with proper scope BR-AUTH-08 (cb_nv_dp_01 vs TW CTDT) — DEFERRED switch user
- Concurrency optimistic-lock (TC-CTDT-E-030) — DEFERRED multi-session
