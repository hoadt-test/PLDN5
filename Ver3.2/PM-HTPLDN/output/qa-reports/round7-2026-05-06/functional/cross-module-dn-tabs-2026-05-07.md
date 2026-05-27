# R7.5.2 — Cross-module DN tabs verification

**Run:** R7.5.2
**Date:** 2026-05-07
**Tester:** Claude Code (Chrome DevTools MCP, role admin/QTHT)
**Env:** http://103.172.236.130:3000
**Spec:** todo.md `R7.5.2` — "Cross-module DN: Tab #2 HSPL + Tab #3 KPI + Tab #4 Chi trả ≥1 record/tab"
**Sample DN:** DN-AG-001 "Công ty TNHH Bình Minh AG" (UUID `e0000000-0000-4000-8000-000000000001`, quy mô SIEU_NHO, đơn vị AG)

---

## Verdict per tab

| Tab | URL | Record count | Verdict | Note |
|---|---|---|---|---|
| #1 Thông tin | `?tab=thong-tin` (default) | — | ✅ Form load OK | Section "Thông tin chung", "Liên hệ", "Lao động & tài chính", "Khác" — render đầy đủ giá trị |
| #2 Hồ sơ pháp lý | `?tab=ho-so-pl` | **2 HSPL** | ✅ **PASS ≥1** | HSPL-20260507-0001 (Giấy phép, Hiệu lực) + HSPL-20260507-0002 (Hợp đồng, Hết hạn) |
| #3 Lịch sử hỗ trợ | `?tab=lich-su-ho-tro` | **1 VV** | ✅ **PASS ≥1** | VV-BTP-TW-20260507-002 status `DA_PHAN_CONG`. KPI: 1 VV / 0 hoàn thành / 0 ₫ |
| #4 Hồ sơ chi trả | `?tab=ho-so-chi-tra` | **5 HSCT** | ✅ **PASS ≥1** | HSCT000001/021/041/011/031, KPI summary 5 HS / 1 thanh toán / 010617247₫ — đã verify trong smoke R7.7.12.1 |

**Composite:** **PASS** — cả 3 tab cross-module render đúng có data ≥1 record. Sample DN-AG-001 đủ data cho cross-module verification.

---

## Bug pattern lặp lại — i18n cross-tab gap

**OBS-FR07-CROSS-001 (cross-ref BUG-FR07-CT-002):**
- Tab #3 LSHT render trạng thái VV: `DA_PHAN_CONG` enum thô
- Trang VV chính (`/vu-viec/danh-sach`) render đúng "Đã phân công" tiếng Việt
- Tab #4 Chi trả cũng render: `CHO TIEP NHAN`, `DA THANH TOAN`, `YEU CAU BO SUNG`... (đã log trong smoke)
- **Pattern:** FE thiếu apply i18n dictionary khi reuse table component qua cross-tab DN detail.

**OBS-FR07-CROSS-002 (cross-ref BUG-FR07-CT-003):**
- Tab #3 LSHT date format: `7/5/2026` (không pad 0)
- Tab #4 Chi trả date format: `4/5/2026`, `4/4/2026` (không pad 0)
- Trang main: `07/05/2026`, `04/05/2026` (đúng DD/MM/YYYY)
- **Pattern:** FE date formatter không apply consistent qua cross-tab.

→ **Recommend:** fix 1 lần ở component table reuse → resolve 2 BUG cross-tab cùng nguồn.

---

## Side observation

### URL param sync gap (Tab #2)

Test: navigate trực tiếp `?tab=ho-so-phap-ly` → tabpanel **không render** content, default về tab #1 Thông tin.
Click tab thực tế → URL đổi về `?tab=ho-so-pl` (key chính xác là `ho-so-pl`, không phải `ho-so-phap-ly`).

**Issue:** URL param scheme inconsistent — link/bookmark/copy URL không reproduce state. Minor UX bug (Low), không trong scope R7.5.2 nhưng note để track.

---

## Output artifact

- Report: `c:/HoaAG/LuatDN5/Ver3.2/PM-HTPLDN/output/qa-reports/round7-2026-05-06/functional/cross-module-dn-tabs-2026-05-07.md` (this file)
- Cross-ref: `smoke-test-report-fr06-impact-2026-05-06.md` (đã verify Tab #4)
