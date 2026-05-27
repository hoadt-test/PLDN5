# Tcs Report — 05-TC-phe-duyet-ct (10 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01 (dual-role: CB_PD_TW + CB_NV_TW)
**Endpoint**: POST `/api/v1/chuong-trinh-htpls/:id/approve` với body `{quyetDinh: DUYET|TU_CHOI, lyDoTuChoi?, ghiChuPheDuyet?, version}`

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-PD-CT-001 | Happy 🔴 | ⚠️ BLOCKED-BY-SOD | POST `/approve` với `quyetDinh=DUYET` cho CT do mình tạo → 403 `ERR-XI-04-04` "Người tạo không được phê duyệt chính bản ghi của mình". **SoD enforced** ✓ — cần cb_pd_tw_02 single-role để test happy path. Code/msg đúng |
| TC-PD-CT-002 | Happy 🔴 | ⏸️ DEFERRED | Reject happy path — cần khác user (SoD) |
| TC-PD-CT-003 | Neg 🔴 | ✅ PASS\* | POST `/approve` với `quyetDinh=TU_CHOI, lyDoTuChoi="x"` (length<10) → 422 `ERR-VAL-SYS-00-01` "lyDoTuChoi must be longer than or equal to 10 characters" (English). i18n gap (xem OBS-CT-W24-001). Functional reject OK |
| TC-PD-CT-004 | Neg 🔴 | ⏸️ DEFERRED | CB PD ĐP duyệt CT BN — cần cb_pd_dp_01 |
| TC-PD-CT-005 | Edge SPEC 🟡 | ⏸️ DEFERRED | BR-AUTH-05 cross-đơn vị cùng cấp ĐP — SPEC-CLARIFY-CT-01 cần BA |
| TC-PD-CT-006 | Neg 🟡 | ⏸️ DEFERRED | CB NV approve → reject — cần CB_NV-only user |
| TC-PD-CT-007 | Neg 🟡 | ✅ PASS | POST `/approve` với `quyetDinh=DUYET` trên DA_DUYET → 409 `ERR-STATE-XI-04-01` "Chương trình không ở trạng thái Chờ phê duyệt (hiện tại: DA_DUYET)" (VN ✓) |
| TC-PD-CT-008 | Edge 🟡 | ⏸️ DEFERRED | 2 CB PD duyệt cùng lúc — cần 2 CB_PD user + race condition |
| TC-PD-CT-009 | UI 🟢 | ⏸️ DEFERRED | Modal duyệt hiển thị tóm tắt CT — UI verify cần Phase B re-run with stable session |
| TC-PD-CT-010 | Happy 🟡 | ⏸️ DEFERRED | Notif CB NV sau khi PD duyệt — cần 2-session |

## Counts

- **PASS**: 2 (TC-PD-CT-003, TC-PD-CT-007)
- **SoD-confirmed (counts as PASS for security but blocks happy path test)**: 1 (TC-PD-CT-001)
- **DEFERRED**: 7

## Key finding

### ✅ SoD (Segregation of Duties) ENFORCED tốt

`ERR-XI-04-04` "Người tạo không được phê duyệt chính bản ghi của mình" — user nhiều role (CB_NV+CB_PD) không được approve CT do mình tạo. Đây là enforcement đúng nguyên tắc bảo mật, vượt mức minimum spec yêu cầu (BR-AUTH-05 chỉ nói cùng cấp). 

**Side effect cho QA**: Cần dùng cb_pd_tw_02 (CB_PD-only, không CB_NV) để test approve happy path. Hoặc 1 cb_nv_tw_02 tạo CT, cb_nv_tw_01/cb_pd_tw_01 approve.
