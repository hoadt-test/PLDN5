# Bug Open — FR-VIII-22 (UC120) Self-registration DN — sau Verify R1

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM-HTPLDN |
| **Môi trường** | http://103.172.236.130:3000 |
| **Ngày verify** | 2026-05-10 |
| **Round** | R1 (sau dev fix lần 1) |
| **Tài liệu gốc** | [bug-report-12-self-registration-dn.md](bug-report-12-self-registration-dn.md) (7 bug R0) |
| **Verify report** | [bug-report-12-self-registration-dn-VERIFY-R1.md](bug-report-12-self-registration-dn-VERIFY-R1.md) |
| **Test data fresh** | username `1122334455` / password `TestDN@2026` (CHO_KICH_HOAT) |

---

## Tổng hợp

**4 bug VALID còn open** + **5 OBS cần dev/BA xử lý** sau verify R1.

✅ Đã FIX (3): BUG-002 (button Hủy), BUG-004 (audit `SELF_REGISTER_DN`), BUG-006 (vai_tro DN gán lúc tạo).

❌ Còn open — block ship: BUG-001, BUG-003, BUG-005 (1 Critical + 2 Major).

### Severity breakdown (open)

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 4    | 1        | 2     | 1      | 0     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|-------------------|-------|--------|
| BUG-REG-001 | Critical | P0 | UI/UX | TC-REG-102/180/181/183/184 | `FR-VIII-22 §AC line 1086` + `srs-v3.5 §3.1.1 UI-04` | FE không hiện toast / không redirect / không inline error sau submit (BE response 201/409/422 đúng nhưng UI im lặng) | **OPEN R1** |
| BUG-REG-003 | Major | P0 | Data | TC-REG-140..143 | `FR-VIII-22 Inputs row 18 (line 1043)` + `SCR-VIII-08 row 18 (line 1758)` | Form thiếu field upload `file_dinh_kem` (Giấy ĐKKD) | **OPEN R1** |
| BUG-REG-005 | Major | P0 | Negative | TC-REG-166/185 | `FR-VIII-22 §Error Handling E6 (line 1075)` | API trả `ERR-VAL-SYS-00-01` thay vì `ERR-REG-06` + text "cam kết" thay "điều khoản" khi DN chưa tích checkbox | **OPEN R1** |
| BUG-REG-007 | Medium | P1 | UI/UX | TC-REG-101/220 | `FR-VIII-22 §Inputs (line 1023-1048)` | Form có 28+ fields thực tế, vượt quá spec 22 fields (thêm 9 field ngoài scope) — chờ BA chốt giữ hay rollback | **OPEN R1 (BA)** |

---

## BUG-REG-001 — FE không hiện toast / không redirect / không inline error sau submit

### Mô tả

Khi DN bấm "Đăng ký", BE xử lý đúng spec (201 Created cho happy path, 409 Conflict cho dup MST/email, 422 cho weak password / mismatch / unchecked). NHƯNG **FE không phản hồi UI cho user** — không có toast thông báo, không có inline error tô đỏ field, không redirect, form retain với data nguyên. User không có cách nào biết submit đã thành công hay thất bại → có nguy cơ click submit nhiều lần → confusion + bỏ register.

Cần FE đọc response body từ POST `/api/v1/auth/register-doanh-nghiep` và:
- 201 → toast "Đăng ký thành công, vui lòng kiểm tra email kích hoạt" + redirect `/login` (sau 2-3 giây).
- 409 với `code: ERR-REG-01` → tô đỏ field MST + chữ đỏ dưới ô = `error.message`.
- 409 với `code: ERR-REG-02` → tô đỏ field Email DN + chữ đỏ dưới ô.
- 422 với `code: ERR-REG-04` → tô đỏ field Mật khẩu + chữ đỏ.
- 422 với `code: ERR-REG-05` → tô đỏ field Xác nhận MK + chữ đỏ.
- 422 với `code: ERR-REG-06` (hoặc tạm thời `ERR-VAL-SYS-00-01` cho đến khi BUG-005 fix) → tô đỏ checkbox + chữ đỏ.

### Các bước tái hiện

**Repro 1 — Happy path không phản hồi**:
1. Mở `/register/doanh-nghiep`
2. Fill 22 trường bắt buộc với MST + email unique (vd MST `1122334455`, email `verify_fix_001@example.com`)
3. Tích checkbox cam kết
4. Click "Đăng ký"
5. Quan sát:
   - DevTools Network: POST `/api/v1/auth/register-doanh-nghiep` → **201 Created** ✓
   - MailHog (port 8025): mail kích hoạt đã đến đúng địa chỉ ✓
   - **UI**: URL vẫn `/register/doanh-nghiep`, không toast nào xuất hiện, form retain data

**Repro 2 — Error 409 dup MST không phản hồi**:
1. Submit form lại với MST `9988776601` (đã tồn tại từ baseline)
2. DevTools Network: POST → 409 với body `{"code":"ERR-REG-01","message":"Mã số thuế này đã đăng ký trong hệ thống"}`
3. **UI**: KHÔNG có toast, KHÔNG có inline error tại field MST

### Kết quả mong đợi

Theo `srs-v3.5 §3.1.1 UI-04`:
> "Kiểm tra thời gian thực + viền đỏ + thông báo lỗi dưới ô nhập. Popup xác nhận trước xóa. **Toast notification cho thao tác thành công**."

Chi tiết per status:
- **201**: Toast xanh `"Đăng ký thành công, vui lòng kiểm tra email kích hoạt"` (3-5 giây) → tự động redirect `/login`.
- **409 ERR-REG-01**: Field MST viền đỏ + chữ đỏ `"Mã số thuế này đã đăng ký trong hệ thống"`.
- **409 ERR-REG-02**: Field Email DN viền đỏ + chữ đỏ `"Email đã được sử dụng"`.
- **422 ERR-REG-04**: Field Mật khẩu viền đỏ + chữ đỏ `"Mật khẩu chưa đủ mạnh"`.
- **422 ERR-REG-05**: Field Xác nhận MK viền đỏ + chữ đỏ `"Mật khẩu xác nhận không khớp"`.
- **422 ERR-REG-06** (sau khi BUG-005 fix): Checkbox viền đỏ + chữ đỏ `"Vui lòng đồng ý Điều khoản sử dụng để tiếp tục"`.

### Kết quả thực tế

- BE trả response đúng spec (verified qua DevTools Network) nhưng FE không xử lý.
- DOM sau submit: query `.ant-message-notice, .ant-notification-notice` → empty array. URL không thay đổi.
- Form không reset, không inline error tại field nào.
- Verify R1 (2026-05-10): vẫn không fix.

### Bằng chứng

```
POST /api/v1/auth/register-doanh-nghiep
Status: 201 Created (verify R1 với MST 1122334455)

→ URL sau submit: http://103.172.236.130:3000/register/doanh-nghiep (không đổi)
→ document.querySelectorAll('.ant-message, .ant-notification') → empty
→ Form fields retain: tenDoanhNghiep="Cty Test Verify Fix", maSoThue="1122334455", ...
```

```json
POST /api/v1/auth/register-doanh-nghiep với MST trùng
Status: 409 Conflict (verify R1)
{
  "success": false,
  "error": {
    "code": "ERR-REG-01",
    "message": "Mã số thuế này đã đăng ký trong hệ thống",
    "timestamp": "2026-05-09T19:24:01.155Z",
    "requestId": "ae24133b-1ecc-4c35-9157-841de3107499"
  }
}

→ FE không hiện inline error tại field MST.
```

![BUG-REG-001 — Form retain sau submit 201 OK, không toast](phase-b-evidence-12-self-reg/TC-REG-101-form-open.png)

---

## BUG-REG-003 — Form thiếu field upload `file_dinh_kem` (Giấy ĐKKD)

### Mô tả

Spec `FR-VIII-22 §Inputs row 18` (line 1043) + `SCR-VIII-08 thành phần row 18` (line 1758) yêu cầu field:

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc |
|---|----------|-----------|----------|-----------|
| 18 | `file_dinh_kem` | `binary[]` | N | Upload nhiều file (Giấy ĐKKD, v.v.) |

Form thực tế **KHÔNG có vùng upload nào**. Có field text "Giấy CN ĐKKD" (#3 `giay_cndk` text-input — số giấy) nhưng KHÔNG phải file upload.

### Các bước tái hiện

1. Mở `/register/doanh-nghiep` (sau hard reload bypass cache)
2. Cuộn toàn bộ form từ đầu đến cuối (28+ fields)
3. Tìm element có type `file-upload`, `<input type="file">`, hoặc nút "Tải lên" / "Upload"
4. Quan sát: **Không có file upload field nào**

### Kết quả mong đợi

Form có vùng upload multi-file (`file_dinh_kem` type `binary[]`, optional, multi). Cho phép DN tải lên Giấy ĐKKD, giấy phép kinh doanh, các giấy tờ pháp lý kèm theo lúc tự đăng ký.

Cần kiểm tra cả:
- BE column `file_dinh_kem` trong DOANH_NGHIEP entity đã có chưa (per spec srs-fr-07)? Nếu chưa, cần migration thêm column hoặc tạo entity ATTACHMENT/FILE riêng + relation FK.
- Storage backend (S3 / local fs) đã setup cho upload chưa.

### Kết quả thực tế

Field MISSING. TC chuỗi file (TC-REG-140..143, 204, 205, 223, 232) không thể test được vì không có UI để upload. Verify R1 (2026-05-10): vẫn chưa thêm.

### Bằng chứng

A11y tree extract — toàn bộ field types trong form:
```
textbox: Họ và tên, SĐT, Tên đăng nhập, Mật khẩu, Xác nhận MK, Tên DN, Tên viết tắt, MST,
         Giấy CN ĐKKD (text), Ngày cấp ĐKKD, Địa chỉ, Điện thoại DN, Email, Fax, Người ĐD, Chức vụ ĐD, Ghi chú
combobox: Loại DN, Tỉnh/TP, Ngành nghề, Lĩnh vực KD, Quy mô
spinbutton: Số LĐ, Số LĐ nữ, Số LĐ khuyết tật, Doanh thu, Tổng nguồn vốn
switch: Nữ làm chủ, Cho phép công khai
checkbox: Cam kết
button: Hủy, Đăng ký
```

→ KHÔNG có element nào type `file-upload` hoặc `<input type="file">`.

![BUG-REG-003 — Form không có vùng file upload](phase-b-evidence-12-self-reg/TC-REG-101-form-open.png)

---

## BUG-REG-005 — ERR-REG-06 (checkbox không tích) trả code `ERR-VAL-SYS-00-01` thay `ERR-REG-06`

### Mô tả

Spec `FR-VIII-22 §Error Handling E6` line 1075:

| # | Điều kiện lỗi | Mã lỗi | Phản hồi hệ thống | Severity |
|---|--------------|--------|-------------------|----------|
| E6 | Chưa đồng ý điều khoản | **`ERR-REG-06`** | **"Vui lòng đồng ý Điều khoản sử dụng để tiếp tục"** | ERROR |

App actual:
- **Code**: `ERR-VAL-SYS-00-01` (generic system validation code) — KHÔNG đúng `ERR-REG-06`
- **Message**: `"Vui lòng xác nhận cam kết để tiếp tục"` — sai từ "đồng ý điều khoản" → "xác nhận cam kết"

Có thể là vấn đề validator pipeline ở BE: validator check generic chạy trước custom error mapping cho UC120. Cần override map field `dongYDieuKhoan` → `ERR-REG-06` trước khi system validator catch.

### Các bước tái hiện

1. Mở `/register/doanh-nghiep`
2. Fill form đầy đủ (data hợp lệ, 22 trường)
3. **KHÔNG tích checkbox** "Tôi cam kết..."
4. Click "Đăng ký"
5. DevTools Network → POST `/api/v1/auth/register-doanh-nghiep` → 422 response
6. Quan sát body response

### Kết quả mong đợi

```json
Status: 422 Unprocessable Entity
{
  "success": false,
  "error": {
    "code": "ERR-REG-06",
    "message": "Vui lòng đồng ý Điều khoản sử dụng để tiếp tục"
  }
}
```

### Kết quả thực tế (Verify R1, 2026-05-10)

```json
POST /api/v1/auth/register-doanh-nghiep
Status: 422
{
  "success": false,
  "error": {
    "code": "ERR-VAL-SYS-00-01",                       ← sai (cần đổi ERR-REG-06)
    "field": "dongYDieuKhoan",
    "message": "Vui lòng xác nhận cam kết để tiếp tục", ← sai (cần đổi sang text spec)
    "details": [
      {"field":"dongYDieuKhoan","message":"Vui lòng xác nhận cam kết để tiếp tục"}
    ],
    "timestamp": "2026-05-10T...",
    "requestId": "..."
  }
}
```

### Bằng chứng

API response cited above (lưu vào `phase-b-evidence-12-self-reg/` log).

So sánh với spec NotebookLM 2026-05-10 verify: spec ERR-REG-06 + text exact "Vui lòng đồng ý Điều khoản sử dụng để tiếp tục" — app vi phạm cả code lẫn text.

---

## BUG-REG-007 — Form có 28+ fields, vượt spec 22 fields (chờ BA chốt)

### Mô tả

Spec `FR-VIII-22 §Inputs` (line 1023-1048) chốt **22 fields**: 18 thông tin DN + 4 tài khoản. Form thực tế có **9 fields ngoài spec**:

| # | Field thực tế | Có trong spec FR-VIII-22? | Có trong DOANH_NGHIEP entity? |
|---|---------------|---------------------------|-------------------------------|
| 1 | `ho_va_ten_nguoi_dang_ky` (Họ và tên người đăng ký) * | ❌ | ❌ |
| 2 | `dien_thoai_ca_nhan` (SĐT người đăng ký, riêng với SĐT DN) * | ❌ | ❌ |
| 3 | `ten_viet_tat` | ❌ | ✓ (entity column) |
| 4 | `ngay_cap_dkkd` | ❌ | ✓ |
| 5 | `fax` | ❌ | ✓ |
| 6 | `so_lao_dong_nu` | ❌ | ✓ |
| 7 | `so_lao_dong_khuyet_tat` | ❌ | ✓ |
| 8 | `la_nu_lam_chu` (switch) | ❌ | ✓ |
| 9 | `cho_phep_cong_khai_thong_tin` (switch) | ❌ | ❌ |

→ 5 fields có trong DOANH_NGHIEP entity nhưng spec UC120 KHÔNG yêu cầu khai lúc tự đăng ký. 4 fields còn lại không có trong cả entity.

### Các bước tái hiện

1. Mở `/register/doanh-nghiep`
2. Đếm tất cả input/combobox/spinbutton/switch/checkbox required + optional
3. So sánh với danh sách 22 spec fields tại `srs-fr-10:1023-1048`

### Kết quả mong đợi

Form có **đúng 22 fields** theo spec FR-VIII-22 v3.5 (tham khảo NotebookLM 4dd0675e):
- Nhóm 1 (18 DN): ten_doanh_nghiep, ma_so_thue, giay_cndk, dia_chi, tinh_thanh_id, loai_doanh_nghiep_id, quy_mo, nganh_nghe, so_lao_dong, doanh_thu_nam, tong_nguon_von, nguoi_dai_dien, chuc_vu_dd, email, so_dien_thoai, linh_vuc_kinh_doanh, ghi_chu, file_dinh_kem
- Nhóm 2 (4 TK): username, mat_khau, mat_khau_xac_nhan, dong_y_dieu_khoan

### Kết quả thực tế

Form actual có 28+ fields (xem table trên). Vi phạm AC line 1085: "form đăng ký mở với 22 trường (18 DN + 4 TK)".

Hệ quả:
- DN bị buộc khai 11 thông tin bổ sung (trong đó 2 required *) ngay lúc đăng ký, vượt scope spec.
- Nguy cơ DN bỏ register vì form quá dài / yêu cầu thông tin không cần thiết.

### Bằng chứng

Form full screenshot — count visible fields ≈ 28 vs spec 22.

![BUG-REG-007 — Form đầy đủ 28 fields actual vs spec 22](phase-b-evidence-12-self-reg/TC-REG-101-form-open.png)

> **⚠️ Cần BA quyết định trước khi dev fix**:
> - Nếu BA giữ 28 fields → escalate update spec FR-VIII-22 thành 28 fields (giữ nguyên app, chỉnh spec).
> - Nếu BA rollback về 22 fields → dev xóa 9 fields ngoài scope (chỉnh app theo spec).

---

# OBSERVATIONS — cần dev / BA xử lý (5)

> **Note**: OBS không phải bug nhưng cần action. Mỗi item đã 2-source verify NotebookLM + SRS local.

## OBS-REG-003 — Email RFC 5322 254 chars boundary FAIL (BE strict shorter limit)

- **TC ref**: TC-REG-137
- **Hiện tượng**: Submit email = 254 chars (RFC 5322 max) → 422 reject "Email doanh nghiệp không hợp lệ".
  ```
  email = "a"*64 + "@" + "b"*180 + ".com"  (254 chars)
  → 422 Email doanh nghiệp không hợp lệ
  ```
- **Cần làm**: BA + dev confirm BE max length email thực tế. Nếu intentional (vd 100 chars) → cập nhật spec FR-VIII-22 line 1039 thay vì RFC 5322 generic.

## OBS-REG-004 — BE/FE không trim whitespace email/text trước validate

- **TC ref**: TC-REG-201
- **Hiện tượng**: Submit `email = "  px09@example.com  "` (có space đầu/cuối) → 422 reject "Email doanh nghiệp không hợp lệ".
- **Cần làm**: BE/FE trim leading/trailing whitespace trước khi validate (UX best practice). User copy-paste email từ Excel/Notepad có thể fail nhầm.

## OBS-REG-005 — XSS payload `<script>alert(1)</script>` accepted as plain text 201

- **TC ref**: TC-REG-113
- **Hiện tượng**: Submit `tenDoanhNghiep = "<script>alert(1)</script>"` → 201 OK accepted vào DB. Verify UC81 list display: render escaped (KHÔNG execute script) ✓.
- **Cần làm**: 
  1. Verify thêm rendering ở UC81 detail page edit form (textbox value có XSS) — chưa test trong R1.
  2. Verify rendering ở các module khác có hiển thị tên DN: VV, HSCT, Báo cáo, Thông báo. Nếu có nơi nào render unescaped → upgrade thành Critical XSS.
  3. Khuyến nghị: BE sanitize input HTML tags lúc save (defense in depth) thay vì dependency 100% vào FE escape.

## OBS-REG-006 — AUDIT_LOG entry thiếu metadata cơ bản

- **TC ref**: TC-REG-190 (related)
- **Hiện tượng**: Audit entry SELF_REGISTER_DN có:
  ```
  ipAddress: null
  endpoint: null
  module: null
  sessionId: null
  responseCode: null
  ```
- **Cần làm**: Bổ sung metadata cơ bản (IP, endpoint, sessionId, module) để truy nguồn request — phục vụ forensic + compliance + abuse detection. Hiện tại không log được IP attacker khi có brute force / abuse.

## OBS-REG-009 — API endpoint resource name `doanh-nghieps` (plural) lệch convention

- **TC ref**: TC-REG-241/243
- **Hiện tượng**: REST resource name HTPLDN dùng singular Vietnamese (`tai-khoan`, `audit-logs`, `danh-muc`, `don-vi`). Module DN dùng **plural** `doanh-nghieps`. Singular endpoint `/api/v1/doanh-nghiep/{id}` → 404; plural `/api/v1/doanh-nghieps/{id}` → 200 OK.
- **Cần làm**: Tech lead chốt convention. Nếu chuẩn singular → rename endpoint `/doanh-nghiep` (đồng bộ srs-fr-07 entity name); nếu chuẩn plural → rename các endpoint khác. Hiện lệch convention làm dev/QA dễ nhầm khi viết integration.

---

## Phụ lục — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000 |
| OTP login | `666666` bypass dev |
| MailHog (activation inbox) | http://103.172.236.130:8025 |
| API base | http://103.172.236.130:3000/api/v1 |
| Frontend | React + Vite + Ant Design |
| Tool test | Chrome DevTools MCP + curl direct API |
| Spec authoritative | NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (v3.5) + SRS local |
| Test account | `qtht_01` / `Secret@123` (OTP=666666) cho admin verify |
| Fresh TK fix verify | username=`1122334455` password=`TestDN@2026` (CHO_KICH_HOAT) |
| Baseline TK active | username=`9988776601` password=`TestDN@2026` (HOAT_DONG, đã activate) |

---

## Re-test sau dev fix lần 2

1. **Test data fresh**: Dùng MST mới (vd `5566778899`) + email mới (`verify_r2_001@example.com`) tránh ảnh hưởng baseline.
2. **Re-verify per bug**:
   - **BUG-001**: Submit happy path → check toast + redirect. Submit dup MST → check inline error tại field MST. Submit weak password → check inline error tại field MK. Submit unchecked checkbox → check inline error tại checkbox.
   - **BUG-003**: Reload form → tìm vùng upload file. Test upload PDF 1MB + 5MB + .exe (reject) + 100MB (size limit?).
   - **BUG-005**: Submit unchecked checkbox → POST 422 → verify body `code: "ERR-REG-06"` + message "Vui lòng đồng ý Điều khoản sử dụng để tiếp tục".
   - **BUG-007**: Đếm fields trên form. Nếu = 22 → PASS. Nếu khác 22 → BA confirm spec.

---

*Bug Open generated 2026-05-10 | QA Automation via Claude Code | 2-source verified NotebookLM + SRS local. Đã loại 3 bug FIXED (BUG-002/004/006) khỏi file open.*
