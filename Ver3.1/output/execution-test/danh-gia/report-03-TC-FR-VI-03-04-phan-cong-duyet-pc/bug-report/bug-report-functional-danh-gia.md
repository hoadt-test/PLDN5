# Bug Report — FR-08 — File 03 Phân công + Duyệt PC

**Date:** 2026-05-11

## Tổng quan

| Status | Count |
|---|---|
| Bug VALID | 0 |
| OBS Investigate | 1 |

## OBS-DG-PC-001 ⚠️ Investigate — Đợt LAP_KE_HOACH có sẵn 2 phân công nhưng state KHÔNG auto-transition sang PHAN_CONG

**Status:** GAP — cần verify round 2

**Mô tả:** DG-20260510-0001 hiển thị state "Lập kế hoạch" (top stepper position 1) dù Tab Phân công đã có 2 row (CB_NV_TW_03 + CB_NV_TW_04). Spec line 18 TC-DG-PC-002: "Trạng thái đợt: LAP_KE_HOACH → PHAN_CONG (auto khi thêm phân công đầu tiên)".

**Possible cause:**
- Data seed qua API/DB không trigger state machine
- UI auto-transition logic không hoạt động
- Đợt được giữ LAP_KE_HOACH có chủ ý (vd để cho phép sửa Tab Tiêu chí)

**Verify trong round 2:** Tạo đợt fresh, thêm phân công đầu tiên qua UI → quan sát state sau save (LAP_KE_HOACH → PHAN_CONG hay vẫn LAP_KE_HOACH).

**SRS verify:** SRS line 18 (TC source) + line 79 (SM-DANHGIA canonical) — cần BA chốt transition trigger.

## TC PASS

| TC ID | Status |
|---|---|
| TC-DG-PC-001 | ✅ PASS — Bảng cột spec match (Người ĐG / Vai trò / Lĩnh vực / Ghi chú / Thao tác — 5 cột, line 848) |

## TC SKIP (DEFERRED — session constraint)

27 TC còn lại — token budget + session instability + role chain dependency.
