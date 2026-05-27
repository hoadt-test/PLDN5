# Bug Report — FR-II-02 Tìm kiếm hỏi đáp tổng hợp (UC11)

**Phiên bản build:** hiện hành trên `http://103.172.236.130:3000`
**Ngày phát hiện:** 2026-04-19
**Ngày verify:** 2026-04-19 (xem [_verify/verification_summary.md](_verify/verification_summary.md) — evidence screenshots + JSON verdicts)
**Phát hiện bởi:** Automation test suite (Playwright) — 28/52 TC FAIL → verify script 11/11 bug được xác nhận lại
**Module liên quan:** FR-II-02 / UC11 — Tìm kiếm hỏi đáp tổng hợp (SCR-II-01)

## Bảng tổng (v1.1)

| Bug | Severity | Priority | Module | TC ảnh hưởng | Status | Evidence |
|---|---|---|---|---|---|---|
| **BUG-FR2-02-12** Ngang cấp BN/ĐP thấy chung 20 HD | **Critical** | **P0** | M8 Security | TC-037 | Open | [bug12-*.png](_verify/evidence/) |
| **BUG-FR2-02-03** Dropdown filter Lĩnh vực không apply | **Critical** | **P0** | M2 Filter | TC-008, 009, 010, 011, 012, 022 | Open | [bug03-linh-vuc.png](_verify/evidence/bug03-linh-vuc.png) |
| **BUG-FR2-02-13** QTHT thấy nút [Thêm mới] | High | P1 | M8 Permission | TC-039 | Open | [bug13-qtht.png](_verify/evidence/bug13-qtht.png) |
| **BUG-FR2-02-05** Date range tu>den không validate | High | P1 | M3/M9 | TC-015, 017, 043 | Open | [bug05-date-validation.png](_verify/evidence/bug05-date-validation.png) |
| **BUG-FR2-02-04** tu_ngay=den_ngay trả sai ngày | High | P1 | M3 | TC-014 | Open | — (chưa verify script riêng) |
| **BUG-FR2-02-06** Click Tab "Mới" không chuyển | Medium | P2 | M4 | TC-018 | Open | [bug06-tab-moi.png](_verify/evidence/bug06-tab-moi.png) |
| **BUG-FR2-02-07** Empty state không hiển thị đúng | Medium | P2 | M9 | TC-042 | Open | — (depend BUG-004) |
| **BUG-FR2-02-10** URL invalid param → redirect /login | Medium | P3 | M7 | TC-034 | Investigation | [bug10-tamper-url.png](_verify/evidence/bug10-tamper-url.png) |
| **BUG-FR2-02-08** Page size mặc định (BR-DATA-07) | Medium | P2 | M6 | TC-027 | On Hold — cần seed >20 HD | [bug08-page-size.png](_verify/evidence/bug08-page-size.png) |
| **BUG-FR2-02-02** Enter trong ô search không trigger | Low | P3 | M1 | TC-007 | Open | [bug02-enter.png](_verify/evidence/bug02-enter.png) |
| **BUG-004** (shared FR-II-04) keyword search → 500 | **Critical** | P0 | M1/M5/M9/M11 | TC-005, 023, 042, 048 | Open (FR-II-04) | xem FR-II-04 |
| **BUG-002** (shared FR-II-04) sort không toggle | Low | P3 | M6 | TC-030 | Open (FR-II-04) | xem FR-II-04 |

### Tổng
- **App bug thật sự:** 8 (2 Critical + 3 High + 2 Medium + 1 Low)
- **Shared với FR-II-04:** 2
- **Investigation/On Hold:** 2 (cần thêm data seed hoặc clarify intent)

---

## 🔴🔴 BUG-FR2-02-12 — CBNV đơn vị BN và ĐP thấy CHUNG danh sách HD (BR-AUTH-03/08 vi phạm)

| Trường | Giá trị |
|---|---|
| **Title** | Ngang cấp (BN Bộ KH-ĐT vs ĐP Sở TP HN) cùng thấy 20 HD giống hệt nhau, vi phạm quy tắc "ngang cấp không thấy nhau" |
| **Severity** | **Critical** — rò rỉ dữ liệu giữa các đơn vị là vi phạm bảo mật BR-AUTH-03/08 |
| **Priority** | **P0** — block audit bảo mật |
| **Module** | M8 — Row-level Security |
| **TC** | TC-037 |
| **Error code liên quan** | SEC-04, BR-AUTH-03, BR-AUTH-08 |
| **Verify evidence** | [bug12-canbo_bn.png](_verify/evidence/bug12-canbo_bn.png), [bug12-canbo_tinh.png](_verify/evidence/bug12-canbo_tinh.png) |

### Steps to reproduce

1. Đăng nhập `canbo_bn` / `Test@1234` (Bộ Kế hoạch và Đầu tư, cấp BN), OTP `666666`.
2. Menu → Quản lý hỏi đáp → tab "Tất cả" → ghi nhận danh sách Mã HD.
3. Logout. Đăng nhập `canbo_tinh` / `Test@1234` (Sở Tư pháp HN, cấp ĐP), OTP `666666`.
4. Menu → Quản lý hỏi đáp → tab "Tất cả" → ghi nhận danh sách Mã HD.
5. So sánh 2 danh sách.

### Expected
- BN Bộ KH-ĐT chỉ thấy HD thuộc Bộ KH-ĐT.
- ĐP Sở TP HN chỉ thấy HD thuộc Sở TP HN.
- Không có Mã HD trùng giữa 2 list (ngang cấp không thấy nhau).

### Actual
**20/20 Mã HD trùng khớp hoàn toàn** giữa 2 account:
`HD-20260419-005, HD-20260419-004, HD-20260419-003, HD-20260419-002, HD-20260419-001, HD-20260417-014, HD-20260417-013, HD-20260417-012, HD-20260417-011, HD-20260417-010, HD-20260417-009, HD-20260417-008, HD-20260417-007, HD-20260417-006, HD-20260417-005, HD-20260417-004, HD-20260417-003, HD-20260417-002, HD-20260417-001, HD-20260416-004`

### Root cause (giả định)
- BE không enforce `don_vi_id` filter ở query layer theo session.
- Hoặc dữ liệu test seed chung cả 2 đơn vị (nếu vậy, data seed vi phạm permission matrix).

### Impact
Gãy **BR-AUTH-03** (ngang cấp không thấy nhau) + **BR-AUTH-08** (row-level security theo đơn vị) + **SEC-04** (RBAC authorization). Đây là vi phạm nghiêm trọng với Luật Dữ liệu 2024.

### Recommendation
1. Verify BE query filter `WHERE don_vi_id = :session.don_vi_id`.
2. Nếu là test data issue: cleanup seed để mỗi HD gắn đúng 1 đơn vị.
3. Thêm integration test ở BE layer verify query scope.

---

## 🔴🔴 BUG-FR2-02-03 — Dropdown filters không apply (Lĩnh vực / Trạng thái / Kênh)

| Trường | Giá trị |
|---|---|
| **Title** | Chọn Lĩnh vực "Hành chính" từ dropdown → bảng vẫn hiển thị HD thuộc "Dân sự", "Đất đai" |
| **Severity** | **Critical** — ảnh hưởng core search UC11 |
| **Priority** | P0 |
| **TC** | TC-008, TC-009, TC-010, TC-011, TC-012 (cascades qua TC-022) |
| **Verify evidence** | [bug03-linh-vuc.png](_verify/evidence/bug03-linh-vuc.png) |

### Steps (TC-008)
1. Đăng nhập `canbo_tw`, vào SCR-II-01 tab Tất cả.
2. Dropdown "Lĩnh vực PL" → chọn "Hành chính".
3. Click [Tìm kiếm].

### Expected
Bảng chỉ hiển thị HD có `linh_vuc_id` = "Hành chính".

### Actual
Bảng hiển thị mixed: `[Dân sự, Hành chính, Đất đai]` — **6/20 rows** không phải Hành chính.

### Recommendation
- FE: verify dropdown value được gửi lên payload.
- BE: verify SQL `WHERE linh_vuc_id = :linh_vuc_id` đúng (không phải OR).
- Test equivalent với các filter Trạng thái, Kênh.

---

## 🔴 BUG-FR2-02-13 — QTHT thấy nút [Thêm mới] (permission matrix sai)

| Trường | Giá trị |
|---|---|
| **Title** | Tài khoản QTHT (`qtht_tw`) thấy nút "Thêm mới" ở SCR-II-01 — nhưng theo permission matrix HOI_DAP = `R` (read-only) |
| **Severity** | High |
| **Priority** | P1 |
| **TC** | TC-039 |
| **Nguồn spec** | Permission Matrix 3.4.2: `HOI_DAP: QTHT=R` (không phải CRUD) |
| **Verify evidence** | [bug13-qtht.png](_verify/evidence/bug13-qtht.png) |

### Actual
Bảng có nút `+ Thêm mới` visible trên toolbar khi login `qtht_tw` (count=1, visible=true).

### Expected
QTHT chỉ có quyền `R` → không được thấy nút Thêm/Sửa/Xóa.

### Recommendation
- Frontend: check role `QTHT` → ẩn `[+ Thêm mới]`.
- Backend: thậm chí nếu QTHT gọi `POST /api/hoi-dap` → trả 403.

---

## 🟠 BUG-FR2-02-05 — Date range không validate `tu>den` và không chặn future date

| Trường | Giá trị |
|---|---|
| **Title** | Nhập `tu_ngay=20/04/2026`, `den_ngay=01/04/2026` → hệ thống KHÔNG báo lỗi ERR-HD-TK-01, trả dataset bình thường. Tương tự `tu_ngay=31/12/2099` → trả data thay vì empty. |
| **Severity** | High |
| **Priority** | P1 |
| **TC** | TC-015, TC-017, TC-043 |
| **Verify evidence** | [bug05-date-validation.png](_verify/evidence/bug05-date-validation.png) |

### Expected (theo SRS — ERR-HD-TK-01)
"Ngày bắt đầu phải trước ngày kết thúc" — hiển thị inline error đỏ, chặn request.

### Actual
Request đi qua: `toasts=0, inline errors=0, rows returned=20`. BE trả data bình thường ignore validation.

### Recommendation
- FE: `form.validate()` chặn submit khi `tu > den`.
- BE: defensive validation trả 400 với mã `ERR-HD-TK-01`.

---

## 🟠 BUG-FR2-02-04 — Filter tu_ngay = den_ngay không lọc đúng ngày

| Trường | Giá trị |
|---|---|
| **Title** | Chọn `tu_ngay = den_ngay = 15/04/2026` → bảng hiển thị HD có `ngay_tao` ngày khác (ví dụ 17/04). Query date range sai (có thể dùng `>` thay vì `>=` hoặc sai timezone). |
| **Severity** | High |
| **Priority** | P1 |
| **TC** | TC-014 |

### Recommendation
BE: `WHERE ngay_tao BETWEEN :tu_ngay AND :den_ngay + INTERVAL '1 day' - INTERVAL '1 second'` — bao phủ cả end-of-day.

---

## 🟡 BUG-FR2-02-06 — Click Tab "Mới" không chuyển tab

| Trường | Giá trị |
|---|---|
| **Title** | Click tab "Mới" trên SCR-II-01 → active tab vẫn là "Tất cả", bảng không filter theo `trang_thai=MOI` |
| **Severity** | Medium |
| **Priority** | P2 |
| **TC** | TC-018 |
| **Verify evidence** | [bug06-tab-moi.png](_verify/evidence/bug06-tab-moi.png) |

### Actual
Tab "Mới" tồn tại trong DOM (2 nodes `.ant-tabs-tab`), nhưng click không đổi active tab — vẫn "Tất cả".

### Recommendation
- Verify tab "Mới" được bind với onClick handler.
- Có thể tab đang bị override bởi route / URL default.

---

## 🟡 BUG-FR2-02-07 — Empty state không hiển thị đúng INF-HD-TK-01

| Trường | Giá trị |
|---|---|
| **Title** | Search với keyword unique (`kw_tc042_nomatch_<timestamp>`) → bảng KHÔNG empty. Có thể do BUG-004 (keyword 500 → fallback dataset), hoặc BE ignore keyword. |
| **Severity** | Medium |
| **Priority** | P2 |
| **TC** | TC-042 |
| **Depend** | BUG-004 (share FR-II-04) — cần fix BUG-004 trước để kết luận độc lập |

---

## 🟡 BUG-FR2-02-10 — Navigate URL invalid param → redirect /login (cần clarify intent)

| Trường | Giá trị |
|---|---|
| **Title** | Navigate to `/hoi-dap?linh_vuc_id=INVALID_999&trang_thai=UNKNOWN` → app redirect về `/login` thay vì render trang với default filter. |
| **Severity** | Medium |
| **Priority** | P3 |
| **TC** | TC-034 |
| **Status** | **Investigation** — không crash (0 JS error), nhưng redirect về login là behavior không mong đợi |
| **Verify evidence** | [bug10-tamper-url.png](_verify/evidence/bug10-tamper-url.png) |

### Actual
`tabsCount=0`, JS errors=0, body text chứa form đăng nhập — app đã redirect về `/login`.

### Câu hỏi cần clarify
- Security hardening: đây là logic bảo vệ (param lạ → đăng xuất)?
- Hay session bị drop do lý do khác khi param không hợp lệ?

### Recommendation
- Confirm intent với team BE/Security.
- Nếu intent là hardening: document rõ behavior; FE nên show toast "Đường dẫn không hợp lệ" trước khi redirect.
- Nếu không intent: FE validate & sanitize URL params, fallback về default.

---

## 🟡 BUG-FR2-02-08 — Page size mặc định không verify được (On Hold)

| Trường | Giá trị |
|---|---|
| **Title** | Vào SCR-II-01 → page size selector ẩn khi data < 20 rows. BR-DATA-07 yêu cầu mặc định 20. Chưa verify được do data test hiện chỉ có <= 20 HD. |
| **Severity** | Medium |
| **Priority** | P2 |
| **TC** | TC-027 |
| **Status** | **On Hold** — cần data seed ≥ 21 HD để verify |
| **Verify evidence** | [bug08-page-size.png](_verify/evidence/bug08-page-size.png) |

### Condition to unblock
Seed đơn vị test (`canbo_tw` / Bộ KH-ĐT) có ≥ 21 HD để selector pagination hiển thị.

---

## 🟢 BUG-FR2-02-02 — Enter trong ô search không trigger search

| Trường | Giá trị |
|---|---|
| **Title** | Nhập keyword → nhấn Enter → không gọi API / không thay đổi URL. User phải click nút "Tìm kiếm". |
| **Severity** | Low |
| **Priority** | P3 |
| **TC** | TC-007 |
| **Verify evidence** | [bug02-enter.png](_verify/evidence/bug02-enter.png) |

### Actual
Sau khi nhấn Enter: API call = false (không có request đi).

### Recommendation
FE: bind `onKeyDown Enter` vào form submit.

---

## Các lỗi shared với FR-II-04 (không duplicate chi tiết)

- **BUG-004** (keyword search 500): xem `src/features/fr-ii-04-tiep-nhan-xu-ly/bug_report_fr-ii-04.md` — ảnh hưởng TC-005, TC-023, TC-042, TC-048 của FR-II-02.
- **BUG-002** (sort header không toggle): ảnh hưởng TC-030 của FR-II-02.

---

## Đề xuất ưu tiên fix

1. **P0:** BUG-FR2-02-12 (ngang cấp thấy nhau) — vi phạm bảo mật nghiêm trọng.
2. **P0:** BUG-FR2-02-03 (dropdown filter không apply) — core search broken.
3. **P0 shared:** BUG-004 (keyword 500) — blocking FR-II-02 + FR-II-04.
4. **P1:** BUG-FR2-02-13 (QTHT permission), BUG-FR2-02-05 (date validation), BUG-FR2-02-04 (date range).
5. **P2+P3:** BUG-FR2-02-06 (Tab Mới), BUG-FR2-02-07 (empty state), BUG-FR2-02-02 (Enter key) — impact UX nhưng không block.
6. **Investigation/Hold:** BUG-FR2-02-10, BUG-FR2-02-08 — cần input từ team/data seed.
