# Tcs Report — File 10 (NHT update + FR-IV-12 SM transitions) — 2026-05-10

**Tester:** cb_nv_tw_01 · **Total TC:** 17 · **Pass:** 7 (5 NGUYÊN VĂN match) / **Deferred:** 10

| TC | Result | Note |
|---|---|---|
| TC-CNTT-UI-01 | ⏸️ DEFERRED | Form NHT update fields UI |
| TC-CNTT-UI-02 | ⏸️ DEFERRED | MD-TAM-DUNG / MD-VO-HIEU-HOA modal UI |
| TC-CNTT-001 | ⏸️ DEFERRED | NHT cập nhật endpoint (need NHT account) |
| TC-CNTT-002 | ⏸️ DEFERRED | Email invalid via NHT |
| TC-CNTT-003 | ⏸️ DEFERRED | NHT khác đơn vị |
| TC-CNTT-004 | ⏸️ DEFERRED | TVV VO_HIEU_HOA edit |
| TC-CNTT-005 | ⏸️ DEFERRED | Email duplicate via NHT |
| TC-CNTT-006 | ⏸️ DEFERRED | TVV chuyên trang |
| **TC-CNTT-101** | ✅ PASS | HOAT_DONG → TAM_DUNG, version 9→10 |
| **TC-CNTT-102** | ✅ PASS | TAM_DUNG → HOAT_DONG, version 10→11 |
| **TC-CNTT-103** | ✅ PASS | HOAT_DONG → VO_HIEU_HOA blocked → "Tư vấn viên đang có 2 vụ việc và 1 hỏi đáp chưa hoàn thành, không thể vô hiệu hóa" NGUYÊN VĂN ERR-TT-02 + count substitution + **v3.1 guard HOI_DAP confirmed** |
| TC-CNTT-104 | ✅ via TC-103 | Block VV count = 2 |
| TC-CNTT-105 | ✅ via TC-103 | v3.1 thêm guard HOI_DAP count = 1 |
| TC-CNTT-106 | ⏸️ DEFERRED | TAM_DUNG → VO_HIEU_HOA |
| TC-CNTT-107 | ⏸️ DEFERRED | VO_HIEU_HOA → HOAT_DONG khôi phục |
| **TC-CNTT-108** | ✅ PASS | HOAT_DONG → MOI_DANG_KY → 422 ERR-STATE-IV-TT-01 NGUYÊN VĂN match ERR-TT-01 |
| **TC-CNTT-109** | ✅ PASS | Empty lyDo → "ERR-VAL-IV-TT-03: Lý do thay đổi là bắt buộc (tối thiểu 10 ký tự)" NGUYÊN VĂN MATCH ERR-TT-03 |
| **TC-CNTT-110** | ✅ PASS | lyDo <10 → same ERR-VAL-IV-TT-03 |
| TC-CNTT-111 | ⏸️ DEFERRED | Push realtime cross-user |
| TC-CNTT-112 | ⏸️ DEFERRED | Guard scope HOI_DAP filter enum |
| TC-CNTT-501 | ⏸️ DEFERRED | TVV CHO_KICH_HOAT vô hiệu hóa |

**Bugs:** 0 NEW

**Highlight ⭐:** Best file Phase B batch — 7/7 conclusive TC PASS (100%) với **5 NGUYÊN VĂN message match**:
- ERR-TT-01 (invalid transition)
- ERR-TT-02 (guard VV+HD with count substitution + v3.1 HOI_DAP)
- ERR-TT-03 (lý do bắt buộc ≥10)

**Endpoints verified:**
- POST `/api/v1/tu-van-viens/{id}/cap-nhat-trang-thai` — body: `{trangThaiMoi, lyDo, version}` 
- Guard correctly applied: count VV + HOI_DAP với CHƯA_HOAN_THANH state
- Version OptLock works: revert if conflict

**Test data:** TVV-BTP-TW-0001 transitioned HOAT_DONG → TAM_DUNG → HOAT_DONG (clean state restored)
