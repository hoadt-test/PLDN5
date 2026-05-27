# Execution Report — `05-TC-quen-mk-kich-hoat.md` (FR-VIII-26 v3.1 NEW)

> **Date:** 2026-05-07 · **TC count:** ~44 · **TC version:** v1.0 (sinh từ SRS v3.1 sync 2026-05-07)
> **App URL:** `/auth/forgot-password`

## 1. Tổng kết

| Result | Count |
|---|---|
| ✅ PASS | 4 |
| ⚠️ PARTIAL | 1 |
| ❌ FAIL | 1 |
| 📭 SKIP (cần real email link / mock SMTP / clock-mock / DB direct) | 38 |

## 2. Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| **TC-QMK-ENUM-01** | ✅ **PASS exact** | Email lạ → response: "Yêu cầu đã được gửi. Nếu email {x} đã đăng ký trong hệ thống, link đặt lại mật khẩu sẽ được gửi đến hộp thư của bạn. **Link có hiệu lực trong 30 phút**." Match SRS v3.1 ERR-PWD-01 anti-enumerate + token 30 phút |
| TC-QMK-ENUM-02 | 📭 SKIP | Network endpoint verify (cần real link click) |
| TC-QMK-ACT-01..04 | 📭 SKIP | Workflow kích hoạt TVV/CG/NHT/DN/CB lần đầu — cần real email link click flow + MailHog |
| TC-QMK-ACT-05 | 📭 SKIP | Token vĩnh viễn 30 ngày sau — cần clock-mock |
| TC-QMK-RST-01 | ⚠️ PARTIAL | Page UI confirm token 30 phút message ✅, full reset flow cần real email link click |
| TC-QMK-RST-02..05 | 📭 SKIP | Mock clock 30 phút expiry boundary |
| TC-QMK-GUARD-01..03 | 📭 SKIP | TK TAM_KHOA/VO_HIEU_HOA/CHO_PHAN_QUYEN — cần seed |
| TC-QMK-VAL-01..08 | 📭 SKIP | Form đặt MK mới — cần real link click trước |
| TC-QMK-AUD-01..02 | 📭 SKIP | DB AUDIT_LOG verify (covered W1.1 nhật ký) |
| TC-QMK-INT-01..03 | 📭 SKIP | SM-TVV/NHT trigger — cần real activation flow |
| TC-QMK-EDGE-01..05 | 📭 SKIP | Token security + rate limit / SMTP fail |

## 3. App page structure verified

`/auth/forgot-password`:
- Heading "Quên mật khẩu"
- Note: "Nhập email tài khoản. Chúng tôi sẽ gửi link đặt lại mật khẩu nếu email khớp với một tài khoản hiện có."
- 1 field: Email (required)
- 1 button: "Gửi link đặt lại mật khẩu"
- Link "Quay lại đăng nhập" → `/login`

Submit response (toast):
- "Yêu cầu đã được gửi"
- "Nếu email {x} đã đăng ký trong hệ thống, link đặt lại mật khẩu sẽ được gửi đến hộp thư của bạn."
- "Link có hiệu lực trong 30 phút. Vui lòng kiểm tra cả thư mục spam."

## 4. Bug found

**BUG-QMK-001 (Low):** Email validation regex quá strict — reject "qtht_01@htpldn.test" với "Email không hợp lệ" mặc dù underscore + dot trong local part hợp lệ theo RFC 5322.
- **Impact:** User có email production-style với underscore/dot không reset MK được.
- **Status:** VALID — cần dev fix regex theo RFC 5322 chuẩn.

## 5. v3.1 SRS sync findings (FR-VIII-26 NEW)

✅ **Implemented core:**
- Page `/auth/forgot-password` exists
- Anti-enumerate response (ERR-PWD-01) match exact spec wording
- Token 30 phút expiry message visible
- Link "Quên mật khẩu?" trên SCR đăng nhập (verified W1.1)

📭 **Cannot verify (workflow gap):**
- Token vĩnh viễn cho kích hoạt lần đầu vs 30 phút reset — cần test real flow với 2 type of users
- SM-TVV/NHT trigger when activation — cần seed CHO_KICH_HOAT TK
- BR-AUTH-09 CB nội bộ kích hoạt vẫn dùng forgot-password flow (chưa rõ có khác workflow không)

## 6. OBS

- **OBS-QMK-001:** App tiết lộ email user nhập trong response message (repeat email back) — best practice anti-enumerate KHÔNG nên repeat email (chỉ "Nếu email đã đăng ký...") để chống timing attack chính xác hơn. Minor concern.
- **OBS-QMK-002:** Page chỉ ghi token 30 phút — không có distinction giữa kích hoạt vĩnh viễn (TVV/NHT mới) vs reset 30 phút. Cần verify workflow nhánh activation có URL khác không.
