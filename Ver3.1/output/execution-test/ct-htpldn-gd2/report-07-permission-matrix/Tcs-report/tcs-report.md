# Tcs Report — 07-TC-permission-matrix.md

> **Session:** 2026-05-11 · **User:** cb_nv_tw_01 + cb_pd_tw_01

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-PERM-001 | **OBS Investigate** | cb_pd_tw_01 (TW) GET `/dot-bao-caos?chuongTrinhId=c286fdf2-...` (CT-20260508-0005 ĐP AG) → 200, count=1 → TW thấy đợt ĐP. Đúng BR-AUTH-08 cho TW (oversight all). | KHÔNG verify được CB NV ĐP scope-isolation chỉ thấy đơn vị mình do chưa login cb_nv_dp_03. |
| TC-PERM-002 | **PASS (cross-ref TC-PD-BC-001)** | cb_pd_tw_01 approve BC TW cùng cấp → 200 (xem file 04). | |
| TC-PERM-003 | **DEFERRED** | QTHT read-only — chưa login qtht_01 | |
| TC-PERM-010 | **BLOCKED** | NHT/TVV/CG/DN/GV chặn module — chưa login đủ role | |
| TC-PERM-011 | **PASS** | cb_pd_tw_01 POST /gui-tw → 403 (cross-ref TC-GTW-011) | |
| TC-PERM-012 | **BLOCKED** | BN/ĐP truy cập Tổng hợp TW → chưa login DP/BN | |
| TC-PERM-013 | **BLOCKED** | DN/GV truy cập module | |
| TC-PERM-014 | **DEFERRED (session mock)** | Session expire mid-action — khó simulate cleanly | Mặt khác session timeout 1-2 phút trong env trực tiếp đã verify implicit: token revoke triggered redirect /login. |
| TC-PERM-015 | **BLOCKED** | TK TAM_KHOA mid-session — cần admin lock TK | |
| TC-PERM-016 | **BLOCKED** | cb_pd_bn_03 approve BC BN cùng đơn vị | Cần seed BN CHO_DUYET_KQ. |
| TC-PERM-017 | **PASS** | cb_pd_tw_01 (CB_PD) thử gui-tw → 403 (cùng pattern PERM-011) | |

## Tổng kết

- **PASS:** 3 (PERM-002 cross-ref + PERM-011 + PERM-017)
- **OBS:** 1 (PERM-001 TW scope expected behavior)
- **BLOCKED/DEFERRED:** 7

*Generated 2026-05-11.*
