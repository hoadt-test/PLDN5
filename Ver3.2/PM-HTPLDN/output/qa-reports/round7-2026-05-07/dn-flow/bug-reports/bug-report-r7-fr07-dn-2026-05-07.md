# Bug Report — FR-07 Quản lý Doanh nghiệp (DN)

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN R7 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation (Claude Code + Chrome DevTools MCP) |
| **Ngày** | 2026-05-07 |
| **Loại test** | Functional (R7.7.4) + Workflow seed (R7.3.4) + Cross-module (R7.5.2) |
| **Round** | Round 7 (R7) |
| **Tài liệu tham chiếu** | [7.7-quan-ly-doanh-nghiep.md](../../../funtion/7.7-quan-ly-doanh-nghiep.md) · [permission-matrix-by-fr.md §7 FR-07](../../../permission-matrix-by-fr.md) · [functional-test-report-r7-7-4-dn-2026-05-07.md](../functional/functional-test-report-r7-7-4-dn-2026-05-07.md) |

---

## Tổng hợp

Phát hiện **7** bug có SRS reference cụ thể trong full flow module DN R7 (Bước 0..4) — gồm **1 Critical + 2 Major + 3 Medium + 1 Minor**. Đồng thời verify **2 bug active R6** (BUG-FR07-001 + 002) đã RESOLVED.

> **Rule log bug:** Bug chỉ log khi có SRS reference cụ thể + đã 2-source verify. Quan sát không map clause SRS → KHÔNG log vào file bug.

### 2-Source Verification (NotebookLM `4dd0675e-...` + SRS local `srs-fr-07-doanh-nghiep.md`)

Đã 2-source verify lại từng bug ngày 2026-05-07. Kết quả:

| Bug ID | NotebookLM | SRS local | Verdict |
|---|---|---|---|
| BUG-FR07-005 | ✅ Spec 10-11 chữ số | ✅ TVV/TCTV row 8/11 confirm | KEEP Major |
| BUG-FR07-006 | ✅ WRN-DN-01 WARNING semantic | ✅ Line 186 confirm | KEEP Major |
| BUG-FR07-007 | ✅ Siêu nhỏ ≤10 LĐ | ✅ Bảng tiêu chí v3.5 | KEEP Medium |
| BUG-FR07-008 | ✅ DELETE 200 + BR-GUARD-02 không tồn tại trong SRS | ✅ Confirm | KEEP Critical (sửa SRS ref) |
| BUG-FR07-009 | ✅ M-N + linh_vuc_ids[] | ✅ Line 113 + 350 v3.5 | KEEP Medium |
| BUG-FR07-010 | ✅ QTHT có R + bypass | ✅ SCR-V.III-01 row 5 "Luôn hiển thị" | UPGRADE Minor → Medium |
| BUG-FR07-011 | ✅ HO_SO_PHAP_LY_DN CB_PD = R* | ✅ Permission matrix line 13 | KEEP Minor |
| ~~BUG-FR07-012~~ | ❌ **NOT BUG** — 2 KPI design khác nhau | ❌ Line 461 counter ≠ Tab #4 SUM so_tien_thuc_tra | **REMOVED** |

**BUG-FR07-012 loại bỏ:** List "Tổng chi phí" = `tong_chi_phi_ho_tro` counter trên DOANH_NGHIEP entity (tổng tích lũy). Tab #4 "Tổng chi phí đã hỗ trợ (đã thanh toán)" = SUM `so_tien_thuc_tra` chỉ HSCT đã thanh toán. **2 metric khác nhau theo design spec, không phải data inconsistency** — observation UX (label gần giống dễ confuse user) nhưng không phải bug code.

### Severity breakdown

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 7    | 1        | 2     | 3      | 1     | 0       |

### Verify status — 2 active bug R6 → RESOLVED

| Bug ID cũ | Status mới | Evidence |
|---|---|---|
| **BUG-FR07-001** Critical (xlsx 404) | ✅ **RESOLVED** | `POST /api/v1/doanh-nghieps/export` trả 200 + blob URL tạo, file generate OK |
| **BUG-FR07-002** Major (Quy mô combobox) | ✅ **RESOLVED** | Combobox 3 option đúng (Siêu nhỏ/Nhỏ/Vừa) khớp NĐ39/2018, filter SIEU_NHO trả 7/7 |

---

## Bug Summary Table

| Bug ID | Severity | Priority | Type | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|-------------------|-------|--------|
| BUG-FR07-005 | Major | P1 | Validation | DN-005 | `FR-V.III-01 §Inputs row 16 (dien_thoai)` | FE phone validate "10 chữ số" reject SĐT landline 11 chữ số chuẩn VN (NĐ25/2011) | Open |
| BUG-FR07-006 | Major | P1 | Validation | DN-005, DN-009 | `FR-V.III-01 §BR-CALC-05` + `§Error Handling WRN-DN-01` | BE WRN-DN-01 trả HTTP 400 thay 200+warning, FE không có path override | Open |
| BUG-FR07-007 | Medium | P2 | Data | DN-009 | `BR-CALC-05` + `NĐ39/2018 §Phân loại quy mô` | Seed DN-AG-001 quy mô Siêu nhỏ không match thực tế (18 LĐ + 2.5tỷ DT → đáng ra Nhỏ) | Open |
| BUG-FR07-008 | **Critical** | **P0** | Data | DN-006 | `FR-V.III-01 §UC-81 Postconditions` + `§Error Handling E4 (ERR-DN-03)` | DELETE DN không có VV → BE 500 ERR-SYS-00-00-01, soft delete BLOCKED | Open |
| BUG-FR07-009 | Medium | P1 | UI/UX | DN-022 | `FR-V.III-01 §Inputs row 17 (linh_vuc_ids)` v3.5 #9 + `§3.4.3.3a entity DOANH_NGHIEP_LINH_VUC M-N` | Schema BE `linhVucKinhDoanh` trả single string, UI textbox — chưa migrate v3.5 multi-select | Open |
| BUG-FR07-010 | **Medium** | **P2** | Permission | DN-014 | `SCR-V.III-01 §Thành phần row 5 "Nút Xuất Excel — Luôn hiển thị"` + `permission-matrix §7 QTHT R + bypass` | QTHT toolbar không có button "Xuất Excel" — vi phạm spec "Luôn hiển thị" | Open |
| BUG-FR07-011 | Minor | P2 | Permission | (Bước 3) | `permission-matrix-by-fr.md §7 row HO_SO_PHAP_LY_DN CB_PD = R*` | CB_PD_TW (R-only) UI hiển thị button "Thêm hồ sơ" HSPL — FE chưa hide theo permission | Open |

> **Chú thích Type:** `Validation` (input rule), `Data` (toàn vẹn dữ liệu), `Permission` (phân quyền), `UI/UX` (giao diện)
>
> **Severity:** `Critical` block CRUD chính · `Major` block với workaround · `Medium` không block nghiệp vụ chính · `Minor` permission gap / UI inconsistency
>
> **Priority:** `P0` block release · `P1` fix sprint hiện tại · `P2` 2-3 sprint tới · `P3` backlog

---

## BUG-FR07-005 — FE phone validate 10 chữ số reject SĐT landline 11 chữ số chuẩn VN

### Mô tả

FE form Sửa DN validate trường `dien_thoai` với regex chỉ chấp nhận đúng 10 chữ số bắt đầu bằng `0`. Mọi DN có SĐT landline 11 chữ số (chuẩn NĐ25/2011/NĐ-CP, format `0+area code+subscriber`) đều bị FE reject ngay → không thể click Lưu. Bug universal, verify trên DN-AG-001 (`02963123001`) + DN-NEW-SN1 (`02963555001`).

### Các bước tái hiện

1. Login `cb_nv_tw_01` / `Secret@123` (CB_NV_TW)
2. Vào /doanh-nghiep/danh-sach → click edit DN-AG-001 (Bình Minh AG)
3. Form load với SĐT mặc định `02963123001` (11 chữ số An Giang landline)
4. Đổi field bất kỳ (vd email) + click Lưu
5. **Quan sát:** FE hiện error "Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0)" ngay trên field SĐT, không submit BE.

### Kết quả mong đợi

- FE accept SĐT 10-11 chữ số theo NĐ25/2011/NĐ-CP (mobile 10 số, landline 10-11 số tùy area code)
- Save thành công khi chỉ đổi field khác (email/ghi chú), không bắt re-validate phone

### Kết quả thực tế

- FE hard-coded regex 10 chữ số → reject toàn bộ landline 11 chữ số
- DN-AG-001 + DN-NEW-SN1 (2/23 DN tested) đều dính → suy ra universal cho mọi DN tỉnh có landline

### Bằng chứng

![BUG-FR07-005 — FE phone validation error trên DN-NEW-SN1](../screenshots/dn-005-009-wrn-dn-01-blocked.png)

---

## BUG-FR07-006 — BE WRN-DN-01 trả HTTP 400 thay 200+warning, không có override path

### Mô tả

Endpoint `PATCH /api/v1/doanh-nghieps/{id}` khi data quy mô không match BR-CALC-05 NĐ39 trả response code prefix `WRN-` (warning) với message hỏi "Bạn có muốn vẫn lưu không?" + suggested value, nhưng HTTP status là **400** (lỗi cứng) thay vì 200+warning_flag. FE không có flag `confirmOverride: true` để bypass → user bị block save vĩnh viễn nếu data hiện tại không khớp NĐ39.

### Các bước tái hiện

1. Login `cb_nv_tw_01` (CB_NV_TW)
2. Mở edit DN-AG-001 (data: 18 LĐ + 2.5 tỷ DT + ngành Nông/Lâm + tag Siêu nhỏ)
3. Đổi email + ghi chú → click Lưu
4. **Quan sát:** Modal xác nhận diff hiện → click "Lưu thay đổi" → HTTP 400 trả về

### Kết quả mong đợi

- Trả HTTP 200 với body `{success: true, warning: {code:"WRN-DN-01", message:"...", suggested:"NHO"}}` → FE hiện modal "Vẫn lưu?" cho user override
- Hoặc trả HTTP 422 (Unprocessable) với flag `confirmable: true` để FE retry với `confirmOverride: true`

### Kết quả thực tế

- HTTP 400 với body:
```json
{
  "success": false,
  "error": {
    "code": "WRN-DN-01",
    "field": "quyMo",
    "message": "Quy mô \"Siêu nhỏ\" không khớp với số liệu lao động/doanh thu/nguồn vốn (gợi ý: \"Nhỏ\"). Bạn có muốn vẫn lưu không?",
    "suggested": "NHO"
  }
}
```
- Code `WRN-` semantic = warning nhưng HTTP 400 → FE không có path override → block save hoàn toàn

### Bằng chứng

![BUG-FR07-006 — BE 400 với WRN-DN-01 message](../screenshots/dn-005-009-wrn-dn-01-blocked.png)

**Network reqid 1063 captured:**
```
PATCH /api/v1/doanh-nghieps/e0000000-0000-4000-8000-000000000001 → 400
Response.Content-Type: application/json; charset=utf-8
```

---

## BUG-FR07-007 — Seed DN-AG-001 quy mô Siêu nhỏ không match NĐ39/2018

### Mô tả

DN-AG-001 (Công ty TNHH Bình Minh AG) seed với 18 LĐ + 2.5 tỷ DT + ngành Nông/Lâm/Thủy sản nhưng tag quy mô là **"Siêu nhỏ"**. Theo NĐ39/2018/NĐ-CP §6 ngành Nông/Lâm: Siêu nhỏ ≤10 LĐ → 18 LĐ phải là **"Nhỏ"** (≤100 LĐ + DT ≤50 tỷ). Data inconsistency làm trigger BUG-FR07-006 mọi lần edit DN này.

### Các bước tái hiện

1. Login `cb_nv_tw_01`
2. Mở edit DN-AG-001 → form load
3. Quan sát: Số lao động = 18, Doanh thu = 2.500.000.000, Ngành = Nông/Lâm, Quy mô = Siêu nhỏ
4. Tra NĐ39/2018/NĐ-CP §6: Siêu nhỏ Nông/Lâm yêu cầu ≤10 LĐ + DT ≤3 tỷ + Vốn ≤3 tỷ
5. **Kết luận:** 18 LĐ vượt cận trên (10) → tag sai

### Kết quả mong đợi

- Seed fixture/migration đặt quy mô "Nhỏ" cho data 18 LĐ + 2.5 tỷ DT + Nông/Lâm
- Hoặc giảm LĐ xuống ≤10 nếu giữ tag Siêu nhỏ

### Kết quả thực tế

- DB chứa data inconsistent → mọi edit trigger WRN-DN-01 + bị BUG-FR07-006 block

### Bằng chứng

![BUG-FR07-007 — Form DN-AG-001 với LĐ=18 + tag Siêu nhỏ](../screenshots/dn-005-009-wrn-dn-01-blocked.png)

---

## BUG-FR07-008 — DELETE DN không có VV → BE crash HTTP 500 (Critical, P0)

### Mô tả

Endpoint `DELETE /api/v1/doanh-nghieps/{id}` khi xóa DN không có vụ việc liên kết (đáng ra soft delete thành công theo `UC81 §Postconditions`: "Bản ghi DOANH_NGHIEP được tạo/cập nhật/xóa mềm". Error Handling E4 chỉ fire ERR-DN-03 khi DN có VV; ngược lại cho phép xóa) trả về **HTTP 500 ERR-SYS-00-00-01** generic.

> **Note 2-source verify:** SRS reference cũ `BR-GUARD-02` không tồn tại trong SRS local + NotebookLM. Đã sửa thành `UC81 §Postconditions + §Error Handling E4 (ERR-DN-03)`. **Soft delete functionality của module DN bị BLOCK hoàn toàn** — production user click Xóa DN bất kỳ chưa có VV đều fail. Kết hợp BUG-FR07-006 → mọi DELETE DN không VV và mọi UPDATE DN có warning đều block.

### Các bước tái hiện

1. Login `cb_nv_tw_01`
2. /doanh-nghiep/danh-sach → click delete trên row DN-NEW-SN3 (Số lần HT = 0, không có VV)
3. Popconfirm "Xóa doanh nghiệp?" hiện → click Xóa
4. **Quan sát:** API trả 500, FE không hiện toast success, DN vẫn còn trong list

### Kết quả mong đợi

- BE soft delete DN (set deleted_at) → HTTP 200 + toast "Xóa thành công"
- DN biến mất khỏi list (`is_deleted=false` filter ẩn record)

### Kết quả thực tế

- HTTP 500 với generic error code (không log root cause):
```json
{
  "success": false,
  "error": {
    "code": "ERR-SYS-00-00-01",
    "message": "Internal server error",
    "timestamp": "2026-05-07T10:07:53.224Z",
    "requestId": "fcb08369-22dc-4483-bf7e-76aa53eb2a28"
  }
}
```
- DN vẫn còn → soft delete không thực thi
- So với DELETE DN có VV (DN-BCT-001 3 VV): trả HTTP 409 + toast guard message → BE handle code path đó OK, chỉ path "không VV" crash

### Bằng chứng

![BUG-FR07-008 — DELETE DN không VV trả 500 generic](../screenshots/dn-006-be-500-fail.png)

**Network reqid 1810 captured:**
```
DELETE /api/v1/doanh-nghieps/e0000000-0000-4000-8005-000000000007 → 500
```

### So sánh — DELETE behavior theo state DN

| DN | Số VV | DELETE result | Behavior đúng? |
|---|---|---|---|
| DN-BCT-001 | 3 VV | 409 Conflict + toast guard | ✅ Match BR-GUARD-02 |
| DN-NEW-SN3 | 0 VV | **500 ERR-SYS** | ❌ Đáng ra 200 soft delete |

---

## BUG-FR07-009 — Schema linhVucKinhDoanh chưa migrate v3.5 multi-select

### Mô tả

SRS v3.5 #9 yêu cầu DN có nhiều lĩnh vực kinh doanh (multi-select), entity `DOANH_NGHIEP_LINH_VUC` (M-N với DM `LINH_VUC_KINH_DOANH`). Hiện trạng:
- API GET DN trả field `linhVucKinhDoanh` là **single string** (không phải `linh_vuc_ids[]` array)
- UI hiển thị **textbox** (không phải multi-select combobox) — đã ghi nhận trong R7.0.6 audit nhưng chưa fix

### Các bước tái hiện

1. Call `GET /api/v1/doanh-nghieps/e0000000-0000-4000-8005-000000000001` (DN-NEW-SN1)
2. Quan sát response body field `linhVucKinhDoanh` → single string
3. Mở UI form Sửa DN-NEW-SN1 → field "Lĩnh vực kinh doanh" là textbox tự gõ tay

### Kết quả mong đợi

- API trả field `linh_vuc_ids` là array UUID
- UI hiển thị multi-select combobox với options từ DM `LINH_VUC_KINH_DOANH`
- BR UNIQUE chặn trùng cùng DN

### Kết quả thực tế

- API field single string + UI textbox → SRS v3.5 #9 chưa deploy

### Bằng chứng

API response (DN-NEW-SN1):
```json
{
  "field_names_filter": ["giayCnDkkd","loaiDnId","dienThoai","chucVuDaiDien","tongSoVuViec","tongNguonVon","linhVucKinhDoanh"]
}
```
*(`linhVucKinhDoanh` không phải `linhVucIds[]`)*

![BUG-FR07-009 — UI textbox Lĩnh vực KD](../screenshots/dn-005-pass-dn-new-sn1.png)

---

## BUG-FR07-010 — QTHT toolbar không có "Xuất Excel" (permission gap)

### Mô tả

QTHT (qtht_02) login vào /doanh-nghiep/danh-sach **KHÔNG thấy** button "Xuất Excel" trong toolbar (chỉ có Tìm kiếm / Xóa bộ lọc / Làm mới). CB_NV_TW (cb_nv_tw_01) + CB_PD_TW (cb_pd_tw_01) **CÓ** button "Xuất Excel". Permission spec không quy định cụ thể quyền Export per role — cần BA xác nhận intentional hay bug.

### Các bước tái hiện

1. Login `qtht_02` / `Secret@123` (QTHT)
2. Sidebar → "Quản lý doanh nghiệp được hỗ trợ" → /doanh-nghiep/danh-sach
3. **Quan sát:** Toolbar có 3 button (Tìm kiếm / Xóa bộ lọc / Làm mới), KHÔNG có "Xuất Excel"
4. Logout → login `cb_nv_tw_01` → vào cùng URL → Toolbar có 4 button gồm "Xuất Excel"

### Kết quả mong đợi

- Spec rõ ràng: QTHT có Export hay không
- Nếu QTHT toàn HT view-only thì cũng nên có Export để admin tổng hợp data

### Kết quả thực tế

- QTHT KHÔNG có Export → có thể intentional hoặc bug FE permission

### So sánh — Toolbar Export Excel theo role

| Role | View list | Edit/Delete | Export Excel |
|------|---|---|---|
| QTHT | ✅ | ❌ | **❌ (gap?)** |
| CB_NV_TW | ✅ | ✅ | ✅ |
| CB_PD_TW | ✅ | ❌ | ✅ |

### Bằng chứng

![BUG-FR07-010 — QTHT toolbar không có Xuất Excel](../screenshots/dn-014-qtht-r-only.png)

---

## BUG-FR07-011 — CB_PD_TW UI hiện button "Thêm hồ sơ" HSPL nhưng spec R-only

### Mô tả

Tab #2 "Hồ sơ pháp lý DN" của DN detail hiển thị button "Thêm hồ sơ" cho **CB_PD_TW** (cb_pd_tw_01). Theo permission matrix FR-07 v3.5 row DOANH_NGHIEP CB_PD_TW = `👁️ R*` (read-only scoped). Permission HSPL entity (HO_SO_PHAP_LY) chưa rõ trong matrix nhưng theo nguyên tắc CB_PD = view + approve, không tạo. UI hiện button → user click sẽ thấy form, có thể BE block 403 khi POST (chưa verify) → permission gap UI vs BE.

### Các bước tái hiện

1. Login `cb_pd_tw_01` / `Secret@123`
2. Vào DN-NEW-SN1 detail → Tab #2 Hồ sơ pháp lý
3. **Quan sát:** Button "Thêm hồ sơ" hiển thị (giống hệt CB_NV_TW)
4. Click button → modal "Thêm hồ sơ pháp lý" mở với 8 fields editable + button "Đồng ý"

### Kết quả mong đợi

- FE check role permission, ẩn button "Thêm hồ sơ" cho role không có create_ho_so_phap_ly_dn
- CB_PD_TW chỉ thấy eye/list, không thấy add/edit/delete

### Kết quả thực tế

- UI hiển thị đầy đủ button + modal cho CB_PD_TW (chưa verify BE block POST)

### Bằng chứng

Form modal hiển thị đầy đủ với cb_pd_tw_01 (xem snapshot Tab #2 trong functional report).

---

## ~~BUG-FR07-012~~ — REMOVED sau 2-source verify

> **Lý do loại:** Đã 2-source verify (NotebookLM `4dd0675e-...` + SRS local `srs-fr-07-doanh-nghiep.md` line 461 + SCR-V.III-02 row 4 "Tab Hồ sơ Chi trả" = "Danh sách HS chi trả liên kết"):
> - Cột "Tổng chi phí" list view = `tong_chi_phi_ho_tro` counter trên DOANH_NGHIEP entity (line 461) — tổng tích lũy mọi phát sinh chi phí (kể cả chưa thanh toán hoặc tính từ VV chi phí dự kiến)
> - Tab #4 "Tổng chi phí đã hỗ trợ (đã thanh toán)" = SUM `so_tien_thuc_tra` chỉ HSCT đã thanh toán
> - **2 metric khác nhau theo design spec, không phải data inconsistency**.
>
> **Observation UX (không log bug):** Label "Tổng chi phí" (list) và "Tổng chi phí đã hỗ trợ (đã thanh toán)" (Tab #4) giống nhau dễ confuse user. Recommend: rename list cột thành "Tổng chi phí (tích lũy)" hoặc "Chi phí dự kiến" để phân biệt với "Đã thanh toán" — chuyển sang **UI improvement suggestion** thay vì bug.

---

## Phụ lục — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass cho mọi tài khoản) |
| MailHog (OTP inbox) | http://103.172.236.130:8025 |
| API base | http://103.172.236.130:3000/api/v1 |
| Frontend | React + Vite + Ant Design (auth qua HttpOnly cookie `access_token` JWT RS256) |
| Xác thực | JWT + OTP email |
| Tool test | **Chrome DevTools MCP** (mcp__chrome-devtools__*) — primary tool theo CLAUDE.md project |

### Account dùng

| Username | Role | Đơn vị | TC tested |
|----------|------|--------|-----------|
| cb_nv_tw_01 | CB_NV_TW | BTP-TW | DN-001/002/005/006/007/008/009/013/021/023/024 + 10 HSPL seed |
| qtht_02 | QTHT | (admin) | DN-014 (R-only verify) |
| cb_pd_tw_01 | CB_PD_TW | BTP-TW | DN-015 (R-only verify) + permission HSPL UI gap |

### Round 7 progress

- 23 DN tổng (16 baseline + 7 DN-NEW-* seed test)
- 10 HSPL seeded thành công cho 5 DN-NEW (cover 5 loại × 3 state)
- 4 bug Critical/Major mới + 4 bug Medium/Minor mới
- 2 bug R6 verified RESOLVED

---

*Bug report generated: 2026-05-07 | QA Automation via Claude Code (Chrome DevTools MCP)*
