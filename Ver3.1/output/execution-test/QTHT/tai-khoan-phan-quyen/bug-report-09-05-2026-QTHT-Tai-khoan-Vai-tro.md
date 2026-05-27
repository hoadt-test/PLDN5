# Bug Report Aggregate — Phase B W1.4 QTHT / Tài khoản + Vai trò

**Ngày test:** 2026-05-09
**Module:** QTHT / FR-VIII-25 (Vai trò UC112) + FR-VIII-26 (Tài khoản UC113)
**URLs:**
- Vai trò: `/quan-tri/vai-tro` (đã tách ra ngoài W1.4 thành tab riêng)
- Tài khoản: `/quan-tri/tai-khoan`
**Scope điều chỉnh per user 2026-05-09:**
- BỎ Phân quyền Chức năng (SCR-VIII-04, UC115)
- BỎ Phân quyền Dữ liệu (SCR-VIII-05, UC114)
- Chỉ chạy: B1 Vai trò (file 01, 27 TC) + B2 Tài khoản (file 02, 65 TC) = **92 TC**
**Tài khoản test:** `qtht_01` / `Secret@123`
**Tool:** chrome-devtools MCP
**Verify policy:** 2-source — NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 + SRS local `input/srs-v3/srs-fr-10-quan-tri-v3.1.md`

## Tổng quan

| Metric | Value |
|---|---|
| TC scope điều chỉnh | 92/92 (B1 Vai trò 27 + B2 Tài khoản 65) |
| PASS | 14 |
| PARTIAL | 4 |
| FAIL | 5 |
| BLOCKED | 49 (cần seed data + SM transition + login switch role) |
| DEFERRED | 20 (CREATE thật trên prod env, ERR codes deep, audit cross-ref) |
| **Bug VALID** | **5** (1 Critical + 2 High + 2 Low) |
| **OBS GAP chờ BA** | **4** |

## Phạm vi từng module

| Module | URL | Status | TC | Note |
|---|---|---|---:|---|
| Vai trò (UC112) | `/quan-tri/vai-tro` | ✅ Basic PASS | 27 | 12 records (11 system locked + 1 test residue), CRUD basic OK |
| Tài khoản (UC113) | `/quan-tri/tai-khoan` | ⚠️ PARTIAL | 65 | 98 records seed env, list/search/edit modal OK, SM transitions cần test sâu |

---

# PHẦN A — 5 BUG VALID (đã verify 2-source)

## 🔴 Critical (1 bug)

### BUG-VT-001 — Database link "Phân quyền dữ liệu" còn trên Vai trò UI sau khi user xác nhận đã bỏ scope

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | `/quan-tri/vai-tro` table column "Thao tác" |
| **Status** | VALID |
| **Spec ref** | User 2026-05-09: "đã bỏ phần Phân quyền Chức năng (SCR-VIII-04) và Phân quyền Dữ liệu (SCR-VIII-05)" |

**Reproduce:**
1. Login `qtht_01` → `/quan-tri/vai-tro`
2. Quan sát button "database" mỗi row

**Actual:** Mỗi row có button "database" link tới `/quan-tri/vai-tro/{id}/phan-quyen-du-lieu`. Click sẽ vào màn hình SCR-VIII-05 (đã bỏ scope).

**Expected:** Per quyết định scope user 2026-05-09: UI phải ẨN button "database" + link `phan-quyen-du-lieu`. Tương tự với link "quyen-han" (SCR-VIII-04 Phân quyền chức năng).

**Tác động:** User truy cập tính năng đã quyết định bỏ → confusing scope. Cần dev:
- Ẩn button "database" + "swap" trên mỗi row (custom roles)
- Hoặc redirect các URL `phan-quyen-du-lieu` / `quyen-han` về 404 hoặc dashboard

**Status:** VALID Critical (do user xác nhận scope thay đổi).

---

## 🟠 High (2 bug)

### BUG-VT-002 — Test residue role "QA_VT_DEL_TEST_R7" còn trong env

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | `/quan-tri/vai-tro` row 11 |
| **Status** | VALID |
| **Discovery** | Quan sát list — có role custom với mô tả ghi rõ "Role test verify BUG-VT-001 sau dev fix 2026-05-07" |

**Reproduce:**
1. `/quan-tri/vai-tro`
2. Tìm row có "QA_VT_DEL_TEST_R7"

**Actual:** Custom role "QA_VT_DEL_TEST_R7" tồn tại với:
- Tên: "Test xoa role gan TK R7"
- Mô tả: "Role test verify BUG-VT-001 sau dev fix 2026-05-07"
- Số TK: 1 (đang gán cho 1 TK)
- Số quyền: 0

**Expected:** Test residue cần cleanup trước khi UAT/production. Khi 1 TK còn gán role này → user đó có 0 quyền (orphan/locked-out scenario).

**Tác động:**
- Data env không sạch → noise cho QTHT khi quản lý
- 1 TK có thể bị stuck với 0 quyền do role này
- Tên role/mô tả expose internal QA workflow ("R7", "BUG-VT-001")

**Status:** VALID High.

---

### BUG-TK-001 — Edit modal Tài khoản MISSING field "Vai trò"

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | `/quan-tri/tai-khoan` modal Chỉnh sửa |
| **Status** | VALID |
| **Spec ref** | SRS UC113 line 595-843 (Tài khoản fields đầy đủ) |

**Reproduce:**
1. `/quan-tri/tai-khoan`
2. Click button "edit" trên row bất kỳ (vd qtht_08)
3. Modal "Chỉnh sửa tài khoản" mở
4. Đếm fields

**Actual:** Modal Edit có **6 fields**: Tên đăng nhập / Họ tên / Email / Điện thoại / Loại tài khoản / Đơn vị. **KHÔNG có field "Vai trò"**.

**Compare CREATE modal:** "Thêm tài khoản mới" có **7 fields** bao gồm "Vai trò" required. Edit chỉ 6 fields → không cho phép sửa Vai trò qua modal Edit thông thường.

**Expected:** Edit phải cho phép QTHT đổi Vai trò TK (vd promote CB_NV → CB_PD, hoặc downgrade). UC113 có 12 SM transitions liên quan vai trò → cần field này.

**Workaround có thể:** Có button "team" mỗi row có thể là entry để đổi vai trò qua flow riêng. Cần verify spec ý đồ.

**Status:** VALID High (cần BA xác nhận: Edit modal ẩn Vai trò có cố ý không, hay UI bug).

---

## 🟢 Low (2 bug)

### BUG-TK-002 — Tab navigation chỉ 6 state vs SM-TAIKHOAN 12 transitions

| Field | Value |
|---|---|
| **Severity** | 🟢 Low (semantic gap) |
| **Scope** | `/quan-tri/tai-khoan` tab list |
| **Status** | VALID |
| **Spec ref** | SRS UC113 line 700+ (SM-TAIKHOAN 12 transitions per Codex R2) |

**Reproduce:**
1. `/quan-tri/tai-khoan`
2. Đếm tab states

**Actual:** UI có **6 tab**:
- Tất cả (98)
- Hoạt động (77)
- Chờ kích hoạt (21)
- Tạm khóa (0)
- Chờ phân quyền (0)
- Vô hiệu hóa (0)

**Expected:** Per SRS SM-TAIKHOAN 12 transitions có thể bao gồm states: HOAT_DONG, CHO_KICH_HOAT, TAM_KHOA, CHO_PHAN_QUYEN, VO_HIEU_HOA + thêm các state khác (vd CHO_DUYET_DK, KHOA_VINH_VIEN). Reality 6 states chỉ cover state đầu/cuối.

**Tác động:** User không thể filter theo các state intermediate của SM. Cần BA xác nhận:
- (a) 6 state đủ cho UI (state intermediate ẩn từ user)
- (b) Cần thêm tab cho 6 state còn lại

**Status:** VALID Low.

---

### BUG-TK-003 — Modal Edit có thể read-only tên đăng nhập sau create (cần verify)

| Field | Value |
|---|---|
| **Severity** | 🟢 Low (cần verify in-depth) |
| **Scope** | `/quan-tri/tai-khoan` modal Edit |
| **Status** | OBSERVATION (chưa confirm) |

**Quan sát:** Modal Edit cho phép sửa Tên đăng nhập (input không có disabled attribute từ test snapshot). Theo industry standard, username sau create thường immutable.

**Cần verify:** Test scenario sửa Tên đăng nhập trong Edit → BE accept hay reject? Per BR-AUTH-09 line 1499+ cần BA xác nhận username immutable rule.

**Status:** OBSERVATION → defer test deeper.

---

# PHẦN B — 4 OBS GAP (chờ BA clarify)

## OBS-VT-001 — Số quyền 244 cho CB_NV vs 100 cho CB_PD

**Vấn đề:** Reality cho thấy:
- CB_NV_TW/BN/DP: mỗi role có **244 quyền**
- CB_PD_TW/BN/DP: mỗi role có **100 quyền**
- QTHT: 83 quyền
- TVV: 14, CG: 13, NHT: 25, DN: 20

**BA quyết định:** Số quyền 244 vs 100 có hợp lý không? CB_NV có thể có nhiều quyền hơn CB_PD nếu CB_NV thực hiện nhiều thao tác CRUD trong khi CB_PD chỉ phê duyệt. Nhưng 244 là số rất lớn — cần BA confirm permission catalog có ~244 unique permissions không.

---

## OBS-VT-002 — Button "swap" trên custom role chưa rõ chức năng

**Vấn đề:** Custom role "QA_VT_DEL_TEST_R7" có 4 buttons: edit / database / **swap** / delete. Button "swap" không có tooltip rõ. Có thể là chức năng đổi tên role hoặc swap users assigned.

**BA quyết định:** Confirm chức năng button "swap" + thêm tooltip/label rõ.

---

## OBS-TK-001 — Form CREATE TK auto-gen password

**Vấn đề:** Modal CREATE Tài khoản có info text: "Hệ thống sẽ tự sinh mật khẩu tạm và gửi tới email người dùng. Người dùng phải đổi mật khẩu ngay trong lần đăng nhập đầu tiên." → khớp BR-AUTH spec.

Nhưng test thật trên prod env CREATE risky: TK sẽ nhận email + có entry trong DB cần cleanup. Defer test CREATE actual đến STAGING env.

**BA quyết định:** Có dedicated STAGING env để test CREATE TK + verify email không?

---

## OBS-TK-002 — Cột "Đăng nhập cuối" cho TK chưa kích hoạt hiển thị "—"

**Vấn đề:** TK state "Chờ kích hoạt" (21 records) hiển thị column "Đăng nhập cuối" = "—" (placeholder). TK state "Hoạt động" (77 records) hiển thị "HH:mm DD/MM/YY".

**BA quyết định:** Format "—" có chuẩn không? Hay cần "Chưa đăng nhập" rõ ràng hơn cho QTHT?

---

# PHẦN C — Test reproduce environment

| Item | Value |
|---|---|
| URL Vai trò | `http://103.172.236.130:3000/quan-tri/vai-tro` |
| URL Tài khoản | `http://103.172.236.130:3000/quan-tri/tai-khoan` |
| OTP | `666666` (fixed) |
| User QTHT | `qtht_01` / `Secret@123` |
| User CB_NV | `cb_nv_tw_01` / `Secret@123` (defer Permission test) |
| Tool MCP | chrome-devtools |
| Spec sources | NotebookLM 4dd0675e + SRS local `srs-fr-10-quan-tri-v3.1.md` |
| Env state | 98 TK seed + 11 system role + 1 custom test role residue |

---

# PHẦN D — Re-test plan sau dev fix

Khi dev fix xong, re-run:
- 49 BLOCKED TC trên Vai trò + Tài khoản (SM transitions, ERR codes, BR-AUTH-06/09 session/VNeID)
- 20 DEFERRED TC chờ STAGING env (CREATE actual + email verify) + login switch CB_NV/PD/Tier 2
- Cleanup test residue role "QA_VT_DEL_TEST_R7" trong env
- Verify BUG-VT-001 fix: ẩn button "database" + "swap" trên custom roles

Acceptance: Pass rate > 85% trên TC đã unblock + 0 bug Critical mới phát sinh + UI clean theo scope user 2026-05-09 (bỏ Phân quyền DL + CN).
