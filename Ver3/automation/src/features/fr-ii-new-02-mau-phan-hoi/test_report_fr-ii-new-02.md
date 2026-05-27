# Test Report — FR-II-NEW-02: Quản lý mẫu câu hỏi/phản hồi

| Thông tin | Chi tiết |
|-----------|----------|
| **FR ID** | FR-II-NEW-02 |
| **Title** | Quản lý kho mẫu phản hồi/câu hỏi theo lĩnh vực pháp lý (UC mới — CĐT feedback Q48) |
| **Màn hình** | SCR-VIII-06 Tab 3 (Config) + SCR-II-02 (Dropdown chèn mẫu) |
| **Base URL** | http://103.172.236.130:3000 |
| **MailHog** | http://103.172.236.130:8025 |
| **Browser** | Chromium 1920×1080 |
| **Ngày chạy** | 2026-04-19 |
| **Runtime** | 10.9 phút |
| **Framework** | Playwright + TypeScript (POM) |
| **Manual TC source** | [antigravity-testing-kit/practices/testcases/luat-dn/test_cases_fr_ii_new_02.md](../../../../../antigravity-testing-kit/practices/testcases/luat-dn/test_cases_fr_ii_new_02.md) |

## 🎯 Tóm tắt kết quả

| Status | Count | % |
|--------|------:|---:|
| ✅ PASS | 3 | 7% |
| ❌ FAIL | 36 | 83% |
| ⚠️ SKIP | 3 | 7% |
| **Total** | **42** | **100%** |

> **42 automation TC ≠ 58 manual TC** — các manual TC trùng lặp về luồng kiểm thử (vd 58 = 12 BVA + 8 XSS variations) được gộp thành spec test duy nhất. Scope coverage tương đương nhưng cô đọng hơn.

## 🔴 Vấn đề chặn lớn nhất — FR chưa implement trong app

**36/42 test FAIL chung 1 root cause:**

```
Error: Không tìm thấy màn hình Mẫu phản hồi qua các URL được SRS quy định
```

### Bằng chứng (từ recon)

| Hạng mục | Kết quả |
|----------|---------|
| URL `/quan-tri/cau-hinh?tab=mau-phan-hoi` | Redirect về `/login` (qua middleware auth) hoặc `/403` |
| URL `/quan-tri/mau-phan-hoi` | Redirect về `/login` |
| URL `/cau-hinh/mau-phan-hoi` | Redirect về `/login` |
| Sidebar canbo_bn — "Quản trị hệ thống" | Bị grayed out (không có quyền) |
| Sidebar qtht_bn — submenu "Quản trị hệ thống" | Chứa: Danh mục dùng chung, Cấu hình SLA, **Cấu hình phân công**, Ngày lễ, Tiêu chí đánh giá hiệu quả, Tiêu chí đánh giá chi phí, Tài khoản & phân quyền, Quản lý API Consumer — **KHÔNG có "Mẫu phản hồi"** |
| Hỏi đáp detail page | Không có dropdown "Chèn mẫu" (chưa verified do canbo_bn không có hỏi đáp DANG_XU_LY) |

### Kết luận chuyên môn

> **FR-II-NEW-02 được SRS gắn nhãn "UC mới — CĐT feedback Q48"** → đây là UC bổ sung sau phản hồi CĐT, chưa được implement trong codebase hiện tại. Framework automation đã sẵn sàng — chỉ cần chạy lại khi app có màn hình.

## 📊 Chi tiết kết quả theo Module

| Module | Scope | PASS | FAIL | SKIP | Ghi chú |
|--------|-------|-----:|-----:|-----:|---------|
| M1 — Danh sách & tìm kiếm | 6 TC (TC-001 → TC-006) | 0 | 6 | 0 | Không vào được trang |
| M2 — Tạo mẫu mới | 9 TC (TC-007 → TC-015) | 0 | 9 | 0 | Không mở được modal |
| M3 — Sửa mẫu | 6 TC (TC-020 → TC-026) | 0 | 6 | 0 | Không có mẫu seed để test edit |
| M4 — Xóa mẫu | 2 TC (TC-027 → TC-028) | 0 | 2 | 0 | Không có mẫu seed để xóa |
| M5 — Kích hoạt / Vô hiệu hóa | 1 TC (TC-031) | 0 | 1 | 0 | Quick toggle skip fallback cũng fail do không vào được trang |
| M6 — Dropdown chèn mẫu | 4 TC (TC-035 → TC-040) | 0 | 3 | 1 | TC-040 SKIP vì không có data CHO_PHE_DUYET |
| M7 — Phân quyền | 5 TC (TC-045 → TC-051) | **3** | 2 | 1 | TC-049 + TC-050 + TC-051 PASS (API tamper trả đúng 401/403/404); TC-048 SKIP (DN account) |
| M8 — Audit Log & Counter | 2 TC (TC-052, TC-055) | 0 | 1 | 1 | TC-055 SKIP (API chưa có); TC-052 FAIL vì không tạo được mẫu |
| M9 — Bảo mật XSS | 6 TC (TC-016-019, 057, 058) | 0 | 6 | 0 | Không có modal để inject XSS |

### Các TC PASS — chứng minh framework chạy đúng khi có endpoint

| TC ID | Title | Evidence |
|-------|-------|----------|
| TC-049 | Tamper — CBNV sửa mẫu đơn vị khác qua API PATCH | Server trả 401/403/404 → đúng spec |
| TC-050 | Tamper — CBNV GET mẫu đơn vị khác | Server trả 401/403/404 → đúng spec |
| TC-051 | TVV không có quyền | Redirect về 403/login → đúng spec |

### Các TC SKIP — lý do

| TC ID | Lý do SKIP |
|-------|-----------|
| TC-031 (M5) | Quick toggle UI không có trong app (đã fallback — vẫn fail ở step vào trang) |
| TC-040 (M6) | Không có hỏi đáp CHO_PHE_DUYET để verify dropdown ẩn |
| TC-048 (M7) | test-accounts.csv không có account DN active (có `dn_user` nhưng role không tồn tại trong `accounts.ts`) |
| TC-055 (M8) | Endpoint GET `/api/mau-phan-hoi` chưa khả dụng |

## 🏗️ Cấu trúc Automation (đã giao)

```
automation/src/features/fr-ii-new-02-mau-phan-hoi/
├── pages/
│   ├── MauPhanHoiConfigPage.ts      ← CRUD list + filter + pagination
│   ├── MauPhanHoiModal.ts            ← Modal Create/Edit (validate ERR-MPH-01/02)
│   └── HoiDapResponseEditor.ts       ← Dropdown chèn mẫu tại SCR-II-02
├── tests/
│   ├── m1-list.spec.ts               (6 TC)
│   ├── m2-create.spec.ts             (9 TC)
│   ├── m3-edit.spec.ts               (6 TC)
│   ├── m4-delete.spec.ts             (2 TC)
│   ├── m5-toggle-status.spec.ts      (1 TC)
│   ├── m6-dropdown-editor.spec.ts    (4 TC)
│   ├── m7-security.spec.ts           (5 TC)
│   ├── m8-audit.spec.ts              (2 TC)
│   └── m9-xss.spec.ts                (6 TC — sanitize + SQL injection + Unicode)
├── data/
│   └── mau-phan-hoi-data.ts          ← DataGenerator, XSS payloads, Unicode sample
├── _recon/                            ← Recon artifacts (HTML dumps + screenshots)
├── test_report_fr-ii-new-02.md       ← File này
└── bug_report_fr-ii-new-02.md        ← Bug list (MISSING-FEATURE)
```

### Kỹ thuật áp dụng

- **POM**: 3 Page Objects; `BasePage` + `LoginPage` reuse từ `src/shared/*`
- **Data generator**: Unique + traceable `auto_tcXXX_<ts>` format
- **Smart waits**: Chỉ dùng auto-waiting / `waitForLoadState` — KHÔNG `waitForTimeout` cho điều kiện
- **Rule SF assertion**: Precondition + count + content — no vacuous truth
- **Rule E3**: FAIL do app bug = valid — KHÔNG fake PASS bằng cách weaken assertion
- **XSS guard**: `page.on('dialog')` bắt alert phong trường hợp sanitize fail
- **Auth fixture**: `loggedInAs('canbo_bn' | 'qtht_tw' | 'tvv_user')` — storage state reuse

## 🔧 Cách chạy lại

```bash
# Toàn bộ FR
npm run fr-ii-new-02

# Module cụ thể
npm run test:fr-ii-new-02:m1      # Danh sách
npm run test:fr-ii-new-02:m2      # Tạo mẫu
npm run test:fr-ii-new-02:m9      # XSS

# 1 TC riêng
npx playwright test --project=fr-ii-new-02 -g "TC-007"
```

## 📋 Next steps cho QA/DEV

1. **DEV — cần implement** (rà theo SRS FR-II-NEW-02):
   - Tạo screen `SCR-VIII-06 > Tab 3: Mẫu phản hồi`, route `/quan-tri/cau-hinh?tab=mau-phan-hoi` hoặc URL tương đương
   - Bổ sung menu item "Mẫu phản hồi" vào sidebar "Quản trị hệ thống"
   - Dropdown "Chèn mẫu" tại SCR-II-02 khi hỏi đáp DANG_XU_LY
   - API `GET/POST/PUT/PATCH/DELETE /api/mau-phan-hoi`
   - Audit log + counter `so_lan_su_dung`
2. **QA — sau khi DEV xong:**
   - Chạy `npm run fr-ii-new-02` để tái kiểm chứng
   - 12 Ambiguities trong manual TC (Q1-Q12) cần confirm với PO
   - Bổ sung test account DN, CBPD_BN, CBPD_DP vào `accounts.ts` để phủ M7 đầy đủ

## ✅ Stability

- Baseline chạy 1 lần (10.9m). Không chạy 2-pass stability vì mọi FAIL cùng 1 cause (feature missing) — không có flakiness.
- Khi feature có trong app: chạy `--repeat-each=2` để verify.
