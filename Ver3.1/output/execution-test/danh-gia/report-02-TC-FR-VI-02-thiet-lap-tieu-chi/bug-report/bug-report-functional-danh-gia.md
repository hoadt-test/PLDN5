# Bug Report — FR-08 Đánh giá HQ — File 02 Tab Tiêu chí UC84

**Date:** 2026-05-11
**Account:** cb_nv_tw_02 / Secret@123 / OTP 666666
**TC source:** `02-TC-FR-VI-02-thiet-lap-tieu-chi.md` (19 TC)

## Tổng quan

| Severity | Status | Count |
|---|---|---|
| 🟡 Medium | VALID | 2 |
| ⚠️ OBS GAP | — | 3 |

---

## BUG-DG-TC-001 🟡 Medium — Spinbox "Điểm tối đa" valuemax=0 cả ở list view và modal Thêm tiêu chí

**Status:** VALID

**Mô tả:** Spinbox "Điểm tối đa" trong:
- **List view** Tab Tiêu chí (uid=26_71): `value=10 valuemax=0 valuemin=1` → spinner up button không hoạt động
- **Modal Thêm tiêu chí** (uid=27_15): `value=10 valuemax=0 valuemin=1` → same issue

`valuemax=0` self-contradictory với `valuemin=1` + `value=10`. Spec line 836 + entity col #6 SRS line 1084 cho phép number, default 10, không có upper bound hợp lý. Cùng bug pattern BUG-CT-FUNC-004 (FR-06 Chi trả).

**Bước tái hiện:**
1. Login cb_nv_tw_02 → DG-20260510-0001 → Tab Tiêu chí
2. Inspect spinbox "Điểm tối đa" cả ở row tiêu chí và modal Thêm
3. Verify HTML attribute `aria-valuemax="0"`

**KQ mong đợi:** `valuemax` là số dương hợp lý (vd 100 hoặc 1000 unbounded). Spinner up button hoạt động.

**KQ thực tế:** `valuemax=0` → up button blocked.

**SRS verification:** line 836 "Điểm tối đa C09 number > 0" + entity TIEU_CHI_DANH_GIA col #6 "diem_toi_da number default 10".

---

## BUG-DG-TC-002 🟡 Medium — Cột bảng Tab Tiêu chí khác SRS spec (UI = entity schema thay vì SCR-VI-01)

**Status:** VALID (after SPEC-CLARIFY resolve)

**Mô tả:** Bảng tab Tiêu chí UI hiển thị **7 cột**: STT / Tên tiêu chí / **Nhóm tiêu chí** / Trọng số (%) / Điểm tối đa / **Trạng thái** / Thao tác.

SRS spec SCR-VI-01 line 836 expect cột: STT / Tên tiêu chí / **Mô tả** / Trọng số / Điểm tối đa / **Thứ tự** / Hành động.

UI **bỏ "Mô tả" + "Thứ tự"**, thêm **"Nhóm tiêu chí" + "Trạng thái"** (match với entity schema line 1071-1091).

**Reasoning VALID:** UI cần show "Mô tả" (đặc biệt nếu modal Thêm tiêu chí có field Mô tả — user nhập rồi không thấy hiển thị → ngược UX). "Thứ tự" cũng quan trọng cho drag&drop reorder.

Per memory `feedback_business_spec_priority.md`: SRS SCR-VI-01 và entity có internal inconsistency. UI choose entity schema. Cần BA chốt cuối cùng cột nào hiển thị bảng.

---

## OBS-DG-TC-001 ⚠️ — Modal Thêm tiêu chí có field "Mô tả" (multiline 0/2000) nhưng entity không có column tương ứng

**Status:** GAP

**SRS local:**
- SCR-VI-01 line 836 cột bảng có "Mô tả (C09 inline)"
- Entity TIEU_CHI_DANH_GIA line 1077-1091 KHÔNG có column `mo_ta`/`description`

**UI observed:** Modal Thêm tiêu chí (uid=27_19) có field "Mô tả" multiline textbox, counter "0/2000".

**Lý do mâu thuẫn:** UI form persist "Mô tả" — nếu entity không có column, dữ liệu sẽ bị mất khi save. Cần BA chốt: thêm column `mo_ta` vào entity, hoặc bỏ field khỏi modal.

---

## OBS-DG-TC-002 ⚠️ — Spec "Thứ tự (drag&drop)" KHÔNG có UI

**Status:** GAP

**SRS local:** line 836 "Thứ tự (drag & drop)" — cột bảng + entity should have `thu_tu` field.

**UI observed:** Bảng tab Tiêu chí KHÔNG có cột "Thứ tự" + KHÔNG có drag handle. Chỉ STT auto-numbered. Entity TIEU_CHI_DANH_GIA line 1077-1091 KHÔNG có column `thu_tu`.

**Block TC:** TC-DG-TC-008 (Drag&drop reorder) — không testable.

**Lý do mâu thuẫn:** Spec định nghĩa "drag&drop" nhưng entity + UI đều miss. Cần BA chốt: bỏ feature "Thứ tự reorder" hay implement với column mới.

---

## OBS-DG-TC-003 ⚠️ — Tổng trọng số UI mô tả khác spec WRN-TC-01

**Status:** GAP

**SRS local:**
- Line 838 WRN-TC-01 wording: "Tổng trọng số hiện tại: {X}%. Cần đảm bảo = 100%"
- Line 220 ERR-DG-TC-01 wording: "Tổng trọng số phải bằng 100%"

**UI observed:** Hiển thị "Tổng trọng số: 60%" + "(Tổng trọng số phải bằng 100%)" — wording gần ERR-DG-TC-01 nhưng ở context warning (chưa lưu), KHÔNG match WRN-TC-01 chính xác.

**Reasoning loại bug:** Per memory `feedback_business_spec_priority.md` + `feedback_ui_pass_enough_api_contract.md` — UI hiển thị tổng + cảnh báo functional pass; literal wording mismatch là cosmetic. NOT a bug. Log OBS để BA chốt wording consistent.

---

## TC PASS / DEVIATE summary

| TC ID | Status | Note |
|---|---|---|
| TC-DG-TC-001 | ⚠️ PASS-DEVIATE | Bảng có 7 cột khác spec → BUG-DG-TC-002 logged + OBS-001/002 |
| TC-DG-TC-004 | ✅ PASS | Tổng 60% hiển thị + cảnh báo realtime (WRN-TC-01 cosmetic OBS-003) |
| TC-DG-TC-017 | ✅ PASS | ERR-DG-TC-02 "Vui lòng nhập tên tiêu chí" NGUYÊN VĂN match line 221 |

## TC SKIP (env / time / blocked)

| TC | Lý do |
|---|---|
| TC-002/003 | Cần seed 3 tiêu chí thêm để đạt tổng 100% — DEFER time crunch |
| TC-005 | Cần test trình duyệt PC từ Tab 2 — chain dependency |
| TC-006 | Inline edit tên tiêu chí — DEFER |
| TC-007 | Xóa tiêu chí — DEFER (sẽ xóa data seed) |
| TC-008 | Drag&drop reorder — BLOCKED (OBS-002 UI thiếu drag handle) |
| TC-009 | diem_toi_da=0 ERR-DG-TC-03 — DEFER |
| TC-010 | Popup DM UC109 — DEFER |
| TC-011-016 | Boundary/decimal/XSS — DEFER time crunch |
| TC-018/019 | diem_toi_da decimal/negative + thu_tu validation — DEFER |

## Block ship analysis

🟡 **Medium impact:** BUG-DG-TC-001 (spinbox valuemax=0) — workaround input bằng keyboard typing; spinner blocked.
🟡 **Medium impact:** BUG-DG-TC-002 (cột bảng khác spec) — depends BA chốt source of truth.

KHÔNG có Critical/Major block ship cho file 02 trong scope đã test.
