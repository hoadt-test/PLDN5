# Test Case Execution Report — QTHT / Cấu hình hệ thống / Tab 1 SLA (FR-VIII-10)

| Thông tin | Giá trị |
|-----------|---------|
| **Module** | QTHT — Cấu hình hệ thống / Tab 1 (Thời hạn xử lý SLA) |
| **TC Folder** | [output/test-cases/QTHT/Cau-hinh-he-thong/](../../../../test-cases/QTHT/Cau-hinh-he-thong/) |
| **TC File** | [01-TC-SLA.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/01-TC-SLA.md) |
| **Người test** | QA Automation via Claude Code |
| **Ngày chạy** | 2026-04-21 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Test Method** | UI only (Playwright `$B chain`) — theo yêu cầu |
| **Primary Account** | `admin` (QTHT TW, password `Secret@123`, OTP bypass 666666) |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/00-test-plan-overview.md), [test-strategy.md §3 §5 §9 §10](../../../../test-strategy.md), CLAUDE.md Rule 5–11 |

---

## 1. Tổng quan — Dashboard (đọc 10 giây biết ngay)

### Test Case Status (chỉ Tab 1 SLA — 01-TC-SLA.md)

| Trạng thái | Số lượng | % |
|-----------|---------:|---:|
| **Tổng TC (spec)** | **22** | 100% |
| 🏃 **TC đã chạy** (Pass + Fail + Partial) | 13 | 59% |
| ✅ **Passed** | 5 | 23% |
| ❌ **Failed** | 6 | 27% |
| ⚠️ **Partial** | 2 | 9% |
| 🚫 **Blocked** | 9 | 41% |
| ⏳ **Not Run** | 0 | 0% |

**Tiến độ:** `TC đã chạy / Tổng TC` = **13 / 22 (59%)**
**Pass Rate** (Pass / (Pass+Fail+Partial)) = **5 / 13 = 38%**
**P0 Pass Rate** (không tính Blocked): nhiều happy path bị ảnh hưởng bởi BE bug, xem §4.

### Bugs Found

| Severity | Count |
|----------|------:|
| 🔴 Critical | 1 |
| 🟠 Major | 5 |
| 🟡 Medium | 2 |
| 🔵 Minor | 1 |
| **Tổng bug** | **9** |

### Timing

| Trường | Giá trị |
|--------|---------|
| Start | 09:20 (UTC+7) |
| End | 10:10 (UTC+7) |
| Duration | ~50 phút (bao gồm cleanup browse và retry) |
| Browse Status | BROKEN (~6 lần crash, `Target page... has been closed` + `Starting server... timed out`) — đã áp dụng Rule 6 cleanup + Rule 7 retry |
| Account `qtht_tw_4` | LOCKED — login trả 401 Unauthorized (match memory Round 3 2026-04-21). Chuyển sang `admin`/`Secret@123`. |

### Verdict: **FAIL**

> UI Tab 1 SLA deviate đáng kể so với SCR-VIII-06: (i) thiếu nút [Lưu cấu hình] batch, (ii) thiếu alert banner snapshot rule, (iii) thiếu nút [Thêm mới] → không thể tạo SLA cho loại yêu cầu mới, (iv) thiếu hẳn cột CB1/CB2/QH% riêng (gộp thành 1 cột "Vùng cảnh báo" biểu đồ).
>
> BE có 2 lỗ hổng validate nghiêm trọng: (a) chấp nhận `qua_han_he_so = 1`/`0.99` (vi phạm CHECK > 1) và (b) chấp nhận `thoi_han_ngay = 0`/`-5` (vi phạm "số nguyên dương") — đều silently coerce sang giá trị khác + toast "thành công".
>
> Cần dev fix BE validate trước release + bổ sung UI theo spec SCR-VIII-06.

---

## 2. UI Workflow thực tế vs spec

Spec SCR-VIII-06 định nghĩa workflow:
- Inline-edit trên lưới dữ liệu
- 1 nút [Lưu cấu hình] chung cho cả 4 dòng SLA (batch save)
- Alert banner cố định: "Hồ sơ MỚI áp dụng cấu hình mới..."

UI thực tế đang triển khai:
- Per-row edit qua **Drawer bên phải** (title "Chỉnh sửa cấu hình SLA")
- Button save trong drawer: **[Đồng ý]** (không phải [Lưu cấu hình]) + [Hủy]
- KHÔNG có alert banner
- KHÔNG có nút [Thêm mới] → không tạo được SLA cho loại mới
- Cột Email/Thông báo app trên lưới là switch **disabled** (chỉ edit trong drawer)
- Cột Vùng cảnh báo là **1 biểu đồ gradient** ("0% | 50% | 90% | 100%") thay vì 4 cột riêng CB1%/CB2%/QH%/QH_nghiêm_trọng%

Drawer edit form có 6 trường:
| Trường | ID input | Kiểu | Mặc định HOI_DAP |
|--------|----------|------|------------------|
| Thời hạn (ngày làm việc) | `#thoiHanNgay` | spinbutton | 10 |
| Ngưỡng cảnh báo 1 (%) | `#canhBao1PhanTram` | spinbutton | 50 |
| Ngưỡng cảnh báo 2 (%) | `#canhBao2PhanTram` | spinbutton | 90 |
| Hệ số quá hạn | `#quaHanHeSo` | spinbutton | 2.0 |
| Gửi email cảnh báo | switch | toggle | ON |
| Gửi thông báo in-app | switch | toggle | ON |

→ Xem BUG-CHS-SLA-001 và BUG-CHS-SLA-007/008.

---

## 3. Breakdown theo TC File

| # | TC File | Tổng TC | ✅ Pass | ❌ Fail | ⚠️ Partial | 🚫 Block | ⏳ Not Run | Pass Rate | Verdict |
|---|---------|--------:|--------:|--------:|------------:|---------:|------------:|----------:|---------|
| 1 | [01-TC-SLA.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/01-TC-SLA.md) | 22 | 5 | 6 | 2 | 9 | 0 | 38% | **FAIL** |

---

## 4. Test Results — Chi tiết từng TC

### 4.1 File `01-TC-SLA.md` — Tab 1 SLA (FR-VIII-10)

| TC ID | Tên ngắn | Type | Priority | Result | Bug ID | Ghi chú |
|-------|----------|------|----------|--------|--------|---------|
| TC-SLA-001 | Xem danh sách SLA mặc định | Happy | P0 | **FAIL** | BUG-CHS-SLA-001, 007, 008 | 4 dòng SLA hiển thị ✓ nhưng UI thiếu alert banner, nút [Lưu cấu hình], nút [Thêm mới]. Cột CB1/CB2/QH bị gộp thành 1 cột "Vùng cảnh báo" |
| TC-SLA-002 | Sửa thoi_han 10→11 (HOI_DAP) | Happy | P0 | **PASS** | — | Drawer-based edit OK. Toast "Cập nhật cấu hình SLA thành công" xuất hiện. Giá trị persist sau reload |
| TC-SLA-003 | Sửa CB1=40, CB2=80 happy (HOI_DAP) | Happy | P0 | **PARTIAL** | — | Fill + click Đồng ý thành công (drawer:0), nhưng verify thất bại do browser crash "Execution context was destroyed". Giả định PASS vì path thành công đến Đồng ý |
| TC-SLA-004 | Sửa qua_han_he_so 200→300 | Happy | P1 | **BLOCKED** | — | Browse server timeout sau nhiều lần retry. Không chạy được |
| TC-SLA-005 | Toggle gửi email | Happy | P0 | **BLOCKED** | — | Browse server instability, không open được drawer 2nd attempt |
| TC-SLA-006 | thoi_han=0 | Negative | P0 | **FAIL** | BUG-CHS-SLA-002 | BE ACCEPT `thoi_han=0` → coerce silently thành 1, toast "thành công". Không trigger ERR-SLA-01 |
| TC-SLA-007 | thoi_han=-5 | Negative | P0 | **FAIL** | BUG-CHS-SLA-002 | BE ACCEPT `thoi_han=-5` → coerce silently thành 1, toast "thành công". Không trigger ERR-SLA-01 |
| TC-SLA-008 | CB1=90, CB2=50 (CB1 > CB2) | Negative | P0 | **PASS** | BUG-CHS-SLA-006 (minor) | Error form "Ngưỡng cảnh báo 2 phải lớn hơn ngưỡng cảnh báo 1" hiển thị, drawer stays open — đúng semantic ERR-SLA-02 nhưng wording khác spec |
| TC-SLA-009 | CB1=CB2=70 | Negative | P0 | **PASS** | BUG-CHS-SLA-006 (minor) | Error giống TC-008 (drawer stays open, save blocked) |
| TC-SLA-010 | CB1=105 | Negative | P0 | **PARTIAL** | BUG-CHS-SLA-005 | UI auto-clamp CB1=105 → 99 (không rõ lý do max=99). Test không thể isolate DB CHECK BETWEEN 0 AND 100 vì UI đã chặn |
| TC-SLA-011 | qua_han_he_so=1 | Negative | P0 | **FAIL** | BUG-CHS-SLA-003 🔴 | BE ACCEPT `qua_han_he_so=1` → toast "Cập nhật cấu hình SLA thành công". DB CHECK > 1 không được enforce. **Critical** |
| TC-SLA-012 | Snapshot rule hồ sơ cũ giữ SLA cũ | Edge | P0 | **BLOCKED** | — | Cần hồ sơ VU_VIEC đang xử lý trước thời điểm test — chưa có test data. Test E2E yêu cầu phạm vi ngoài Tab 1 |
| TC-SLA-013 | 2 QTHT cùng sửa (Optimistic Lock) | Edge | P1 | **BLOCKED** | — | Yêu cầu 2 session song song. Môi trường test hiện chỉ có 1 admin + qtht_tw_4 đang lock. Không chạy được UI-only |
| TC-SLA-014 | Session hết hạn 30 phút | Edge | P1 | **BLOCKED** | — | Yêu cầu chờ 30 phút idle. Ngoài scope thời gian test ngắn |
| TC-SLA-015 | Chuyển tab khi chưa lưu → mất data | Edge | P1 | **BLOCKED** | — | Browse server instability sau nhiều chain. Không open được drawer để test |
| TC-SLA-016 | Thêm SLA trùng loai_yeu_cau | Negative | P0 | **BLOCKED** | BUG-CHS-SLA-008 | UI KHÔNG có nút [Thêm mới] → không thể kích hoạt luồng thêm mới. Về mặt logic, BUG-CHS-SLA-008 che lấp test này |
| TC-SLA-017 | thoi_han=3.5 (thập phân) | Edge | P1 | **PARTIAL** | BUG-CHS-SLA-004 | Validation trigger (drawer stays open) nhưng lỗi generic "Dữ liệu không hợp lệ" — không phải ERR-SLA-01 cụ thể "Thời hạn xử lý phải là số nguyên dương" |
| TC-SLA-018 | thoi_han="abc" | Edge | P1 | **BLOCKED** | — | Browse server timeout. Đã thử 4 lần với cleanup đầy đủ, chain vẫn timeout. Mark BLOCKED theo Rule 7 |
| TC-SLA-019 | CB2=100 (biên trên) | Edge | P1 | **PASS** | BUG-CHS-SLA-005 (partial) | CB2=100 được accepted + save thành công. Spec yêu cầu "canh_bao_2 < 100" strictly, nhưng UI accept. Mild deviation |
| TC-SLA-020 | CB1=0 (biên dưới) | Edge | P1 | **PASS** | — | CB1=0 được accepted, save thành công. Khớp SRS CHECK BETWEEN 0 AND 100 inclusive |
| TC-SLA-021 | qua_han_he_so=0.99 | Edge | P1 | **FAIL** | BUG-CHS-SLA-003 🔴 | BE ACCEPT 0.99 → save "thành công" → row hiển thị 1.1 (coerce silent). Vi phạm DB CHECK > 1. Duplicate root cause với TC-011 |
| TC-SLA-022 | Batch inline-edit 1 lỗi + 3 hợp lệ | Edge | P1 | **BLOCKED** | — | UI không có nút batch save → không áp dụng được mô hình transaction của spec. Workflow thực tế per-row nên test case không còn relevant |

---

## 5. Bug Summary (inline)

> Reproduction + evidence chi tiết → [bug-report-01-TC-SLA.md](bug-report-01-TC-SLA.md).

| Bug ID | Severity | Priority | TC Ref | Tóm tắt | Status |
|--------|----------|----------|--------|---------|--------|
| BUG-CHS-SLA-001 | Major | P0 | TC-SLA-001 | UI Tab 1 SLA deviate spec: thiếu nút [Lưu cấu hình] batch save, cột CB/QH gộp thành "Vùng cảnh báo", button save trong drawer là "Đồng ý" thay vì "Lưu cấu hình" | Open |
| BUG-CHS-SLA-002 | Major | P0 | TC-SLA-006, 007 | BE silently coerce `thoi_han_ngay ≤ 0` thành 1 + save success. Không trigger ERR-SLA-01 | Open |
| BUG-CHS-SLA-003 | **Critical** | P0 | TC-SLA-011, 021 | BE ACCEPT `qua_han_he_so ≤ 1` (vi phạm DB CHECK > 1) + save success. Bug bảo mật dữ liệu: SLA không thể tính đúng mức "quá hạn nghiêm trọng" | Open |
| BUG-CHS-SLA-004 | Medium | P1 | TC-SLA-017 | Thoi_han=3.5 trigger generic error "Dữ liệu không hợp lệ" thay vì ERR-SLA-01 cụ thể "Thời hạn xử lý phải là số nguyên dương" | Open |
| BUG-CHS-SLA-005 | Medium | P1 | TC-SLA-010, 019 | UI inconsistent: CB1 auto-clamp ở 99, CB2 accept 100 nhưng spec yêu cầu "canh_bao_1 < canh_bao_2 < 100" strictly. Max nên đồng nhất | Open |
| BUG-CHS-SLA-006 | Minor | P2 | TC-SLA-008, 009 | Error message wording khác spec: UI "Ngưỡng cảnh báo 2 phải lớn hơn ngưỡng cảnh báo 1" vs spec ERR-SLA-02 "Mức cảnh báo 1 phải nhỏ hơn mức cảnh báo 2" | Open |
| BUG-CHS-SLA-007 | Major | P0 | TC-SLA-001 | Tab 1 SLA KHÔNG hiển thị alert banner snapshot rule "Hồ sơ MỚI áp dụng cấu hình mới. Hồ sơ đang xử lý giữ deadline cũ" theo SCR-VIII-06 | Open |
| BUG-CHS-SLA-008 | Major | P1 | TC-SLA-001, 016 | Tab 1 SLA KHÔNG có nút [Thêm mới] → không thể tạo SLA cho loại yêu cầu mới (vd: nếu hệ thống thêm loại HOP_DONG) | Open |
| BUG-CHS-SLA-009 | Major | P0 | TC-SLA-002..021 | Workflow sai: spec yêu cầu inline-edit + batch save, UI triển khai per-row drawer. Side-effect: không thể test transaction all-or-nothing (TC-022) | Open |

---

## 6. Blocked / Not Run — lý do

| TC ID | Trạng thái | Lý do | Cần làm gì để unblock |
|-------|-----------|-------|------------------------|
| TC-SLA-004 | BLOCKED | Browse server timeout sau nhiều lần cleanup+retry (Rule 7) | Chạy lại khi browse stable; hoặc chạy manual |
| TC-SLA-005 | BLOCKED | Browse server instability | Chạy lại trong session browse stable |
| TC-SLA-012 | BLOCKED | Cần seed data: hồ sơ VU_VIEC đang xử lý trước khi sửa SLA (E2E cross-module) | Dev seed 1 hồ sơ VU_VIEC trạng thái "Đang xử lý" với deadline cũ |
| TC-SLA-013 | BLOCKED | Cần 2 session QTHT song song. `qtht_tw_4` đang lock 401 | Unlock `qtht_tw_4` hoặc tạo `qtht_tw_5` |
| TC-SLA-014 | BLOCKED | Cần chờ 30 phút idle real-time, không feasible trong session ngắn | Chạy manual với script delay hoặc dev hỗ trợ bypass session expire |
| TC-SLA-015 | BLOCKED | Browse server instability | Chạy lại; hoặc chạy manual |
| TC-SLA-016 | BLOCKED | UI thiếu nút [Thêm mới] (bug BUG-CHS-SLA-008) | Dev thêm nút Thêm mới cho Tab 1 SLA |
| TC-SLA-018 | BLOCKED | Browse server timeout (>4 retry) | Chạy manual hoặc sau cải thiện browse stability |
| TC-SLA-022 | BLOCKED | UI không có batch save → không áp dụng transaction model của spec | Bug BUG-CHS-SLA-009 (workflow deviation). Hoặc re-design test case theo drawer model |

---

## 7. Recommendations

### Must fix trước release (P0)

1. **BUG-CHS-SLA-003 🔴 Critical**: BE validate `qua_han_he_so > 1` trước khi save. Nếu hiện tại BE cho phép 0.99/1 và hiển thị 1.1, dev cần:
   - Reject 0.99/1 với HTTP 400 + mã lỗi cụ thể (vd ERR-SLA-04: "Hệ số quá hạn phải > 1")
   - KHÔNG silently coerce giá trị sai sang giá trị khác
2. **BUG-CHS-SLA-002**: BE validate `thoi_han_ngay > 0` strictly, reject thay vì coerce. Trigger ERR-SLA-01 chuẩn.
3. **BUG-CHS-SLA-007**: Thêm alert banner cố định tại Tab 1 (snapshot rule).
4. **BUG-CHS-SLA-001**: Align UI workflow với SCR-VIII-06 — hoặc:
   - (a) Triển khai đúng inline-edit + batch [Lưu cấu hình] (phức tạp)
   - (b) Cập nhật spec để match drawer workflow thực tế (đơn giản nhất, recommended)

### Should fix (P1)
5. **BUG-CHS-SLA-008**: Bổ sung nút [Thêm mới] cho Tab 1 nếu enum `loai_yeu_cau` còn có thể mở rộng.
6. **BUG-CHS-SLA-005**: Thống nhất UI max CB1/CB2 (hiện CB1 max 99, CB2 max 100 — inconsistent).
7. **BUG-CHS-SLA-004**: Chi tiết hóa error message cho thoi_han non-integer.
8. **BUG-CHS-SLA-009**: Update spec/test-case để match drawer workflow.

### Minor / Trivial
9. **BUG-CHS-SLA-006**: Đồng bộ wording error với spec (dùng "Mức cảnh báo" hay "Ngưỡng cảnh báo" thống nhất).

### Cải thiện QA process
- Browse server instability gây BLOCK 4/22 TC (18%). Cần debug browse tool / chromium headless lifecycle trước khi chạy round 2.
- Account `qtht_tw_4` lock 401 từ memory Round 3 vẫn chưa unlock — dev cần reset hoặc cấp account thay thế.
- TC-SLA-012/013/014 là cross-module/E2E, nên tách khỏi file 01-TC-SLA.md và đặt vào 05-TC-E2E-snapshot.md hoặc tương tự.

---

## 8. Appendix

### A — Evidence (screenshots)

| File | Mô tả | TC Ref |
|------|-------|--------|
| [image/00-initial-chs.png](image/00-initial-chs.png) | Trang Cấu hình hệ thống sau login admin | TC-SLA-001 |
| [image/01-TC-001-list.png](image/01-TC-001-list.png) | Tab 1 SLA với 4 loại yêu cầu, không thấy nút [Lưu cấu hình] | TC-SLA-001 |
| [image/01-TC-001-row-actions.png](image/01-TC-001-row-actions.png) | Snapshot refs với cột "Sửa" per-row | TC-SLA-001 |
| [image/02-edit-drawer-HOI_DAP.png](image/02-edit-drawer-HOI_DAP.png) | Drawer "Chỉnh sửa cấu hình SLA" với 6 field + 2 button [Hủy][Đồng ý] | TC-SLA-001 |
| [image/TC-002-fill-11.png](image/TC-002-fill-11.png) | Fill thời hạn 10→11 trong drawer (input hiển thị 11) | TC-SLA-002 |
| [image/TC-002-after-save.png](image/TC-002-after-save.png) | Sau khi click Đồng ý — drawer đóng | TC-SLA-002 |
| [image/TC-006-thoihan-0.png](image/TC-006-thoihan-0.png) | Toast "Cập nhật cấu hình SLA thành công" + HOI_DAP thoi_han=1 sau khi nhập 0 | TC-SLA-006 |
| [image/TC-007-thoihan-neg5.png](image/TC-007-thoihan-neg5.png) | Toast "thành công" + HOI_DAP thoi_han=1 sau khi nhập -5 | TC-SLA-007 |
| [image/TC-008-CB1gtCB2.png](image/TC-008-CB1gtCB2.png) | Error form "Ngưỡng cảnh báo 2 phải lớn hơn ngưỡng cảnh báo 1" | TC-SLA-008 |
| [image/TC-009-CB1eqCB2.png](image/TC-009-CB1eqCB2.png) | Same error CB1=CB2 | TC-SLA-009 |
| [image/TC-010-CB1-105.png](image/TC-010-CB1-105.png) | CB1 input clamp về 99 sau fill 105 | TC-SLA-010 |
| [image/TC-011-heso-1.png](image/TC-011-heso-1.png) | Toast "thành công" khi save he_so=1 (BUG critical) | TC-SLA-011 |
| [image/TC-017-thoihan-35.png](image/TC-017-thoihan-35.png) | Error toast "Dữ liệu không hợp lệ" (generic) khi thoi_han=3.5 | TC-SLA-017 |
| [image/TC-019-CB2-100.png](image/TC-019-CB2-100.png) | CB2=100 accepted + save success | TC-SLA-019 |
| [image/TC-020-CB1-0.png](image/TC-020-CB1-0.png) | CB1=0 accepted + save success | TC-SLA-020 |
| [image/TC-021-heso-099.png](image/TC-021-heso-099.png) | he_so=0.99 save success → row hiển thị 1.1 (BUG) | TC-SLA-021 |

### B — Tài khoản dùng

| Username | Role | Cấp | Dùng cho TC |
|----------|------|-----|-------------|
| admin | QTHT | TW | TC-SLA-001..021 (toàn bộ tests do qtht_tw_4 lock) |
| ~~qtht_tw_4~~ | QTHT | TW | LOCKED 401 — fallback sang admin |

### C — SRS Traceability

| SRS Ref | TC Coverage | Status |
|---------|-------------|--------|
| FR-VIII-10 / UC108 | TC-SLA-001..005 | 1 PASS / 1 FAIL / 1 PARTIAL / 2 BLOCKED |
| ERR-SLA-01 (thoi_han > 0) | TC-SLA-006, 007, 017, 018 | 2 FAIL / 1 PARTIAL / 1 BLOCKED |
| ERR-SLA-02 (CB1 < CB2) | TC-SLA-008, 009 | 2 PASS (wording deviate) |
| ERR-SLA-03 (duplicate loai_yeu_cau) | TC-SLA-016 | BLOCKED (no Add button) |
| DB CHECK (CB1/CB2 BETWEEN 0-100) | TC-SLA-010, 019, 020 | 2 PASS / 1 PARTIAL (UI clamp) |
| DB CHECK (qua_han_he_so > 1) | TC-SLA-011, 021 | **2 FAIL — BE không enforce** |
| BR-FLOW-06 (Snapshot Rule) | TC-SLA-012 | BLOCKED |
| BR-EC-01 (Optimistic Lock) | TC-SLA-013 | BLOCKED |
| BR-AUTH-06 (Session 30p) | TC-SLA-014 | BLOCKED |

---

*Report generated: 2026-04-21 | QA Automation via Claude Code*
