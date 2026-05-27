# Tcs Report — 08-TC-permission-matrix (9 TC)

**Ngày**: 2026-05-11 (Session #1)
**Method**: Cross-user testing (cb_nv_dp_01, cb_pd_tw_01/02, qtht_01, nht_01, tvv_01, cg_01, dn_01)

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-PERM-CT-001 | Neg 🔴 | ⏸️ DEFERRED | CB NV ĐP chỉ thấy CT đơn vị mình — cần cb_nv_dp_01 session |
| TC-PERM-CT-002 | Neg 🔴 | ⏸️ DEFERRED | CB PD TW không duyệt CT BN — cần cb_pd_tw_02 |
| TC-PERM-CT-003 | Neg 🟡 | ⏸️ DEFERRED | CB NV BN không công bố CT ĐP — cần cb_nv_bn_01 |
| TC-PERM-CT-004 | Neg 🔴 | ⏸️ DEFERRED | NHT/TVV/CG/DN không truy cập module — cần 4 user role test |
| TC-PERM-CT-005 | Neg 🟡 | ⏸️ DEFERRED | QTHT chỉ READ — cần qtht_01 verify sidebar entry + nút action ẩn |
| TC-PERM-CT-006 | Neg 🟢 | ⏸️ DEFERRED | Unauthenticated → redirect /login — cần logout + deep-link test |
| TC-PERM-CT-007 | Happy 🟡 | ⏸️ DEFERRED | CB_PD positive Read DS CT — cần cb_pd_tw_02 single-role |
| TC-PERM-CT-008 | Neg 🔴 | ⏸️ DEFERRED | CB_PD KHÔNG có quyền Hủy/Rút trình/Công bố — cần cb_pd_tw_02 |
| TC-PERM-CT-009 | Neg 🟡 | ⏸️ DEFERRED | QTHT KHÔNG có lifecycle action — cần qtht_01 |

## Counts

- **PASS**: 0 (toàn bộ DEFERRED do cb_nv_tw_01 dual-role không tách permission)
- **DEFERRED**: 9

## Reason all deferred

`cb_nv_tw_01` đang đăng nhập có vai trò: **CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7** (3 roles) → mọi permission test cần single-role user khác để tách rõ:

| TC cần | User | Có trong users.csv |
|--------|------|--------------------|
| TC-001 | cb_nv_dp_01 (Sở TP AG) | ✓ |
| TC-002 | cb_pd_tw_02 single CB_PD_TW | ✓ |
| TC-003 | cb_nv_bn_01 (BKHĐT) | ✓ |
| TC-004 | nht_01 / tvv_01 / cg_01 / dn_01 | ✓ (4 user) |
| TC-005 / 009 | qtht_01 | ✓ |
| TC-006 | (logout state) | N/A |
| TC-007 / 008 | cb_pd_tw_02 | ✓ |

Tất cả user sẵn sàng. Chỉ cần session ổn định + thời gian re-login chuỗi (mỗi user 1 OTP cycle, ~90s wait/lần).

## Estimate Phase B re-run

- 7 user × ~2 min login = ~14 min login overhead
- 9 TC × ~30 sec = ~5 min testing
- **Total estimate**: 20-30 min cho B8 nếu session ổn định
