# Bug Report — Phase B5 (05-TC-khoa-hoc-quan-ly)

## BUG-KH-001 (Major) — Submit không enforce guard "≥1 bài giảng"

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Workflow integrity |
| **Module** | FR-III-05 (UC24) `/submit` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-S-017 |
| **2-source** | ✅ SRS srs-fr-03-dao-tao.md line 71 + Plan overview §2.2 line 96-97: "DU_THAO → CHO_DUYET (guard: ≥1 bài giảng)". ERR-KH-05 nguyên văn "Trình duyệt KH không có bài giảng" |

**Steps**:
1. CREATE KH với `giangVienIds=[c8005a66-...]`, KHÔNG có baiGiangIds
2. POST `/api/v1/khoa-hocs/{id}/submit` → 200 OK, state CHO_DUYET

**Expected**: 422 ERR-KH-05 "Trình duyệt KH không có bài giảng" (SRS line 71 + Plan §2.3 ERR-KH-05).

**Actual**: 200 OK, state CHO_DUYET, KHÔNG có bài giảng kèm theo.

**Suggested fix**: BE thêm guard ở `submit` endpoint: `COUNT(BAI_GIANG WHERE khoa_hoc_id = X AND is_deleted=0) ≥ 1` else reject ERR-KH-05.

---

## BUG-KH-003 (Major) — Self-reject allowed (BR-AUTH-05 SoD inconsistency)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Workflow integrity / SoD inconsistency |
| **Module** | FR-III-05 (UC24) `/reject` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-S-019 |
| **2-source** | ⚠️ GAP — SRS BR-AUTH-05 (srs-v3.5 line 5296) chỉ quote "cùng cấp" KHÔNG quote SoD strict. BE thực tế ENFORCE SoD trên `/approve` (ERR-AUTH-III-15-03). Inconsistency giữa 2 endpoints cùng BR. |

**Steps**:
1. cb_nv_tw_01 CREATE + SUBMIT KH (state CHO_DUYET, nguoiGuiDuyetId=cb_nv_tw_01)
2. Cùng cb_nv_tw_01 (có CB_PD_TW role) POST `/reject` với lyDo ≥10 ký tự
3. **Expected**: 403 ERR-AUTH-III-15-03 hoặc tương đương "Người gửi duyệt không được tự từ chối"
4. **Actual**: 200 OK, state DU_THAO

**Cross-ref**: CTĐT cũng có cùng behavior (BUG-CTDT-001 self-reject allowed).

**Suggested fix**: BE thêm guard `nguoi_gui_duyet_id != current_user_id` cho cả `/approve` VÀ `/reject` cùng entity, đồng bộ với CTĐT.

---

## BUG-KH-004 (Major) — Cancel/HUY DU_THAO → 409 invalid transition

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Workflow gap |
| **Module** | FR-III-05 (UC24) `/cancel` |
| **Status** | OPEN — VALID |
| **TC** | TC-KH-H-015 + TC-KH-S-026 |
| **2-source** | ✅ Plan overview §2.2 dòng 105: "DU_THAO\|CHO_DUYET\|DA_DUYET → HUY : CB NV (guard: chưa có HV / chưa diễn ra)". SRS C.2 SM-KHOAHOC có HUY transition. |

**Steps**:
1. CREATE KH state DU_THAO
2. POST `/api/v1/khoa-hocs/{id}/cancel` với lyDo ≥10
3. **Expected**: 200 OK, state HUY
4. **Actual**: 409 ERR-STATE-III-15-01 "Transition CANCEL is not valid for current state DU_THAO"

Tương tự cho CHO_DUYET: 409 same error.

**Workaround hiện tại**: DU_THAO/CHO_DUYET phải delete (BUG-KH-005 lại trả 500) hoặc withdraw → DU_THAO rồi không có cách hủy.

**Suggested fix**: BE bổ sung CANCEL transition cho DU_THAO/CHO_DUYET states.

---

## BUG-KH-005 (Critical) — DELETE DU_THAO → 500 server error

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Unhandled exception |
| **Module** | FR-III-05 (UC24) DELETE /khoa-hocs/{id} |
| **Status** | OPEN — VALID |
| **2-source** | ✅ FR-III-05 Processing Xóa: soft-delete DU_THAO allowed (BR-DATA-01) |

**Steps**:
1. CREATE KH DU_THAO
2. DELETE `/api/v1/khoa-hocs/{id}` với version
3. **Expected**: 204 No Content, soft delete (is_deleted=1)
4. **Actual**: 500 ERR-SYS-00-00-01 "Lỗi hệ thống, vui lòng thử lại sau". RequestId 87b06b04-3cc4-4ac3-a81f-2fbb195b97cd

**Suggested fix**: BE check stack trace cho endpoint. Có thể FK constraint vi phạm hoặc cascade chưa handled.

**Impact**: CB NV không thể cleanup KH test/sai sót. Cùng với BUG-KH-004 (cancel block), KH DU_THAO bị stuck.

---

## OBS-KH-001 (Investigate) — publish/unpublish KHÔNG ghi lich-su-phe-duyet

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Investigate — Audit trail gap |
| **Module** | FR-III-05 (UC24) /publish, /unpublish |
| **Status** | OBSERVED |
| **2-source** | ✅ BR-DATA-05 yêu cầu audit trail mọi action thay đổi state/data |

**Mô tả**: GET `/api/v1/khoa-hocs/{id}/lich-su-phe-duyet` trên KH-006 (đã publish + unpublish + re-publish) chỉ trả 4 entries: CREATE / GUI_DUYET / DUYET / HUY (legacy). KHÔNG có entries PUBLISH/UNPUBLISH.

**Expected**: Mỗi action publish/unpublish ghi 1 entry với hanhDong='PUBLISH'/'UNPUBLISH'.

**Recommendation**: BE thêm audit log cho publish/unpublish + start/finish/submit-result/approve-result.

---

## OBS-KH-002 (Investigate) — `dang-ky-dao-taos` sample item có id="" + ngayDiemDanh=""

KH-001 `dang-ky-dao-taos` query trả 1 item nhưng sample `id=""` và `ngayDiemDanh=""`. Có thể API trả về placeholder hoặc actual diem-danh chưa được tạo. Cần verify schema response.

---

## SPEC-CLARIFY

| ID | Câu hỏi |
|----|--------|
| SPEC-CLARIFY-DT-KH-01 | DA_CONG_KHAI là 1 state hay là flag `congKhai` derived? BE dùng flag, UI có thể dùng combined view |
| SPEC-CLARIFY-DT-KH-02 | BR-AUTH-05 SoD: BE enforce trên `/approve` nhưng KHÔNG enforce trên `/reject`. Đúng spec không? Cần BA quote nguyên văn |
| SPEC-CLARIFY-DT-KH-03 | Cancel transitions: BE chỉ allow DA_DUYET/DA_CONG_KHAI. Spec Plan §2.2 line 105 cho DU_THAO/CHO_DUYET/DA_DUYET. Cập nhật which? |
| SPEC-CLARIFY-DT-KH-04 | Tab Lịch học có endpoint GET `/khoa-hocs/{id}/lich-hocs` trả empty cho mọi KH test. Lịch học manual create hay AT? |
