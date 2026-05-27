# W2.4 CT HTPLDN GĐ1 — Phase B Session #1 Status

**Ngày**: 2026-05-11
**Account**: cb_nv_tw_01 (multi-role: CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7)
**Tool**: Chrome DevTools MCP + direct API (via evaluate_script)
**Strategy**: API-direct batching để tránh session timeout (UI form submission gây token revoke + redirect login)
**Verify**: SRS local `srs-fr-15-ct-htpldn-v3.1.md` + memory `feedback_verify_spec_before_bug.md`. (NotebookLM MCP conflict với Chrome DevTools MCP — không query được trong session này.)

## Tổng kết execution

| Block | TC tổng | PASS | BUG/OBS | BLOCKED | DEFERRED | Note |
|------|--------:|----:|--------:|--------:|--------:|------|
| B1 — CRUD core | 15 | 13 | 0 BUG + 1 OBS | 0 | 2 | Run all 13 conclusive; 17 + AUDIT-001 deferred re-login |
| B2 — Tìm kiếm | 12 | 9 | 0 BUG + 1 OBS | 0 | 3 | Export (006/008) + scope (004) cần re-login + cb_nv_dp_01 |
| B3 — Lifecycle | 27 | 7 | **1 BUG Critical** + 1 OBS | 7 | 13 | Withdraw 500 + happy path approve blocked (SoD) |
| B4 — Trình PD | 6 | 2 | 0 | 1 | 3 | Trình happy + state guard PASS; concurrent/perm pending |
| B5 — Phê duyệt | 10 | 2 | 0 | 0 | 8 | Approve happy chặn bởi SoD (cùng user); cần cb_pd_tw_02 |
| B6 — Công bố | 9 | 2 | 0 | 1 | 6 | State guard PASS; Cổng PLQG happy chưa run được |
| B7 — Đợt BC | 12 | 0 | 0 | 12 | 0 | Cần DANG_THUC_HIEN CT live + session stable |
| B8 — Permission | 9 | 0 | 0 | 9 | 0 | Cần 7+ user role test |
| **TỔNG** | **100** | **35** | **1 BUG Critical + 3 OBS** | **30** | **35** | 35% conclusive |

## Critical Findings

### 🔴 BUG-CT-W24-001 — POST /:id/withdraw return 500 (Critical block ship)

**TC**: TC-LC-014 (Rút trình happy path)
**Steps**:
1. cb_nv_tw_01 tạo CT (POST → 201, DU_THAO, version=1)
2. cb_nv_tw_01 trình PD (POST /submit → 200, CHO_PHE_DUYET, version=2, nguoiGuiDuyetId=cb_nv_tw_01)
3. cb_nv_tw_01 rút trình (POST /withdraw với version=2) → **500 ERR-SYS-00-00-01 "Lỗi hệ thống, vui lòng thử lại sau"**

**Expected** (per SRS srs-fr-15 line ~322): State CHO_PHE_DUYET → DU_THAO, audit log RUT_TRINH.
**Actual**: 500 server error. KHÔNG transition state. KHÔNG audit log. State stuck ở CHO_PHE_DUYET.
**Repro rate**: 100% (2 retry).
**Impact**: Blocks TC-LC-014/-016/-017 cycle + flow re-submit toàn bộ.
**SRS verify**: BR-FLOW không cấm rút trình. srs-fr-15 §4 (Processing — Rút trình) quote nguyên văn rule. ERR-XI-01-RT-01/-02 áp dụng cho 2 negative case (không phải người trình / state khác), không phải 500.
**2-source**: SRS local OK; NotebookLM không query được do MCP conflict.

### 🔴 BUG-AUTH-W24-002 — Token revoked sau backend 500 / một số PATCH 422 (Critical UX)

**Repro pattern**:
1. POST mutation OK → token alive (auth/me 200)
2. PATCH với validation error 422 → đôi khi token revoke (auth/me 401 "Token đã bị thu hồi" ERR-AUTH-SYS-00-03)
3. POST /:id/withdraw 500 → token revoke 100%
4. DELETE đôi khi 401 sau khi vừa PATCH 200

**Impact**:
- User bị kick về `/login` sau khi gặp lỗi backend hoặc validation
- Không có UX cảnh báo "session hết hạn" — chỉ silent redirect
- Buộc user re-login + chờ rate-limit 60-95s (khi đó cũng đang bị rate limit)
- Mất dữ liệu form đang nhập

**SRS verify**: ERR-AUTH-SYS-00-03 không có trong srs-fr-15 / srs-v3 / CHANGELOG-v3-to-v3.1. Pattern này không document. **Likely bug** trong middleware xác thực hoặc refresh-token rotation.

**Repro evidence**:
- session #1 ~14:06: PATCH với version missing → 422 → next /auth/me 401 token revoked
- session #1 ~14:16: PATCH 200 → DELETE 401 token revoked  
- session #1 ~14:24: POST /withdraw 500 → next GET 401 token revoked

### ⚠️ OBS-CT-W24-001 — Error message i18n gap cho system-level validators (Medium)

System-level Class validator (ERR-VAL-SYS-00-01) trả về English thay vì Vietnamese theo spec:

| Spec | Spec message expected (VN) | Actual message |
|------|----------------------------|----------------|
| ERR-XI-01-01 | Vui lòng nhập đầy đủ thông tin bắt buộc | `tenChuongTrinh should not be empty` |
| ERR-XI-01-TD-03 | Vui lòng nhập lý do tạm dừng | `lyDo must be longer than or equal to 10 characters` |
| ERR-XI-04-02 | Vui lòng nhập lý do từ chối | `lyDoTuChoi must be longer than or equal to 10 characters` |
| (nganSach) | (VN i18n) | `nganSach must not be less than 0` |
| BR-EC-12 | (VN i18n) | `pageSize must not be greater than 100` |

Per memory rule `feedback_ui_pass_enough_api_contract.md`: nếu UI render đúng Vietnamese → PASS. Cần verify lại trên UI form (Phase B re-run với session ổn định).

State-level errors VN OK:
- ERR-STATE-XI-01-06 "Chỉ được cập nhật chương trình ở trạng thái Dự thảo" ✅
- ERR-STATE-XI-01-07 "Chỉ được xóa chương trình ở trạng thái Dự thảo" ✅
- ERR-STATE-XI-03-01/-04-01/-05-01/-06-01..08 đều VN ✅
- ERR-VAL-XI-01-05 "Thời gian kết thúc phải sau thời gian bắt đầu" ✅

### ⚠️ OBS-CT-W24-002 — ERR codes naming convention ≠ SRS (Minor)

| SRS expected | Actual |
|--------------|--------|
| ERR-XI-01-02 | ERR-STATE-XI-01-06 |
| ERR-XI-01-03 | ERR-STATE-XI-01-07 |
| ERR-XI-01-KH-02 | ERR-STATE-XI-06-01 |
| ERR-XI-01-TT-02 | ERR-STATE-XI-06-03 |
| ERR-XI-01-HC-02 | ERR-STATE-XI-06-05 |
| ERR-XI-01-RT-02 | ERR-STATE-XI-06-08 |
| ERR-XI-03-01 | ERR-STATE-XI-03-01 |
| ERR-XI-04-01 | ERR-STATE-XI-04-01 |
| ERR-XI-05-01 | ERR-STATE-XI-05-01 |
| ERR-VAL-XI-01-05 (date order) | ERR-VAL-XI-01-05 |

Per memory `feedback_ui_pass_enough_api_contract.md`: API contract bug. Nếu UI message VN OK → PASS. Cần re-run UI verify.

### ⚠️ OBS-CT-W24-003 — Backend không reject tu_ngay > den_ngay (Low)

**TC**: TC-CT-TK-012
**Actual**: `?tuNgay=2026-12-31&denNgay=2026-01-01` → 200 với DS trống (không reject + không error). UI validation only — nếu user dùng URL trực tiếp hoặc API tools, sẽ không có cảnh báo.
**SRS spec**: TC-CT-TK-012 expect "Validation reject — DatePicker disable selection ngược, hoặc backend reject với inline error". Backend không reject — chỉ trả empty result.

### ⚠️ OBS-CT-W24-004 — Spinbutton ngân sách `valuemax="0"` (Informational)

Form Create page: `<input role="spinbutton" valuemax="0" valuemin="0">`. Aria attribute issue — assistive tech sẽ báo input không thể tăng. Functionality OK (giá trị > 0 vẫn nhận qua API và UI input). Same pattern FR-06 BUG-FUNC-004.

## Critical SoD finding (PASS)

**TC-PD-CT-001 / TC-PD-CT-006 — Người tạo không được phê duyệt chính bản ghi của mình**

cb_nv_tw_01 có cả CB_NV_TW + CB_PD_TW. Khi:
1. POST tạo CT (with cb_nv_tw_01 as creator)
2. POST /submit (trình PD)
3. POST /approve → **403 ERR-XI-04-04 "Người tạo không được phê duyệt chính bản ghi của mình"**

✅ **SoD (Segregation of Duties) enforced ở mức transactional** — tốt hơn role-only check. PASS.

## Infrastructure issues

1. **App rate-limit aggressive**: 60-95s wait sau 1-2 lần OTP retry sai/lặp. Block ~5 OTP attempt → 1 phút lock-out.
2. **Token revoke after 5xx/some 4xx**: như bug BUG-AUTH-W24-002 trên.
3. **Session navigate kick**: click sidebar "Quản lý chương trình HTPLDN" → redirect /login dù đã login (initial run đầu session). Sau navigate qua URL bar trực tiếp thì OK.
4. **NotebookLM MCP conflict**: notebooklm tool launches Chrome (Playwright) → conflict với chrome-devtools MCP → cannot 2-source verify với NotebookLM trong cùng session.

## Available CT states sau session

| State | Count | Note |
|------|------:|------|
| DU_THAO | 2 | CT-20260511-0002 (mine, version=2 after edit), CT-20260511-0003 (mine boundary nganSach=0) |
| CHO_PHE_DUYET | 2 | CT-20260507-0002 (mine, original), CT-20260511-0001 (mine, stuck — withdraw 500) |
| DA_DUYET | 1 | CT-20260508-0002 (cross-test artifact) |
| DANG_THUC_HIEN | 4 | CT-20260508-0001/-0004/-0005 + CT-20260507-0001 |
| HUY | 2 | CT-20260508-0003 + CT-20260507-0003 |
| DA_CONG_BO | 0 | Không có |
| TAM_DUNG | 0 | Không có |
| HOAN_THANH | 0 | Không có |

## TC chưa chạy được — Reason

| TC | Blocker | Type |
|----|---------|------|
| TC-CT-CRUD-006 (BR-AUTH-08 scope) | Cần cb_nv_dp_01 session | Account |
| TC-CT-CRUD-017 (Concurrent) | Token revoke sau previous 500 | Infra |
| TC-CT-AUDIT-001 (Audit E2E) | Cần endpoint audit-log query | Endpoint |
| TC-CT-TK-004 (filter đơn vị scope) | Cần cb_nv_dp_01 | Account |
| TC-CT-TK-006/008 (Export) | Token revoke | Infra |
| TC-CT-TK-007 (>10k Export) | Env <10k record | Data |
| TC-LC-001/002 (Kích hoạt happy) | Cần DA_DUYET CT KHÔNG-mine | Account/State |
| TC-LC-004/004b/007/007b (Tạm dừng/Tiếp tục happy) | DANG_THUC_HIEN CT KHÔNG-mine + cần CB_NV/CB_PD only role | Account/State |
| TC-LC-005 Tạm dừng happy | Cần DANG_THUC_HIEN CT mine + ko self-pause guard | State |
| TC-LC-006 (warn đợt BC đang lập) | Cần đợt BC DANG_LAP_BC + GĐ2 | Phase |
| TC-LC-009 / -010 / -011 (Hoàn thành) | Cần đợt BC + CB_PD-only role | Phase |
| TC-LC-011b (Hoàn thành DA_DUYET) | Cần CB_PD user | Account |
| TC-LC-012 (Hủy DU_THAO happy) | Cần DU_THAO + verify state transition | Quick |
| TC-LC-013b (Hủy CB_PD perm) | Cần CB_PD-only | Account |
| TC-LC-014 (Withdraw happy) | **BUG-CT-W24-001** | Bug |
| TC-LC-016 (Cycle resubmit) | Block bởi withdraw 500 | Bug |
| TC-LC-017 (Cycle reject resubmit) | Cần CB_PD user khác | Account |
| TC-TR-CT-002 (Notif PD) | Cần 2-session + verify thông báo | Account |
| TC-TR-CT-004 (Trình thiếu trường) | Cần build incomplete CT | Quick |
| TC-TR-CT-005 (CB PD trình) | Cần CB_PD-only | Account |
| TC-TR-CT-006 (Concurrent submit) | Quick if session stable | Infra |
| TC-PD-CT-001/-002 (Approve/Reject happy) | SoD enforced — cần CB_PD-only user (cb_pd_tw_02) | Account |
| TC-PD-CT-004 (CB PD TW phê duyệt CT của BN) | Cần cb_pd_tw_01 + CT BN | Account |
| TC-PD-CT-005 (Cross-đơn vị cùng cấp ĐP) | Cần cb_pd_dp_01 + CT ĐP khác | Account |
| TC-PD-CT-006 (CB NV approve) | Cần CB_NV-only user (cb_nv_dp_01/cb_nv_bn_01) | Account |
| TC-PD-CT-008 (Concurrent approve) | Quick | Infra |
| TC-PD-CT-009 (Modal info) | UI check | UI |
| TC-PD-CT-010 (Notif post-approve) | 2-session | Account |
| TC-CB-CT-001/-002 (Publish happy + rollback) | Cần DA_DUYET CT (1 có nhưng cross-test) + Cổng PLQG mock | State/Mock |
| TC-CB-CT-003 (Unpublish) | Cần DA_CONG_BO | State |
| TC-CB-CT-005 (CB PD publish) | CB_PD-only | Account |
| TC-CB-CT-006 (BN publish ĐP CT) | cb_nv_bn_01 + CT ĐP | Account |
| TC-CB-CT-008 (Concurrent publish) | Quick | Infra |
| TC-CB-CT-009 (Publish quá hạn) | Quick | Quick |
| TC-DOT-BC-001..012 | Đợt BC entity — chưa tạo, cần DANG_THUC_HIEN CT | Data |
| TC-PERM-CT-001..009 | All cần cross-user testing | Account |

## Recommendation

1. **Block ship cho W2.4**: BUG-CT-W24-001 Critical (withdraw 500) + BUG-AUTH-W24-002 Critical (token revoke) là 2 ship-blocker.
2. **Re-run Phase B** sau khi dev fix BUG-CT-W24-001 + BUG-AUTH-W24-002 + provide stable test env (no aggressive rate-limit cho dev/QA).
3. **Khoảng 35% TC conclusive trong session #1** — cần thêm 2-3 session với multi-account để complete 100%.
4. **Đề xuất tách BUG-AUTH-W24-002** thành BUG riêng track ở W1.4 TKPQ vì ảnh hưởng cross-module.
