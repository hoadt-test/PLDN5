# FR-II-03 — Bug Report

Baseline run 2026-04-19 (Playwright + Chromium, env `103.172.236.130:3000`).
Verification 2026-04-20 (`_verify/verify-bugs.spec.ts`): tất cả candidate bug app đã verified không phải bug — chỉ còn 1 finding minor UX dưới đây.

---

## FRII03-MINOR-01 — Truy cập UUID không tồn tại bị redirect `/login` thay vì `/404` / toast `ERR-TN-02`

| Field | Value |
|---|---|
| Severity | **Minor (UX nice-to-have)** |
| Priority | P3 |
| Module | FR-II-03 / M5 — Error handling |
| TC liên quan | TC-030 |

**Hiện trạng (verify `VERIFY TC-030`):**
```
=== TC-030 — Fake UUID 11111111-2222-3333-4444-555555555555 ===
URL: http://103.172.236.130:3000/login    ← App redirect về /login
TOASTS: []
HEADINGS: []
```

**Mong đợi (theo SRS):** `ERR-TN-02 — Hỏi đáp không tồn tại hoặc đã bị xóa` (toast hoặc trang `/404`).

**Đề xuất:** Khi user đã authenticated mà truy cập UUID không tồn tại, redirect `/404` hoặc hiển thị toast `ERR-TN-02` thay vì `/login` (gây confused UX — user tưởng bị logout).

**Tác động:** Không block workflow chính. UX confusion khi user mở link cũ / bookmark hết hạn.

---

## Tổng kết

**App-side bugs sau verify: 0 critical / 0 high / 0 medium / 1 minor UX.**

| ID | Severity | Trạng thái |
|---|---|---|
| FRII03-MINOR-01 (TC-030) | Minor UX | Open — UX nice-to-have |
