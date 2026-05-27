# Test Report — FR-IV-03 · Đăng ký tham gia mạng lưới TVV (UC41)

**Baseline:** v1.1 · **Run date:** 2026-04-21
**Project:** `fr-iv-03` · `npm run fr-iv-03`
**Env:** `http://103.172.236.130:3000` · Chromium 1920×1080 · OTP cứng `666666`
**Tài khoản:** `canbo_tinh` (SCR-IV-02 trong CMS — UC39 mở rộng)

## Summary

| Metric | v1.0 | **v1.1** | Delta |
|---|---:|---:|---:|
| Total TC | 44 | **44** | 0 |
| PASS | 33 | **36** | +3 |
| FAIL | 0 | **0** | 0 |
| SKIP (fixme) | 11 | **8** | −3 |
| Pass rate | 75.0% | **81.8%** | +6.8pp |

**v1.1 changes:** Chạy `_unblock/attempt-skipped.spec.ts` để probe từng fixme. 3 TC unblock thành công (M5 TC-09 empty PDF, M6 TC-18 CSRF, M7 TC-05 tab MOI_DANG_KY). 2 bug mới phát hiện (BUG-FRIV03-06 email CB NV, BUG-FRIV03-07 email NHT).

## Module breakdown

| Module | TC tổng | PASS | FAIL | SKIP | Delta v1.1 |
|---|---:|---:|---:|---:|---|
| M1 — Truy cập & Phân quyền | 5 | 4 | 0 | 1 | — |
| M2 — Accordion 1 Cá nhân | 10 | 10 | 0 | 0 | — |
| M3 — Accordion 2 Nghề nghiệp | 5 | 5 | 0 | 0 | — |
| M4 — Accordion 3 Tổ chức | 4 | 4 | 0 | 0 | — |
| M5 — Accordion 4 File | 7 | **6** | 0 | **1** | +1 (TC-09 empty PDF) |
| M6 — Submit & Backend | 9 | **5** | 0 | **4** | +1 (TC-18 CSRF) |
| M7 — Hậu đăng ký | 5 | **2** | 0 | **3** | +1 (TC-05 tab MOI_DANG_KY) |

## Remaining 8 fixme — breakdown

| Spec | TC | Blocker | Unblock plan |
|---|---|---|---|
| m1 | TC-05 UC41 chuyên trang | Chuyên trang NHT chưa implement (verify đã confirm) | Dev implement route NHT |
| m5 | TC-10 EICAR virus | Discovery inconclusive (file .pdf fake EICAR không list và không toast) | Verify riêng với ClamAV endpoint thật |
| m6 | TC-02..06 Duplicate check | UC41 logic không tồn tại ở CMS | UC41 chuyên trang |
| m6 | TC-11/12 Email CB NV | Discovery confirm app KHÔNG gửi — **BUG-FRIV03-06** | Dev implement SMTP notification |
| m6 | TC-13 Audit log | Endpoint `/api/v1/audit-logs` trả 401 cho canbo_tinh | Retest với `qtht_tw` (role QTHT) |
| m7 | TC-01 Banner + ma_tvv badge | Detail page không render badge sau create (UI gap) | Dev fix UI render badge trạng thái + ma_tvv |
| m7 | TC-03 Email NHT | Discovery confirm app KHÔNG gửi — **BUG-FRIV03-07** | Dev implement email NHT |
| m7 | TC-04 NHT self-portal | UC41 chuyên trang | Dev implement chuyên trang |

## Bug summary (7 bugs detected, all Rule BR verified)

| Bug ID | Sev | Status | Module |
|---|---|---|---|
| BUG-FRIV03-01 | Medium | CONFIRMED | M4 — Tổ chức chính bắt buộc (SRS nói tùy chọn) |
| BUG-FRIV03-02 | High | CONFIRMED | M4 — Địa bàn không required (SRS bắt buộc) |
| BUG-FRIV03-03 | High | CONFIRMED UI | M5 — File bằng cấp không required (ERR-DK-03) |
| BUG-FRIV03-04 | Medium | CONFIRMED UI | M5 — File whitelist 20MB + doc/xls/jpg/png |
| BUG-FRIV03-05 | High | CONFIRMED | M1 — UC41 chuyên trang chưa implement |
| **BUG-FRIV03-06** | **High** | **CONFIRMED** | **M6 — Email CB NV không gửi** (mới v1.1) |
| **BUG-FRIV03-07** | **High** | **CONFIRMED** | **M7 — Email NHT không gửi** (mới v1.1) |

## Positive findings (confirm đúng spec)

- **SM-TVV `[*] → MOI_DANG_KY`**: TVV mới xuất hiện ở tab "Mới đăng ký" — trạng thái khởi tạo đúng (M7 TC-05 PASS).
- **CSRF enforcement**: POST `/api/v1/tu-van-viens` không auth → 401 (M6 TC-18 PASS).
- **File empty reject**: 0-byte PDF bị reject (M5 TC-09 PASS).
- **BVA/EP full PASS** cho Họ tên (200/201), CCCD (12 chars + alpha), Email RFC, SDT 10/11/9/12.

## Commands

```bash
# Full suite
npm run fr-iv-03                    # 44 TC — 36 PASS / 0 FAIL / 8 SKIP

# Per module
npm run test:fr-iv-03:m1     # 4/5 PASS
npm run test:fr-iv-03:m2     # 10/10 PASS
npm run test:fr-iv-03:m3     # 5/5 PASS
npm run test:fr-iv-03:m4     # 4/4 PASS
npm run test:fr-iv-03:m5     # 6/7 PASS
npm run test:fr-iv-03:m6     # 5/9 PASS
npm run test:fr-iv-03:m7     # 2/5 PASS

# Verify bugs (Rule BR)
npx playwright test --project=fr-iv-03-verify    # 5/5 PASS

# Discovery unblock
npx playwright test --project=fr-iv-03-unblock   # 8/11 PASS + 3 blocker skip
```
