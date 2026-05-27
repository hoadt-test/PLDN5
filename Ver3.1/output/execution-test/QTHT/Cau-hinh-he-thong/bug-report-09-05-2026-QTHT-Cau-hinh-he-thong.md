# Bug Report Aggregate — Phase B W1.2 QTHT / Cấu hình hệ thống

**Ngày test:** 2026-05-09
**Module:** QTHT / FR-VIII-10, FR-VIII-29 + FR-II-NEW-01 (deprecated) + Mẫu phản hồi (UC108)
**URL:** `/quan-tri/cau-hinh` (with `?tab={sla|phan-cong|mau-phan-hoi|ngay-le}`)
**Tài khoản test:** `qtht_01` / `Secret@123`
**Tool:** chrome-devtools MCP
**Verify policy:** 2-source — NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 + SRS local `input/srs-v3/srs-fr-10-quan-tri-v3.1.md`

## Tổng quan

| Metric | Value |
|---|---|
| TC chạy (sau bỏ Tab Quy trình HT) | 113/113 |
| PASS | 17 |
| PARTIAL | 5 |
| FAIL | 19 |
| BLOCKED | 53 |
| DEFERRED | 19 |
| **Bug VALID** | **8** (2 Critical + 4 High + 2 Low) |
| **OBS GAP chờ BA** | **3** |

> **Scope update 2026-05-09:** BA confirm bỏ Tab "Quy trình hỗ trợ" khỏi scope. 12 TC của B4 file 04-TC-tab-quy-trinh-ho-tro.md không còn áp dụng. Bug + observation liên quan đã được xóa.

## Phạm vi từng tab

| Tab | Status | TC count | Note |
|---|---|---:|---|
| 1. Thời hạn xử lý (SLA) | ⚠️ PARTIAL | 27 | HOI_DAP default sai BA spec, validation lỏng, 1 cột thừa, valuemax sai |
| 2. Phân công mặc định | 🔴 FAIL | 3 | Tab phải DEPRECATED nhưng vẫn ACTIVE với 5 record CRUD |
| 3. Mẫu phản hồi | ⚠️ READ-only | 41 | qtht_01 chỉ READ consistent Mô hình B Hybrid; full CRUD scope cần CB_NV/PD login |
| 4. Quản lý ngày lễ | ✅ Basic PASS | 22 | 5 record seed match spec; CRUD UI có; edge case BLOCKED data |
| 5. Permission matrix | ⚠️ Partial | 19 | qtht_01 verified; cross-role defer |

---

# PHẦN A — 8 BUG VALID (đã verify 2-source)

## 🔴 Critical (2 bug)

### BUG-CH-002 — Tab "Phân công mặc định" KHÔNG deprecated (vi phạm BA Q11)

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | Tab 2 |
| **Status** | VALID |
| **Spec ref** | BA Q11 quyết định bỏ FR-II-NEW-01 (theo `todo.md` plan + memory `fr10_w1_bug_verify_2026-05-07.md`) |
| **Plan ref** | TC-PC-001/002/003 expect "Tab 2 ẨN/banner sau BA Q11" |

**Reproduce:**
1. `/quan-tri/cau-hinh?tab=phan-cong`
2. Quan sát tab content

**Actual:** Tab ACTIVE với:
- Toolbar "[+ Thêm cấu hình]"
- 5 record seed (Doanh nghiệp / SHTT / Thuế / Đất đai / Lao động) → mapping đến CB Nghiệp vụ TW 01 priority 1
- Mỗi row có 3 buttons: edit / poweroff (toggle) / delete
- Column: Lĩnh vực / Người xử lý / Ưu tiên / Trạng thái / Hành động

**Expected:** Tab phải:
- (a) ẨN hoàn toàn khỏi tab list, hoặc
- (b) Hiển thị banner "Chức năng này đã ngừng phát triển per BA Q11 — vui lòng dùng cấu hình phân công ở SCR-VIII-NEW-01..." + disable mọi CRUD action

**Tác động:**
- QTHT có thể vô tình thay đổi cấu hình deprecated → VV phân công sai
- Vi phạm BA decision Q11
- 5 seed records gây nhiễu nghiệp vụ thực

**Status:** VALID Critical.

---

### BUG-CH-003 — Default HOI_DAP thoi_han = 10 ngày (vi phạm BA spec CAUHINH-09)

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | Tab 1 SLA |
| **Status** | VALID |
| **Spec ref** | SRS line 510-515 + BA chốt CAUHINH-09 (RESOLVED 2026-05-08) HOI_DAP = 5 ngày làm việc |
| **NotebookLM** | "BR-CALC-03 line 5362 viết 15/30 là sai — BA chốt 5 ngày cho HOI_DAP" |

**Reproduce:**
1. `/quan-tri/cau-hinh?tab=sla`
2. Quan sát row HOI_DAP

**Actual:** thoi_han_ngay = **10**

**Expected:** thoi_han_ngay = **5** (BA chốt 2026-05-08)

**Tác động:**
- BR-CALC-03 deadline calc cho HOI_DAP sai gấp 2 lần spec
- DN phản ánh chậm hơn cam kết → SLA bị vi phạm hệ thống

**Workaround:** Đã manually update qua MCP testing → HOI_DAP=5 ✅. Cần fix seed migration / config initial value.

**Status:** VALID Critical.

---

## 🟠 High (4 bug)

### BUG-CH-004 — UI có cột "Hệ số quá hạn" KHÔNG có trong SRS

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | Tab 1 SLA — table column + modal field |
| **Status** | VALID |
| **Spec ref** | SRS line 457-466 FR-VIII-10 inputs (chỉ liệt kê: ma_loai_yeu_cau, thoi_han_ngay, CB1, CB2, gui_email_canh_bao, gui_thong_bao_app) |

**Reproduce:**
1. `/quan-tri/cau-hinh?tab=sla` → quan sát cột table
2. Click "Sửa" bất kỳ row → quan sát modal fields

**Actual:**
- Table có cột "Hệ số quá hạn" với value 2 cho mọi row
- Modal Edit có spinbutton "Hệ số quá hạn" (required, valuemin=1.1, default 2)

**Expected:** Per SRS FR-VIII-10 line 457-466 chỉ có 6 input fields. KHÔNG có `he_so_qua_han`.

**Tác động:** Field thừa → có thể là BR-CALC-03 late penalty multiplier nhưng không được BA approve. Cần BA confirm:
- (a) BR-CALC-03 cần `he_so_qua_han` để tính phạt → update SRS thêm field
- (b) Field thừa → FE/BE remove

**Status:** VALID High (cần BA quyết định scope).

---

### BUG-CH-005 — Validation thoi_han = 0 silent clamp thay vì reject ERR-SLA-01

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | Tab 1 SLA — modal Edit |
| **Status** | VALID |
| **Spec ref** | SRS line 499 ERR-SLA-01 nguyên văn "Thời hạn xử lý phải là số nguyên dương" |

**Reproduce:**
1. Tab 1 → click "Sửa" HOI_DAP
2. Click input "Thời hạn (ngày làm việc)"
3. Ctrl+A → type "0"
4. Click [Đồng ý]

**Actual:** Modal close success. HOI_DAP thoi_han DB = **1** (silent clamp tới valuemin=1). KHÔNG có toast error ERR-SLA-01.

**Expected:** BE reject với toast nguyên văn "Thời hạn xử lý phải là số nguyên dương" (line 499). Modal vẫn mở. Cell highlight đỏ.

**Tác động:** User không biết input bị clamp → có thể save data không như ý. Mất khả năng phân biệt invalid vs valid input.

**Status:** VALID High.

---

### BUG-CH-006 — CB2 valuemax=100 vi phạm spec strict CB2 < 100

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | Tab 1 SLA — modal Edit field "Ngưỡng cảnh báo 2 (%)" |
| **Status** | VALID |
| **Spec ref** | SRS line 463 nguyên văn "CB1 < CB2 < 100" (strict) |

**Reproduce:**
1. Tab 1 → click "Sửa" bất kỳ
2. Quan sát attribute spinbutton "Ngưỡng cảnh báo 2 (%)"

**Actual:** `aria-valuemax="100"` — UI cho phép user set CB2 = 100.

**Expected:** Per SRS line 463: CB2 < 100 strict → valuemax phải = 99 (hoặc submit BE reject khi CB2=100).

**Tác động:** Có thể save CB2 = 100, làm vùng "Quá hạn" (90-100%) thu nhỏ thành (90-100%] → confusing logic.

**Status:** VALID High.

---

### BUG-CH-007 — Toggle Email/TB app DISABLED trong list view

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | Tab 1 SLA — list table inline toggle |
| **Status** | VALID |
| **Spec ref** | SRS SCR-VIII-06 #11/#12 — "Toggle Gửi email / Gửi TB app inline OFF/ON" |
| **TC** | TC-CH-SLA-005, TC-CH-SLA-009 |

**Reproduce:**
1. Tab 1 → quan sát column "Email" và "Thông báo app"
2. Switch component có attribute `disabled`

**Actual:** Cả 2 switch ON, **disabled** cannot toggle inline. Phải vào modal Edit để toggle.

**Expected:** Per SCR-VIII-06 #11/#12 + TC-005/009: Inline toggle work. Click → BE PATCH `gui_email_canh_bao=0`.

**Tác động:** User experience kém. Mỗi lần đổi 1 toggle phải mở modal đầy đủ → 5 click thay vì 1.

**Status:** VALID High (UX gap).

---

## 🟢 Low (2 bug)

### BUG-CH-008 — InputNumber không replace value khi paste/programmatic fill

| Field | Value |
|---|---|
| **Severity** | 🟢 Low (corner case nhưng có thể gây corruption) |
| **Scope** | Toàn bộ Ant InputNumber components (Tab 1 SLA, Tab 5 Ngày lễ, etc.) |
| **Status** | VALID |
| **Discovery** | MCP fill "12" trên input value=10 → DB persist **1012** |

**Reproduce:**
1. Tab 1 → "Sửa" VU_VIEC (thoi_han=10)
2. Programmatically fill input field với value "12" (dùng MCP fill, không click trước)
3. Submit

**Actual:** DB stored **1012** (concatenation 10 + 12). FE display "1012" sau reload.

**Expected:** Replace existing value với "12" → DB stored 12. Hoặc reject input non-numeric pattern.

**Workaround:** Click input → Ctrl+A → type new value. Manual user input (typing) typically OK.

**Tác động:** API integration / paste from clipboard có thể corrupt data. Nếu third-party tool tự động fill, cấu hình SLA/ngày lễ bị sai số mà không có validation hậu kỳ.

**Status:** VALID Low.

---

### BUG-CH-009 — Mẫu phản hồi DP-BNI ghi chú "BUG-NGAY-LE-001 lần 6 still open" leftover

| Field | Value |
|---|---|
| **Severity** | 🟢 Low |
| **Scope** | Tab 5 Ngày lễ — row 17/02/2026 Tết Nguyên đán |
| **Status** | VALID |
| **Discovery** | Quan sát column "Ghi chú" |

**Reproduce:**
1. `/quan-tri/cau-hinh?tab=ngay-le`
2. Row 2 (17/02/2026 Tết Nguyên đán Bính Ngọ)
3. Cột "Ghi chú"

**Actual:** Ghi chú nguyên văn: "Mùng 1 Tết âm lịch — seed via API workaround vì FE BUG-NGAY-LE-001 lần 6 still open"

**Expected:** Ghi chú nghiệp vụ thuần (vd "Mùng 1 Tết âm lịch") — KHÔNG có internal reference tới bug ID + workaround note.

**Tác động:** Không phải bug nghiệp vụ, là **dev/QA leftover note** không nên expose user. Confirm có FE bug FE-NGAY-LE-001 (CRUD ngày lễ qua FE bị lỗi → seed phải dùng API workaround).

**Status:** VALID Low (cosmetic + leak internal info).

---

# PHẦN B — 3 OBS GAP (chờ BA clarify)

## OBS-CH-002 — qtht_01 KHÔNG có [+ Thêm mới] trên Tab Mẫu phản hồi

**Vấn đề:** UI Mẫu phản hồi chỉ hiển thị filter + table + nút search/clear/refresh. KHÔNG có [+ Thêm mới] cho qtht_01. Per Mô hình B Hybrid:
- QTHT: chỉ READ + cấu hình system level
- CB_NV/PD TW/BN/DP: CREATE/UPDATE/DELETE scope theo cấp

Reality match Mô hình B Hybrid. Nhưng TC plan B3 file 41 TC test toàn bộ CRUD scope 4 role × 4 cấp.

**BA quyết định:** TC B3 reorder để chia rõ:
- (a) qtht_01 CHỈ verify READ + filter (4-5 TC)
- (b) Test CRUD scope với CB_NV/PD users (defer login switch — 36-37 TC)

---

## OBS-CH-003 — "Hệ số quá hạn" extra field cần BA xác nhận

**Vấn đề:** Field xuất hiện trong UI table + modal Edit nhưng không có trong SRS line 457-466. Có thể là BR-CALC-03 late penalty multiplier.

**BA quyết định:**
- (a) Update SRS line 457-466 thêm `he_so_qua_han` (số float, default 2, range 1.1-N)
- (b) Field thừa → remove khỏi UI/BE

→ Cross-ref BUG-CH-004.

---

## OBS-CH-004 — Toggle inline disabled vs spec inline OFF/ON

**Vấn đề:** SCR-VIII-06 #11/#12 nói "Toggle Email / TB app inline OFF/ON". Reality: switch disabled trong list, phải vào modal Edit.

**BA quyết định:**
- (a) UI bug → enable inline toggle (BUG-CH-007 fix)
- (b) Spec phải clarify "Toggle visible read-only trong list, click row Sửa để toggle" → update SRS

---

# PHẦN C — Test reproduce environment

| Item | Value |
|---|---|
| URL | `http://103.172.236.130:3000/quan-tri/cau-hinh` |
| Tab params | `?tab={sla|phan-cong|mau-phan-hoi|ngay-le}` |
| OTP | `666666` (fixed) |
| User QTHT | `qtht_01` / `Secret@123` |
| User CB_NV | `cb_nv_tw_01` / `Secret@123` (defer Mô hình B Hybrid scope test) |
| Tool MCP | chrome-devtools |
| Spec sources | NotebookLM 4dd0675e + SRS local `srs-fr-10-quan-tri-v3.1.md` |

---

# PHẦN D — Re-test plan sau dev fix

Khi dev fix xong, re-run:
- 53 BLOCKED TC trên 5 file (sau bỏ Tab Quy trình HT)
- 19 DEFERRED TC chờ login switch CB_NV/PD/Tier 2 cho Tab 3 Mẫu phản hồi (Mô hình B Hybrid 4 role × 4 cấp)
- 22 TC Tab 4 Ngày lễ deep edge case (boundary date conflict, import Excel format error, sao chép năm trước)

Acceptance: Pass rate > 85% trên TC đã unblock + 0 bug Critical mới phát sinh.
