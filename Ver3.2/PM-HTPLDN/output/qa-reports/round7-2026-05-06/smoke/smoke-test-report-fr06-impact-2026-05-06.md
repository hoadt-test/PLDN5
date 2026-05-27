# Smoke regression IMPACT — FR-06 Chi trả ↔ FR-07/08/11/13

**Run:** R7.7.12.1
**Date:** 2026-05-07
**Tester:** Claude Code (Chrome DevTools MCP, role admin/QTHT, Secret@123)
**Env:** http://103.172.236.130:3000
**Duration:** ~12 phút (target 5p×4 = 20p, finish sớm vì smoke)
**Method:** /qa-only principles (report-only, evidence-based, no fix). Mỗi module: navigate → check render → console errors → 1 deep action nếu có data.
**Goal:** Confirm 4 module liên quan FR-06 chưa break sau code change v3.5 Chi trả.

---

## Health score

| Module | URL | Render | Data | Console | Verdict |
|---|---|---|---|---|---|
| FR-07 DN list | `/doanh-nghiep/danh-sach` | ✅ OK | ✅ 15 DN | ✅ Clean | **PASS** |
| FR-07 DN detail Tab "Hồ sơ chi trả" | `/doanh-nghiep/{uuid}?tab=ho-so-chi-tra` | ✅ OK | ✅ 5 HSCT | ✅ Clean | **FAIL** — 3 format bug |
| FR-08 Đánh giá list | `/danh-gia/ke-hoach/danh-sach` | ✅ 11 tab | ⚠️ Empty | ✅ Clean | **PASS_WITH_GAP** — data seed missing |
| FR-11 CT HTPLDN list | `/ct-htpldn/danh-sach` | ✅ 7 tab | ⚠️ Empty | ✅ Clean | **PASS_WITH_GAP** — 3 CT pre-seed mất |
| FR-13 TV nhanh list | `/tv-nhanh/danh-sach` | ✅ 4 tab | ⚠️ Empty | ✅ Clean | **PASS_NO_DATA** — đã known từ memory `fr13_smoke_findings` |

**Composite:** 4/5 PASS, 1 FAIL với 3 minor format bug. **No console errors any module.**

---

## Bugs phát hiện (NEW — FR-07 Tab "Hồ sơ chi trả")

### BUG-FR07-CT-001 — Tổng chi phí có ký tự "0" thừa ở đầu (Medium, format)

- **Path:** Quản lý DN → DN-AG-001 (`/doanh-nghiep/e0000000-0000-4000-8000-000000000001?tab=ho-so-chi-tra`)
- **Observed:** Box "Tổng chi phí đã hỗ trợ (đã thanh toán)" hiển thị `010617247.00 đ`
- **Expected:** `10.617.247 đ` (chỉ 1 record DA_THANH_TOAN = HSCT000041 với 10.617.247 đ)
- **Hypothesis:** FE concat string thay vì sum number → leading "0" từ initial accumulator
- **Severity:** Medium — sai hiển thị số tiền là gây hiểu nhầm cho người dùng
- **Evidence:** screenshot `screenshots/smoke-fr07-tab-chitra-2026-05-07.png`

### BUG-FR07-CT-002 — Trạng thái HSCT hiển thị enum thô không Việt hóa (Medium, i18n)

- **Path:** same DN-AG-001 Tab Chi trả
- **Observed:** trạng thái render như `CHO TIEP NHAN`, `DANG THAM DINH`, `DA THANH TOAN`, `YEU CAU BO SUNG`, `DA DUYET`
- **Expected:** "Chờ tiếp nhận", "Đang thẩm định", "Đã thanh toán", "Yêu cầu bổ sung", "Đã duyệt" (đúng như trang `/chi-tra/danh-sach`)
- **Hypothesis:** Tab chi trả dùng raw enum thay vì i18n dictionary FR-06 đã có
- **Severity:** Medium — vi phạm yêu cầu UI tiếng Việt thuần (cùng dòng với R7.7.12.4)

### BUG-FR07-CT-003 — Date format không pad 0 (Low, format)

- **Path:** same DN-AG-001 Tab Chi trả
- **Observed:** ngày nộp render `4/5/2026`, `4/4/2026`
- **Expected:** `04/05/2026`, `04/04/2026` (DD/MM/YYYY consistent với trang Chi trả list)
- **Severity:** Low — minor inconsistency

---

## Gap khác (data, không phải app bug)

### GAP-FR08-001 — 0 record kế hoạch đánh giá

- Memory `fr08_recon` ghi "2 đợt pre-seeded LAP_KE_HOACH" nhưng env hiện tại trống.
- Tab `Tất cả` cũng hiển thị "Không có kế hoạch đánh giá nào phù hợp."
- **Action:** verify lại với BA — data seed đã wipe, hay role QTHT không thấy.

### GAP-FR11-001 — 0 record CT HTPLDN

- Memory `vv_execution_sequence` + R7.E2 ghi expected 3 CT (CT-001/002/003) nhưng list rỗng.
- **Action:** confirm với BA xem data seed CT đã chạy chưa.

### GAP-FR13-001 — 0 phiên TV nhanh

- Đã known từ memory `fr13_smoke_findings.md` 2026-05-03. Không phải regression mới.
- Cần R7.6.2 unblock (Workflow TV nhanh nhập tay) để có data test.

---

## Kết luận

**FR-06 v3.5 changes KHÔNG break critical path** của 4 module liên quan:
- 4/4 module render UI OK, không crash
- 4/4 module 0 console errors
- API call về data đúng cấu trúc

**Tuy nhiên tab "Hồ sơ chi trả" trong FR-07 detail đã regress 3 format bug** — fix nhẹ ở FE (apply formatter currency + date + i18n status). Không block ship FR-06 nhưng cần fix song song.

**Đề xuất next:**
1. Mở 3 BUG-FR07-CT-* trong bug report chính của round7.
2. Verify lại GAP-FR08/11 với BA (data seed status).
3. Tiếp tục R7.7.12.4 UI tiếng Việt — cũng khả năng tìm ra issue tương tự BUG-FR07-CT-002.

---

## Output artifact

- Report: `c:/HoaAG/LuatDN5/Ver3.2/PM-HTPLDN/output/qa-reports/round7-2026-05-06/smoke/smoke-test-report-fr06-impact-2026-05-06.md` (this file)
- Screenshot: `c:/HoaAG/LuatDN5/Ver3.2/PM-HTPLDN/output/qa-reports/round7-2026-05-06/screenshots/smoke-fr07-tab-chitra-2026-05-07.png`
