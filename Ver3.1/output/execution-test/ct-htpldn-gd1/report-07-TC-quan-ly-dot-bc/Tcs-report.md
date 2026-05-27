# Tcs Report — 07-TC-quan-ly-dot-bc (12 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01
**Endpoint base**: `/api/v1/dot-bao-caos` (GET/POST), `/:id` (GET/PATCH/DELETE), `/:id/start`, `/:id/submit-bc`, `/:id/approve-bc`, `/:id/gui-tw`, `/:id/tong-hop`, `/:id/bao-cao` (PATCH)

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-DOT-BC-001 | Happy 🔴 | ⏸️ DEFERRED | Tạo đợt BC khi CT DANG_THUC_HIEN — pending session #2 (token revoked sau BUG-CT-W24-001 trước khi run). Có 4 CT DANG_THUC_HIEN sẵn |
| TC-DOT-BC-002 | Happy 🟡 | ⏸️ DEFERRED | Sửa đợt khi TAO_DOT — depend B7-001 |
| TC-DOT-BC-003 | Happy 🔴 | ⏸️ DEFERRED | Xóa mềm đợt TAO_DOT — depend B7-001 |
| TC-DOT-BC-004 | Happy 🟡 | ⏸️ DEFERRED | Hiển thị DS đợt phân trang — cần ≥1 đợt seeded |
| TC-DOT-BC-005 | Neg 🔴 | ⏸️ DEFERRED | Tạo đợt khi CT ≠ DANG_THUC_HIEN/HOAN_THANH — pending |
| TC-DOT-BC-006 | Neg 🔴 | ⏸️ DEFERRED | Xóa đợt ≠ TAO_DOT — depend B7-001 |
| TC-DOT-BC-007 | Neg 🔴 | ⏸️ DEFERRED | Đợt BC trùng kỳ ERR-XI-05a-02 |
| TC-DOT-BC-008 | Edge SPEC 🟡 | ⏸️ DEFERRED | han_nop deadline TT17/2025 — SPEC-CLARIFY-CT-02 |
| TC-DOT-BC-009 | Edge 🟡 | ⏸️ DEFERRED | Tạo đợt khi CT HOAN_THANH — env không có HOAN_THANH CT |
| TC-DOT-BC-010 | Edge 🟡 | ⏸️ DEFERRED | tu_ngay > den_ngay validation đợt BC |
| TC-DOT-BC-011 | Neg 🔴 | ⏸️ DEFERRED | Sửa đợt khi state ≠ TAO_DOT — SPEC-CLARIFY-CT-06 |
| TC-DOT-BC-012 | Neg 🔴 | ⏸️ DEFERRED | Thiếu 6 trường bắt buộc đợt BC |

## Counts

- **PASS**: 0
- **DEFERRED**: 12 (toàn bộ)

## Blocker

Đợt BC entity chưa được tạo trong env (column SỐ ĐỢT BC = 0 trên cả 8 CT). Cần:
1. Session ổn định (BUG-AUTH-W24-002 fixed hoặc workaround)
2. Login cb_nv_tw_01 → tạo 1-2 đợt BC trên CT DANG_THUC_HIEN (CT-20260508-0001 hoặc CT-20260507-0001) → chạy CRUD tests

Endpoint discovered (từ OpenAPI `/api/docs-json`):
```
POST   /api/v1/dot-bao-caos       (tạo)
GET    /api/v1/dot-bao-caos       (list)
GET    /api/v1/dot-bao-caos/:id   (xem)
PATCH  /api/v1/dot-bao-caos/:id   (sửa)
DELETE /api/v1/dot-bao-caos/:id   (xóa)
PATCH  /api/v1/dot-bao-caos/:id/bao-cao  (cập nhật BC)
POST   /api/v1/dot-bao-caos/:id/start
POST   /api/v1/dot-bao-caos/:id/submit-bc
POST   /api/v1/dot-bao-caos/:id/approve-bc
POST   /api/v1/dot-bao-caos/:id/gui-tw
POST   /api/v1/dot-bao-caos/:id/tong-hop
GET    /api/v1/dot-bao-caos/tong-hop
POST   /api/v1/dot-bao-caos/tong-hop
POST   /api/v1/dot-bao-caos/tong-hop/export
```

Endpoint đầy đủ cho GĐ1 (CRUD) + GĐ2 (lifecycle: start/submit-bc/approve-bc/gui-tw/tong-hop).
