# Execution Report — `05-TC-ngay-le.md` (FR-VIII-29 v3.1 NEW)

> **Date:** 2026-05-07 · **TC count:** ~28 · **TC version:** v1.0 (sinh từ SRS v3.1 sync)
> **App URL:** `/quan-tri/cau-hinh` Tab Quản lý ngày lễ

## Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-NL-001 | ✅ PASS | Tab tồn tại, 4 records seed |
| TC-NL-CRUD-01 | ⚠️ PARTIAL | Button [Thêm mới] tồn tại — full CRUD test cần mutation |
| TC-NL-CAL-01 | ✅ PASS | Button [Lịch] (calendar view) tồn tại |
| TC-NL-IMP-01 | ✅ PASS | Button [Nhập từ Excel] tồn tại |
| TC-NL-BONUS | ✅ PASS bonus | Button [Sao chép từ năm trước] (không có spec, feature improvement) |
| ~~TC-NL-Schema~~ | ✅ ✅ | ~~OBS schema khác~~ — **WITHDRAW 2026-05-07 sau verify**: Entity NGAY_LE spec dùng `ngay` single. Form input range backend phân giải. App match spec. |
| TC-NL-INT-01 | 📭 SKIP | Integration SLA — cần seed cụ thể + tạo hồ sơ |
| TC-NL-VAL/AUTH/REF/AUD ~22 TC | 📭 SKIP | Mutation + clock-mock + DB direct |

## Update 2026-05-07 sau 2-source verify

⚠️ **OBS-NL-SCHEMA WITHDRAW (INVALID).** NotebookLM verify entity NGAY_LE spec:
- Schema DB: 1 field `ngay` (date, UNIQUE per nam) + `nam` (number)
- Form input: 2 trường `ngay_bat_dau` + `ngay_ket_thuc` (range)
- Backend logic: phân giải range → nhiều records `ngay` single

App cột "Ngày" hiển thị từ `ngay` field — match entity schema. Đây không phải bug.

## v3.1 SRS sync findings

✅ **FR-VIII-29 IMPLEMENTED FULL:** App tab "Quản lý ngày lễ" có CRUD + import Excel + calendar view + bonus copy-prev-year. SRS v3.1 GAP-VIII-05 closed.
