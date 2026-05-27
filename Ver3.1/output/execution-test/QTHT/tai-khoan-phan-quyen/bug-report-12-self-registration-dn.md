# Bug Report — FR-VIII-22 (UC120) Self-registration Doanh nghiệp

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM-HTPLDN — Phần mềm Hỗ trợ Pháp lý Doanh nghiệp |
| **Môi trường** | http://103.172.236.130:3000 |
| **Người test** | QA Automation (Claude Code) |
| **Ngày** | 2026-05-10 |
| **Loại test** | Functional + Negative + Workflow + UI/UX (Phase B) |
| **Round** | R1 (lần đầu Phase B) |
| **Tài liệu tham chiếu** | [12-TC-self-registration-dn.md](12-TC-self-registration-dn.md) — 80 TC v3.1 + self-review |

---

## Tổng hợp

Phát hiện **7 bug VALID** + **11 OBS** sau test **85 TC** FR-VIII-22 (UC120) — bao gồm Section I cross-module DOANH_NGHIEP entity chain. Mọi bug đã 2-source verify NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (spec v3.5 authoritative) + SRS local `srs-fr-10:1005-1089` + entity `srs-fr-07:478-535`.

**Block ship**: BUG-REG-001/002/003/005 (4 Critical/Major). BUG-REG-004/006/007 P1 fix sprint hiện tại.

**Tích cực**: Section I cross-module **5/5 PASS** — DOANH_NGHIEP entity tự sinh đúng spec, link MST giữa TK ↔ DN chính xác, UC81 (FR-V.III-01) đọc/hiển thị đầy đủ, BR-AUTH-08 multi-tenant scope + IDOR 403 protection ĐÚNG.

### Severity breakdown

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 7    | 2        | 3     | 2      | 0     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|-------------------|-------|--------|
| BUG-REG-001 | Critical | P0 | UI/UX | TC-REG-102/180/181/183/184 | `FR-VIII-22 §AC line 1086` + `srs-v3.5 UI-04 (Toast notification)` | FE không hiển thị toast/inline error sau submit (BE 201/409 đúng nhưng UI im lặng) | Open |
| BUG-REG-002 | Critical | P0 | UI/UX | TC-REG-105 | `SCR-VIII-08 thành phần row 24 (line 1766)` | Form thiếu button "Hủy / Quay về đăng nhập" | Open |
| BUG-REG-003 | Major | P0 | Data | TC-REG-140..143/204/205/223/232 | `FR-VIII-22 Inputs row 18 (line 1043)` + `SCR-VIII-08 row 18 (line 1758)` | Form thiếu field upload `file_dinh_kem` (Giấy ĐKKD) | Open |
| BUG-REG-004 | Major | P1 | Data | TC-REG-190 | `FR-VIII-22 §Processing Bước 11 (line 1064)` + `BR-DATA-05` | AUDIT_LOG ghi `hanh_dong = 'SELF_REGISTER'` thay vì spec yêu cầu `'SELF_REGISTER_DN'` | Open |
| BUG-REG-005 | Major | P0 | Negative | TC-REG-166/185 | `FR-VIII-22 §Error Handling E6 (line 1075)` | API trả error code `ERR-VAL-SYS-00-01` thay vì `ERR-REG-06` + text "cam kết" thay "điều khoản" khi DN chưa tích checkbox | Open |
| BUG-REG-006 | Medium | P1 | Workflow | TC-REG-195/196 | `FR-VIII-22 §Processing Bước 7 (line 1060)` | Vai trò DN gán LÚC EMAIL_VERIFIED thay vì LÚC SELF_REGISTER (CHO_KICH_HOAT có `vaiTros: []`) | Open |
| BUG-REG-007 | Medium | P1 | UI/UX | TC-REG-101/220 | `FR-VIII-22 §Inputs (line 1023-1048)` + `SCR-VIII-08 (line 1738-1766)` | Form có 28+ fields thực tế, vượt quá spec 22 fields (thêm 9 field ngoài scope) | Open |

---

## BUG-REG-001 — FE không hiển thị toast/inline error sau submit register

### Mô tả

Sau khi DN submit form đăng ký, BE xử lý đúng spec (trả 201 Created cho happy path, 409 Conflict cho dup MST/email, 422 Unprocessable cho weak password / mismatch / unchecked checkbox), NHƯNG FE **không hiển thị bất kỳ phản hồi UI nào** cho user — không toast, không inline error tại field, không redirect, không reset form. User không có cách nào biết đăng ký đã thành công hay thất bại.

### Các bước tái hiện

**Repro 1 — Happy path không phản hồi**:
1. Mở `http://103.172.236.130:3000/register/doanh-nghiep`
2. Fill form đầy đủ với MST + email unique (vd MST `9988776601`, email `test_dn_phaseb_001@example.com`)
3. Tích checkbox "cam kết"
4. Click "Đăng ký"
5. Quan sát UI sau khi click submit:
   - DevTools Network: POST `/api/v1/auth/register-doanh-nghiep` → **201 Created**
   - MailHog (port 8025): mail kích hoạt đã gửi đúng địa chỉ
   - **Form vẫn giữ nguyên data, KHÔNG có toast "Đăng ký thành công…", KHÔNG redirect**

**Repro 2 — Error 409 cũng không hiện**:
1. Submit form lại với MST trùng (`9988776601` đã đăng ký ở Repro 1)
2. DevTools Network: POST → **409 Conflict**, body `{"code":"ERR-REG-01","message":"Mã số thuế này đã đăng ký trong hệ thống"}`
3. Quan sát UI → **KHÔNG có toast lỗi, KHÔNG có inline error tại field MST**

### Kết quả mong đợi

Theo `srs-v3.5 §3.1.1 UI-04` (UX-Spec Section 4.2):
> "Kiểm tra thời gian thực + viền đỏ + thông báo lỗi dưới ô nhập. Popup xác nhận trước xóa. **Toast notification cho thao tác thành công**."

+ Theo `FR-VIII-22 §Acceptance Criteria` line 1086:
> "Given DN điền đủ thông tin When submit Then tạo TAI_KHOAN ở CHO_KICH_HOAT + DOANH_NGHIEP + gửi mail kích hoạt"

→ Hệ thống bắt buộc:
- **Happy path 201**: Toast "Đăng ký thành công, vui lòng kiểm tra email kích hoạt" + redirect về `/login` (hoặc trang xác nhận).
- **Error 409 dup MST**: Inline error tại field MST với message exact `"Mã số thuế này đã đăng ký trong hệ thống"` (per `FR-VIII-22 §Error Handling E1 line 1070`).
- **Error 409 dup email**: Inline error tại field Email với message `"Email đã được sử dụng"`.
- **Error 422 weak password**: Inline error tại field Password với message `"Mật khẩu chưa đủ mạnh"`.

### Kết quả thực tế

- POST 201/409/422 trả về body đúng spec (BE đúng), nhưng FE **không xử lý response body** để hiển thị toast/inline.
- Form retain với data nguyên, user phải mở DevTools mới biết đã submit OK hay fail.
- Đặc biệt nguy hiểm với DN không kỹ thuật → click submit nhiều lần do tưởng chưa thành công → tạo nhiều record OR bị 5 lần submit khoá tạm thời.

### Bằng chứng

**1. Ảnh chụp form sau submit happy 201 (form retain, no toast)**:

![BUG-REG-001 — Form retain sau submit 201 OK, không toast](phase-b-evidence-12-self-reg/TC-REG-101-form-open.png)

**2. API response 409 dup MST (BE đúng nhưng FE không xử lý)**:

```json
POST /api/v1/auth/register-doanh-nghiep
Status: 409 Conflict
{
  "success": false,
  "error": {
    "code": "ERR-REG-01",
    "message": "Mã số thuế này đã đăng ký trong hệ thống",
    "timestamp": "2026-05-09T19:24:01.155Z",
    "requestId": "ae24133b-1ecc-4c35-9157-841de3107499"
  }
}
```

**3. API response 201 happy path (BE đúng nhưng FE không show toast/redirect)**:

```
Network log:
  reqid=163 GET /api/v1/danh-muc/public?loai=LOAI_DOANH_NGHIEP [200]
  reqid=164 GET /api/v1/danh-muc/public?loai=TINH_THANH [200]
  reqid=165 GET /api/v1/danh-muc/public?loai=LINH_VUC_KINH_DOANH [200]
  reqid=166 POST /api/v1/auth/register-doanh-nghiep [201]
```

→ Sau 201: URL vẫn ở `/register/doanh-nghiep`, form không reset, không có element `.ant-message-success` xuất hiện.

---

## BUG-REG-002 — Form thiếu button "Hủy / Quay về đăng nhập"

### Mô tả

Form đăng ký SCR-VIII-08 chỉ có 2 thành phần action ở cuối:
- Button **"Làm lại"** (reset form fields, không navigate)
- Link text **"Đăng nhập"** (text link, không phải button)

Spec line 1766 yêu cầu thành phần thứ 24 là **button "Hủy" / Quay về đăng nhập** với hành vi `click → navigate` về SCR-VIII-07 (`/login`).

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/register/doanh-nghiep`
2. Cuộn xuống đáy form
3. Quan sát các thành phần action button cuối form:
   - Button **"Làm lại"** (uid=19_90 trong A11y tree, type=`button`)
   - Button **"Đăng ký"** (uid=19_91, type=`button`, primary)
   - Text "Đã có tài khoản?" + link **"Đăng nhập"** (uid=19_92/93, type=`link`, href=`/login`)
4. Tìm button có text chứa "Hủy" hoặc "Quay về" → **không tồn tại trong DOM**

### Kết quả mong đợi

Theo `SCR-VIII-08 thành phần row 24` (line 1766):

| # | Vùng | Thành phần | Loại | Dữ liệu / Nội dung | Hành vi |
|---|------|-----------|------|---------------------|---------|
| 24 | content | Nút **"Hủy" / Quay về đăng nhập** | **button** | → quay về SCR-VIII-07 đăng nhập | click → navigate |

→ Phải có button "Hủy" rõ ràng cuối form, click → navigate `/login`.

### Kết quả thực tế

- Chỉ có button "Làm lại" (= reset form, không navigate) + link "Đăng nhập" (text link rời rạc).
- DN muốn "Hủy đăng ký" phải tìm link "Đăng nhập" cách form xa hoặc click back browser.
- UX không thống nhất với pattern các form khác trong app.

### Bằng chứng

![BUG-REG-002 — Form bottom — chỉ có Làm lại + Đăng ký, thiếu button Hủy](phase-b-evidence-12-self-reg/bug-002-bottom-no-huy-button.png)

A11y tree extract (uid 19_88..19_94):

```
uid=19_88 checkbox "Tôi cam kết..."
uid=19_90 button "Làm lại"
uid=19_91 button "Đăng ký"
uid=19_92 StaticText "Đã có tài khoản? "
uid=19_93 link "Đăng nhập" url="http://103.172.236.130:3000/login"
```

→ KHÔNG có button "Hủy" / "Quay về đăng nhập" trong DOM.

---

## BUG-REG-003 — Form thiếu field upload `file_dinh_kem` (Giấy ĐKKD)

### Mô tả

Spec `FR-VIII-22 §Inputs row 18` (line 1043) + `SCR-VIII-08 thành phần row 18` (line 1758) yêu cầu field:

| # | Tên field | Kiểu logic | Bắt buộc | Ràng buộc |
|---|----------|-----------|----------|-----------|
| 18 | `file_dinh_kem` | `binary[]` | N | Upload nhiều file (Giấy ĐKKD, v.v.) |

Form thực tế **KHÔNG có vùng upload nào**. DN không thể đính kèm Giấy ĐKKD/giấy tờ pháp lý lúc đăng ký. Có field text "Giấy CN ĐKKD" (#3 `giay_cndk`) nhưng chỉ là số giấy text, không phải file upload.

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/register/doanh-nghiep`
2. Cuộn toàn bộ form từ đầu đến cuối
3. Tìm element type `file-upload` hoặc input `type="file"` hoặc nút "Tải lên" / "Upload"
4. Quan sát: **Không có file upload field nào trong DOM**

### Kết quả mong đợi

Form có vùng upload multi-file (`file_dinh_kem` type `binary[]`, optional, multi) cho DN tải lên Giấy ĐKKD và các giấy tờ pháp lý kèm theo.

### Kết quả thực tế

Field `file_dinh_kem` MISSING. Toàn bộ TC chuỗi file (TC-REG-140..143, 204, 205, 223, 232) không thể test.

### Bằng chứng

![BUG-REG-003 — Form đầy đủ không có vùng file upload](phase-b-evidence-12-self-reg/TC-REG-101-form-open.png)

A11y tree extract — toàn bộ field types trong form (28 elements):
```
textbox: Họ và tên, SĐT, Tên đăng nhập, Mật khẩu, Xác nhận MK, Tên DN, Tên viết tắt, MST,
         Giấy CN ĐKKD (text), Ngày cấp ĐKKD, Địa chỉ, Điện thoại DN, Email, Fax, Người ĐD, Chức vụ ĐD, Ghi chú
combobox: Loại DN, Tỉnh/TP, Ngành nghề, Lĩnh vực KD, Quy mô
spinbutton: Số LĐ, Số LĐ nữ, Số LĐ khuyết tật, Doanh thu, Tổng nguồn vốn
switch: Nữ làm chủ, Cho phép công khai
checkbox: Cam kết
button: Làm lại, Đăng ký
```

→ KHÔNG có element nào type `file-upload` / `<input type="file">`.

---

## BUG-REG-004 — AUDIT_LOG ghi action `SELF_REGISTER` thay `SELF_REGISTER_DN`

### Mô tả

Spec `FR-VIII-22 §Processing Bước 11` line 1064:
> "Ghi nhật ký thao tác (hành động = `'SELF_REGISTER_DN'`) | BR-DATA-05"

App actual ghi `hanhDong = 'SELF_REGISTER'` (thiếu suffix `_DN`). Hậu quả: query AUDIT theo spec convention (`?hanhDong=SELF_REGISTER_DN`) trả về 0 entry → broken integration với module Báo cáo / Nhật ký HT.

### Các bước tái hiện

1. Login `qtht_01` / `Secret@123` (OTP=666666)
2. Sau khi có ít nhất 1 DN đã đăng ký (vd MST `9988776601` ở baseline TC-REG-102)
3. Query API:
   ```
   GET /api/v1/audit-logs?hanhDong=SELF_REGISTER_DN&limit=5
   ```
4. Quan sát: response `data: []` (empty)
5. Query lại với action không có `_DN`:
   ```
   GET /api/v1/audit-logs?hanhDong=SELF_REGISTER&limit=5
   ```
6. Response trả về entries thực tế đăng ký

### Kết quả mong đợi

AUDIT_LOG entry sau register có:
```json
{
  "entityType": "TAI_KHOAN",
  "hanhDong": "SELF_REGISTER_DN",   // ← spec yêu cầu nguyên văn
  "nguoiThucHienId": "<TK ID>",
  "thoiGian": "...",
  ...
}
```

### Kết quả thực tế

```json
GET /api/v1/audit-logs?hanhDong=SELF_REGISTER&limit=2
{
  "data": [
    {
      "id": "c4781042-8aca-460c-b389-1ed9be3f2e10",
      "entityType": "TAI_KHOAN",
      "entityId": "d7288a36-53b0-491e-952f-024a88f393f0",
      "hanhDong": "SELF_REGISTER",        // ← thiếu _DN
      "nguoiThucHienId": "d7288a36-53b0-491e-952f-024a88f393f0",
      "nguoiThucHienUsername": "7777778814",
      "donViTen": "Sở Tư pháp Hà Nội",
      "thoiGian": "2026-05-09T19:25:18.660Z"
    }
  ]
}
```

### Bằng chứng

API response query log (cited above). Confirm: `?hanhDong=SELF_REGISTER_DN` returns `data: []` while `?hanhDong=SELF_REGISTER` returns N entries — proves action name mismatch with spec.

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

### Các bước tái hiện

1. Mở `/register/doanh-nghiep`
2. Fill form đầy đủ (data hợp lệ)
3. **KHÔNG tích checkbox** "Tôi cam kết..."
4. Click "Đăng ký"
5. DevTools Network → POST `/api/v1/auth/register-doanh-nghiep` → 422 response

### Kết quả mong đợi

```json
Status: 422
{
  "code": "ERR-REG-06",
  "message": "Vui lòng đồng ý Điều khoản sử dụng để tiếp tục"
}
```

### Kết quả thực tế

```json
POST /api/v1/auth/register-doanh-nghiep
Status: 422
{
  "success": false,
  "error": {
    "code": "ERR-VAL-SYS-00-01",                       // ← sai
    "field": "dongYDieuKhoan",
    "message": "Vui lòng xác nhận cam kết để tiếp tục", // ← sai
    "details": [
      {"field":"dongYDieuKhoan","message":"Vui lòng xác nhận cam kết để tiếp tục"}
    ],
    "timestamp": "2026-05-09T19:24:01.221Z",
    "requestId": "e7cb5b03-fea5-441e-b809-5d1add9c6917"
  }
}
```

### Bằng chứng

API response cited above. Verify NotebookLM 2026-05-10: spec ERR-REG-06 + text exact "Vui lòng đồng ý Điều khoản sử dụng để tiếp tục" — app vi phạm cả code lẫn text.

---

## BUG-REG-006 — Vai trò DN gán LÚC EMAIL_VERIFIED, không LÚC SELF_REGISTER

### Mô tả

Spec `FR-VIII-22 §Processing Bước 7` line 1060:
> "Tạo bản ghi TAI_KHOAN ở trạng thái CHO_KICH_HOAT, **gán vai trò 'DN' sẵn** (KHÔNG qua trạng thái CHO_PHAN_QUYEN — vì vai trò DN đã rõ, không cần QTHT phân quyền) | SM-TAIKHOAN"

App actual: Tại thời điểm SELF_REGISTER, TK được tạo với `vaiTros: []` (empty, vai trò CHƯA được gán). Vai trò "DN" chỉ được gán khi user click verify-email link → mới insert row TAI_KHOAN_VAI_TRO.

Hệ quả: trong khoảng thời gian giữa SELF_REGISTER và EMAIL_VERIFIED, TK ở `CHO_KICH_HOAT` mà không có vai trò → vi phạm guard SM-TAIKHOAN line 1281 ("vai_tro IS NOT NULL → HOAT_DONG").

### Các bước tái hiện

1. Submit form đăng ký DN mới (đừng click verify-email link)
2. Login `qtht_01` (OTP 666666)
3. Query API:
   ```
   GET /api/v1/tai-khoan/<TK_ID_VỪA_TẠO>
   ```
4. Quan sát field `vaiTros` của TK ở `trang_thai = CHO_KICH_HOAT`
5. Sau đó click verify-email link
6. Re-query TK → quan sát `vaiTros` thay đổi

### Kết quả mong đợi

Sau Bước 7 SELF_REGISTER (chưa verify email):
```json
{
  "trangThai": "CHO_KICH_HOAT",
  "vaiTros": [{"maVaiTro": "DN", "ngayGan": "<thoi-gian-self-register>"}]
}
```

Vai trò DN phải có ngay từ lúc tạo TK.

### Kết quả thực tế

Sau SELF_REGISTER, trước EMAIL_VERIFIED:
```json
GET /api/v1/tai-khoan/c3fde5f3-088b-4d67-96cb-07476ab699c8
{
  "trangThai": "CHO_KICH_HOAT",
  "vaiTros": [],                              // ← empty, vai trò chưa gán
  "lichSu": [
    {"hanhDong":"SELF_REGISTER","thoiGian":"2026-05-09T19:24:36.391Z"}
  ]
}
```

Sau EMAIL_VERIFIED:
```json
GET /api/v1/tai-khoan/f1c8a07e-8884-49df-a650-7a36836fc4ff
{
  "trangThai": "HOAT_DONG",
  "vaiTros": [{
    "maVaiTro": "DN",
    "ngayGan": "2026-05-09T19:19:54.057Z"      // ← gán LÚC EMAIL_VERIFIED 19:19:54
  }],
  "lichSu": [
    {"hanhDong":"SELF_REGISTER","thoiGian":"2026-05-09T19:18:14.347Z"}, // ← tạo lúc 19:18:14
    {"hanhDong":"EMAIL_VERIFIED","thoiGian":"2026-05-09T19:19:54.067Z"} // ← verify lúc 19:19:54
  ]
}
```

→ `ngayGan` của vai trò DN trùng thời điểm EMAIL_VERIFIED, không phải SELF_REGISTER. Khoảng 1 phút 40 giây giữa 2 sự kiện TK đã ở `CHO_KICH_HOAT` mà KHÔNG có vai_tro.

### Bằng chứng

API response cited above. Hai TK records minh chứng:
- `c3fde5f3-...` (CHO_KICH_HOAT, chưa verify): `vaiTros: []`
- `f1c8a07e-...` (HOAT_DONG, đã verify): `vaiTros: [DN]`, `ngayGan = thời điểm EMAIL_VERIFIED`

---

## BUG-REG-007 — Form có 28+ fields, vượt spec 22 fields (thêm 9 field ngoài scope)

### Mô tả

Spec `FR-VIII-22 §Inputs` (line 1023-1048) + `SCR-VIII-08 thành phần` (line 1738-1766) chốt **22 fields**: 18 thông tin DN + 4 tài khoản. Form thực tế có 9 fields **KHÔNG nằm trong spec**:

| # | Field thực tế | Có trong spec FR-VIII-22? | Có trong DOANH_NGHIEP entity? |
|---|---------------|---------------------------|-------------------------------|
| - | `ho_va_ten_nguoi_dang_ky` (Họ và tên người đăng ký) * | ❌ | ❌ |
| - | `dien_thoai_ca_nhan` (SĐT người đăng ký, riêng với SĐT DN) * | ❌ | ❌ |
| - | `ten_viet_tat` | ❌ | ✓ (entity column) |
| - | `ngay_cap_dkkd` | ❌ | ✓ |
| - | `fax` | ❌ | ✓ |
| - | `so_lao_dong_nu` | ❌ | ✓ |
| - | `so_lao_dong_khuyet_tat` | ❌ | ✓ |
| - | `la_nu_lam_chu` (switch) | ❌ | ✓ |
| - | `cho_phep_cong_khai_thong_tin` (switch) | ❌ | ❌ |

→ 5 fields có trong DOANH_NGHIEP entity nhưng spec UC120 KHÔNG yêu cầu khai lúc tự đăng ký. 4 fields còn lại không có trong cả entity.

### Các bước tái hiện

1. Mở `/register/doanh-nghiep`
2. Đếm số field thực tế trong form (gồm text, combobox, spinbox, switch, checkbox)
3. So sánh với danh sách 22 spec fields

### Kết quả mong đợi

Form có **đúng 22 fields** theo spec FR-VIII-22 v3.5:
- Nhóm 1 (18 fields DN): ten_doanh_nghiep, ma_so_thue, giay_cndk, dia_chi, tinh_thanh_id, loai_doanh_nghiep_id, quy_mo, nganh_nghe, so_lao_dong, doanh_thu_nam, tong_nguon_von, nguoi_dai_dien, chuc_vu_dd, email, so_dien_thoai, linh_vuc_kinh_doanh, ghi_chu, file_dinh_kem
- Nhóm 2 (4 fields TK): username, mat_khau, mat_khau_xac_nhan, dong_y_dieu_khoan

### Kết quả thực tế

Form actual có 28+ fields:
- Có đủ 17/18 spec Nhóm 1 (thiếu `file_dinh_kem` — xem BUG-REG-003)
- Có đủ 4/4 spec Nhóm 2 (username readonly auto = MST per BR-AUTH-USERNAME-01 ✓)
- Thêm 9 fields ngoài spec (xem table trên), trong đó 2 fields `ho_ten_nguoi_dang_ky` + `dien_thoai_ca_nhan` là REQUIRED *

Hệ quả:
- DN bị buộc khai 11 thông tin bổ sung (trong đó 2 required) ngay lúc đăng ký, vượt scope spec.
- Vi phạm AC line 1085: "form đăng ký mở với 22 trường (18 thông tin DN + 4 trường tài khoản)" — actual hiển thị 28+ fields.
- Có nguy cơ DN bỏ register vì form quá dài / yêu cầu thông tin không cần thiết.

### Bằng chứng

![BUG-REG-007 — Form đầy đủ 28 fields actual vs spec 22](phase-b-evidence-12-self-reg/TC-REG-101-form-open.png)

---

# OBSERVATIONS / SPEC-DRIFT (8) — không phải bug nhưng cần BA confirm

> **Note**: OBS không log thành bug vì hoặc là (a) spec ambiguous/missing, (b) TC v3.1 expectation INVALID per v3.5 BA chốt, (c) edge case không block nghiệp vụ. Mỗi OBS đều có spec ref + recommended action cho dev/BA.

## OBS-REG-001 — App reject MST 13 chữ số (chi nhánh TCT) per v3.5

- **TC ref**: TC-REG-117
- **Mô tả**: TC v3.1 expect "MST 13 chữ số branch TCT phải accept" (vd `0123456789-001` hoặc `0123456789001`).
- **Actual**: BE reject với code `ERR-REG-01a`, message: *"Mã số thuế phải đúng 10 chữ số (theo TT 105/2020/TT-BTC). Chi nhánh không tự đăng ký riêng."*
- **Verify NotebookLM**: spec v3.5 explicit: regex MST = `^\d{10}$` strict, "Chi nhánh không tự đăng ký riêng".
- **Action**: TC v3.1 INVALID per v3.5 → cần update TC source. App đúng spec v3.5.

## OBS-REG-002 — BE max length `ten_doanh_nghiep` = 500 chars (TC v3.1 đoán 255)

- **TC ref**: TC-REG-111, TC-REG-112
- **Mô tả**: TC v3.1 đoán `ten_doanh_nghiep` max length = 255 (default DB varchar). Test thực:
  - 255 chars → 201 OK
  - 500 chars → 201 OK
  - 501 chars → 422 *"Tên doanh nghiệp không được vượt quá 500 ký tự"*
- **Actual BE max** = 500 chars.
- **Action**: Update TC v3.1 boundary 255 → 500. Spec FR-VIII-22 không quy định max length cụ thể → ngầm hiểu BE 500 hợp lệ.

## OBS-REG-003 — Email RFC 5322 254 chars boundary FAIL (BE strict shorter)

- **TC ref**: TC-REG-137
- **Mô tả**: TC expect email 254 chars (RFC 5322 max). Test:
  ```
  email = "a"*64 + "@" + "b"*180 + ".com"  (254 chars)
  → 422 "Email doanh nghiệp không hợp lệ"
  ```
- **Action**: BA cần confirm BE max email length thực tế (đoán < 254). Nếu spec không quy định, BE đặt limit thấp hơn RFC là OK với note.

## OBS-REG-004 — BE/FE không trim whitespace email/text trước validate

- **TC ref**: TC-REG-201
- **Mô tả**: Submit `email = "  px09@example.com  "` (có space đầu/cuối) → 422 reject "Email doanh nghiệp không hợp lệ".
- **Recommended**: BE/FE trim leading/trailing whitespace trước khi validate (UX best practice). Hiện tại user copy-paste email từ ngoài có thể thất bại nhầm.

## OBS-REG-005 — XSS payload `<script>alert(1)</script>` accepted as plain text 201

- **TC ref**: TC-REG-113
- **Mô tả**: Submit `tenDoanhNghiep = "<script>alert(1)</script>"` → 201 OK accepted vào DB.
- **Critical follow-up**: Cần verify rendering ở UC81 detail page DN xem có escape (display as text) hay không escape (execute script) — chưa test trong Phase B.
- **Action**: Phase C verify rendering — nếu render unescaped → upgrade thành BUG Critical XSS.

## OBS-REG-006 — AUDIT_LOG entry thiếu metadata cơ bản (ipAddress, endpoint, module)

- **TC ref**: TC-REG-190 (related)
- **Mô tả**: Audit entry SELF_REGISTER có:
  ```
  ipAddress: null
  endpoint: null
  module: null
  sessionId: null
  responseCode: null
  ```
- **Spec**: BR-DATA-05 yêu cầu audit trail nhưng không liệt kê field cụ thể.
- **Recommended**: Bổ sung metadata cơ bản để truy nguồn request (forensic + compliance). Hiện không log được IP attacker khi có abuse.

## OBS-REG-007 — Mail kích hoạt body chứa **cả 2 quy tắc** vĩnh viễn + 7 ngày

- **TC ref**: TC-REG-104, TC-REG-221
- **Mô tả**: Mail body:
  > *"Link kích hoạt có hiệu lực **vĩnh viễn và chỉ dùng được một lần**. Vui lòng kích hoạt sớm để tránh tài khoản bị **thu hồi sau 7 ngày không hoạt động**."*
- **Spec**: FR-VIII-22 line 1063 nói "vĩnh viễn 1 lần dùng" + SM line 2118 nói "Auto: quá 7 ngày → VO_HIEU_HOA". Mail combined logic — phù hợp.
- **Recommended**: Confirm BA — text mail có gây confusion không? Nếu SM-T-CHO_KICH_HOAT-VHH 7 ngày là bắt buộc, có thể bỏ "vĩnh viễn" để tránh nhầm.

## OBS-REG-008 — SCR-VIII-08a (QTHT phê duyệt TK) đã bị xóa per BA Q10 v3.5

- **TC ref**: TC-REG-238/239/240
- **Mô tả**: Per NotebookLM 2026-05-10 + BA Q10 chốt 2026-05-07: SCR-VIII-08a là dead UI / block stub do CHO_PHAN_QUYEN bỏ khỏi SM-TAIKHOAN (Q3). TC v3.1 còn ghi conditional T2 path → outdated.
- **Action**: TC-REG-238/239/240 N/A — scope removal. TC source cần update Phase C.

## OBS-REG-009 — API endpoint resource name `doanh-nghieps` (plural) không thống nhất với pattern khác

- **TC ref**: TC-REG-241/243
- **Mô tả**: Convention REST resource name HTPLDN dùng singular Vietnamese (`tai-khoan`, `audit-logs`, `danh-muc`, `don-vi`, `thong-baos` mixed). Module DN dùng **plural** `doanh-nghieps`. Singular endpoint `/api/v1/doanh-nghiep/{id}` → 404; plural `/api/v1/doanh-nghieps/{id}` → 200 OK.
- **Recommended**: BA + tech lead confirm convention. Nếu chuẩn là singular → rename endpoint `doanh-nghiep` (đồng bộ với srs-fr-07 entity name + pattern khác); nếu chuẩn plural → rename các endpoint khác. Hiện tại lệch convention làm dev/QA dễ nhầm.

## OBS-REG-010 — DN entity có 2 field thêm: `laCongKhai` + `linhVucIds` (junction DN_LV)

- **TC ref**: TC-REG-244
- **Mô tả**: API DN detail response chứa:
  - `laCongKhai: boolean` — switch "Cho phép công khai thông tin" trên form (BUG-REG-007 listed này là field ngoài spec). Stored vào DB column.
  - `linhVucIds: array` — junction `DOANH_NGHIEP_LINH_VUC` (resolves TKPQ-48). DN có thể link nhiều LV qua junction.
- **Recommended**: Update spec FR-VIII-22 nếu giữ 2 field này, hoặc remove khỏi form nếu spec không cần (BUG-REG-007 fix path).

## OBS-REG-011 — BR-AUTH-08 multi-tenant scope ĐÚNG, IDOR cross-tenant block 403 ĐÚNG

- **TC ref**: TC-REG-245
- **Mô tả**: cb_nv_dp_01 (An Giang) test:
  - List `/doanh-nghieps?page=1` → trả 13/40 DN (filter theo donViId scope) ✓
  - Direct GET `/doanh-nghieps/{baseline_id_HaNoi}` → **403 Forbidden** ✓ (cross-tenant block)
- **Status**: PASS — BR-AUTH-08 enforced. Đây là **observation tích cực** (không phải bug), confirm permission system hoạt động đúng cho UC81.

---

## Phụ lục — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000 |
| OTP login | `666666` bypass dev |
| MailHog (OTP + activation inbox) | http://103.172.236.130:8025 |
| API base | http://103.172.236.130:3000/api/v1 |
| Frontend | React + Vite + Ant Design |
| Xác thực | JWT + OTP (2FA), CAPTCHA token field required ở BE |
| Tool test | Chrome DevTools MCP + curl direct API + NotebookLM 2-source verify |
| Spec authoritative | NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (v3.5) + SRS local `srs-fr-10-quan-tri-v3.1.md` + `srs-fr-07-doanh-nghiep-v3.1.md` |
| Baseline TK active | username=`9988776601`, password=`TestDN@2026`, trang_thai=HOAT_DONG (TC-REG-102 baseline) |

---

*Bug report generated: 2026-05-10 | QA Automation via Claude Code | 2-source verified NotebookLM 4dd0675e + SRS local trước khi log mỗi bug, đã loại 3 false-positive (TC v3.1 expectation outdated per v3.5).*
