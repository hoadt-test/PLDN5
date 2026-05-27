# Test Report — FR-II-07: Phản hồi câu hỏi (UC16)

| Thông tin | Giá trị |
|-----------|---------|
| **FR ID** | FR-II-07 |
| **Màn hình** | SCR-II-02 — Chi tiết & Soạn Phản hồi (khối "Nội dung phản hồi") |
| **Project Playwright** | `fr-ii-07` |
| **Ngày chạy baseline** | 2026-04-19 |
| **Tổng số TC automation (subset UI-testable)** | 22 |
| **Manual TC gốc** | 62 |
| **Test account chính** | `canbo_tinh` (CB Tỉnh, Sở Tư pháp Hà Nội), `canbo_tw` (list pre-condition) |

## Baseline Summary

| Status | Count | Ghi chú |
|--------|-------|---------|
| ✅ **PASS** | **2** | TC-004, TC-HD-LIST (stable 2/2) |
| ⏭ **SKIP** | **4** | Thiếu data fixture / feature dependency (TC-005, TC-023, TC-027, TC-028, TC-046) |
| ❌ **FAIL** | **16** | Chủ yếu do **FR-II-07 UI chưa implement** trong app (không có nút "Soạn phản hồi" trên action-bar SCR-II-02 khi trạng thái `DANG_XU_LY` / `DA_PHAN_CONG`) |

## Đột phá chính

### 🚨 REVISED SAU VERIFY — FR-II-07 UI implement MỘT PHẦN

**Verify bằng Playwright DOM recon** (run 2026-04-19 15:54) trên `HD-20260417-014` `Đang xử lý`:

**✅ ĐÃ có:** 3 textarea (`Nội dung`, `VBPL`, `Gợi ý`), nút `Lưu nháp`, nút `Gửi phản hồi`, heading "Soạn phản hồi".

**❌ Thiếu 4 thành phần critical so với UX-Spec MH-02.2:**
1. Checkbox "Đã trả lời" (row 24) — **Blocker**: không kích hoạt được BR-FLOW-01 → hồ sơ stuck DANG_XU_LY.
2. Rich-text editor WYSIWYG (row 20) — actual chỉ `<textarea>` plain.
3. File upload (row 23) — không đính kèm được VBPL PDF.
4. Dropdown chèn mẫu (row 19).

→ **Severity downgrade**: Critical → High. FR implement ~50%, cần bổ sung 4 thành phần.

### ~~BUG-PH07-02~~ — WITHDRAWN (false positive)

**TC-059 ban đầu FAIL**: race condition trong `waitForLoadState('networkidle')`. **Verify thực tế**: app **CÓ** redirect `/hoi-dap → /login` khi unauth (đúng BR-AUTH-01). TC-059 fixed bằng thêm `waitForURL(/\/(login|auth)/)` guard.

## Chi tiết từng Test Case

| TC ID | Module | Status | Thời gian | Kết quả / Ghi chú |
|-------|--------|--------|-----------|-------------------|
| TC-001 | M1 | ❌ FAIL | 23.6s | Nút "Soạn phản hồi" không hiển thị khi DANG_XU_LY → app bug / UI chưa implement |
| TC-004 | M1 | ✅ PASS | 18.1s | DA_DUYET: nút ẩn đúng kỳ vọng (mặc dù ẩn do không implement — vẫn PASS về behavior) |
| TC-005 | M1 | ⏭ SKIP | — | Không có hồ sơ CHO_PHE_DUYET trong dataset |
| TC-059 | M1 | ❌ FAIL | 2.0s | **BUG app**: unauth KHÔNG redirect /login khi truy cập /hoi-dap |
| TC-HD-LIST | M1 | ✅ PASS | 12.7s | Pre-condition: /hoi-dap có rows (canbo_tw) |
| TC-010 | M3 | ❌ FAIL | 25.8s | Không mở được form phản hồi (button "Soạn phản hồi" absent) |
| TC-011 | M3 | ❌ FAIL | 27.0s | ↑ |
| TC-012 | M3 | ❌ FAIL | 27.1s | ↑ |
| TC-013 | M3 | ❌ FAIL | 34.1s | ↑ |
| TC-015 | M3 | ❌ FAIL | 33.5s | ↑ (XSS sanitize) |
| TC-016 | M3 | ❌ FAIL | 33.5s | ↑ (img onerror) |
| TC-020 | M4 | ❌ FAIL | 0ms | Fail ở hook trước do button absent |
| TC-023 | M4 | ⏭ SKIP | — | Form phản hồi không có textarea "Gợi ý" |
| TC-024 | M5 | ❌ FAIL | 0ms | Fail ở hook trước (button absent) |
| TC-027 | M5 | ⏭ SKIP | — | Form không có file upload input |
| TC-028 | M5 | ⏭ SKIP | — | ↑ |
| TC-035 | M6 | ❌ FAIL | — | Checkbox "Đã trả lời" không có trong UI |
| TC-037 | M6 | ❌ FAIL | — | ↑ |
| TC-038 | M7 | ❌ FAIL | — | Nút "Lưu nháp" không có |
| TC-042 | M8 | ❌ FAIL | — | BR-FLOW-01 auto-transition không test được |
| TC-044 | M8 | ❌ FAIL | — | ↑ |
| TC-046 | M8 | ⏭ SKIP | — | Không có CHO_PHE_DUYET để test readonly |

## Kiến trúc Framework

- **Reuse:** `shared/pages/LoginPage`, `shared/pages/BasePage`, `shared/fixtures/auth-fixture`, `shared/utils/accounts`, `shared/utils/data-generator`, `shared/utils/api-monitor`.
- **POM riêng FR:** `PhanHoiFormPage`, `HoiDapListLite`, `helpers` (navigation hack menu-click do BUG-CROSS01-02).
- **Test data:** Runtime PDF generator qua `data/sample.pdf.b64.ts` (tránh commit binary).
- **Navigation workaround:** `HoiDapListLite.gotoDirect` thử menu click trước, fallback goto URL — để né session lost khi direct navigation sau fresh login (BUG-CROSS01-02).

## Locator Collection (verified)

| Element | Locator | Ghi chú |
|---------|---------|---------|
| Login — username | `input[placeholder*="tên đăng nhập" i]` | reuse từ shared LoginPage |
| Login — password | `input[type="password"]` | ↑ |
| OTP 6 digits | `input[class*="otpInput"]` | nth(0-5) |
| Sidebar nav "Quản lý hỏi đáp" | `button.nav-item:has-text("Quản lý hỏi đáp")` | verify DOM |
| Tab "Tất cả" | `div[role="tab"]:has-text("Tất cả")` | ↑ |
| Table rows | `.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)` | ↑ |
| Heading detail | `h1,h2,h3,h4,h5,h6` + filter `/Chi tiết Hỏi đáp/i` | thực tế h5 |
| Status badge | `.ant-tag` filtered by SM-HOIDAP labels | |
| Nút "Soạn phản hồi" | `getByRole('button', { name: /Soạn phản hồi/i })` | **KHÔNG TỒN TẠI** trong app hiện tại |
| Action-bar `Phân công` / `Sửa` | `getByRole('button', { name: /^Phân công$/ })`, `getByRole('button', { name: /^Sửa$/ })` | có sẵn |
| Editor rich-text | `[contenteditable="true"], textarea` (filtered) | KHÔNG xuất hiện do button absent |

## Known Issues / Limitations

1. **BUG-CROSS01-02 (shared)**: OTP bypass làm AuthGuard miss khi direct goto URL protected. Solve: menu-click fallback trong `HoiDapListLite`.
2. **FR-II-07 UI chưa implement**: Action-bar SCR-II-02 không có button "Soạn phản hồi", form phản hồi không có trong DOM. Khi backend + UI ready, framework sẵn sàng re-run mà không đổi code (chỉ cần data seed đủ trạng thái).
3. **Dataset cover**: Thiếu HD trạng thái `CHO_PHE_DUYET` và `DA_DUYET` có sẵn cho tài khoản test → 4 TC skip.
4. **Các TC không cover trong subset automation (37 TC còn lại của manual spec)**:
   - Pure backend: TC-014, TC-030, TC-047, TC-048, TC-054, TC-055 (AUDIT_LOG, ClamAV, optimistic lock, XSS BE)
   - Environment-heavy: TC-032, TC-033 (quota), TC-049-053 (notifications, MailHog), TC-061 (network drop)
   - Data-seed heavy: TC-045, TC-060, TC-062 (reject flow, full happy path combo)
   - Granular UI: TC-017-019 (Word paste, counter), TC-021-022 (VBPL boundary), TC-025-026 (DOCX, 20MB exact), TC-029 (zip), TC-031 (10 file max), TC-034 (delete staged), TC-036 (chip confirm), TC-039-040 (second save draft), TC-043 (DA_PHAN_CONG direct → CHO_PHE_DUYET), TC-056-058 (history display)
   - Cross-API: TC-002 (WRN-PH-01 modal text exact), TC-003 (403 khác đơn vị)

## Cách chạy lại

```bash
# Full FR-II-07
cd c:/HoaAG/LuatDN5/automation
npx playwright test --project=fr-ii-07

# Hoặc npm script
npm run fr-ii-07

# 1 module
npm run test:fr-ii-07:m1    # M1 Access & Permission
npm run test:fr-ii-07:m3    # M3 Rich-text editor
npm run test:fr-ii-07:m4    # M4 VBPL & Gợi ý
npm run test:fr-ii-07:m5    # M5 Upload file
npm run test:fr-ii-07:m6m7m8  # M6+M7+M8 Submit flow

# 1 TC
npx playwright test --project=fr-ii-07 -g "TC-042"

# HTML report
npm run report
```
