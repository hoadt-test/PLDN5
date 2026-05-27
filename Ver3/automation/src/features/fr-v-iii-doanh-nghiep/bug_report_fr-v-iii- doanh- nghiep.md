# Bug Report — FR-07 / FR-V.III (Quản lý DN được Hỗ trợ)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-03
**Tester:** QA Automation
**Account dùng:** `cb_nv_tw_01` (BTP-TW, scope toàn quốc)
**SRS source:** `input/srs/srs-v3/srs-fr-07-doanh-nghiep.md`
**Cross-verify:** NotebookLM notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` query 2026-05-03 — 4 bug CONFIRMED, 1 finding cần thêm căn cứ → loại khỏi report.
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed)
**App URL:** `http://103.172.236.130:3000` · OTP fixed = `666666`

---

## Phạm vi smoke

7 phases theo strategy: P0 Pre-check · P1 Toolbar (4 nút) · P2 Filter-bar (8 control) · P3 Table + pagination · P4 Form Add (28 field) · P5 Detail 4 tabs · P6 Import wizard 3 bước · P7 Delete + permission.

## Inventory data seed (không cần seed mới)

| Data | Module nguồn | Hiện trạng |
|---|---|---|
| Danh mục Loại DN (UC105) | FR-10 | ✅ 3 mục: Doanh nghiệp siêu nhỏ / nhỏ / vừa |
| Tỉnh thành (DON_VI) | bootstrap | ✅ ≥10 tỉnh |
| Quy mô | hardcoded | ✅ SIEU_NHO / NHO / VUA |
| DOANH_NGHIEP | FR-07 | ✅ 50 DN, đa quy mô, đa ngành nghề |
| VU_VIEC liên kết DN | FR-05 | ✅ DN000020 có 2 VV (DANG_KIEM_TRA + DA_DANH_GIA) |
| HO_SO_CHI_TRA liên kết DN | FR-06 | ✅ DN000020 có 2 HSCT (TU_CHOI + DANG_KIEM_TRA) |

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR07-001 | **High** | FR-V.III-02 / SCR-V.III-01 filter-bar | Filter "Từ khóa" không apply — URL update + API gọi đúng nhưng table vẫn hiển thị toàn bộ 50 DN |
| BUG-FR07-002 | **High** | FR-V.III-01 / SCR-V.III-02 form Add | Form Thêm DN thiếu trường "File đính kèm" (file_dinh_kem) — không thể upload tài liệu |
| BUG-FR07-003 | **Medium** | SCR-V.III-01 table | Cột Checkbox bị thiếu + cột "Ngành nghề" bị render thừa so với SRS |
| BUG-FR07-004 | **Medium** | FR-V.III-01 / SCR-V.III-02 Tab Lịch sử HT | Counter "VV hoàn thành" không đếm trạng thái `DA_DANH_GIA` |
| BUG-FR07-005 | **Low** | SCR-V.III-02 Tab Hồ sơ chi trả | Format số tiền VND không có phân cách hàng nghìn + state hiển thị enum thô + ký hiệu VND inconsistent (₫ vs đ) |

## Smoke status các nút khác — PASS

- ✅ **Xuất Excel** (`POST /api/v1/doanh-nghieps/export` 200 + blob URL) — *trước đây* memory ghi BUG-FR07-001 xlsx 404, **đã fix** trong build hiện tại.
- ✅ Nút **Thêm mới** (route → `/doanh-nghiep/tao-moi`)
- ✅ Nút **Import Excel** (route → `/doanh-nghiep/import`, stepper 3 bước render đầy đủ, "Tải mẫu Excel" tạo blob OK)
- ✅ Nút **Làm mới**
- ✅ Filter dropdown Tỉnh/Thành phố, Quy mô, Ngành nghề (data render đầy đủ)
- ✅ Pagination 1-20 / 50, 3 trang
- ✅ Form Add 4 sections collapsible, 4 dropdown FK có data, nút Hủy/Lưu OK
- ✅ Detail page 4 tabs (Thông tin / Hồ sơ pháp lý / Lịch sử hỗ trợ / Hồ sơ chi trả) render đúng SRS
- ✅ Tab Hồ sơ pháp lý có nút "Thêm hồ sơ" + bảng 8 cột (Mã/Tên/Loại/Số ký hiệu/Ngày cấp/Ngày hết hạn/Trạng thái/Thao tác)
- ✅ Confirm dialog xóa DN (modal "Xóa doanh nghiệp?" + Hủy/Xóa)
- ✅ Action icon Xem (eye) + Sửa (edit) trên row

## Observations chưa đủ căn cứ — KHÔNG đưa vào report

- ⚠️ **DN000028 list ↔ tab counter inconsistency**: bảng list ghi "Số lần HT = 2" nhưng tab Lịch sử HT API `/vu-viecs?doanhNghiepId=...` trả 0 records, 3 KPI = 0. NotebookLM nhận xét có thể là test data seed bug (counter `tong_so_vu_viec` đẩy tay = 2 nhưng VU_VIEC bảng không có FK trỏ tới DN000028) hoặc code bug. Cần DB access để phân biệt → loại khỏi report cho đến khi có đủ căn cứ.

---

## BUG-FR07-001 — Filter "Từ khóa" không apply (High)

**Module:** FR-V.III-02 (UC82) — Tìm kiếm DN
**Màn hình:** SCR-V.III-01 (`/doanh-nghiep/danh-sach`)

### Steps to Reproduce

1. Login `cb_nv_tw_01` (Secret@123, OTP=666666)
2. Mở `/doanh-nghiep/danh-sach` (hiển thị 1-20 / 50 mục — đa quy mô/ngành nghề)
3. Nhập "Phúc An" vào filter "Từ khóa"
4. Click nút `[search Tìm kiếm]`

### Actual Behavior

- URL update đúng: `/doanh-nghiep/danh-sach?search=Phúc+An&page=1`
- Network request: `GET /api/v1/doanh-nghieps?search=Phúc+An&page=1&pageSize=20` trả **200**
- Table **KHÔNG refresh** — vẫn hiển thị 1-20/50 với 20 DN đa dạng tên (Đại Việt, Thành Đạt, Tân Phú, Minh Khôi, Bình Minh, Phát Đạt, Hoàng Gia, Phương Đông, An Khang, ...). Chỉ DN000001 và DN000011 chứa "Phúc An" trong tên (50 records ban đầu)
- Total count = 50 không đổi → BE bỏ qua param `search` HOẶC FE không apply state response

### Expected Behavior (per SRS + NotebookLM)

> SRS FR-V.III-02 Inputs row #1: `tu_khoa | text | Tìm theo tên/MST`
> Processing bước 3: "Tìm từ khóa trên tên doanh nghiệp và mã số thuế"
> Acceptance: "Given CB NV nhập từ khóa When tìm kiếm Then hiển thị DN phù hợp (tên, MST), phân trang"
> SCR-V.III-01 row #7: filter "Từ khóa" — search-box — "Tìm theo tên DN / MST" — change → filter
> Error E1 INF-DN-TK-01: "Không tìm thấy doanh nghiệp phù hợp" khi không có kết quả

Table phải refresh và chỉ trả DN có `ten_doanh_nghiep ILIKE '%Phúc An%'` OR `ma_so_thue ILIKE '%Phúc An%'` (kết hợp với scope BR-AUTH-08 theo đơn vị). Với keyword "Phúc An" expect 2 mục (DN000001 + DN000011).

### Evidence

![BUG-001 Filter từ khóa không apply](_smoke/bug-002-filter-keyword-no-apply.png)

---

## BUG-FR07-002 — Form Add thiếu trường "File đính kèm" (High)

**Module:** FR-V.III-01 (UC81) — Quản lý DN
**Màn hình:** SCR-V.III-02 (`/doanh-nghiep/tao-moi`)

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/doanh-nghiep/danh-sach` → click nút `[+ Thêm mới]`
3. Quan sát form thêm mới với 4 collapsible sections: Thông tin chung / Thông tin liên hệ / Thông tin lao động & tài chính / Thông tin khác

### Actual Behavior

Form render 28 field thuộc 4 section nhưng KHÔNG có component file-upload nào. Section "Thông tin khác" chỉ có 1 trường textarea "Ghi chú" và nút Hủy/Lưu — không có vùng kéo thả/upload file.

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-V.III-02 row #28:
> `File đính kèm | file-upload | file_dinh_kem | upload nhiều file | Luôn hiển thị`
>
> SRS FR-V.III-01 Inputs row #19:
> `file_dinh_kem | structured | N | Upload nhiều file | — | Người dùng`

Form Add (và Detail) phải có component file-upload cho phép user upload nhiều file đính kèm vào hồ sơ DN. Field này tuy không bắt buộc nhưng theo spec là **Luôn hiển thị**.

### Evidence

![BUG-002 Form Add thiếu File đính kèm](_smoke/inventory-form-add-no-file-attachment.png)

---

## BUG-FR07-003 — Table thiếu cột Checkbox + thừa cột Ngành nghề (Medium)

**Module:** SCR-V.III-01 — bảng danh sách DN
**Màn hình:** `/doanh-nghiep/danh-sach`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/doanh-nghiep/danh-sach`
3. Quan sát header bảng

### Actual Behavior

Bảng render **9 cột** theo thứ tự:

```
Mã DN | Tên DN | MST | Quy mô | Ngành nghề | Địa chỉ | Số lần HT | Tổng chi phí | Hành động
```

- **THIẾU** cột Checkbox đầu bảng (không thể chọn dòng)
- **THỪA** cột "Ngành nghề" (không có trong spec)

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-V.III-01 thành phần bảng (rows 15-23):
> 1. **Checkbox** | checkbox | Chọn dòng | Luôn hiển thị (row #15)
> 2. Mã DN | table-column (row #16)
> 3. Tên DN | table-column (row #17)
> 4. MST (row #18)
> 5. Quy mô | badge (row #19)
> 6. Địa chỉ | table-column (row #20)
> 7. Số lần hỗ trợ (row #21)
> 8. Tổng chi phí (row #22)
> 9. Hành động | icon (row #23)
>
> Bảng spec **không có** cột "Ngành nghề".

→ App phải render 9 cột chuẩn spec, đặt Checkbox đầu bảng. Nếu cần hiển thị Ngành nghề (giá trị nghiệp vụ hữu ích) thì phải bổ sung vào spec / xin BA confirm trước khi giữ.

### Evidence

![BUG-003 Table thiếu Checkbox + thừa Ngành nghề](_smoke/bug-002-filter-keyword-no-apply.png)

---

## BUG-FR07-004 — Counter "VV hoàn thành" không đếm DA_DANH_GIA (Medium)

**Module:** FR-V.III-01 / SCR-V.III-02 Tab "Lịch sử hỗ trợ" — KPI counter
**Màn hình:** `/doanh-nghiep/{uuid}?tab=lich-su-ho-tro`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Truy cập DN000020: `/doanh-nghiep/e0000000-0000-4000-8000-000000000020?tab=lich-su-ho-tro`
3. Quan sát 3 KPI và danh sách VV

### Actual Behavior

Tab "Lịch sử hỗ trợ" hiển thị:
- **Tổng vụ việc:** 2 ✅
- **VV hoàn thành:** **0** ❌
- **Tổng chi phí:** 0 ₫
- Danh sách 2 VV:
  - VV000020 — `DANG_KIEM_TRA` — 11/1/2026
  - VV000070 — `DA_DANH_GIA` — 5/2/2026

→ Có 1 VV (VV000070) ở trạng thái `DA_DANH_GIA` nhưng counter "VV hoàn thành" = 0.

### Expected Behavior (per SRS + NotebookLM)

> SRS SCR-V.I-01 row #3 (cross-reference SM-VUVIEC):
> Tab "Hoàn thành" gom **`DA_DUYET + HOAN_THANH + DA_DANH_GIA`** — 3 trạng thái này là cùng nhóm "Hoàn thành".
>
> SM-VUVIEC chuyển trạng thái: `HOAN_THANH → DA_DANH_GIA` (Trigger: CB NV đánh giá VV đã hoàn thành) → DA_DANH_GIA là state SAU HOAN_THANH.
>
> NotebookLM: "set trường trang_thai = 'HOAN_THANH' (hoặc 'DA_DANH_GIA') để hệ thống nhận diện và đếm số lượng vụ việc đã xử lý xong"

Counter "VV hoàn thành" phải đếm bất kỳ VV nào có `trang_thai IN ('DA_DUYET','HOAN_THANH','DA_DANH_GIA')`. Với DN000020 expect counter = 1 (do VV000070 ở DA_DANH_GIA).

### Evidence

![BUG-004 VV hoàn thành = 0 dù có DA_DANH_GIA](_smoke/dn020-tab-lich-su-2vv-vv-hoan-thanh-0.png)

---

## BUG-FR07-005 — Tab Hồ sơ chi trả: format số tiền sai + state thô + ký hiệu VND inconsistent (Low)

**Module:** SCR-V.III-02 Tab "Hồ sơ chi trả"
**Màn hình:** `/doanh-nghiep/{uuid}?tab=ho-so-chi-tra`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Truy cập DN000020 tab Hồ sơ chi trả
3. Quan sát bảng danh sách HSCT (2 records)

### Actual Behavior

| Mã hồ sơ | Số tiền đề nghị | Trạng thái |
|---|---|---|
| HSCT000070 | `7600000.00 đ` | `TU CHOI` |
| HSCT000020 | `3600000.00 đ` | `DANG KIEM TRA` |

Đồng thời:
- Header KPI "Tổng chi phí đã hỗ trợ (đã thanh toán)": `0 đ`
- Tab Lịch sử HT cùng DN: KPI "Tổng chi phí" = `0 ₫` (ký hiệu **₫** Unicode)

→ 3 issue:
1. **Format số tiền sai:** `7600000.00 đ` thay vì `7.600.000 đ` (chuẩn VN, dấu chấm phân cách hàng nghìn). `.00` decimal cũng dư thừa cho VND vốn không có sub-unit.
2. **State enum thô:** `TU CHOI`, `DANG KIEM TRA` — chỉ đổi underscore thành space, không Việt hoá ("Từ chối", "Đang kiểm tra"). UX không thân thiện với CB nghiệp vụ.
3. **Ký hiệu VND inconsistent:** Tab Lịch sử dùng `₫` (Unicode U+20AB), Tab Chi trả dùng `đ` (chữ thường). Cùng app, cùng entity tiền tệ → phải chuẩn hoá 1 ký hiệu.

### Expected Behavior (per SRS)

> SRS FR-V.III-01 Outputs row #8: `tong_chi_phi | money | VND, dấu chấm phân cách`
> SRS HO_SO_CHI_TRA `phi_tu_van | number | VND` (đơn vị tiền)
> SM-CHITRA: trạng thái phải hiển thị label tiếng Việt (`Từ chối`, `Đang kiểm tra` ...) thay vì giá trị enum DB.

Format chuẩn:
- Số tiền: `7.600.000 đ` hoặc `7.600.000 ₫` (chọn 1 và áp dụng toàn app)
- Trạng thái: render theo bảng SM-CHITRA (Từ chối / Đang kiểm tra / Đã thanh toán / ...)

### Evidence

![BUG-005 Format số tiền + state raw](_smoke/dn020-tab-chi-tra-format-issues.png)

---

## Phụ lục — Smoke checklist 7 phases

| Phase | Mô tả | Status |
|---|---|---|
| P0 | Pre-check: login + route /doanh-nghiep | ✅ PASS |
| P1.1 | Toolbar: nút [+ Thêm mới] navigate /tao-moi | ✅ PASS |
| P1.2 | Toolbar: nút [Import Excel] navigate /import | ✅ PASS |
| P1.3 | Toolbar: nút [Xuất Excel] | ✅ PASS (200 + blob — fix vs memory cũ) |
| P1.4 | Toolbar: nút [Làm mới] | ✅ PASS |
| P2.1 | Filter: dropdown Tỉnh thành render data | ✅ PASS |
| P2.2 | Filter: dropdown Quy mô (3 mục) | ✅ PASS |
| P2.3 | Filter: dropdown Ngành nghề | ✅ PASS (render OK; thừa so SRS — xem BUG-003) |
| P2.4 | Filter: textbox Từ khóa | ❌ **FAIL — BUG-001** |
| P2.5 | Filter: textbox Lĩnh vực KD | ⚪ Chưa test apply (textbox) |
| P2.6 | Filter: Từ ngày / Đến ngày | ⚪ Chưa test |
| P2.7 | Nút Tìm kiếm | ✅ Click trigger API + URL update; data không apply (BUG-001) |
| P2.8 | Nút Xóa bộ lọc | ✅ PASS |
| P3.1 | Table 9 cột render | ⚠️ Cấu trúc lệch SRS — BUG-003 |
| P3.2 | Pagination 1-20/50 + 3 trang | ✅ PASS |
| P3.3 | Action icon Xem/Sửa | ✅ PASS (link đúng URL) |
| P3.4 | Action icon Xóa → confirm dialog | ✅ PASS (cancel modal OK) |
| P4.1 | Form Add: 28 field render | ⚠️ Thiếu File đính kèm — BUG-002 |
| P4.2 | Dropdown Loại DN có data UC105 | ✅ PASS (3 mục) |
| P4.3 | Dropdown Tỉnh / Quy mô / Ngành nghề có data | ✅ PASS |
| P4.4 | Nút Hủy → quay về list | ✅ PASS |
| P4.5 | BR-CALC-05 auto-suggest quy mô | ⚪ Chưa test (cần fill số LĐ + doanh thu submit) |
| P4.6 | Validation E1 ERR-DN-01 (tên trống) | ⚪ Chưa test (skip để tránh tạo data rác) |
| P5.1 | Detail: 4 tabs render | ✅ PASS |
| P5.2 | Tab Thông tin: 28 field bind value đúng | ✅ PASS (DN000028 hiển thị 38 LĐ, 2.4 tỷ doanh thu) |
| P5.3 | Tab Hồ sơ pháp lý: bảng 8 cột + nút Thêm | ✅ PASS (empty state) |
| P5.4 | Tab Lịch sử HT: 3 KPI + danh sách VV (DN000020) | ⚠️ KPI "VV hoàn thành" sai — BUG-004 |
| P5.5 | Tab Hồ sơ chi trả: 2 KPI + bảng (DN000020) | ⚠️ Format tiền + state — BUG-005 |
| P6.1 | Import wizard: 3 bước render | ✅ PASS |
| P6.2 | Tải mẫu Excel | ✅ PASS (blob client-side) |
| P6.3 | Upload validate + preview + submit | ⚪ Chưa test (cần file mẫu) |
| P7.1 | Confirm dialog xóa DN clean | ✅ PASS |
| P7.2 | ERR-DN-03: chặn xóa DN có VV | ⚪ Chưa test (skip để tránh mutate data) |
| P7.3 | BR-AUTH-08 phân quyền theo đơn vị (cb_nv_dp_01) | ⚪ Chưa test (skip vòng smoke; sẽ test ở vòng case chi tiết) |

**Account dùng để repro:** `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (fixed)
**App URL:** `http://103.172.236.130:3000`
