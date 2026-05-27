# Seed Report — 04-TC-phe-duyet-bc

| Seed | TC ảnh hưởng | Đề xuất |
|---|---|---|
| Đợt thứ 2 ở CHO_DUYET_KQ | TC-PD-BC-003, 004, 011 | Tạo đợt mới trên CT khả dụng → /start → PATCH /bao-cao → submit-bc → hold CHO_DUYET_KQ. |
| Đợt ĐP CHO_DUYET_KQ do cb_nv_dp_01 trình | TC-PD-BC-012, 013 | Login cb_nv_dp_01 → tạo + chạy flow. |
| Tester 2 vai trò khác đơn vị ĐP (cb_pd_dp_02 vs cb_nv_dp_01) | TC-PD-BC-013 | Login cb_pd_dp_02 (Sở TP BG) → call approve-bc trên đợt Sở TP AG. |
| Audit log entries verify | TC-PD-BC-016 | Sau approve, navigate `/quan-tri/audit-log` filter `record_id` đợt — verify 2 entries (UPDATE DOT + UPDATE BC). |

*Generated 2026-05-11.*
