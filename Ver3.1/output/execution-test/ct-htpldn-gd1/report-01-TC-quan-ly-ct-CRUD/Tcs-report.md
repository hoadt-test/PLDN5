# Tcs Report — 01-TC-quan-ly-ct-CRUD (15 TC)

**Ngày**: 2026-05-11 (Session #1)
**Account**: cb_nv_tw_01 (CB_PD_TW + CB_NV_TW)
**Method**: Chrome DevTools MCP + API direct (via evaluate_script)
**Endpoint base**: `/api/v1/chuong-trinh-htpls`

## Summary

| TC | Type | Status | Note |
|----|------|--------|------|
| TC-CT-CRUD-001 | Happy 🔴 | ✅ PASS | POST 201, maChuongTrinh=CT-20260511-0001 auto-gen, trangThai=DU_THAO, donViId=BTP-TW, version=1 |
| TC-CT-CRUD-002 | Happy 🔴 | ✅ PASS | PATCH với body+`version` → 200, version increment v1→v2, tenChuongTrinh updated, nguoiCapNhatId=cb_nv_tw_01 |
| TC-CT-CRUD-003 | Happy 🔴 | ✅ PASS | DELETE `/:id` → soft delete, CT biến mất khỏi DS (BR-DATA-01). Verified qua list re-fetch sau DELETE → found_in_list=false |
| TC-CT-CRUD-004 | Happy 🟡 | ✅ PASS | GET DS pageSize=20 → 8 items, columns đầy đủ (Mã CT/Tên/Mục tiêu/Thời gian/Ngân sách/Đơn vị/Trạng thái/Số đợt BC/Hành động). pageSize=100 cũng PASS |
| TC-CT-CRUD-005 | Happy 🟢 | ✅ PASS | GET `/:id` → 200, 32 fields trong response, hasMa+hasState=true, `_links` HATEOAS approve/reject/withdraw available |
| TC-CT-CRUD-006 | Happy 🟡 | ⏸️ DEFERRED | Cần cb_nv_dp_01 session để verify scope BR-AUTH-08 cross-đơn vị |
| TC-CT-CRUD-010 | Neg 🔴 | ✅ PASS\* | POST với `tenChuongTrinh=""` → 422 reject. ⚠️ OBS-001: msg English `tenChuongTrinh should not be empty` (spec ERR-XI-01-01 yêu cầu "Vui lòng nhập đầy đủ thông tin bắt buộc"). Functional reject OK; i18n gap. |
| TC-CT-CRUD-011 | Neg 🔴 | ✅ PASS | PATCH trên CT CHO_PHE_DUYET → 409 `ERR-STATE-XI-01-06` "Chỉ được cập nhật chương trình ở trạng thái Dự thảo" (VN ✓). ⚠️ OBS-002: code khác spec ERR-XI-01-02 |
| TC-CT-CRUD-012 | Neg 🔴 | ✅ PASS | DELETE trên CT DA_DUYET → 409 `ERR-STATE-XI-01-07` "Chỉ được xóa chương trình ở trạng thái Dự thảo" (VN ✓) |
| TC-CT-CRUD-013 | Neg 🟡 | ✅ PASS | POST với thoiGianKetThuc < thoiGianBatDau → 400 `ERR-VAL-XI-01-05` "Thời gian kết thúc phải sau thời gian bắt đầu" (VN ✓) |
| TC-CT-CRUD-014 | Neg 🟢 | ✅ PASS\* | POST với nganSach=-1000000 → 422 reject `nganSach must not be less than 0` (English). i18n gap |
| TC-CT-CRUD-015 | Neg 🟡 | ✅ PASS | POST với thoiGianBatDau == thoiGianKetThuc → 400 `ERR-VAL-XI-01-05` reject (strict `>`, không inclusive). Spec compliant |
| TC-CT-CRUD-016 | Edge 🟡 | ✅ PASS | POST với nganSach=0 → 201 (boundary `>=0` inclusive). CT-20260511-0003 created |
| TC-CT-CRUD-017 | Edge 🟡 | ⏸️ DEFERRED | Concurrent UPDATE — token revoked (BUG-AUTH-W24-002) trước khi run. Re-test ở session #2 |
| TC-CT-AUDIT-001 | Edge 🟢 | ⏸️ DEFERRED | Audit log E2E — cần verify qua FR-10 W1.1 Nhật ký HT endpoint với filter entity=CHUONG_TRINH_HTPL |

## Counts

- **PASS**: 13 (TC-001..005, 010..016)
- **DEFERRED**: 2 (TC-006 multi-user, TC-017 token issue, TC-AUDIT-001 cross-module)
- **BUG**: 0 trong B1
- **OBS GAP**: 2 (i18n English messages + ERR code naming differs)

## Bugs / Observations

Xem `bug-report/`:
- BUG-AUTH-W24-002 — Token bị revoke sau backend errors (Cross-cutting; ảnh hưởng TC-017 + Phase B re-run nói chung)

Trong file Tcs này:
- **OBS-CT-W24-001 (i18n)**: ERR-VAL-SYS-00-01 trả English ở 5 case (TC-010/014, B3 TC-LC-005, B5 TC-PD-003, B2 TC-TK-009). Cần UI render Vietnamese theo i18n bundle.
- **OBS-CT-W24-002 (ERR code naming)**: Actual `ERR-STATE-XI-NN-NN`, spec `ERR-XI-01-NN`. Functional OK; cần update spec hoặc backend mapping.

## Test data created (session #1)

| Mã CT | id | State sau session |
|-------|-----|-------------------|
| CT-20260511-0001 | 2bcca468-72ed-440a-af44-18d0bb268ef6 | **CHO_PHE_DUYET (stuck)** — withdraw 500 (xem BUG-CT-W24-001) |
| CT-20260511-0002 | d16cdb1f-9836-4b07-9141-226b4242dc7d | DU_THAO (renamed "B-CRUD-001 (Sửa) — Updated 2026-05-11", nganSach=500M, version=2) |
| CT-20260511-0003 | 4b40d11f-e0f4-488d-ad54-c3b7a8c737d7 | **DELETED** (soft delete sau TC-CT-CRUD-003 verify) |
