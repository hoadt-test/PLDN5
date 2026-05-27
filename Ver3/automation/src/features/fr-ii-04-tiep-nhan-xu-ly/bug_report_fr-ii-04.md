# Bug Report — FR-II-04

**Phiên bản build:** hiện hành trên `http://103.172.236.130:3000`
**Ngày phát hiện:** 2026-04-17
**Ngày re-verify:** **2026-04-19** (user request — chạy trực tiếp browser bằng Playwright)
**Phát hiện bởi:** Automation test suite (Playwright) + user manual verification
**Module liên quan:** FR-II-04 / UC13 — Quản lý thông tin tiếp nhận xử lý

---

## Bảng tổng — Verified 2026-04-19

| Bug | Severity | Priority | Module | TC ảnh hưởng | Status | Verify 2026-04-19 |
|---|---|---|---|---|---|---|
| **BUG-004** Server 500 khi search keyword | **Critical** | **P0** | M1.2 — Bộ lọc | TC-03, TC-04, TC-07, TC-08, TC-23 | Open | ✅ **CONFIRMED ACTIVE** — 6/6 requests trả 500, 0/6 trả 2xx |
| **BUG-001** Sai tên cột bảng | Medium | High | M1.3 — Bảng | TC-09 | Open | ✅ **CONFIRMED ACTIVE** — thiếu 3 cột (Hạn SLA, Mức cảnh báo SLA, Mã hỏi đáp tên rút gọn) |
| **BUG-003** Nút "Cập nhật thời hạn" không hiển thị | High | High | M2.1 — Action | TC-25, TC-26, TC-30-38, TC-41, TC-44 | Open | ✅ **CONFIRMED ACTIVE** — 0/5 records TIEP_NHAN có nút visible |
| **BUG-002** Sort header không toggle | Low | Medium | M1.4 — Sort | TC-16 | Open | ✅ **CONFIRMED ACTIVE** — click 1→2→3 trả thứ tự giống hệt |

> **Verify method (2026-04-19):** Chạy 4 tests isolated trong `_verify_bugs.spec.ts` (đã xóa sau verify). Mỗi test login `canbo_tw`, thao tác trực tiếp trên UI/API live, capture HTTP status + DOM state + screenshot vào console log. Toàn bộ 4 bug đều còn active trên build hiện hành.

---

## 🔴🔴 BUG-004 — API `/api/v1/hoi-daps?search=...` trả HTTP 500 với mọi keyword (CRITICAL)

| Trường | Giá trị |
|---|---|
| **Title** | Tìm kiếm theo keyword (ô "Nhập từ khóa tìm kiếm...") luôn fail với server error — mọi keyword (Vietnamese, ASCII, chuỗi unique mới) đều gây HTTP 500 |
| **Severity** | **Critical** — tính năng search bị broken hoàn toàn |
| **Priority** | **P0** — block tất cả scenario liên quan filter keyword |
| **Module** | M1.2 — Bộ lọc bổ sung (keyword search) |
| **TC ảnh hưởng** | TC-03, TC-04, TC-07, TC-08, TC-23 (trực tiếp). Tiềm năng TC-20, TC-21 (cùng endpoint) |
| **Môi trường** | `http://103.172.236.130:3000`, Chromium 1920×1080, account `canbo_tw` |
| **Error code** | `ERR-SYS-00-00-01` |

### Steps to reproduce

1. Đăng nhập `canbo_tw` / `Test@1234`, OTP qua MailHog (`http://103.172.236.130:8025`).
2. Menu → Quản lý hỏi đáp pháp lý → tab **Tất cả** (default).
3. Nhập bất kỳ keyword vào ô "Nhập từ khóa tìm kiếm..." (ví dụ: `Test`, `lao động`, `thuế`, hoặc bất kỳ chuỗi random).
4. Click **"Tìm kiếm"**.

### Expected

- HTTP 200 với danh sách bản ghi match (hoặc empty nếu không match).
- Bảng update đúng (có data hoặc empty state "Không có dữ liệu phù hợp").
- Không có toast error.

### Actual

- Request:
  ```
  GET /api/v1/hoi-daps?search=<keyword>&tab=TAT_CA&page=1&pageSize=20
  ```
- Response: **HTTP 500** (gửi **2 lần** liên tiếp, cùng kết quả):
  ```json
  {
    "success": false,
    "error": {
      "code": "ERR-SYS-00-00-01",
      "message": "Internal server error",
      "timestamp": "2026-04-17T04:36:03.608Z",
      "requestId": "bbb2f4ec-f9fe-4e2e-9e30-8653f337078e"
    }
  }
  ```
- UI hiển thị:
  - Toast đỏ **"Internal server error"**.
  - Bảng trở về rỗng (0 rows).
  - Console browser: `Failed to load resource: the server responded with a status of 500`.

### Đã verify với các keyword

| Keyword | URL encoded | Status | Result |
|---|---|---|---|
| `Test` | `search=Test` | 500 | ❌ |
| `lao động` | `search=lao+%C4%91%E1%BB%99ng` | 500 | ❌ |
| `thuế` | `search=thu%E1%BA%BF` | 500 | ❌ |
| `zzz_random_xyz123` | `search=zzz_random_xyz123` | 500 | ❌ |

→ Mọi keyword (Vietnamese diacritics, ASCII, chuỗi random) đều fail → **không phải lỗi encoding, là lỗi logic backend**.

### Vì sao automation ban đầu PASS nhầm (vacuous pass)

Assertion cũ:

```ts
const rows = await list.getRowsData();
for (const r of rows) {
  expect((r.maHd + r.tieuDe + r.nguoiGui).toLowerCase()).toContain('test');
}
```

Khi API 500 → `rows.length === 0` → loop không chạy → `expect` không được gọi → test **vacuously PASS**. Đây là test assertion yếu, đã fix bằng cách thêm `ApiMonitor` (src/utils/api-monitor.ts) bắt HTTP 5xx.

### Evidence

- Test file: [src/tests/m1-list.spec.ts:39](src/tests/m1-list.spec.ts) (TC-03 sau fix)
- Trace:
  - `test-results/m1-list-*TC-03-*/trace.zip`
  - `test-results/m1-list-*TC-04-*/trace.zip`
  - `test-results/m1-list-*TC-07-*/trace.zip`
  - `test-results/m1-list-*TC-08-*/trace.zip`
- Xem bằng: `npx playwright show-trace <path>`
- Request IDs ban đầu (2026-04-17):
  - `bbb2f4ec-f9fe-4e2e-9e30-8653f337078e`
  - `9b27de7d-32f5-4436-a4ff-cd7da33b64d4`
  - `5f8ad141-e4da-46a4-861f-9d7fd21d56ec`
- Request IDs re-verify (2026-04-19 — bug **còn active**):
  - `87b0b59f-07df-454f-a512-64fe45a58cb1` — keyword `Test`
  - `78b000b1-f3a3-406a-8812-0a28082fd3d6` — keyword `Test` (retry)
  - `c113fcd4-e2ec-4658-afb5-d3d9ccd2b0c8` — keyword `lao động`
  - `3fc81258-6c7c-404f-a6b4-1516fec6242e` — keyword `lao động` (retry)
  - `cf27c77f-2975-4238-974f-ffe9b630d37a` — keyword `zzz_random_xyz`
  - `17936553-e951-420b-a88f-e18fc9e26255` — keyword `zzz_random_xyz` (retry)

### Phân tích phạm vi

Đã so sánh với các filter khác trên cùng endpoint:

| Filter | Param | Status | |
|---|---|---|---|
| Lĩnh vực pháp lý | `linh_vuc=<id>` | 200 ✅ | TC-05 PASS |
| Khoảng ngày | `from_date=...&to_date=...` | 200 ✅ | TC-06 PASS |
| **Keyword (text search)** | **`search=<text>`** | **500 ❌** | **TC-03, 04, 07, 08 FAIL** |
| Tab filter | `tab=TAT_CA\|MOI\|DANG_XU_LY...` | 200 ✅ | TC-01 PASS |
| Sort mặc định | `sort=ngay_tao&order=desc` | 200 ✅ | TC-15 PASS |

→ Chỉ param `search` bị bug. Nghi ngờ backend có bug khi build query full-text search (có thể do: full-text index chưa tạo, raw SQL sai, hoặc column collation).

### Root-cause suggest

Kiểm tra backend service `/api/v1/hoi-daps`:

1. Query builder khi có `search` param — có thể dùng `ILIKE` / full-text nhưng column chưa có index / collation khớp Unicode Vietnamese.
2. Log backend theo `requestId` (đã cung cấp ở trên) sẽ có stack trace chính xác.
3. Thử trực tiếp bằng curl với auth token (sau khi login):
   ```
   curl -H "Authorization: Bearer <token>" \
     "http://103.172.236.130:3000/api/v1/hoi-daps?search=Test&tab=TAT_CA&page=1&pageSize=20"
   ```

### Impact

- **User không thể tìm kiếm** bản ghi theo mã, tiêu đề, nội dung, người gửi.
- Spec FR-II-04 nêu keyword là bộ lọc chính để tìm nhanh → tính năng cốt lõi **hoàn toàn không dùng được**.
- Release blocker nếu chưa fix.

---

## 🔴 BUG-001 — Sai tên cột bảng danh sách hỏi đáp

| Trường | Giá trị |
|---|---|
| **Title** | Header bảng dùng tên ngắn/khác với spec; thiếu 3 cột Mức cảnh báo SLA, Người phân công, Trạng thái luân chuyển |
| **Severity** | Medium |
| **Priority** | High |
| **Module** | M1.3 — Bảng dữ liệu |
| **TC liên quan** | TC-09 |

### Steps

1. Đăng nhập `canbo_tw`, vào Quản lý hỏi đáp → tab Tất cả.
2. Quan sát `<thead>`.

### Expected (spec)

12 cột: `Mã hỏi đáp`, `Nội dung`, `Lĩnh vực`, `Trạng thái`, `Ngày tạo`, `Hạn SLA`, `Mức cảnh báo SLA`, `Người phân công`, `Thời hạn`, `Trạng thái luân chuyển`, (+ 2 khác theo SC-09).

### Actual (verified 2026-04-19)

9 cột: `["Mã HD", "Tiêu đề / Nội dung", "Lĩnh vực PL", "Người gửi", "Kênh", "Trạng thái", "SLA / Thời hạn", "Ngày tạo", "Hành động"]`.

- Tên rút gọn khác spec (Mã HD vs Mã hỏi đáp).
- Cột `Hạn SLA` + `Thời hạn` gộp thành `SLA / Thời hạn`.
- **Thiếu hẳn**: `Mức cảnh báo SLA`, `Người phân công`, `Trạng thái luân chuyển`.
- **Verify 2026-04-19:** fuzzy-match 10 spec columns vs 9 actual → thiếu `Mã hỏi đáp`, `Hạn SLA`, `Mức cảnh báo SLA` (ít nhất).

### Root-cause suggest

Config `<Table columns={...}>` FE chưa cập nhật theo spec. Cần check:
- API có trả đủ field `nguoi_phan_cong`, `muc_canh_bao_sla`, `trang_thai_luan_chuyen` không.
- Nếu có → FE bổ sung columns; nếu không → BE bổ sung select.

---

## 🔴 BUG-003 — Nút "Cập nhật thời hạn" không hiển thị với canbo_tw xem bản ghi TIEP_NHAN

| Trường | Giá trị |
|---|---|
| **Title** | `canbo_tw` mở bản ghi TIEP_NHAN thuộc Cục BTTP — action-bar thiếu nút "Cập nhật thời hạn" |
| **Severity** | High |
| **Priority** | High |
| **Module** | M2.1 — Điều kiện hiển thị nút |
| **TC liên quan** | TC-25 (trực tiếp), TC-26/30-37 (block do không mở được modal) |

### Steps

1. Login `canbo_tw`, vào Tất cả → mở HD-20260416-004 (TIEP_NHAN, Cục BTTP).
2. Quan sát action-bar đầu trang chi tiết.

### Expected (spec TC-25, Q5)

Nút "Cập nhật thời hạn" hiển thị vì user là CB NV cùng đơn vị với record.

### Actual (verified 2026-04-19)

Action-bar: `["Quay lại", "Phân công", "Sửa"]`. Không có "Cập nhật thời hạn".

**Verify 2026-04-19** (mở rộng scope test):
- Lặp lại trên **5 records TIEP_NHAN** (HD-20260419-001 → HD-20260419-005). **0/5 có nút visible.**
- Action-area buttons trên mỗi detail page đều rỗng `[]` (không có action button nào — action-bar trống hoàn toàn).
- Đã test bằng **link click** (giữ session) thay vì direct `page.goto` (làm mất session).

### Debug — sessionStorage.auth-store (2026-04-19 — vẫn như cũ)

```json
{
  "state": {
    "userInfo": {
      "id": "11111111-0001-4000-8000-000000000003",
      "username": "canbo_tw",
      "hoTen": "Cán bộ TW",
      "vaiTro": ["CB_TW"],
      "donViId": "00000000-0000-4000-8000-000000000001",
      "capDonVi": "DP"
    }
  }
}
```

Data anomaly **vẫn còn nguyên**:
- `vaiTro = ["CB_TW"]` — cần làm rõ với BA: CB_TW thuộc nhóm CB NV hay CB Phê duyệt?
- `capDonVi = "DP"` xung đột với `hoTen = "Cán bộ TW"` — data seed sai.
- `donViId = 00000000-0000-4000-8000-000000000001` — cần verify đây có phải đơn vị sở hữu của 15 records TIEP_NHAN/DANG_XU_LY mà canbo_tw đang thấy (nếu đồng nhất → lẽ ra có nút; nếu khác → BR-AUTH-08 đúng ẩn nút, không phải bug logic mà là bug seed data).

### Root-cause

2 khả năng:
- **(a)** Data seed `canbo_tw` bị lệch (capDonVi="DP" thay vì "TW") → nút ẩn đúng rule nhưng sai data.
- **(b)** Logic FE check visibility có bug — không xử lý đúng role `CB_TW`.

→ Cần BA/Dev xác nhận trước khi phân loại là bug FE hay data.

---

## 🟠 BUG-002 — Click header "Mã HD" lần 2 không đảo chiều sort

| Trường | Giá trị |
|---|---|
| **Title** | Sort header không toggle ASC/DESC |
| **Severity** | Low |
| **Priority** | Medium |
| **Module** | M1.4 — Sort |
| **TC liên quan** | TC-16 |

### Steps

1. Tab Tất cả → click "Mã HD" → quan sát thứ tự.
2. Click lần 2 → quan sát lại.

### Expected

Lần 2 đảo chiều sort (ASC ↔ DESC).

### Actual (verified 2026-04-19)

Cả 2 lần cho thứ tự y hệt: `HD-20260416-004 → 003 → 002 → 001 → ...` (DESC). Click lần 2 không toggle.

**Verify 2026-04-19:** click 3 lần liên tiếp, data mới (HD-20260419-005 → 004 → 003 → 002 → 001):
- Click 1: `HD-20260419-005 → 004 → 003 → 002 → 001`
- Click 2: `HD-20260419-005 → 004 → 003 → 002 → 001` (identical)
- Click 3: `HD-20260419-005 → 004 → 003 → 002 → 001` (identical)

→ Bug vẫn còn. Nghi thêm: có thể header "Mã HD" **không phải sortable column** (table render nó không có `.ant-table-column-sorter`), thứ tự mặc định là theo `ngay_tao DESC` và trùng với Mã HD DESC ngẫu nhiên. Nếu đúng → đây là vấn đề **chưa implement sort**, không phải toggle fail.

### Root-cause suggest

- Column config `sorter: true` có thể thiếu `sortDirections: ['ascend', 'descend', 'ascend']`.
- Hoặc state sort bị reset về default (ngày_tạo DESC) khi click "Mã HD" lần 2.

---

## Attachments

- [Playwright HTML report](playwright-report/index.html) (mở bằng `npm run report`)
- [test-results.json](test-results.json) — raw JSON report
- `test-results/**/trace.zip` — trace từng TC failed
- `test-results/**/test-failed-1.png` — screenshot

## Tools

- Playwright 1.59.1 TypeScript
- Chromium 140
- `src/utils/api-monitor.ts` — custom class bắt HTTP 4xx/5xx từ `/api/*` trong test
