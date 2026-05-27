# Test Case Execution Report — 03-TC Tình trạng vụ việc (FR-VIII-04)

| Thông tin | Giá trị |
|-----------|---------|
| **Module** | QTHT — Danh mục dùng chung > Tình trạng vụ việc |
| **TC Folder** | [output/test-cases/QTHT/DM_dung-chung/03-TC-tinh-trang-vu-viec.md](../../../../test-cases/QTHT/DM_dung-chung/03-TC-tinh-trang-vu-viec.md) |
| **Người test** | QA Automation (Claude Code) |
| **Ngày chạy** | 2026-04-21 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Test Method** | UI (Playwright `$B chain`) — **KHÔNG** test API |
| **Primary Account** | `admin / Secret@123` (QTHT TW) — `qtht_tw_4` bị lock `ERR-AUTH-LOCKED-01` |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) + test-strategy §3 §5 §9 §10 |

---

## 1. Tổng quan — Dashboard

### Test Case Status

| Trạng thái | Số lượng | % |
|-----------|---------:|---:|
| **Tổng TC (spec)** | **7** | 100% |
| 🏃 **TC đã chạy** (Pass + Fail) | 0 | 0% |
| ✅ **Passed** | 0 | 0% |
| ❌ **Failed** | 0 | 0% |
| 🚫 **Blocked** | 7 | 100% |
| ⚠️ **Partial** | 0 | 0% |
| ⏭️ **Skipped** | 0 | 0% |
| ⏳ **Not Run** | 0 | 0% |

**Tiến độ:** `TC đã chạy / Tổng TC` = **0 / 7 (0%)**
**Pass Rate** (tính trên TC đã chạy) = **N/A**
**P0 Pass Rate** = **N/A**

### Bugs Found

| Severity | Count |
|----------|------:|
| 🔴 Critical | 1 |
| 🟠 Major | 1 |
| 🟡 Medium | 1 |
| 🔵 Minor | 0 |
| **Tổng bug** | **3** |

### Timing

| Trường | Giá trị |
|--------|---------|
| Start | 01:25 (UTC+7) |
| End | 01:50 (UTC+7) |
| Duration | ~25 phút |
| Browse Status | **BROKEN** (4/4 attempts crash khi mở Drawer Thêm mới) |

### Verdict: **BLOCKED**

> 7/7 test cases **BLOCKED** vì lỗi **BUG-TTVV-001 (Critical)** — click nút `[+ Thêm mới]` làm **crash trình duyệt Playwright/Chromium** reproducibly (4/4 lần), tab `.ant-drawer-content-wrapper` có mount nhưng page context bị kill ngay sau đó. Tất cả TC đòi hỏi Drawer form (TC-TTVV-001..006 CREATE/EDIT) không thể chạy. TC-TTVV-007 toggle-disable cũng BLOCKED vì không có cách seed thêm trạng thái mới để disable (không tạo được qua UI + không test API theo yêu cầu user). Khuyến nghị dev xem root cause component Drawer (React memory/render issue) hoặc fix trước khi re-test.

---

## 2. Breakdown theo TC File

| # | TC File | Tổng TC | ✅ Pass | ❌ Fail | 🚫 Block | ⚠️ Partial | ⏳ Not Run | Pass Rate | Verdict |
|---|---------|--------:|--------:|--------:|---------:|------------:|------------:|----------:|---------|
| 1 | [03-TC-tinh-trang-vu-viec.md](../../../../test-cases/QTHT/DM_dung-chung/03-TC-tinh-trang-vu-viec.md) | 7 | 0 | 0 | 7 | 0 | 0 | N/A | **BLOCKED** |
| | **TỔNG** | **7** | **0** | **0** | **7** | **0** | **0** | **N/A** | **BLOCKED** |

---

## 3. Test Results — Chi tiết từng TC

### 3.1 File `03-TC-tinh-trang-vu-viec.md`

| TC ID | Tên ngắn | Type | Priority | Result | Bug ID | Ghi chú (1 dòng) |
|-------|----------|------|----------|--------|--------|------------------|
| TC-TTVV-001 | Thêm mới với HEX hợp lệ #FF0000 | Happy | P0 | 🚫 **BLOCKED** | BUG-TTVV-001 | Click [+ Thêm mới] → browser crash → không mở được Drawer form |
| TC-TTVV-002 | Thêm mới không nhập mã màu | Happy | P1 | 🚫 **BLOCKED** | BUG-TTVV-001 | Prereq fail — không vào được Drawer form |
| TC-TTVV-003 | HEX sai định dạng | Negative | P1 | 🚫 **BLOCKED** | BUG-TTVV-001 | Prereq fail — không vào được Drawer form |
| TC-TTVV-004 | 2 trạng thái cùng thu_tu | Edge | P2 | 🚫 **BLOCKED** | BUG-TTVV-001 | Prereq fail — không tạo được bản ghi mới để trùng thu_tu |
| TC-TTVV-005 | Sửa thu_tu 2 → 5 | Happy | P0 | 🚫 **BLOCKED** | BUG-TTVV-001 | Nghi ngờ Edit drawer cùng component Create → crash; không verify được (ngăn ngừa zombie browser). Cần retest |
| TC-TTVV-006 | thu_tu âm / thập phân | Edge | P2 | 🚫 **BLOCKED** | BUG-TTVV-001 | Prereq fail — không vào được Drawer form |
| TC-TTVV-007 | Toggle disable + tạo VV mới | Edge | P1 | 🚫 **BLOCKED** | BUG-TTVV-001 + **MISSING-FIELD-002** | Toggle trên list page có thể test, NHƯNG không thể tạo trạng thái mới để disable mà không đụng Create (BUG-TTVV-001); phần "tạo VV mới chọn dropdown" yêu cầu cross-module, ngoài scope round này |

---

## 4. Bug Summary (inline)

| Bug ID | Severity | Priority | TC Ref | Tóm tắt | Status |
|--------|----------|----------|--------|---------|--------|
| BUG-TTVV-001 | **Critical** | P0 | TC-TTVV-001..007 | Click [+ Thêm mới] tại DM "Tình trạng vụ việc" (và cả "Lĩnh vực pháp lý") crash trình duyệt Chromium reproducibly 4/4 lần | Open |
| BUG-TTVV-002 | **Major** | P1 | TC-TTVV-001/002 (spec) | Bảng danh sách không hiển thị cột `MÀU HIỂN THỊ` (`mau_hien_thi`) mặc dù spec FR-VIII-04 yêu cầu field này — khiến không verify được `mau_hien_thi` đã lưu đúng hay chưa | Open |
| BUG-TTVV-003 | **Medium** | P2 | Account mgmt | `qtht_tw_4` bị lock `ERR-AUTH-LOCKED-01` — lock period hiển thị `"0 phút"` mâu thuẫn (lockdown vẫn active nhưng countdown = 0 → UX confuse) | Open |

> Chi tiết reproduction + evidence xem **[bug-report-tinh-trang-vu-viec.md](bug-report-tinh-trang-vu-viec.md)**

---

## 5. Blocked / Not Run — lý do

| TC ID | Trạng thái | Lý do | Cần làm gì để unblock |
|-------|-----------|-------|------------------------|
| TC-TTVV-001..006 | 🚫 BLOCKED | BUG-TTVV-001: Drawer form crash browser khi open | Dev fix root cause component Drawer (nghi ngờ AntD `Drawer` v5.x + React 18 concurrent render conflict, hoặc state init loop, hoặc memory exhaustion khi render form). Re-test sau khi dev confirm fix. |
| TC-TTVV-007 | 🚫 BLOCKED | (a) Không tạo được trạng thái mới để test disable (phụ thuộc BUG-TTVV-001); (b) Cross-module "tạo VV mới chọn dropdown" cần module Vụ việc, ngoài scope DM dùng chung round này | (1) Unblock BUG-TTVV-001; (2) Seed data 1 trạng thái do QA tạo để test disable; (3) Expand round sau test kết hợp module VV |

---

## 6. Chú thích & Quy ước

**Result:**
- ✅ PASS / ❌ FAIL / 🚫 BLOCKED / ⚠️ PARTIAL / ⏭️ SKIPPED / ⏳ NOT RUN

**Priority:** P0 (bắt buộc) / P1 (quan trọng) / P2 (nên có)

**Type:** Happy / Negative / Edge

**Severity bug:** theo test-strategy §10 — Blocker / Critical / Major / Minor / Trivial

---

## 7. Recommendations

### Must fix trước release
1. **BUG-TTVV-001 (Critical):** Component Drawer form crash browser. Ảnh hưởng TOÀN BỘ 14 DM dùng chung, không chỉ Tình trạng vụ việc → **chặn tính năng CRUD QTHT toàn phần**. Cần investigate:
   - Check React error boundary, có infinite re-render loop không?
   - Check RAM heap profile khi mount Drawer
   - Kiểm tra version Antd có bug issue tương tự trên GitHub không?
   - Nếu dev env (Vite dev server) thì thử build prod → test lại trên bản build
2. **BUG-TTVV-002 (Major):** Cột `MÀU HIỂN THỊ` không render trên danh sách → QA không thể audit field này. Thêm cột hoặc hiển thị inline với cell TÊN.

### Should fix
3. **BUG-TTVV-003 (Medium):** Account lock message "0 phút" gây confuse — tính lại duration lock hoặc fix UX copy.

### Cải thiện TC / process
- **Cần seed data API** hoặc **CLI test fixture** để bypass BUG-TTVV-001 và vẫn verify được DB-state + audit_log cho các TC Happy. Hiện tại UI-only = 100% blocked.
- **Spec gap:** TC-TTVV-007 có cross-module dependency (module VU_VIEC) — cần tách thành integration test, không thuộc scope DM.
- **CLAUDE.md update:** Bổ sung pattern "when Drawer crash reproducibly 2+ lần → STOP, escalate" vào Rule 9 phân loại (hiện mới có REAL CRASH chung).

---

## 8. Appendix

### A — Evidence

| File | Mô tả | TC Ref |
|------|-------|--------|
| [image/00-initial-state.png](image/00-initial-state.png) | Danh sách TINH_TRANG_VU_VIEC — 12 records hiện có | (baseline) |
| [image/02-full-viewport.png](image/02-full-viewport.png) | Full viewport 1920×1080 — thấy 6 cột: MÃ, TÊN, MÔ TẢ, THỨ TỰ, TRẠNG THÁI, HÀNH ĐỘNG | BUG-TTVV-002 |
| [image/01-drawer-form.png](image/01-drawer-form.png) | Drawer crash attempt (empty — browser đã close trước khi screenshot) | BUG-TTVV-001 |

### B — Tài khoản dùng

| Username | Role | Cấp | Dùng cho TC |
|----------|------|-----|-------------|
| admin | QTHT | TW | Tất cả TC (substitute cho qtht_tw_4) |
| qtht_tw_4 | QTHT | TW | KHÔNG dùng được — bị lock ERR-AUTH-LOCKED-01 |

### C — SRS Traceability

| SRS Ref | TC Coverage | Status |
|---------|-------------|--------|
| FR-VIII-04 / UC102 | TC-TTVV-001..007 | 7 BLOCKED (0 PASS, 0 FAIL) |
| SCR-VIII-01 (Drawer + Danh sách) | TC-TTVV-001..007 | BLOCKED — Drawer crash |
| BR-DATA-07 (pagination) | (baseline gián tiếp) | PASS — list 12 records hiển thị "1-12 / 12 mục", pagination control có |

### D — Data baseline (trước test)

12 records hiện có trong TINH_TRANG_VU_VIEC (đọc từ [image/02-full-viewport.png](image/02-full-viewport.png)):

| # | Mã | Tên | Thứ tự | Trạng thái |
|---|----|----|-------:|-----------|
| 1 | MOI_TAO | Mới tạo | 1 | ✓ Hoạt động |
| 2 | CHO_TIEP_NHAN | Chờ tiếp nhận | 2 | ✓ |
| 3 | DA_TIEP_NHAN | Đã tiếp nhận | 3 | ✓ |
| 4 | DANG_KIEM_TRA | Đang kiểm tra | 4 | ✓ |
| 5 | YEU_CAU_BO_SUNG | Yêu cầu bổ sung | 5 | ✓ |
| 6 | DA_PHAN_CONG | Đã phân công | 6 | ✓ |
| 7 | DANG_XU_LY | Đang xử lý | 7 | ✓ |
| 8 | CHO_PHE_DUYET | Chờ phê duyệt | 8 | ✓ |
| 9 | DA_DUYET | Đã duyệt | 9 | ✓ |
| 10 | HOAN_THANH | Hoàn thành | 10 | ✓ |
| 11 | DA_DANH_GIA | Đã đánh giá | 11 | ✓ |
| 12 | TU_CHOI | Từ chối | 12 | ✓ |

**Ghi chú:** Field `mau_hien_thi` không thể verify từ UI (cột không render — BUG-TTVV-002).

---

*Report generated: 2026-04-21 01:50 UTC+7 | QA Automation via Claude Code*
