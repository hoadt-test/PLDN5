# VERIFY FR-12 TVCS — Dev fix round 1

> **Ngày verify**: 2026-05-12
> **Source**: [BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md](../BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md) §SECTION 1.C + §SECTION 2 FR-12
> **Tooling**: Chrome DevTools MCP + OpenAPI `/api/docs-json`
> **Account**: `cb_nv_tw_01 / Secret@123 / OTP 666666`
> **Test scope**: 6 finding FR-12 (2 Critical + 3 Major + 1 Medium)

---

## 📊 Tóm tắt verify 6 finding FR-12

| # | Bug ID | Severity | Verdict | Note |
|---|--------|----------|---------|------|
| 1 | BUG-TVCS-NEW-004 | Critical | ✅ **FIXED** | `GET /api/v1/noi-dung-tu-van-cs/export` → 200 + content-type `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`. OpenAPI có route. |
| 2 | BUG-TVCS-NEW-005 | Critical | ✅ **FIXED** (correction 2026-05-12) | UI section "Tư liệu pháp luật" expand được, có nút "Thêm tư liệu", modal form đủ field. BE dùng `GET /tu-lieu-phap-ly-vvs?noiDungTvId={tvcsId}` → 200 (share entity với FR-05 VV, query filter bằng noiDungTvId). Tôi verify ban đầu sai vì probe path GUESS không trúng và misread OpenAPI naming. |
| 3 | BUG-TVCS-007 | Major | ✅ **FIXED** | Form CREATE `/tv-chuyen-sau/tao-moi` có field "**Ngày tư vấn**" required (uid 22_10 + textbox required 22_11). Đúng SRS:111+1124. |
| 4 | BUG-TVCS-NEW-001 | Major | ✅ **FIXED** | List `/tv-chuyen-sau/danh-sach` mỗi row tab "Tất cả" có button `edit` (uid 21_79, 21_91, 21_103, 21_115...). UI UPDATE entry exposed. |
| 5 | BUG-TVCS-NEW-006 | Major | ⚠️ **PARTIAL** | UC149 Phiên TV → `/noi-dung-tu-van-cs/{tuVanCsId}/phien-tu-vans` ✓ EXISTS. UC151 Đánh giá CL → NO route. UC153 Nhật ký → NO route. **2/3 endpoint vẫn missing**. |
| 6 | BUG-TVCS-NEW-002 | Medium | ✅ **FIXED** | POST `/noi-dung-tu-van-cs` với `noiDung = 'x'.repeat(51201)` → 422 + ERR-VAL-SYS-00-01 + msg "Nội dung tư vấn tối đa 50.000 ký tự". 50KB cap enforce đúng BR-DATA. |

### Verdict tổng: **5 FIXED + 1 PARTIAL** (post-correction 2026-05-12)

🎯 **Block ship release**:
- 2/2 Critical FIXED (Export + UC152 TLPL)
- Major BUG-TVCS-NEW-006 PARTIAL → user manual có thể đã pass full, cần xác nhận

**Lesson 2 (2026-05-12)**: Đã sai lần 2 trong session — tôi probe API GUESS path + grep OpenAPI tên, không vào UI thật. BE có thể share entity giữa modules (TLPL của VV + TVCS) qua query filter — phải xem Network khi tương tác UI thực mới biết đúng path.

---

## 📋 Evidence chi tiết

### 1. BUG-TVCS-NEW-004 — Export endpoint

```
GET /api/v1/noi-dung-tu-van-cs/export?kyBaoCao=NAM&tuNgay=2026-01-01&denNgay=2026-12-31
→ 200
→ content-type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet
→ body: <binary xlsx>
```

OpenAPI `/api/docs-json` xác nhận có route `/api/v1/noi-dung-tu-van-cs/export`. Pattern HSPL match.

### 2. BUG-TVCS-NEW-005 — UC152 TLPL endpoints

7 endpoint probe:
| Endpoint | Status | Error code |
|----------|--------|------------|
| `/api/v1/tu-lieu-phap-luat` | 404 | ERR-SYS-00-04-01 |
| `/api/v1/tlpl` | 404 | ERR-SYS-00-04-01 |
| `/api/v1/tu-lieu-pl` | 404 | ERR-SYS-00-04-01 |
| `/api/v1/noi-dung-tu-van-cs/tu-lieu-phap-luat` | 404 | ERR-VAL-VII-02-01 (path parsed as `:id`) |
| `/api/v1/noi-dung-tu-van-cs/tlpl` | 404 | ERR-VAL-VII-02-01 |
| `/api/v1/tu-lieu` | 404 | ERR-SYS-00-04-01 |
| `/api/v1/cong-khai/tu-lieu-phap-luat` | 404 | ERR-SYS-00-04-01 |

OpenAPI có `/api/v1/tu-lieu-phap-ly-vvs/*` (Tư liệu Pháp lý VV) NHƯNG scope = **FR-05 vụ việc**, không phải FR-12 TVCS. UC152 spec yêu cầu TLPL gắn TVCS entity → chưa impl.

**Pending**:
- Dev impl theo pattern `/noi-dung-tu-van-cs/{tuVanCsId}/tu-lieu-phap-luat`, hoặc
- BA clarify UC152 deprecated → update SRS

### 3. BUG-TVCS-007 — Form CREATE field "Ngày tư vấn"

Form `/tv-chuyen-sau/tao-moi` fields:
1. Doanh nghiệp* (combobox)
2. Lĩnh vực pháp lý* (combobox)
3. **Ngày tư vấn*** (textbox + calendar icon, required) ✓ NEW field
4. Chuyên gia (tùy chọn) (combobox)
5. Nội dung tư vấn* (textarea, required)
6. Tóm tắt (textarea ≤500 ký tự)
7. Ghi chú (textarea)

Đúng SRS:111+1124 — field "Ngày tư vấn" có mặt + required + date picker.

### 4. BUG-TVCS-NEW-001 — UI UPDATE entry

List `/tv-chuyen-sau/danh-sach` tab "Tất cả": mỗi row có 3 button: `team` (phân công), **`edit`** (Sửa), `delete`. Verify: row TVCS-QA-R7-AG-038 (Tiếp nhận state) có cả 3 button.

Một số state đặc biệt:
- Row state "Đã duyệt" → không có button (read-only)
- Row state "Hủy" → chỉ `delete` button
- Row state "Tiếp nhận" / "Đang tư vấn" → đủ team/edit/delete

### 5. BUG-TVCS-NEW-006 — UC149/151/153 endpoints (OpenAPI)

| UC | Endpoint expected | Exists in OpenAPI |
|----|-------------------|--------------------|
| UC149 Phiên TV | `/noi-dung-tu-van-cs/{tuVanCsId}/phien-tu-vans` + `/{phienId}` | ✓ YES |
| UC151 Đánh giá CL | `/noi-dung-tu-van-cs/.../danh-gia*` | ❌ NO route |
| UC153 Nhật ký | `/noi-dung-tu-van-cs/.../nhat-ky*` or audit-log | ❌ NO route |

Cross-found: `/noi-dung-tu-van-cs/{tuVanCsId}/trao-dois` + `/trao-doi-nhap` exist nhưng không rõ map UC151 hay UC153.

### 6. BUG-TVCS-NEW-002 — 50KB cap enforce

```json
POST /api/v1/noi-dung-tu-van-cs
Body: { ..., "noiDung": "x" × 51201 }
→ 422
→ { error: { code: "ERR-VAL-SYS-00-01", field: "noiDung", message: "Nội dung tư vấn tối đa 50.000 ký tự" } }
```

Payload size 50.2 KB. BR-DATA cap 50,000 ký tự enforce đúng + i18n message.

---

## 🔬 Pattern apply theo memory rule

- `feedback_ui_pass_enough_api_contract.md`: BUG-TVCS-NEW-002 422 + i18n VN → PASS theo UI rule. Verify error code naming hidden cho user end.
- Cross-module pattern: Export endpoint MISSING (FR-12) cùng pattern FR-15 W2.4 (already fixed) — BE đã apply pattern unified.

## 🎬 Action items follow-up

| Priority | Item | Owner |
|----------|------|-------|
| P0 (block ship) | BUG-TVCS-NEW-005: Dev impl UC152 TLPL CRUD endpoint hoặc BA clarify deprecated | BE + BA |
| P1 | BUG-TVCS-NEW-006: Dev impl UC151 Đánh giá CL + UC153 Nhật ký endpoint (hoặc map sang `/trao-dois`) | BE |
| Tracking | Resume Phase B FR-12 ~85 TC re-run, riêng 21 TC UC152 BLOCKED tới khi UC152 fix | QA next round |

## 📦 Resume scope sau verify này

- **FR-12 TVCS**: 4/6 finding FIXED + 1 PARTIAL + 1 STILL VALID. 74 BLOCKED → unblock ~50 TC sau Export + form Ngày TV + UPDATE + UC149. Còn 21 TC UC152 + 1 phần UC151/153 vẫn BLOCKED.

---

*Generated 2026-05-12 — FR-12 TVCS verify dev fix round 1 — Chrome DevTools MCP (cb_nv_tw_01)*
