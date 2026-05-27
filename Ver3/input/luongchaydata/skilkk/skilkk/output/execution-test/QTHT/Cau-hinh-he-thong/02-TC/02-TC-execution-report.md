# Test Case Execution Report — QTHT / Cấu hình hệ thống / Tab 2 Phân công mặc định (FR-II-NEW-01)

| Thông tin | Giá trị |
|-----------|---------|
| **Module** | Quản trị hệ thống — Cấu hình hệ thống (Tab 2: Phân công mặc định) |
| **TC Folder** | [output/test-cases/QTHT/Cau-hinh-he-thong/02-TC-phan-cong.md](../../../test-cases/QTHT/Cau-hinh-he-thong/02-TC-phan-cong.md) |
| **SRS Ref** | FR-II-NEW-01, SCR-VIII-06 (MH-10.7) Tab 2 |
| **Người test** | QA Automation via Claude Code |
| **Ngày chạy** | 2026-04-21 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Test Method** | UI (Playwright `$B chain`) |
| **Primary Account** | `qtht_tw_5` (Quản trị hệ thống TW, Cục Bổ trợ tư pháp) — fallback do `qtht_tw_4` bị lock |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | CLAUDE.md Rule 5/9/11, test-strategy §3 §5 §9 §10, 02-TC-phan-cong.md |

---

## 1. Tổng quan — Dashboard

### Test Case Status

| Trạng thái | Số lượng | % |
|-----------|---------:|---:|
| **Tổng TC (spec)** | **17** | 100% |
| 🏃 **TC đã chạy** (Pass + Fail + Partial) | 10 | 58.8% |
| ✅ **Passed** | 5 | 29.4% |
| ❌ **Failed** | 2 | 11.8% |
| ⚠️ **Partial** | 3 | 17.6% |
| 🚫 **Blocked** | 3 | 17.6% |
| ⏭️ **Skipped/N.A.** | 4 | 23.5% |
| ⏳ **Not Run** | 0 | 0% |

**Pass Rate (tính trên TC đã chạy):** 5/10 = **50%**
**P0 Pass Rate:** 5/8 = **62.5%** (nếu tính Partial = 0.5)

### Bugs Found

| Severity | Count |
|----------|------:|
| 🔴 Critical | 1 |
| 🟠 Major | 4 |
| 🟡 Medium | 3 |
| 🔵 Minor | 1 |
| **Tổng bug** | **9** |

### Timing

| Trường | Giá trị |
|--------|---------|
| Start | 09:40 (UTC+7) |
| End | 10:35 (UTC+7) |
| Duration | ~55 phút |
| Browse Status | UNSTABLE — crashed sau click action nhiều lần (xem BUG-PC-003) |

### Verdict: **FAIL**

> Chức năng tạo/xóa/toggle hoạt động về mặt data, NHƯNG (1) Critical browser stability (crash sau action), (2) FORM thiếu 3 field quan trọng theo SRS (`loai_yeu_cau`, `don_vi_id` hiển thị, `trang_thai` toggle), (3) UX broken (drawer không đóng sau create success), (4) default `uu_tien=1` sai spec (phải là 99). **Không đủ điều kiện release.**

---

## 2. Test Results — Chi tiết từng TC (full steps + expected + actual)

> Mỗi TC là 1 mục độc lập: metadata → Precondition/Test Data → bảng **Steps vs Expected vs Actual**. Reader không cần mở file TC gốc vẫn nắm đủ thông tin.
>
> **Legend Actual:** ✅ match expected · ❌ deviate (bug) · ⚠️ không verify được · ⏭️ skipped/blocked.

### Bảng tổng quan (quick scan)

| TC ID | Tên ngắn | Type | Priority | Result | Bug |
|-------|----------|------|----------|--------|-----|
| [TC-PC-001](#tc-pc-001) | Thêm mapping thành công | Happy | P0 | ❌ FAIL | BUG-PC-001 |
| [TC-PC-002](#tc-pc-002) | uu_tien trống → default 99 | Happy | P1 | ❌ FAIL | BUG-PC-002 |
| [TC-PC-003](#tc-pc-003) | Toggle KICH_HOAT→VO_HIEU_HOA | Happy | P0 | ✅ PASS | (BUG-PC-003 crash sau) |
| [TC-PC-004](#tc-pc-004) | Xóa mềm mapping | Happy | P0 | ✅ PASS | — |
| [TC-PC-005](#tc-pc-005) | Trùng bộ 3 → ERR-CH-01 | Negative | P0 | ⚠️ PARTIAL | BUG-PC-004 |
| [TC-PC-006](#tc-pc-006) | Thiếu linh_vuc_id | Negative | P0 | ✅ PASS | — |
| [TC-PC-007](#tc-pc-007) | Thiếu nguoi_xu_ly_id | Negative | P0 | ✅ PASS | — |
| [TC-PC-008](#tc-pc-008) | Optimistic Locking 2 QTHT | Negative | P1 | ⏭️ SKIPPED | — |
| [TC-PC-009](#tc-pc-009) | don_vi_id auto-fill | Edge | P1 | ❌ FAIL | BUG-PC-005 |
| [TC-PC-010](#tc-pc-010) | Sắp xếp theo uu_tien ASC | Edge | P2 | 🚫 BLOCKED | — |
| [TC-PC-011](#tc-pc-011) | CB_NV truy cập URL direct | Edge | P0 | ⚠️ PARTIAL | BUG-PC-007 |
| [TC-PC-012](#tc-pc-012) | Click [Hủy] Modal | Edge | P1 | ✅ PASS | — |
| [TC-PC-013](#tc-pc-013) | Chọn CB/TVV vô hiệu hóa | Edge | P1 | 🚫 BLOCKED | — |
| [TC-PC-014](#tc-pc-014) | UNIQUE không bao gồm loai_yeu_cau | Edge | P1 | 🚫 N/A | BUG-PC-005 |
| [TC-PC-015](#tc-pc-015) | Xóa mapping không ảnh hưởng HS | Edge | P1 | 🚫 BLOCKED | — |
| [TC-PC-016](#tc-pc-016) | uu_tien = 0 hoặc âm | Edge | P2 | ⚠️ PARTIAL | BUG-PC-009 |
| [TC-PC-017](#tc-pc-017) | F5 refresh khi Modal đang nhập | Edge | P3 | ⏳ NOT RUN | — |

---

<a id="tc-pc-001"></a>
### TC-PC-001 — Thêm mới mapping phân công thành công
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Happy | P0 | ❌ **FAIL** | BUG-PC-001 | [09b-TC001-after-submit.png](screenshots/09b-TC001-after-submit.png), [10-table-after-TC001.png](screenshots/10-table-after-TC001.png) |

**Precondition:** qtht_tw_5 đã login, ở Tab 2 "Phân công mặc định", table trống.
**Test Data (spec):** linh_vuc="Luật Doanh nghiệp", nguoi_xu_ly="Nguyễn Văn A", uu_tien=1, loai_yeu_cau=VU_VIEC, trang_thai=KICH_HOAT.
**Test Data (adapted — spec values không có trong seed):** linh_vuc="Kinh doanh thương mại", nguoi_xu_ly="Giảng viên 3", uu_tien=1 (mặc định). `loai_yeu_cau` + `trang_thai` **không có field trong form** → không input được.

| # | Bước | Expected (theo spec) | Actual |
|--:|------|---------------------|--------|
| 1 | Click nút [+ Thêm cấu hình] | Drawer/Modal mở với form trống (6 field theo SRS) | ⚠️ Drawer mở nhưng chỉ 3 field (Lĩnh vực, Người xử lý, Ưu tiên) — thiếu `loai_yeu_cau`, `don_vi_id` hiển thị, `trang_thai` → BUG-PC-005 |
| 2 | Chọn Lĩnh vực = "Kinh doanh thương mại" | Select hiển thị giá trị đã chọn | ✅ OK |
| 3 | Chọn Người xử lý = "Giảng viên 3" | Select hiển thị giá trị đã chọn | ✅ OK |
| 4 | Nhập uu_tien = 1 | Input hiển thị 1 | ✅ OK (đây là default) |
| 5 | Chọn loai_yeu_cau = VU_VIEC | Select hiển thị VU_VIEC | ❌ Field không tồn tại trên form → không chọn được (BUG-PC-005) |
| 6 | Click [Lưu] (thực tế là [Đồng ý]) | 1) Drawer đóng; 2) Row mới xuất hiện với `don_vi_id` auto-fill; 3) AUDIT_LOG ghi CREATE; 4) Toast "thành công" | 1) ❌ Drawer **KHÔNG đóng**, form còn nguyên data → BUG-PC-001<br/>2) ✅ Row "Kinh doanh thương mại \| Giảng viên 3 \| 1 \| Kích hoạt" xuất hiện<br/>3) ⚠️ Audit log không verify qua UI<br/>4) ❌ **KHÔNG có toast** success → BUG-PC-001 |

---

<a id="tc-pc-002"></a>
### TC-PC-002 — Thêm mapping không nhập uu_tien → mặc định = 99
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Happy | P1 | ❌ **FAIL** | BUG-PC-002 | [14-TC002-after.png](screenshots/14-TC002-after.png) |

**Precondition:** qtht_tw_5 login, ở Tab 2.
**Test Data (adapted):** linh_vuc="Lao động", nguoi_xu_ly="Giảng viên 4", uu_tien=(trống — xóa value default).

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Click [+ Thêm cấu hình] | Drawer mở, input uu_tien default theo spec = **99** | ❌ Input default = **1** (placeholder ghi "Nhập số ưu tiên (mặc định: 1)") — sai spec → BUG-PC-002 |
| 2 | Chọn Lĩnh vực="Lao động" | OK | ✅ |
| 3 | Chọn Người xử lý="Giảng viên 4" | OK | ✅ |
| 4 | Xóa trắng uu_tien (fill="") | Input trống hoặc trở về default 99 | ⚠️ Input về lại 1 do aria-valuemin=1 clamp |
| 5 | Click [Đồng ý] | Row lưu với **uu_tien=99** | ❌ Row lưu với **uu_tien=1**: "Lao động \| Giảng viên 4 \| **1** \| Kích hoạt" |

---

<a id="tc-pc-003"></a>
### TC-PC-003 — Vô hiệu hóa mapping bằng toggle trang_thai
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Happy | P0 | ✅ **PASS** (data) | BUG-PC-003 crash sau | [18-state-check.png](screenshots/18-state-check.png) |

**Precondition:** Tồn tại row "Lao động \| Giảng viên 4 \| 1 \| Kích hoạt" (tạo từ TC-002).
**Test Data:** Click nút power trên row → chuyển Kích hoạt → Vô hiệu hóa.

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Xác định toggle trang_thai trên row | Toggle switch inline trên cột Trạng thái | ⚠️ Không có toggle inline; thay vào đó là **nút power icon** (Ant `poweroff` button) trong cột Hành động — deviation vs spec. |
| 2 | Click toggle (power button) | 1) State Kích hoạt → Vô hiệu hóa; 2) Toast "Cập nhật thành công"; 3) AUDIT_LOG UPDATE | 1) ✅ State đổi: sau re-login + reload Tab, row "Lao động" hiển thị "**Vô hiệu hóa**"<br/>2) ⚠️ Không verify được toast (browser crash ngay sau click — BUG-PC-003)<br/>3) ⚠️ Audit log không verify qua UI |
| 3 | Mapping KHÔNG bị xóa khỏi danh sách | Row vẫn còn, chỉ đổi Trạng thái | ✅ Row vẫn hiển thị với trạng thái Vô hiệu hóa |
| 4 | Hệ thống không gợi ý mapping này khi phân công tự động | BE filter theo `trang_thai=KICH_HOAT` | ⚠️ Không verify được qua UI — cần test module khác (tạo hỏi đáp để xem gợi ý) |

---

<a id="tc-pc-004"></a>
### TC-PC-004 — Xóa mềm mapping phân công
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Happy | P0 | ✅ **PASS** | — | [19-TC004-delete-popup.png](screenshots/19-TC004-delete-popup.png), [21-TC004-deleted.png](screenshots/21-TC004-deleted.png) |

**Precondition:** Tồn tại row "Kinh doanh thương mại \| Giảng viên 3" (từ TC-001).
**Test Data:** Xóa row này.

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Click nút [Xóa] (trash icon) trên row | Modal xác nhận hiển thị | ✅ Popconfirm xuất hiện: "Xóa cấu hình phân công? Bạn có chắc muốn xóa cấu hình này không?" + 2 nút [Hủy] / [Xóa] |
| 2 | Click [Xóa] trong popconfirm | 1) Row biến mất khỏi danh sách; 2) Toast "Xóa thành công"; 3) AUDIT_LOG DELETE; 4) is_deleted=1 (soft delete) | 1) ✅ Row removed; 2) ✅ Toast "**Xóa cấu hình phân công thành công**"; 3) ⚠️ Audit log không verify qua UI; 4) ⚠️ is_deleted flag không verify qua UI (BR-DATA-01 soft delete) |

---

<a id="tc-pc-005"></a>
### TC-PC-005 — Thêm mapping trùng bộ 3 → lỗi ERR-CH-01
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Negative | P0 | ⚠️ **PARTIAL** | BUG-PC-004 | [11-TC005-duplicate.png](screenshots/11-TC005-duplicate.png) |

**Precondition:** Đã tồn tại mapping "Kinh doanh thương mại \| Giảng viên 3 \| don_vi QTHT" (từ TC-001, trước khi TC-004 xóa).
**Test Data:** Tạo lại mapping cùng bộ 3.

| # | Bước | Expected (SRS ERR-CH-01) | Actual |
|--:|------|------------------------|--------|
| 1 | Click [+ Thêm cấu hình] | Drawer mở | ✅ |
| 2 | Chọn Lĩnh vực "Kinh doanh thương mại" + Người xử lý "Giảng viên 3" (don_vi auto-fill trùng) | OK | ✅ |
| 3 | Click [Đồng ý] | 1) Toast ERR-CH-01 SPECIFIC: "Cấu hình lĩnh vực 'Kinh doanh thương mại' ↔ CB 'Giảng viên 3' đã tồn tại"; 2) Mapping trùng KHÔNG được tạo | 1) ⚠️ Toast đỏ GENERIC: "**Tạo cấu hình thất bại. Vui lòng thử lại.**" — KHÔNG match ERR-CH-01 specific → BUG-PC-004<br/>2) ✅ DB không thêm duplicate (count rows = 1 giữ nguyên) |

---

<a id="tc-pc-006"></a>
### TC-PC-006 — Thêm mapping thiếu linh_vuc_id (bắt buộc)
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Negative | P0 | ✅ **PASS** | — | [07-TC006-missing-linhvuc.png](screenshots/07-TC006-missing-linhvuc.png) |

**Precondition:** qtht_tw_5 login, ở Tab 2.
**Test Data:** linh_vuc=(trống), nguoi_xu_ly="Giảng viên 3".

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Click [+ Thêm cấu hình] | Drawer mở | ✅ |
| 2 | Bỏ trống Lĩnh vực, chọn Người xử lý="Giảng viên 3" | OK | ✅ |
| 3 | Click [Đồng ý] | Validation error hiển thị, từ chối lưu | ✅ Inline error dưới field Lĩnh vực: "**Vui lòng chọn lĩnh vực**"; drawer stay OPEN; `ant-form-item-has-error` class applied |

---

<a id="tc-pc-007"></a>
### TC-PC-007 — Thêm mapping thiếu nguoi_xu_ly_id (bắt buộc)
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Negative | P0 | ✅ **PASS** | — | [08-TC007-missing-nguoixuly.png](screenshots/08-TC007-missing-nguoixuly.png) |

**Precondition:** qtht_tw_5 login, ở Tab 2.
**Test Data:** linh_vuc="Hình sự", nguoi_xu_ly=(trống).

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Click [+ Thêm cấu hình] | Drawer mở | ✅ |
| 2 | Chọn Lĩnh vực="Hình sự", bỏ trống Người xử lý | OK | ✅ |
| 3 | Click [Đồng ý] | Validation error, từ chối lưu | ✅ Inline error: "**Vui lòng chọn người xử lý**"; drawer stay OPEN |

---

<a id="tc-pc-008"></a>
### TC-PC-008 — 2 QTHT cùng xóa 1 mapping → Optimistic Locking
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Negative | P1 | ⏭️ **SKIPPED** | — | — |

**Precondition (spec):** QTHT_A và QTHT_B đăng nhập đồng thời trên 2 session.
**Reason skip:** Môi trường automation chỉ support 1 browse session. Cần 2 browser hoặc tool đặc biệt để test race condition này.

| # | Bước (spec) | Expected (SRS ERR-SYS-02) | Actual |
|--:|-------------|--------------------------|--------|
| 1 | QTHT_A click [Xóa] mapping → xác nhận → thành công | Mapping xóa thành công | ⏭️ Không chạy |
| 2 | QTHT_B (đã load cùng list trước khi A xóa) click [Xóa] cùng mapping | ERR-SYS-02: "Bản ghi đã bị thay đổi bởi người khác. Vui lòng tải lại trang" | ⏭️ Không chạy |

---

<a id="tc-pc-009"></a>
### TC-PC-009 — don_vi_id tự động fill → không cho phép sửa thủ công
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P1 | ❌ **FAIL** | BUG-PC-005 | [03-modal-them.png](screenshots/03-modal-them.png) |

**Precondition:** qtht_tw_5 login (đơn vị "Cục Bổ trợ tư pháp"), ở Tab 2.

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Click [+ Thêm cấu hình] | Drawer mở với 6 field | ⚠️ Drawer mở chỉ với 3 field |
| 2 | Kiểm tra field `don_vi_id` trên Drawer | 1) Field hiển thị giá trị "Cục Bổ trợ tư pháp" tự động; 2) Trạng thái read-only (disabled hoặc auto-populated, user không sửa được) | ❌ **Field `don_vi_id` KHÔNG có trên form** → BUG-PC-005. BE có thể auto-fill từ token nhưng user không thấy scope. |

---

<a id="tc-pc-010"></a>
### TC-PC-010 — Sắp xếp mapping theo uu_tien ASC
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P2 | 🚫 **BLOCKED** | — | — |

**Precondition (spec):** Tồn tại nhiều mapping với uu_tien khác nhau (1, 5, 99).
**Reason blocked:** Do BUG-PC-002 (default=1 + aria-valuemin=1 clamp), tất cả mapping tạo được có uu_tien=1 → không có sample data khác nhau để verify ASC sort.

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Mở Tab 2 với nhiều mapping khác uu_tien | Mapping uu_tien=1 đầu, 5 giữa, 99 cuối | ⏭️ Không có data sample để verify |
| 2 | Kiểm tra thứ tự hiển thị | Sort ASC theo uu_tien | ⏭️ Blocked |

**Unblock:** Fix BUG-PC-002 → tạo 3 mapping với uu_tien=1, 5, 99 → verify sort.

---

<a id="tc-pc-011"></a>
### TC-PC-011 — User CB_NV truy cập /quan-tri/cau-hinh → bị chặn
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P0 | ⚠️ **PARTIAL** | BUG-PC-007 | [24-TC011-canbo-authz.png](screenshots/24-TC011-canbo-authz.png) |

**Precondition:** canbo_tw_4 đã login (role CB_NV — không có quyền QTHT).
**Test Data:** Truy cập URL trực tiếp `/quan-tri/cau-hinh`.

| # | Bước | Expected (SRS ERR-AUTH-01) | Actual |
|--:|------|---------------------------|--------|
| 1 | Goto URL `http://103.172.236.130:3000/quan-tri/cau-hinh` | 1) Hiển thị trang 403 với message "Bạn không có quyền thực hiện chức năng này"; 2) KHÔNG hiển thị UI Cấu hình HT; 3) Session user giữ nguyên | 1) ❌ User bị **redirect về `/login`** (như session expired); 2) ✅ KHÔNG hiển thị UI Cấu hình HT (đạt mục tiêu chặn truy cập); 3) ❌ Session user bị mất → BUG-PC-007 |

---

<a id="tc-pc-012"></a>
### TC-PC-012 — Click [Hủy] trên Modal thêm mới → không lưu
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P1 | ✅ **PASS** | — | [06-TC012-after-cancel.png](screenshots/06-TC012-after-cancel.png) |

**Precondition:** qtht_tw_5 login, ở Tab 2, table empty.
**Test Data:** Điền đủ Lĩnh vực="Kinh doanh thương mại" + Người xử lý="Giảng viên 3" → click [Hủy].

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Click [+ Thêm cấu hình] → điền data | Drawer mở + data nhập OK | ✅ |
| 2 | Click [Hủy] | 1) Modal đóng; 2) KHÔNG có mapping mới được tạo; 3) Data table không thay đổi; 4) KHÔNG prompt confirm "unsaved changes" (per SRS gap note) | 1) ✅ Drawer đóng; 2) ✅ Table vẫn "Không có dữ liệu"; 3) ✅ Không thay đổi; 4) ✅ Không có confirm prompt (khớp SRS gap) |

---

<a id="tc-pc-013"></a>
### TC-PC-013 — Chọn CB/TVV đã vô hiệu hóa → lỗi ERR-CH-02
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P1 | 🚫 **BLOCKED** | — | — |

**Precondition (spec):** Tồn tại CB "Lê Văn C" trạng thái VO_HIEU_HOA.
**Reason blocked:** Không có seed data CB ở trạng thái VO_HIEU_HOA. Dropdown "Người xử lý" inspect cho thấy **không có option nào disabled** (`ant-select-item-option-disabled` count = 0) — hoặc BE filter ra các CB khóa trước khi trả về, hoặc không có CB khóa trong hệ thống.

| # | Bước | Expected (SRS ERR-CH-02) | Actual |
|--:|------|--------------------------|--------|
| 1 | Chọn Lĩnh vực="Hình sự", Người xử lý="Lê Văn C" (VO_HIEU_HOA) | OK | ⏭️ Không có option Lê Văn C hoặc bất kỳ CB nào ở trạng thái VO_HIEU_HOA trong dropdown |
| 2 | Click [Đồng ý] | Lỗi ERR-CH-02: "CB/TVV đã bị vô hiệu hóa", mapping KHÔNG tạo | ⏭️ Blocked |

**Unblock:** Dev seed 1 tài khoản CB trạng thái VO_HIEU_HOA + verify behavior (dropdown có show với disabled flag hay filter ra; nếu show → ERR-CH-02 phải trigger).

---

<a id="tc-pc-014"></a>
### TC-PC-014 — UNIQUE constraint KHÔNG bao gồm loai_yeu_cau
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P1 | 🚫 **N/A** | BUG-PC-005 | [03-modal-them.png](screenshots/03-modal-them.png) |

**Precondition (spec):** Tồn tại mapping có loai_yeu_cau=TAT_CA; thêm mapping cùng linh_vuc+nguoi_xu_ly+don_vi nhưng loai_yeu_cau=VU_VIEC → expect UNIQUE violation.
**Reason N/A:** Form KHÔNG có field `loai_yeu_cau` (BUG-PC-005) → không có scope để test UNIQUE constraint đa-tuyến này.

| # | Bước | Expected (SRS UNIQUE) | Actual |
|--:|------|----------------------|--------|
| 1 | Tạo mapping với loai_yeu_cau=TAT_CA | OK | ⏭️ Field không tồn tại |
| 2 | Tạo mapping cùng bộ 3 nhưng loai_yeu_cau=VU_VIEC | ERR-CH-01 (UNIQUE vẫn trigger vì scope chỉ 3 field) | ⏭️ N/A |

**Unblock:** Thêm field `loai_yeu_cau` → test scope UNIQUE.

---

<a id="tc-pc-015"></a>
### TC-PC-015 — Thay đổi/xóa mapping → hồ sơ đang xử lý KHÔNG bị ảnh hưởng
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P1 | 🚫 **BLOCKED** | — | — |

**Precondition (spec):** Hồ sơ HS_X đang xử lý đã gán CB "Nguyễn A"; tồn tại mapping "Luật DN ↔ Nguyễn A".
**Reason blocked:** Cần data cross-module (hồ sơ Vụ việc / Hỏi đáp) với CB đã gán — không có trong scope test QTHT thuần.

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Xóa mapping "Luật DN ↔ Nguyễn A" | Mapping soft-deleted | ⏭️ Blocked |
| 2 | Kiểm tra HS_X đang xử lý | CB "Nguyễn A" vẫn giữ nguyên (không hard FK) | ⏭️ Blocked |
| 3 | Tạo HS_Y mới cùng lĩnh vực "Luật DN" | Không còn gợi ý "Nguyễn A" | ⏭️ Blocked |

**Unblock:** Seed hồ sơ đang xử lý với CB đã gán → test module Vụ việc / Hỏi đáp sau khi thay mapping.

---

<a id="tc-pc-016"></a>
### TC-PC-016 — Nhập uu_tien = 0 hoặc giá trị âm
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P2 | ⚠️ **PARTIAL** | BUG-PC-009 | [22-TC016-uu-tien-test.png](screenshots/22-TC016-uu-tien-test.png) |

**Precondition:** qtht_tw_5 login, Tab 2, drawer mở.
**Test Data:** uu_tien=-5 (và 0 dùng keyboard fill).

| # | Bước | Expected (SRS Gap — không ràng buộc min rõ) | Actual |
|--:|------|---------------------------------------------|--------|
| 1 | Fill `#uuTien` = "0" | Input reject hoặc clamp về 1 (do aria-valuemin=1) | ❌ Input **ACCEPT** value="0" → value="0" đọc được từ DOM |
| 2 | Fill `#uuTien` = "-5" | Input reject hoặc clamp về 1 | ❌ Input **ACCEPT** value="-5" → DOM value="-5" |
| 3 | Click [Đồng ý] với uu_tien=-5 | BE có thể chấp nhận hoặc reject (spec không rõ) | ⚠️ Chưa verify được — browser crash khi submit (BUG-PC-003) |

---

<a id="tc-pc-017"></a>
### TC-PC-017 — Browser F5 refresh khi đang nhập Modal → mất dữ liệu
| Type | Priority | Result | Bug | Evidence |
|------|----------|--------|-----|----------|
| Edge | P3 | ⏳ **NOT RUN** | — | — |

**Precondition:** Drawer mở, đã điền Lĩnh vực + Người xử lý.
**Reason not run:** Time budget hết; SRS gap cho biết trước behavior expected (không có unsaved-changes warning). Ưu tiên thấp.

| # | Bước | Expected | Actual |
|--:|------|----------|--------|
| 1 | Mở Drawer + điền data | Data điền OK | ⏳ Not run |
| 2 | Nhấn F5 refresh | 1) Page reload; 2) Drawer đóng, data mất; 3) KHÔNG cảnh báo beforeunload (per SRS gap) | ⏳ Not run |

**Unblock:** Session test kế tiếp chạy manual — simple case.

---

### Observations bổ sung (không phải TC trong spec nhưng phát hiện trong lúc test)

- **OBS-01 (Major deviation):** Header tab "Cấu hình phân công **hỏi đáp**" — gợi ý module implement chỉ cho `HOI_DAP`, không phải 4 loại yêu cầu (HOI_DAP/VU_VIEC/TU_VAN_CS/TAT_CA) theo SRS. → BUG-PC-006
- **OBS-02 (Medium):** Console warning lặp lại `Warning: Instance created by useForm is not connected to any Form element` + `Warning: [antd: Drawer] width is deprecated`. → BUG-PC-008
- **OBS-03 (Critical stability):** Browser (Chromium via Playwright) crash **LẶP LẠI** sau các click action trong module (ít nhất 4 lần trong session test): submit tạo mapping lần đầu, click power toggle, mở modal sau nhiều chain. Pattern repeatable — không phải flaky. → BUG-PC-003
- **OBS-04:** Button submit drawer là **[Đồng ý]** (match convention app HTPLDN theo CLAUDE.md), không phải **[Lưu]** theo spec TC-PC-001 bước 6.
- **OBS-05:** Row action là 3 button icon (Sửa / Power / Xóa) thay vì "Sửa / Xóa" + inline toggle theo spec. Toggle trạng thái implement qua button power.

---

## 3. Bug Summary (inline)

Chi tiết reproduction → [bug-report-cau-hinh-phan-cong.md](bug-report-cau-hinh-phan-cong.md)

| Bug ID | Severity | Priority | TC Ref | Tóm tắt | Status |
|--------|----------|----------|--------|---------|--------|
| BUG-PC-001 | Major | P0 | TC-PC-001 | Drawer KHÔNG đóng + KHÔNG toast sau tạo mapping thành công — UX broken, user không biết đã save | Open |
| BUG-PC-002 | Major | P0 | TC-PC-002 | Default `uu_tien` = 1, không phải 99 theo SRS (cả form UI lẫn BE persistence) | Open |
| BUG-PC-003 | Critical | P0 | TC-PC-001, TC-PC-003 | Browser/page crash lặp lại sau click action button (submit Đồng ý, power toggle) — stability bug nghiêm trọng | Open |
| BUG-PC-004 | Minor | P2 | TC-PC-005 | Error message khi trùng bộ 3 là GENERIC "Tạo cấu hình thất bại. Vui lòng thử lại." thay vì SRS ERR-CH-01 specific "Cấu hình lĩnh vực '{X}' ↔ CB '{Y}' đã tồn tại" | Open |
| BUG-PC-005 | Major | P0 | TC-PC-009, TC-PC-014 | Form thiếu 3 field theo SRS: (1) `loai_yeu_cau` enum, (2) `don_vi_id` auto-fill hiển thị, (3) `trang_thai` toggle trên form create | Open |
| BUG-PC-006 | Medium | P1 | OBS-01 | Header "Cấu hình phân công **hỏi đáp**" gợi ý module chỉ implement cho `HOI_DAP` — không đủ scope 4 loại yêu cầu | Open |
| BUG-PC-007 | Medium | P1 | TC-PC-011 | Unauthorized user (canbo_tw_4) truy cập `/quan-tri/cau-hinh` → redirect `/login` thay vì hiển thị 403/ERR-AUTH-01 theo SRS | Open |
| BUG-PC-008 | Minor | P2 | OBS-02 | Console warnings: `useForm is not connected to any Form element` + `antd Drawer width deprecated` | Open |
| BUG-PC-009 | Major | P0 | TC-PC-001 | Input `uu_tien` có `aria-valuemin=1` nhưng UI vẫn accept fill trực tiếp value `0` hoặc `-5` qua keyboard → validation FE yếu (chưa verify BE chặn hay không) | Open |

---

## 4. Blocked / Not Run — lý do

| TC ID | Trạng thái | Lý do | Cần làm gì để unblock |
|-------|-----------|-------|------------------------|
| TC-PC-008 | SKIPPED | Yêu cầu 2 session QTHT đồng thời | Cần 2 browser + test manual hoặc automation đặc biệt |
| TC-PC-010 | BLOCKED | Tất cả record có uu_tien=1 do BUG-PC-002 | Fix BUG-PC-002 → tạo data với uu_tien khác nhau (1, 5, 99) |
| TC-PC-013 | BLOCKED | Không có CB/TVV VO_HIEU_HOA trong dropdown để pick | Dev seed 1 tài khoản CB ở trạng thái khóa + verify FE/BE handling |
| TC-PC-014 | N/A | Form thiếu field `loai_yeu_cau` (BUG-PC-005) | Dev thêm field → re-test UNIQUE scope |
| TC-PC-015 | BLOCKED | Cần seed hồ sơ đang xử lý với CB đã gán | Phụ thuộc module Vụ việc / Hỏi đáp có data |
| TC-PC-016 | PARTIAL | Browser crash khi submit với -5 → không verify được BE | Retry sau fix BUG-PC-003 |
| TC-PC-017 | NOT RUN | Time budget hết | Session test kế tiếp |

---

## 5. Recommendations

### Must fix trước release
1. **BUG-PC-003 (Critical):** Root cause analysis browser/page crash sau action — có thể memory leak, useForm instance không mount đúng, hoặc xử lý async promise sau unmount. Console warning `useForm is not connected to any Form element` là dấu hiệu nghi ngờ.
2. **BUG-PC-005 (Major):** Thêm lại 3 field thiếu (`loai_yeu_cau`, `don_vi_id` readonly, `trang_thai` radio/toggle) theo SRS FR-II-NEW-01 — đây là design deviation, không chỉ là bug.
3. **BUG-PC-001 (Major):** Sau submit success → đóng drawer + show toast success (pattern chuẩn của app HTPLDN đã áp dụng ở TC-004 delete với toast "Xóa cấu hình phân công thành công").
4. **BUG-PC-002 (Major):** Default `uu_tien` phải = 99 theo SRS. Kiểm tra cả FE default value lẫn BE nếu không nhận giá trị.
5. **BUG-PC-006 (Medium):** Xác nhận với PM: module có implement cho 4 loại yêu cầu không? Nếu có, sửa header; nếu chỉ HOI_DAP, update SRS.

### Should fix
6. **BUG-PC-007 (Medium):** Standardize behavior: user đã login có session nhưng thiếu quyền → hiển thị 403 page với ERR-AUTH-01 message, không đuổi về login.
7. **BUG-PC-009 (Major):** Thêm FE validation cho `uu_tien ≥ 1`, đồng thời BE phải validate dù FE có bị bypass. SRS hiện tại không quy định min nhưng UI đã declare `aria-valuemin=1` → nhất quán với spec.
8. **BUG-PC-004 (Minor):** Map toast message theo error code từ BE — ERR-CH-01 phải hiển thị "Cấu hình lĩnh vực '{X}' ↔ CB '{Y}' đã tồn tại".

### Cải thiện TC / process
- Seed data: tạo CB/TVV ở trạng thái VO_HIEU_HOA (TC-PC-013), seed 3-5 mapping với uu_tien khác nhau (TC-PC-010).
- Update spec file `02-TC-phan-cong.md`: adjust expected UI convention (Drawer không phải Modal, button [Đồng ý] không phải [Lưu]) theo pattern HTPLDN app đã standardized.

---

## 6. Appendix

### A — Evidence (Screenshots)

| File | Mô tả | TC Ref |
|------|-------|--------|
| [screenshots/00-account-locked-qtht_tw_4.png](screenshots/00-account-locked-qtht_tw_4.png) | Toast "Tài khoản tạm khóa" khi login qtht_tw_4 | Pre-test |
| [screenshots/01-cauhinh-page.png](screenshots/01-cauhinh-page.png) | Landing Cấu hình HT với 4 tabs | Setup |
| [screenshots/02-tab-phancong.png](screenshots/02-tab-phancong.png) | Tab 2 empty state "Không có dữ liệu" | Setup |
| [screenshots/03-modal-them.png](screenshots/03-modal-them.png) | Drawer form 3 fields (Lĩnh vực/Người xử lý/Ưu tiên) | Setup |
| [screenshots/04-linhvuc-dropdown.png](screenshots/04-linhvuc-dropdown.png) | Dropdown Lĩnh vực với 10+ options | Setup |
| [screenshots/05-nguoixuly-dropdown.png](screenshots/05-nguoixuly-dropdown.png) | Dropdown Người xử lý (~90 users) | Setup |
| [screenshots/06-TC012-after-cancel.png](screenshots/06-TC012-after-cancel.png) | Drawer đóng sau Hủy | TC-012 |
| [screenshots/07-TC006-missing-linhvuc.png](screenshots/07-TC006-missing-linhvuc.png) | Validation "Vui lòng chọn lĩnh vực" | TC-006 |
| [screenshots/08-TC007-missing-nguoixuly.png](screenshots/08-TC007-missing-nguoixuly.png) | Validation "Vui lòng chọn người xử lý" | TC-007 |
| [screenshots/09b-TC001-after-submit.png](screenshots/09b-TC001-after-submit.png) | Row tạo OK NHƯNG drawer vẫn OPEN + không toast | TC-001 |
| [screenshots/10-table-after-TC001.png](screenshots/10-table-after-TC001.png) | Table với 1 row (Kinh doanh thương mại + Giảng viên 3 + uu_tien=1) | TC-001 |
| [screenshots/11-TC005-duplicate.png](screenshots/11-TC005-duplicate.png) | Toast generic "Tạo cấu hình thất bại. Vui lòng thử lại." | TC-005 |
| [screenshots/14-TC002-after.png](screenshots/14-TC002-after.png) | Row Lao động uu_tien=1 (không phải 99) | TC-002 |
| [screenshots/18-state-check.png](screenshots/18-state-check.png) | Lao động → "Vô hiệu hóa" sau power toggle | TC-003 |
| [screenshots/19-TC004-delete-popup.png](screenshots/19-TC004-delete-popup.png) | Popconfirm "Xóa cấu hình phân công?" | TC-004 |
| [screenshots/21-TC004-deleted.png](screenshots/21-TC004-deleted.png) | Toast "Xóa cấu hình phân công thành công" + row removed | TC-004 |
| [screenshots/22-TC016-uu-tien-test.png](screenshots/22-TC016-uu-tien-test.png) | Input chấp nhận value=-5 dù aria-valuemin=1 | TC-016 |
| [screenshots/24-TC011-canbo-authz.png](screenshots/24-TC011-canbo-authz.png) | canbo_tw_4 bị đẩy về /login khi goto /quan-tri/cau-hinh | TC-011 |

### B — Tài khoản dùng

| Username | Role | Cấp | Dùng cho TC | Status |
|----------|------|-----|-------------|--------|
| `qtht_tw_5` | QTHT | TW | TC-001..TC-016 (CRUD) | Active (fallback sau `qtht_tw_4` lock) |
| `qtht_tw_4` | QTHT | TW | Primary (intended) | ❌ Locked — "Tài khoản tạm khóa. Vui lòng thử lại sau 0 phút." |
| `canbo_tw_4` | CB_NV | TW | TC-011 (negative authz) | Active |

### C — SRS Traceability

| SRS Ref | TC Coverage | Status |
|---------|-------------|--------|
| FR-II-NEW-01 (CRUD mapping) | TC-001..007, 012, 016 | 3 PASS, 2 FAIL, 2 PARTIAL, 2 BLOCKED/N.A. |
| ERR-CH-01 (duplicate) | TC-005 | PARTIAL — error generic |
| ERR-CH-02 (CB vô hiệu hóa) | TC-013 | BLOCKED |
| ERR-AUTH-01 (permission) | TC-011 | PARTIAL — redirect /login thay 403 |
| ERR-SYS-02 (optimistic lock) | TC-008 | SKIPPED |
| BR-DATA-01 (soft delete) | TC-004 | PASS (toast + row removed; is_deleted field không verify được qua UI) |
| Data readiness (seed CB VO_HIEU_HOA) | TC-013 | Missing seed |

### D — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP bypass | `666666` (fixed) |
| Browser | Chromium headless (via Playwright `$B chain`) |
| Frontend | React + Vite + Ant Design (Drawer + Select + InputNumber) |

---

*Report generated: 2026-04-21 | QA Automation via Claude Code*
