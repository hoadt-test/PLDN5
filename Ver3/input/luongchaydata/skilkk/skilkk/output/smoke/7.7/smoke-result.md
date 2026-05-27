# Smoke Result — FR-07 Quản lý DN được Hỗ trợ

**Date:** 2026-04-29
**Tool:** MCP `chrome-devtools` (headless + isolated, viewport 1440×900 via runtime resize)
**Account:** `cb_nv_tw_01` (CB Nghiệp vụ TW 01, Bộ Tư pháp — Cục Bổ trợ tư pháp)
**Spec:** [7.7-smoke-doanh-nghiep.md](../../smoke-specs/7.7-smoke-doanh-nghiep.md)
**Total runtime:** ~5 phút

## Tổng kết

| Gate | FR | Result | Note |
|---|---|---|---|
| **G1** | FR-V.III-01 (R) | ✅ PASS | URL `/doanh-nghiep/danh-sach`, 12 row, scope TW (HNI/HPG/DNG) |
| **G2** | FR-V.III-01 (R chi tiết) | ✅ PASS | URL UUID route, 4 tab đúng spec (Thông tin / Hồ sơ PL / Lịch sử HT / Hồ sơ chi trả) |
| **G3** | FR-V.III-01 (C) | ✅ PASS ⚠️ | Tạo `DN-HNI-0006`, MST `9926042901`; **bug nhỏ:** chọn "Nhỏ" nhưng app lưu "Siêu nhỏ" |
| **G4** | FR-V.III-02 | ✅ PASS | Search MST trả 1 row đúng, URL có `?search=&page=1` |
| **G5** | FR-V.III-NEW-01 | 🚨 **FAIL CRITICAL** | URL `/doanh-nghiep/import` → 404, Vite build error (xem BUG dưới) |
| **G6** | cleanup | ✅ PASS | Xóa DN smoke thành công (popconfirm "Xóa doanh nghiệp?") |

**Acceptance gate:** ❌ KHÔNG mở phase detail vì G5 FAIL Critical. Phải chờ FE fix `xlsx` import rồi re-run G5.

---

## 🚨 BUG-FR07-001 (CRITICAL) — Import Excel page hoàn toàn không truy cập được

**Severity:** Critical (Show-stopper cho FR-V.III-NEW-01 toàn bộ)
**FR ảnh hưởng:** FR-V.III-NEW-01 Import DN từ Excel
**Reproduction:**
1. Login bất kỳ tài khoản có quyền "Quản lý DN"
2. Vào `/doanh-nghiep/danh-sach`
3. Click button "Import Excel" trên toolbar
4. **Expected:** Wizard 3 bước (Upload → Kiểm tra → Kết quả) hiện ra
5. **Actual:** Page render `404 — Trang bạn tìm kiếm không tồn tại`. Vite hiện error overlay che màn hình.

**Root cause (từ Vite error overlay + console):**
```
[plugin:vite:import-analysis]
Failed to resolve import "xlsx" from "src/pages/doanh-nghiep/import/index.tsx".
Does the file exist?
/home/ubuntu/dopai/pm-htpldn/source_code/packages/web/src/pages/doanh-nghiep/import/index.tsx:18:22

32 |  } from "antd";
33 |  import { DownloadOutlined, InboxOutlined } from "@ant-design/icons";
34 |  import * as XLSX from "xlsx";
   |                         ^
35 |  import api from "../../../utils/request";
```

Console errors:
- `[error] Failed to load resource: 500 (Internal Server Error)` — endpoint `/src/pages/doanh-nghiep/import/index.tsx`
- `[error] TypeError: Failed to fetch dynamically imported module: http://103.172.236.130:3000/src/pages/doanh-nghiep/import/index.tsx`
- `[error] React Router caught the following error during render`

**Khắc phục đề xuất (FE team):**
- Cài đặt npm package `xlsx`: `pnpm add xlsx` trong `packages/web`
- Hoặc nếu không dùng xlsx → xoá dòng `import * as XLSX from "xlsx"` trong `src/pages/doanh-nghiep/import/index.tsx:34` và refactor logic dùng thư viện khác (vd `exceljs`)

**Evidence:**
- Screenshot full page: `g5-FAIL-import-404.png`

**Phân loại Rule 9:** APP/FE BUG (build error / missing dependency) → STOP, không retry

---

## ⚠️ BUG-FR07-002 (Minor / Cần verify) — Quy mô combobox lưu sai value

**Severity:** Minor (cần verify khi phase detail — có thể do click target bị recycle uid)
**FR ảnh hưởng:** FR-V.III-01 (C/U)
**Quan sát G3:** User flow:
1. Click combobox Quy mô → listbox xuất hiện 3 option (Siêu nhỏ / Nhỏ / Vừa)
2. Click option **"Nhỏ"** (uid 11_5 trong snapshot)
3. Page hiện Quy mô = "Nhỏ" (đúng)
4. Sau khi click combobox khác (Ngành nghề) → snapshot mới: Quy mô đổi thành **"Siêu nhỏ"**
5. Submit form → DN tạo ra với Quy mô = "Siêu nhỏ"

**Possible causes (cần phase detail verify):**
- (a) MCP a11y uid bị recycle giữa snapshots → click 11_5 không click vào "Nhỏ" mà click vào element khác sau khi listbox đóng
- (b) UI bug: focus event trigger reset Quy mô khi mở combobox khác
- (c) Test data/fixture bug: app default Quy mô = first option nếu user chưa explicit confirm

**Action phase detail:** dùng `evaluate_script` set value qua React state thay vì click option, hoặc test trên real browser headed mode để verify human flow.

---

## ✅ Phát hiện tích cực — vượt spec

1. **Sidebar flat menu, auto-expand** ở viewport 1440×900 — UX tốt, KHÔNG cần submenu nesting như spec memory cũ.
2. **URL routing chuẩn:**
   - DS: `/doanh-nghiep/danh-sach`
   - Detail: `/doanh-nghiep/{uuid}`
   - Tạo mới: `/doanh-nghiep/tao-moi`
   - Edit: `/doanh-nghiep/{uuid}/chinh-sua`
   - Search query: `/doanh-nghiep/danh-sach?search=&page=1` ← shareable URL
3. **Auto-gen mã DN format chuẩn:** `DN-HNI-0006` (tiếp seq +1 sau DN-HNI-0005)
4. **Form Create là full page route**, không phải drawer/modal → khác spec nhưng UX rộng hơn, dễ đọc.
5. **Submit button label = `[Lưu]`** đúng spec FR-07 (khác với DM-dùng-chung dùng `[Đồng ý]`).
6. **Action buttons:** eye/edit là `<a>` link route, delete là `<button>` popconfirm — clean separation.
7. **Pagination & total count chuẩn:** "1-12 / 12 mục", "20 / trang".
8. **Filter URL persist:** Reload page với search query → filter vẫn áp dụng.
9. **Form Detail có 4 tab đúng spec:** Thông tin / Hồ sơ pháp lý / Lịch sử hỗ trợ / Hồ sơ chi trả.
10. **Field "Nữ làm chủ" là switch** (đúng spec NĐ55 Điều 4 ưu tiên DN do phụ nữ làm chủ).

---

## Selector library (đã verify)

| Selector | UID Round 1 | UID Round 3 |
|---|---|---|
| Sidebar "Quản lý doanh nghiệp được hỗ trợ" | 3_13 | 19_14 (sau navigate_page) |
| Heading "Quản lý Doanh nghiệp" h4 | 4_4 / 6_4 | 19_33 |
| Toolbar - Thêm mới | 4_29 / 8_29 / 15_29 | 19_60 |
| Toolbar - Import Excel | 4_30 / 8_30 / 15_30 | 19_61 |
| Filter "Từ khóa" | 6_6 / 8_6 / 15_6 | 19_35 |
| Search button "search Tìm kiếm" | 4_27 / 8_27 / 15_27 | 19_58 |
| Row delete button | 4_54+ / 15_54 | 19_85 |
| Popconfirm "Xóa" button | — | 20_4 |
| Submit button "Lưu" trên form | 5_72 / 9_72 | — |

**Phương pháp lấy uid:** `take_snapshot` SAU MỖI navigation/render. KHÔNG reuse cross-navigation.

---

## Notes & Insights để lưu memory

1. **MCP `navigate_page` với query string vẫn giữ session** (sessionStorage `auth-store` persist) — KHÔNG bị kick về `/login` như note CLAUDE.md cũ về `navigate_page` vs `click sidebar`.
2. **Vite error overlay block toàn UI** → cần `press_key Escape` dismiss hoặc `navigate_page` tránh hoàn toàn page có lỗi.
3. **Combobox Ant Design pattern:** click combobox → listbox xuất hiện trong DOM root level (uid prefix tăng), click StaticText option → giá trị set. NHƯNG có quirk uid recycle có thể gây sai (xem BUG-002).
4. **Action row pattern:** `<a>` link cho navigate (Xem/Sửa) + `<button>` cho destructive (Xóa với popconfirm).

---

## Output artifact

```
output/smoke/7.7/
├── g1-list.png                  ← G1 PASS
├── g2-detail.png                ← G2 PASS
├── g3-create-success.png        ← G3 PASS
├── g4-search-result.png         ← G4 PASS
├── g5-FAIL-import-404.png       ← G5 FAIL Critical
├── g6-cleanup-deleted.png       ← G6 PASS
└── smoke-result.md              ← file này
```

---

## Khuyến nghị

1. **🚨 Escalate FE team NGAY:** BUG-FR07-001 — fix `xlsx` import / package missing. Đây là show-stopper cho FR Import DN.
2. **Hold phase detail FR-07** đến khi G5 PASS. Có thể chạy phần detail cho FR-V.III-01 và FR-V.III-02 (CRUD + Search) song song nếu cần, vì 2 FR này đã smoke PASS.
3. **Verify BUG-FR07-002 (Quy mô lưu sai)** sớm trong phase detail bằng test data-driven, chú ý cả luồng tạo lẫn edit.
4. **Update memory `feedback_chrome_devtools_headless`:** bổ sung pattern `combobox click + StaticText option` + quirk recycle uid.
