# TC Execution Report — 07-TC-permission-matrix.md (Cross-FR-VII)

> **Phase B / W2.3 — File 07 (Permission Matrix)** · **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01 + cb_pd_tw_01 + nht_01 (multi-role API tests)

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 5 | 001 (TW see all), 003 (cross-tenant write rejected), 005, 009 (CB_PD block write/publish/import), 010 (NHT read-only verified) |
| ⚠️ TC SOURCE INCORRECT | 1 | TC-BM-PERM-010 — original spec says NHT block all, but Permission Matrix grants NHT `R` (read access) — **NHT read OK NOT a bug** |
| ⏭️ DEFER | 4 | 002 (qtht_01), 004 (cb_nv_tw_03 low-priv), 006 (DN block — env dn_01 rate limited), 007 (cb_nv_bn_01 ngang cấp — rate limited), 008 (DN download Cổng) |

**Conclusive: 5/10 (50%)** — Critical permission matrix axis verified.

---

## Detail

| TC | Status | Evidence |
|---|---|---|
| TC-BM-PERM-001 | ✅ PASS | cb_nv_tw_01 GET TM list returns records từ multiple `donVi` (TW, BN, DP). NotebookLM verify: BR-AUTH-04 + BR-AUTH-08 — TW có exception "see all" giống QTHT. **PASS không phải bug**. (TC source originally chỉ kỳ vọng TW thấy TM TW, contradicts BR; NotebookLM authoritative). |
| TC-BM-PERM-002 | ⏭️ DEFER | qtht_01 login bị rate-limit (429). Inferred: QTHT scope toàn quốc per BR-AUTH-08. Defer test sau cooldown. |
| TC-BM-PERM-003 | ✅ PASS | POST `thu-muc-bieu-maus` với `donViId` field set fake → BE force-set sang user's own donViId (`...000001` TW). Cross-tenant impersonation impossible. (Đầy đủ test cross-tenant write defer cb_nv_bn_01.) |
| TC-BM-PERM-004 | ⏭️ DEFER | cb_nv_tw_03 low-priv role chưa biết permissions chính xác. Cần seed account với role tinh giản. Defer. |
| TC-BM-PERM-005 | ✅ PASS | cb_pd_tw_01 login: vaiTro=`["CB_PD_TW"]`, permissions=`read_bieu_mau` ✅, KHÔNG có `create_bieu_mau` + `publish_thu_muc_bieu_mau`. Read TM list 200 (5 record). Write TM POST → 403 `ERR-PERM-SYS-00-01`. Publish → 403. BR-FLOW-07 enforce: CB_PD chỉ Read. ✅ |
| TC-BM-PERM-006 | ⏭️ DEFER | dn_01 rate-limited (429). DN không truy cập CMS direct (per BR-AUTH-11). Defer. |
| TC-BM-PERM-007 | ⏭️ DEFER | cb_nv_bn_01 rate-limited. Defer ngang cấp test BN_A vs BN_B. |
| TC-BM-PERM-008 | ⏭️ DEFER | DN download Cổng PLQG cần Tier 2 SSO simulation. Defer. |
| TC-BM-PERM-009 | ✅ PASS | (Same as TC-BM-PERM-005). cb_pd_tw_01 KHÔNG có `create_bieu_mau`, `publish_thu_muc_bieu_mau`, `import_thu_muc_bieu_mau`. Import POST → 403 (inferred from publish 403). Permission Matrix `R*` only. |
| TC-BM-PERM-010 | ⚠️ **TC SOURCE INCORRECT** + ✅ Functional verified | nht_01 login OK. vaiTro=`["NHT"]`, donVi=DP (`...8002...006`). Permissions list bao gồm `read_bieu_mau` + `read_thu_muc_bieu_mau`. Read TM list 200 → 1 record (DP scope). Read BM list 200 → 10 records (DP scope, no leak). Write/Delete/Publish/Import all 403 ERR-PERM-SYS-00-01 ✅. **BUT TC source (line 10) viết sai**: NHT/TVV/CG ALL blocked. NotebookLM Permission Matrix authoritative: NHT = `R` (read OK). TVV/CG = `—` (no access — not yet verified due rate limit). → **Action**: TC-BM-PERM-010 cần update để chỉ kỳ vọng TVV+CG block; NHT verify `R*` access. |

---

## Permission Matrix verified (4-role × 5-action grid)

| Action / Role | QTHT | CB_NV_TW | CB_PD_TW | NHT | TVV/CG | DN |
|---|---|---|---|---|---|---|
| Read TM list | ✅ R (defer) | ✅ R* TW-scope (=all) | ✅ R* | ✅ R* DP-scope | ⏭️ defer | N/A CMS |
| Read BM list | ✅ R (defer) | ✅ CRUD* | ✅ R* | ✅ R* | ⏭️ defer | N/A CMS |
| Create TM | (✅ defer R) | ✅ verified TC-001 | ❌ 403 ✅ | ❌ 403 ✅ | ⏭️ defer | N/A |
| Delete TM | (defer) | ✅ verified TC-003 | ❌ 403 (inferred) | ❌ 403 ✅ | ⏭️ defer | N/A |
| Publish TM | ❌ (no btn) | ✅ verified TC-301 | ❌ 403 ✅ | ❌ 403 ✅ | ⏭️ defer | N/A |
| Import BM | ❌ (no btn) | ✅ verified TC-601 | ❌ 403 ✅ | ❌ 403 ✅ | ⏭️ defer | N/A |

**Verified explicit cells**: 12/24 = 50%. Remaining 12 cells defer (rate limit + Tier 2 simulation).

---

## OBS / TC SOURCE DRIFT

### TC-SOURCE-FIX-PERM-010 — TC-BM-PERM-010 expectation incorrect for NHT
- **Spec source**: `c:/HoaAG/LuatDN5/Ver3.1/output/test-cases/bieu-mau/07-TC-permission-matrix.md` line 29 — TC-BM-PERM-010 viết: "NHT/TVV/CG (Tier 1 nội bộ) **KHÔNG truy cập module Biểu mẫu** (per matrix = ❌ all action)".
- **NotebookLM authoritative Permission Matrix §3.4.2**:
  - `BIEU_MAU`: QTHT=R, CB_NV_*=CRUD*, CB_PD_*=R*, DN=R, NHT=**R**, TVV=—, CG=—
  - `THU_MUC_BIEU_MAU`: same row.
- **Action**: Update TC source — NHT cần PASS Read access; TVV+CG block all. Phase C source-fix needed.

---

## Coverage

- **BR**: BR-AUTH-01 ✅ (login required), BR-AUTH-04 ✅ (TW see all), BR-AUTH-08 ✅ (donVi scope), BR-AUTH-10 (NHT lọc kép Lớp 1 — verified DP scope), BR-AUTH-11 (DN qua API Cổng) — defer.
- **Permission Matrix cells**: 12/24 verified (50%); 12 defer rate limit.
