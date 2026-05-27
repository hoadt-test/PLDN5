# Bug Report — File 04 Quản lý tiếp nhận (FR-II-04)

> **Ngày**: 2026-05-10 Session #3 (API direct)

---

## ✅ TC PASSED (5)

| TC | Status | Detail |
|----|--------|--------|
| TC-DXL-001 happy | ✅ | POST /cap-nhat-thoi-han 200, version 3→4, lichSu append CAP_NHAT_THOI_HAN entry, deadline 2026-06-15T17:00 |
| TC-DXL-100 ERR-TH-01 past date | ✅ | code ERR-HD-CNTH-EXTEND-01 + msg "Thời hạn mới phải sau ngày hiện tại" — wording NGUYÊN VĂN match SRS line 418 |
| TC-DXL-101 ERR-TH-02 ly_do <10 | ✅ | 422 generic ERR-VAL-SYS-00-01 + msg "lyDo must be longer than or equal to 10 characters" |
| TC-DXL-102 ERR-TH-02 ly_do >500 | ✅ | 422 generic ERR-VAL-SYS-00-01 + msg "lyDo must be shorter than or equal to 500 characters" |
| TC-DXL-104 ERR-TH-CONFLICT | ✅ | 409 + code ERR-STATE-LOCK-409 + msg "Dữ liệu đã bị thay đổi bởi người dùng khác" |

## OBS-DXL-101/102 (Minor wording) — Validation message TIẾNG ANH

**Status**: GAP — wording

**Mô tả**: ERR-TH-02 wording spec là **"Lý do thay đổi phải từ 10 đến 500 ký tự"** (tiếng Việt). Backend trả message generic tiếng Anh `lyDo must be longer than or equal to 10 characters`.

**Impact**: UX gap — Vietnamese users thấy lỗi tiếng Anh.

**Suggested fix**: Backend i18n message Vietnamese cho validation errors.

## OBS-DXL-001 (Info) — Error code KHÁC spec

**Status**: GAP — code naming

| TC | Spec error code | Actual code |
|----|-----------------|-------------|
| TC-DXL-100 | ERR-TH-01 | ERR-HD-CNTH-EXTEND-01 |
| TC-DXL-101/102 | ERR-TH-02 | ERR-VAL-SYS-00-01 |
| TC-DXL-104 | ERR-TH-CONFLICT | ERR-STATE-LOCK-409 |

Backend dùng error code naming convention `ERR-{DOMAIN}-{LV}-{NUM}`. Spec dùng short `ERR-TH-XX`. Cần align.

## BLOCKED (4) — BUG-HD-001 cascade

| TC | Lý do |
|----|-------|
| TC-DXL-110 đổi THUONG → PHUC_TAP | BUG-HD-001 — entity field `mucDoPhucTap` MISSING |
| TC-DXL-111 đổi PHUC_TAP → THUONG | BUG-HD-001 |
| TC-DXL-112 state ngoài cấm | BUG-HD-001 (button không tồn tại) |
| TC-DXL-113 ly_do thiếu | BUG-HD-001 |

## DEFERRED (16)

Lịch sử + filter + boundary + email/SLA scheduled — yêu cầu UI walkthrough hoặc cron infra.

*Generated 2026-05-10 — Phase B Session #3*
