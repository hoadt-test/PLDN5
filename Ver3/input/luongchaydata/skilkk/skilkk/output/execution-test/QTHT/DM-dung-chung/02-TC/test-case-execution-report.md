# Test Case Execution Report — QTHT / Danh mục dùng chung / Chương trình hỗ trợ (02-TC)

| Thông tin | Giá trị |
|-----------|---------|
| **Module** | QTHT — Danh mục dùng chung — Chương trình hỗ trợ (FR-VIII-03 / UC101) |
| **TC Folder** | [output/test-cases/QTHT/DM_dung-chung/](../../../test-cases/QTHT/DM_dung-chung/) |
| **TC File** | [02-TC-chuong-trinh-ho-tro.md](../../../test-cases/QTHT/DM_dung-chung/02-TC-chuong-trinh-ho-tro.md) |
| **Người test** | QA Automation via Claude Code (skill `/qa-only`) |
| **Ngày chạy** | 2026-04-21 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Test Method** | UI (gstack browse — Playwright driver) · **Không test API** theo yêu cầu user |
| **Primary Account(s)** | qtht_dp_4 (QTHT, ĐP — Sở Tư pháp Hà Nội) |
| **Round** | Round 2 |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) + [test-strategy.md](../../../test-strategy.md) §3, §5, §9, §10 |

---

## 1. Tổng quan — Dashboard

### Test Case Status

| Trạng thái | Số lượng | % |
|-----------|---------:|---:|
| **Tổng TC (spec)** | **8** | 100% |
| 🏃 **TC đã chạy** (Pass + Fail) | 6 | 75% |
| ✅ **Passed** | 0 | 0% |
| ❌ **Failed** | 6 | 75% |
| 🚫 **Blocked** | 2 | 25% |
| ⚠️ **Partial** | 0 | 0% |
| ⏭️ **Skipped** | 0 | 0% |
| ⏳ **Not Run** | 0 | 0% |

**Tiến độ:** TC đã chạy / Tổng TC = **6 / 8 (75%)**
**Pass Rate** (tính trên TC đã chạy) = **0% (0/6)**
**P0 Pass Rate** = **0% (0/5 P0 đã chạy)** (TC-CTHT-001, 002, 003, 004, 005 là P0; TC-CTHT-007 là P1; TC-CTHT-006, 008 là P0 nhưng BLOCKED)

### Bugs Found

| Severity | Count |
|----------|------:|
| 🔴 Critical | 0 |
| 🟠 Major | **2** |
| 🟡 Medium | 0 |
| 🔵 Minor | 0 |
| **Tổng bug** | **2** |

Cả 2 bug cùng root cause (form + table thiếu extension cho `loai_danh_muc = CHUONG_TRINH_HT`). Chi tiết xem [bug-report-chuong-trinh-ho-tro.md](bug-report-chuong-trinh-ho-tro.md).

### Timing

| Trường | Giá trị |
|--------|---------|
| Start | ~23:50 (UTC+7) 2026-04-20 |
| End | ~00:30 (UTC+7) 2026-04-21 |
| Duration | ~40 phút (bao gồm ~25 phút overhead do browse server instability — xem §5) |
| Browse Status | DEGRADED (crash intermittent, session reset giữa các bash tool call — xem CLAUDE.md Rule 7/8/10) |

### Verdict: **FAIL**

> **FAIL — 0% pass rate** trên 6 TC đã chạy. 2 Major bug (BUG-CTHT-001 + BUG-CTHT-002) có cùng root cause là **FE chưa extend TPL-DM-CRUD** cho `loai_danh_muc = CHUONG_TRINH_HT`. Đây là **lặp lại bug Round 1 (2026-04-20)** — dev chưa fix. Module không đạt tiêu chí release theo [test-strategy §10.1](../../../test-strategy.md#101-tiêu-chí-đạt-pass-criteria) (yêu cầu 100% P0 PASS, 0 Critical/Blocker open; hiện 5/5 P0 đã chạy đều FAIL).

---

## 2. Breakdown theo TC File

| # | TC File | Tổng TC | ✅ Pass | ❌ Fail | 🚫 Block | ⚠️ Partial | ⏳ Not Run | Pass Rate | Verdict |
|---|---------|--------:|--------:|--------:|---------:|------------:|------------:|----------:|---------|
| 1 | [02-TC-chuong-trinh-ho-tro.md](../../../test-cases/QTHT/DM_dung-chung/02-TC-chuong-trinh-ho-tro.md) | 8 | 0 | 6 | 2 | 0 | 0 | 0% | **FAIL** |
| | **TỔNG** | **8** | **0** | **6** | **2** | **0** | **0** | **0%** | **FAIL** |

---

## 3. Test Results — Chi tiết từng TC

### 3.1 File `02-TC-chuong-trinh-ho-tro.md`

| TC ID | Tên ngắn | Type | Priority | Result | Bug ID | Ghi chú |
|-------|----------|------|----------|--------|--------|---------|
| TC-CTHT-001 | Thêm mới đầy đủ trường đặc thù (bat_dau, ket_thuc, don_vi_chu_tri) | Happy | P0 | **FAIL** | BUG-CTHT-001 | Drawer form chỉ có 6 field chung; 3 field đặc thù (thời gian bắt đầu/kết thúc/đơn vị chủ trì) không tồn tại trong UI — xem evidence `02-modal-missing-special-fields.png`. Record được lưu (toast "Thêm mới thành công") nhưng **thiếu dữ liệu SRS yêu cầu** → vẫn tính FAIL vì expected behavior là lưu đủ 3 field. |
| TC-CTHT-002 | Thêm mới chỉ với bat_dau, bỏ trống ket_thuc | Happy | P0 | **FAIL** | BUG-CTHT-001 | Không có trường `thoi_gian_bat_dau` để điền → không thể test. |
| TC-CTHT-003 | Thêm mới thiếu bat_dau (bắt buộc) → lỗi | Negative | P0 | **FAIL** | BUG-CTHT-001 | Không có field để trigger required validation. BE vẫn accept POST thiếu `thoi_gian_bat_dau` (bằng chứng: record tạo ở TC-001 thành công mà không cần field). |
| TC-CTHT-004 | Nhập ngày sai định dạng (ISO thay dd/MM/yyyy) | Negative | P0 | **FAIL** | BUG-CTHT-001 | Không có date picker trong form → không thể test format validation. |
| TC-CTHT-005 | ket_thuc trước bat_dau | Edge | P0 | **FAIL** | BUG-CTHT-001 | Không có 2 field ngày để test cross-field validation. |
| TC-CTHT-006 | Xóa CT đang được tham chiếu → chặn | Negative | P0 | **BLOCKED** | — | **Thiếu seed data**: chưa có CT nào được tham chiếu bởi VU_VIEC hoặc HO_SO. Xem §5 để unblock. |
| TC-CTHT-007 | Format hiển thị dd/MM/yyyy trong danh sách | Edge | P1 | **FAIL** | BUG-CTHT-002 | Bảng danh sách không có cột "Thời gian bắt đầu"/"Thời gian kết thúc"/"Đơn vị chủ trì" (chỉ có Mã/Tên/Mô tả/Thứ tự/Trạng thái/Hành động) → không thể verify format. Bằng chứng DOM header: `["Mã","Tên","Mô tả","Thứ tự","Trạng thái","Hành động"]`. |
| TC-CTHT-008 | Xóa CT tham chiếu bởi NHIỀU module → ERR-DM-03 trả 1 entity | Edge | P0 | **BLOCKED** | — | **Thiếu seed data**: chưa có CT nào được tham chiếu ≥ 2 bảng (VU_VIEC + HO_SO). Xem §5. |

---

## 4. Bug Summary (inline)

| Bug ID | Severity | Priority | TC Ref | Tóm tắt | Status |
|--------|----------|----------|--------|---------|--------|
| BUG-CTHT-001 | Major | P0 | TC-CTHT-001..005 | Form Thêm/Sửa thiếu 3 trường đặc thù FR-VIII-03: `thoi_gian_bat_dau`, `thoi_gian_ket_thuc`, `don_vi_chu_tri` | Open (reopen từ Round 1) |
| BUG-CTHT-002 | Major | P1 | TC-CTHT-007 | Bảng danh sách thiếu 3 cột thời gian + đơn vị chủ trì → không verify được I18N-03 format | Open (reopen từ Round 1) |

Reproduction + evidence chi tiết → [bug-report-chuong-trinh-ho-tro.md](bug-report-chuong-trinh-ho-tro.md).

---

## 5. Blocked / Not Run — lý do

| TC ID | Trạng thái | Lý do | Cần làm gì để unblock |
|-------|-----------|-------|------------------------|
| TC-CTHT-006 | **BLOCKED** | Không có CT hỗ trợ nào đang được tham chiếu bởi bản ghi VU_VIEC/HO_SO. Hiện 3 record pre-existing (SPACE_NAME, CT_NGUOI_NGHEO, CT_DTTS) không có cross-ref. | Dev/QA seed ≥ 1 VU_VIEC có `chuong_trinh_ho_tro_id = CT_NGUOI_NGHEO` (hoặc tương đương). Sau đó click Xóa trên CT_NGUOI_NGHEO → expect ERR-DM-03. |
| TC-CTHT-008 | **BLOCKED** | Không có CT nào được tham chiếu bởi ≥ 2 bảng (VU_VIEC + HO_SO) cùng lúc. | Seed 1 CT được dùng bởi cả 5 VU_VIEC + 3 HO_SO → xóa → expect ERR-DM-03 message chỉ trả 1 entity đại diện (số ít theo SRS). |

**Lưu ý môi trường (không phải blocker TC nhưng ảnh hưởng hiệu suất):**
- Browse server (Playwright) bị crash intermittent khi test app này (slow render + React controlled inputs). Đã follow đầy đủ CLAUDE.md Rule 5/6/7/8/9/10 (atomic chain, full cleanup, wait-based signal). Dù vậy 2 lần batch test cuối bị session reset → phải retry. Đã ghi nhận và dùng evidence từ batch thành công. **Đây KHÔNG phải blocker nghiệp vụ**, chỉ là tooling friction.
- Tài khoản `qtht_tw_4` bị lockout đầu session (toast `Tài khoản tạm khóa`). Đã chuyển sang `qtht_dp_4` theo CLAUDE.md Rule 7 (cả 2 đều là QTHT với CRUD quyền trên DANH_MUC — kết quả test không thay đổi theo role vì bug ở FE layer).
- Form login app có bug phụ BUG-ENV-01 (persistence autofill qtht_tw_4 giữa các lần navigate dù không tick "Ghi nhớ đăng nhập") → workaround: luôn dùng `$B fill` (Playwright fill clear trước khi type) thay vì click + type.

---

## 6. Chú thích & Quy ước

**Result:**
- ✅ **PASS** — đạt 100% expected behavior
- ❌ **FAIL** — có bug, link Bug ID
- 🚫 **BLOCKED** — không chạy được (thiếu data/dependency/env/crash)
- ⚠️ **PARTIAL** — một phần PASS, phần còn lại chưa verify được
- ⏭️ **SKIPPED** — chủ động bỏ
- ⏳ **NOT RUN** — chưa chạy

**Priority:** `P0` (bắt buộc) / `P1` (quan trọng) / `P2` (nên có) / `P3` (tùy thời gian)

**Type:** `Happy` / `Negative` / `Edge` / `Guard` / `Validation` / `Workflow` / `Authorization` / `Integration`

**Severity bug:** theo [test-strategy §10.2](../../../test-strategy.md#102-phân-loại-bug-severity) — Critical / Major / Medium / Minor / Trivial

---

## 7. Recommendations

### Must fix trước release (P0)

1. **BUG-CTHT-001 (Major, P0):** FE extend `DanhMucFormDrawer` cho `loai_danh_muc = CHUONG_TRINH_HT` render thêm 3 field + validate `thoi_gian_bat_dau` required, `thoi_gian_ket_thuc > thoi_gian_bat_dau`, format `dd/MM/yyyy`. BE verify schema + DTO + response có 3 field. Xem gợi ý fix TSX trong bug report.

### Should fix (P1)

2. **BUG-CTHT-002 (Major, P1):** FE extend `DanhMucTable` columns conditional theo `loai_danh_muc`. Cần fix sau BUG-CTHT-001 vì dữ liệu cột phụ thuộc BE trả về 3 field.

### Cải thiện TC / process

- **Seed data** cho TC-CTHT-006 và TC-CTHT-008 (ERR-DM-03 guard khi xóa): cần dev tạo 1 CT hỗ trợ gán cho ≥ 1 VU_VIEC + 1 HO_SO.
- **TC-CTHT-005 cần rõ Expected**: TC hiện tại note "SRS không explicit validation ket_thuc > bat_dau" → sau khi có field, **phải verify cross-field validation có trigger hay không** → nếu không, cần escalate dev bổ sung BR (đề xuất: BR-DM-09 "ket_thuc >= bat_dau").
- **TC-CTHT-007** (I18N-03): hiện test chỉ yêu cầu "format dd/MM/yyyy trên danh sách". Nên bổ sung TC kiểm tra format trong modal Sửa (edit mode) + format khi xuất Excel (nếu có tính năng).
- Cần bổ sung TC **authorization**: CB_NV, CB_PD, NHT, TVV vào `/quan-tri/danh-muc/CHUONG_TRINH_HT` → expect Read-only hoặc 403 (theo permission matrix DANH_MUC = `CRUD` cho QTHT, `R` cho các role khác, per [permission-matrix.md](../../../permission-matrix.md)).
- **Regression:** Round 1 đã tìm 2 bug cùng loại (xem memory `qa_htpldn_dmdc_ct_round1.md`) → cần quy trình gate trước merge để dev không skip fix bug đã escalate.

---

## 8. Appendix

### A — Evidence

| File | Mô tả | TC Ref |
|------|-------|--------|
| [screenshots/01-tab-baseline-3-records.png](screenshots/01-tab-baseline-3-records.png) | Tab "Chương trình hỗ trợ" active, breadcrumb Trang chủ > Quản trị > Danh mục, 3 record pre-existing | Baseline cho tất cả TC |
| [screenshots/02-modal-missing-special-fields.png](screenshots/02-modal-missing-special-fields.png) | Drawer "Thêm mới danh mục" — chỉ 6 control chung (Mã/Tên/Mô tả/Thứ tự/Danh mục cha/Trạng thái) | TC-CTHT-001..005 |
| [screenshots/03-table-headers-missing-columns.png](screenshots/03-table-headers-missing-columns.png) | Bảng danh sách thiếu 3 cột thời gian/đơn vị chủ trì | TC-CTHT-007 |
| [screenshots/04-TC001-modal-opened.png](screenshots/04-TC001-modal-opened.png) | Modal TC-CTHT-001 vừa mở | TC-CTHT-001 |
| [screenshots/05-TC001-generic-filled.png](screenshots/05-TC001-generic-filled.png) | Form điền Mã + Tên + Mô tả — không có nơi điền ngày/đơn vị | TC-CTHT-001 |
| [screenshots/06-TC001-save-success.png](screenshots/06-TC001-save-success.png) | Toast "Thêm mới thành công" — BE cho phép lưu dù thiếu field SRS | TC-CTHT-001, TC-CTHT-003 (BE negative) |

### B — Tài khoản dùng

| Username | Role | Cấp | Dùng cho TC |
|----------|------|-----|-------------|
| qtht_dp_4 | QTHT | ĐP (Sở Tư pháp Hà Nội) | TC-CTHT-001..008 (account chính) |
| qtht_tw_4 | QTHT | TW | (skipped — lockout đầu session) |

### C — SRS Traceability

| SRS Ref | TC Coverage | Status |
|---------|-------------|--------|
| FR-VIII-03 / UC101 — `thoi_gian_bat_dau` bắt buộc | TC-CTHT-001, 002, 003 | **0/3 PASS (3 FAIL)** — field không tồn tại UI |
| FR-VIII-03 / UC101 — `thoi_gian_ket_thuc` optional | TC-CTHT-001, 002 | 0/2 PASS |
| FR-VIII-03 / UC101 — `don_vi_chu_tri` | TC-CTHT-001 | 0/1 PASS |
| FR-VIII-03 / I18N-03 — date format dd/MM/yyyy | TC-CTHT-004, 007 | 0/2 PASS — không có date input/column để test |
| FR-VIII-03 / cross-field validation | TC-CTHT-005 | 0/1 PASS — không có 2 field ngày |
| FR-VIII-03 / ERR-DM-03 guard delete | TC-CTHT-006, 008 | 0/2 run — BLOCKED do thiếu seed data |
| TPL-DM-CRUD generic (Mã/Tên/Mô tả) | (outside of 02-TC; verified tangentially) | Generic create flow works, nhưng không đủ FR-VIII-03 |

---

*Report generated: 2026-04-21 | QA Automation via Claude Code (skill `/qa-only`)*
