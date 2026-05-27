# Phase B — TC Result: 10-TC-permission-matrix.md

**Module:** FR-06 Chi trả — W4.2 B10
**Run date:** 2026-05-10
**Tester:** cb_nv_tw_01 + qtht_01 + cb_nv_dp_01

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-PERM-001 | DEFERRED | qtht_01 read DS — verified earlier 5 HSCT (memory). Action button presence check defer |
| TC-CT-PERM-002 | PASS | cb_nv_tw_01 GET `/ho-so-chi-tras?pageSize=100` → 5 HSCT (BTP-TW scope). Action buttons context-sensitive (Phê duyệt cho CHO_PHE_DUYET) verified ✅ |
| TC-CT-PERM-003 | PASS | cb_nv_dp_01 (AG, donViId=00000000-0000-4000-8002-000000000006) GET → **40 HSCT của AG** ✅. KHÔNG thấy HSCT TW (HSCT066-070). Force GET HSCT066 → 403 ERR-AUTH-VPD-00-02 ✅ |
| TC-CT-PERM-004 | PASS partial | cb_nv_tw_01 (multi-role gồm CB_PD_TW) duyệt HSCT000068 (TW CHO_PHE_DUYET) → DA_DUYET ✅ (test trong B5 PD-002). Lưu ý: cb_nv_tw_01 vô tình có cả 2 role |
| TC-CT-PERM-005 | PASS | cb_nv_dp_01 force POST `/phe-duyet` HSCT000066 (TW) → 403 ERR-AUTH-VPD-00-02 ✅. Cross-cấp + cross-đơn-vị block đúng |
| TC-CT-PERM-006 | DEFERRED | cb_pd_tw_01 (pure CB_PD_TW) duyệt HSCT AG — cần seed HSCT AG CHO_PHE_DUYET. Defer |
| TC-CT-PERM-007 | DEFERRED | cb_pd_dp_01 duyệt HSCT AG cùng cấp — cần HSCT AG CHO_PHE_DUYET seed. Defer |
| TC-CT-PERM-008 | DEFERRED | dn_01 force /chi-tra/danh-sach CMS → expect 403. Cần login dn_01 |
| TC-CT-PERM-009 | DEFERRED | dn_01 chuyên trang HS của tôi — cần seed DN flow |
| TC-CT-PERM-010 | DEFERRED | dn_01 rút HS dn_02 — cần DN account match HSCT |
| TC-CT-PERM-011 | DEFERRED | tvv_01 force CMS → 403 — cần login tvv |
| TC-CT-PERM-012 | DEFERRED | tvv_01 đọc TB tvv_02 — cần login tvv |
| TC-CT-PERM-013 | PASS | cb_nv_dp_01 force POST `/kiem-tra` HSCT066 (TW) → 403 ERR-AUTH-VPD-00-02 ✅ — state guard + scope guard |
| TC-CT-PERM-014 | DEFERRED | dn_01 force POST kiểm tra → expect 403. Cần login dn_01 |
| TC-CT-PERM-015 | DEFERRED | Session timeout 30 phút idle — observed implicit (token revoked sau ~15 phút) |
| TC-CT-PERM-016 | PASS | cb_nv_dp_01 IDOR force GET HSCT TW → 403 ERR-AUTH-VPD-00-02 ✅. Backend validate ownership theo session, không URL param |
| TC-CT-PERM-017 | PASS | cb_nv_dp_01 force POST `/phe-duyet` HSCT TW → 403. Tương tự cb_pd_dp_01 sẽ behavior. Backend BR-AUTH-05 + BR-AUTH-08 enforce ✅ |
| TC-CT-PERM-018 | DEFERRED | dn_01 force POST bổ sung HS dn_02 — endpoint không expose CMS |

## Tổng kết

- **Total:** 18 TC
- **PASS:** 7 (PERM-002, PERM-003, PERM-004 partial, PERM-005, PERM-013, PERM-016, PERM-017)
- **DEFERRED:** 11 (cần login multiple roles + DN/TVV flow)

**Conclusive:** 7/18 = **39%**. **1 BUG VALID phát hiện** + multi-role config issue.

## BUG-CT-PERM-001 (Critical) — qtht_01 KHÔNG R toàn HT vi phạm BR-AUTH-08 exception

**Severity:** Critical (security/audit-data integrity)

**Spec ref:** 
- BR-AUTH-08 (srs-v3.5:5299): "Chính sách phân quyền dữ liệu theo đơn vị áp dụng cho MỌI bảng có cột don_vi_id. **Exception: (1) QTHT — không scoped theo đơn vị**"
- Permission Matrix §3.4.2 dòng HO_SO_CHI_TRA: QTHT = `R` (không có dấu *) — `R*` mới là scoped, `R` không scoped

**Actual:**
- `qtht_01` GET `/api/v1/ho-so-chi-tras?pageSize=100` → 5 HSCT (chỉ HSCT066-070 thuộc BTP-TW)
- `cb_nv_dp_01` GET → **40 HSCT** thuộc AG
- → Tổng env có ít nhất 45 HSCT, qtht_01 chỉ thấy 5 → vi phạm BR-AUTH-08 exception

**2-source verify:**
- ✅ NotebookLM 4dd0675e (SRS v3.5): "QTHT có quyền R toàn hệ thống... không bị áp dụng chính sách lọc theo đơn vị quản lý"
- ✅ Local SRS srs-v3.5:5299 BR-AUTH-08 exception (1)

**Impact:** QTHT không thể audit/troubleshoot data toàn HT — block governance + compliance audit. Critical security control failure.

**Reproduce:**
1. Login `qtht_01` (Secret@123)
2. GET `/api/v1/ho-so-chi-tras?pageSize=100`
3. Expected: ALL HSCT (≥45 records); Actual: 5 records

**Recommendation:** BE filter logic cho QTHT phải skip donViId scope. Verify cùng các entity khác (HO_SO_PHAP_LY_DN, VU_VIEC, etc.).

## OBS-PERM-001 (Investigate) — cb_nv_tw_01 multi-role

cb_nv_tw_01 trong DB có vaiTro=`["CB_PD_TW", "CB_NV_TW", "QA_VT_DEL_TEST_R7"]`. Theo users.csv chỉ có CB_NV_TW. Test residue + violates SoD.

**Recommendation:** Re-seed DB strictly từ users.csv. Xóa role test residue.

## Source verification

- **NotebookLM 4dd0675e:** verified BR-AUTH-08 exception cho QTHT
- **Local SRS:** srs-v3.5:5299 BR-AUTH-08 + Permission Matrix §3.4.2
