# Test Execution Report — FR-II-02 Tìm kiếm hỏi đáp tổng hợp (UC11)

**Ngày chạy baseline:** 2026-04-19
**Môi trường:** `http://103.172.236.130:3000` (Chromium 1920×1080, Playwright 1.59.1)
**Runner:** `@playwright/test` — 1 worker, 1 browser
**Build:** automation baseline **v1.0** (FR mới)
**Tài khoản test:** `canbo_tw`, `canbo_bn`, `canbo_tinh`, `qtht_tw`, `tvv_user`
**Tổng thời gian:** ~17.4 phút
**Nguồn yêu cầu:** SRS notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + manual TC `practices/testcases/luat-dn/test_cases_fr_ii_02.md` (52 TC)

---

## Tóm tắt

| Metric | v1.0 |
|---|---:|
| ✅ Passed | **20** |
| ❌ Failed | **28** |
| ⏭️ Skipped | **4** |
| **Tổng** | **52** |

### Phân bổ theo module

| Module | Tổng | PASS | FAIL | SKIP |
|---|---:|---:|---:|---:|
| **M1** — Full-text search (keyword) | 7 | 3 | 4 | 0 |
| **M2** — Dropdown filters | 5 | 0 | 5 | 0 |
| **M3** — Date range | 5 | 2 | 3 | 0 |
| **M4** — Tabs trạng thái | 4 | 1 | 2 | 1 |
| **M5** — AND logic | 4 | 2 | 2 | 0 |
| **M6** — Result table & Pagination | 5 | 3 | 1 | 1 |
| **M7** — URL Sync (BR-UX-01) | 4 | 0 | 4 | 0 |
| **M8** — Row-level Security | 7 | 4 | 3 | 0 |
| **M9** — Error & Empty state | 3 | 1 | 2 | 0 |
| **M10** — Performance (PERF-04) | 3 | 1 | 0 | 2 |
| **M11** — Security SQLi/XSS | 5 | 4 | 1 | 0 |
| **TỔNG** | **52** | **20** | **28** | **4** |

---

## ✅ Passed (20)

| TC | Module | Test Title |
|---|---|---|
| TC-001 | M1 | Full-text search — keyword đơn giản có dấu |
| TC-004 | M1 | Keyword có khoảng trắng thừa — trim & collapse |
| TC-006 | M1 | BVA — keyword vượt 200 ký tự |
| TC-013 | M3 | DatePicker chọn khoảng ngày hợp lệ |
| TC-016 | M3 | Chỉ nhập tu_ngay, bỏ trống den_ngay |
| TC-020 | M4 | Chuyển tab giữ keyword filter |
| TC-024 | M5 | Click [Xóa bộ lọc] reset tất cả |
| TC-025 | M5 | Filter trống → trả dataset bình thường |
| TC-026 | M6 | Bảng hiển thị đủ cột cơ bản |
| TC-029 | M6 | Page size vượt giới hạn qua URL bị clamp |
| TC-035 | M8 | CBNV_BN chỉ thấy HD đơn vị mình |
| TC-038 | M8 | Tamper URL `?don_vi_id=X` không lộ data đơn vị khác |
| TC-040 | M8 | DN không truy cập SCR-II-01 |
| TC-041 | M8 | TVV/NHT/CG không truy cập |
| TC-044 | M9 | Session cleared → redirect / giữ refresh |
| TC-046 | M10 | Loading skeleton/spinner khi đang query |
| TC-049 | M11 | UNION SELECT không lộ credentials |
| TC-050 | M11 | XSS script tag không trigger alert |
| TC-051 | M11 | XSS img onerror không trigger |
| TC-052 | M11 | Unicode + emoji keyword an toàn |

---

## ❌ Failed (28) — phân loại theo bug

| TC | Title | Bug/Nguyên nhân |
|---|---|---|
| **TC-002** | Full-text keyword không dấu | **BUG-FR2-02-01** — FTS không hỗ trợ unaccent (spec Q3) |
| **TC-003** | Full-text case-insensitive | **BUG-FR2-02-01** — FTS phân biệt hoa/thường khi có dấu |
| **TC-005** | BVA keyword 200 ký tự | Phụ thuộc BUG-004 (share với FR-II-04) — keyword dài 500 |
| **TC-007** | Bấm Enter search | **BUG-FR2-02-02** — Enter không trigger search |
| **TC-008** | Filter Lĩnh vực đơn | **BUG-FR2-02-03** — filter Lĩnh vực không apply (data "Dân sự" lọt) |
| **TC-009** | Filter Trạng thái | **BUG-FR2-02-03** — filter Trạng thái không apply |
| **TC-010** | Filter Kênh tiếp nhận | **BUG-FR2-02-03** — filter Kênh không apply / option text mismatch |
| **TC-011** | Dropdown "Tất cả" | Phụ thuộc BUG-FR2-02-03 |
| **TC-012** | 3 dropdown combined | Phụ thuộc BUG-FR2-02-03 |
| **TC-014** | BVA tu=den (1 ngày) | **BUG-FR2-02-04** — filter cùng ngày trả data khác ngày |
| **TC-015** | tu>den phải báo lỗi | **BUG-FR2-02-05** — app không validate, trả dataset bình thường |
| **TC-017** | tu_ngay tương lai | **BUG-FR2-02-05** — app không lọc future date, trả data |
| **TC-018** | Tab "Mới" | **BUG-FR2-02-06** — click tab Mới không apply filter, vẫn ở Tất cả |
| **TC-021** | Tab "Tất cả" có data | Data empty cho account test — cần seed |
| **TC-022** | AND logic 3 filter + keyword | Phụ thuộc BUG-004 (keyword 500) + BUG-FR2-02-03 |
| **TC-023** | AND mâu thuẫn → empty | **BUG-004** (keyword 500) hoặc BUG-FR2-02-07 (không empty) |
| **TC-027** | Pagination 20/trang mặc định | **BUG-FR2-02-08** — page size mặc định ≠ 20 hoặc selector ẩn |
| **TC-030** | Sort toggle 2 chiều | **BUG-002** (share với FR-II-04) — sort không toggle |
| **TC-031** | Bookmark URL sync | **BUG-FR2-02-09** — BR-UX-01 chưa implement (URL không có keyword) |
| **TC-032** | Back/forward state | Phụ thuộc BUG-FR2-02-09 |
| **TC-033** | URL share | Phụ thuộc BUG-FR2-02-09 |
| **TC-034** | Tampered URL không crash | **BUG-FR2-02-10** — app crash/redirect khi URL có param invalid |
| **TC-036** | TW scope ≥ BN scope | **BUG-FR2-02-11** — CBNV_TW thấy ÍT HD hơn CBNV_BN (sai BR-AUTH-04) |
| **TC-037** | Ngang cấp không thấy nhau | **BUG-FR2-02-12 CRITICAL** — BN HN và ĐP Hà Nội thấy CHUNG 20 HD (BR-AUTH-03 vi phạm) |
| **TC-039** | QTHT read-only | **BUG-FR2-02-13** — QTHT thấy nút [Thêm mới] (permission matrix sai) |
| **TC-042** | Empty state INF-HD-TK-01 | **BUG-004** (keyword 500) hoặc app không hiển thị empty state đúng |
| **TC-043** | Validation tu>den | **BUG-FR2-02-05** — không show lỗi, không empty |
| **TC-048** | SQLi DROP TABLE | **BUG-004** (keyword 500) — không verify được sanitize |

---

## ⏭️ Skipped (4)

| TC | Lý do |
|---|---|
| TC-019 | Tab "Chờ phê duyệt" — badge counter không hiển thị khi data rỗng |
| TC-028 | Đổi page size 20→50 — selector ẩn khi data < ngưỡng |
| TC-045 | PERF-04 — không bắt được API timing qua `response.timing()` |
| TC-047 | Full-text perf — không bắt được API timing |

---

## Kiến trúc test

- **POM:** [`HoiDapSearchPage.ts`](pages/HoiDapSearchPage.ts) (12 locators, 14 action methods)
  - Reuse pattern từ FR-II-04 (cùng SCR-II-01 DOM)
  - Không import chéo — locators verified cùng context với FR-II-04 baseline
- **Fixture:** `loggedInAs('canbo_tw' | 'canbo_bn' | 'canbo_tinh' | 'qtht_tw' | 'tvv_user')`
  - OTP auto-fill qua MailHog (fallback: OTP `666666`)
- **Shared utils:** `ApiMonitor`, `data-generator`, `todayDdMmYyyy`, `uniqKeyword`
- **Rule SF:** tất cả assertion verify count + content; ApiMonitor bắt 5xx trong mọi search call

## Lệnh chạy

```bash
npm run fr-ii-02                          # toàn bộ 52 TC
npm run test:fr-ii-02:m1                  # M1 Full-text (7 TC)
npm run test:fr-ii-02:m8                  # M8 Permission (7 TC)
npx playwright test --project=fr-ii-02 -g "TC-037"   # 1 TC
npm run report                            # HTML report
```

## Changelog

### v1.0 (2026-04-19) — Baseline initial

Sinh FR-II-02 từ manual test cases (52 TC, 11 modules). Framework reuse POM pattern FR-II-04.

**Kết quả:**
- 20 PASS cover core functionality (search, permission basics, XSS sanitize)
- 28 FAIL reveal **13 app bugs** cần CĐT xử lý (xem `bug_report_fr-ii-02.md`)
- 4 SKIP do data-dependent hoặc API timing không bắt được

**Known shared bugs with FR-II-04:** BUG-004 (keyword search 500), BUG-002 (sort không toggle).

## Điều kiện unblock

- **BUG-FR2-02-12** (ngang cấp thấy nhau): blocker cho audit bảo mật — gãy BR-AUTH-03/08.
- **BUG-FR2-02-09** (URL sync): BR-UX-01 là spec requirement, ảnh hưởng UX share link.
- **BUG-FR2-02-03** (dropdown filter): ảnh hưởng core search flow UC11.
- Data seed: đơn vị test (`Bộ KH-ĐT`, `Sở TP HN`) cần có HD ở đủ 3 lĩnh vực × 4 kênh × 9 trạng thái để verify EP/BVA.
