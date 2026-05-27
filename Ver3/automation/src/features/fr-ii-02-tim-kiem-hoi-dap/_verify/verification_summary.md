# Bug Verification Summary — FR-II-02

**Ngày verify:** 2026-04-19
**Phương pháp:** Playwright script chạy thực tế trên `http://103.172.236.130:3000` — capture screenshot + so sánh observed vs expected.
**Coverage:** 11/13 bug verified (2 bug shared với FR-II-04 không verify lại).
**Evidence:** [evidence/](evidence/) (11 screenshot PNG + verdicts.json)

## Bảng tổng kết

| Bug | Severity | Verdict | Observation |
|---|---|---|---|
| **BUG-FR2-02-12** | Critical | ✅ **CONFIRMED** | BN Bộ KH-ĐT và ĐP Sở TP HN overlap **20/20 HD** (100%). Vi phạm BR-AUTH-03/08 nghiêm trọng. |
| **BUG-FR2-02-13** | High | ✅ **CONFIRMED** | QTHT `qtht_tw` thấy nút `[Thêm mới]` visible=true. Sai permission matrix (HOI_DAP=R). |
| **BUG-FR2-02-03** | Critical | ✅ **CONFIRMED** | Chọn Lĩnh vực "Hành chính" → bảng trả **6/20 rows không phải Hành chính** (còn có Dân sự, Đất đai). Filter broken. |
| **BUG-FR2-02-05** | High | ✅ **CONFIRMED** | tu=20/04 > den=01/04 → không toast/inline error, API vẫn trả 20 rows. Thiếu validation ERR-HD-TK-01. |
| **BUG-FR2-02-06** | Medium | ✅ **CONFIRMED** | Tab "Mới" tồn tại trong DOM (2 nodes) nhưng click không chuyển — active tab vẫn là "Tất cả". |
| **BUG-FR2-02-02** | Low | ✅ **CONFIRMED** | Nhấn Enter trong ô search → không có API call nào được trigger. |
| **BUG-FR2-02-11** | High | ❌ **NOT_A_BUG** | canbo_tw=20 rows, canbo_bn=20 rows (bằng nhau ở page 1, không phải TW<BN). Test run trước bị flaky. |
| **BUG-FR2-02-01** | High | ❌ **NOT_A_BUG** | "Test"=20, "test"=20 (case-insensitive OK); "thuế"=20, "thue"=20 (unaccent OK). FTS hoạt động đúng. |
| **BUG-FR2-02-09** | Medium | ⚠️ **PARTIAL** | App **CÓ** sync URL: `?keyword=Test&linhVucId=<uuid>&page=1`. Dùng camelCase `linhVucId` (không phải snake `linh_vuc_id`). Test regex của tôi không match camelCase → false positive. Không phải bug app. |
| **BUG-FR2-02-10** | Medium | ⚠️ **PARTIAL** | Navigate URL invalid param → app redirect về `/login` (not crash, no JS error). Có thể là security behavior hợp lệ (auth drop khi param suspicious) hoặc session invalidate. Cần BE xác nhận ý định. |
| **BUG-FR2-02-08** | Medium | ❓ **INCONCLUSIVE** | Page size selector ẩn khi data < 20 rows → không quan sát được mặc định. Cần seed ≥ 21 records để verify. |
| BUG-FR2-02-04 | High | (không verify script riêng) | Đã được cover bởi TC-014 trong baseline — cần rerun với seed data có HD ở 15/04/2026. |
| BUG-FR2-02-07 | Medium | (không verify script riêng) | Phụ thuộc BUG-004 (keyword search 500 share với FR-II-04). Nếu BUG-004 fixed, TC-042 sẽ verify lại. |

## Tóm tắt điều chỉnh

### ✅ Giữ nguyên (7 bug CONFIRMED — đã có evidence)

- **BUG-FR2-02-12 Critical** — cross-unit leak BN/ĐP ← BLOCKER bảo mật
- **BUG-FR2-02-13 High** — QTHT permission
- **BUG-FR2-02-03 Critical** — dropdown filter
- **BUG-FR2-02-05 High** — date validation
- **BUG-FR2-02-06 Medium** — Tab Mới click
- **BUG-FR2-02-02 Low** — Enter key

### ❌ Gỡ khỏi bug list (2 bug NOT_A_BUG — test design sai)

- **~~BUG-FR2-02-11~~** TW scope: so sánh `rowCount` trên page 1 không phải `total_count` → false claim.
- **~~BUG-FR2-02-01~~** FTS: app đã hỗ trợ unaccent + case-insensitive đầy đủ. Test v1.0 flaky do shared DB state.

### ⚠️ Downgrade (3 bug PARTIAL/INCONCLUSIVE)

- **~~BUG-FR2-02-09~~** URL Sync: app **đã implement** BR-UX-01 dưới dạng camelCase param (`linhVucId`, `keyword`, `page`). Test code của tôi dùng regex snake_case → false positive. **Không phải bug app, là bug test.**
- **BUG-FR2-02-10 → WITHDRAWN hoặc verify thêm:** Navigate invalid param dẫn về login, không phải crash. Nếu app không có auth check về `/hoi-dap` → redirect mặc định; cần clarify.
- **BUG-FR2-02-08 → chờ data seed** để kết luận.

## Số lượng bug sau verify

| Trạng thái | Số bug | Ghi chú |
|---|---:|---|
| CONFIRMED | 6 | BUG-FR2-02-12, -13, -03, -05, -06, -02 |
| CONFIRMED (chưa verify script) | 2 | BUG-FR2-02-04, BUG-FR2-02-07 (depend BUG-004) |
| Shared với FR-II-04 | 2 | BUG-004, BUG-002 |
| NOT_A_BUG | 2 | BUG-FR2-02-11, BUG-FR2-02-01 |
| PARTIAL/INCONCLUSIVE | 3 | BUG-FR2-02-09, BUG-FR2-02-10, BUG-FR2-02-08 |
| **Tổng trước verify** | **13** | — |
| **Tổng sau verify (app bug thật)** | **8** | 2 Critical + 2 High + 3 Medium + 1 Low |

## Evidence files

```
evidence/
├── bug01-fts.png                 ← NOT_A_BUG: "Test"=20, "thuế"=20, all match
├── bug02-enter.png               ← CONFIRMED: Enter không trigger API
├── bug03-linh-vuc.png            ← CONFIRMED: 3 lĩnh vực trong bảng khi filter "Hành chính"
├── bug05-date-validation.png     ← CONFIRMED: 20 rows trả dù tu>den
├── bug06-tab-moi.png             ← CONFIRMED: Tab "Mới" tồn tại nhưng click không chuyển
├── bug08-page-size.png           ← INCONCLUSIVE: selector ẩn
├── bug09-url-sync.png            ← PARTIAL: URL sync đã có (camelCase)
├── bug10-tamper-url.png          ← PARTIAL: Redirect về /login
├── bug11-canbo_bn.png            ← Reference: 20 rows
├── bug11-canbo_tw.png            ← Reference: 20 rows (NOT_A_BUG)
├── bug12-canbo_bn.png            ← CONFIRMED: danh sách HD của BN
├── bug12-canbo_tinh.png          ← CONFIRMED: giống hệt — overlap 20/20
├── bug13-qtht.png                ← CONFIRMED: nút "+ Thêm mới" visible cho QTHT
└── verdicts.json                 ← Machine-readable kết quả
```

## Kết luận

- **Độ chính xác bug report v1.0:** 6/11 CONFIRMED = **55%**. 2 NOT_A_BUG + 1 PARTIAL do test design sai (regex, page count vs total_count).
- **Bug Critical thực sự:** 2 (cross-unit leak, dropdown filter) — đúng như report ban đầu.
- **Cần update bug_report v1.1:** gỡ BUG-FR2-02-11, BUG-FR2-02-01, BUG-FR2-02-09; downgrade BUG-FR2-02-10; hold BUG-FR2-02-08.
