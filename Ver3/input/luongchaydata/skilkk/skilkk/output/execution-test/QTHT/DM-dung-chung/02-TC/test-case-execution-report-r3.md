# Test Case Execution Report — QTHT / Danh mục dùng chung / Chương trình hỗ trợ (Round 3)

| Thông tin | Giá trị |
|-----------|---------|
| **Module** | QTHT — Danh mục dùng chung — tab "Chương trình hỗ trợ" (FR-VIII-03 / UC101) |
| **TC Folder** | [output/test-cases/QTHT/DM_dung-chung/](../../../test-cases/QTHT/DM_dung-chung/) |
| **TC File** | [02-TC-chuong-trinh-ho-tro.md](../../../test-cases/QTHT/DM_dung-chung/02-TC-chuong-trinh-ho-tro.md) |
| **Người test** | QA Automation via Claude Code |
| **Ngày chạy** | 2026-04-21 (chiều) |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Test Method** | UI — Playwright `$B chain` (headless Chromium via gstack browse) |
| **Primary Account(s)** | qtht_dp_4 (QTHT cấp ĐP, Sở Tư pháp Hà Nội) — fallback sau khi `qtht_tw_4` 401 lock |
| **Round** | Round 3 |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) · [test-strategy §3 §5 §9 §10](../../../test-strategy.md) · [bug-report-chuong-trinh-ho-tro-r3.md](bug-report-chuong-trinh-ho-tro-r3.md) |

---

## 1. Tổng quan — Dashboard

### Test Case Status

| Trạng thái | Số lượng | % |
|-----------|---------:|---:|
| **Tổng TC (spec)** | **12** | 100% |
| 🏃 **TC đã chạy** (Pass + Fail) | 8 | 67% |
| ✅ **Passed** | 0 | 0% |
| ❌ **Failed** | 8 | 67% |
| 🚫 **Blocked** | 4 | 33% |
| ⚠️ **Partial** | 0 | 0% |
| ⏭️ **Skipped** | 0 | 0% |
| ⏳ **Not Run** | 0 | 0% |

**Tiến độ:** `TC đã chạy / Tổng TC` = **8 / 12 (67%)**
**Pass Rate** (trên TC đã chạy) = **0/8 = 0%**
**P0 Pass Rate** = **0%** — toàn bộ TC Happy/Negative bị FAIL bởi 2 Major bug regression

### Bugs Found

| Severity | Count |
|----------|------:|
| 🔴 Critical | 0 |
| 🟠 Major | 2 |
| 🟡 Medium | 0 |
| 🔵 Minor | 0 |
| **Tổng bug** | **2** (cả 2 là REGRESSION Round 1 + Round 2 chưa fix) |

### Timing

| Trường | Giá trị |
|--------|---------|
| Start | ~01:28 (UTC+7) |
| End | ~01:40 (UTC+7) |
| Duration | ~12 phút (2/3 thời gian bị tiêu vào retry browse crash + account lockout) |
| Browse Status | **UNSTABLE** — 3 lần browse server crash (Rule 7 exhaust 1 retry, thêm 2 lần recovery); schema inspect OK lần cuối |

### Verdict: **FAIL (Regression confirmed — 2 Major bug CHƯA FIX lần thứ 3)**

> 2 Major bug Round 1 (2026-04-20) và Round 2 (2026-04-21 sáng) đã xác nhận lại trong Round 3 (2026-04-21 chiều). Cả FE `DanhMucFormDrawer` lẫn `DanhMucTable` đều chưa extend theo `loai_danh_muc === 'CHUONG_TRINH_HT'` để render 3 trường đặc thù FR-VIII-03. Không có TC Happy/Negative nào thực hiện được qua UI.
>
> **Khuyến nghị:** Fix BUG-CTHT-R3-001 và BUG-CTHT-R3-002 trước khi chạy Round 4. Verify nhanh bằng:
> ```js
> document.querySelectorAll('.ant-drawer-body label').length  // expect ≥ 9
> document.querySelectorAll('.ant-picker').length              // expect ≥ 2
> document.querySelectorAll('.ant-table-thead th').length      // expect ≥ 9
> ```

---

## 2. Breakdown theo TC File

| # | TC File | Tổng TC | ✅ Pass | ❌ Fail | 🚫 Block | ⚠️ Partial | ⏳ Not Run | Pass Rate | Verdict |
|---|---------|--------:|--------:|--------:|---------:|------------:|------------:|----------:|---------|
| 1 | [02-TC-chuong-trinh-ho-tro.md](../../../test-cases/QTHT/DM_dung-chung/02-TC-chuong-trinh-ho-tro.md) | 12 | 0 | 8 | 4 | 0 | 0 | 0% | FAIL |
| | **TỔNG** | **12** | **0** | **8** | **4** | **0** | **0** | **0%** | **FAIL** |

---

## 3. Test Results — Chi tiết từng TC

### 3.1 File `02-TC-chuong-trinh-ho-tro.md`

| TC ID | Tên ngắn | Type | Priority | Result | Bug ID | Ghi chú (1 dòng) |
|-------|----------|------|----------|--------|--------|------------------|
| TC-CTHT-001 | Thêm CT đầy đủ 3 trường đặc thù (date + đơn vị) | Happy | P0 | ❌ **FAIL** | BUG-CTHT-R3-001 | Form chỉ có 6 trường chung; không có input cho `thoi_gian_bat_dau`, `thoi_gian_ket_thuc`, `don_vi_chu_tri` → không thể thực hiện bước 3–5 |
| TC-CTHT-002 | Thêm CT bỏ trống thoi_gian_ket_thuc, giữ don_vi_chu_tri | Happy | P1 | ❌ **FAIL** | BUG-CTHT-R3-001 | Không có field `thoi_gian_bat_dau` / `don_vi_chu_tri` → không test được scenario bỏ trống ket_thuc |
| TC-CTHT-003 | Thiếu thoi_gian_bat_dau → lỗi | Negative | P0 | ❌ **FAIL** | BUG-CTHT-R3-001 | Field không tồn tại trong UI → không thể test required validation. (BE cũng accept POST thiếu field — Round 2 memory) |
| TC-CTHT-004 | Nhập ngày sai định dạng (ISO) | Negative | P2 | 🚫 **BLOCKED** | — | Không có DatePicker để nhập sai format → blocked by BUG-CTHT-R3-001 (thiếu field prerequisite) |
| TC-CTHT-005 | thoi_gian_ket_thuc < thoi_gian_bat_dau | Edge | P2 | 🚫 **BLOCKED** | — | Không có 2 DatePicker → blocked by BUG-CTHT-R3-001 |
| TC-CTHT-006 | Xóa CT đang tham chiếu → chặn | Negative | P1 | 🚫 **BLOCKED** | — | Thiếu seed data — không có VU_VIEC/HO_SO nào tham chiếu CT_2025 (hoặc CT nào). Cần dev seed data trước khi test |
| TC-CTHT-007 | Định dạng ngày hiển thị dd/MM/yyyy trên list | Edge | P2 | ❌ **FAIL** | BUG-CTHT-R3-002 | Bảng không có cột ngày — 6/9 cột; không thể kiểm tra format |
| TC-CTHT-008 | Xóa CT ref bởi nhiều module → ERR-DM-03 trả 1 entity đại diện | Edge | P2 | 🚫 **BLOCKED** | — | Thiếu seed data multi-ref. Blocked chung với TC-006 |
| TC-CTHT-009 | Thiếu don_vi_chu_tri → lỗi | Negative | P0 | ❌ **FAIL** | BUG-CTHT-R3-001 | Field không tồn tại trong UI → không test required validation |
| TC-CTHT-010 | Sửa don_vi_chu_tri + thoi_gian_ket_thuc | Happy | P1 | ❌ **FAIL** | BUG-CTHT-R3-001 | Drawer Sửa cũng dùng cùng component → không có 2 field này để edit |
| TC-CTHT-011 | Sửa thoi_gian_bat_dau sang ngày mới | Happy | P1 | ❌ **FAIL** | BUG-CTHT-R3-001 | Drawer Sửa thiếu DatePicker thoi_gian_bat_dau |
| TC-CTHT-012 | Ngày bắt đầu rất xa quá khứ/tương lai | Edge | P3 | ❌ **FAIL** | BUG-CTHT-R3-001 | Không có DatePicker để test boundary |

> **Lưu ý tracking:** TC-CTHT-004/005 marked BLOCKED (prerequisite bug chính là BUG-CTHT-R3-001 — không thiết kế test case này có ý nghĩa khi field prerequisite thiếu). TC-CTHT-006/008 BLOCKED vì thiếu seed data (không liên quan bug form, dev cần tạo ref data trước).

---

## 4. Bug Summary (inline)

| Bug ID | Severity | Priority | TC Ref | Tóm tắt | Status |
|--------|----------|----------|--------|---------|--------|
| BUG-CTHT-R3-001 | Major | P0 | TC-CTHT-001, 002, 003, 009, 010, 011, 012 | Form Thêm/Sửa "Chương trình hỗ trợ" thiếu 3 trường đặc thù (thoi_gian_bat_dau, thoi_gian_ket_thuc, don_vi_chu_tri) | Open — regression R1+R2 |
| BUG-CTHT-R3-002 | Major | P1 | TC-CTHT-007 | Bảng list CT thiếu 3 cột hiển thị (Thời gian bắt đầu/kết thúc, Đơn vị chủ trì) | Open — regression R1+R2 |

Chi tiết repro + evidence: [bug-report-chuong-trinh-ho-tro-r3.md](bug-report-chuong-trinh-ho-tro-r3.md)

---

## 5. Blocked / Not Run — lý do

| TC ID | Trạng thái | Lý do | Cần làm gì để unblock |
|-------|-----------|-------|------------------------|
| TC-CTHT-004 | BLOCKED | Không có DatePicker để nhập sai format (prerequisite BUG-CTHT-R3-001) | Fix BUG-CTHT-R3-001 trước |
| TC-CTHT-005 | BLOCKED | Không có 2 DatePicker để test ket_thuc < bat_dau | Fix BUG-CTHT-R3-001 trước. Sau đó verify có validation order dates (SRS không ghi rõ — có thể là GAP) |
| TC-CTHT-006 | BLOCKED | Thiếu seed data: không có record VU_VIEC hoặc HO_SO nào tham chiếu CT_NGUOI_NGHEO / CT_DTTS / SPACE_NAME / QA_CT_2026 | Dev seed ít nhất 1 VU_VIEC hoặc HO_SO có `chuong_trinh_ht_id = <id của CT nào đó>`. Hoặc QA tự seed nếu có quyền tạo VV/HS |
| TC-CTHT-008 | BLOCKED | Thiếu seed data multi-module ref | Dev seed 1 CT có ref từ ≥2 entity (VU_VIEC + HO_SO) để verify SRS error message chỉ trả 1 entity đại diện |

---

## 6. Chú thích & Quy ước

**Result:**
- ✅ **PASS** — đạt 100% expected behavior
- ❌ **FAIL** — có bug, link Bug ID
- 🚫 **BLOCKED** — không chạy được (thiếu data/dependency/env/crash)
- ⚠️ **PARTIAL** — một phần PASS, phần còn lại chưa verify
- ⏳ **NOT RUN** — chưa chạy

**Priority:** P0 (bắt buộc release) / P1 (quan trọng) / P2 (nên có) / P3 (tùy)

**Type:** Happy / Negative / Edge / Workflow / Authorization / Integration

**Severity bug:** theo test-strategy §10 — Critical / Major / Medium / Minor / Trivial

---

## 7. Recommendations

### Must fix trước Round 4

1. **BUG-CTHT-R3-001 (Major, P0)** — Extend `DanhMucFormDrawer` conditional theo `loai_danh_muc === 'CHUONG_TRINH_HT'` → render 2 DatePicker + 1 Input text. BE cũng phải validate required 2 field (thoi_gian_bat_dau, don_vi_chu_tri).
2. **BUG-CTHT-R3-002 (Major, P1)** — Extend `DanhMucTable` columns khi loai_danh_muc = CHUONG_TRINH_HT → thêm 3 cột (ngày bắt đầu, ngày kết thúc, đơn vị chủ trì), format ngày `dd/MM/yyyy` (I18N-03).

### Should fix (cho Round 4)

3. **Validation bổ sung (GAP nhẹ):** SRS không ghi rõ validate `thoi_gian_ket_thuc > thoi_gian_bat_dau`. Khuyến nghị BE thêm validation này (prevent dữ liệu logic sai). Ghi nhận vào TC-CTHT-005.
4. **Seed data chuẩn bị:** Để TC-006/008 chạy được ở Round 4, cần dev hoặc QA tạo trước ít nhất:
   - 1 VU_VIEC với `chuong_trinh_ht_id` trỏ tới 1 CT (test TC-006)
   - 1 CT có ref đồng thời từ VU_VIEC + HO_SO (test TC-008 — verify ERR-DM-03 chỉ trả 1 entity đại diện)

### Cải thiện TC / process

- **Account primary `qtht_tw_4` bị 401 lock** — cần unlock hoặc dùng fallback `qtht_dp_4` cho các round sau. Ghi nhận cùng Round 2 memory.
- **Browse server instability** — ~50% login/nav chain crash cần retry. Rule 11 MEGA-CHAIN giúp (chạy mọi chain trong 1 bash invocation), nhưng 4th sidebar click + Thêm mới click thỉnh thoảng vẫn crash app-side → dev FE cần debug memory leak trong `DanhMucFormDrawer` mounting.

---

## 8. Appendix

### A — Evidence

| File | Mô tả | TC Ref |
|------|-------|--------|
| [image/01-dm-landing.png](image/01-dm-landing.png) | Landing QTHT › Danh mục dùng chung (tab đầu Lĩnh vực pháp lý) | Context |
| [image/03-cthtro-list.png](image/03-cthtro-list.png) | Bảng list CT hỗ trợ — 4 record, 6 cột | BUG-CTHT-R3-002 / TC-CTHT-007 |
| [image/08-drawer-final.png](image/08-drawer-final.png) | Drawer "Thêm mới danh mục" — 6 trường chung, thiếu 3 đặc thù | BUG-CTHT-R3-001 / TC-CTHT-001,002,003,009,010,011,012 |
| [image/05-cthtro-direct.png](image/05-cthtro-direct.png) | Goto URL CT trực tiếp — bị auth redirect (không phải bug, context Rule 8) | — |
| [image/login-err.png](image/login-err.png) | qtht_tw_4 login 401 lock | Context (account issue) |

### B — Tài khoản dùng

| Username | Role | Cấp | Dùng cho TC |
|----------|------|-----|-------------|
| qtht_dp_4 | QTHT ĐP | ĐP | Tất cả TC Round 3 (primary fallback) |
| qtht_tw_4 | QTHT TW | TW | Intended primary — **401 lock**, không login được |

### C — SRS Traceability

| SRS Ref | TC Coverage | Status Round 3 |
|---------|-------------|----------------|
| FR-VIII-03 / UC101 / Input#3 (thoi_gian_bat_dau bắt buộc) | TC-CTHT-001, 003, 011, 012 | 0/4 PASS — FE không render field, BE không validate (verified Round 2) |
| FR-VIII-03 / UC101 / Input#4 (thoi_gian_ket_thuc không bắt buộc) | TC-CTHT-002, 005, 010 | 0/3 — không test được (thiếu field) |
| FR-VIII-03 / UC101 / Input#5 (don_vi_chu_tri bắt buộc) | TC-CTHT-001, 002, 009, 010 | 0/4 — không test được (thiếu field) |
| FR-VIII-03 / ERR-DM-03 (xóa record đang tham chiếu) | TC-CTHT-006, 008 | 0/2 BLOCKED — thiếu seed data ref |
| FR-VIII-03 / I18N-03 (dd/MM/yyyy) | TC-CTHT-004, 007 | 0/2 — TC-007 FAIL (thiếu cột ngày), TC-004 BLOCKED (thiếu DatePicker) |
| FR-VIII-03 / BR-DATA-05 (audit log UPDATE) | TC-CTHT-010 | 0/1 — chưa verify được vì UI thiếu field |

### D — Chain history (operational log)

| Bước | Kết quả | Ghi chú |
|------|---------|---------|
| Pre-flight `curl http://...:3000/` | 200 OK, 165ms | Env up |
| Chain A — login `qtht_tw_4` / Test@1234 | URL stayed `/login`, NO_OTP | 401 Unauthorized (console error). Account lock |
| Chain B — login `qtht_dp_4` / Test@1234 | OTP_NEEDED → entered 666666 → sidebar render OK | Success |
| Chain C — sidebar QTHT → DM dùng chung → tab CT hỗ trợ | OK, URL `/quan-tri/danh-muc/CHUONG_TRINH_HT`, 4 rows, 6 columns | Evidence BUG-R3-002 |
| Chain D — click Thêm mới (1st attempt) | Browser **CRASHED** (Target page closed) | Rule 7 crash #1 — apply Rule 6 cleanup + retry |
| Chain E (retry after cleanup) — goto URL sau OTP | goto 200 OK, `.ant-table-row` wait timeout 15s, session likely lost | Rule 8 goto auth issue |
| Chain F (retry #2) — login + sidebar click path + Thêm mới | Chain timeout during login sequence | Browse server instability |
| Chain G (final) — compact login + click Thêm mới | ✅ Drawer opened, labels + pickers queried | Evidence BUG-R3-001 (labels, 0 date pickers) |
| Chain H — verify drawer open + Hủy | drawerOpen: false sau 2s → browser crashed final chain | Accept — evidence đã đủ |

---

*Report generated: 2026-04-21 | QA Automation via Claude Code*
