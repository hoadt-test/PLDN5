# BUG-AUTH-W24-002 — Token bị thu hồi sau backend 5xx (và một số 4xx)

**Severity**: 🔴 Critical (UX block)
**Module**: Auth middleware (cross-module, surfaced trên W2.4 CT HTPLDN)
**Ngày phát hiện**: 2026-05-11
**Account**: cb_nv_tw_01

## Mô tả

Token (cookie `access_token`) bị revoke (server side) sau khi backend trả về một số lỗi 5xx/4xx, trong khi không có lý do logic nghiệp vụ để invalidate session. Sau khi revoke, mọi request tiếp theo trả 401 `ERR-AUTH-SYS-00-03` "Token đã bị thu hồi". UI redirect user về `/login` mà không có toast/alert giải thích.

## Repro patterns đã quan sát

### Pattern A — PATCH với validation error 422 missing `version`

```
POST /api/v1/chuong-trinh-htpls          → 201 (token OK)
PATCH /api/v1/chuong-trinh-htpls/:id      (body thiếu version)
                                           → 422 ERR-VAL-SYS-00-01 "version must be integer"
PATCH /api/v1/chuong-trinh-htpls/:id      (retry với version=1)
                                           → 401 ERR-AUTH-SYS-00-03 token revoked
```

### Pattern B — Sau DELETE/PATCH liên tiếp gần nhau

```
PATCH /:id          → 200 (token OK)
DELETE /:id         → 401 token revoked  (DELETE itself returned 401, không phải 200/204)
GET /auth/me        → 401 token revoked
```

### Pattern C — Sau backend 500 (BUG-CT-W24-001 trigger)

```
POST /:id/submit    → 200 (token OK)
POST /:id/withdraw  → 500 ERR-SYS-00-00-01
POST /:id/withdraw  → 500 (retry)
GET /:id            → 401 token revoked
GET /auth/me        → 401 token revoked
```

### Pattern D — UI form submit gây redirect login mặc dù vừa submit

Click `[Tạo chương trình]` trên form → `GET /api/v1/auth/me` returned 401 → redirect /login.
Repro 100% trên session với form submission từ /ct-htpldn/tao-moi.

## Impact

1. **UX**: User mất dữ liệu form đang nhập, bị kick về login. Không có toast "session expired".
2. **Rate-limit cascade**: Sau khi bị kick, user re-login → có thể bị rate-limit 60-95s ("Bạn đã thử quá nhiều lần. Vui lòng đợi khoảng 1 phút").
3. **QA blocked**: Không thể chain >2 mutation operations trong cùng session.
4. **Production risk**: Users encountering server errors (500) sẽ tự động bị logout → tăng helpdesk requests + giảm trust.

## SRS verify

Search trong:
- `srs-fr-15-ct-htpldn-v3.1.md`
- `srs-fr-10-quan-tri-v3.1.md` (Quản trị hệ thống/Auth)
- `srs-v3.5.md`
- `CHANGELOG-v3-to-v3.1.md`

→ KHÔNG có rule "5xx revoke token" hoặc "PATCH validation 422 revoke token".

Token revoke đúng spec chỉ khi:
- Logout chủ động
- Password change
- Forced session termination (admin action)
- Token expiry (exp claim)

→ Bug confirmed VALID. Backend middleware đang revoke token sai cases.

## Suggested investigation

1. Kiểm tra refresh-token rotation middleware: có thể đang rotate token sau mỗi response và race condition khiến new token chưa kịp set cookie trước khi browser tiếp request kế.
2. Kiểm tra exception handler: 5xx chưa được catch đúng → propagate fail tới auth middleware → flag token suspicious → revoke.
3. Kiểm tra rate-limit table: rate-limit hit có vô tình revoke token không.

## Status

- ⏳ **Open** — chờ dev fix
- Tag: `ship-blocker`, `auth`, `cross-module`, `UX`
