# BUG-CT-W24-001 — POST /chuong-trinh-htpls/:id/withdraw return HTTP 500

**Severity**: 🔴 Critical (block ship)
**Module**: FR-XI-01 (CT HTPLDN — Rút trình)
**TC**: TC-LC-014 (Rút trình happy path) + TC-LC-016 (Cycle resubmit)
**Ngày phát hiện**: 2026-05-11
**Account**: cb_nv_tw_01 (người trình)
**Endpoint**: `POST /api/v1/chuong-trinh-htpls/{id}/withdraw`

## Mô tả

API rút trình (withdraw) trả về 500 server error trên happy path khi user là người trình của CT, CT đang ở trạng thái CHO_PHE_DUYET, body chứa version đúng. Không transition state, không audit log.

## Steps to reproduce

1. Login `cb_nv_tw_01 / Secret@123`
2. POST `/api/v1/chuong-trinh-htpls` với body hợp lệ → 201 CT mới state=DU_THAO, version=1.
3. POST `/api/v1/chuong-trinh-htpls/{id}/submit` với body `{version: 1}` → 200, state chuyển CHO_PHE_DUYET, version=2.
4. GET `/api/v1/chuong-trinh-htpls/{id}` → confirm state=CHO_PHE_DUYET, version=2, nguoiGuiDuyetId=cb_nv_tw_01.
5. POST `/api/v1/chuong-trinh-htpls/{id}/withdraw` với body `{version: 2}`.

### Expected

- 200/201
- State CHO_PHE_DUYET → DU_THAO
- `nguoiGuiDuyetId` reset hoặc giữ history
- Audit log entry `RUT_TRINH` (BR-DATA-05)
- Notification CB PD đã hủy chờ duyệt

(SRS srs-fr-15 line ~318-322 — UC160 Rút trình)

### Actual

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

- CT vẫn ở CHO_PHE_DUYET (chưa transition)
- KHÔNG audit log
- **Side effect: Token bị thu hồi** sau 500 này (xem BUG-AUTH-W24-002) → user bị kick về /login

## Repro evidence

```
# Session 1 14:23:15
POST /api/v1/chuong-trinh-htpls/2bcca468-72ed-440a-af44-18d0bb268ef6/submit
body: {"version":1}
→ 200 state=CHO_PHE_DUYET, version=2

# Session 1 14:24:48 (retry #1)
POST /api/v1/chuong-trinh-htpls/2bcca468-72ed-440a-af44-18d0bb268ef6/withdraw
body: {"version":2}
→ 500 ERR-SYS-00-00-01

# Session 1 14:24:48 (retry #2 với version=2, lyDo)
POST /api/v1/chuong-trinh-htpls/2bcca468-72ed-440a-af44-18d0bb268ef6/withdraw
body: {"version":2,"lyDo":"Rút trình để chỉnh sửa lại"}
→ 500 ERR-SYS-00-00-01
```

## SRS verify

**Source 1 (local SRS) — srs-fr-15-ct-htpldn-v3.1.md**:
- Section UC160 sub-action "Rút trình" (~line 318-322): Người trình có quyền rút lại CT đang CHO_PHE_DUYET → DU_THAO.
- Error map (~line 313-330): `ERR-XI-01-RT-01` (không phải người trình), `ERR-XI-01-RT-02` (state ≠ CHO_PHE_DUYET).
- KHÔNG có rule cấm rút trình trong điều kiện happy path. KHÔNG có ERR code 500 cho withdraw.

**Source 2 (NotebookLM)**: KHÔNG query được do NotebookLM MCP conflict với Chrome DevTools MCP trong cùng session. Skip — relying on local SRS only.

→ **Bug verified VALID** — backend code lỗi, không phải spec gap.

## Impact

- **TC-LC-014** không pass được (Rút trình happy)
- **TC-LC-016** không pass được (Cycle Trình → Rút trình → Trình lại) — block bởi step 2
- **User UX**: Mỗi lần test rút trình → 500 + token revoke → user bị kick login → mất dữ liệu form
- **Ship blocker**: Cycle re-submit là flow quan trọng trong giao tiếp NV ↔ PD; nếu rút trình broken, user phải làm cách khác (vd nhờ admin xoá rồi tạo lại) — không acceptable

## Suggested investigation

1. Check backend logs cho requestId trên trên
2. Likely cause: null reference exception (vd `nguoiGuiDuyetId` xử lý history, hoặc audit-log writer fail)
3. Test với CT do user khác trình (verify có phải vấn đề self-withdraw không)
4. Test với version cũ — verify optimistic lock vs business logic

## Status

- ⏳ **Open** — chờ dev fix
- Tag: `ship-blocker`, `FR-XI-01`, `withdraw`, `500`
