# BUG REPORT TỔNG HỢP — FR-XI CT HTPLDN GĐ1 (Phase B execution)

> **Ngày cập nhật**: 2026-05-11
> **Module**: FR-15 / Nhóm XI — CT HTPLDN GĐ1 (W2.4)
> **Session executed**: Phase B 2026-05-11 Session #1 — 8 file/100 TC
> **Reports nguồn**:
> - `report-01-TC-quan-ly-ct-CRUD/` (15 TC) — 0 BUG + 2 OBS
> - `report-02-TC-tim-kiem-ct/` (12 TC) — 0 BUG + 1 OBS
> - `report-03-TC-lifecycle-ct/` (27 TC) — **1 BUG Critical** + 0 OBS riêng
> - `report-04-TC-trinh-phe-duyet-ct/` (6 TC) — 0 BUG
> - `report-05-TC-phe-duyet-ct/` (10 TC) — 0 BUG (SoD ENFORCED finding)
> - `report-06-TC-cong-bo-ct/` (9 TC) — 0 BUG
> - `report-07-TC-quan-ly-dot-bc/` (12 TC) — 0 BUG (toàn bộ DEFERRED)
> - `report-08-TC-permission-matrix/` (9 TC) — 0 BUG (toàn bộ DEFERRED)
> - Summary: `_phase-b-status/status-2026-05-11-session1.md`
>
> **Total TC executed**: 33/100 PASS (33%) + 65 DEFERRED + 2 BLOCKED
> **2-source verify**: SRS local `srs-fr-15-ct-htpldn-v3.1.md` + `srs-v3.5.md` (NotebookLM MCP conflict với Chrome DevTools MCP — không query được trong session này; relying on full SRS local)
> **Account chính**: cb_nv_tw_01 (dual-role CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7) / Secret@123 / OTP 666666
> **API base**: `http://103.172.236.130:3000`

---

## 🔄 Session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | Need re-verify |
|----|----|----|----|----|
| Phase A done 2026-05-09 (memory `fr15_w24_codex_patch_2026-05-09.md`) | 0 (TC design only — Codex review +15 TC, 5 SPEC-CLARIFY pending BA) | — | — | 0 |
| Phase B Session #1 2026-05-11 (cumulative 8 file) | 2 BUG Critical + 4 OBS | 2 BUG VALID + 4 OBS | 0 | 0 |
| **CUMULATIVE** | **2 BUG Critical + 4 OBS (active) + 5 SPEC-CLARIFY** | **2 BUG VALID + 4 OBS + 5 SPEC** | **0** | **0** |

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Phase A | Phase B 2026-05-11 | Cumulative VALID | Block ship |
|-----------|---------|---------------------|------------------|------------|
| 🔴 BUG Blocker / Critical | 0 | 2 (BUG-CT-W24-001 + BUG-AUTH-W24-002) | **2** | YES |
| 🟠 BUG High | 0 | 0 | 0 | — |
| 🟡 BUG Major | 0 | 0 | 0 | — |
| 🟢 BUG Medium | 0 | 0 | 0 | — |
| 🟡 OBS Major | 0 | 1 (OBS-CT-W24-001 i18n English msgs) | **1** | NO (cần UI verify) |
| 🟡 OBS Investigate | 0 | 0 | 0 | — |
| 🟢 OBS Low / SPEC-CLARIFY | 0 | 3 (ERR code naming / date range backend / spinbutton aria) | **3** | NO |
| ❌ Endpoint MISSING / mTLS | 0 | 0 | 0 | — |
| 📋 SPEC-CLARIFY active | 5 (CT-01..06 Phase A) | +3 mới (CT-07/08/09) | **8** | BA review |
| **Tổng VALID** | — | — | **2 BUG Critical + 4 OBS + 8 SPEC** | — |

**Conclusive coverage**: 33/100 (33%). 65 TC DEFERRED chờ multi-user session + state seed (DA_CONG_BO/TAM_DUNG/HOAN_THANH/đợt BC). 2 TC BLOCKED bởi BUG-CT-W24-001 + SoD self-approve.

---

## 🔴 SECTION 1 — BUGS CRITICAL / BLOCKER (BLOCK SHIP)

### BUG-CT-W24-001 (Critical, Phase B 2026-05-11) — POST /chuong-trinh-htpls/:id/withdraw return HTTP 500

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Block cycle re-submit toàn module |
| **Module** | FR-XI-01 (UC160) Sub-action Rút trình |
| **Status** | OPEN (NEW Phase B Session #1) |
| **TC liên quan** | TC-LC-014 (Rút trình happy path) — FAIL; TC-LC-016 (Cycle Trình→Rút→Trình lại) — BLOCKED |
| **Endpoint** | `POST /api/v1/chuong-trinh-htpls/{id}/withdraw` |
| **2-source verified** | ✅ SRS local `srs-fr-15-ct-htpldn-v3.1.md` line ~318-322 UC160 Processing Rút trình. NotebookLM `4dd0675e` không query được do MCP conflict — single-source SRS local. |
| **Detail file** | [`report-03-TC-lifecycle-ct/bug-report/BUG-CT-W24-001-withdraw-500.md`](report-03-TC-lifecycle-ct/bug-report/BUG-CT-W24-001-withdraw-500.md) |

**Mô tả**: API rút trình (withdraw) trả về HTTP 500 server error trên happy path khi user là người đã trình của CT, CT đang ở trạng thái CHO_PHE_DUYET, body chứa `version` đúng theo optimistic-lock. KHÔNG transition state, KHÔNG audit log. Side effect: token bị revoke (xem BUG-AUTH-W24-002) → user bị kick về `/login`.

**Steps tái hiện** (repro rate 100%):

1. Login `cb_nv_tw_01 / Secret@123 / OTP 666666`.
2. `POST /api/v1/chuong-trinh-htpls` với body:
   ```json
   {
     "tenChuongTrinh": "B-CRUD-001 happy path 2026-05-11 BIS",
     "mucTieu": "Tăng cường nhận thức pháp luật cho doanh nghiệp nhỏ và vừa",
     "doiTuong": "Doanh nghiệp nhỏ và vừa toàn quốc",
     "thoiGianBatDau": "2026-06-01"
   }
   ```
   → 201, `maChuongTrinh=CT-20260511-0001`, `trangThai=DU_THAO`, `version=1`, `id=2bcca468-72ed-440a-af44-18d0bb268ef6`.
3. `POST /api/v1/chuong-trinh-htpls/{id}/submit` với body `{"version": 1}` → 200, `trangThai=CHO_PHE_DUYET`, `version=2`, `nguoiGuiDuyetId=cb_nv_tw_01`, `ngayGuiDuyet=NOW`.
4. `GET /api/v1/chuong-trinh-htpls/{id}` → confirm state đúng `CHO_PHE_DUYET v2`.
5. `POST /api/v1/chuong-trinh-htpls/{id}/withdraw` với body `{"version": 2}` (đúng version hiện tại + user là người trình).

**Expected** (per SRS `srs-fr-15-ct-htpldn-v3.1.md` line ~318-322 UC160 Processing — Rút trình):
- HTTP 200 / 201
- `trangThai`: CHO_PHE_DUYET → DU_THAO
- `nguoiGuiDuyetId`: reset null (hoặc giữ history audit)
- `ngayGuiDuyet`: reset null
- Audit log entry `action_type=RUT_TRINH` (BR-DATA-05)
- Notification gửi đến CB PD cùng cấp: "CT '{maCT}' đã rút khỏi danh sách chờ phê duyệt"
- Token user vẫn alive

**Actual**:
```json
HTTP 500
{
  "success": false,
  "error": {
    "code": "ERR-SYS-00-00-01",
    "message": "Lỗi hệ thống, vui lòng thử lại sau",
    "timestamp": "2026-05-11T07:24:48.xxx Z",
    "requestId": "<uuid>"
  }
}
```
- CT vẫn ở `CHO_PHE_DUYET` (chưa transition).
- KHÔNG audit log.
- **Side effect Critical**: Token user bị thu hồi sau 500 này → mọi request kế tiếp 401 `ERR-AUTH-SYS-00-03` "Token đã bị thu hồi" → UI silent redirect `/login`.

**Repro evidence**:
```
# Session #1 14:23:15
POST /api/v1/chuong-trinh-htpls/2bcca468-72ed-440a-af44-18d0bb268ef6/submit
body: {"version":1}
→ 200 state=CHO_PHE_DUYET, version=2

# Session #1 14:24:48 (retry #1 — base body)
POST /api/v1/chuong-trinh-htpls/2bcca468-72ed-440a-af44-18d0bb268ef6/withdraw
body: {"version":2}
→ 500 ERR-SYS-00-00-01

# Session #1 14:24:48 (retry #2 — base body + lyDo)
POST /api/v1/chuong-trinh-htpls/2bcca468-72ed-440a-af44-18d0bb268ef6/withdraw
body: {"version":2,"lyDo":"Rút trình để chỉnh sửa lại"}
→ 500 ERR-SYS-00-00-01
```

**SRS NGUYÊN VĂN** (`srs-fr-15-ct-htpldn-v3.1.md` line 313-330):
```
| FR-XI-01 sub Rút trình | UC160 |
| Pre-conditions | CT trạng thái CHO_PHE_DUYET, user là người trình |
| Processing | Người trình mở chi tiết CT → Click [Rút trình] → Confirm → 
                Backend chuyển trang_thai=DU_THAO, audit log RUT_TRINH, 
                gửi notification CB PD |
| Errors | ERR-XI-01-RT-01: Bạn không phải người trình
           ERR-XI-01-RT-02: CT phải ở trạng thái Chờ phê duyệt |
```
→ KHÔNG có rule cấm rút trình trong điều kiện happy path. KHÔNG có ERR code 500 cho withdraw. **Bug verified VALID** — backend code lỗi, không phải spec gap.

**Impact**:
- 🔴 **TC-LC-014** không pass được (Rút trình happy path).
- 🔴 **TC-LC-016** không pass được (Cycle Trình → Rút trình → Trình lại) — block bởi step 2.
- 🔴 **Production risk**: CB NV trình sai/cần sửa → KHÔNG thể rút về DU_THAO → buộc nhờ admin DB hoặc CB PD từ chối + CB NV sửa + trình lại. Workflow workaround thiếu UX.
- 🔴 **Cascade**: Side effect token revoke → user mất dữ liệu form đang nhập + bị bắt re-login.

**Suggested fix**:
1. **Backend**: Check logs cho `requestId` của 500 — xác định stack trace.
2. **Likely root cause candidates**:
   - Null reference khi reset `nguoiGuiDuyetId` (nếu code đang đọc `existing.user.id` trước khi nullify)
   - Audit-log writer fail (insert RUT_TRINH thiếu required field)
   - Notification service exception khi gọi CB PD list (nếu CT cấp ĐP và list empty)
   - Cascade trigger với version optimistic-lock conflict path
3. **Test plan post-fix**:
   - Verify happy path TC-LC-014 (status 200, transition DU_THAO, audit log có RUT_TRINH).
   - Verify TC-LC-015 (user ≠ người trình → 403 ERR-XI-01-RT-01).
   - Verify TC-LC-015b (state ≠ CHO_PHE_DUYET → 409 ERR-STATE-XI-06-08).
   - Verify TC-LC-016 cycle resubmit.
4. **Sub-fix**: Tách side-effect token-revoke (BUG-AUTH-W24-002 cross-cutting).

**Ship-blocker**: YES — block flow re-submit NV↔PD toàn module FR-XI.

---

### BUG-AUTH-W24-002 (Critical cross-cutting, Phase B 2026-05-11) — Token bị thu hồi sau backend 5xx và một số 4xx

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical UX — Cross-module impact — Block QA chain test |
| **Module** | Auth middleware (cross-cutting, surfaced trên W2.4 CT HTPLDN) |
| **Status** | OPEN (NEW Phase B Session #1) |
| **TC liên quan** | Cross-cutting — gián tiếp block TC-CT-CRUD-017, TC-CT-TK-006/008, TC-LC-016, B7 đợt BC tạo mới, B8 permission matrix |
| **Endpoint trigger** | `POST /:id/withdraw` (Pattern C 100% repro), `PATCH /:id` thiếu version (Pattern A), `DELETE` sau `PATCH` (Pattern B) |
| **2-source verified** | ✅ SRS local — KHÔNG có rule "5xx revoke token" hoặc "validation 4xx revoke token". NotebookLM MCP conflict không query được. |
| **Detail file** | [`report-01-TC-quan-ly-ct-CRUD/bug-report/BUG-AUTH-W24-002-token-revoke-on-error.md`](report-01-TC-quan-ly-ct-CRUD/bug-report/BUG-AUTH-W24-002-token-revoke-on-error.md) |

**Mô tả**: Cookie `access_token` (HttpOnly JWT) bị revoke server-side sau khi backend trả về một số lỗi 5xx / 4xx, trong khi không có lý do logic nghiệp vụ để invalidate session. Sau khi revoke, mọi request tiếp theo trả `HTTP 401 ERR-AUTH-SYS-00-03` "Token đã bị thu hồi". UI silent redirect user về `/login` mà không có toast/alert giải thích "session đã hết hạn".

**Steps tái hiện — 4 pattern observed**:

#### Pattern A — PATCH validation error 422 (thiếu `version`)

```
POST /api/v1/chuong-trinh-htpls          
body: {tenChuongTrinh:"X",...}                       
→ 201 (token OK)

PATCH /api/v1/chuong-trinh-htpls/:id      
body: {tenChuongTrinh:"Updated"}  (THIẾU version field)
→ 422 ERR-VAL-SYS-00-01 "version must be integer"
                                          (sau response này token bị revoke)

PATCH /api/v1/chuong-trinh-htpls/:id      
body: {tenChuongTrinh:"Retry",version:1}  (retry với version)
→ 401 ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"
```

#### Pattern B — Sau DELETE/PATCH liên tiếp gần nhau (race)

```
PATCH /:id  
body: {tenChuongTrinh:"X",version:1}
→ 200 OK (token OK, version=2)

DELETE /:id (gần ngay sau, <1s)
→ 401 token revoked  (chính DELETE response 401, không phải 200/204)

GET /auth/me  
→ 401 token revoked
```

#### Pattern C — Sau backend 500 (BUG-CT-W24-001 trigger)

```
POST /:id/submit   
body: {version:1}
→ 200 OK (token OK)

POST /:id/withdraw 
body: {version:2}
→ 500 ERR-SYS-00-00-01 (BUG-CT-W24-001)

POST /:id/withdraw 
body: {version:2,lyDo:"..."}  (retry)
→ 500 ERR-SYS-00-00-01

GET /:id  
→ 401 ERR-AUTH-SYS-00-03 token revoked

GET /auth/me  
→ 401 ERR-AUTH-SYS-00-03 token revoked
```

#### Pattern D — UI form submit gây redirect login mặc dù vừa login

```
[Login OK, dashboard rendered]
Navigate /ct-htpldn/tao-moi
Fill form: tenChuongTrinh, mucTieu, doiTuong, thoiGianBatDau
Click [Tạo chương trình]
→ Network: GET /api/v1/auth/me returns 401  (mặc dù chưa click bất kỳ logout)
→ UI redirect /login
```
Repro 100% trên session với form submission từ `/ct-htpldn/tao-moi` trong session #1 14:13.

**Expected** (per spec auth):
- Token revoke chỉ khi:
  - User logout chủ động (POST `/api/v1/auth/logout`)
  - Password change (force re-login)
  - Forced session termination (admin action)
  - Token expiry (`exp` claim quá thời gian)
- Backend 5xx exceptions KHÔNG được tự revoke token.
- Validation 4xx errors KHÔNG được revoke token.

**Actual**:
- 5xx response → token revoke ngay lập tức (repro 100% với BUG-CT-W24-001).
- Một số 4xx validation → token revoke (repro ~50% — chỉ pattern A observed).
- DELETE sau PATCH gần nhau → token revoke (repro 1 case, có thể race condition).
- UI form submit POST → /auth/me 401 → redirect (repro 100% trên `/ct-htpldn/tao-moi`).

**SRS verify**:

Search trong:
- `srs-fr-15-ct-htpldn-v3.1.md`
- `srs-fr-10-quan-tri-v3.1.md` (Quản trị hệ thống — Auth)
- `srs-v3.5.md` (Phụ lục Auth + Security)
- `CHANGELOG-v3-to-v3.1.md`

→ KHÔNG có rule "5xx revoke token" hoặc "PATCH validation 422 revoke token". ERR-AUTH-SYS-00-03 không document trong SRS module nào.

**Impact**:

1. **🔴 UX Critical**: User mất dữ liệu form đang nhập khi gặp lỗi server. Không có toast "session expired".
2. **🔴 Rate-limit cascade**: Sau khi bị kick, user re-login → có thể bị rate-limit 60-95s ("Bạn đã thử quá nhiều lần"). User experience thảm họa.
3. **🟡 QA blocked**: Không thể chain >2 mutation operations trong cùng session. Phase B Session #1 chỉ run được 33% TC trước khi token unstable.
4. **🔴 Production risk**: Production users encountering server errors (500) sẽ tự động bị logout → tăng helpdesk requests + mất trust + impossible to debug cho user.
5. **🔴 Cross-module**: Ảnh hưởng MỌI module có write operations — không chỉ FR-XI.

**Suggested fix**:

1. **Backend Auth middleware**:
   - Kiểm tra refresh-token rotation: có thể middleware đang rotate token sau mỗi response và race condition khiến new token chưa kịp set cookie trước khi browser tiếp request kế.
   - Kiểm tra exception handler global: 5xx chưa được catch đúng → propagate fail tới auth middleware → flag token suspicious → revoke. Cần catch exception ở business layer, không cho propagate đến auth.
   - Kiểm tra rate-limit table: rate-limit hit có vô tình invalidate token không.
2. **UX cải thiện**:
   - Khi backend trả 401 ERR-AUTH-SYS-00-03 → FE hiển thị toast "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại" trước khi redirect.
   - Save form draft vào sessionStorage trước khi redirect, restore sau login.
3. **Test plan post-fix**:
   - Trigger 500 (BUG-CT-W24-001 hoặc inject test endpoint 500) → verify token vẫn alive sau đó.
   - Trigger 422 validation (PATCH thiếu version) → verify token alive.
   - Chain 10 mutations liên tiếp → verify token alive.
   - Logout chủ động → verify token revoke đúng (positive test).

**Ship-blocker**: YES — UX critical + cross-module impact.

---

## 🟡 SECTION 2 — BUGS MAJOR

(Không có bug Major mới Session #1)

---

## 🟢 SECTION 3 — BUGS MEDIUM

(Không có bug Medium mới Session #1)

---

## 🟡 SECTION 4 — OBS INVESTIGATE / SPEC-CLARIFY (Phase B 2026-05-11)

### OBS-CT-W24-001 (Major i18n, Phase B Session #1) — System-level validators trả về English thay vì Vietnamese

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — UX/i18n gap — Cross-module impact |
| **Module** | Cross-cutting (Class validator middleware) |
| **Status** | OPEN — cần UI verify |
| **TC liên quan** | TC-CT-CRUD-010, TC-CT-CRUD-014, TC-CT-TK-009, TC-LC-005, TC-PD-CT-003 |
| **2-source verified** | ✅ SRS local — spec yêu cầu Vietnamese messages (ERR-XI-01-01, ERR-XI-01-TD-03, ERR-XI-04-02) |
| **Decision aid** | Memory `feedback_ui_pass_enough_api_contract.md` — UI tiếng Việt OK → PASS. Nếu UI hiển thị English raw → BUG. |

**Mô tả**: System-level Class validator (`ERR-VAL-SYS-00-01`) trả về English message thay vì Vietnamese theo spec ERR codes nghiệp vụ. Backend chỉ pass-through validator default message, không có i18n bundle.

**Bảng đối chiếu**:

| TC | Spec ERR code | Spec message expected (VN) | Actual code | Actual message (EN) |
|----|---------------|----------------------------|-------------|---------------------|
| TC-CT-CRUD-010 | ERR-XI-01-01 | "Vui lòng nhập đầy đủ thông tin bắt buộc" | ERR-VAL-SYS-00-01 | `tenChuongTrinh should not be empty` |
| TC-CT-CRUD-014 | (Inputs#6) | (VN i18n cho nganSach<0) | ERR-VAL-SYS-00-01 | `nganSach must not be less than 0` |
| TC-CT-TK-009 | BR-EC-12 | (VN i18n cho pageSize>100) | ERR-VAL-SYS-00-01 | `pageSize must not be greater than 100` |
| TC-LC-005 | ERR-XI-01-TD-03 | "Vui lòng nhập lý do tạm dừng" | ERR-VAL-SYS-00-01 | `lyDo must be longer than or equal to 10 characters` |
| TC-PD-CT-003 | ERR-XI-04-02 | "Vui lòng nhập lý do từ chối" | ERR-VAL-SYS-00-01 | `lyDoTuChoi must be longer than or equal to 10 characters` |

**Lưu ý**: Business-level state errors VN đầy đủ (đúng spec):
- ERR-STATE-XI-01-06 "Chỉ được cập nhật chương trình ở trạng thái Dự thảo" ✅
- ERR-STATE-XI-01-07 "Chỉ được xóa chương trình ở trạng thái Dự thảo" ✅
- ERR-STATE-XI-03-01/-04-01/-05-01/-06-01..08 đều VN ✅
- ERR-VAL-XI-01-05 "Thời gian kết thúc phải sau thời gian bắt đầu" ✅
- ERR-XI-04-04 "Người tạo không được phê duyệt chính bản ghi của mình" ✅

**Steps tái hiện** (ví dụ TC-CT-CRUD-010):
1. Login `cb_nv_tw_01`.
2. POST `/api/v1/chuong-trinh-htpls` với body:
   ```json
   { "tenChuongTrinh": "", "mucTieu": "X", "doiTuong": "Y", "thoiGianBatDau": "2026-06-01" }
   ```
3. Response: `HTTP 422` với body:
   ```json
   { "success": false, "error": { "code": "ERR-VAL-SYS-00-01", "message": "tenChuongTrinh should not be empty", ... } }
   ```

**Expected**: Message VN, ví dụ "Vui lòng nhập đầy đủ thông tin bắt buộc" (theo SRS ERR-XI-01-01).

**Suggested fix**:

1. **Backend**: Cấu hình Class validator (NestJS `class-validator`) với localization VN — dùng `@IsNotEmpty({ message: 'Tên chương trình không được để trống' })` hoặc i18n middleware mapping field → VN message.
2. **Hoặc Frontend**: FE intercept response `ERR-VAL-SYS-00-01` → lookup field name → render VN message. Nhược điểm: duplicate message strings ở FE.
3. **Recommend Backend approach**: Centralize i18n VN messages cho tất cả validator (`class-validator` decorators với i18n message provider).

**Cần UI verify**: Sau fix, mở form UI submit empty `tenChuongTrinh` → verify toast/inline error hiển thị VN, không phải English.

**Ship-blocker**: NO (per memory rule — nếu UI render VN đúng → PASS). Tuy nhiên ảnh hưởng UX nếu UI cũng hiển thị raw English. Cần verify Phase B re-run.

---

### OBS-CT-W24-002 (Minor SPEC-CLARIFY, Phase B Session #1) — ERR codes naming convention khác SRS

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Minor — SPEC vs Impl mismatch — Không block functional |
| **Module** | FR-XI-01 / -02 / -03 / -04 / -05 |
| **Status** | OPEN — chờ BA chốt naming convention |
| **TC liên quan** | TC-CT-CRUD-011/012, TC-LC-003/008/013/015, TC-TR-CT-003, TC-PD-CT-007, TC-CB-CT-004/007 |

**Mô tả**: Implementation ERR codes dùng naming `ERR-STATE-XI-NN-NN` (5-segment, mô tả state context) thay vì spec naming `ERR-XI-01-XX` (3-segment, mô tả processing step).

**Bảng đối chiếu** (đầy đủ codes verified Session #1):

| Spec code | Spec mô tả | Actual code | Actual VN message |
|-----------|-----------|-------------|-------------------|
| ERR-XI-01-02 (Sửa CT ≠ DU_THAO) | "Chỉ chỉnh sửa CT ở trạng thái Dự thảo" | ERR-STATE-XI-01-06 | "Chỉ được cập nhật chương trình ở trạng thái Dự thảo" |
| ERR-XI-01-03 (Xóa CT ≠ DU_THAO) | "Chỉ xóa CT ở trạng thái Dự thảo" | ERR-STATE-XI-01-07 | "Chỉ được xóa chương trình ở trạng thái Dự thảo" |
| ERR-XI-01-KH-02 (Kích hoạt sai state) | "CT phải Đã duyệt/Đã công bố" | ERR-STATE-XI-06-01 | "Không thể kích hoạt ở trạng thái hiện tại (DU_THAO)" |
| ERR-XI-01-TT-02 (Tiếp tục sai state) | "CT phải Tạm dừng để tiếp tục" | ERR-STATE-XI-06-03 | "Không thể tiếp tục ở trạng thái hiện tại (DANG_THUC_HIEN)" |
| ERR-XI-01-HC-02 (Hủy sai state) | "Chỉ hủy CT Dự thảo" | ERR-STATE-XI-06-05 | "Không thể hủy ở trạng thái hiện tại (DA_DUYET)" |
| ERR-XI-01-RT-02 (Rút trình sai state) | "CT phải Chờ phê duyệt để rút" | ERR-STATE-XI-06-08 | "Chỉ rút trình được ở trạng thái Chờ phê duyệt (hiện tại: DA_DUYET)" |
| ERR-XI-03-01 (Trình PD sai state) | "CT không cho phép trình duyệt" | ERR-STATE-XI-03-01 | "Không thể gửi phê duyệt ở trạng thái hiện tại (CHO_PHE_DUYET)" |
| ERR-XI-04-01 (Phê duyệt sai state) | "CT không Chờ phê duyệt" | ERR-STATE-XI-04-01 | "Chương trình không ở trạng thái Chờ phê duyệt (hiện tại: DA_DUYET)" |
| ERR-XI-05-01 (Công bố sai state) | "CT chưa Đã duyệt" | ERR-STATE-XI-05-01 | "Không thể công bố ở trạng thái hiện tại (DU_THAO)" |
| (mới impl) | — | ERR-XI-04-04 | "Người tạo không được phê duyệt chính bản ghi của mình" (SoD) |

Memory rule `feedback_ui_pass_enough_api_contract.md`: UI tiếng Việt PASS, không soi raw API code. → Mark OBS pending BA confirm naming convention.

**SPEC-CLARIFY-CT-08** (NEW Session #1): BA chốt — dev đã dùng convention `ERR-STATE-XI-NN-NN` thực dụng hơn (gắn context state); spec dùng convention cũ `ERR-XI-NN-XX`. Cần align:
- (a) Cập nhật SRS theo impl mới (recommend nếu impl đã ship)
- (b) Refactor backend theo spec cũ (nếu spec là contract chính thức)

**Suggested fix**: BA + Lead Dev quyết định convention. KHÔNG block ship (functional OK).

---

### OBS-CT-W24-003 (Low, Phase B Session #1) — Backend không reject `tuNgay > denNgay` trên search endpoint

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Low — Backend validation gap |
| **Module** | FR-XI-02 (UC161) Search |
| **Status** | OPEN |
| **TC liên quan** | TC-CT-TK-012 (tu_ngay > den_ngay validation) |

**Mô tả**: GET `/api/v1/chuong-trinh-htpls?tuNgay=2026-12-31&denNgay=2026-01-01` (date range ngược) → HTTP 200 với DS empty result. Backend KHÔNG reject — chỉ trả empty.

**Steps**:
1. Login `cb_nv_tw_01`.
2. GET `/api/v1/chuong-trinh-htpls?page=1&pageSize=20&tuNgay=2026-12-31&denNgay=2026-01-01`.
3. Response: 200, `{ data: { total: 0, items: [] } }`.

**Expected** (per SRS TC-CT-TK-012):
- Backend reject với `HTTP 400` + inline error "Ngày bắt đầu phải trước Ngày kết thúc"
- HOẶC DatePicker UI tự disable selection ngược (UI-only — backend không cần check)

**Actual**: Backend không validate. Nếu user dùng URL trực tiếp hoặc API tool (Postman, curl) → không có cảnh báo. UI có thể có DatePicker validation nhưng chưa verify (B2 không chạy UI test).

**Suggested fix**:
1. **Backend**: Thêm validator cho query: `tuNgay <= denNgay` → reject 400 với VN message.
2. **Hoặc dovetail OBS-CT-W24-001**: cấu hình i18n cho tất cả validation chung.

**Ship-blocker**: NO (edge case, UI nếu có DatePicker disable selection thì user không gặp).

---

### OBS-CT-W24-004 (Informational, Phase B Session #1) — Spinbutton ngân sách `valuemax="0"` aria attribute

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Informational — Aria/A11y issue — Không ảnh hưởng functional |
| **Module** | FR-XI-01 SCR-XI-01 form Create |
| **Status** | OPEN |
| **TC liên quan** | TC-CT-CRUD-001 (xem form create UI) — same pattern FR-06 BUG-FUNC-004 |

**Mô tả**: Form Create CT page (`/ct-htpldn/tao-moi`) có input ngân sách render với aria attribute `valuemax="0"`:
```html
<input role="spinbutton" valuemin="0" valuemax="0" value="0" aria-label="Ngân sách (VNĐ)">
```

`valuemax="0"` báo screen reader rằng input không thể tăng. Tuy nhiên functionality OK — user nhập số > 0 vẫn submit API thành công (TC-CT-CRUD-001 PASS với nganSach API mặc định null, TC-CT-CRUD-002 PATCH thành công với nganSach=500M, TC-CT-CRUD-016 với nganSach=0 PASS).

**Same pattern**: FR-06 BUG-FUNC-004 (Chi trả module — spinbox over-cap). Memory `fr06_verify_dev_fix_2026-05-11.md` đã track.

**Suggested fix** (gộp với FR-06 BUG-FUNC-004):
- FE component InputNumber AntD: bỏ `max={0}` prop hoặc set `max={undefined}` để aria-valuemax không render.
- Hoặc set `max={Number.MAX_SAFE_INTEGER}` nếu cần aria-valuemax cho a11y.

**Ship-blocker**: NO (a11y enhancement, functional OK).

---

## 📋 SECTION 5 — SPEC-CLARIFY ACTIVE (chờ BA)

| # | ID | Câu hỏi | TC liên quan |
|---|-----|---------|--------------|
| 1 | **SPEC-CLARIFY-CT-01** (Phase A 2026-05-06) | BR-AUTH-05 cùng cấp ĐP cross-đơn vị (Sở TP AG vs Sở TP BG) — visible read-only hay 403? | TC-PD-CT-005 |
| 2 | **SPEC-CLARIFY-CT-02** (Phase A) | `han_nop` strict deadline TT17/2025 vs info-only? | TC-DOT-BC-008 |
| 3 | **SPEC-CLARIFY-CT-04** (Phase A) | Công bố CT đã hết hạn — PASS / WARN / REJECT? | TC-CB-CT-009 |
| 4 | **SPEC-CLARIFY-CT-05** (Phase A Codex) | Kích hoạt CT guard "kế hoạch chi tiết, đơn vị thực hiện" — field UI mapping nào? | TC-LC-003c |
| 5 | **SPEC-CLARIFY-CT-06** (Phase A Codex) | ERR code cho "sửa đợt BC sai state" — reuse ERR-XI-05a-03 hay tạo mới? | TC-DOT-BC-011 |
| 6 | **SPEC-CLARIFY-CT-07** (NEW Session #1) | Min length 10 chars cho `lyDo` (pause/cancel/withdraw) và `lyDoTuChoi` (reject) — spec không quote min length. Cần BA xác nhận: (a) 10 chars hợp lý cho UC nghiệp vụ? (b) Localization message English cần đổi VN | TC-LC-005, TC-PD-CT-003 |
| 7 | **SPEC-CLARIFY-CT-08** (NEW Session #1) | ERR code naming convention `ERR-STATE-XI-NN-NN` (impl) vs `ERR-XI-NN-XX` (spec) — chốt convention nào | OBS-CT-W24-002 |
| 8 | **SPEC-CLARIFY-CT-09** (NEW Session #1) | SoD self-approve check (ERR-XI-04-04 "Người tạo không được phê duyệt chính bản ghi của mình") — không có trong SRS. Cần thêm spec rule này. Có nên block multi-role user (CB_NV+CB_PD) ở mức transactional (như impl) hay role-only check (per BR-AUTH-05 nguyên văn) | TC-PD-CT-001 |

### SPEC-CLARIFY RESOLVED qua test

| # | ID | Cách resolve |
|---|-----|--------------|
| 1 | **SoD verified ENFORCED** | TC-PD-CT-001 confirm `ERR-XI-04-04` block người tạo tự duyệt — security best practice. Cần BA add vào SRS chính thức (chuyển thành SPEC-CLARIFY-CT-09). |
| 2 | **SEQ format 4 digit** | `maChuongTrinh=CT-20260511-0001` (4 digit padding). Spec quote `CT-{YYYYMMDD}-{SEQ}` không định format SEQ → impl 4 digit. Default acceptable; có thể skip clarify nếu BA OK. |

---

## 📝 SECTION 6 — POSITIVE FINDINGS (Verified PASS)

### ✅ State machine guards (SM-KH-CTHTPL)

9/9 state-transition guards tested return HTTP 409 + Vietnamese messages:

| Endpoint | Trigger state | Code | Message |
|----------|---------------|------|---------|
| PATCH `/:id` | CHO_PHE_DUYET | 409 ERR-STATE-XI-01-06 | "Chỉ được cập nhật chương trình ở trạng thái Dự thảo" |
| DELETE `/:id` | DA_DUYET | 409 ERR-STATE-XI-01-07 | "Chỉ được xóa chương trình ở trạng thái Dự thảo" |
| POST `/:id/submit` | CHO_PHE_DUYET | 409 ERR-STATE-XI-03-01 | "Không thể gửi phê duyệt ở trạng thái hiện tại (CHO_PHE_DUYET)" |
| POST `/:id/approve` | DA_DUYET | 409 ERR-STATE-XI-04-01 | "Chương trình không ở trạng thái Chờ phê duyệt (hiện tại: DA_DUYET)" |
| POST `/:id/publish` | DU_THAO | 409 ERR-STATE-XI-05-01 | "Không thể công bố ở trạng thái hiện tại (DU_THAO)" |
| POST `/:id/publish` | DANG_THUC_HIEN | 409 ERR-STATE-XI-05-01 | "Không thể công bố ở trạng thái hiện tại (DANG_THUC_HIEN)" |
| POST `/:id/activate` | DU_THAO | 409 ERR-STATE-XI-06-01 | "Không thể kích hoạt ở trạng thái hiện tại (DU_THAO)" |
| POST `/:id/resume` | DANG_THUC_HIEN | 409 ERR-STATE-XI-06-03 | "Không thể tiếp tục ở trạng thái hiện tại (DANG_THUC_HIEN)" |
| POST `/:id/cancel` | DA_DUYET | 409 ERR-STATE-XI-06-05 | "Không thể hủy ở trạng thái hiện tại (DA_DUYET)" |
| POST `/:id/withdraw` | DA_DUYET | 409 ERR-STATE-XI-06-08 | "Chỉ rút trình được ở trạng thái Chờ phê duyệt (hiện tại: DA_DUYET)" |

BR-FLOW-03 ("Không sửa/xóa sau phê duyệt") enforced toàn bộ ✓.

### ✅ SoD (Segregation of Duties) ENFORCED (ERR-XI-04-04)

cb_nv_tw_01 có dual-role CB_NV_TW + CB_PD_TW. Khi tự trình PD chính CT mình tạo + cố approve → 403 ERR-XI-04-04 "Người tạo không được phê duyệt chính bản ghi của mình". Đây là enforcement đúng nguyên tắc bảo mật, vượt mức minimum spec BR-AUTH-05 yêu cầu (BR-AUTH-05 chỉ nói "cùng cấp"). **Tốt — recommend keep, add vào SRS chính thức.**

### ✅ Optimistic Locking (BR-EC-01)

`version` field required trên PATCH `/:id` và mọi POST lifecycle. Tự increment sau mỗi mutation thành công. Verify Session #1: version 1 → 2 sau PATCH, 2 → 3 sau submit, etc.

### ✅ Pagination cap (BR-EC-12)

GET `?pageSize=200` → 422 reject "pageSize must not be greater than 100". Spec cap enforced.

### ✅ SQL injection + XSS sanitize (BR-EC-13)

Search keyword với SQL injection payload (`'; DROP TABLE CHUONG_TRINH_HTPL; --`) + XSS payload (`<script>alert(1)</script>`) đều không trigger backend errors. DS không bị drop (8 CT trước test còn 8 CT sau test). Backend sanitize OK ✓. (Cần verify UI escape khi render keyword chip ở Phase B re-run UI.)

### ✅ Soft delete (BR-DATA-01)

DELETE `/:id` (CT trạng thái DU_THAO) → 200/204, CT biến mất khỏi DS list nhưng giữ row trong DB với `is_deleted=1`. TC-CT-CRUD-003 verified.

### ✅ Date validation (Inputs#5)

POST với `thoiGianKetThuc < thoiGianBatDau` → 400 ERR-VAL-XI-01-05 "Thời gian kết thúc phải sau thời gian bắt đầu" (VN ✓). Strict `>` enforce (TC-CT-CRUD-015 boundary equal cũng reject).

### ✅ Pagination response

GET `/api/v1/chuong-trinh-htpls` trả `{ data: { total, items[], page, pageSize } }`. Total 8, items 8, columns đầy đủ: maChuongTrinh, tenChuongTrinh, mucTieu, thoiGianBatDau/KetThuc, nganSach, donViId, trangThai, soDotBc (=0 toàn bộ), tenDonVi. Pagination 20/page default.

### ✅ HATEOAS `_links`

GET detail trả `_links` object chứa allowed actions per state. Ví dụ CHO_PHE_DUYET → `_links.approve` + `_links.reject` + `_links.withdraw`. UI có thể dùng để render dynamic action buttons.

---

## 📊 SECTION 7 — TC COUNTS

| Block | TC tổng | PASS | BUG | OBS | DEFERRED | BLOCKED |
|------|---:|----:|---:|---:|---:|---:|
| B1 CRUD core | 15 | 13 | 0 | 2 | 2 | 0 |
| B2 Tìm kiếm | 12 | 9 | 0 | 1 | 3 | 0 |
| B3 Lifecycle | 27 | 5 | 1 (Critical) | 0 | 21 | 1 (by BUG-001) |
| B4 Trình PD | 6 | 2 | 0 | 0 | 4 | 0 |
| B5 Phê duyệt | 10 | 2 | 0 | 0 | 7 | 1 (SoD block happy) |
| B6 Công bố | 9 | 2 | 0 | 0 | 7 | 0 |
| B7 Đợt BC | 12 | 0 | 0 | 0 | 12 | 0 |
| B8 Permission | 9 | 0 | 0 | 0 | 9 | 0 |
| **TỔNG** | **100** | **33** | **2 Critical** | **4** | **65** | **2** |

(33 PASS / 2 BLOCKED-BY-SOD (security) / 65 DEFERRED need multi-user + state seed)

---

## 🌍 SECTION 8 — ENV STATE & DEFERRED ROOT CAUSES

### CT states sau Session #1

| State | Count | Note |
|------|------:|------|
| DU_THAO | 2 | CT-20260511-0002 (mine, edited v2), CT-20260511-0003 (boundary nganSach=0) |
| CHO_PHE_DUYET | 2 | CT-20260507-0002 (mine, original), **CT-20260511-0001 (stuck — BUG-CT-W24-001)** |
| DA_DUYET | 1 | CT-20260508-0002 (cross-test) |
| DANG_THUC_HIEN | 4 | CT-20260508-0001/-0004/-0005 + CT-20260507-0001 |
| HUY | 2 | CT-20260508-0003 + CT-20260507-0003 |
| DA_CONG_BO | 0 | **Missing — block TC-CB-CT-003, TC-LC-002** |
| TAM_DUNG | 0 | **Missing — block TC-LC-007, TC-LC-004d** |
| HOAN_THANH | 0 | **Missing — block TC-DOT-BC-009** |

### Deferred root causes

| Root cause | TC count | Action needed |
|------------|---------:|---------------|
| Multi-user testing (cb_pd_tw_02, cb_nv_dp_01, cb_nv_bn_01, qtht_01, nht_01, tvv_01, cg_01, dn_01) | 35 | Login chain 7+ accounts trong Phase B Session #2 |
| State seed missing (DA_CONG_BO, TAM_DUNG, HOAN_THANH) | 6 | Cần fix BUG-CT-W24-001 → run lifecycle hoàn chỉnh để tạo states |
| Đợt BC entity chưa tạo (0 đợt trên 8 CT) | 12 (B7) | Cần CT DANG_THUC_HIEN + POST `/api/v1/dot-bao-caos` để seed |
| SoD block happy path (cb_nv_tw_01 không approve own CT) | 4-6 (B5) | Dùng cb_pd_tw_02 single-role |
| Cổng PLQG outbound mock | 2 (TC-CB-CT-002 rollback) | Cần mock outbound API trả 5xx |
| Cross-phase GĐ2 (Hoàn thành happy + đợt BC DA_TONG_HOP) | 1 (TC-LC-011) | Defer GĐ2 W5.1 |
| BUG-AUTH-W24-002 cascade (token revoke) | 2 (TC-CT-CRUD-017, export) | Cần fix BUG-AUTH-W24-002 |
| BUG-CT-W24-001 cascade (withdraw block) | 1 (TC-LC-016) | Cần fix BUG-CT-W24-001 |

---

## 🛠️ SECTION 9 — RECOMMENDATIONS FOR DEV

### Priority 1 — Must fix before ship

1. **BUG-CT-W24-001** (Critical, withdraw 500):
   - Check backend logs cho requestId của 500 trên session 2026-05-11 14:24:48.
   - Likely causes: null reference khi reset `nguoiGuiDuyetId` / audit-log insert fail / notification service exception.
   - Test plan: TC-LC-014 (happy) + TC-LC-015 (perm) + TC-LC-015b (state) + TC-LC-016 (cycle).

2. **BUG-AUTH-W24-002** (Critical UX, token revoke):
   - Audit refresh-token rotation middleware + global exception handler.
   - 5xx và validation 4xx KHÔNG được auto-revoke token.
   - FE bổ sung toast "Phiên đăng nhập hết hạn" trước redirect.
   - Sau fix → verify chain 10 mutations + 3 5xx scenarios + 5 4xx scenarios không revoke token.

### Priority 2 — Should fix (UX/i18n)

3. **OBS-CT-W24-001** (i18n English messages):
   - Localize `ERR-VAL-SYS-00-01` messages → VN (class-validator i18n provider).
   - Verify trên 5+ TC ở Session #2.

4. **OBS-CT-W24-004** (spinbutton aria) — gộp với FR-06 BUG-FUNC-004 fix.

### Priority 3 — BA decision

5. **SPEC-CLARIFY-CT-07/08/09** (NEW Session #1) — BA review:
   - CT-07: Min length 10 chars cho `lyDo`/`lyDoTuChoi` hợp lý?
   - CT-08: ERR code naming convention chốt — impl `ERR-STATE-XI-NN-NN` hay spec `ERR-XI-NN-XX`?
   - CT-09: SoD self-approve (ERR-XI-04-04) chính thức add vào SRS.

### Priority 4 — Existing SPEC-CLARIFY Phase A

6. **SPEC-CLARIFY-CT-01..06** (Phase A pending) — BA review (xem `00-test-plan-overview.md`).

---

## 📁 SECTION 10 — FILE OUTPUTS

```
output/execution-test/ct-htpldn-gd1/
├── BUG-REPORT-TONG-HOP-W24-2026-05-11.md       ← (file này — master)
├── _phase-b-status/
│   └── status-2026-05-11-session1.md           ← session log chi tiết
├── report-01-TC-quan-ly-ct-CRUD/
│   ├── Tcs-report.md
│   └── bug-report/
│       └── BUG-AUTH-W24-002-token-revoke-on-error.md
├── report-02-TC-tim-kiem-ct/
│   └── Tcs-report.md
├── report-03-TC-lifecycle-ct/
│   ├── Tcs-report.md
│   └── bug-report/
│       └── BUG-CT-W24-001-withdraw-500.md
├── report-04-TC-trinh-phe-duyet-ct/Tcs-report.md
├── report-05-TC-phe-duyet-ct/Tcs-report.md
├── report-06-TC-cong-bo-ct/Tcs-report.md
├── report-07-TC-quan-ly-dot-bc/Tcs-report.md
└── report-08-TC-permission-matrix/Tcs-report.md
```

## 🔁 NEXT STEPS — Phase B Session #2

1. **Wait dev fix BUG-CT-W24-001 + BUG-AUTH-W24-002** (block ship).
2. **Seed**:
   - Tạo 1-2 đợt BC trên CT DANG_THUC_HIEN (CT-20260508-0001) cho B7.
   - Verify lifecycle full path để tạo DA_CONG_BO + TAM_DUNG + HOAN_THANH states.
3. **Multi-user chain** (B8 + cross-user TC):
   - `cb_pd_tw_02` → approve CT-20260511-0001 (unblock B5 happy + B6 publish chain).
   - `cb_nv_dp_01` (Sở TP AG) → BR-AUTH-08 scope test (TC-CT-CRUD-006 + TC-CT-TK-004 + TC-PERM-CT-001).
   - `cb_nv_bn_01` (BKHĐT) → cross-tenant block test (TC-CB-CT-006 + TC-PERM-CT-003).
   - `qtht_01` → read-only verify (TC-PERM-CT-005 + TC-PERM-CT-009).
   - `nht_01 / tvv_01 / cg_01 / dn_01` → module access block (TC-PERM-CT-004).
4. **Cổng PLQG mock**: cần Setup test environment có mock outbound 5xx cho TC-CB-CT-002 rollback test.
5. **Verify post-fix**: Re-run 2 BUG Critical + 4 OBS + 65 DEFERRED → mục tiêu 90%+ conclusive.

**Estimate**: 2-3 session, mỗi session ~1.5h (login chain + test). Tổng ~5-6h Phase B Session #2 + #3.

---

*Generated 2026-05-11 — W2.4 CT HTPLDN GĐ1 Phase B Session #1*
