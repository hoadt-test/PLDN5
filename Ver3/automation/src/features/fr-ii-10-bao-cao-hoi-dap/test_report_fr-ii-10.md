# Test Report — FR-II-10 (Báo cáo thống kê hỏi đáp pháp lý / UC120 / FR-IX-01)

**Baseline:** v1.0 (2026-04-19) · Playwright TS · Chromium 1920×1080 · canbo_tw + canbo_tinh + qtht_tw + dn_user

> **Spec mismatch lưu ý:** SRS đặt FR-II-10 = "Tìm kiếm câu hỏi đã xử lý" (UC19). Prototype `bao-cao/hoi-dap.html` user cung cấp + chức năng app thực tế (`/bao-cao`) khớp với **FR-IX-01 (UC120)** — Báo cáo Số lượng hỏi đáp/vướng mắc. File này giữ mã `fr-ii-10` theo yêu cầu user; nội dung map sang FR-IX-01.

## Summary

| Metric | Value |
|---|---:|
| Total TC chạy | 14 (manual TC = 48; automation cover subset có thể test UI) |
| ✅ PASS | 8 |
| ❌ FAIL | 2 |
| ⏸ SKIP / fixme | 10 |
| Pass rate (effective trên TC chạy được) | 8/10 = **80%** |
| Stability | 2/2 runs giống nhau, FAIL nhất quán |

## TC Breakdown

| TC ID | Module | Title | Status | Notes |
|---|---|---|---|---|
| TC-040 | M1 Authz | Chưa đăng nhập → /login | ✅ PASS | Confirm BR-AUTH-01 |
| TC-034 | M1 Authz | CB TW truy cập trang BC | ✅ PASS | Sidebar + heading + filter render |
| TC-036 | M1 Authz | CB Tỉnh — Đơn vị lock | ✅ PASS | Đơn vị disabled = "Sở Tư pháp Hà Nội" — đúng phân quyền BR-AUTH-08 |
| TC-038 | M1 Authz | QTHT truy cập | ✅ PASS | Page render OK |
| TC-039 | M1 Authz | DN không có quyền | ✅ PASS | URL redirect khỏi `/bao-cao` (`/403`/`/login`/`/portal`) |
| TC-001 | M2 Filter | Render đầy đủ control filter | ✅ PASS | Loại BC, Kỳ BC, Thời gian, Đơn vị, Xem báo cáo đều visible |
| TC-006 | M2 Filter | Kỳ BC mặc định = "Tháng" | ✅ PASS | |
| TC-033 | M2 Filter | Xuất Excel/Word disabled trước Xem BC | ✅ PASS | Đúng spec FR-IX-01 |
| **TC-LBC-01** | M2 Filter | **Dropdown "Loại BC" có options khi BE trả data** | ❌ **FAIL** | **App bug — xem BUG-FR2-10-01** |
| **TC-LBC-02** | M2 Filter | Option chứa "hỏi đáp"/"vướng mắc" | ❌ **FAIL** | Dup BUG-FR2-10-01 |
| TC-014 | M3 KPI | KPI cards sau Xem BC | ⏸ SKIP | Blocked bởi BUG-FR2-10-01 (dropdown empty) |
| TC-020 | M3 Table | Data table render | ⏸ SKIP | Blocked bởi BUG-FR2-10-01 |
| TC-027 | M6 Export | Xuất Excel Happy Path | ⏸ fixme | Cần data sau Xem BC |
| TC-015 | M2 KPI | Công thức ty_le_tra_loi | ⏸ fixme | Cần DB seed |
| TC-021 | M4 Table | Row Tổng cộng SUM | ⏸ fixme | Cần DB seed |
| TC-041 | M8 Error | Timeout > 30s ERR-RPT-03 | ⏸ fixme | Cần mock latency BE |
| TC-044 | M9 Audit | Audit log VIEW_REPORT | ⏸ fixme | Cần admin DB |
| TC-045 | M9 Audit | Audit log EXPORT_REPORT | ⏸ fixme | Cần admin DB |
| TC-029 | M6 Export | > 50K rows WRN-RPT-01 | ⏸ fixme | Cần seed > 50K |
| TC-037 | M7 Authz | Cross-unit leak regression | ⏸ fixme | Cần multi-unit seed + tampering |

## Test files

| File | TCs | Description |
|---|---|---|
| `tests/m1-access-permission.spec.ts` | 5 | Authorization & permission (TC-034/036/038/039/040) |
| `tests/m2-filter-bar.spec.ts` | 5 | Filter UI render + dropdown loại BC bug verify (TC-001/006/033/LBC-01/LBC-02) |
| `tests/m3-view-report-kpi-table.spec.ts` | 10 | View report + KPI/Table (2 active + 8 fixme) |

## Page Object

`pages/BaoCaoStatisticsPage.ts` — 1 POM cho `SCR-IX-01`. Selectors verified qua MCP DOM recon (xem `recon-bao-cao-empty-dropdown.png`).

## Điều kiện unblock

| TC bị block | Cần gì để unblock |
|---|---|
| TC-014, TC-020, TC-015, TC-021 | Fix BUG-FR2-10-01 (UI parse data dropdown) — sau đó có thể chọn loại BC + Xem BC |
| TC-027, TC-029 | Fix BUG-FR2-10-01 + DB seed có ≥ 50K records cho test export limit |
| TC-041 | Mock BE latency hoặc dùng `page.route()` simulate slow response |
| TC-044, TC-045 | Cần admin endpoint query `AUDIT_LOG` table |
| TC-037 | DB seed có hỏi đáp ở 2 ĐP khác nhau + capability tampering API |

## Run commands

```bash
npm run fr-ii-10                  # full project
npm run test:fr-ii-10:m1          # M1 — Access permission
npm run test:fr-ii-10:m2          # M2 — Filter bar
npm run test:fr-ii-10:m3          # M3 — View report / KPI / Table
npx playwright test --project=fr-ii-10 -g "TC-LBC-01"
```
