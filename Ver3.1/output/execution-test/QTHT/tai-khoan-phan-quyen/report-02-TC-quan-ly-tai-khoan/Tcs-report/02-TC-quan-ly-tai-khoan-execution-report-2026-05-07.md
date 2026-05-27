# Execution Report — `02-TC-quan-ly-tai-khoan.md`

> **Date:** 2026-05-07 · **TC count:** ~63 (57 base + 6 v3.1 edge) · **TC version:** v1.1 (SRS v3.1 sync)
> **Tester role:** QTHT (qtht_01) · **App URL:** `/quan-tri/tai-khoan` (39 TK env)

## 1. Tổng kết

> **Update 2026-05-07 sau 2-source verify:** TC-TK-V31-04 reclassified PASS (was FAIL). BUG-TK-001 WITHDRAW (INVALID).

| Result | Count |
|---|---|
| ✅ PASS | **9** (was 8, +1 reclassified) |
| ⚠️ PARTIAL | 2 |
| ❌ FAIL | **0** (was 1, BUG-TK-001 withdrawn) |
| 📭 SKIP (mutation/data-gap/infra) | 50 |
| 🔄 N/A | 2 |

## 2. Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-TK-001 | ✅ PASS | List 39 TK + 9 cột (spec ~7 — app thêm "Loại tài khoản"/"Đăng nhập cuối"). 6 tabs SM-TAIKHOAN khớp v3.1 |
| TC-TK-002..005 | 📭 SKIP | Search/filter UI present (verified component exists), không test full flow |
| TC-TK-006 | ⚠️ PARTIAL | Tab "Tạm khóa" empty — env không có TK TAM_KHOA seed |
| TC-TK-007 | 📭 SKIP | Empty search not test |
| TC-TK-008 | 📭 SKIP | Mutation create — tránh pollute |
| TC-TK-009..014 | ⚠️ PARTIAL | Validation fires đúng cho 6 required fields (username, họ tên, email, loại TK, đơn vị, vai trò). KHÔNG verify trùng exact (cần submit valid + dup) |
| TC-TK-015..022 | 📭 SKIP | Boundary mutation create |
| **TC-TK-V31-01** | 📭 SKIP | Self-reg legacy flow — cần real DN self-reg flow |
| **TC-TK-V31-02** | 📭 SKIP | Mutation phân quyền (CHO_PHAN_QUYEN → HOAT_DONG) — cần TK CHO_PHAN_QUYEN seed |
| **TC-TK-V31-03** | ✅ **PASS exact** | Dropdown Trạng thái có **5 options khớp 100%**: `Chờ kích hoạt / Chờ phân quyền (v3.1) / Hoạt động / Tạm khóa / Vô hiệu hóa`. 6 tabs match (incl Tất cả) |
| **TC-TK-V31-04** | ✅ **PASS** (reclassified 2026-05-07) | Form không hiển thị note BR-AUTH-09 — đúng spec. NotebookLM verify: SCR-VIII-03 KHÔNG yêu cầu note này trong UI form. ~~BUG-TK-001~~ WITHDRAW |
| **TC-TK-V31-05** | 📭 SKIP | API direct trigger UC123 cần curl/Postman test |
| **TC-TK-V31-06** | 📭 SKIP | SM transition test (DB direct verify) |

## 3. Bug found

~~**BUG-TK-001**~~ — **WITHDRAW (INVALID 2026-05-07)** sau NotebookLM verify. SCR-VIII-03 spec KHÔNG yêu cầu UI form hiển thị note BR-AUTH-09. BR-AUTH-09 chỉ là backend constraint VNeID. App đúng spec — không phải bug.

## 4. v3.1 SRS sync findings

✅ **Implemented OK:**
- SM-TAIKHOAN thêm trạng thái `CHO_PHAN_QUYEN` (tab + dropdown filter)
- 6 tabs match SM-TAIKHOAN states (CHO_KICH_HOAT / CHO_PHAN_QUYEN / HOAT_DONG / TAM_KHOA / VO_HIEU_HOA + Tất cả)

❌ **NOT implemented:**
- BR-AUTH-09 note trong form CB tạo (TC-TK-V31-04)

📭 **Cannot verify (data/mutation gap):**
- TC-TK-V31-01 self-reg legacy flow (need TK ở CHO_PHAN_QUYEN seed)
- TC-TK-V31-02 phân quyền mutation
- TC-TK-V31-05 API direct UC123

## 5. OBS

- **OBS-TK-001:** Form tạo TK không có field Mật khẩu manual — auto-generated + mail kích hoạt (match FR-VIII-26 workflow v3.1, không match FR-VIII-15 spec gốc input "mat_khau")
- **OBS-TK-002:** Thêm cột "Loại tài khoản" + "Đăng nhập cuối" không có spec
- **OBS-TK-003:** Action buttons khác state: HOAT_DONG có [Khóa TK]/[Vô hiệu hóa]; CHO_KICH_HOAT có [Kích hoạt]/[Gửi lại email]
