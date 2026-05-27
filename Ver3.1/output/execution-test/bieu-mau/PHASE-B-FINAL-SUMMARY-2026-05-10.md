# Phase B — W2.3 Biểu mẫu (FR-09) Final Summary

> **Module**: FR-09 Thư viện Biểu mẫu (FR-VII-01..06; UC92-97)
> **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01 + cb_pd_tw_01 + nht_01
> **Method**: Chrome DevTools MCP + API direct (cookie auth) + NotebookLM 2-source verify
> **Test plan**: 7 file UC × 92 TC sau Codex review 2026-05-09

## Tổng kết

| File | TC | PASS | BUG | DRIFT/OBS | DEFER | Conclusive % |
|---|---:|---:|---:|---:|---:|---:|
| 01 — Thư mục CRUD | 17 | 12 | 1 | 2 | 2 | 76% |
| 02 — Tìm kiếm thư mục | 11 | 11 | 0 | 0 | 0 | 100% |
| 03 — Công khai thư mục | 9 | 6 | 2 | 0 | 3 | 67% |
| 04 — BM CRUD + Switch | 25 | 12 | 3 | 4 | 6 | 64% |
| 05 — Tìm kiếm BM | 9 | 9 | 0 | 1 | 0 | 100% |
| 06 — Import wizard | 11 | 6 | 0 | 2 | 5 | 73% |
| 07 — Permission matrix | 10 | 5 | 0 | 1 | 4 | 50% |
| **TỔNG** | **92** | **61** | **6** | **10** | **20** | **75%** |

---

## BUG VALID (6 bugs sau NotebookLM 2-source verify)

| # | ID | Severity | Module | TC |
|---|---|---|---|---|
| 1 | **BUG-BM-SEC-001** | 🔴 **CRITICAL** | XSS sanitize không enforce trên `moTaCongKhai` | TC-BM-417 |
| 2 | **BUG-BM-FUNC-004** | 🟠 **Major** | Empty `tenBieuMau` accepted (missing required validation) | TC-BM-409 |
| 3 | **BUG-BM-FUNC-003** | 🟡 Medium | WRN-CK-01 code drift (`WRN-STATE-VII-94-04` thay vì `WRN-CK-01`) | TC-BM-306 |
| 4 | **BUG-BM-FUNC-005** | 🟡 Medium | UI Form tooltip "Ảnh đại diện … 20MB" sai SRS BR-BM-09 (5MB) | TC-BM-UI-04 |
| 5 | **BUG-BM-FUNC-002** | 🟢 Low | ERR-CK-01 message drift wording | TC-BM-304 |
| 6 | **BUG-BM-FUNC-001** | 🟢 Low | ERR-TM-03 message drift (English + code generic) | TC-BM-012 |

### BUG-BM-SEC-001 (CRITICAL) — XSS stored
- **Repro**: `POST /api/v1/bieu-maus` body chứa `moTaCongKhai: '<script>alert(1)</script>'` → 201, lưu nguyên văn.
- **Verify GET**: BM 93b68320-... trả `moTaCongKhai` payload nguyên văn.
- **Impact**: Content sẽ render trên Cổng PLQG (BR-FLOW-05 push). XSS stored sang public site → phishing/session hijack DN visitors.
- **NotebookLM verify**: SRS EC-SEC-06a quy định BE bắt buộc strip `<script>`, `<style>`, `<iframe>`, event handlers (on*) ... bằng OWASP HTML Sanitizer / Bleach.

### BUG-BM-FUNC-004 (Major) — Empty name accepted
- **Repro**: `POST /api/v1/bieu-maus` body `{tenBieuMau: ""}` → 201, BM created với name `""`.
- **Verify**: BM `a65aa461-...` lưu DB với empty name.
- **NotebookLM verify**: SRS FR-VII-04 Inputs row#3 — `ten_bieu_mau` Bắt buộc=Y. Error E3 ERR-BM-03 "Tên biểu mẫu là bắt buộc".

### BUG-BM-FUNC-003 (Medium) — WRN-CK-01 code drift
- **Repro**: `POST /api/v1/thu-muc-bieu-maus/{id_already_cong_khai}/cong-khai` → 200, response `warning: "WRN-STATE-VII-94-04: Thư mục đã ở trạng thái công khai"`.
- **NotebookLM verify**: SRS expects code **`WRN-CK-01`**.

### BUG-BM-FUNC-005 (Medium) — UI tooltip sai size limit
- **Repro**: `/bieu-mau/them-moi` → field "Ảnh đại diện" tooltip "Tối đa 1 tệp. Định dạng: .jpg, .png, .gif. **Dung lượng tối đa: 20MB**".
- **NotebookLM verify**: SCR-VII-02 row#18 — image-upload max **5MB** (BR-BM-09).

### BUG-BM-FUNC-002 (Low) — ERR-CK-01 wording drift
- Spec: "Thư mục chưa có biểu mẫu, không thể công khai".
- Actual: "Thư mục rỗng — không thể công khai khi chưa có biểu mẫu".
- Code ERR-CK-01 ✅ correct.

### BUG-BM-FUNC-001 (Low) — ERR-TM-03 wording drift
- Spec: code `ERR-TM-03` + "Tên thư mục tối đa 500 ký tự".
- Actual: code `ERR-VAL-SYS-00-01` + English msg.

---

## OBS / DRIFT (10)

| # | ID | TC | Severity | Issue |
|---|---|---|---|---|
| 1 | OBS-BM-FUNC-001 | TC-TM-010 | Low | ERR-TM-01 msg KHÔNG có placeholder `'{tên}'` |
| 2 | OBS-BM-FUNC-002 | TC-TM-027 | Medium | Detail TM endpoint thiếu nested `linhVuc` (list endpoint có) |
| 3 | OBS-BM-FUNC-003 | TC-BM-201 | Low | `?q=` param silently ignored; chỉ `?search=` filter |
| 4 | OBS-BM-FUNC-004 | TC-BM-407 | Medium | Code `ERR-VAL-FILE-03/04` thay vì `ERR-BM-01` |
| 5 | OBS-BM-FUNC-005 | TC-BM-408 | Medium | Code `ERR-SYS-00-00-01` + English thay vì `ERR-BM-02` interpolation Vietnamese |
| 6 | OBS-BM-FUNC-006 | TC-BM-415 | Low | Code `ERR-VAL-SYS-00-01` cho boundary >500 (SRS không quote ERR code, defer) |
| 7 | OBS-BM-FUNC-007 | TC-BM-421 | Low | Msg ERR-BM-05 wording drift |
| 8 | OBS-BM-FUNC-008 | TC-BM-506 | Low | Pagination boundary code drift (gen `ERR-VAL-SYS-00-01` thay vì `ERR-PARAM-01`) |
| 9 | OBS-BM-FUNC-009 | TC-BM-UI-06 | Medium | UI Wizard 3-step simplified vs SRS 6-component (Excel metadata field absent) |
| 10 | OBS-BM-FUNC-010 (SPEC-CLARIFY-BM-20 NEW) | TC-BM-601 | Low | Auto-derive `tenBieuMau` từ filename (capitalize first letter, drop ext). SRS không quote rule. |

---

## SPEC-CLARIFY status

| ID | Status | Note |
|---|---|---|
| SPEC-CLARIFY-BM-11 | ⏸️ Pending BA | Whitespace trim rule. NotebookLM verify SRS không có rule → BA decision required. |
| SPEC-CLARIFY-BM-15 | ⏸️ Pending BA | ERR-CK-02 rollback policy (transactional vs eventual). Cannot test without mock. |
| SPEC-CLARIFY-BM-16 | ⏸️ Pending BA | `.DOCX` uppercase case-sensitivity. Magic-byte check confounded test. |
| SPEC-CLARIFY-BM-17 | ✅ **RESOLVED** | TC-BM-507 verified: keyword scope KHÔNG include mã BM (chỉ tên + mô tả). |
| SPEC-CLARIFY-BM-18 | ✅ **RESOLVED** | TC-BM-211 verified: `pageSize=101` REJECT (không silent clamp). |
| SPEC-CLARIFY-BM-19 | ✅ **RESOLVED** | Switch OFF KHÔNG set trang_thai=AN (cong_khai field độc lập với trang_thai per CR-01). |
| SPEC-CLARIFY-BM-20 (NEW) | ⏸️ Pending BA | Bulk import auto-name từ filename. |

---

## Permission Matrix coverage

| Role | Read TM/BM | Write TM/BM | Publish | Import |
|---|---|---|---|---|
| QTHT | ⏭️ defer (rate limit) | (matrix R only — no btn) | (matrix ❌) | (matrix ❌) |
| CB_NV_TW | ✅ verified (TW = see all per BR-AUTH-04) | ✅ CRUD verified | ✅ verified | ✅ verified |
| CB_PD_TW | ✅ Read 200 | ❌ 403 ✅ | ❌ 403 ✅ | ❌ 403 ✅ |
| NHT (DP scope) | ✅ Read 200 (1 TM, 10 BM DP-scope, no leak) | ❌ 403 ✅ | ❌ 403 ✅ | ❌ 403 ✅ |
| TVV/CG | ⏭️ defer (login 401/429) | (matrix `—`) | (matrix `—`) | (matrix `—`) |
| DN | ⏭️ defer (rate limit) | N/A CMS | N/A | N/A |

**TC source fix needed**: TC-BM-PERM-010 expectation cho NHT incorrect — NHT có `R` access per matrix, KHÔNG block all.

---

## Endpoint mapping verified

| Endpoint | Method | Verb |
|---|---|---|
| `/api/v1/auth/login` + `/auth/verify-otp` | POST | Login (OTP=666666 fixed) |
| `/api/v1/thu-muc-bieu-maus` | GET/POST | List + Create TM |
| `/api/v1/thu-muc-bieu-maus/{id}` | GET/PATCH/DELETE | Detail + Update + Soft-delete |
| `/api/v1/thu-muc-bieu-maus/{id}/cong-khai` | POST | Publish (NHAP/AN → CONG_KHAI) |
| `/api/v1/thu-muc-bieu-maus/{id}/an` | POST | Unpublish (CONG_KHAI → AN) |
| `/api/v1/thu-muc-bieu-maus/export` | POST `{}` | Excel export |
| `/api/v1/bieu-maus` | GET/POST | List + Create BM |
| `/api/v1/bieu-maus/{id}` | GET/PATCH/DELETE | Detail + Update + Soft-delete |
| `/api/v1/bieu-maus/{id}/download` | GET | Download file (so_luot_tai +=1) |
| `/api/v1/bieu-maus/upload` | POST multipart `file` | Upload file → returns fileId + ClamAV scan |
| `/api/v1/bieu-maus/import/validate` | POST `{thuMucId, fileIds[]}` | Step 1 import — return sessionId + summary |
| `/api/v1/bieu-maus/import/confirm` | POST `{sessionId}` | Step 2 import confirm |

---

## Test data tạo trong session (cleanup pending)

**Thư mục**: 11+ test record (TC-TM-001/002/023/024/026 + Race + Lê Văn Cường + usr_n_test + Báo cáo 100% + 500-char). Bao gồm 2 record name có whitespace prefix/suffix.

**Biểu mẫu**: 7+ test record (TC-BM-401, TC-BM-404 (cong_khai=false), TC-BM-417 XSS payload, TC-BM-409 empty name, TC-BM-415 500-char, Sample-valid imported, etc).

**Cleanup recommend**: DELETE all `TC-*` test records sau session (đặc biệt empty-name + XSS payload).

---

## Block ship analysis

**Block ship (P0)**:
- 🔴 BUG-BM-SEC-001 (Critical XSS stored) — phải fix trước public release.

**High priority fix (P1)**:
- 🟠 BUG-BM-FUNC-004 (Empty name) — Major data integrity issue.

**Medium priority (P2)**:
- 🟡 BUG-BM-FUNC-003 (WRN-CK-01 code) — i18n/test fragility.
- 🟡 BUG-BM-FUNC-005 (UI tooltip 20MB vs 5MB) — UX mismatch + potential BE accept >5MB.

**Low priority**:
- 🟢 BUG-BM-FUNC-001/002 (msg drift wording) — semantic equivalent.

---

## NotebookLM 2-source verify summary

Tất cả BUG VALID đã được verify qua **NotebookLM secondary notebook 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264** (3 query trong session):
1. FR-VII-01/04 Inputs + Error Handling + ERR-TM-03 wording.
2. FR-VII-03 Error Handling (ERR-CK-01/02 + WRN-CK-01) + SM-BIEUMAU AN→CONG_KHAI.
3. EC-SEC-06a XSS sanitize policy + Permission Matrix §3.4.2 (BIEU_MAU/THU_MUC_BIEU_MAU full grid).

Tất cả nguyên văn SRS quote được match/diff để confirm BUG vs OBS vs NOT-BUG status. Áp dụng memory rule "UI vs business → theo business" cho cases mâu thuẫn UI tooltip vs BR formal (resolved 1 — TC-TM-024 mô tả 2001 chars NOT bug vì BE no constraint).
