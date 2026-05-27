# Tcs Report — 06-TC-cong-bo-ct (9 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01
**Endpoints**: POST `/api/v1/chuong-trinh-htpls/:id/publish` + `/unpublish`

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-CB-CT-001 | Happy 🔴 | ⏸️ DEFERRED | Publish DA_DUYET → DA_CONG_BO. Block bởi SoD trên CT mình tạo + cần Cổng PLQG outbound API mock check. Khi chạy được cần verify `laCongBo=true`, `ngayCongBo=NOW`, network call ra Cổng PLQG |
| TC-CB-CT-002 | Neg 🔴 | ⏸️ DEFERRED | API Cổng PLQG fail → rollback DA_DUYET. Cần mock outbound API trả 5xx |
| TC-CB-CT-003 | Happy 🔴 | ⏸️ DEFERRED | Unpublish DA_CONG_BO → DA_DUYET. Env không có DA_CONG_BO CT |
| TC-CB-CT-004 | Neg 🔴 | ✅ PASS | POST `/publish` trên DU_THAO → 409 `ERR-STATE-XI-05-01` "Không thể công bố ở trạng thái hiện tại (DU_THAO)" (VN ✓) |
| TC-CB-CT-005 | Neg 🟡 | ⏸️ DEFERRED | CB PD không được publish (chỉ CB_NV) — cần CB_PD-only user |
| TC-CB-CT-006 | Neg 🟡 | ⏸️ DEFERRED | CB NV BN không publish CT ĐP — cần cb_nv_bn_01 + CT ĐP DA_DUYET |
| TC-CB-CT-007 | Edge 🟢 | ✅ PASS | POST `/publish` trên CT đã quá DA_DUYET (state=DANG_THUC_HIEN) → 409 `ERR-STATE-XI-05-01` (VN ✓). Cover dup-publish state guard |
| TC-CB-CT-008 | Edge 🟡 | ⏸️ DEFERRED | 2 tab publish concurrent — race condition + Cổng PLQG mock |
| TC-CB-CT-009 | Edge SPEC 🟡 | ⏸️ DEFERRED | Publish CT đã quá hạn — SPEC-CLARIFY-CT-04 cần BA xác nhận |

## Counts

- **PASS**: 2 (TC-CB-CT-004, TC-CB-CT-007)
- **DEFERRED**: 7

## Key finding

- State guards trên publish endpoint đầy đủ với VN messages ✓
- Cổng PLQG outbound check chưa verify được — cần Phase B re-run với:
  - Mock Cổng PLQG (cho TC-002 rollback)
  - DA_CONG_BO CT pre-seeded (cho TC-003 unpublish)
  - CB_PD-only user (TC-005)
  - cb_nv_bn_01 + CT ĐP DA_DUYET (TC-006)
