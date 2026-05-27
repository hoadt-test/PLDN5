# FR-IV-02 — Bug Report v1.1 (sau MCP/verify)

> **Status:** 1 bug CONFIRMED (Low) · 3 bug WITHDRAWN sau verify spec.
> **Verify artifact:** `_verify/verify-bugs-fr-iv-02.spec.ts` + `_verify/evidence/*.png`.
> **Playwright project:** `fr-iv-02-verify` (`npx playwright test --project=fr-iv-02-verify`).

## Kết luận tổng quan

| Bug | Severity ban đầu | Verify kết quả | Status cuối |
|---|---|---|---|
| BUG-FR4-02-01 Keyword search không filter | High | **PASS** — FE gửi `tuKhoa=`, BE trả 0 | ~~WITHDRAWN~~ (test infra bug: `waitTableReady` return sớm — đã fix bằng `waitForResponse`) |
| BUG-FR4-02-02 Date range filter không áp dụng | Medium | **PASS** — FE gửi `tuNgay/denNgay`, BE trả 0 | ~~WITHDRAWN~~ (cùng nguyên nhân như trên) |
| BUG-FR4-02-03 Thiếu validation Từ > Đến | Low | **FAIL** — validation errors: [], toast: [] | ✅ **CONFIRMED** — app bug Low |
| BUG-FR4-02-04 Địa bàn dropdown rỗng | Low | **PASS** sau POM fix (đơn vị TW/ĐP hiển thị) | ~~WITHDRAWN~~ (POM bug: `selectByLabel` lấy nhầm `.ant-row` ≠ `.ant-form-item`) |

---

## BUG-FR4-02-03 — Thiếu validation "Từ ngày ≤ Đến ngày" (CONFIRMED — Low)

**Test FAIL evidence:** `src/features/fr-iv-02-tim-kiem-tvv/tests/m4-date-range.spec.ts::TC-032`.

**Verify evidence:** `_verify/evidence/bug03-invalid-date-range.png` + spec `BUG-FR4-02-03 — Verify thiếu validation Từ > Đến`.

**Verify log:**
```
[BUG-FR4-02-03] Validation errors: []
[BUG-FR4-02-03] Toast errors: []
📋 Validation có xuất hiện? KHÔNG (bug confirmed)
```

**Repro steps:**
1. Login `canbo_tw`, vào `/chuyen-gia-tvv/danh-sach`.
2. Ô "Ngày công nhận từ" = `31/12/2024`, "Đến ngày" = `01/01/2022` (từ > đến, vô lý).
3. Click "Tìm kiếm".
4. **Expected:** UI hiện validation "Từ ngày phải ≤ Đến ngày" hoặc toast lỗi, chặn submit.
5. **Actual:** Không có message nào; API vẫn được gọi như bình thường.

**Impact:** UX kém (người dùng không biết đã nhập sai). Không gây lộ dữ liệu hay sai kết quả lớn vì backend trả 0 kết quả đúng.

**Đề xuất fix:** FE thêm validator `tuNgay <= denNgay` cho DatePicker range. Level Low.

---

## Các bug đã WITHDRAWN (kèm bài học)

### BUG-FR4-02-01 & BUG-FR4-02-02 — Test infra bug (không phải app bug)

**Nguyên nhân gốc:** `TimKiemTvvPage.clickSearch()` ban đầu chỉ gọi `waitTableReady()` (networkidle + no-spinner + row/placeholder visible). Predicate `row > 0 || placeholder` vẫn TRUE ngay cả khi UI đang hiển thị row cũ trước khi API response mới được React apply. Assertion `isEmpty() === true` đọc state sai thời điểm → fail.

**Verify chứng minh app đúng:**
```
[BUG-FR4-02-01] Baseline: total=1, rows=1
[BUG-FR4-02-01] Sau search "ZZZZZZZ_NO_MATCH_...": total=0, rows=0
API: GET /api/v1/tu-van-viens?...&tuKhoa=ZZZZZZZ_NO_MATCH_...&trangThai=DANG_HOAT_DONG
FE có gửi keyword param? CÓ → backend trả 0 đúng spec
```

**Fix (đã áp dụng):** `clickSearch()` giờ `waitForResponse` endpoint `/api/v1/tu-van-viens` + 400ms settle cho React re-render. Sau fix: 4 TC liên quan đã PASS.

### BUG-FR4-02-04 — POM bug

**Nguyên nhân:** `selectByLabel('Địa bàn')` dùng selector `.ant-form-item, .ant-row` — `.ant-row` wrapper chứa toàn bộ filter bar, `has: label "Địa bàn"` luôn match, rồi `.locator('.ant-select').first()` lấy dropdown ĐẦU TIÊN (Lĩnh vực) thay vì Địa bàn. Screenshot `_verify/evidence/bug04-diaban-dropdown.png` cho thấy rõ: dropdown mở ra là "Lĩnh vực" với options "Dân sự, Hình sự, ..." — KHÔNG phải Địa bàn.

**Fix (đã áp dụng):** Bỏ `.ant-row`, chỉ dùng `.ant-form-item` + `label:text-is("Địa bàn")`. Sau fix: dropdown trả đúng options đơn vị (Bộ Công an, Bộ Công Thương, ...).

---

## Bài học (rules for future FRs)

1. **Rule BR cần MCP/verify-spec evidence trước khi claim bug** — bug này suýt được report sai 3/4. Verify spec pattern (`_verify/verify-bugs-*.spec.ts`) là công cụ thay thế tốt khi MCP browser không dùng được.
2. **Wait logic phải dựa vào API response thật**, không chỉ networkidle. AntD DataTable re-render sau API có thể bị miss nếu assertion chạy quá sớm.
3. **Locator `:has(label:has-text("X"))` có thể match wrapper container** nếu label nằm trong nhánh con. Luôn dùng selector cụ thể nhất (`.ant-form-item` + `label:text-is(...)`).
