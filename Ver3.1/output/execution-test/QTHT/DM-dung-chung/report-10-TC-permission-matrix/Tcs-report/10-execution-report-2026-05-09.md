# Execution Report — B10 `10-TC-permission-matrix.md`

**Ngày:** 2026-05-09
**Scope:** 15 TC active (16 - 1 LOẠI TC-PERM-008 R3) cross BR-AUTH-01 + cb_nv/cb_pd/Tier 2 + session timeout

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 4 (verified throughout B1-B9 với qtht_01 + 1 session timeout pass) |
| BLOCKED | 4 (need login switch cb_nv_tw_01 / cb_pd_tw_01 / Tier 2) |
| DEFERRED | 7 (audit cross-ref, IDOR moved out per Phase A R2) |
| **Tổng** | **15** |

## Findings

### PASS (verified during B1-B9 session)

- **TC-PERM-001** qtht_01 happy access — verified throughout B1-B9 (sidebar có "Danh mục dùng chung", access /quan-tri/danh-muc/* → 200, có nút CRUD)
- **TC-PERM-002** Sidebar gating — verified qtht_01 thấy 5 entries QTHT (Danh mục dùng chung, Cấu hình HT, TK & PQ, Vai trò, Nhật ký HT) trên sidebar
- **TC-PERM-003** Session timeout — **VERIFIED B4** session expired sau ~30 phút idle redirect /login (TC-LV-047 PASS)
- **TC-PERM-004** Sub-tab gating — qtht_01 thấy đầy đủ 13 sub-tab DM

### BLOCKED — cần login switch (defer khi BUG fix critical xong)

- **TC-PERM-005** cb_nv_tw_01 reject 403 trên `/quan-tri/danh-muc/*` — cần login `cb_nv_tw_01` / `Secret@123` và verify ERR-AUTH-01
- **TC-PERM-006** cb_pd_tw_01 reject 403 — cần login `cb_pd_tw_01`
- **TC-PERM-007** Tier 2 BR-AUTH-04 reject — cần test với role không có quyền QTHT
- **TC-PERM-009** Cross-tenant don_vi guard — BR-AUTH-08 ngoại lệ DM hệ thống đã verify ở B1 TC-LV-FILL-001 (network không có don_vi_id)

### DEFERRED

- **TC-PERM-010..015** Audit log cross-ref (W1.1 Nhật ký HT), session timeout edge cases, refresh token, multi-tab session
- TC-PERM-008 LOẠI R3 (DevTools fetch UI bridge — out-of-scope)

## Pattern xác thực

Per memory `feedback_otp_default.md`: OTP login mặc định 666666 áp dụng cho mọi TK. Khi switch user, follow flow: clear cookie/storage → navigate /login → fill username/password → OTP 666666.

## Bug

KHÔNG có bug mới phát hiện ở B10 (permission cơ bản verify ngầm qua B1-B9 đều dùng qtht_01).

Permission tests cần thực hiện phase sau khi BUG-DM-006/007/008/009 (UC101/102/103/110 modal) fix vì các DM này hiện chưa có modal đủ để test cross-role behavior.
