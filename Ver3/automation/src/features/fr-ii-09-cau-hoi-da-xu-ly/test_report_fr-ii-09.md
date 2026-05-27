# Test Report — FR-II-09: Quản lý câu hỏi đã xử lý (UC18)

| Thông tin | Giá trị |
|---|---|
| **FR ID** | FR-II-09 |
| **Title** | Quản lý câu hỏi đã xử lý — tab "Hoàn thành" SCR-II-01 + SCR-II-02 detail |
| **Nguồn TC** | `antigravity-testing-kit/practices/testcases/luat-dn/test_cases_fr_ii_09.md` (62 TC gốc) |
| **Tech stack** | Playwright + TypeScript + POM |
| **Baseline run** | 2026-04-19 |
| **Total auto TC** | 64 (62 TC gốc + 2 bonus: DSP_headers, ERR_05) |
| **PASS** | 44 (stable across 2 runs) |
| **FAIL** | 10-11 (app bug nhất quán, không phải test flake) |
| **SKIP** | 9-10 (dataset-dependent) |
| **Stability** | ✓ 2 runs consecutive: 44 PASS cố định, 1 flake (DSP_04/FIL_10) rotate giữa FAIL↔SKIP |
| **App URL** | http://103.172.236.130:3000 |
| **Test accounts** | canbo_tw, canbo_bn, canbo_tinh, qtht_tw |

## Module breakdown

| Module | TCs | PASS | FAIL | SKIP |
|---|---:|---:|---:|---:|
| M1. Access & Phân quyền (ACC) | 8 | 7 | 1 | 0 |
| M2. Bộ lọc & Tìm kiếm (FIL) | 10 | 9 | 1 | 0 |
| M3. Danh sách & Phân trang (LST) | 7 | 3 | 1 | 3 |
| M4. Hiển thị & Format (DSP) | 7 | 5 | 1 | 1 |
| M5. Chi tiết & Timeline (TML) | 8 | 6 | 0 | 2 |
| M6. Read-Only Enforcement (ROE) | 7 | 6 | 0 | 1 |
| M7. Empty state & Error (ERR) | 5 | 2 | 3 | 0 |
| M8. Xuất Excel (EXP) | 3 | 2 | 1 | 0 |
| M9. NFR (Performance + Security) | 9 | 4 | 3 | 2 |
| **Tổng** | **64** | **44** | **11** | **9** |

## Chi tiết FAIL

Tất cả FAIL dưới đây được xác nhận là **app bug** hoặc **gap implement** — tests giữ nguyên assertion theo SRS / SF rule.

### App bugs (cần fix ở app)

| Bug ID | TC | Module | Severity | Mô tả |
|---|---|---|---|---|
| **BUG-FR2-09-01** | ACC_06, NFR_07 | M1, M9 | **Critical** | BR-AUTH-03/08 violation: CB BN và CB Tỉnh thấy chung HD (20 bản ghi leak cross-unit). Giống BUG-FR2-02-12. |
| **BUG-FR2-09-02** | ERR_02, EXP_03 | M7, M8 | **Critical** | Keyword search không filter — gõ keyword nonsense vẫn trả full 2 rows. Giống BUG-FRII01-001. |
| **BUG-FR2-09-03** | FIL_09, ERR_01 | M2, M7 | High | Date range validation thiếu — tu_ngay > den_ngay không hiển thị ERR-HD-TK-01 "Ngày bắt đầu phải trước ngày kết thúc". |
| **BUG-FR2-09-04** | LST_07 | M3 | Medium | Click header "Ngày tạo" không đảo sort ASC — giữ nguyên DESC. |
| **BUG-FR2-09-05** | DSP_02 | M4 | Low | Cell Nội dung không có `title` attribute → không có tooltip hover (yêu cầu hiển thị 500 ký tự đầu). |
| **BUG-FR2-09-06** | ERR_04 | M7 | Medium | Click "Làm mới" giữ keyword trong input nhưng API call không áp keyword → kết quả = 0 thay vì 2. Contradicts MH-02.1 Q8 "giữ filter". |

### Known bug (đã log ở FR khác, confirmed lại)

- **BUG-FRII01-001** (High) — Search keyword không apply (shared với ERR_02, EXP_03)
- **BUG-FR2-02-12** (Critical) — Ngang cấp đơn vị thấy chung HD (shared với ACC_06, NFR_07)

## Skipped TCs

Skipped do **dataset phụ thuộc** — không phải bug, sẽ auto-chạy khi có data:

| TC | Lý do |
|---|---|
| LST_03 (trang 2) | Total ≤ 20 → không có trang 2 |
| LST_04 (page-size 50) | Dropdown page-size chưa show 50 hoặc dataset < 20 |
| LST_05 (page-size 10) | Tương tự LST_04 |
| DSP_03 (Badge "Đã duyệt") | Không có bản ghi trạng thái DA_DUYET trong dataset |
| DSP_04 (Badge "Công khai") | Không có bản ghi CONG_KHAI trong dataset |
| TML_03, TML_04 (Timeline entries) | HD demo có message "Chưa có lịch sử xử lý" |
| ROE_02 (Detail CONG_KHAI) | Không có CK data |
| NFR_05 (IDOR) | TW HD cũng thuộc BN scope → không test được cross-unit |
| NFR_06 (API scope) | Endpoint shape không confirm |

## Điều kiện unblock tests

- **Để verify timeline content (TML_03, TML_04)**: Cần HD có AUDIT_LOG entries. Hiện tại app seed data chưa có.
- **Để verify pagination (LST_03-05)**: Cần > 20 HD trong trạng thái DA/CK/HT scoped.
- **Để verify các badge (DSP_03-05)**: Cần tối thiểu 1 HD mỗi trạng thái DA_DUYET / CONG_KHAI / HOAN_THANH.

## PASS breakdown (sample)

- M1.ACC_01: Tab Hoàn thành filter cứng trạng thái ✓
- M1.ACC_02: Không có bản ghi HUY (match SRS, UX sai) ✓
- M1.ACC_04: CB BN scope ✓
- M1.ACC_05: TW ≥ BN scope (cha ≥ con) ✓
- M1.ACC_07: Unauthenticated không truy cập CMS ✓
- M1.ACC_08: QTHT_TW có quyền R ✓
- M5.TML_01: Click link mở chi tiết, URL pattern /hoi-dap/{uuid} ✓
- M5.TML_02, TML_05, TML_06, TML_07: Timeline render, stepper 6 bước, accordion ✓
- M6.ROE_01: Cột Hành động không có Sửa/Xoá ✓
- M6.ROE_03: Detail HT không có bất kỳ nút ghi nào (verified 6 cờ) ✓
- M6.ROE_07: QTHT cũng không có nút ghi trên UI FR-II-09 ✓
- M9.NFR_01: Load danh sách < 5s ✓
- M9.NFR_03: Detail + Timeline < 6s ✓
- M9.NFR_08: XSS không execute ✓
- M9.NFR_09: SQLi không leak full bảng ✓

## Commands

```bash
cd automation

# Full FR
npm run fr-ii-09

# Per-module
npm run test:fr-ii-09:m1    # Access & Phân quyền
npm run test:fr-ii-09:m2    # Bộ lọc & Tìm kiếm
npm run test:fr-ii-09:m3    # Phân trang
npm run test:fr-ii-09:m4    # Hiển thị
npm run test:fr-ii-09:m5    # Timeline
npm run test:fr-ii-09:m6    # Read-only
npm run test:fr-ii-09:m7    # Error handling
npm run test:fr-ii-09:m8    # Xuất Excel
npm run test:fr-ii-09:m9    # NFR

# Single TC
npx playwright test --project=fr-ii-09 -g "LDN_FR2_09_ACC_01"
```

## Files

```
src/features/fr-ii-09-cau-hoi-da-xu-ly/
├── pages/
│   ├── CauHoiDaXuLyPage.ts          (tab Hoàn thành + filter + table)
│   └── HoiDapReadOnlyDetailPage.ts  (SCR-II-02 detail + timeline)
├── tests/
│   ├── m1-access.spec.ts             (8 TCs — ACC)
│   ├── m2-filter.spec.ts             (10 TCs — FIL)
│   ├── m3-pagination.spec.ts         (7 TCs — LST)
│   ├── m4-display.spec.ts            (7 TCs — DSP + headers bonus)
│   ├── m5-timeline.spec.ts           (8 TCs — TML)
│   ├── m6-readonly.spec.ts           (7 TCs — ROE)
│   ├── m7-error.spec.ts              (5 TCs — ERR)
│   ├── m8-export.spec.ts             (3 TCs — EXP)
│   └── m9-nfr.spec.ts                (9 TCs — NFR)
├── _recon/recon.spec.ts              (1 recon test, giữ để debug)
├── test_report_fr-ii-09.md           (file này)
└── bug_report_fr-ii-09.md
```
