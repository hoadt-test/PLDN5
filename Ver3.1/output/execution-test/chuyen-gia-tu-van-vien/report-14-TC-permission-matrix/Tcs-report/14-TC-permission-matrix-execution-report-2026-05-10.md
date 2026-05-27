# Tcs Report — File 14 (Permission Matrix) — 2026-05-10

**Tester:** cb_nv_tw_01 + cb_pd_tw_01 + nht_01 + qtht_01 · **Total TC:** 17 · **Pass:** 8 / **Partial:** 1 / **Deferred:** 8

| TC | Result | Note |
|---|---|---|
| TC-PERM-UI-01 | ⚠️ PARTIAL | Sidebar visibility verified across 4 roles. Issue: cb_nv_tw_01 hiển thị "CB_PD_TW" → BUG-CGTVV-027 |
| **TC-PERM-001** | ✅ PASS | TW exception: cb_nv_tw_01 thấy 37 TVV (verified prior session) |
| TC-PERM-002 | ⏸️ DEFERRED | BN role + BN data |
| **TC-PERM-003** | ✅ PASS | nht_01 (AG) → GET TW TVV → 403 "Đơn vị không nằm trong phạm vi truy cập của bạn" NGUYÊN VĂN MATCH ERR-AUTH-VPD-00-02 |
| **TC-PERM-004** | ✅ PASS | nht_01 IDOR PATCH cross-tenant → 403 NGUYÊN VĂN match |
| TC-PERM-005 | ⏸️ DEFERRED | NHT scope auto don_vi_id (BUG-025 entry point block) |
| **TC-PERM-101** | ✅ PASS | cb_pd_tw_01 phê duyệt TW TVV → CHO_KICH_HOAT (verified TC-PD-001) |
| TC-PERM-102 | ⏸️ DEFERRED | DP TVV CHO_PHE_DUYET data |
| TC-PERM-103 | ⏸️ DEFERRED | DP cấp data |
| TC-PERM-104 | ⏸️ DEFERRED | BN phân cấp |
| **TC-PERM-201** | ✅ PASS | Direct URL không session → redirect login |
| **TC-PERM-202** | ✅ PASS | OTP=666666 verified working all login flows |
| TC-PERM-301 | ⏸️ DEFERRED | Cổng PLQG public view |
| TC-PERM-401 | ⏸️ DEFERRED | TVV chuyên trang |
| **TC-PERM-501** | ✅ PASS | nht_01 DELETE cross-tenant → 403 ERR-PERM-SYS-00-01 |
| TC-PERM-502 | ⏸️ DEFERRED | Session expired draft restore |
| TC-PERM-503 | ⏸️ DEFERRED | Real-time permission change |
| **TC-PERM-601** | ✅ via W1.1 | AUDIT_LOG immutable verified qua FR-VIII-28 |

**Bugs:** BUG-CGTVV-027 Medium (multi-role display drift)

**OBS GAP:**
- OBS-036: Single-session enforce CB role test → token revoke khi login lần 2. Spec EC-SEC-03a cho phép 3 phiên đồng thời (vs QTHT 1) → possibly config drift, verify backend session limit

**NGUYÊN VĂN verified:**
- ERR-AUTH-VPD-00-02 (cross-tenant): "Đơn vị không nằm trong phạm vi truy cập của bạn" ✅

**Cross-tenant matrix (final):**
| Source role | Source unit | Target | Result | Endpoint |
|---|---|---|---|---|
| nht_01 | STP-AG (ĐP) | GET TW TVV detail | 403 ✅ | `/tu-van-viens/{id}` |
| nht_01 | STP-AG (ĐP) | PATCH TW TVV | 403 ✅ | `/tu-van-viens/{id}` |
| nht_01 | STP-AG (ĐP) | DELETE TW TVV | 403 ✅ | `/tu-van-viens/{id}` |
| nht_01 | STP-AG (ĐP) | GET TVV list | 200 (0 total — correct scope) ✅ | `/tu-van-viens?page=1&pageSize=50` |

→ NHT cross-tenant block 100% via API guard (different from prior BUG-CGTVV-013 finding for cb_nv_dp_01 list leak).
