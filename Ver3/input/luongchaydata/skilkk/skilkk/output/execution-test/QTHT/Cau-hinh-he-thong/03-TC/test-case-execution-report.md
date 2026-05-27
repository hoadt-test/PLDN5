# Test Case Execution Report — QTHT · Cấu hình hệ thống · Tab 3 Mẫu phản hồi

| Thông tin | Giá trị |
|-----------|---------|
| **Module** | QTHT — Cấu hình hệ thống — Tab 3 Mẫu phản hồi (FR-II-NEW-02) |
| **TC Folder** | [output/test-cases/QTHT/Cau-hinh-he-thong/](../../../../test-cases/QTHT/Cau-hinh-he-thong/) |
| **Người test** | QA Automation via Claude Code (Chrome DevTools MCP) |
| **Ngày chạy** | 2026-04-21 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Test Method** | UI (Chrome DevTools MCP — primary tool từ 2026-04-21) |
| **Primary Account(s)** | `qtht_tw_5` (Quản trị hệ thống TW — Cục BTTP — Bộ Tư pháp) |
| **Round** | Round 2 (cập nhật sau spec bổ sung TC-MPH-019, focus UI verification + map bug-SRS) |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/00-test-plan-overview.md), [03-TC-mau-phan-hoi.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md), test-strategy §3, §5, §9, §10 |

---

## 1. Tổng quan — Dashboard

### Test Case Status

| Trạng thái | Số lượng | % |
|-----------|---------:|---:|
| **Tổng TC (spec)** | **21** (18 TC-MPH + 1 TC-MPH-019 mới + 2 TC-CHUNG) | 100% |
| 🏃 **TC đã chạy** (Pass + Fail + Partial) | 4 | 19% |
| ✅ **Passed** | 0 | 0% |
| ❌ **Failed** | 3 | 14% |
| ⚠️ **Partial** | 1 | 5% |
| 🚫 **Blocked** | 17 | 81% |
| ⏭️ **Skipped** | 0 | 0% |
| ⏳ **Not Run** | 0 | 0% |

**Tiến độ:** TC đã chạy / Tổng TC = **4 / 21 (19%)**
**Pass Rate** (trên TC đã chạy) = **0% (0/4)**
**P0 Pass Rate** = **0%** (2/7 P0 đã chạy — TC-MPH-001 FAIL, TC-MPH-019 PARTIAL; 5 P0 khác BLOCKED)

### Bugs Found

| Severity | Count |
|----------|------:|
| 🔴 **Critical** | **1** (BUG-MPH-001 — Thiếu button Thêm mẫu) |
| 🟠 Major | 1 (BUG-MPH-002 — Deviation spec: có ô tìm kiếm/filter) |
| 🟡 Medium | 1 (BUG-MPH-003 — Deviation cột bảng vs spec) |
| 🔵 Minor | 0 |
| **Tổng bug** | **3** |

### Timing

| Trường | Giá trị |
|--------|---------|
| Round 1 | 15:27 → 15:45 (UTC+7) ~18 phút — discover 3 bug |
| Round 2 | 16:15 → 16:30 (UTC+7) ~15 phút — run TC-MPH-019 + re-verify + map SRS |
| Browse Status | OK (Chrome DevTools MCP, 0 crash, 0 console error) |

### Verdict: **FAIL — CRITICAL BLOCKER**

> Tab 3 không render button "+ Thêm mẫu phản hồi" khiến 100% luồng CRUD (tạo/sửa/xóa) không thể thực hiện qua UI. **3 FAIL** (TC-MPH-001, 009, 010) + **1 PARTIAL** (TC-MPH-019 verify field-structure: ½ bước verify được → xác nhận 3 deviation, ½ bước Modal field BLOCKED), **17 BLOCKED** cascade từ BUG-MPH-001 + thiếu seed data, **0 PASS**. Round 2 confirm chính xác 3 bug cũ map đúng 3 dòng SRS khác nhau trong [03-TC-mau-phan-hoi.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md): BUG-MPH-001 ↔ L7 (nút hành động), BUG-MPH-002 ↔ L6 (KHÔNG có ô tìm kiếm), BUG-MPH-003 ↔ L21 (cột bảng) + L11-19 (trường dữ liệu). Cần dev fix gấp BUG-MPH-001. Deviation BUG-MPH-002/003 có thể là improvement, cần QA-BA-FE align spec vs UI trước khi chốt Round 3.

---

## 2. Breakdown theo TC File

| # | TC File | Tổng TC | ✅ Pass | ❌ Fail | 🚫 Block | ⚠️ Partial | ⏳ Not Run | Pass Rate | Verdict |
|---|---------|--------:|--------:|--------:|---------:|------------:|------------:|----------:|---------|
| 1 | [03-TC-mau-phan-hoi.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) (TC-MPH-001..019) | 19 | 0 | 3 | 15 | 1 | 0 | 0% | ❌ FAIL |
| 2 | [00-test-plan-overview.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/00-test-plan-overview.md) §5 Cross-cutting (TC-CHUNG-001, 002) | 2 | 0 | 0 | 2 | 0 | 0 | 0% | 🚫 BLOCKED |
| | **TỔNG** | **21** | **0** | **3** | **17** | **1** | **0** | **0%** | ❌ FAIL |

---

## 3. Test Results — Chi tiết từng TC

> Format: 1 bảng/file TC — mỗi TC 1 dòng, mọi thông tin trọng yếu (Tên testcase / Step / Expected / Actual / Result / Bug) inline để scan dọc không cần mở file TC gốc. Reproduction bug chi tiết → xem [bug-report-mau-phan-hoi.md](bug-report-mau-phan-hoi.md).

**Legend Actual:** ✅ match expected · ❌ deviate (có bug) · ⚠️ không verify được · ⏭️ skipped vì blocked · ℹ️ quan sát phụ.

> **Quy tắc map Result ↔ Bug:** ❌ FAIL/⚠️ PARTIAL → bắt buộc Bug ID · ✅ PASS / 🚫 BLOCKED / ⏭️ SKIPPED / ⏳ NOT RUN → Bug = `—`. TC BLOCKED KHÔNG gán bug ID trực tiếp (TC chưa chạy được → chưa có bug riêng); root cause cascade ghi ở §5.

### 3.0 Quan sát ban đầu (baseline — căn cứ BLOCKED hàng loạt)

Sau khi login `qtht_tw_5` + expand sidebar + click **Quản trị hệ thống** → **Cấu hình hệ thống** → tab **Mẫu phản hồi** (URL `?tab=mau-phan-hoi`), quan sát UI Tab 3:

- Heading "Mẫu phản hồi" (h4).
- **Search form (KHÔNG có trong spec):** 1 textbox "Từ khóa" + 3 combobox filter (Lĩnh vực PL / Loại mẫu / Trạng thái) + 3 button (Tìm kiếm / Xóa bộ lọc / Làm mới).
- **Bảng 7 cột (≠ spec 5 cột):** Tên mẫu · Lĩnh vực PL · **Loại** · **Số lần sử dụng** · Trạng thái · **Ngày tạo** · Hành động — data rỗng ("Không có dữ liệu").
- **KHÔNG có button "+ Thêm mẫu phản hồi"** (verify `evaluate_script` full `<main>` — chỉ có 4 button: input-clear-icon, Tìm kiếm, Xóa bộ lọc, Làm mới).
- Console: 0 error, 0 warning. Baseline lặp lại sau reload + re-login + re-navigate (verify lần 2).

**Hệ quả:** Mọi TC phụ thuộc action "Click [+ Thêm mẫu phản hồi]" đều BLOCKED. Bảng rỗng → Sửa/Xóa/Toggle cũng BLOCKED.

Evidence: [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png), [screenshots/02-tab-3-no-add-button-verify.png](screenshots/02-tab-3-no-add-button-verify.png)

### 3.1 File `03-TC-mau-phan-hoi.md`

**Precondition chung:** qtht_tw_5 đã login OK, đang ở Tab 3 "Mẫu phản hồi" (URL `/quan-tri/cau-hinh?tab=mau-phan-hoi`), table empty. Precondition riêng nêu trong cell Step nếu khác.

| TC ID | Tên testcase | Type | Priority | Step | Expected | Actual | Result | Bug | Evidence |
|-------|-------------|------|----------|------|----------|--------|--------|-----|----------|
| TC-MPH-019 | Verify trường thông tin Tab 3 (cột bảng + trường Modal + nút + ô tìm kiếm) khớp SRS | Happy | P0 | 1) Mở Tab 3 → kiểm tra tiêu đề cột bảng danh sách · 2) Kiểm tra nút hành động trên bảng · 3) Click [+ Thêm mẫu phản hồi] → Modal mở · 4) Kiểm tra từng trường Modal (label, kiểu input, required marker) · 5) Kiểm tra nút trên Modal · 6) Kiểm tra có ô tìm kiếm không | **SRS L21** cột bảng: Tên mẫu · Lĩnh vực · Nội dung mẫu · Trạng thái · Hành động (thiếu cột "Loại" theo design) · **SRS L7** nút bảng: `[+ Thêm mẫu phản hồi]` · Modal 5 field (ten_mau text required · linh_vuc_id select required · noi_dung_mau Rich Text required · loai MAU_CAU_HOI/MAU_PHAN_HOI required · trang_thai toggle) · Modal 2 nút: `[Hủy]` + `[Lưu]` · Row action: `[Sửa]` + `[Xóa]` · **SRS L6** KHÔNG có ô tìm kiếm | Step 1 ❌ 7 cột thực tế: Tên mẫu · Lĩnh vực PL · **Loại** · **Số lần sử dụng** · Trạng thái · **Ngày tạo** · Hành động (thiếu "Nội dung mẫu", thêm 3 cột không có trong SRS) → BUG-MPH-003 · Step 2 ❌ KHÔNG có nút `[+ Thêm mẫu phản hồi]` trên bảng (DOM `<main>` chỉ có 3 button toolbar: Tìm kiếm / Xóa bộ lọc / Làm mới) → BUG-MPH-001 · Step 3-5 🚫 BLOCKED — không mở được Modal → không verify được field Modal, nút Modal, nút Sửa/Xóa (row action cũng chưa render do data rỗng) · Step 6 ❌ CÓ ô tìm kiếm "Từ khóa" + 3 dropdown filter (Lĩnh vực PL / Loại mẫu / Trạng thái) + 3 button → BUG-MPH-002 | ⚠️ **PARTIAL** (3/6 step verify FAIL, 3/6 step BLOCKED) | BUG-MPH-001, BUG-MPH-002, BUG-MPH-003 | [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png), [screenshots/03-round2-tab3-ui-verify.png](screenshots/03-round2-tab3-ui-verify.png) |
| TC-MPH-001 | Thêm mới MAU_PHAN_HOI thành công | Happy | P0 | Click [+ Thêm mẫu phản hồi] → nhập ten_mau="Hướng dẫn DN đăng ký KD", chọn linh_vuc_id="Kinh doanh thương mại", nhập noi_dung_mau="<p>Kính gửi Quý DN...</p>", chọn loai=MAU_PHAN_HOI, trang_thai=KICH_HOAT → click [Lưu] | 1) Modal mở với 5 field · 2) Modal đóng sau submit · 3) Mẫu mới xuất hiện trên bảng · 4) Rich Text giữ đúng formatting · 5) AUDIT_LOG ghi CREATE · 6) Toast success | ❌ KHÔNG có button [+ Thêm mẫu phản hồi] trên Tab 3 — verify DOM full `<main>` 3 lần (initial + reload + Round 2 re-login). Bước 1 bất khả thi, không thể khởi tạo luồng CRUD. | ❌ **FAIL** | BUG-MPH-001 | [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png), [screenshots/02-tab-3-no-add-button-verify.png](screenshots/02-tab-3-no-add-button-verify.png) |
| TC-MPH-002 | Thêm mới MAU_CAU_HOI thành công | Happy | P0 | Click [+ Thêm mẫu phản hồi] → nhập ten_mau="Câu hỏi về thuế TNCN", chọn loai=MAU_CAU_HOI, điền đủ các field khác → click [Lưu] | 1) Lưu thành công · 2) Mẫu hiển thị chung 1 bảng cùng MAU_PHAN_HOI | 🚫 Cascade: thiếu button Thêm (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-003 | Sửa nội dung mẫu (Rich Text) | Happy | P0 | Precondition: tồn tại mẫu cần sửa. Click [Sửa] trên dòng mẫu → chỉnh noi_dung_mau thêm `<b>Lưu ý quan trọng</b>` → click [Lưu] | 1) Modal mở prefill dữ liệu cũ · 2) Nội dung cập nhật · 3) Rich Text giữ formatting (bold, italic) · 4) AUDIT_LOG UPDATE với du_lieu_cu + du_lieu_moi | 🚫 Cascade: bảng rỗng (0 row) + không thể tạo mới để có data sửa (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-004 | Xóa mềm mẫu phản hồi | Happy | P0 | Precondition: tồn tại mẫu "Hướng dẫn DN đăng ký KD". Click [Xóa] trên dòng mẫu → Modal xác nhận → click [Xác nhận] | 1) Modal xác nhận hiển thị · 2) Mẫu xóa mềm (is_deleted=1) · 3) Biến mất khỏi danh sách · 4) Toast success · 5) AUDIT_LOG DELETE | 🚫 Cascade: bảng rỗng, không có row để xóa (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-005 | Thêm mẫu với ten_mau trống → ERR-MPH-01 | Negative | P1 | Click [+ Thêm mẫu phản hồi] → bỏ trống ten_mau, nhập noi_dung_mau="Nội dung test" → click [Lưu] | 1) Lỗi ERR-MPH-01 "Tên mẫu là bắt buộc" · 2) Mẫu KHÔNG được tạo | 🚫 Cascade: không mở được Modal Thêm (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-006 | Thêm mẫu với noi_dung_mau trống → ERR-MPH-02 | Negative | P1 | Click [+ Thêm mẫu phản hồi] → nhập ten_mau="Mẫu test", bỏ trống noi_dung_mau → click [Lưu] | 1) Lỗi ERR-MPH-02 "Nội dung mẫu là bắt buộc" · 2) Mẫu KHÔNG được tạo | 🚫 Cascade: không mở được Modal Thêm (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-007 | Thêm mẫu bỏ trống cả ten_mau + noi_dung_mau | Negative | P1 | Click [+ Thêm mẫu phản hồi] → bỏ trống cả ten_mau + noi_dung_mau → click [Lưu] | Hiển thị CẢ ERR-MPH-01 + ERR-MPH-02 cùng lúc · Mẫu KHÔNG được tạo | 🚫 Cascade: không mở được Modal Thêm (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-008 | Thêm 2 mẫu cùng ten_mau (không unique) | Edge | P2 | Precondition: đã có mẫu ten_mau="Hướng dẫn chung". Thêm mẫu mới với ten_mau="Hướng dẫn chung" (trùng), điền đủ field khác → click [Lưu] | 1) Lưu thành công (SRS không định nghĩa unique) · 2) 2 mẫu cùng tên cùng tồn tại | 🚫 Cascade: không tạo được mẫu nào để thử (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-009 | Bảng danh sách cột "Loại" — deviation vs spec 5 cột | Edge | P2 | Mở Tab 3 → kiểm tra header bảng + list cột. Phần "hiển thị chung 1 bảng MAU_CAU_HOI+MAU_PHAN_HOI" cần data nên không verify được trong round này. | Theo spec: 5 cột "Tên mẫu / Lĩnh vực / Nội dung mẫu / Trạng thái / Hành động" (THIẾU cột Loại theo spec design) | ❌ Thực tế 7 cột: Tên mẫu / Lĩnh vực PL / **Loại** / **Số lần sử dụng** / Trạng thái / **Ngày tạo** / Hành động (deviate: CÓ cột Loại + thêm 2 cột mới + không có "Nội dung mẫu") · ℹ️ Phần mixed display không verify do data rỗng | ❌ **FAIL** | BUG-MPH-003 | [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png) |
| TC-MPH-010 | Tab 3 KHÔNG có ô tìm kiếm | Edge | P2 | Mở Tab 3 → quan sát thanh toolbar phía trên bảng. Bước bổ sung: nhập keyword "test-keyword-xyz123" → click Tìm kiếm | 1) KHÔNG có ô search-box / filter trên Tab 3 · 2) SRS không liệt kê thành phần tìm kiếm | ❌ CÓ ô tìm kiếm "Từ khóa" (`<input id="keyword" placeholder="Nhập từ khóa tìm kiếm...">`) + 3 dropdown filter (Lĩnh vực PL / Loại mẫu / Trạng thái) + 3 button (Tìm kiếm / Xóa bộ lọc / Làm mới) · ℹ️ Nhập keyword + submit: URL update `?keyword=test-keyword-xyz123&page=1`, search hoạt động | ❌ **FAIL** | BUG-MPH-002 | [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png), [screenshots/01-search-ui-present.png](screenshots/01-search-ui-present.png) |
| TC-MPH-011 | Nội dung Rich Text cực dài (100.000 ký tự) | Edge | P2 | Click [+ Thêm mẫu phản hồi] → ten_mau="Test max length" → paste noi_dung_mau 100k chars Rich Text → click [Lưu] | Hệ thống chấp nhận HOẶC giới hạn có message rõ ràng (SRS gap — không định nghĩa Max Length) | 🚫 Cascade: không mở được Modal (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-012 | 🔴 Stored XSS qua noi_dung_mau (Rich Text) | Edge 🔴 Security | P0 | Click [+ Thêm mẫu phản hồi] → noi_dung_mau: paste `<img src=x onerror=alert(1)>` + `<a href="javascript:alert(1)">click</a>` + `<iframe src=...>` → click [Lưu] → mở lại mẫu ở module FR-II-07 | Sanitize HTML: strip `onerror`/`javascript:`/`<iframe>`; chặn lưu HOẶC escape khi render | 🚫 Cascade: không mở được editor Rich Text — **SRS Gap G12 chưa verify được**, rủi ro security treo (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-013 | 🔴 Orphan data khi xóa Lĩnh vực PL đang được mẫu tham chiếu | Edge | P1 | Precondition: tồn tại mẫu với linh_vuc_id="Luật DN". Bước: Danh mục dùng chung → xóa mềm "Luật DN" → quay lại Tab 3, kiểm tra mẫu đang dùng "Luật DN" | Kiểm tra cột Lĩnh vực: hiện null / "Đã xóa" / tên cũ? SRS FR-VIII-01 thiếu MAU_PHAN_HOI trong FK-check → Lĩnh vực có thể bị xóa gây orphan | 🚫 Cascade: không tạo được mẫu để thử orphan (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-014 | Sửa mẫu không ảnh hưởng phản hồi đã gửi (Prefill/Copy) | Edge | P1 | Precondition: CB NV đã gửi phản hồi dùng mẫu "Hướng dẫn chung" nội dung V1. Bước: QTHT sửa mẫu V1→V2, lưu → kiểm tra phản hồi CB NV gửi trước | 1) Mẫu cập nhật V2 trên Tab 3 · 2) Phản hồi đã gửi vẫn giữ V1 (mẫu copy string, không FK) | 🚫 Cascade: không có mẫu để sửa + cross-module FR-II-07 ngoài scope (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-015 | Race condition: VO_HIEU_HOA mẫu khi CB NV đang chọn mẫu | Edge | P2 | Precondition: CB NV đang mở popup chọn mẫu, mẫu "Hướng dẫn DN" còn KICH_HOAT. Bước: QTHT toggle mẫu → VO_HIEU_HOA, lưu · CB NV chọn mẫu cùng thời điểm | 1) CB NV prefill/copy thành công (nội dung copy string) · 2) [Gửi phản hồi] lưu OK (BE không kiểm trang_thai lúc gửi) | 🚫 Cascade: cần mẫu tồn tại + session CB NV song song (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-016 | 2 QTHT sửa cùng 1 mẫu → ERR-SYS-02 Optimistic Locking | Edge | P1 | Precondition: QTHT_A, QTHT_B đồng login; cả 2 mở Tab 3. Bước: A sửa noi_dung_mau V1→V2, lưu (OK) · B sửa cùng mẫu V1→V3, lưu (sau A) | 1) A lưu OK (mẫu=V2) · 2) B nhận ERR-SYS-02 "Bản ghi đã bị thay đổi bởi người khác. Vui lòng tải lại trang" (BR-EC-01 check updated_at) | 🚫 Cascade: không có mẫu tồn tại + cần 2 session QTHT song song (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-017 | Toggle trạng thái KICH_HOAT ↔ VO_HIEU_HOA | Happy | P1 | Precondition: tồn tại mẫu "Hướng dẫn chung" KICH_HOAT. Bước: Click [Sửa] → toggle trang_thai = VO_HIEU_HOA → click [Lưu] | 1) Lưu OK · 2) Mẫu vẫn trong danh sách (không xóa) · 3) Không xuất hiện trong popup chọn mẫu CB NV (FR-II-07 filter KICH_HOAT) · 4) AUDIT_LOG UPDATE trang_thai | 🚫 Cascade: bảng rỗng, không có row để sửa (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-MPH-018 | Thêm mẫu bỏ trống linh_vuc_id (bắt buộc) → lỗi | Negative | P1 | Click [+ Thêm mẫu phản hồi] → ten_mau="Test thiếu LV", noi_dung_mau="Nội dung test", bỏ trống linh_vuc_id → click [Lưu] | 1) Validation lỗi "trường Lĩnh vực là bắt buộc" · 2) Mẫu KHÔNG được tạo | 🚫 Cascade: không mở được Modal Thêm (xem §5) | 🚫 **BLOCKED** | — | — |

### 3.1-OBS Observations bổ sung (ngoài spec — Round 2 document hành vi search/filter đang tồn tại trên UI)

> **Mục đích:** Tab 3 đang có search form + 3 filter (BUG-MPH-002 deviation vs SRS L6). Round 2 test kỹ hành vi để cung cấp data cho BA-QA-FE align: nếu accept search → cần TC phủ các behavior này; nếu revert → FE biết những gì phải remove. Các observation **không phải TC trong spec**, chỉ ghi nhận thực tế.

| OBS ID | Quan sát | Bước test | Expected (proposal) | Actual | Note |
|--------|----------|-----------|--------------------|--------|------|
| OBS-01 | Dropdown "Lĩnh vực PL" chứa 3 option **test data lộ production** | Click dropdown Lĩnh vực PL → xem list options | Chỉ hiển thị enum nghiệp vụ: Dân sự, Hình sự, Hành chính, Lao động, Đất đai, Hôn nhân gia đình, Kinh doanh thương mại (7 options) | ❌ Có thêm 3 option test: **"Boundary 1 char"**, **"Boundary 20 chars"**, **"QA R3 required only"** (10 options tổng) — cleanup bug nhẹ, ảnh hưởng UX production | Cần Dev cleanup seed data QA khi deploy production |
| OBS-02 | Filter Lĩnh vực PL submit → URL update query param | Select "Dân sự" → click [Tìm kiếm] | URL chứa filter param dạng readable | ✅ URL: `?tab=mau-phan-hoi&linhVucId=e0c4d7fa-322f-4fe3-8863-c999bfebd051&page=1` — dùng UUID của Lĩnh vực. Filter submit OK, data rỗng (không có mẫu) | Minor UX: UUID không readable, nên cân nhắc dùng slug nếu cần shareable URL |
| OBS-03 | Button [Xóa bộ lọc] reset toàn bộ state | Nhập keyword + select filter → submit → click [Xóa bộ lọc] | URL về `?tab=mau-phan-hoi`, keyword input empty, selection empty | ✅ URL reset `?tab=mau-phan-hoi` (mất `linhVucId`, `page`), `#keyword.value`="", selected items = [] | Hoạt động đúng |
| OBS-04 | Keyword input `maxlength="200"` — FE clamp khi user typing | Focus input → gõ chuỗi 232 char | Input giữ tối đa 200 char | ✅ Input length = 200 (truncate từ 232 → 200) — FE validation OK qua keyboard | ℹ️ Bypass JS `el.value = "A".repeat(250)` vẫn set được 250 char trong DOM (native `maxlength` chỉ chặn user typing, không chặn JS set). Nguy cơ nhỏ: nếu BE không validate, attacker có thể inject >200 char qua API. Cần BE validate độc lập |
| OBS-05 | Tab switch → reset filter/search state | Nhập keyword "abc...200 chars" (chưa submit) → click Tab 1 (SLA) → quay lại Tab 3 | Filter state giữ hoặc reset (SRS không quy định) | ℹ️ Filter state **reset** (keyword empty, URL không có `keyword` query). Nhất quán với SRS §2.5 test-plan overview ("Không có cảnh báo unsaved changes khi chuyển tab → Dữ liệu chưa lưu sẽ mất") | Consistent với TC-CHUNG-002 behavior expected |

Evidence OBS: [screenshots/04-round2-filter-behavior.png](screenshots/04-round2-filter-behavior.png)

### 3.2 Cross-cutting (00-test-plan-overview §5 — áp dụng cho Tab 3)

| TC ID | Tên testcase | Type | Priority | Step | Expected | Actual | Result | Bug | Evidence |
|-------|-------------|------|----------|------|----------|--------|--------|-----|----------|
| TC-CHUNG-001 | Pagination khi < 20 bản ghi | Edge | P2 | Mở Tab 3 → kiểm tra footer bảng pagination với số mẫu hiện có (target: 1-19 mẫu) | Component phân trang hiển thị "Hiển thị 1-N / {total}" HOẶC ẩn khi total < page_size (SRS Gap BR-DATA-07 không định nghĩa UX) | 🚫 Cascade: data rỗng → empty state "Trống" thay bảng body, KHÔNG render pagination. Không verify được edge 1 ≤ total < 20 (xem §5) | 🚫 **BLOCKED** | — | — |
| TC-CHUNG-002 | Browser Back khi đang edit (unsaved changes) | Edge | P2 | Mở Modal Sửa, nhập dữ liệu (chưa Lưu) → nhấn browser Back | 1) Navigate away · 2) Dữ liệu chưa lưu bị mất · 3) KHÔNG có cảnh báo beforeunload (per SRS gap) | 🚫 Cascade: không mở được Modal Sửa/Thêm (xem §5) | 🚫 **BLOCKED** | — | — |

---

## 4. Bug Summary (inline)

| Bug ID | Severity | Priority | TC Ref | Tóm tắt | Status |
|--------|----------|----------|--------|---------|--------|
| [BUG-MPH-001](bug-report-mau-phan-hoi.md#bug-mph-001) | 🔴 Critical | P0 | **TC-MPH-001 (FAIL)**, **TC-MPH-019 (PARTIAL — step 2-5)** · cascade BLOCK: TC-MPH-002..008, 011..018, TC-CHUNG-001/002 | **SRS ref: 03-TC-mau-phan-hoi.md L7** ("Nút hành động: `[+ Thêm mẫu phản hồi]` → mở Modal CRUD. Modal có `[Hủy]` và `[Lưu]`"). Tab 3 không render button này → 100% luồng CRUD không thực hiện được | Open |
| [BUG-MPH-002](bug-report-mau-phan-hoi.md#bug-mph-002) | 🟠 Major | P1 | **TC-MPH-010 (FAIL)**, **TC-MPH-019 step 6 (FAIL)** | **SRS ref: 03-TC-mau-phan-hoi.md L6** ("KHÔNG có ô tìm kiếm") + TC-MPH-010 kết quả mong đợi ("KHÔNG có ô search-box / filter... SRS không liệt kê thành phần tìm kiếm cho tab này"). Thực tế có search + 3 filter + 3 button toolbar → deviation | Open |
| [BUG-MPH-003](bug-report-mau-phan-hoi.md#bug-mph-003) | 🟡 Medium | P2 | **TC-MPH-009 (FAIL)**, **TC-MPH-019 step 1 (FAIL)** | **SRS ref: 03-TC-mau-phan-hoi.md L21** ("cột hiển thị: Tên mẫu / Lĩnh vực / Nội dung mẫu / Trạng thái / Hành động. Thiếu cột 'Loại' trên UI"). Thực tế 7 cột: thêm **Loại** + **Số lần sử dụng** + **Ngày tạo**, thiếu "Nội dung mẫu" — deviate L21 và không match bảng Trường dữ liệu L11-19 (SRS chỉ định nghĩa 5 field, không có "Số lần sử dụng" / "Ngày tạo" là business metric) | Open |

> Reproduction + evidence chi tiết: [bug-report-mau-phan-hoi.md](bug-report-mau-phan-hoi.md).

---

## 5. Blocked / Not Run — lý do

Toàn bộ TC BLOCKED có cùng root cause: **BUG-MPH-001** (thiếu button "+ Thêm mẫu phản hồi"). Unblock bằng cách:

| Cần làm gì | Ai |
|-----------|----|
| FE render button "+ Thêm mẫu phản hồi" hoặc equivalent entry-point mở Modal/Drawer Thêm mẫu | FE Team |
| Seed tối thiểu 3-5 mẫu (1 MAU_CAU_HOI + 2 MAU_PHAN_HOI đa lĩnh vực, 1 VO_HIEU_HOA) để unblock TC-MPH-003/004/009/013/014/015/016/017 + TC-CHUNG-001 | Dev / QA |
| Align spec vs UI cho TC-MPH-010 (có/không ô tìm kiếm) — hoặc update SRS/test plan hoặc remove UI | BA ↔ QA ↔ FE |
| Align spec vs UI cho TC-MPH-009 cột bảng — hoặc accept 7 cột hiện tại hoặc revert về 5 cột | BA ↔ QA ↔ FE |

> **Lưu ý semantics:** TC đầu tiên trực tiếp expose bug thiếu button Thêm là **TC-MPH-001** (đánh **FAIL + BUG-MPH-001**). Các TC bên dưới cùng root cause được đánh **BLOCKED + Bug=`—`** (cascade). Xem Quy tắc Result↔Bug ở §3.

| TC ID | Trạng thái | Lý do cascade / root cause | Cần làm gì để unblock |
|-------|-----------|---------------------------|------------------------|
| TC-MPH-002 | BLOCKED | Cascade từ BUG-MPH-001 (thiếu button Thêm) | Fix BUG-MPH-001 |
| TC-MPH-003, 004, 017 | BLOCKED | Cascade BUG-MPH-001 + bảng rỗng (chưa có mẫu để Sửa/Xóa/Toggle) | Fix BUG-MPH-001 + seed data |
| TC-MPH-005..007, 018 | BLOCKED | Cascade BUG-MPH-001 (không mở được Modal Thêm để test validation) | Fix BUG-MPH-001 |
| TC-MPH-008, 011, 012 | BLOCKED | Cascade BUG-MPH-001 (không tạo được mẫu để test duplicate / max length / XSS) | Fix BUG-MPH-001 |
| TC-MPH-013 | BLOCKED | Cascade BUG-MPH-001 + cần thao tác xóa DM Lĩnh vực cross-module | Fix BUG-MPH-001 + seed + cross-module test |
| TC-MPH-014, 015 | BLOCKED | Cascade BUG-MPH-001 + cần CB NV session (FR-II-07 flow) | Fix BUG-MPH-001 + seed + multi-role |
| TC-MPH-016 | BLOCKED | Cascade BUG-MPH-001 + cần 2 session QTHT song song | Fix BUG-MPH-001 + seed + concurrent session |
| TC-CHUNG-001 | BLOCKED | Bảng rỗng (không render pagination component) | Seed 1-19 mẫu để verify edge pagination |
| TC-CHUNG-002 | BLOCKED | Cascade BUG-MPH-001 (không có Modal Sửa/Thêm để mở) | Fix BUG-MPH-001 |

---

## 6. Chú thích & Quy ước

**Result:** ✅ PASS · ❌ FAIL · 🚫 BLOCKED · ⚠️ PARTIAL · ⏭️ SKIPPED · ⏳ NOT RUN

**Priority:** P0 (bắt buộc) / P1 (quan trọng) / P2 (nên có) / P3 (tùy thời gian)

**Severity bug:** theo [test-strategy §10.2](../../../../test-strategy.md):
- **Critical** — chức năng chính không hoạt động (BUG-MPH-001 block toàn bộ CRUD)
- **Major** — chức năng phụ lỗi hoặc logic sai (BUG-MPH-002 deviation spec)
- **Medium** — tính năng phụ lỗi / deviation không block workflow (BUG-MPH-003)

---

## 7. Recommendations

### Must fix trước release (P0)
1. **BUG-MPH-001 (Critical):** FE thêm button "+ Thêm mẫu phản hồi" (hoặc entry-point Modal/Drawer Thêm mẫu) trên Tab 3. Audit lại route `/quan-tri/cau-hinh?tab=mau-phan-hoi` vs handler/controller để xác nhận whole component vs chỉ render list.
2. **Security follow-up:** Sau khi fix BUG-MPH-001, yêu cầu ưu tiên test TC-MPH-012 (Stored XSS qua Rich Text). Đây là SRS Gap G12 đã flag. Test vector: `<img src=x onerror=alert(1)>`, `<a href="javascript:...">`, `<iframe src=...>`.

### Should fix (P1-P2)
3. **BUG-MPH-002 (Major):** BA quyết định: (a) giữ ô tìm kiếm + update SRS/test plan để phản ánh, hoặc (b) remove search UI để match spec. Option (a) được khuyến nghị (search hữu ích cho danh sách lớn).
4. **BUG-MPH-003 (Medium):** Align cột bảng với spec. Đề xuất giữ 7 cột hiện tại (Loại / Số lần sử dụng / Ngày tạo là giá trị thêm), cập nhật spec + test plan.

### Cải thiện TC / process
- Seed data mẫu (tối thiểu 5-10 mẫu đa lĩnh vực + đa loại + đa trạng thái) phải là **precondition bắt buộc** cho mọi round QA Tab 3. Ghi vào test plan §Precondition.
- Bổ sung TC cho các thành phần đã thấy nhưng spec không liệt kê: filter Lĩnh vực PL, filter Loại mẫu, filter Trạng thái, button Xóa bộ lọc, cột "Số lần sử dụng", cột "Ngày tạo", sorting table (nếu có).
- TC-MPH-012 (XSS) cần nâng Priority lên P0 (security-sensitive), hiện đang Edge/P2.
- **OBS-01 cleanup:** Danh mục Lĩnh vực PL có seed test "Boundary 1 char" / "Boundary 20 chars" / "QA R3 required only" lộ trong production dropdown. Dev cần tạo job cleanup seed data QA trước khi promote staging → prod, hoặc tag các record này bằng flag `is_test_data` để filter ra khỏi select khi env=production.
- **OBS-04 BE validate:** FE `maxlength=200` dễ bypass bằng JS. BE phải validate độc lập (cả keyword search payload lẫn noi_dung_mau max length) để tránh injection.

---

## 8. Appendix

### A — Evidence

| File | Mô tả | TC Ref |
|------|-------|--------|
| [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png) | Round 1: Tab 3 sau login qtht_tw_5 — empty state, không có button Thêm | TC-MPH-001..019, TC-CHUNG-001, BUG-MPH-001/002/003 |
| [screenshots/01-search-ui-present.png](screenshots/01-search-ui-present.png) | Round 1: Search form có keyword "test-keyword-xyz123" + URL update, data rỗng | TC-MPH-010, BUG-MPH-002 |
| [screenshots/02-tab-3-no-add-button-verify.png](screenshots/02-tab-3-no-add-button-verify.png) | Round 1: Verify lần 2 sau re-login + re-navigate — consistent | BUG-MPH-001 |
| [screenshots/03-round2-tab3-ui-verify.png](screenshots/03-round2-tab3-ui-verify.png) | Round 2: Full-page verify lần 3 sau fresh login — confirm 3 deviation (missing button Thêm, extra search+filters, 7 cột bảng ≠ spec 5) | TC-MPH-019, BUG-MPH-001/002/003 |
| [screenshots/04-round2-filter-behavior.png](screenshots/04-round2-filter-behavior.png) | Round 2: Sau tab switch Tab 3 → Tab 2 → Tab 3 — filter state reset về rỗng (keyword empty, URL không query param) | OBS-05 |

### B — Tài khoản dùng

| Username | Role | Cấp | Dùng cho TC |
|----------|------|-----|-------------|
| `qtht_tw_5` | QTHT TW | TW (Cục BTTP — Bộ Tư pháp) | Tất cả TC-MPH (001..018) + TC-CHUNG |

> Theo Permission Matrix §2.4 test plan: Chỉ QTHT có CRUD trên MAU_PHAN_HOI. qtht_tw_5 vào được Tab 3 = quyền access layer PASS (implicit).

### C — SRS Traceability

| SRS Ref | TC Coverage | Status |
|---------|-------------|--------|
| FR-II-NEW-02 (Mẫu phản hồi) | TC-MPH-001..019 | 0/19 PASS, 3/19 FAIL (001/009/010), 1/19 PARTIAL (019), 15/19 BLOCKED |
| ERR-MPH-01 / ERR-MPH-02 | TC-MPH-005, 006, 007 | 3/3 BLOCKED |
| BR-EC-01 (Optimistic Locking) | TC-MPH-016 | BLOCKED |
| BR-DATA-07 (Pagination) | TC-CHUNG-001 | BLOCKED |
| SCR-VIII-06 layout (cột bảng / search) | TC-MPH-009, 010, 019 | 2 FAIL + 1 PARTIAL — 3 deviation xác nhận vs L6, L7, L21 |
| FR-II-NEW-02 field-structure (Trường dữ liệu L11-19 + nút bảng L7 + Modal nút L7) | TC-MPH-019 | PARTIAL — cột+search verify được → FAIL; nút Thêm missing → FAIL; Modal field/nút BLOCKED |
| Permission QTHT-only | Implicit (login qtht_tw_5 + view Tab 3 OK) | PASS (implicit) |

### D — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass tạm thời) |
| Trình duyệt | Chrome DevTools MCP (Chromium 146, headless=false) |
| Stack FE quan sát | React + Ant Design 5 (css-var) |
| Session | sessionStorage key `auth-store` (reload page = logout) |
| Console errors | 0 lỗi trong toàn bộ session test |

---

*Report generated: 2026-04-21 15:45 (UTC+7) | QA Automation via Claude Code (Chrome DevTools MCP)*
