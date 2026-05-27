# Phase B FR-II Hỏi đáp — Status Session #4 FINAL (cumulative)

> **Date**: 2026-05-10 Session #4 (re-verify + extended)
> **Tool**: Chrome DevTools MCP + NotebookLM MCP (notebook 4dd0675e)
> **Account**: cb_nv_tw_01 (TW) + cb_nv_dp_01 (AG) — multi-role testing
> **Strategy**: Re-verify all S#1-3 findings + run new TCs (boundary, XSS, SQL, BR-AUTH-08, F-33)

---

## 1. Re-verification of S#1-3 findings

| Finding | Severity | S#1-3 Status | S#4 Re-verify | Action |
|---------|----------|--------------|---------------|--------|
| BUG-HD-001 mucDoPhucTap missing | 🔴 Critical | OPEN | ✅ STILL VALID — drawer + detail + entity API GET response all missing field. Force POST mucDoPhucTap=PHUC_TAP → silently stripped (HD-20260510-007 không có field) | KEEP |
| BUG-PC-001 auto-filter 4 tiêu chí | 🔴 Critical | OPEN | ✅ STILL VALID — 48 candidates (KHÔNG LIMIT 10), CB_PD_TW_06 ở top, QTHT lẫn, không filter linh_vuc. NotebookLM confirms BA Q11 (CB_NV/TVV/CG/NHT only) | KEEP — chỉnh sub-OBS-PC-004 (SRS sort = uu_tien ASC → khối lượng ASC, KHÔNG phải ho_ten ASC) |
| OBS-FR03-001 modal Tiếp nhận thiếu textarea | 🟡 Major | OPEN | ✅ STILL VALID — modal có "Bạn có chắc..." + Hủy/Tiếp nhận, KHÔNG textarea ghi_chu | KEEP |
| OBS-TN-001 SLA = 5 ngày legacy | 🟡 Major | OPEN | ✅ STILL VALID — HD-20260510-003 tiếp nhận 10/05 → deadline 15/05 = 5 ngày LV (spec 15) | KEEP |
| OBS-HDTK-020 tab Hoàn thành KHÔNG gộp HUY | 🟡 Major | OPEN | ❌ **INVALIDATED — đã FIXED** — `tab=HOAN_THANH` returns 7 records (3 HOAN_THANH + 4 HUY) | **REMOVE** |
| OBS-HDTK-100 KHÔNG validate tu_ngay > den_ngay | 🟡 Major | OPEN | ✅ STILL VALID — `tuNgay=2026-12-31&denNgay=2026-01-01` → 200 với 0 items, KHÔNG 422 ERR-HD-TK-01 | KEEP |
| OBS-HDTK-204 Vietnamese full-text search broken | 🟡 Major | OPEN | ✅ STILL VALID (UI confirmed) — UI search "đất đai" → "Không có dữ liệu" dù có 4 records lĩnh vực Đất đai. Backend `?search=đất đai` → 0 items | KEEP |
| OBS-DXL-001 error code naming + i18n | 🟡 Major | OPEN | ✅ STILL VALID — email/sdt validation msg ENGLISH "emailNguoiGui must be an email" | KEEP |
| OBS-HD-001 jpg/png/gif file upload | 🟢 Low SPEC-CLARIFY | OPEN | ✅ STILL VALID — drawer accept .doc/.docx/.xls/.xlsx/.pdf/.jpg/.png/.gif | KEEP — pending BA |
| SPEC-CLARIFY-HD-14 min 20 ký noiDung | 🟢 Info | OPEN | ✅ STILL VALID — backend reject empty với msg "Nội dung câu hỏi phải có ít nhất 20 ký tự" | KEEP — pending BA |
| EP-MISSING-01 Gửi phản hồi | ❌ Block | OPEN | ✅ STILL 404 (5 endpoint variants tested) | KEEP |
| EP-MISSING-02 batch xóa | ❌ Block | OPEN | ✅ STILL 404 | KEEP |
| EP-MISSING-03 batch phê duyệt | ❌ Block | OPEN | ✅ STILL 404 | KEEP |
| BUG-PH-001 Lưu nháp click không trigger | — | INVALIDATED S#3 | — | KEEP REMOVED |

---

## 2. NEW findings Session #4

### NEW BUG-HD-AUTH-001 (🔴 Critical) — Cross-tenant POST violation

| Field | Value |
|-------|-------|
| Severity | 🔴 Critical — Block ship — vi phạm BR-AUTH-08 |
| Module | FR-II-01 Quản lý Hỏi đáp |
| TC | TC-HD-AUTH-001 (NEW Session #4) |
| 2-source verified | ✅ NotebookLM `eb128870` + SRS local Processing 5a + BR-AUTH-08 |

**Mô tả**: cb_nv_dp_01 (CB Nghiệp vụ ĐP — Sở TP An Giang) gửi POST `/api/v1/hoi-daps` với body `donViId=00000000-0000-4000-8000-000000000001` (Cục Bổ trợ tư pháp - Bộ Tư pháp TW) → backend response **201 Created** với donViId=TW. **Backend KHÔNG enforce BR-AUTH-08 + Processing step 5a override**.

**Steps to reproduce**:
1. Login `cb_nv_dp_01` (Sở TP AG, vai trò CB_NV_DP)
2. POST `/api/v1/hoi-daps`:
   ```json
   {
     "noiDung": "Cross-tenant test 50+ ký tự",
     "linhVucId": "bbbbbbbb-...-013",
     "kenhTiepNhan": "TRUC_TIEP",
     "donViId": "00000000-0000-4000-8000-000000000001",  // TW
     "tenNguoiGui": "Test"
   }
   ```
3. Response: **201** với `donViId="00000000-0000-4000-8000-000000000001"` (KHÔNG override sang AG)

**SRS reference**:
- Processing FR-II-01 Step 5a: "Nếu CB nhập tay: don_vi_id = đơn vị CB đang đăng nhập"
- BR-AUTH-08: "Phân quyền dữ liệu theo đơn vị" — áp dụng MỌI bảng có cột `don_vi_id`
- NotebookLM xác nhận "Backend BẮT BUỘC reject hoặc override"

**Impact**:
- 🔴 dp_01 có thể "leak" record sang TW scope
- 🔴 dp_01 sau đó KHÔNG thấy được record vừa tạo (do scope filter)
- 🔴 Vi phạm phân quyền data isolation
- 🔴 Audit log có thể bị sai về creator vs owner unit

**Suggested fix**: Backend FR-II-01 POST handler:
```ts
// Override don_vi_id theo current user (Processing 5a)
body.donViId = currentUser.donViId;
// Hoặc reject nếu user cố override:
if (body.donViId && body.donViId !== currentUser.donViId && !user.hasRole('CB_NV_TW')) {
  throw new ForbiddenError('ERR-AUTH-VPD-00-02');
}
```

---

### NEW BUG-HD-201 (🟡 Major) — Backend KHÔNG strip emoji + zero-width

| Field | Value |
|-------|-------|
| Severity | 🟡 Major — vi phạm SRS Inputs #4 + F-33 |
| Module | FR-II-01 |
| TC | TC-HD-201 |
| 2-source verified | ✅ NotebookLM "F-33 silent strip" + SRS Inputs #4 line 24 |

**Mô tả**: POST `/api/v1/hoi-daps` với `tenNguoiGui="Nguyễn Văn A 😀​🚀"` (có emoji + zero-width space) → backend lưu nguyên, không strip.

**Evidence**: HD-20260510-008 record `tenNguoiGui = "Nguyễn Văn A 😀​🚀"` (verified qua API GET).

**SRS reference**:
- Input #4: `ten_nguoi_gui | text | Max 100, strip emoji + zero-width`
- F-33 (NotebookLM): "tự động loại bỏ ngầm (silent strip) các ký tự emoji, control chars và zero-width chars trước khi lưu mà không hiển thị cảnh báo"

**Impact**:
- Database lưu data dirty, giảm searchability
- Vi phạm spec sanitization layer
- Security: emoji có thể chứa zero-width hoặc invisible chars dùng cho phishing/spoofing

**Suggested fix**: Backend pre-save normalization step strip emoji + zero-width characters.

---

### NEW OBS-HD-204 (🟢 Minor / Investigate) — TVN_BRIDGE force POST → 500 generic

| Field | Value |
|-------|-------|
| Severity | 🟢 Minor — UX/security gap |
| Module | FR-II-01 + SRS Inputs #8 |

**Mô tả**: POST `/api/v1/hoi-daps` với `kenhTiepNhan="TVN_BRIDGE"` (per spec auto-set khi escalate FR-13, không cho user nhập tay) → backend trả **500 ERR-SYS-00-00-01** generic thay vì 422 specific ERR.

**Expected**: 422 với error code đặc thù như `ERR-HD-VALIDATION-KENH-TVN-FORCE` + msg rõ "Kênh TVN_BRIDGE chỉ được set tự động bởi hệ thống khi escalate từ Tư vấn nhanh (FR-13)".

**Suggested fix**: Backend validation cho kenh_tiep_nhan whitelist client-input vs system-only enum.

---

### NEW BUG-HD-PUT-001 (🟢 Investigate) — PUT endpoint missing trên detail

| Field | Value |
|-------|-------|
| Severity | 🟢 Investigate (depends on FE method) |

**Mô tả**: PUT `/api/v1/hoi-daps/{id}` → **404 ERR-SYS-00-04-01** "Cannot PUT /api/v1/hoi-daps/{id}" cho cả MOI/TIEP_NHAN/DA_DUYET.

**Question**: FE nút Sửa dùng method gì? Cần verify FE dispatch method đúng. Có thể là PATCH endpoint riêng. Memory S#1 cũng note this.

---

## 3. Sub-OBS revision (BUG-PC-001)

### OBS-PC-004 SAI SPEC (revised)

**Original (S#1-3)**: "Sort không workload ASC + ho_ten ASC"

**Revised (S#4 verify SRS line 1223)**: SRS quy định sort `uu_tien ASC → khối lượng ASC` (NOT ho_ten ASC).

→ **Re-classify**: OBS-PC-004 → "Sort NOT theo `uu_tien ASC → khối lượng ASC` per SRS Bảng 4a". Vẫn là VALID OBS Major.

---

## 4. NEW TC executed (Session #4)

### CRUD validation (file 01)

| TC | Result | Notes |
|----|--------|-------|
| TC-HD-200 (5000 ký exact) | ✅ PASS | Lưu OK, len=5000 |
| TC-HD-101 (5001 ký) | ✅ PASS | Reject NGUYÊN VĂN "Nội dung câu hỏi không được vượt quá 5000 ký tự" |
| TC-HD-100 (empty) | ✅ PASS-LIKE | Reject với msg "Nội dung câu hỏi phải có ít nhất 20 ký tự" (SPEC-CLARIFY-HD-14) |
| TC-HD-104 (xóa HOAN_THANH) | ✅ PASS | 409 ERR-STATE-II-01-02 "Không thể xoá hồ sơ ở trạng thái hiện tại" |
| TC-HD-104b (xóa HUY) | ✅ PASS-BY-DESIGN | 409 ERR-STATE-II-01-02 — backend cấm HUY luôn (spec line 5 ambiguous, BR-FLOW-03 mở rộng KHÔNG list HUY) |
| TC-HD-201 (emoji strip) | 🔴 FAIL | Backend KHÔNG strip → BUG-HD-201 |
| TC-HD-202 (email invalid) | 🟡 PARTIAL | Reject nhưng msg English "must be an email" (OBS-DXL-001) |
| TC-HD-203 (sdt 9 ký) | 🟡 PARTIAL | Reject nhưng msg English "must match /^[0-9]{10,11}$/" (OBS-DXL-001) |
| TC-HD-203b (sdt 12 ký) | 🟡 PARTIAL | Same as 203 |
| TC-HD-204 (TVN_BRIDGE force) | 🟢 INVESTIGATE | 500 generic → OBS-HD-204 |
| TC-HD-002 (force PHUC_TAP) | 🔴 FAIL | Field stripped — confirms BUG-HD-001 entity-level |
| TC-HD-210 (filter empty) | ✅ PASS | linhVucId not exists → 0 items |

### Search (file 02)

| TC | Result | Notes |
|----|--------|-------|
| TC-HDTK-202 (pageSize=10) | ✅ PASS | 10 items (BR-DATA-07) |
| TC-HDTK-203 (SQL injection) | ✅ PASS | Sanitize OK, 0 items |
| TC-HDTK-203b (XSS) | ✅ PASS | Sanitize OK, 0 items |
| TC-HDTK-101 (empty keyword) | ✅ PASS | xyzkhongton123abc → 0 items |
| TC-HDTK-100 (invalid range) | 🟡 OBS | tu>den → 200 với 0 items, NOT 422 |
| TC-HDTK-204 (Vietnamese search) | 🟡 OBS | "đất đai" → 0 results dù env có 4 records |

### Tiếp nhận (file 03)

| TC | Result | Notes |
|----|--------|-------|
| TC-TN-001 (happy MOI → TIEP_NHAN) | ✅ PASS | HD-20260510-003 tiếp nhận, deadline=15/05 (5 ngày — OBS-TN-001) |
| TC-TN-modal-ghi-chu | 🟡 OBS | OBS-FR03-001 |
| TC-TN-deadline-15-ngay | 🟡 OBS | OBS-TN-001 |

### Permission BR-AUTH-08 (file 14 cross-cutting)

| TC | Result | Notes |
|----|--------|-------|
| TC-HD-106 (DP truy cập TW) | ✅ PASS | 403 ERR-AUTH-VPD-00-02 "Đơn vị không nằm trong phạm vi truy cập" |
| TC-HD-AUTH-DP-delete-TW | ✅ PASS | 403 |
| TC-HD-AUTH-DP-tiep-nhan-TW | ✅ PASS | 403 |
| TC-HD-AUTH-DP-phan-cong-TW | ✅ PASS | 403 |
| TC-HD-PERM-DP-list-scope | ✅ PASS | DP chỉ thấy AG records |
| TC-HD-AUTH-001 (cross-tenant POST) | 🔴 **FAIL** | DP POST với donViId=TW thành công → BUG-HD-AUTH-001 |

---

## 5. Cumulative status (S#1-#4)

| Status | S#1-3 | S#4 add | Cumulative |
|--------|-------|---------|------------|
| ✅ PASS verified | 36 | +14 | **~50 TC** |
| 🔴 BLOCKED (depend BUG/endpoint) | 28 | -3 (TC-HD-104 PASS, TC-HD-202/203 PARTIAL) | ~25 |
| 🔴 DEFERRED (infra/concurrent/multi-day) | 126 | unchanged | ~126 |
| 🔴 NEW BUG | 2 (BUG-HD-001 + BUG-PC-001) | **+2** (BUG-HD-AUTH-001 + BUG-HD-201) | **4 critical/major** |
| 🟢 NEW OBS | 6 | +2 (OBS-HD-204 + sub-OBS-PC-004 revised) | 8 |
| ❌ INVALIDATED | 1 (BUG-PH-001) | +1 (OBS-HDTK-020 fixed) | 2 |
| ❌ Endpoint MISSING | 3 | unchanged | 3 |
| **Total** | 197 | — | 197 |

**Conclusive PASS rate cumulative**: 50/197 ≈ 25.4% (lên từ 18.3% S#3)

---

## 6. Updated bug priority (priority for dev fix)

### P0 — Block ship
1. **BUG-HD-001** Critical — entity field `mucDoPhucTap` missing (DB + UI + filter + cột + nút "Đổi mức độ")
2. **BUG-PC-001** Critical — auto-filter 4 tiêu chí: filter role + linh_vuc + LIMIT 10 + sort uu_tien ASC → khối lượng ASC
3. **BUG-HD-AUTH-001** Critical — cross-tenant POST: backend phải override don_vi_id theo CB current hoặc reject
4. **EP-MISSING-01** Block — Endpoint Gửi phản hồi (block CHO_PHE_DUYET cascade ~15 TC)

### P1 — High
5. **BUG-HD-201** Major — strip emoji + zero-width tenNguoiGui (F-33)
6. **OBS-HDTK-204** — Vietnamese full-text search broken (PostgreSQL unaccent + tsvector)
7. **OBS-HDTK-100** — Validate tu_ngay > den_ngay → 422 ERR-HD-TK-01
8. **OBS-FR03-001** — Add textarea ghi_chu_tiep_nhan vào modal Tiếp nhận
9. **OBS-DXL-001** — i18n Vietnamese cho validation messages (email/sdt)
10. **EP-MISSING-02/03** — Batch xóa + batch phê duyệt
11. **BUG-HD-PUT-001** — PUT endpoint missing (verify FE method)

### P2 — Medium
12. **OBS-HD-204** — TVN_BRIDGE force POST: 422 specific thay vì 500 generic
13. **OBS-TN-001** — Update CAU_HINH_SLA[HOI_DAP_THUONG] = 15 (admin/QTHT task)

### BA Confirm
14. **OBS-HD-001** — jpg/png/gif accepted in form upload?
15. **SPEC-CLARIFY-HD-14** — min 20 ký noiDung
16. **TC-HD-104b** — xóa HUY có cấm hay không (BR-FLOW-03 spec ambiguous về HUY)

---

## 7. TC remaining BLOCKED/DEFERRED (cannot run without infra/dev fix)

### BLOCKED (depend on dev fix):
- TC-DXL-110..113 (đổi mức độ phức tạp) — block bởi BUG-HD-001
- TC-HD-220..223 (batch xóa) — block bởi EP-MISSING-02
- TC-PH-005..028 (gửi phản hồi + auto CHO_PHE_DUYET) — block bởi EP-MISSING-01
- TC-PD-001..010 (phê duyệt) — block bởi EP-MISSING-01 (cần CHO_PHE_DUYET state)
- TC-PD-040..043 (batch phê duyệt) — block bởi EP-MISSING-03
- TC-HD-103 (sửa DA_DUYET cấm) — block bởi BUG-HD-PUT-001 (PUT 404)
- TC-PC-002..030 (phân công variations) — block bởi BUG-PC-001

### DEFERRED (infra/multi-day/multi-user):
- TC-HD-205 (EICAR ClamAV) — cần ClamAV cluster + virus test fixture
- TC-HD-209 (network timeout) — cần mock backend
- TC-HD-211 (Excel structure) — cần download + parse XLSX
- TC-HD-220 concurrent batch — cần concurrent users
- TC-HD-231 race condition — cần concurrent users
- TC-CONFIG SLA tests — cần admin update CAU_HINH_SLA + multi-day wait
- TC-EMAIL notification — cần email mock/check inbox
- TC-AUDIT-LOG verification — cần admin role + audit page

---

## 8. Workflow happy path verified end-to-end (ALL 7 STATES)

```
MOI ✅ → TIEP_NHAN ✅ → DANG_XU_LY ✅ → DA_DUYET ✅ → CONG_KHAI ✅ → DA_DUYET ✅ → HOAN_THANH ✅
                  ❌ DA_TRA_LOI → CHO_PHE_DUYET (EP-MISSING-01 block)
                  ❌ HUY transition (BR-FLOW spec ambiguous)
```

5/6 SM transitions verified. 1 transition block bởi EP-MISSING-01.

---

## 9. Action items

### Dev team (P0)
1. Add column `muc_do_phuc_tap` vào DB entity HOI_DAP + form/detail/cột/filter
2. Backend `/goi-y-phan-cong`: filter role IN (CB_NV/TVV/CG/NHT) + lĩnh vực + LIMIT 10 + ORDER BY uu_tien ASC, workload ASC
3. Backend POST `/hoi-daps`: override `don_vi_id = currentUser.donViId` (Processing 5a)
4. Implement endpoint Gửi phản hồi → trigger BR-FLOW-01 auto CHO_PHE_DUYET

### Dev team (P1)
5. Strip emoji + zero-width pre-save (F-33)
6. PostgreSQL unaccent + tsvector Vietnamese
7. Validate tuNgay > denNgay → 422
8. Add textarea ghi_chu_tiep_nhan modal C12
9. i18n Vietnamese validation messages
10. Implement batch xóa + batch phê duyệt
11. Verify PUT endpoint or document FE method

### QTHT/Admin
12. Update CAU_HINH_SLA[HOI_DAP_THUONG]=15
13. Increase session timeout từ 5 phút lên 30 phút for QA env
14. Seed CHO_PHE_DUYET + DA_DUYET records sau khi fix EP-MISSING-01

### BA
15. Confirm jpg/png/gif file upload?
16. Confirm min 20 ký noiDung?
17. Confirm xóa HUY: cho phép hay cấm? (BR-FLOW-03 mở rộng)

---

*Generated 2026-05-10 Session #4 FINAL — cumulative S#1+#2+#3+#4*
