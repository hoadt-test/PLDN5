# Gap Report — 03-TC-trinh-phe-duyet-bc

## GAP-CT-GD2-006 — Notification capture chưa verify

POST `/submit-bc` thành công NHƯNG MCP `list_network_requests` không bắt được POST `/notifications` outbound (chỉ thấy core API). Có thể:
- Notification trigger qua message queue (server-side async) → không thấy ở client.
- Notification cập nhật bảng inbox và FE poll qua GET `/thong-baos/unread-count` (đã thấy 199 → 204 → 220 unread tăng).

**Cần verify:** Login cb_pd_tw_01 sau submit → check inbox có entry "BC mới chờ duyệt".

---

*Generated 2026-05-11.*
