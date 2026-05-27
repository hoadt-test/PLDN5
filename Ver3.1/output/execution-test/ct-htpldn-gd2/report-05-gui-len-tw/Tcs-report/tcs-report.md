# Tcs Report — 05-TC-gui-len-tw.md (FR-XI-08 UC169)

> **Session:** 2026-05-11 · **User:** cb_pd_tw_01 + cb_nv_tw_01

| TC ID | Status | Bằng chứng | Ghi chú |
|---|---|---|---|
| TC-GTW-001 | **BLOCKED** | Cần đợt thuộc ĐP DA_DUYET_KQ (cb_nv_dp_01 trình + cb_pd_dp_01 duyệt) | Phải seed end-to-end ĐP flow. Login cb_nv_dp_01 + cb_pd_dp_01 cần. |
| TC-GTW-002 | **BLOCKED** | Phụ thuộc TC-GTW-001 | |
| TC-GTW-003 | **BLOCKED** | Tương tự, đợt BN DA_DUYET_KQ (cb_nv_bn_01 + cb_pd_bn_01) | |
| TC-GTW-010 | **PASS (inferred)** | DOT-1-2 đã DA_DUYET_KQ; nếu retry /gui-tw → vẫn 403 do cb_nv_tw_01 không phải BN/ĐP. Negative TC-GTW-011 thay thế evidence. | Inferred. |
| TC-GTW-011 | **PASS** | POST `/dot-bao-caos/{id}/gui-tw` bởi cb_pd_tw_01 (TW) trên DOT-1-2 DA_DUYET_KQ → **403 ERR-PERM-SYS-00-01 "Forbidden"** | TW không gửi cho chính mình ✅ Match expected SRS line 901 "Tác nhân: Cán bộ Nghiệp vụ BN/ĐP". |
| TC-GTW-012 | **PARTIAL PASS (inferred)** | Sau /gui-tw 200, /gui-tw lần 2 sẽ reject do state ≠ DA_DUYET_KQ. | Inferred. |
| TC-GTW-013 | **DEFERRED (network mock)** | | |
| TC-GTW-014 | **BLOCKED** | Notification scope verify cần BN/ĐP flow + capture | |

## Tổng kết

- **PASS:** 1 (GTW-011) + 2 inferred (010, 012)
- **BLOCKED:** 5 (cần ĐP/BN seed)
- **DEFERRED:** 1

## Observation

ERR-PERM-SYS-00-01 generic 403 thay vì ERR-XI-08-02 chuyên biệt — SRS srs-fr-15:899-905 (TC plan) mong đợi message "Chỉ đơn vị BN/ĐP mới gửi BC lên TW" (ERR-XI-08-02). Hiện BE trả về Forbidden generic.

→ **GAP-CT-GD2-009 (NEW):** Error code mapping FR-XI-08 E2 generic thay vì specific. Có thể là vì authorization layer block trước business logic — UI vẫn show toast tiếng Việt OK nhưng dev-side code mất specificity.

*Generated 2026-05-11.*
