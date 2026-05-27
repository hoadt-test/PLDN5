# BUG REPORT — W2.3 Biểu mẫu (FR-09) Phase B 2026-05-10

> **Module**: FR-VII (Biểu mẫu) · **Tester**: cb_nv_tw_01 + cb_pd_tw_01 + nht_01
> **2-source verify**: NotebookLM 4dd0675e + local SRS srs-fr-09-bieu-mau-v3.1.md + srs-v3.md (BR formal §6 + EC-SEC-06a Phụ lục)

## 6 BUG VALID

---

### BUG-BM-SEC-001 — XSS sanitize KHÔNG enforce trên `moTaCongKhai` 🔴 CRITICAL

- **Module**: FR-VII-04 / SCR-VII-02 / Entity BIEU_MAU.moTaCongKhai
- **TC**: TC-BM-417
- **Spec source**:
  - SRS srs-v3.md Phụ lục B / EC-SEC-06a (XSS Sanitization Policy):
    > "Server-side (backend): sanitize lần nữa ngay trước khi INSERT/UPDATE vào DB. Sử dụng OWASP Java HTML Sanitizer (Java) hoặc Bleach (Python) hoặc tương đương. KHÔNG tin vào client sanitize (client có thể bị bypass)."
    > "Strip list (luôn xóa bất kể context): `<script>`, `<style>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<input>`, `<button>`, `<link>`, `<meta>`, `<base>`, `<svg>`, toàn bộ event handlers (`on*`), CSS expressions, CSS url()."
  - SCR-VII-02 row#19: `mo_ta_cong_khai` rich-text = "Văn bản dài hiển thị trên chuyên trang. Tách biệt với mô tả nội bộ."
- **Repro steps**:
  1. Login `cb_nv_tw_01`.
  2. `POST /api/v1/bieu-maus` body:
     ```json
     {
       "tenBieuMau": "TC-BM-417 XSS test",
       "thuMucId": "3d4cf451-7720-42a8-b364-90e83020fbee",
       "linhVucId": "bbbbbbbb-0000-4000-8000-000000000013",
       "fileId": "0b96a472-8bf8-4ec5-a485-0266a1d8f834",
       "congKhai": true,
       "moTaCongKhai": "<script>alert(\"XSS-BM\")</script><img src=x onerror=alert(1)>"
     }
     ```
  3. Response 201, BM created `93b68320-55fc-4716-b51a-4bde3a53c54e`.
  4. `GET /api/v1/bieu-maus/93b68320-...` → trả về `moTaCongKhai` LƯU NGUYÊN VĂN payload (no strip).
- **Expected**: BE strip `<script>` + event handler `onerror` per EC-SEC-06a, lưu vào DB với HTML sanitized.
- **Actual**: BE lưu nguyên văn `<script>alert("XSS-BM")</script><img src=x onerror=alert(1)>`.
- **Severity**: CRITICAL — content sẽ push lên Cổng PLQG (BR-FLOW-05 → API outbound). XSS stored sang public site → phishing/session hijack DN visitors.
- **Block ship**: YES.
- **Verify**: NotebookLM 4dd0675e source `00b8a0cf-2b90-4350-b70d-fed3fcc3264d` (EC-SEC-06a).

---

### BUG-BM-FUNC-004 — Empty `tenBieuMau` accepted (missing required validation) 🟠 Major

- **Module**: FR-VII-04 / SCR-VII-02 / Entity BIEU_MAU.tenBieuMau
- **TC**: TC-BM-409
- **Spec source**:
  - SRS srs-fr-09 FR-VII-04 Inputs row#3:
    > "| `ten_bieu_mau` | text | Y | Max 500 ký tự | — | user input |"
  - SRS srs-fr-09 FR-VII-04 Error Handling E3:
    > "| E3 | Tên biểu mẫu trống | ERR-BM-03 | \"Tên biểu mẫu là bắt buộc\" | ERROR |"
- **Repro steps**:
  1. Login `cb_nv_tw_01`.
  2. `POST /api/v1/bieu-maus` body:
     ```json
     {
       "tenBieuMau": "",
       "thuMucId": "3d4cf451-7720-42a8-b364-90e83020fbee",
       "linhVucId": "bbbbbbbb-0000-4000-8000-000000000013",
       "fileId": "0b96a472-8bf8-4ec5-a485-0266a1d8f834"
     }
     ```
  3. Response 201, BM created `a65aa461-c422-4e7d-8ebc-db9f2fa3c6d3` với `tenBieuMau: ""`.
  4. `GET /api/v1/bieu-maus?thuMucId=3d4cf451-...` → list trả 1 record với `tenBieuMau: ""`.
- **Expected**: BE reject 422 + code `ERR-BM-03` + msg `"Tên biểu mẫu là bắt buộc"`.
- **Actual**: BE accept empty string, INSERT vào DB.
- **Side effect**: List hiển thị blank row, search keyword không hit (empty = no match), audit trail thiếu thông tin.
- **Note**: UI form có `required` HTML attribute (client-side enforce). BE bypass = vulnerability for direct API/script.
- **Severity**: Major — data integrity issue, server-side validation missing for required field.
- **Verify**: NotebookLM 4dd0675e source `f39791cc-acf9-4ab1-aeb4-37d02614355c` (FR-VII-04 Inputs/Error).

---

### BUG-BM-FUNC-003 — WRN-CK-01 code drift 🟡 Medium

- **Module**: FR-VII-03 / SCR-VII-01 / API publish
- **TC**: TC-BM-306
- **Spec source**: SRS srs-fr-09 FR-VII-03 Error Handling E3:
  > "| E3 | Thư mục đã công khai | WRN-CK-01 | \"Thư mục đã ở trạng thái công khai\" | WARNING |"
- **Repro steps**:
  1. Login `cb_nv_tw_01`.
  2. Identify 1 TM có trạng thái CONG_KHAI (e.g. `afdda285-47ea-44a2-aec4-0bba52bdd439` sau TC-BM-301).
  3. `POST /api/v1/thu-muc-bieu-maus/{id}/cong-khai` body `{}`.
  4. Response 200 với:
     ```json
     {
       "success": true,
       "message": "Thư mục đã được công khai trước đó",
       "thuMucId": "afdda285-...",
       "syncStatus": "SYNCED",
       "warning": "WRN-STATE-VII-94-04: Thư mục đã ở trạng thái công khai"
     }
     ```
- **Expected**: warning code `WRN-CK-01`.
- **Actual**: warning code `WRN-STATE-VII-94-04`. Msg "Thư mục đã ở trạng thái công khai" ✅ exact match SRS.
- **Severity**: Medium — frontend i18n / test automation expects `WRN-CK-01` business code; mới code generic STATE prefix.
- **Verify**: NotebookLM 4dd0675e source `f39791cc-acf9-4ab1-aeb4-37d02614355c` (FR-VII-03 Error Handling).

---

### BUG-BM-FUNC-005 — UI Form tooltip Ảnh đại diện sai dung lượng max 🟡 Medium

- **Module**: FR-VII-04 / SCR-VII-02 / UI form `/bieu-mau/them-moi`
- **TC**: TC-BM-UI-04
- **Spec source**: SRS srs-fr-09 SCR-VII-02 row#18:
  > "| 18 | form | Ảnh đại diện công khai | image-upload | jpg/png/gif, **max 5MB**. Mặc định ảnh hệ thống | — | khi Switch ON |"
  - BR-BM-09 inline rule (srs-fr-09:304).
- **Repro steps**:
  1. Login `cb_nv_tw_01`.
  2. Navigate `/bieu-mau/them-moi` (hoặc click [+ Thêm biểu mẫu] tại `/bieu-mau/danh-sach?thuMucId={any}`).
  3. Quan sát text tooltip dưới field "Ảnh đại diện".
- **Expected**: "Tối đa 1 tệp. Định dạng: .jpg, .png, .gif. Dung lượng tối đa: **5MB**."
- **Actual**: "Tối đa 1 tệp. Định dạng: .jpg, .png, .gif. **Dung lượng tối đa: 20MB**."
- **Severity**: Medium — UX mismatch + có thể BE accept 20MB cho ảnh đại diện (defer TC-BM-414 verify thực tế BE accept/reject 6MB ảnh).
- **Verify**: NotebookLM 4dd0675e source `f39791cc-acf9-4ab1-aeb4-37d02614355c` (SCR-VII-02 row#18).

---

### BUG-BM-FUNC-002 — ERR-CK-01 message wording drift 🟢 Low

- **Module**: FR-VII-03 / publish empty TM
- **TC**: TC-BM-304
- **Spec source**: SRS srs-fr-09 FR-VII-03 Error Handling E1:
  > "| E1 | Thư mục rỗng | ERR-CK-01 | \"Thư mục chưa có biểu mẫu, không thể công khai\" | ERROR |"
- **Repro**: `POST /api/v1/thu-muc-bieu-maus/{id_empty}/cong-khai` body `{}` → 409.
- **Expected**: code `ERR-CK-01` + msg `"Thư mục chưa có biểu mẫu, không thể công khai"`.
- **Actual**: code `ERR-CK-01` ✅, msg `"Thư mục rỗng — không thể công khai khi chưa có biểu mẫu"` (semantic equivalent, wording drift).
- **Severity**: Low.

---

### BUG-BM-FUNC-001 — ERR-TM-03 message + code drift 🟢 Low

- **Module**: FR-VII-01 / TM CRUD validation
- **TC**: TC-TM-012
- **Spec source**: SRS srs-fr-09 FR-VII-01 Error Handling E3:
  > "| E3 | Tên vượt 500 ký tự | ERR-TM-03 | \"Tên thư mục tối đa 500 ký tự\" | ERROR |"
- **Repro**: `POST /api/v1/thu-muc-bieu-maus` body `{tenThuMuc: "X".repeat(501), linhVucId: ...}` → 422.
- **Expected**: code `ERR-TM-03` + msg `"Tên thư mục tối đa 500 ký tự"`.
- **Actual**: code `ERR-VAL-SYS-00-01` (generic validation) + msg English `"tenThuMuc must be shorter than or equal to 500 characters"`.
- **Severity**: Low — same drift pattern across multiple validators (TC-BM-415 cũng drift). UX impact: user nhận msg English + code generic.
- **Verify**: NotebookLM 4dd0675e source `f39791cc-acf9-4ab1-aeb4-37d02614355c` (FR-VII-01 Error Handling).

---

## Summary statistics

- **Total BUG**: 6 (1 Critical + 1 Major + 2 Medium + 2 Low)
- **Block ship**: 1 (BUG-BM-SEC-001 XSS)
- **2-source verified**: 6/6 (100%)
- **False-positives loại trong session**: 0 (TC-TM-024 mô tả 2001 chars NOT bug — BE không có constraint per spec; TC-TM-023 whitespace NOT bug — SRS không quy định trim)
