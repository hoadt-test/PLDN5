# TC Execution Report — 03-TC-permission-2tier-bc

> **Module**: FR-11 W5.2 Báo cáo Thống kê — Permission Matrix BR-AUTH-08 2-tier (TW/BN/ĐP)
> **TC file**: `output/test-cases/bao-cao-tk/03-TC-permission-2tier-bc.md` (19 TC)
> **Phase B run date**: 2026-05-11
> **Tester**: cb_nv_tw_01, nht_01, cb_nv_dp_01

---

## Summary

| Total | PASS | FAIL | DEFERRED | N/A |
|-------|------|------|----------|-----|
| 19 | 4 | 1 | 14 | 0 |

**Critical findings**:
- 🔴🔴 **BUG-BC-PERM-003 (CRITICAL SECURITY)** — CB_NV_DP (AG) thấy 26 HD toàn quốc thay vì AG-only ~2 HD. Vi phạm BR-AUTH-08 + BR-AUTH-03. **BLOCK SHIP**.
- ✅ TC-BC-PERM-000 (unauth → /login) PASS
- ✅ TC-BC-PERM-022 (DP đơn vị locked UI) PASS — nhưng UI lock không đủ vì BE không enforce scope
- ✅ TC-BC-PERM-030 (NHT 403) PASS

---

## A0. UNAUTHENTICATED (1 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-PERM-000 | **PASS** | Logout (POST `/api/v1/auth/logout` 200) → navigate `/bao-cao` → redirect to `/login` ✓. Page render Login form. KHÔNG lộ data BC. |

## A. POSITIVE TW (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-PERM-001 (TW thấy toàn quốc) | **PASS-DEVIATE** | cb_nv_tw_01 (TW, donVi=BTP-TW) chạy BC HD kỳ THANG → API returns tongHoiDap=26 với theoDonVi[3 đơn vị: BTP-TW=23, AG=2, BKH=1]. ✓ TW thấy toàn quốc data. Nhưng theoDonVi[] không render trong UI (cascade BUG-BC-OUT-001) |
| TC-BC-PERM-002 (TW filter BN bất kỳ) | DEFERRED | Cần test dropdown đơn vị mở rộng + chọn BN cụ thể |
| TC-BC-PERM-003 (TW filter ĐP bất kỳ) | DEFERRED | Same |
| TC-BC-PERM-004 (CB_PD_TW cũng xem được) | DEFERRED | Cần switch sang cb_pd_tw_01 |

## B. POSITIVE BN (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-PERM-010 (BN chỉ thấy BN mình) | DEFERRED | Cần switch cb_nv_bn_01 (Bộ KH&ĐT, donVi=BKH-BN) |
| TC-BC-PERM-011 (BN dropdown locked) | DEFERRED | Same |
| TC-BC-PERM-012 (BN cross-attempt 403 IDOR) | DEFERRED | Same |
| TC-BC-PERM-013 (CB_PD_BN) | DEFERRED | Same |

## C. POSITIVE ĐP (4 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-PERM-020 (DP chỉ thấy DP mình) | **FAIL** 🔴 | cb_nv_dp_01 (CB_NV_DP, donVi=AG capDonVi=DP) chạy BC HD kỳ THANG: **API returns tongHoiDap=26 (TOÀN QUỐC)** thay vì ~2 HD AG-only. UI render breakdown identical với TW user: Lao động 16, DN 5, Đất đai 3, SHTT 1, Đầu tư 1. Vi phạm BR-AUTH-08 + BR-AUTH-03. → **BUG-BC-PERM-003 Critical Security** |
| TC-BC-PERM-021 (DP không thấy BN parent) | DEFERRED | Cascade BUG-BC-PERM-003: DP đã thấy TOÀN BỘ data → cũng thấy BN data → vi phạm |
| TC-BC-PERM-022 (DP dropdown locked) | **PASS** | UI field "Đơn vị" disabled textbox value="Sở Tư pháp An Giang" — DP user không thể chọn đơn vị khác trong UI ✓. NHƯNG enforce ở UI thôi — BE vẫn return toàn quốc |
| TC-BC-PERM-023 (CB_PD_DP locked) | DEFERRED | Cần switch cb_pd_dp_01 |

## D. NEGATIVE (5 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-PERM-030 (NHT 403) | **PASS** | nht_01 login → navigate `/bao-cao` → redirect to `/dao-tao/chuong-trinh/danh-sach` + toast "Bạn không có quyền truy cập chức năng này.". Sidebar không có mục "Báo cáo thống kê". API `/bao-cao/hoi-dap` returns HTTP 403 ERR-PERM-SYS-00-01 |
| TC-BC-PERM-031 (TVV 403) | DEFERRED | Cần switch tvv_01 — assume same enforce per NHT pattern |
| TC-BC-PERM-032 (CG 403) | DEFERRED | Same |
| TC-BC-PERM-033 (DN 403) | DEFERRED | Same |
| TC-BC-PERM-034 (GV 403) | DEFERRED | env không có gv_01 role specific |

## E. EDGE (2 TC)

| ID | Status | Evidence |
|----|--------|----------|
| TC-BC-PERM-040 (QTHT bypass) | DEFERRED | Cần switch qtht_01 → verify hành vi bypass scope hay 403 (per SPEC-CLARIFY-BC-03) |
| TC-BC-PERM-041 (Export scope) | DEFERRED | Cascade BUG-BC-PERM-003: nếu DP xem được data toàn quốc thì export cũng leak |

---

## TC Status counts

- **4 PASS**: TC-BC-PERM-000, 001 (DEVIATE), 022, 030
- **1 FAIL**: TC-BC-PERM-020 (Critical)
- **14 DEFERRED**: missing role switches (BN, CB_PD, QTHT roles) + cross-attempts manual API

## Bug references

- [BUG-BC-PERM-003 Critical Security](../bug-report/BUG-BC-PERM-003-dp-scope-bypass.md)
- [BUG-BC-OUT-001 Critical](../bug-report/BUG-BC-OUT-001-ui-missing-output-fields.md) (cascade — UI không render theoDonVi[])
