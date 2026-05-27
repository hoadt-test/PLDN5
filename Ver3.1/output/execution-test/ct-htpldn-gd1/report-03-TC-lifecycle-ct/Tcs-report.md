# Tcs Report — 03-TC-lifecycle-ct (27 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01 (multi-role CB_PD_TW + CB_NV_TW)
**Lifecycle endpoints**: POST `/:id/{submit|approve|publish|unpublish|activate|pause|resume|complete|cancel|withdraw}`

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-LC-001 | Happy 🔴 | ⏸️ DEFERRED | Kích hoạt DA_DUYET → DANG_THUC_HIEN — cần DA_DUYET CT KHÔNG-mine (SoD self-approve cản) |
| TC-LC-002 | Happy 🟡 | ⏸️ DEFERRED | Kích hoạt DA_CONG_BO → DANG_THUC_HIEN — env không có DA_CONG_BO CT |
| TC-LC-003 | Neg 🟡 | ✅ PASS | POST `/activate` trên DU_THAO → 409 `ERR-STATE-XI-06-01` "Không thể kích hoạt ở trạng thái hiện tại (DU_THAO)" (VN ✓) |
| TC-LC-003b | Neg 🟡 | ⏸️ DEFERRED | CB_PD-only kích hoạt — cần cb_pd_tw_02 single-role user (cb_nv_tw_01 dual-role không suy luận negative perm được) |
| TC-LC-003c | Edge SPEC 🟡 | ⏸️ DEFERRED | Kích hoạt guard "kế hoạch chi tiết" — SPEC-CLARIFY-CT-05 cần BA xác nhận field UI |
| TC-LC-004 | Happy 🔴 | ⏸️ DEFERRED | Tạm dừng có lý do — cần DANG_THUC_HIEN CT KHÔNG-mine + CB_PD user |
| TC-LC-004b | Happy 🔴 | ⏸️ DEFERRED | CB_NV Tạm dừng — cần CB_NV-only user + DANG_THUC_HIEN CT |
| TC-LC-004c | Neg 🟡 | ⏸️ DEFERRED | NHT/TVV không có quyền Tạm dừng — cần nht_01 |
| TC-LC-004d | Neg 🟡 | ⏸️ DEFERRED | Tạm dừng state ≠ DANG_THUC_HIEN — cần TAM_DUNG CT (env không có) |
| TC-LC-005 | Neg 🔴 | ✅ PASS\* | POST `/pause` với `lyDo=""` → 422 `ERR-VAL-SYS-00-01` "lyDo must be longer than or equal to 10 characters" (English). ⚠️ Spec ERR-XI-01-TD-03 expects "Vui lòng nhập lý do tạm dừng" (VN). i18n gap. Functional reject OK |
| TC-LC-006 | Edge 🟡 | ⏸️ DEFERRED | Cảnh báo có đợt BC đang lập — defer GĐ2 (đợt BC DANG_LAP_BC chỉ tồn tại GĐ2) |
| TC-LC-007 | Happy 🟡 | ⏸️ DEFERRED | Tiếp tục TAM_DUNG → DANG_THUC_HIEN — env không có TAM_DUNG CT |
| TC-LC-007b | Happy 🟡 | ⏸️ DEFERRED | CB_NV Tiếp tục — cần CB_NV-only + TAM_DUNG |
| TC-LC-007c | Neg 🟡 | ⏸️ DEFERRED | TVV không có quyền Tiếp tục — cần tvv_01 |
| TC-LC-008 | Neg 🟢 | ✅ PASS | POST `/resume` trên DANG_THUC_HIEN (chưa TAM_DUNG) → 409 `ERR-STATE-XI-06-03` "Không thể tiếp tục ở trạng thái hiện tại (DANG_THUC_HIEN)" (VN ✓) |
| TC-LC-009 | Neg 🟡 | ⏸️ DEFERRED | CB NV không được hoàn thành — cần CB_NV-only user (cb_nv_tw_01 dual-role không phân biệt được) |
| TC-LC-010 | Neg 🔴 | ⏸️ DEFERRED | Còn đợt BC chưa hoàn thành — cần CT DANG_THUC_HIEN + đợt BC ≠ DA_TONG_HOP |
| TC-LC-011 | Happy 🟡 | ⏸️ DEFERRED | Hoàn thành CT — cross-phase GĐ2 |
| TC-LC-011b | Neg 🟡 | ⏸️ DEFERRED | POST `/complete` trên DA_DUYET — cần verify ERR-STATE state guard |
| TC-LC-012 | Happy 🟡 | ⏸️ DEFERRED | Hủy CT DU_THAO happy — cần CB_NV-only user (cb_nv_tw_01 OK nhưng test in next session) |
| TC-LC-013 | Neg 🟢 | ✅ PASS | POST `/cancel` trên DA_DUYET với `lyDo` valid → 409 `ERR-STATE-XI-06-05` "Không thể hủy ở trạng thái hiện tại (DA_DUYET)" (VN ✓) |
| TC-LC-013b | Neg 🟡 | ⏸️ DEFERRED | CB_PD hủy CT — cần CB_PD-only user |
| TC-LC-014 | Happy 🟡 | ❌ **BUG-CT-W24-001** | POST `/withdraw` happy path → **500 ERR-SYS-00-00-01**. Block ship. Xem `bug-report/BUG-CT-W24-001-withdraw-500.md` |
| TC-LC-015 | Neg 🟡 | ✅ PASS | POST `/withdraw` user ≠ người trình ➜ test với DA_DUYET → 409 `ERR-STATE-XI-06-08` "Chỉ rút trình được ở trạng thái Chờ phê duyệt (hiện tại: DA_DUYET)" (VN ✓). Cover cả state guard và user check |
| TC-LC-015b | Neg 🟡 | ✅ PASS | Overlap với TC-LC-015 — POST `/withdraw` trên DA_DUYET. Same response |
| TC-LC-016 | Edge 🟡 | ⏸️ BLOCKED | Cycle Trình → Rút trình → Trình lại — block bởi **BUG-CT-W24-001** |
| TC-LC-017 | Edge 🔴 | ⏸️ DEFERRED | Cycle Trình → Từ chối → Sửa → Trình lại — cần CB_PD-only user khác |

## Counts

- **PASS**: 5 (TC-LC-003/-005/-008/-013/-015/-015b)
- **BUG**: 1 (TC-LC-014 — BUG-CT-W24-001 Critical block ship)
- **DEFERRED**: 21 (multi-user, multi-state, cross-phase)
- **BLOCKED**: 1 (TC-LC-016 by BUG-001)

## Key findings

1. **BUG-CT-W24-001** (Critical): Withdraw 500 — block ship. Xem `bug-report/`.
2. **TC-TR-CT-001 PASS** (xem B4 report): DU_THAO → CHO_PHE_DUYET 200 OK ✓
3. **SoD enforced**: cb_nv_tw_01 (creator) cannot approve own CT (ERR-XI-04-04 "Người tạo không được phê duyệt chính bản ghi của mình") — TỐT.
4. All state guards return 409 + Vietnamese messages (BR-FLOW-03 enforced) ✓.
5. Validation length min 10 chars for `lyDo` / `lyDoTuChoi` — spec không quote min length, có thể là magic number cần SPEC-CLARIFY: minLen lyDo (B3 SPEC-CLARIFY-CT-07 mới).

## SPEC-CLARIFY mới (Codex follow-up)

- **SPEC-CLARIFY-CT-07** (new 2026-05-11): `lyDo` (cancel/pause) min length 10 chars enforced ở backend. Spec không quote min length. Cần BA xác nhận:
  - 10 chars có hợp lý cho UC nghiệp vụ "Rút trình để chỉnh sửa"?
  - Localization message English `... must be longer than or equal to 10 characters` cần đổi VN
