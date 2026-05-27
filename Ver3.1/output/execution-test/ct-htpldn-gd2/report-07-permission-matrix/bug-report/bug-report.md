# Bug Report — 07-TC-permission-matrix

Không có bug VALID. Permission Matrix verified partially:

| Action | Role | Expected | Observed | Match |
|---|---|---|---|---|
| BC — Phê duyệt KQ (UC168) | CB_PD_TW | ✅ | 200 cho `cb_pd_tw_01` duyệt BC cb_nv_tw_01 trình | ✅ |
| Đợt BC — Gửi TW (UC169) | CB_PD_TW | ❌ | 403 cho `cb_pd_tw_01` | ✅ |
| Tab "Đợt BC" — đọc | CB_PD_TW | 👁️ R | 200 GET /dot-bao-caos | ✅ |
| BC — Phê duyệt KQ (Author=Approver) | CB_NV_TW (multi-role) | ❌ implicit | 403 ERR-PERM-XI-07a-04 | ⚠️ Spec gap (GAP-CT-GD2-002) |

*Generated 2026-05-11.*
