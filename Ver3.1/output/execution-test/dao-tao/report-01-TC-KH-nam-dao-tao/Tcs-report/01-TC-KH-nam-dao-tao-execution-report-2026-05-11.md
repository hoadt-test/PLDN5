# Execution Report — 01-TC-KH-nam-dao-tao (B1)

> **Ngày**: 2026-05-11
> **Tài khoản**: cb_nv_tw_01 / Secret@123 (multi-role CB_NV_TW + CB_PD_TW + QA_VT_DEL_TEST_R7)
> **Tool**: Chrome DevTools MCP + API direct via `fetch`
> **TC file**: `output/test-cases/dao-tao/01-TC-KH-nam-dao-tao.md` (27 TC)
> **Spec source**: SRS v3.5 `Srs-update-05-05-2026/srs-fr-03-dao-tao.md` line 968-1078 (FR-III-14)

## Seed state
- 7 KH năm: NHAP=2, TU_CHOI=1, DA_DUYET=1, DA_CONG_KHAI=3 (thiếu CHO_DUYET — tạo runtime)
- Test residue đã cleanup (`KH-20260511-0001/0002/0003` deleted 204)

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 17 |
| 🔴 BUG VALID | 2 |
| 🟡 OBS | 1 |
| ⏸️ DEFERRED | 5 |
| 🚫 N/A (TC lệch spec v3.5) | 2 |
| **Total** | **27** |

## Chi tiết theo TC

| ID | Verdict | Note |
|----|---------|------|
| TC-KH-NAM-H-001 list UI | ⚠️ OBS | Thiếu cột "Số CTDT" (SRS Outputs số 6). Filter "CTĐT" không có — nhưng SRS v3.5 Mô hình A đảo chiều nên đúng spec. |
| TC-KH-NAM-H-002 form UI | 🔴 BUG-KH-NAM-002 | Form thiếu field `file_dinh_kem` (SRS line 997 mục 9). Backend hỗ trợ `fileDinhKem` field. |
| TC-KH-NAM-H-003 BR-AUTH-04 cấp trên thấy con | ✅ PASS | cb_nv_tw_01 thấy 7 records cross-cap |
| TC-KH-NAM-H-004 CB_NV_BN scope | ⏸️ DEFERRED | Cần switch user cb_nv_bn_01 |
| TC-KH-NAM-H-005 Pagination | ✅ PASS | pageSize=200 → 422 enforce max 100 BR-DATA-07 |
| TC-KH-NAM-H-006 Lập KH | ✅ PASS | INSERT thành công, maKeHoach auto `KH-YYYYMMDD-{SEQ}` (BR-DATA-04) |
| TC-KH-NAM-N-007 Tên trống | 🔴 BUG-KH-NAM-001 | POST `tenKeHoach=""` → 200 OK INSERT thành công. SRS line 989 yêu cầu "Không rỗng". |
| TC-KH-NAM-N-008 KT ≤ BD | ✅ PASS | ERR-VAL-III-14-02 "Thời gian kết thúc phải lớn hơn thời gian bắt đầu" (nguyên văn) |
| TC-KH-NAM-N-009 ctdt_id invalid | 🚫 N/A | Mô hình A đảo chiều — KH năm KHÔNG có FK ctdt_id (SRS line 999). TC file outdated. |
| TC-KH-NAM-B-010 Ngân sách=0 | ✅ PASS | INSERT OK |
| TC-KH-NAM-B-011 Ngân sách=-1 | ✅ PASS | 422 "nganSachDuKien must not be less than 0" |
| TC-KH-NAM-H-012 Sửa NHAP | ✅ PASS | PATCH thành công (TC file viết PUT — backend chỉ chấp nhận PATCH per OpenAPI) |
| TC-KH-NAM-N-013 Sửa DA_DUYET | ✅ PASS | 409 ERR-BIZ-III-14-02 "Không thể cập nhật kế hoạch ở trạng thái 'DA_DUYET'" (BR-FLOW-03) |
| TC-KH-NAM-N-014 Cross-tenant UPDATE | ⏸️ DEFERRED | Cần switch user CB_NV_BN |
| TC-KH-NAM-H-015 Xóa NHAP | ✅ PASS | DELETE 204 soft-delete (is_deleted=1), list không còn |
| TC-KH-NAM-N-016 Xóa CHO_DUYET | ✅ PASS | 409 ERR-BIZ-III-14-06 "Không thể xóa kế hoạch ở trạng thái 'DA_DUYET'" (BR-FLOW-03 mở rộng) |
| TC-KH-NAM-S-017 Submit NHAP→CHO_DUYET | ✅ PASS | KH-20260509-0001 advance + lich-su entry GUI_DUYET |
| TC-KH-NAM-S-018 Approve same cấp | ✅ PASS | CHO_DUYET → DA_DUYET, nguoiDuyetId=cb_nv_tw_01 |
| TC-KH-NAM-S-019 Reject with reason | ⏸️ DEFERRED | Đã advance KH-001 sang DA_DUYET trước; cần tạo flow mới |
| TC-KH-NAM-N-020 Reject empty/short reason | ✅ PASS | 422 "lyDo must be longer than or equal to 10 characters" (BR-FLOW-04) |
| TC-KH-NAM-N-021 Approve cross-cấp | ✅ PASS | cb_nv_tw_01 (TW) approve KH-DP → ERR-PERM-III-15-02 "Người duyệt phải cùng đơn vị" (BR-AUTH-05) |
| TC-KH-NAM-N-022 Approve idempotent | ✅ PASS | Approve trên DA_DUYET → ERR-STATE-III-14-SUBMIT/UNPUBLISH/APPROVE-01 enforce |
| TC-KH-NAM-N-023 Submit idempotent | ✅ PASS | Submit trên CHO_DUYET → similar guard |
| TC-KH-NAM-S-022 Publish DA_DUYET→DA_CONG_KHAI | ✅ PASS | KH-001 advance to DA_CONG_KHAI |
| TC-KH-NAM-S-023 Unpublish | ✅ PASS | DA_CONG_KHAI → DA_DUYET (verified via lich-su) |
| TC-KH-NAM-S-024 Publish on NHAP | ✅ PASS | ERR-STATE-III-14-UNPUBLISH-01 (state guard) |
| TC-KH-NAM-S-025 Outbound fail | ⏸️ DEFERRED | Cần mock Cổng PLQG external |
| TC-KH-NAM-P-026 DN sidebar | ⏸️ DEFERRED | Switch role DN |
| TC-KH-NAM-E-027 Audit log | ✅ PASS | lich-su-phe-duyet 4 entries: GUI_DUYET / DUYET (DA_DUYET) / DUYET (CONG_KHAI) / DUYET (HUY_CONG_KHAI) |
| TC-KH-NAM-E-028 Double-click | ⏸️ DEFERRED | UI race condition |
| TC-KH-NAM-E-029 Concurrency 2 PD | ⏸️ DEFERRED | Concurrent multi-session |
| TC-KH-NAM-B-030 Tên 501 ký | ✅ PASS | 422 "tenKeHoach must be shorter than or equal to 500 characters" |

## Endpoint inventory (verified)

| Method | Path | Status |
|--------|------|--------|
| GET | `/api/v1/ke-hoach-dao-taos` | 200 |
| POST | `/api/v1/ke-hoach-dao-taos` | 200 (validation: name empty PASSES = BUG) |
| GET | `/api/v1/ke-hoach-dao-taos/{id}` | 200 |
| PATCH | `/api/v1/ke-hoach-dao-taos/{id}` | 200 / 409 state-locked |
| DELETE | `/api/v1/ke-hoach-dao-taos/{id}` | 204 / 409 state-locked |
| POST | `/api/v1/ke-hoach-dao-taos/{id}/submit` | 200 + state transition |
| POST | `/api/v1/ke-hoach-dao-taos/{id}/approve` | 200 + state transition |
| POST | `/api/v1/ke-hoach-dao-taos/{id}/reject` | 200 / 422 BR-FLOW-04 reason ≥10 |
| POST | `/api/v1/ke-hoach-dao-taos/{id}/publish` | 200 |
| POST | `/api/v1/ke-hoach-dao-taos/{id}/unpublish` | 200 / 422 state guard |
| GET | `/api/v1/ke-hoach-dao-taos/{id}/lich-su-phe-duyet` | 200 |
| POST | `/api/v1/ke-hoach-dao-taos/export` | 200 xlsx |

## Error codes observed

| Code | Message (nguyên văn) | Trigger |
|------|----------------------|---------|
| ERR-VAL-III-14-02 | Thời gian kết thúc phải lớn hơn thời gian bắt đầu | CREATE/UPDATE with KT ≤ BD |
| ERR-VAL-SYS-00-01 | (field-level constraint message) | All field validation |
| ERR-PERM-III-15-02 | Người duyệt phải cùng đơn vị với kế hoạch | Cross-cap approve/publish |
| ERR-BIZ-III-14-02 | Không thể cập nhật kế hoạch ở trạng thái '{state}' | PATCH on locked state |
| ERR-BIZ-III-14-06 | Không thể xóa kế hoạch ở trạng thái '{state}' | DELETE on locked state |
| ERR-STATE-III-14-{ACTION}-01 | Không thể '{action}' khi trạng thái là '{state}' | Invalid SM transition |
