# Bug Report — HDSD Embed Screenshots Session

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN |
| **Môi trường** | `http://103.172.236.130:3000/` |
| **Người test** | QA Automation (`duynv050600@gmail.com`) |
| **Ngày** | 2026-05-12 |
| **Loại test** | UI Embed Screenshots (HDSD) — kết hợp Permission + Functional check |
| **Round** | 1 (initial run) + 2 (re-run UC65 NHT + 12 marker TVCG) |
| **Tài liệu tham chiếu** | `output/HDSD/prompt-embed-screenshots.md`, `output/HDSD/seed-data-required.md` |

---

## Tổng hợp

Phát hiện **5 lỗi** có SRS reference cụ thể trong quá trình chạy pipeline chụp ảnh + embed inline cho 4 file HDSD. Các bug nằm rải ở 3 module: Vụ việc (UC65), Auth/Account seed, TVCS chuyên gia (UC48/UC60/UC65/UC147/UC148/UC152).

### Severity breakdown

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 5    | 1        | 3     | 1      | 0     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|-------------------|-------|--------|
| BUG-HDSD-001 | Critical | P0 | Permission | HDSD-CBNV-UC65 | `FR-V.I-15` / `SCR-V.I-03 Accordion 6` | NHT 403 khi mở chi tiết VV đã được phân công | ⚠️ STILL_VALID 2026-05-13 |
| BUG-HDSD-002 | Major | P1 | Data | HDSD-TVCG-* | `BR-AUTH-01` (login canonical accounts) | 6 account TVV/CG trong `users1.csv` không có trong DB env | Open (out of scope verify) |
| BUG-HDSD-003 | Major | P1 | Permission | HDSD-TVCG-UC60/65/152 | `BR-AUTH-XX` RBAC CG · `FR-IV.X-XX` TVCS | Sidebar CG có link "Tư vấn chuyên sâu" nhưng route trả 403 hardcode | ⚠️ STILL_VALID 2026-05-13 |
| BUG-HDSD-004 | Major | P1 | UI/UX | HDSD-TVCG-UC147/148 | `FR-IV.X-XX` UC147/UC148 · `SCR-IV.X-XX` | Trang TVCS danh sách + tìm kiếm render layout nhưng main BLANK, no XHR fired | ⚠️ PARTIAL 2026-05-13 |
| BUG-HDSD-005 | Medium | P2 | Negative | HDSD-TVCG-UC48-CG | `FR-IV.X-XX` UC48 · `SCR-IV.X-XX` Lịch sử TVCS | Endpoint BE `GET /api/v1/noi-dung-tu-van-cs/lich-su` trả 404 — chưa impl | ⚠️ STILL_VALID 2026-05-13 |

---

## BUG-HDSD-001 — NHT bị 403 khi mở chi tiết vụ việc đã được phân công

### Mô tả

Người hỗ trợ (role `NHT`) đăng nhập thành công, thấy đầy đủ danh sách vụ việc được phân công cho mình qua list API. Tuy nhiên khi bấm vào **1 vụ việc bất kỳ** để vào trang chi tiết → bị redirect sang `/403`. Backend trả `403 Forbidden` cho endpoint single-record `GET /api/v1/vu-viecs/{id}` dù NHT là người được phân công chính cho VV đó. Chặn hoàn toàn nghiệp vụ "Cập nhật kết quả vụ việc" (Accordion 6 trong SCR-V.I-03).

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/login`
2. Đăng nhập: `nht_01` / `Secret@123` / OTP `666666`
3. Vào sidebar **Vụ việc** → list trả 7 record (4 `DANG_XU_LY` + 1 `CHO_PHE_DUYET` + 2 `HOAN_THANH`)
4. Bấm vào dòng VV bất kỳ (đã thử 3 VV: `LIFECYCLE-DXL`, `LIFECYCLE-CPD`, `DN-002`)
5. **Quan sát**: trình duyệt redirect tức thì sang trang `/403` "Không có quyền truy cập"

### Kết quả mong đợi

- Theo SRS `FR-V.I-15` + `SCR-V.I-03 Accordion 6`: NHT được phân công VV phải mở được trang chi tiết, thấy được Accordion 6 "Cập nhật kết quả".
- Backend `GET /api/v1/vu-viecs/{id}` phải trả 200 OK cho NHT khi `auth_user.id == vu_viec.nguoi_ho_tro_id` (người được phân công).

### Kết quả thực tế

- DevTools → Network:
  - `GET /api/v1/vu-viecs` (list) → **200 OK**, payload chứa 7 VV.
  - `GET /api/v1/vu-viecs/{id}` (single record) → **403 Forbidden**, payload `{"error": {"code": "ERR-AUTH-FORBIDDEN", ...}}`.
- FE catch 403 → `router.push('/403')` → user thấy trang "Bạn không có quyền truy cập".
- → Policy authorization trên single-record API **đang chặn cả role NHT** dù NHT có permission đầy đủ.

### Bằng chứng

> **Ghi chú**: Bug phát hiện qua Chrome DevTools MCP automation. Screenshot có thể chụp lại bằng cách reproduce theo bước 1-5 ở trên.

**1. Permission trong `localStorage.auth-store` (verified qua `mcp__chrome-devtools__evaluate_script`):**

```json
{
  "permissions": [
    "cap-nhat-ket-qua_ket_qua_vu_viec",
    "update_ket_qua_vu_viec",
    "create_ket_qua_vu_viec",
    "hoan-thanh_vu_viec",
    "..."
  ],
  "role": "NHT",
  "username": "nht_01"
}
```

**2. API response (Network tab khi click vào VV):**

```http
GET /api/v1/vu-viecs/{id} HTTP/1.1
Authorization: Bearer <jwt>

HTTP/1.1 403 Forbidden
Content-Type: application/json

{
  "success": false,
  "error": {
    "code": "ERR-AUTH-FORBIDDEN",
    "message": "Bạn không có quyền truy cập tài nguyên này"
  }
}
```

**3. Liên quan bug cũ:** Follow-up của `BUG-VV-A3-003` (đã được báo FIXED ngày 2026-05-10 trong session FR-05 W3.2 Round 2). Fix lần trước **chỉ áp cho list API** (`GET /api/v1/vu-viecs`), single-record API vẫn còn lỗi.

### So sánh (Comparison)

| Role | `GET /vu-viecs` (list) | `GET /vu-viecs/{id}` (single) | UI: vào chi tiết VV |
|------|---|---|---|
| `CB_NV_DP` (cb_nv_dp_01) | ✅ 200 | ✅ 200 (verified trên VV scope STP-AG) | ✅ Mở được |
| `NHT` (nht_01) | ✅ 200 (7 VV phân công) | ❌ 403 (BUG!) | ❌ Redirect `/403` |

---



## BUG-HDSD-003 — Sidebar CG có link "Tư vấn chuyên sâu" nhưng route trả 403 hardcode

### Mô tả

Account role `CG` (chuyên gia, `huongcg`) login OK, thấy menu sidebar đầy đủ bao gồm link **"Tư vấn chuyên sâu"** + các sub-menu. Tuy nhiên khi click bất kỳ link nào trong nhóm `/tv-chuyen-sau/*` → backend trả `403 Forbidden` + FE redirect trang `/403` với thông báo "Vai trò hiện tại: CG". Sidebar và RBAC mâu thuẫn nhau: hoặc CG được phép xem (cần bật permission) hoặc không (cần ẩn sidebar link).

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/login`
2. Đăng nhập: `huongcg` / `Secret@123` / OTP `666666`
3. Sidebar render đủ — bấm vào nhóm **"Tư vấn chuyên sâu"** (link xuất hiện rõ ràng, không ẩn).
4. Bấm sub-link bất kỳ: `Danh sách yêu cầu` / `Lịch sử` / `Nội dung tư vấn` / `Tìm kiếm`.
5. **Quan sát**: redirect sang `/403` "Vai trò hiện tại: CG. Bạn không có quyền truy cập trang này".

### Kết quả mong đợi

**Option A** (nếu CG có quyền theo BA spec): Backend bật RBAC `tu-van-chuyen-sau:view` cho role `CG`, FE giữ nguyên sidebar.

**Option B** (nếu CG không có quyền theo BA spec): FE ẩn nhóm "Tư vấn chuyên sâu" trong sidebar cho role CG — không để user click → trang 403.

Mâu thuẫn "hiện link nhưng chặn truy cập" gây UX confusing, user không biết chức năng có khả dụng không.

### Kết quả thực tế

- Sidebar render đầy đủ menu TVCS cho role CG.
- Mọi route `/tv-chuyen-sau/*` (verified 5 route: list, chi tiết, lịch sử, danh sách nội dung, tìm kiếm) → backend trả 403.
- 3 marker HDSD bị block bởi bug này: UC60-CG, UC65-CG, UC152-CG.

### Bằng chứng

**1. Sidebar markup khi login CG (DevTools Elements):**

```html
<aside class="app-sidebar">
  <button>Quản lý đào tạo</button>
  <button>Tư vấn chuyên sâu</button>   <!-- ← link CG vẫn thấy -->
    <ul>
      <li><a href="/tv-chuyen-sau">Danh sách yêu cầu</a></li>
      <li><a href="/tv-chuyen-sau/lich-su">Lịch sử</a></li>
      <li><a href="/tv-chuyen-sau/danh-sach">Nội dung tư vấn</a></li>
      <li><a href="/tv-chuyen-sau/tim-kiem">Tìm kiếm</a></li>
    </ul>
</aside>
```

**2. API response khi click bất kỳ link `/tv-chuyen-sau/*`:**

```http
GET /api/v1/noi-dung-tu-van-cs?... HTTP/1.1
Authorization: Bearer <huongcg-jwt>

HTTP/1.1 403 Forbidden
{ "success": false, "error": { "code": "ERR-AUTH-FORBIDDEN", "message": "Vai trò hiện tại: CG..." } }
```

**3. Trang `/403` text hiển thị:**

> "Bạn không có quyền truy cập trang này. Vai trò hiện tại: CG"

### So sánh (Comparison)

| Role | Sidebar TVCS visible? | Route `/tv-chuyen-sau/*` | Trạng thái |
|---|---|---|---|
| `CB_NV_DP` | ✅ | ✅ 200 | OK |
| `CB_NV_TW` | ✅ | ✅ 200 | OK |
| `CG` (huongcg) | ✅ (thấy link) | ❌ 403 | **MÂU THUẪN (BUG!)** |

---

## BUG-HDSD-004 — Trang TVCS danh sách + tìm kiếm render layout nhưng main BLANK, no XHR fired

### Mô tả

Khi truy cập 2 trang con của module TVCS — **Nội dung tư vấn (UC147)** và **Tìm kiếm (UC148)** — layout app render (sidebar + header), nhưng vùng main content **hoàn toàn BLANK**. DevTools → Network tab cho thấy **không có XHR/fetch nào được gửi đi** để lấy data. UI component chưa wire data fetch hoặc bị skip render do logic check sai.

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/login`
2. Login `cb_nv_dp_01` / `Secret@123` / OTP `666666` (role nào có quyền TVCS đều reproduce được, không chỉ riêng CG).
3. Vào sidebar **Tư vấn chuyên sâu** → **Nội dung tư vấn**.
4. URL `/tv-chuyen-sau/danh-sach` load — layout sidebar/header render.
5. **Quan sát**:
   - Vùng main content blank trắng (không thấy table / empty state / placeholder).
   - DevTools Network: chỉ có request cho asset (JS/CSS), **KHÔNG có XHR `/api/v1/noi-dung-tu-van-cs?...`** nào fired.
   - Hoặc khi role là CG, trang chỉ render empty state "Không tìm thấy nội dung tư vấn" — không có form tìm kiếm hay bộ lọc nào (theo spec UC148 phải có ô tìm kiếm + filter).
6. Tương tự với route `/tv-chuyen-sau/tim-kiem` (UC148): cũng blank.

### Kết quả mong đợi

- **UC147** (Nội dung tư vấn): trang phải render bảng danh sách bản tư vấn chuyên sâu công khai (theo `SCR-IV.X-XX` định nghĩa cột: tiêu đề / lĩnh vực / ngày / tác giả).
- **UC148** (Tìm kiếm): trang phải có **form tìm kiếm** (ô từ khoá, bộ lọc theo lĩnh vực/tác giả/khoảng ngày) + danh sách kết quả.
- Khi vào trang lần đầu, FE phải gọi `GET /api/v1/noi-dung-tu-van-cs` với filter mặc định để load list.

### Kết quả thực tế

- Trang `/tv-chuyen-sau/danh-sach`: main content blank, không XHR.
- Trang `/tv-chuyen-sau/tim-kiem`: main content render empty state "Không tìm thấy nội dung tư vấn" cứng, KHÔNG có form tìm kiếm/bộ lọc.
- → UI 2 trang này chưa impl đúng spec hoặc impl không đầy đủ.

### Bằng chứng

**1. DevTools Network panel (sau khi vào `/tv-chuyen-sau/danh-sach`):**

```
GET /assets/index-xxx.js          200
GET /assets/index-xxx.css         200
GET /assets/Sidebar-xxx.js        200
[no XHR/fetch to /api/v1/* fired]
```

**2. DOM main area:**

```html
<main class="app-main">
  <div class="page-container">
    <!-- empty: no table, no empty state, no skeleton -->
  </div>
</main>
```

**3. Console: không có error, không có warning fetch.**

→ Component mount nhưng skip data fetch step. Có thể do `useEffect` dependency sai, hoặc component placeholder chưa wire API.

---

## BUG-HDSD-005 — Endpoint BE `GET /api/v1/noi-dung-tu-van-cs/lich-su` trả 404 (UC48 chưa impl)

### Mô tả

Khi truy cập trang **Lịch sử tư vấn chuyên sâu** (UC48 — lịch sử các yêu cầu TVCS chuyên gia đã làm), FE gọi `GET /api/v1/noi-dung-tu-van-cs/lich-su` → BE trả **404 Not Found**. Endpoint không tồn tại. UI hiển thị empty state hoặc error toast.

### Các bước tái hiện

1. Login bất kỳ role có quyền TVCS (`cb_nv_dp_01` ưu tiên — đã verify có quyền TVCS).
2. Vào sidebar **Tư vấn chuyên sâu** → **Lịch sử** (URL `/tv-chuyen-sau/lich-su`).
3. **Quan sát**:
   - DevTools Network: `GET /api/v1/noi-dung-tu-van-cs/lich-su` → **404 Not Found**.
   - UI hiển thị empty state hoặc error toast (tuỳ FE handle).

### Kết quả mong đợi

- Theo SRS UC48: BE phải có endpoint `GET /api/v1/noi-dung-tu-van-cs/lich-su` trả về danh sách yêu cầu TVCS đã xử lý của user hiện tại (filter `user_id = auth.user.id`).
- Hoặc dev xác nhận URL endpoint thật là gì (FE đang gọi sai path?).

### Kết quả thực tế

- Endpoint trả 404. Không phải 200 với array rỗng, không phải 403 — là **404 path not found**, → endpoint chưa được khai báo trong BE router.

### Bằng chứng

```http
GET /api/v1/noi-dung-tu-van-cs/lich-su HTTP/1.1
Authorization: Bearer <jwt>

HTTP/1.1 404 Not Found
Content-Type: application/json

{ "statusCode": 404, "message": "Cannot GET /api/v1/noi-dung-tu-van-cs/lich-su" }
```

(Response body style "Cannot GET ..." là default NestJS/Express 404 — confirm endpoint chưa register.)

---

## Verify dev fix — 2026-05-13

Round 3 verify sau khi dev báo fix 4 bug (BUG-001, BUG-003, BUG-004, BUG-005). Test bằng `mcp__chrome-devtools__*`, viewport 1920x1080 headless isolated, OTP `666666`, password `Secret@123`. Mỗi account chạy trong isolated browser context riêng.

| Bug ID | Trước | Sau verify | Ghi chú |
|---|---|---|---|
| BUG-HDSD-001 | Open | ⚠️ **STILL_VALID** | NHT login OK, list `/vu-viecs` 200 (8 VV). Test 3 single-record API: `LIFECYCLE-DXL` (`aade0000-...001`) → **403** · `LIFECYCLE-CPD` (`aade0000-...002`) → **403** · `VV-HDSD-004` (`aaffaa04-...004`) → **403**. FE redirect `/403`. Single-record permission policy chưa fix cho NHT người được phân công. Bug Critical block toàn bộ workflow NHT cập nhật KQ vụ việc. |
| BUG-HDSD-003 | Open | ⚠️ **STILL_VALID** | CG (`huongcg`) login OK. Sidebar đã được redesign — không còn 4 sub-link (Danh sách/Lịch sử/Nội dung/Tìm kiếm), chỉ còn 1 button `"Tư vấn chuyên sâu"` dưới group `"Quản lý tư vấn"`. Click button → redirect `/403` "Vai trò hiện tại: CG". Direct URL `/tv-chuyen-sau/danh-sach` cũng `/403`. **Cải thiện**: sub-link gone — nhưng parent button vẫn render → vẫn vi phạm "show but block" pattern, ship-blocker chưa được giải quyết hoàn toàn. Cần BA quyết: ẩn cả parent (Option B) hoặc bật RBAC `tu-van-chuyen-sau:view` (Option A). |
| BUG-HDSD-004 | Open | ⚠️ **PARTIAL** | Login `cb_nv_dp_01`. **UC147 `/tv-chuyen-sau/danh-sach` FIXED**: page render đầy đủ — heading "Tư vấn chuyên sâu", form filter (Từ khóa/Chuyên gia/DN/Lĩnh vực/Trạng thái/dates), 4 tabs (Tất cả/Mới TN/Đang XL/Hoàn tất), table với 6 records (TVCS-HDSD-CG-001, TVCS-HDSD-VV004, TVCS-QA-R7-VV041, TVCS-QA-R7-AG-038, TVCS-QA-R7-HD059, TVCS-20260510-0003). XHR `GET /api/v1/noi-dung-tu-van-cs?page=1&pageSize=20 [200]` fired. **UC148 `/tv-chuyen-sau/tim-kiem` STILL_VALID**: main blank "Không tìm thấy nội dung tư vấn"+"Bản ghi không tồn tại" toast, no search form/filter. XHR `GET /api/v1/noi-dung-tu-van-cs/tim-kiem [404]` (endpoint missing). |
| BUG-HDSD-005 | Open | ⚠️ **STILL_VALID** | Login `cb_nv_dp_01`. URL `/tv-chuyen-sau/lich-su` — main blank "Không tìm thấy nội dung tư vấn". Network: `GET /api/v1/noi-dung-tu-van-cs/lich-su [404]` (2 lần). Endpoint UC48 chưa register trong BE router. |

**Cumulative fix rate**: 0/4 FIXED · 1/4 PARTIAL (BUG-004 UC147 only) · 3/4 STILL_VALID (BUG-001, BUG-003, BUG-004 UC148, BUG-005)

**Ship-blockers remaining**:
1. **BUG-HDSD-001** (Critical/P0) — vẫn chặn toàn bộ workflow NHT cập nhật KQ vụ việc. Dev cần re-fix single-record API authorization policy cho `auth_user.id == vu_viec.nguoi_ho_tro_id`.
2. **BUG-HDSD-003** (Major/P1) — UX confusing "show but block" cho CG vẫn còn ở parent button level. Cần BA chốt scope quyền CG.
3. **BUG-HDSD-004** (Major/P1) — UC148 tìm kiếm BE endpoint + FE form cần impl.
4. **BUG-HDSD-005** (Medium/P2) — UC48 lịch sử BE endpoint cần register.

---

## Phụ lục — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | `http://103.172.236.130:3000/` |
| OTP login | `666666` (hard-coded bypass) |
| MailHog (OTP inbox) | `http://103.172.236.130:8025` |
| API base | `http://103.172.236.130:3000/api/v1/` |
| Frontend | React + Vite + Ant Design |
| Xác thực | JWT + OTP |
| Tool test | Chrome DevTools MCP (`mcp__chrome-devtools__*`) |

---

## Thứ tự fix đề xuất

1. **BUG-HDSD-001** (Critical / P0) — fix policy single-record API cho NHT. Block toàn bộ workflow NHT cập nhật KQ vụ việc.
2. **BUG-HDSD-003** (Major / P1) — quyết định RBAC CG xem TVCS (BA + dev cùng quyết). Sau khi quyết → unblock 3 marker HDSD + fix sidebar/route mismatch.
3. **BUG-HDSD-002** (Major / P1) — seed `users1.csv` vào DB hoặc xác nhận `users.csv` canonical. QA cần TVV account để test các test case Mạng lưới tư vấn.
4. **BUG-HDSD-004** (Major / P1) — FE wire data fetch cho UC147 + impl form tìm kiếm UC148.
5. **BUG-HDSD-005** (Medium / P2) — BE impl endpoint `GET /noi-dung-tu-van-cs/lich-su` cho UC48.

---

*Bug report generated: 2026-05-12 | QA Automation via Claude Code*
