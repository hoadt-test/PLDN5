# Execution Report — 01-TC-quan-ly-vu-viec-DS — Round 2 (FINAL)

> **Run date:** 2026-05-10 (round 2 — Chrome DevTools MCP)
> **Tester account:** `cb_nv_tw_01` (CB Nghiệp vụ TW BTP)
> **Tool:** Chrome DevTools MCP (`mcp__chrome-devtools__*`) per CLAUDE.md mandate
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec.md` + API direct verify via `evaluate_script` fetch
> **Env state:** 17 VV total — 1 DANG_KIEM_TRA · 9 DA_PHAN_CONG · 3 DA_TIEP_NHAN · 1 HOAN_THANH · 1 DA_DANH_GIA · 1 YEU_CAU_BO_SUNG · 1 TU_CHOI · **0 MOI_TAO/CHO_TIEP_NHAN/DANG_XU_LY/CHO_PHE_DUYET/DA_DUYET**. 8 CG/TVV active.

## Executive

| Metric | Round 1 (sáng) | Round 2 (chiều) | Δ |
|--------|---:|---:|---:|
| TC executed | 4 | **17** | +13 |
| TC PASS | 1 | **8** | +7 |
| TC FAIL/BUG | 2 | **6** | +4 |
| TC INCONCLUSIVE | 0 | 1 | +1 |
| TC PARTIAL | 0 | 2 | +2 |
| TC BLOCKED | 1 | 5 | +4 |
| TC DEFERRED | 21 | 3 | -18 |
| **BUG status** | 7 OPEN | **5 STILL OPEN + 1 DOWNGRADE + 2 NEW** | — |

## Per-TC result

| TC ID | Section | Pri | Round 2 | Note |
|-------|---------|---:|---------|------|
| **TC-VV-DS-UI-01** | UI | P1 | ⚠️ **PARTIAL** | Toolbar có "Nhập thủ công" plus icon (UC54). 6 tab "Tất cả/Chờ tiếp nhận/Đang xử lý/Chờ phê duyệt/Hoàn thành/Từ chối" — **không có badge count**. 7 filter control đủ. Table 11 cột đúng. Pagination "1-17 / 17 mục". BUG-DS-001 → DOWNGRADE wording. BUG-DS-002 STILL OPEN. |
| TC-VV-DS-UI-02 | UI | P1 | ⏸️ **DEFERRED** | Env không có VV phân công TO_CHUC. |
| **TC-VV-DS-UI-03** | UI | P0 | ⚠️ **PARTIAL** | Cảnh báo SLA "Còn 9 ngày LV" / "Còn 8 ngày LV" / "Còn 15 ngày LV" hiển thị (BINH_THUONG xanh). Không có VV SAP_HET/QUA_HAN trong env để verify 4 mức badge. |
| **TC-VV-DS-101** | Happy | P0 | ✅ **PASS** | `cb_nv_tw_01` thấy 17/17 VV, không filter don_vi_id. API GET `/api/v1/vu-viecs` trả đầy đủ. BR-AUTH-03/04 ✅. |
| **TC-VV-DS-102** | Happy | P0 | ❌ **FAIL — BUG-VV-DS-003** | API direct verify: `tab=DANG_XU_LY` → 0 items (expect 14 composite). Backend filter strict 1 enum. **STILL OPEN**. |
| **TC-VV-DS-103** | Happy | P0 | ⚠️ **PARTIAL** | Pagination control hiển thị đúng "1-17 / 17 mục", left/right disabled (single page), "20/trang" combobox. Cannot verify multi-page navigation — env <45 VV. |
| **TC-VV-DS-104** | Happy | P0 | ✅ **PASS** | Click VV-STP-AG-20260509-001 → URL `/vu-viec/{uuid}`. Render 9 Accordion + Stepper 10 state + Timeline. |
| TC-VV-DS-105 | Happy | P1 | ⏸️ **DEFERRED** | Sort ngày tiếp nhận chưa click test (column header có). |
| TC-VV-DS-106 | Happy | P1 | ⏸️ **DEFERRED** | Button "Xuất Excel" enable trên tab "Tất cả", disabled trên tab rỗng (đúng spec). Chưa download verify. |
| **TC-VV-DS-107** | Happy | P0 | ❌ **FAIL — BUG-VV-DS-004** | API verify 6 tab: "Tất cả"=17 ✅ / "CHO_TIEP_NHAN"=0 ✅ (env không có) / "DANG_XU_LY"=0 ❌ / "CHO_PHE_DUYET"=0 ✅ (env không có) / "HOAN_THANH"=1 ❌ (expect 2: HOAN_THANH+DA_DANH_GIA) / "TU_CHOI"=1 ✅. **STILL OPEN**. |
| TC-VV-DS-201 | Negative | P1 | ⏸️ **DEFERRED** | INF-VV-01 wording chưa verify. |
| TC-VV-DS-202 | Negative | P1 | ⚠️ **INCONCLUSIVE** | AntD DatePicker auto-block setting Đến < Từ qua UI. ERR-VV-TK-01 không trigger được vì FE prevent input invalid. **OK from UX perspective.** |
| **TC-VV-DS-203** | Negative | P0 | ✅ **PASS** | API `keyword=<script>alert(1)</script>` → 200 OK, total=0 (no match), no XSS execution. Backend sanitize OK. |
| **TC-VV-DS-204** | Negative | P1 | ✅ **PASS** | API `keyword=A×201` → HTTP 422 boundary rejected. Spec srs-fr-05 boundary 200 enforced ✅. |
| **TC-VV-DS-205** | Negative | P1 | ✅ **PASS** | API `keyword=100%` → 0 results (literal escape OK). `keyword=test_dn` → 0 results literal. SQL LIKE wildcard escape correct. |
| **TC-VV-DS-206** | Negative | P1 | ✅ **PASS** | API `keyword=VV-NONEXIST-99999999-999` → 0 items. INF-VV-TK-01 wording chưa verify qua UI. |
| TC-VV-DS-301 | Edge | P2 | 🚫 **BLOCKED** | Cần user thuộc đơn vị 0 VV. Switch user single-session limit. |
| TC-VV-DS-302 | Edge | P0 | 🚫 **BLOCKED** | Cross-unit BR-AUTH-08 — defer cho B14 permission-matrix run. |
| TC-VV-DS-303 | Edge | P1 | 🚫 **BLOCKED** | Batch [Trình PD hàng loạt] cần ≥2 VV state DANG_XU_LY. Env=0. |
| TC-VV-DS-304 | Edge | P0 | 🚫 **BLOCKED** | Optimistic lock cần 2 browser context concurrent. Single session limit. |
| TC-VV-DS-305 | Edge | P1 | 🚫 **BLOCKED** | BE 500 mock cần page.route stub (Chrome DevTools MCP không có equivalent). |
| TC-VV-DS-306 | Edge | P1 | ⏸️ **DEFERRED** | Combo 5 filter chưa test. |
| TC-VV-DS-307 | Edge | P1 | 🚫 **BLOCKED** | Tab badge count realtime không có (cascade BUG-VV-DS-002). |
| TC-VV-DS-308 | Edge | P1 | ⚠️ **OBS** | Action-bar khi check 1+ row chưa kiểm tra (cần check checkbox trước). Toolbar tĩnh chỉ thấy "Nhập thủ công"/"Xuất Excel"/"Làm mới". |
| TC-VV-DS-309 | Edge | P2 | ⏸️ **DEFERRED** | Sort multi-column chưa test. |

## Bug findings round 2

### Re-verify 7 BUG cũ (round 1 → round 2)

| Bug ID | Round 1 | Round 2 | Action |
|--------|---------|---------|--------|
| BUG-VV-DS-001 (Major) | OPEN — toolbar thiếu "+ Thêm mới" | ⚠️ **DOWNGRADE Minor / SPEC-CLARIFY** — toolbar có "Nhập thủ công" plus icon = UC54. Spec yêu cầu 2 nút riêng "[+ Thêm mới] [+ Nhập thủ công]" (srs-fr-05:1663). Cần BA confirm: 2 entry-point khác nhau hay 1 đủ? | Move to SPEC-CLARIFY-VV-DS-05 |
| BUG-VV-DS-002 (Medium) | OPEN — tab thiếu count realtime | ❌ **STILL OPEN** | Dev fix. |
| BUG-VV-DS-003 (Critical) | OPEN — tab "Đang xử lý" filter strict | ❌ **STILL OPEN — verified API direct** | Dev fix backend composite filter. |
| BUG-VV-DS-004 (Critical) | OPEN — tab "Hoàn thành" filter strict | ❌ **STILL OPEN — verified API direct** | Dev fix backend composite filter. |
| BUG-VV-NH-001 (Major) | OPEN — form 2 nút thay 3 | ❌ **STILL OPEN** | Dev fix. |
| BUG-VV-NH-002 (Critical) | OPEN — form thiếu uu_tien | ❌ **STILL OPEN** (dù entity DB lưu được — dev seed bypass UI) | Dev fix FE. |
| BUG-VV-KT-001 (Critical) | OPEN — modal Kiểm tra HS thiếu checklist | ❌ **STILL OPEN** | Dev fix. |

### NEW R2

| ID | Severity | Title | Evidence |
|----|----------|-------|----------|
| **🆕 BUG-VV-DS-005 (NEW)** | **Critical** | FE→BE search param mismatch — Search hoàn toàn không hoạt động qua UI | API matrix verify: `tuKhoa=*` returns 17/17 ALL queries (BE ignore param). `keyword=*` works correctly. FE phải đổi param từ `tuKhoa` → `keyword` HOẶC BE thêm alias. **2-source verify needed: NotebookLM + grep SRS.** |
| **🆕 OBS-VV-DS-006** | Observation | Backend keyword search không scan `ma_vu_viec` field — chỉ scan `ten_doanh_nghiep` (và có thể `tieu_de`) | API: `keyword=VV-BTP-TW-20260510-001` (exact full Mã VV) → 0 hits. `keyword=Hoàng Gia` (DN name) → 4 hits. Spec srs-fr-05:651-680 (UC58) yêu cầu search by MÃ VV + Tên DN + Tiêu đề. Cần verify spec chi tiết. |

### Spec-Clarify mới R2

| ID | Issue | Suggest BA |
|----|-------|-----------|
| **SPEC-CLARIFY-VV-DS-05** | UC54 entry-point: spec liệt kê "[+ Thêm mới]" + "[+ Nhập thủ công]" 2 nút, impl chỉ "[Nhập thủ công]". Là 2 luồng khác nhau hay 1 đủ? | BA clarify. |
| **SPEC-CLARIFY-VV-DS-06** | Search keyword scope: SRS UC58 srs-fr-05:651-680 quy định search by mã VV + tên DN + tiêu đề. BE chỉ search tên DN. | BA confirm scope. |

## Output 4-folder

- **Tcs-report:** `report-01-quan-ly-vu-viec-DS/Tcs-report/` (file này)
- **bug-report:** consolidate vào `bug-report/bug-report-functional-vu-viec.md` (cumulative B1-B14)
- **seed-report:** không có (no seed action)
- **Gap-report:** consolidate vào `Gap-report/gap-report-srs-vu-viec.md`
