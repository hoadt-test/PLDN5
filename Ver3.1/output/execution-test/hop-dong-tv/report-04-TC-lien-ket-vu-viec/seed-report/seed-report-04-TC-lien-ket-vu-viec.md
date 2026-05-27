# Seed Report — 04-TC-lien-ket-vu-viec

**Run date**: 2026-05-11

## Pre-conditions

- HĐ HDTV-20260510-0001 (env pre-seed) đang link 1 VV (soVuViecLienKet=1) → có thể test TC-LVV-010 (xóa chặn) và TC-LVV-022 (cascade).
- HĐ HDTV-20260511-0001 (DANG_THUC_HIEN, 0 VV link) — chờ thêm link.

## Block

UI Edit modal KHÔNG có accordion "Vụ việc liên kết" + nút `[+ Liên kết VV]` (xem BUG-LVV-001 Critical bên dưới). Toàn bộ TC-LVV-001..023 không executable từ UI.  

## Records seed kế hoạch (không thực hiện được do BUG-LVV-001)

| Plan | Status |
|------|--------|
| HDTV-20260511-0001 link V001 + V002 (TC-LVV-001) | 🚫 BLOCKED |
| HDTV-A và HDTV-B cùng link V001 (TC-LVV-002 N:N) | 🚫 BLOCKED |
| cb_nv_dp_01 (AG) tạo HĐ AG để test scope BR-AUTH-08 (TC-LVV-011) | 🚫 BLOCKED (role switch) |

*Generated 2026-05-11*
