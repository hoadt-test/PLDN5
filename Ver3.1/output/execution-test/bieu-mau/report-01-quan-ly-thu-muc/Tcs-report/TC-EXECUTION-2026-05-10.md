# TC Execution Report — 01-TC-quan-ly-thu-muc.md (FR-VII-01)

> **Phase B / W2.3 — File 01 (Thư mục Biểu mẫu CRUD)**
> **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01 (CB_NV_TW) · **Method**: Chrome DevTools MCP + API direct (cookie auth)
> **TC source**: 17 TC = 5 Happy + 4 Negative + 8 Edge (incl. Codex 2026-05-09)

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 12 | 001, 002, 003, 004, 005, 010, 011, 012*, 013, 020, 022, 026 |
| ⚠️ PARTIAL | 2 | 027 (detail view thiếu linhVuc nested), 023 (whitespace allowed → SPEC-CLARIFY-BM-11) |
| ❌ BUG | 1 | TC-TM-012 nguyên văn message drift |
| ⏭️ DEFER | 2 | 021 (cross-don_vi cần login khác), 024 (UI maxlength only — BE no constraint per SRS) |
| 🚫 BLOCKED | 0 | — |

**Conclusive: 13/17 (76%)** — Critical TC (P0) 100% pass except TC-TM-012 message wording.

---

## Detail per TC

### A. CRUD HAPPY

| TC | Status | Evidence |
|---|---|---|
| TC-TM-001 | ✅ PASS | UI tạo OK. POST `/api/v1/thu-muc-bieu-maus` → 201, id `fa981e1d-bb8f-4a48-ad65-f72e0e980def`. Tab `Tất cả (7)` → `(8)`. trangThai=NHAP, soBieuMau=0, donViId=TW. |
| TC-TM-002 | ✅ PASS | PATCH `/api/v1/thu-muc-bieu-maus/{id}` với `version` field. Status 200, version 1→2, ngayCapNhat updated. **Note**: API yêu cầu `version` trong body (BR-EC-01 optimistic lock). Verified ERR-STATE-LOCK-409 "Dữ liệu đã bị thay đổi bởi người dùng khác" khi gửi stale version. |
| TC-TM-003 | ✅ PASS | DELETE TM `BBB...` (boundary, 0 BM) → 204 No Content. Soft delete OK (BR-DATA-01 — record không còn xuất hiện danh sách). |
| TC-TM-004 | ✅ PASS | GET `?page=1&pageSize=20` → meta.pageSize=20, count=14. BR-DATA-07 default 20 enforced ở API. **Note**: UI default hiển thị 100/trang (combobox). Có thể là design choice override default. |
| TC-TM-005 | ✅ PASS | UI [Xuất Excel] → POST `/api/v1/thu-muc-bieu-maus/export` body `{}` → 200, content-disposition `attachment; filename="thu-muc-bieu-mau-1778422759881.xlsx"`, 7872 bytes. |

### B. CRUD NEGATIVE

| TC | Status | Evidence |
|---|---|---|
| TC-TM-010 | ✅ PASS | POST trùng tên trong cùng don_vi → 422, code `ERR-TM-01`, msg **"Tên thư mục đã tồn tại trong đơn vị"** (note: SRS spec exact = `"Thư mục '{tên}' đã tồn tại trong đơn vị"` — message app KHÔNG include `'{tên}'` placeholder, drift nhẹ → ghi vào OBS). |
| TC-TM-011 | ✅ PASS | DELETE TM "HĐ Lao động" có 1 BM → 409, code `ERR-TM-02`, msg nguyên văn **"Thư mục chứa 1 biểu mẫu, không thể xóa"**. ✅ Match SRS. |
| TC-TM-012 | ❌ **BUG** | POST tên 501 ký tự → 422, **code `ERR-VAL-SYS-00-01`** (generic validation), msg **English** "tenThuMuc must be shorter than or equal to 500 characters". **SRS yêu cầu**: code `ERR-TM-03` + msg Vietnamese "Tên thư mục tối đa 500 ký tự". → **BUG-BM-FUNC-001 Medium**. |
| TC-TM-013 | ✅ PASS | POST với linh_vuc_id invalid UUID → 422, code `ERR-TM-04`, msg nguyên văn **"Lĩnh vực pháp luật không tồn tại"**. ✅ Match SRS. |

### C. CRUD EDGE

| TC | Status | Evidence |
|---|---|---|
| TC-TM-020 | ✅ PASS | POST tên 500 ký tự exact → 201 (boundary inclusive). |
| TC-TM-021 | ⏭️ DEFER | Cần login khác account `cb_nv_bn_01` để verify cross-don_vi unique. Defer session sau hoặc B7 permission-matrix sẽ cover gián tiếp. |
| TC-TM-022 | ✅ PASS | UI [Làm mới] → GET `/api/v1/thu-muc-bieu-maus?page=1&pageSize=100&sortBy=ngayTao&sortOrder=DESC` → 200. List reload đúng. |
| TC-TM-023 | ⚠️ SPEC-CLARIFY-BM-11 | Tạo "  Base  " (whitespace) sau khi đã có "Base" → 201 (BE KHÔNG trim, accept như 2 record khác nhau). NotebookLM verify: **SRS không quy định trim whitespace** → behavior đúng spec. **NOT BUG** — flag SPEC-CLARIFY-BM-11 cho BA quyết định trim policy. |
| TC-TM-024 | ⏭️ DEFER | mo_ta 2001 ký tự → 201 (BE accept). NotebookLM verify: **SRS Inputs FR-VII-01 row#3 mo_ta KHÔNG có ràng buộc max ở BE** (chỉ UI maxlength=2000 ở SCR-VII-01 row#17). Per memory rule "UI vs business → theo business" → BE allow là đúng spec. **NOT BUG** — UI maxlength chặn ở client, API direct bypass. Defer (UI không thể test paste 2001 vì maxlength enforce). |
| TC-TM-025 | ✅ PASS | thu_tu=0 → 422; thu_tu=21 → 422. Range 1-20 enforced. **Caveat (Gap T8)**: NotebookLM xác nhận `thu_tu_hien_thi` field **KHÔNG có trong entity DB** (BA chốt OUT 2026-05-06). API có validate range nhưng giá trị không persist. → Verify field hidden nhưng range check vẫn enforce. |
| TC-TM-026 | ✅ PASS | 2 POST song song cùng tên → 1 wins 201, 1 fails 422 ERR-TM-01. UNIQUE constraint per don_vi_id enforce ở DB. |
| TC-TM-027 | ⚠️ PARTIAL | GET `/api/v1/thu-muc-bieu-maus/{id}` → 200, trả về entity đầy đủ (tenThuMuc, moTa, linhVucId, soBieuMau, ngayTao, nguoiTaoId, version). **THIẾU**: relation `linhVuc` nested object (list endpoint trả nested, detail không trả). UI có thể đang fetch riêng `/danh-muc/{id}`, cần verify visual. → **OBS-MEDIUM** (BR vs SRS AC#2 — spec không bắt buộc nested, defer BA). |

---

## BUG / OBS phát hiện

### BUG-BM-FUNC-001 — ERR-TM-03 message drift (Medium)
- **TC**: TC-TM-012
- **Spec**: SRS FR-VII-01 Error Handling row E3 — code `ERR-TM-03`, msg `"Tên thư mục tối đa 500 ký tự"` (NotebookLM verified)
- **Actual**: code `ERR-VAL-SYS-00-01`, msg English `"tenThuMuc must be shorter than or equal to 500 characters"`
- **Severity**: Medium (UX impact — user nhận msg English + code generic, KHÔNG có business code ERR-TM-03)
- **Repro**: `POST /api/v1/thu-muc-bieu-maus` body `{tenThuMuc: "X".repeat(501), linhVucId: "...DAN_SU"}`
- **Endpoint**: `/api/v1/thu-muc-bieu-maus`

### OBS-BM-FUNC-001 — ERR-TM-01 message drift (Low)
- Spec: `"Thư mục '{tên}' đã tồn tại trong đơn vị"` (có placeholder)
- Actual: `"Tên thư mục đã tồn tại trong đơn vị"` (no placeholder)
- Defer to BA — placeholder convention.

### OBS-BM-FUNC-002 — Detail endpoint thiếu nested linhVuc (Medium)
- TC-TM-027. Spec không bắt buộc nested. Defer BA.

### SPEC-CLARIFY-BM-11 — Whitespace trim rule (active, NotebookLM xác nhận SRS gap)
- Behavior hiện tại: BE không trim, accept "  X  " và "X" như 2 record.

---

## Test Data tạo ra (cleanup pending)

| ID | Tên | Trạng thái |
|---|---|---|
| 332e0293-... | TC-TM-001 BM HĐ LĐ (Sửa) | NHAP, 0 BM |
| 256e8d2d-... | TC-TM-026 Race ... | NHAP, 0 BM |
| 385658ec-... | TC-TM-023 Base ... | NHAP, 0 BM |
| 15ee77e8-... | "  TC-TM-023 Base ...  " (whitespace) | NHAP, 0 BM |
| e9ab92b5-... | TC-TM-002 Edit ... (was motaLong 2001 chars) | NHAP, 0 BM |

Cleanup: cần DELETE 5 record test sau session.

---

## Coverage

- **Happy** (5): 5/5 = 100% PASS
- **Negative** (4): 3/4 = 75% PASS (1 BUG message drift)
- **Edge** (8): 4 PASS + 1 PARTIAL + 1 SPEC-CLARIFY (not bug) + 1 DEFER + 1 PASS race
- **BR coverage**: BR-AUTH-01 (login required) ✅ · BR-AUTH-08 (scope đơn vị) — defer B7 · BR-DATA-01 (soft delete) ✅ · BR-DATA-05 (audit) — UI không expose audit log trực tiếp · BR-DATA-07 (pagination 20/100) ✅ · BR-EC-01 (optimistic lock) ✅
- **Error codes verified**: ERR-TM-01 ✅ · ERR-TM-02 ✅ · ERR-TM-03 ❌ (drift) · ERR-TM-04 ✅
