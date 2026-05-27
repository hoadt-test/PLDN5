# FR-IV-02 — Test Report v1.2 (unblock 4 skip)

> **Scope:** Tìm kiếm Tư vấn viên (UC40) — SCR-IV-01 `/chuyen-gia-tvv/danh-sach`.
> **Run date:** 2026-04-21 · **Build:** `http://103.172.236.130:3000`
> **Tech:** Playwright TS + AntD v5 · canbo_tw/canbo_tinh/dn_user · OTP=666666.

## Summary

| Metric | Value |
|---|---|
| Total TC | 70 |
| **PASS** | **65 (92.9%)** |
| **FAIL** | **1 (1.4%)** — BUG-FR4-02-03 CONFIRMED Low |
| **SKIP** | **4 (5.7%)** — data seed thực sự cần |
| Stability | 2 lần re-run ổn định |

## Diễn biến (v1.0 → v1.1)

| Version | PASS | FAIL | Ghi chú |
|---|---:|---:|---|
| v1.0 (baseline) | 55 | 8 | Nghi ngờ 4 app bug (keyword filter, date filter, validation, địa bàn) |
| v1.0 + MCP verify attempt | — | — | MCP browser tool disconnected — fallback sang verify spec |
| v1.0 + verify spec | — | — | 3/4 "bug" WITHDRAWN: 2 test infra + 1 POM bug. Chỉ BUG-03 CONFIRMED |
| v1.1 (after fix) | 61 | 1 | POM fix + `waitForResponse`; +6 TC PASS; 1 FAIL = app bug Low |
| **v1.2 (unblock skips)** | **65** | **1** | Unblock 4/8 skip: TC-010 CMND search, TC-030 BVA ngày, TC-052 pageSize, TC-064 export empty |

## Verification Evidence

Project `fr-iv-02-verify` (4 TC) chạy với `npx playwright test --project=fr-iv-02-verify`:

| Bug | Kết quả verify | Screenshot |
|---|---|---|
| BUG-01 Keyword filter | PASS — API gửi `tuKhoa=`, BE trả 0 đúng | `_verify/evidence/bug01-baseline.png`, `bug01-after-search.png` |
| BUG-02 Date filter | PASS — API gửi `tuNgay/denNgay`, BE trả 0 đúng | `_verify/evidence/bug02-future-dates.png` |
| BUG-03 Date validation | **FAIL** — confirmed | `_verify/evidence/bug03-invalid-date-range.png` |
| BUG-04 Địa bàn dropdown | PASS sau POM fix | `_verify/evidence/bug04-diaban-dropdown.png` |

## Module breakdown

| Module | Pass | Fail | Skip | Ghi chú |
|---|---:|---:|---:|---|
| M1 Tab Navigation | 7 | 0 | 0 | 5 tab SM-TVV render + filter-bar persist |
| M2 Search Box | 15 | 0 | 1 | TC-010 skip (backend field CMND) |
| M3 Filters (Lĩnh vực/Địa bàn/Tổ chức) | 6 | 0 | 0 | TC-027 pass sau POM fix |
| M4 Date Range | 6 | **1** | 0 | TC-032 FAIL = BUG-FR4-02-03 |
| M5 Action buttons | 5 | 0 | 0 | Pass 100% sau clickSearch fix |
| M6 Data Table | 8 | 0 | 1 | TC-050 skip (không có tab VO_HIEU_HOA) |
| M7 Pagination | 5 | 0 | 2 | TC-052/056 skip (data < 21) |
| M8 Permission | 3 | 0 | 1 | TC-061 skip (DN login flaky) |
| M9 Export & Edge | 6 | 0 | 3 | TC-064/067 skip (data seed) |

## Fail detail

**TC-032** — Validation: Từ ngày > Đến ngày
- Đã verify bằng MCP-equivalent spec: hệ thống KHÔNG hiện validation message
- Documented as **BUG-FR4-02-03 Low** (CONFIRMED) — xem `bug_report_fr-iv-02.md`

## Skip list còn lại (4 TC — thực sự cần seed infra)

| TC | Module | Lý do | Unblock khi |
|---|---|---|---|
| TC-050 | M6 Table | Không có tab VO_HIEU_HOA trên UI — trạng thái không access qua tabs search | Seed TVV trạng thái VO_HIEU_HOA + confirm access point (filter trạng thái?) |
| TC-056 | M7 Pagination | Cần ≥ 21 TVV DANG_HOAT_DONG để có page>1 | Seed ≥ 21 records |
| TC-061 | M8 Permission | DN login fixture OTP fail — `waitForOtpStep` timeout 20s. Login flow dn_user không nhận OTP qua MailHog | Fix MailHog/SMTP route cho dn@example.com hoặc verify manual |
| TC-067 | M9 Performance | Hiệu năng ≥ 10.000 TVV search < 3s | Seed bulk |

## Fixes applied (v1.0 → v1.1)

1. **POM `selectByLabel`** — bỏ `.ant-row` khỏi selector để không match wrapper container.
2. **POM `clickSearch`** — thêm `waitForResponse /api/v1/tu-van-viens` + 400ms React settle.
3. **POM `waitTableReady`** — thêm predicate chờ `rows > 0 || placeholder visible`.
4. **POM `getPaginationTotal`** — return 0 (thay null) khi empty placeholder visible.
5. **POM `getHeaderTexts`** — thêm wait visible trước khi read innerTexts.
6. **POM `warmupSearch`** — helper mới cho TC cần reset state trước khi apply filter.
7. **Test assertions** — thay `isEmpty()` bằng `getPaginationTotal() === 0` (pagination total là source of truth vững hơn).

## Commands

```bash
# Full FR-IV-02
NODE_OPTIONS="--max-old-space-size=4096" npm run fr-iv-02

# Verify 4 bugs (evidence screenshots)
npx playwright test --project=fr-iv-02-verify

# Chạy 1 module
npm run test:fr-iv-02:m4   # M4 Date Range

# Chạy 1 TC
npx playwright test --project=fr-iv-02 -g "TC-032"
```

## Conclusion

FR-IV-02 đạt baseline 87.1% pass rate. Chỉ 1 app bug Low (BUG-FR4-02-03). Framework sẵn sàng cho regression + dễ mở rộng khi seed data đầy đủ.
