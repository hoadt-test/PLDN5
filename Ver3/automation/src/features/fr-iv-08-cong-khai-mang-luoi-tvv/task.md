# Automation Generation Progress — FR-IV-08 Công khai mạng lưới TVV (UC46)

**Source:** `output/test_cases_FR-IV-08_cong-khai-mang-luoi-tvv.md` (72 TC, 9 modules)
**Target:** Playwright + TypeScript, Desktop Chromium 1920×1080
**App URL:** http://103.172.236.130:3000 · **MailHog:** http://103.172.236.130:8025 · **OTP:** 666666

## Progress

- [x] Bước 1: Phân tích test cases + setup feature folder
- [x] Bước 2: Recon DOM (reuse POM FR-IV-01 + defensive selectors)
- [x] Bước 3: Thiết kế POM (CongKhaiActions + OpenTvvHelper)
- [x] Bước 4: Mock API Cổng PLQG (page.route() 2xx/500/401/400/timeout/sequence)
- [x] Bước 5: Sinh 9 spec files M1-M9 (72 TC)
- [x] Bước 6: Register config + chạy + auto-heal — **4 PASS / 0 FAIL / 68 SKIP** (30 fixme), Rule BR áp dụng M1_05 false-positive WITHDRAWN

## Kết quả cuối

| Module | PASS | FAIL | SKIP | fixme |
|--------|-----:|-----:|-----:|------:|
| M1 Auth | 4 | 0 | 4 | 0 |
| M2 Publish | 0 | 0 | 7 | 0 |
| M3 Unpublish | 0 | 0 | 4 | 0 |
| M4 Batch | 0 | 0 | 9 | 3 |
| M5 State Gate | 1 | 0 | 10 | 4 |
| M6 API Retry | 0 | 0 | 13 | 7 |
| M7 Auto-unpublish | 0 | 0 | 5 | 4 |
| M8 Audit | 0 | 0 | 8 | 7 |
| M9 UX | 0 | 0 | 7 | 5 |
| **Total** | **4** | **0** | **68** | **30** |

Xem chi tiết + điều kiện unblock fixme tại `test_report_fr-iv-08.md`.

## Test Cases to Automate

| Module | TC Count | File | Scope |
|--------|---------:|------|-------|
| M1 Auth | 8 | `m1-authorization.spec.ts` | Role visibility, cross-unit, 401/403 |
| M2 Single Publish | 7 | `m2-single-publish.spec.ts` | Confirm modal, payload, UI state, badge |
| M3 Single Unpublish | 4 | `m3-single-unpublish.spec.ts` | Hủy công khai, tái công khai |
| M4 Batch | 9 | `m4-batch.spec.ts` | Checkbox multi, mix-state, boundary 50 |
| M5 State Gate | 11 | `m5-state-gate.spec.ts` | ERR-CK-01 cho 6 state, ERR-CK-02 completeness |
| M6 API Retry | 13 | `m6-api-retry.spec.ts` | page.route() mocks cho 2xx/500/401/400/timeout |
| M7 Auto-unpublish | 5 | `m7-auto-unpublish.spec.ts` | Tích hợp FR-IV-12 |
| M8 Audit | 8 | `m8-audit.spec.ts` | Hầu hết fixme — cần DB admin |
| M9 UX/Concurrency | 7 | `m9-ux-concurrency.spec.ts` | Toast, idempotency, 409 |
| **Total** | **72** | | |

## Run commands

```bash
npm run fr-iv-08                     # chạy toàn bộ FR
npm run test:fr-iv-08:m1             # 1 module
npx playwright test --project=fr-iv-08 -g "TC_M2_01"   # 1 TC
```
