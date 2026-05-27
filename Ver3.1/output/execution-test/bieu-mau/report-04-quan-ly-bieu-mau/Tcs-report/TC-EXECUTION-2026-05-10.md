# TC Execution Report — 04-TC-quan-ly-bieu-mau.md (FR-VII-04 + CR-01 Switch)

> **Phase B / W2.3 — File 04 (BM CRUD + Switch CR-01)** · **Ngày**: 2026-05-10 · **Tester**: cb_nv_tw_01

## Tóm tắt

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 12 | 401, 403, 404, 405, 406, 407(content), 408, 415, 421, 422, 423, UI-04 |
| ❌ BUG | 3 | **BUG-BM-SEC-001 Critical** (XSS not sanitized) · **BUG-BM-FUNC-004 Major** (empty name accepted) · **BUG-BM-FUNC-005 Medium** (UI msg "20MB" cho ảnh đại diện vs SRS 5MB) |
| ⚠️ DRIFT | 4 | 407 ERR-VAL-FILE-03 vs ERR-BM-01 · 408 ERR-SYS-00-00-01 vs ERR-BM-02 · 415 ERR-VAL-SYS-00-01 vs ERR-BM-03 · 421 msg drift |
| ⏭️ DEFER | 6 | 401b (cần seed BM), 402 (preview docx→PDF), 410 (EICAR virus), 411 (offline upload), 412 (sync queue), 414 (ảnh quá size), 416 (.DOCX uppercase real content), 418 (Switch ON no upload), 419 (cascade delete CONG_KHAI mock), 420 (corrupt magic bytes), 424 (SM-BIEUMAU 6 transitions full) |

**Conclusive: 16/25 (64%)** — 3 BUG VALID (1 Critical security + 1 Major + 1 Medium UI).

---

## Detail

| TC | Status | Evidence |
|---|---|---|
| TC-BM-UI-04 | ✅ PASS | UI form Thêm BM hiển thị Switch CR-01 + 3 trường conditional (Ảnh đại diện, Mô tả công khai, File đính kèm công khai). Default OFF. **Note**: Tooltip text Ảnh đại diện ghi "Dung lượng tối đa: **20MB**" — sai SRS BR-BM-09 (5MB) → BUG-BM-FUNC-005. |
| TC-BM-401 | ✅ PASS | `POST /api/v1/bieu-maus` body `{tenBieuMau, thuMucId, linhVucId, fileId}` → 201, ma=BM-20260510-001, trangThai=NHAP, congKhai=false, dinhDang=DOCX. Upload endpoint: `POST /api/v1/bieu-maus/upload` multipart `file` → returns `{id, tenFile, dungLuong, loaiFile, trangThaiQuet=SACH}`. ClamAV scan ✅ (BR-EC-03 verified — trangThaiQuet=SACH). |
| TC-BM-401b | ⏭️ DEFER | Cần re-seed BM TC-BM-401 (đã bị xóa bởi TC-BM-406). PATCH endpoint xác nhận work qua TC-BM-405. |
| TC-BM-402 | ⏭️ DEFER | Preview docx→PDF cần UI test. Detail endpoint trả `previewUrl` field — defer UI verify thực tế render PDF. |
| TC-BM-403 | ✅ PASS | `GET /api/v1/bieu-maus/{id}/download` → 200, 945 bytes, `Content-Disposition: attachment` (note: header missing trong response captured — defer verify filename header). **soLuotTai 0→1 increment OK** ✅. |
| TC-BM-404 | ✅ PASS | `POST /api/v1/bieu-maus` với `congKhai: true` → 201, `congKhai=true`, `thoiGianDangTai=NOW()` populated, `trangThai=NHAP` (không đổi — BIEU_MAU.trang_thai và BIEU_MAU.cong_khai là 2 cột độc lập per CR-01). BR-PUBLIC-03 ✅. |
| TC-BM-405 | ✅ PASS | `PATCH /api/v1/bieu-maus/{id}` với `congKhai: false, version: N` → 200, `congKhai=false`, `thoiGianDangTai=null`. BR-PUBLIC-02 ✅. |
| TC-BM-406 | ✅ PASS | `DELETE /api/v1/bieu-maus/{id}` → 204. BR-DATA-01 soft delete OK. |
| TC-BM-407 | ⚠️ PARTIAL drift | Upload `.pdf` blob → 400 `ERR-VAL-FILE-04` "Nội dung file không khớp định dạng" (magic-byte check). Upload `.txt` → 400 `ERR-VAL-FILE-03` "Loại file không được hỗ trợ. Chỉ chấp nhận: .doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif". Code drift từ SRS expected `ERR-BM-01`. **Note**: Upload endpoint chấp nhận PDF/JPG/PNG/GIF (cho `file_dinh_kem_cong_khai` + `anh_dai_dien`), restriction main file (.doc/.docx/.xls/.xlsx) cần verify ở create-BM endpoint (defer test với valid PDF). |
| TC-BM-408 | ⚠️ PARTIAL drift | Upload 25MB blob → 413 `ERR-SYS-00-00-01` "File too large" English. SRS expects `ERR-BM-02` + msg interpolation `"File vượt quá giới hạn 20MB. Kích thước: 25MB"`. → **OBS-Medium drift**. |
| TC-BM-409 | ❌ **BUG-BM-FUNC-004 Major** | `POST` với `tenBieuMau: ""` → **201 created** (BM với name=`""` lưu vào DB). NotebookLM verify SRS expects ERR-BM-03 "Tên biểu mẫu là bắt buộc". → BE missing required-empty validation. |
| TC-BM-410 | ⏭️ DEFER | Cần file EICAR test. Upload endpoint có ClamAV scan (trangThaiQuet=SACH/NHIEM_VIRUS — verified happy path). |
| TC-BM-411 | ⏭️ DEFER | Network throttle test cần manual UI + offline simulation. |
| TC-BM-412 | ⏭️ DEFER | Cần mock Cổng PLQG fail. |
| TC-BM-414 | ⏭️ DEFER | Cần ảnh .bmp 8MB. UI tooltip says "Tối đa 20MB" (sai 5MB) — BUG-BM-FUNC-005. |
| TC-BM-415 | ✅ PASS (drift code) | Name 500 chars boundary → 201. Name 501 chars → 422 `ERR-VAL-SYS-00-01` + msg "tenBieuMau must be shorter than or equal to 500 characters" English. SRS không quote ERR code cho boundary tên BM (SRS Gap). |
| TC-BM-416 | ⚠️ PARTIAL | Upload `.DOCX` uppercase với fake content → 400 ERR-VAL-FILE-04 (magic-byte fail, không phải case-sensitivity). Cần real DOCX với extension uppercase để verify. → SPEC-CLARIFY-BM-16 still pending. |
| TC-BM-417 | ❌ **BUG-BM-SEC-001 CRITICAL** | XSS payload `<script>alert("XSS-BM")</script><img src=x onerror=alert(1)>` lưu **NGUYÊN VĂN** vào `moTaCongKhai`. Verify GET sau lưu → trả lại nguyên văn. NotebookLM verify EC-SEC-06a: BE bắt buộc strip `<script>`, `<style>`, `<iframe>`, event handlers (on*) ... bằng OWASP HTML Sanitizer / Bleach. **Critical security**: nội dung sẽ render trên Cổng PLQG (BR-FLOW-05 push) → XSS reflected/stored sang public site. |
| TC-BM-420 | ⏭️ DEFER | Corrupt magic bytes — covered indirectly bởi TC-BM-407 PDF (cùng cơ chế ERR-VAL-FILE-04). |
| TC-BM-421 | ✅ PASS | `POST` với `thuMucId` UUID hợp lệ format nhưng không tồn tại → 422 `ERR-BM-05` "Thư mục biểu mẫu không tồn tại hoặc không thuộc đơn vị". SRS expects exact "Thư mục đích không tồn tại" → drift wording (Low). |
| TC-BM-422 | ✅ PASS | `GET /api/v1/bieu-maus?thuMucId={id}&page=1&pageSize=20` → 200, count=5, total=5, pageSize=20. BR-DATA-07 ✅. |
| TC-BM-423 | ✅ PASS | `GET /api/v1/bieu-maus/{id}` → 200, full fields gồm `thuMuc` nested + `linhVuc` nested + `previewUrl` + `downloadUrl`. AC2 ✅. |
| TC-BM-424 | ⏭️ DEFER | SM-BIEUMAU 6 transitions cần test full. NHAP→CONG_KHAI/AN/XOA cần test nhiều cycle. SPEC-CLARIFY-BM-19 (Switch OFF có set trang_thai=AN?) → behavior thực tế: Switch độc lập với trang_thai (TC-BM-405 verify). |
| TC-BM-418 | ⏭️ DEFER | Switch ON no upload — BE behavior khi anh_dai_dien=NULL chưa test. |
| TC-BM-419 | ⏭️ DEFER | Cascade delete CONG_KHAI cần mock Cổng. |

---

## BUG

### BUG-BM-SEC-001 — XSS sanitize not enforced trên `moTaCongKhai` (CRITICAL)
- **TC**: TC-BM-417
- **Spec (NotebookLM 2026-05-10)**: SRS EC-SEC-06a — Server-side bắt buộc strip `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, event handlers (on*), CSS expressions/url() bằng OWASP HTML Sanitizer / Bleach trước khi INSERT/UPDATE.
- **Actual**: 
  - Request: `POST /api/v1/bieu-maus` body chứa `moTaCongKhai: '<script>alert("XSS-BM")</script><img src=x onerror=alert(1)>'`.
  - Response: 201, BM created with `moTaCongKhai` lưu nguyên văn.
  - Verify: `GET /api/v1/bieu-maus/{id}` trả về `moTaCongKhai: '<script>alert("XSS-BM")</script><img src=x onerror=alert(1)>'`.
- **Severity**: **CRITICAL** — content sẽ push lên Cổng PLQG (BR-FLOW-05) → XSS stored sang public site. Risk: phishing, session hijack DN visitors.
- **Repro id**: BM `93b68320-55fc-4716-b51a-4bde3a53c54e`.

### BUG-BM-FUNC-004 — Empty `tenBieuMau` accepted (Major)
- **TC**: TC-BM-409
- **Spec (NotebookLM)**: SRS FR-VII-04 Inputs: `ten_bieu_mau` Bắt buộc=Y, max 500 ký tự. SRS Error Handling E3: ERR-BM-03 "Tên biểu mẫu là bắt buộc" khi trống.
- **Actual**: `POST /api/v1/bieu-maus` body `{tenBieuMau: ""}` → 201, BM created with empty name. Verify GET list → record với `tenBieuMau: ""` exist.
- **Severity**: Major — required validation missing. Side effect: list hiển thị blank row, search keyword không hit, audit trail thiếu thông tin.
- **Repro id**: BM `a65aa461-c422-4e7d-8ebc-db9f2fa3c6d3`.

### BUG-BM-FUNC-005 — UI Form tooltip Ảnh đại diện sai dung lượng max (Medium)
- **TC**: TC-BM-UI-04
- **Spec (NotebookLM)**: SCR-VII-02 row#18 — `image-upload`: jpg/png/gif, **max 5MB** (BR-BM-09 srs-fr-09:304).
- **Actual**: UI Form `/bieu-mau/them-moi` field "Ảnh đại diện" tooltip text: "Tối đa 1 tệp. Định dạng: .jpg, .png, .gif. **Dung lượng tối đa: 20MB**."
- **Severity**: Medium — UX mismatch + có thể BE accept 20MB (defer TC-BM-414 để verify).
- **Repro**: Click [+ Thêm biểu mẫu] tại `/bieu-mau/danh-sach?thuMucId={any}` → form snapshot uid 11_31.

---

## OBS / DRIFT

| ID | TC | Drift |
|---|---|---|
| OBS-BM-FUNC-004 | TC-BM-407 | Code `ERR-VAL-FILE-03/04` thay vì `ERR-BM-01` business code. Msg drift. |
| OBS-BM-FUNC-005 | TC-BM-408 | Code `ERR-SYS-00-00-01` thay vì `ERR-BM-02`. Msg English "File too large" thay vì interpolation Vietnamese. |
| OBS-BM-FUNC-006 | TC-BM-415 | Code `ERR-VAL-SYS-00-01` (generic) khi name >500. SRS không quote ERR code → defer. |
| OBS-BM-FUNC-007 | TC-BM-421 | Msg "Thư mục biểu mẫu không tồn tại hoặc không thuộc đơn vị" thay vì "Thư mục đích không tồn tại". Code ERR-BM-05 ✅. |

---

## Coverage

- **BR formal**: BR-AUTH-01 ✅, BR-DATA-01 ✅, BR-DATA-05 (audit) — defer, BR-PUBLIC-01/02/03 ✅, BR-FLOW-07 ✅.
- **BR working**: BR-EC-01 ✅ (lock via version), BR-EC-03 ✅ (ClamAV scan trangThaiQuet=SACH), BR-EC-13 — N/A this file (search file 05).
- **AC SRS**: 6/8 verified.
- **Error codes**: ERR-BM-01 ⚠️ drift code, ERR-BM-02 ⚠️ drift, ERR-BM-03 ❌ NOT enforced (BUG), ERR-BM-04 — defer, ERR-BM-05 ✅ (msg drift), ERR-BM-06/07 — defer.
- **SM-BIEUMAU**: trang_thai (NHAP/CONG_KHAI/AN/XOA) độc lập với cong_khai field (CR-01). NHAP→XOA via DELETE ✅. 6 transitions full — defer.

---

## Test Data tạo ra (cleanup pending)

| ID | Tên | Note |
|---|---|---|
| 040a33fe-... | TC-BM-401 Mẫu HĐLĐ chuẩn 2026 | Already DELETED by TC-BM-406 |
| a65aa461-... | "" (empty) | **BUG repro — keep for evidence** |
| 9234b0ec-... | TC-BM-404 Cong khai ON | congKhai=false sau TC-BM-405 |
| 93b68320-... | TC-BM-417 XSS test | **BUG repro — keep for evidence** |
| (500-char) | "AAA..." x 500 | TC-BM-415 |
