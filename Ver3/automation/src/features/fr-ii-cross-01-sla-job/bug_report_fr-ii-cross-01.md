# Bug Report — FR-II-CROSS-01

Baseline: v1.1 — 2026-04-19

## BUG-CROSS01-01 — App không gửi OTP login vào MailHog (lỗi cũ, đã mitigate)

| Field | Value |
|---|---|
| Severity | Blocker |
| Priority | P0 |
| Module | Auth / SMTP config |
| Trạng thái | Mitigated (dev đã set OTP mặc định 666666 tránh phụ thuộc SMTP) |
| Reproduced | 2026-04-19 sáng |

### Steps

1. `curl http://103.172.236.130:8025/api/v2/messages` → `{"total":0,...}` rỗng
2. POST `/api/v1/auth/login` với `canbo_tw` trả 200 báo "đã gửi OTP"
3. Poll MailHog 60s+ vẫn rỗng

### Mitigation

Dev đã hardcode OTP = `666666` cho mọi tài khoản trong môi trường test. Automation bỏ MailHog OTP poll, fill thẳng `666666`. Xem `feedback_otp_default.md` trong memory.

---

## BUG-CROSS01-02 — OTP=666666 dev bypass login OK nhưng AuthGuard drop session cho route business (NEW 2026-04-19)

| Field | Value |
|---|---|
| Severity | High |
| Priority | P1 |
| Module | Auth / AuthGuard |
| Trạng thái | Open |
| Ảnh hưởng | Chặn mọi UI test cần navigate `/hoi-dap`, `/cau-hinh-he-thong`, và các route business khác sau login bằng OTP bypass |

### Steps to reproduce

1. Playwright fresh context, mở `http://103.172.236.130:3000/login`
2. Fill username=`canbo_tw`, password=`Test@1234`, click Đăng nhập → màn OTP hiện ra
3. Fill OTP 6 ô = `666666` → auto-submit
4. URL chuyển `/dashboard` (login thành công)
5. `page.goto('/hoi-dap')` → redirect ngay về `/login` (AuthGuard reject)

### Expected

Sau login thành công, user `canbo_tw` (Cán bộ TW) phải access được `/hoi-dap` (spec SCR-II-01 dành cho CB nghiệp vụ).

### Actual

Redirect `/login`. Playwright test `M2_UI_ROUTE_GUARD` FAIL với message:
```
Expected: URL contain '/hoi-dap'
Received: 'http://103.172.236.130:3000/login'
```

### Root cause nghi vấn

Khi login qua OTP=666666, backend trả `sessionStorage.auth-store.userInfo` thiếu claim `username` (observed: `"username": ""`). AuthGuard dùng `username` để check quyền → claim rỗng → reject → redirect `/login`.

Observed via Playwright evaluate:
```json
{
  "state": {
    "userInfo": {
      "id": "11111111-0001-4000-8000-000000000003",
      "username": "",  // ← RỖNG
      "hoTen": "Cán bộ TW",
      ...
    }
  }
}
```

### Đề xuất fix

Backend endpoint `POST /api/v1/auth/login/verify-otp` (hoặc tương đương) khi nhận OTP `666666` cần populate đầy đủ user claims từ DB (theo `otpToken` → user record), bao gồm `username`. Hiện đang trả userInfo với `username=""`.

### Evidence

- `test-results/m2-query-filter-*/error-context.md` — page snapshot hiển thị login page thay vì /hoi-dap
- `test-results/m2-query-filter-*/test-failed-1.png` — screenshot

### Reproducibility

100% — 5/5 lần thử với canbo_tw, qtht_tw, và lanhdao_tw (đều FAIL /hoi-dap).

### Vacuous trap phát hiện

Baseline v1.0 (2026-04-19 sáng) có test `M3M4_OBSERVE_01` PASS giả do thiếu URL assertion: loop over `distinctBadges = []` (vì page là /login, không có `.ant-tag`) → vacuous truth. Baseline v1.1 thêm `expect(page.url()).toContain('/hoi-dap')` → lộ bug. Đây là ví dụ điển hình cho Rule SF (Spec-Faithful assertion).
