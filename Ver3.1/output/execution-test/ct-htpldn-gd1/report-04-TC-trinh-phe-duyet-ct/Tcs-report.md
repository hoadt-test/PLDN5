# Tcs Report — 04-TC-trinh-phe-duyet-ct (6 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01
**Endpoint**: POST `/api/v1/chuong-trinh-htpls/:id/submit`

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-TR-CT-001 | Happy 🔴 | ✅ PASS | POST `/submit` với version=1 → 200, state DU_THAO → CHO_PHE_DUYET, version=2, nguoiGuiDuyetId=cb_nv_tw_01, ngayGuiDuyet=NOW (BR-DATA-05 audit log expected) |
| TC-TR-CT-002 | Happy 🟡 | ⏸️ DEFERRED | Notification CB PD cùng cấp — cần 2-session để verify notification panel |
| TC-TR-CT-003 | Neg 🔴 | ✅ PASS | POST `/submit` trên CHO_PHE_DUYET → 409 `ERR-STATE-XI-03-01` "Không thể gửi phê duyệt ở trạng thái hiện tại (CHO_PHE_DUYET)" (VN ✓) |
| TC-TR-CT-004 | Neg 🔴 | ⏸️ DEFERRED | Trình PD thiếu trường bắt buộc — cần tạo CT thiếu `doiTuong` rồi attempt submit. Backend có check pre-validate completeness không? Pending session #2 |
| TC-TR-CT-005 | Neg 🟡 | ⏸️ DEFERRED | CB PD trình PD → reject. Cần CB_PD-only user (cb_pd_tw_02 single role) |
| TC-TR-CT-006 | Edge 🟢 | ⏸️ DEFERRED | Concurrent submit 2 tab — token issue trong session này |

## Counts

- **PASS**: 2 (TC-TR-CT-001, TC-TR-CT-003)
- **DEFERRED**: 4

## Note

- Transition DU_THAO → CHO_PHE_DUYET verified via API. Notification verify cần UI/2-session (cb_pd_tw_01 nhận thông báo).
- TR-CT-001 happy path PASS dù sau đó BUG-CT-W24-001 (withdraw 500) ngăn hoàn flow re-submit cycle.
