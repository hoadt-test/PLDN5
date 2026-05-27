# Bug Report — FR-II-01

| Mục | Giá trị |
|---|---|
| **FR ID** | FR-II-01 — Quản lý thông tin hỏi đáp, vướng mắc pháp lý (UC10) |
| **Màn hình** | SCR-II-01 (`/hoi-dap`) |
| **Ngày phát hiện** | 2026-04-19 |
| **Phiên bản app** | http://103.172.236.130:3000 (snapshot 2026-04-19) |
| **Tester** | Automation suite v1.0 |

---

## BUG-FRII01-001 — Search keyword không filter dữ liệu (full-text search broken)

| Field | Value |
|---|---|
| **Severity** | High |
| **Priority** | High |
| **Type** | Functional — Search/Filter |
| **Status** | **Open — CONFIRMED** (verified 2026-04-19 qua API trực tiếp, evidence below) |
| **TCs ảnh hưởng** | TC-013, TC-017, TC-022 |

### ✅ Evidence (verified per Rule BR — 2026-04-19)

API endpoint `GET /api/v1/hoi-daps?q=...` **hoàn toàn bỏ qua `q` query parameter**, luôn trả về full list:

| Request | Expected | Actual | Verdict |
|---|---|---|---|
| `GET /api/v1/hoi-daps?page=1&pageSize=50` (no filter) | 26 items | 26 items | ✅ baseline |
| `GET /api/v1/hoi-daps?page=1&pageSize=50&q=Auto` | Chỉ 5 items chứa "auto" | **26 items** (chỉ 5/26 thực sự chứa) | ❌ filter ignored |
| `GET /api/v1/hoi-daps?page=1&pageSize=50&q=XYZ_NO_MATCH_ZZZ` | 0 items | **26 items** | ❌ filter ignored |

**Reproduce qua curl:**

```bash
# Lấy access token
OTP_TOKEN=$(curl -s -X POST http://103.172.236.130:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"canbo_tw","password":"Test@1234"}' \
  | python -c "import json,sys; print(json.load(sys.stdin)['data']['otpToken'])")

TOKEN=$(curl -s -X POST http://103.172.236.130:3000/api/v1/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d "{\"otpToken\":\"$OTP_TOKEN\",\"otpCode\":\"666666\"}" \
  | python -c "import json,sys; print(json.load(sys.stdin)['data']['accessToken'])")

# Bug confirm: q=XYZ_NO_MATCH_ZZZ vẫn trả 26 items
curl -s "http://103.172.236.130:3000/api/v1/hoi-daps?q=XYZ_NO_MATCH_ZZZ&pageSize=50" \
  -H "Authorization: Bearer $TOKEN"
# → success:true, data: [26 items], meta: { total: 26 }
```

### Steps to Reproduce
1. Login với `canbo_tw` / `Test@1234` / OTP `666666`
2. Vào "Quản lý hỏi đáp" (sidebar)
3. Tab "Tất cả" active mặc định
4. Nhập keyword bất kỳ vào ô tìm kiếm (vd: `"thuế"`, `"xyz_random_no_match"`)
5. Click "Tìm kiếm"

### Expected
- Spec: full-text search trên `noi_dung`, `ma_hoi_dap`, `nguoi_gui` (BR-DATA-08, dùng `tsvector`)
- Bảng chỉ hiển thị các bản ghi chứa keyword (case-insensitive)
- Random keyword không match → empty state

### Actual
- Bảng hiển thị **toàn bộ** danh sách như khi không có filter
- Server không apply `q` query param vào WHERE clause
- TC-013: keyword `"thuế"` trả rows không chứa `thuế` trong các trường visible
- TC-017: keyword `"kw_m3_no_match_<timestamp>"` vẫn hiển thị data → empty state không xuất hiện
- TC-022: tương tự — search không filter

### Evidence
- Test logs: `npm run test:fr-ii-01:m3 -- -g "TC-013"` → fail
- Trace: `test-results/m3-filter-search-FR-II-01--*-TC-013-*/trace.zip`

### Impact
- Người dùng không tìm được hỏi đáp theo nội dung → phải scroll toàn bộ danh sách
- Vô hiệu hóa workflow tra cứu nhanh khi data > 100 records

### Root cause hypothesis (đã narrow xuống sau API verify)
- Backend handler `GET /api/v1/hoi-daps?q=...` **không xử lý `q` query parameter**:
  - Hoặc handler không read `req.query.q` → bỏ qua hoàn toàn
  - Hoặc đọc nhưng không append vào WHERE clause của Prisma/Sequelize/raw SQL
  - Hoặc dùng tên param khác (vd `search`, `keyword`) → cần đối chiếu với frontend code để xác định param name canonical
- **KHÔNG phải** lỗi tsvector index — vì cả case match (`q=Auto`) lẫn không match (`q=XYZ_...`) đều trả full list giống nhau → handler thực sự skip filter, không phải FTS engine sai.

### Cùng share bug với FR khác
- BUG-FR2-02-03 (FR-II-02 dropdown filter not apply) — cùng pattern "frontend gửi param, backend ignore"
- BUG-FR2-09-02 (FR-II-09 keyword filter không apply) — confirmed dup theo memory

---

## Bugs hạ tầng / không thuộc FR-II-01 (đã workaround)

### BUG-CROSS01-02 (Backend) — OTP bypass thiếu claim username

| Field | Value |
|---|---|
| **Severity** | Critical (cross-FR) |
| **Status** | Open (đã có workaround tại shared layer) |

**Mô tả:** Sau khi nhập OTP `666666` và verify thành công, backend trả userInfo với `username = ""` (empty string). Frontend `AuthGuard` check `userInfo.username` truthy → drop session → redirect `/login` mọi navigation deep-link.

**Workaround đã apply:** `src/shared/fixtures/auth-fixture.ts`
- Function `installAuthStorePersistPatch`: dùng `addInitScript` chạy trước app JS mỗi navigation, hook `Storage.prototype.setItem` để re-inject `username` từ test fixture vào `auth-store.userInfo.username`
- Cùng workaround đã ghi nhận trong `automation/CLAUDE.md` cho FR-II-CROSS-01

**Cần fix backend:** OTP verify response phải kèm `username` trong claim/payload.

### Deep-link `/hoi-dap` reject session

Sau khi login, `page.goto('/hoi-dap')` trực tiếp → app redirect `/login`. Click sidebar menu (`button.nav-item:has-text("Quản lý hỏi đáp")`) → SPA navigate OK.

**Workaround:** Tất cả test dùng `HoiDapListPage.navigateViaMenu()` thay vì `gotoDirect()`.

**Cần fix app:** middleware route guard phải tolerant với deep-link sau OTP (kiểm tra session từ sessionStorage hoặc refresh token, không reject nếu chưa có "menu intent").

---

## Tổng kết

| Bug ID | Severity | Status | Owner | Note |
|---|---|---|---|---|
| BUG-FRII01-001 | High | Open | Backend | Search keyword không filter |
| BUG-CROSS01-02 | Critical (shared) | Open | Backend | OTP claim thiếu username |
