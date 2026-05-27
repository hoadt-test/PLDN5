# Bug Report — FR-14 / FR-X.3 (Quản lý Hợp đồng Tư vấn)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-03
**Tester:** QA Automation
**Account dùng:** `cb_nv_tw_01` / Secret@123 / OTP=666666 (BTP-TW)
**SRS source:** `input/srs/srs-v3/srs-fr-14-hop-dong-tv.md` (UC163, UC163e)
**Cross-verify:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` — không truy cập được do browser conflict (notebooklm MCP launchPersistentContext fail). Verify thay thế bằng SRS local đầy đủ — tất cả bug đều CONFIRMED theo SRS line-by-line.
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed)

**App URLs đã verify:**
- List view chính: `http://103.172.236.130:3000/hop-dong-tv/danh-sach` (KHÔNG có sidebar entry)
- Form Tạo: `/hop-dong-tv/tao-moi` (modal)
- Detail: `/hop-dong-tv/{uuid}`
- Embedded view 1: `/chuyen-gia-tvv/{uuid}` → tab "HĐ tư vấn"
- Embedded view 2: `/vu-viec/{uuid}` → accordion "HĐ tư vấn liên kết"

**HĐ smoke seed:** `HDTV-20260503-0001` (Bên B: Nguyễn Văn Tư Vấn TVV-BTP-TW-0001, Giá trị 100tr)

---

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR14-001 | **Critical** | FR-X.3-01 / Form CRUD | Date timezone shift -1 ngày MỖI LẦN save (Create + Update đều mất 1 ngày — DB rotting) |
| BUG-FR14-002 | **Critical** | FR-X.3-01 / SCR-X3-01 form | Form Tạo/Sửa thiếu 5/12 field SRS bắt buộc/optional: TVV dropdown, Nội dung, Ghi chú, File đính kèm, Liên kết VV (accordion) |
| BUG-FR14-003 | **Critical** | FR-X.3-01 / Mốc + Thanh toán GĐ | Form thiếu field "Trạng thái mốc" + "Ngày thực tế" (Mốc) và "Trạng thái TT" (Giai đoạn) — User KHÔNG có cách update tiến độ HĐ |
| BUG-FR14-004 | **Critical** | FR-X.3-01 / Delete | DELETE trả 409 dù HĐ KHÔNG có VV liên kết (Vụ việc liên kết = 0). UI silent fail không hiện error. Vi phạm Acceptance "Then soft delete" |
| BUG-FR14-005 | **Medium** | SCR-X3-01 / Confirm dialog | Text confirm xóa "Hành động này không thể hoàn tác" mâu thuẫn BR-DATA-01 (soft delete = restore được) |
| BUG-FR14-006 | **Medium** | FR-X.3-02 / Filter bar | Filter bar thiếu "TVV (searchable)" — chỉ có Từ khóa + Date range. Vi phạm SCR row #3 + FR-X.3-02 input #2 |
| BUG-FR14-007 | **Medium** | SCR-X3-01 / Cột Tiến độ TT | Cột "Tiến độ TT" hiển thị raw `0` thay vì progress bar % theo SRS row #4 + output #9 |

---

## BUG-FR14-001 — Date timezone shift -1 ngày mỗi lần save (Critical)

**Module:** FR-X.3-01 (UC163) — Form Tạo/Sửa HĐ
**Màn hình:** SCR-X3-01 modal `/hop-dong-tv/tao-moi` + `/hop-dong-tv/{uuid}` Edit
**URL repro:** `/hop-dong-tv/08514eb5-0f97-44e2-a953-d052f7747fad`

### Steps to Reproduce

1. Login `cb_nv_tw_01` / Secret@123 / OTP=666666
2. Mở `/hop-dong-tv/danh-sach` → click `[+ Tạo hợp đồng]`
3. Fill form:
   - Tên HĐ: `SMK14-T1747-Smoke HD Tu Van`
   - Bên A: `Cuc Bo tro tu phap`
   - Bên B: `Nguyen Van Tu Van (TVV-BTP-TW-0001)`
   - Giá trị: 100,000,000
   - Thời gian thực hiện: chọn **03/05/2026 → 30/06/2026** trên date picker
   - Mốc tiến độ row 1: ngày dự kiến `31/05/2026`
   - GĐ thanh toán row 1: số tiền 50tr, ngày dự kiến `31/05/2026`
4. Click `[Tạo mới]`
5. Vào detail HĐ vừa tạo, đối chiếu ngày
6. Click `[edit Chỉnh sửa]`, KHÔNG đụng vào date field, click `[Cập nhật]`
7. Đối chiếu detail lần 2

### Actual Behavior

| Field | User input | Sau Create (DB) | Sau Update (DB) |
|---|---|---|---|
| Ngày bắt đầu | 03/05/2026 | **02/05/2026** (-1) | **01/05/2026** (-2) |
| Ngày kết thúc | 30/06/2026 | **29/06/2026** (-1) | **28/06/2026** (-2) |
| Mốc 1 ngày dự kiến | 31/05/2026 | **30/05/2026** (-1) | 30/05/2026 (giữ nguyên) |
| GĐ 1 ngày dự kiến | 31/05/2026 | **30/05/2026** (-1) | 30/05/2026 (giữ nguyên) |

→ Mỗi lần Update HĐ, ngày HĐ tiếp tục bị shift -1 (decay theo số lần edit). **Nguy cơ DB rotting: HĐ edit 30 lần → ngày sai 1 tháng.**
→ Mốc/GĐ chỉ shift lần đầu (Create), Update không tiếp tục — bug tập trung ở date range field HĐ level.

### Expected Behavior (per SRS)

> SRS FR-X.3-01 Inputs row #7-8: `thoi_han_bat_dau` (date, Y), `thoi_han_ket_thuc` (date, Y, >= thoi_han_bat_dau)
> Common sense: ngày user nhập phải = ngày DB lưu = ngày hiển thị (no timezone offset shift).

User nhập 03/05 → DB lưu 03/05 → Detail hiển thị 03/05. Update không đụng date → date không đổi.

### Root Cause Hypothesis

Backend nhận date ở format ISO string với timezone Asia/Saigon (UTC+7), nhưng convert sang UTC khi lưu (mất 7h → ngày trước). Khi fetch về, frontend không revert timezone → hiển thị UTC date trừ 1.

### Evidence

- Snapshot Create form (uid 17_24, 17_26): `value="03/05/2026"` + `value="30/06/2026"`
- Snapshot Detail sau Create (uid 25_21, 25_23): `02/05/2026` + `29/06/2026`
- Snapshot Edit modal sau Update (uid 26_22, 26_24): `02/05/2026` + `29/06/2026` (tự load từ DB)
- Snapshot Detail sau Update (uid 25_21, 25_23): `01/05/2026` + `28/06/2026`

---

## BUG-FR14-002 — Form Tạo/Sửa thiếu 5+ field SRS (Critical)

**Module:** FR-X.3-01 / SCR-X3-01 form Tạo + Sửa HĐ
**Màn hình:** Modal `Tạo hợp đồng tư vấn` + `Cập nhật hợp đồng tư vấn`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/hop-dong-tv/danh-sach` → `[+ Tạo hợp đồng]`
3. Snapshot toàn bộ field trong modal
4. So với SRS FR-X.3-01 Inputs (12 field) + SCR-X3-01 component (#6, #7, #10)

### Actual Behavior

Form Tạo (URL `/hop-dong-tv/tao-moi`) chỉ render:
- Tên HĐ * (text)
- Số HĐ (text — extra so SRS, OK)
- Bên A * (plain text — KHÔNG auto-fill)
- Bên B * (plain text)
- Giá trị HĐ * (spinbutton)
- Trạng thái (default `Đang thực hiện`)
- Thời gian thực hiện * (range picker)
- Ngày ký (extra so SRS Inputs nhưng có trong ERD `ngay_ky` — OK)
- Mốc tiến độ (accordion editable)
- Thanh toán giai đoạn (accordion editable)
- Footer: [Hủy] [Tạo mới]

### Expected per SRS

| # | SRS Input field | Có trong UI? |
|---|---|---|
| 5 | `tvv_id` (FK→TU_VAN_VIEN, dropdown chọn TVV) | ❌ THIẾU |
| 9 | `noi_dung` (text long, Nội dung tóm tắt HĐ) | ❌ THIẾU |
| 10 | `vu_viec_ids` (FK[]→VU_VIEC, multi-select N:N) | ❌ THIẾU |
| 11 | `ghi_chu` (text long, ghi chú HĐ level) | ❌ THIẾU |
| 12 | `file_dinh_kem` (file[], upload nhiều file) | ❌ THIẾU |
| 3 | `ben_a` "auto đơn vị" (per SRS row 3) | ❌ Plain text input — không auto-fill |

> SRS FR-X.3-01 Inputs (line 77-90): 12 trường, 5 trường input từ user (tvv_id, noi_dung, vu_viec_ids, ghi_chu, file_dinh_kem) hoàn toàn vắng trong form.
> SRS SCR-X3-01 row #6 yêu cầu form có "TVV dropdown" (Bên B + TVV dropdown).
> SRS SCR-X3-01 row #7 yêu cầu Accordion "Vụ việc liên kết" (table + modal multi-select N:N).
> SRS SCR-X3-01 row #10 yêu cầu Accordion "Nhật ký" (timeline) trên trang thêm/sửa.

### Tác động nghiệp vụ

- Không thể link HĐ với TVV qua FK → Tab "HĐ tư vấn" trong TVV detail bị break (HĐ tạo từ list view không attach TVV)
- Không thể liên kết HĐ với VV → Tab "HĐ tư vấn liên kết" trong VV detail luôn rỗng (entity relation N:N không tồn tại)
- Không có nội dung/ghi chú/đính kèm → toàn bộ tài liệu pháp lý liên quan HĐ không upload được

### Evidence

![BUG-002 Form Tạo HĐ thiếu 5 field SRS](_smoke/bug-001-form-thieu-field.png)

---

## BUG-FR14-003 — Mốc tiến độ + Thanh toán GĐ thiếu Trạng thái + Ngày thực tế (Critical)

**Module:** FR-X.3-01 / Form sub-accordion Mốc tiến độ + Thanh toán GĐ
**Màn hình:** Modal Tạo + Modal Sửa HĐ

### Steps to Reproduce

1. Login `cb_nv_tw_01`, mở form Tạo HĐ
2. Click `[+ Thêm mốc tiến độ]` — quan sát các field input của 1 row mốc
3. Click `[+ Thêm giai đoạn thanh toán]` — quan sát các field input của 1 row GĐ
4. So với SRS Mốc tiến độ Inputs + Thanh toán GĐ Inputs

### Actual Behavior

**Mốc tiến độ row** (uid 20_*): chỉ render
- TT (số thứ tự, auto)
- Tên mốc * (text)
- Ngày dự kiến * (date)
- Ghi chú (text — extra ngoài SRS)
- Nút xóa (minus-circle)

**Thanh toán giai đoạn row** (uid 22_*): chỉ render
- TT (số thứ tự)
- Tên giai đoạn * (text)
- Số tiền * (spinbutton)
- Ngày dự kiến * (date — SRS gọi là `ngay_thanh_toan` optional)
- Ghi chú (text — extra)
- Nút xóa

### Expected per SRS

> SRS FR-X.3-01 Inputs Mốc tiến độ (line 95-100):
> | # | Field | Required |
> |---|---|---|
> | 2 | `ten_moc` | Y |
> | 3 | `ngay_du_kien` | Y |
> | 4 | **`ngay_thuc_te`** | N |
> | 5 | **`trang_thai_moc`** | Y (CHUA_BAT_DAU / DANG_THUC_HIEN / HOAN_THANH) |
>
> SRS FR-X.3-01 Inputs Thanh toán GĐ (line 104-110):
> | # | Field | Required |
> |---|---|---|
> | 2 | `giai_doan` | Y |
> | 3 | `so_tien` | Y |
> | 4 | `ngay_thanh_toan` | N |
> | 5 | **`trang_thai_tt`** | Y (CHUA_THANH_TOAN / DA_THANH_TOAN) |
>
> SRS SCR-X3-01 row #8 yêu cầu inline-edit Mốc với trạng thái mốc.
> SRS SCR-X3-01 row #9 yêu cầu inline-edit GĐ TT với trạng thái + thanh tiến độ TT phía trên.

### Mismatch quan sát thêm

Detail page (read-only) HIỂN THỊ ĐẦY ĐỦ trạng thái:
- Mốc table có cột "Ngày thực tế" + "Trạng thái" → row 1: `—` + `Chưa bắt đầu`
- GĐ table có cột "Trạng thái" → row 1: `Chưa thanh toán`

→ DB schema có lưu các field này nhưng FORM input không expose → server tự default. **User tạo HĐ xong bị lock vào trạng thái "Chưa bắt đầu"/"Chưa thanh toán" vĩnh viễn — không có cơ chế nào update.**

### Tác động nghiệp vụ

- HĐ tư vấn không có cách track tiến độ thực tế (CHUA_BAT_DAU mãi)
- Không reflect được khi đã thanh toán GĐ (DA_THANH_TOAN không set được)
- Cột "Tiến độ TT" trong list/detail luôn = 0% vì không GĐ nào set DA_THANH_TOAN
- → Workflow blocker toàn diện cho theo dõi HĐ

### Evidence

- Snapshot form Create (uid 20_1, 20_2, 20_4 = chỉ 3 field) vs SRS yêu cầu 5 field
- Snapshot detail page (uid 25_30-25_41): cột "Ngày thực tế" và "Trạng thái" vẫn render → DB có field

---

## BUG-FR14-004 — DELETE trả 409 dù HĐ KHÔNG có VV liên kết (Critical)

**Module:** FR-X.3-01 / Soft delete (UC163)
**Màn hình:** Detail HĐ → nút `[delete Xóa]` → confirm dialog → click `[Xóa]`
**API repro:** `DELETE /api/v1/hop-dong-tu-vans/{uuid}` → **409 Conflict**

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Tạo HĐ mới (theo BUG-001 steps) — không liên kết VV nào (cột "Vụ việc liên kết" = `0`)
3. Vào detail HĐ → click `[delete Xóa]`
4. Confirm dialog hiện → click `[Xóa]`
5. Quan sát network + UI

### Actual Behavior

- Network: `DELETE /api/v1/hop-dong-tu-vans/08514eb5-0f97-44e2-a953-d052f7747fad` → **HTTP 409**
- UI: Confirm dialog vẫn hiển thị, **KHÔNG có toast/error/alert nào** thông báo lỗi
- HĐ vẫn còn trong list (1-1/1 mục) sau retry — silent failure

### Expected per SRS

> SRS FR-X.3-01 Processing step 7 (line 122):
> "Xóa: chỉ khi KHÔNG có vụ việc liên kết, xóa mềm | BR-DATA-01"
>
> SRS Acceptance (line 167-168):
> - "Given CB NV xóa HĐ KHÔNG có VV liên kết When xác nhận **Then soft delete**"
> - "Given CB NV xóa HĐ CÓ VV liên kết When xác nhận **Then từ chối + thông báo**"
>
> SRS Error Handling E4 (line 159):
> `ERR-HDTV-04 | "Không thể xóa hợp đồng đang có vụ việc liên kết" | ERROR`
> → 409 chỉ valid khi CÓ VV liên kết. HĐ này có 0 VV.

### Hypothesis

Backend luôn trả 409 cho mọi delete request? Hoặc có condition check sai? Cần BE team verify.

### Tác động nghiệp vụ

- Không xóa được bất kỳ HĐ nào (kể cả HĐ test) → DB tích trữ HĐ rác
- Vi phạm BR-DATA-01 soft delete contract
- Silent fail (không error message) → user không biết có chuyện gì

### Evidence

![BUG-004 DELETE 409 silent fail](_smoke/bug-delete-409.png)

Network log:
```
reqid=854 DELETE http://103.172.236.130:3000/api/v1/hop-dong-tu-vans/08514eb5-0f97-44e2-a953-d052f7747fad [409]
```

UI state: Detail page vẫn show HĐ với "Vụ việc liên kết: 0" + button Xóa active.

---

## BUG-FR14-005 — Confirm xóa text mâu thuẫn BR-DATA-01 (Medium)

**Module:** SCR-X3-01 / Confirm dialog xóa
**Màn hình:** Detail HĐ → click `[delete Xóa]`

### Steps to Reproduce

1. Login `cb_nv_tw_01`, vào detail HĐ bất kỳ
2. Click `[delete Xóa]`
3. Đọc text trong confirm dialog

### Actual Behavior

Dialog render:
- Title: `Xóa hợp đồng?`
- Body: **`Hành động này không thể hoàn tác.`**
- Buttons: `[Hủy] [Xóa]`

### Expected per SRS

> SRS BR-DATA-01 (line 477-481):
> "Mọi thao tác xóa đều là **soft delete** (set `is_deleted = 1`). Không xóa vật lý ngoại trừ purge theo policy retention"
>
> Soft delete = bản ghi vẫn còn DB, có thể restore. Text "không thể hoàn tác" gây hiểu lầm cho QTHT/CB NV.

Đề xuất sửa text: `"Hợp đồng sẽ được ẩn khỏi danh sách. Liên hệ QTHT nếu cần khôi phục."`

### Tác động

- User tâm lý lo sợ "mất vĩnh viễn" → bỏ qua thao tác xóa cần thiết
- Nếu tích hợp với feature khôi phục (restore) tương lai → text không nhất quán

---

## BUG-FR14-006 — Filter bar list view thiếu "TVV (searchable)" (Medium)

**Module:** FR-X.3-02 (UC163e) / SCR-X3-01 filter-bar
**Màn hình:** `/hop-dong-tv/danh-sach`

### Steps to Reproduce

1. Login `cb_nv_tw_01`, mở `/hop-dong-tv/danh-sach`
2. Quan sát thanh lọc

### Actual Behavior

Filter bar chỉ render:
- Từ khóa (text)
- Từ ngày (date)
- Đến ngày (date)
- Buttons: [Tìm kiếm] [Xóa bộ lọc]

→ THIẾU dropdown "TVV (searchable)"

### Expected per SRS

> SRS SCR-X3-01 row #3 (line 260):
> "Thanh lọc (UC163e) — form — Full-text: tên HĐ, mã HĐ, bên B. **TVV (searchable)**. Khoảng ngày | change → filter"
>
> SRS FR-X.3-02 Inputs (line 192-198):
> | # | Field | |
> |---|---|---|
> | 1 | keyword | text |
> | 2 | **`tvv_id`** (identifier, FK→TU_VAN_VIEN) | N |
> | 3 | tu_ngay | date |
> | 4 | den_ngay | date |
>
> Acceptance không bắt buộc TVV filter nhưng SCR yêu cầu render dropdown này.

### Tác động

- CB NV không filter HĐ theo TVV cụ thể được → khi DB có nhiều HĐ thuộc nhiều TVV, phải scroll/search keyword thủ công
- Workflow phổ biến: "tìm tất cả HĐ của TVV X" → KHÔNG làm được trên list view chính
- Phải vào TVV detail tab "HĐ tư vấn" để xem theo TVV → tốn thao tác

---

## BUG-FR14-007 — Cột "Tiến độ TT" hiển thị raw `0` thay vì progress bar % (Medium)

**Module:** SCR-X3-01 / Bảng HĐ
**Màn hình:** `/hop-dong-tv/danh-sach` + tab/accordion HĐ embedded

### Steps to Reproduce

1. Login `cb_nv_tw_01`, mở `/hop-dong-tv/danh-sach`
2. Tạo HĐ với GĐ thanh toán 50tr (per BUG-001 steps)
3. Quan sát cột "Tiến độ TT"

### Actual Behavior

Cell render: `0` (StaticText raw)

Không có:
- Progress bar visual
- Suffix `%`
- Tooltip giải thích

### Expected per SRS

> SRS SCR-X3-01 row #4 (line 261):
> "...Tiến độ TT (**progress bar %**)..."
>
> SRS FR-X.3-01 Outputs row #9 (line 143):
> | 9 | tien_do_tt | number | luôn | **progress bar %** |
>
> SRS quy tắc tương tác (line 274):
> "Progress bar thanh toán = SUM(đã thanh toán) / giá trị HĐ * 100%"

### Tác động

- UX kém: user đọc `0` không biết đó là 0% hay 0 đồng hay 0 GĐ
- Khi GĐ ở trạng thái `DA_THANH_TOAN` (chưa làm được do BUG-003), giá trị tiến độ vẫn render plain number → khó scan

---

## Observation (chưa phải bug — pending PO/BA confirm)

### OBS-FR14-A: App vẫn có URL list view HĐ tư vấn dù SRS v2.1 nói "không còn menu riêng"

**SRS v2.1 line 241** ghi: "HD Tu van (UC163) khong con la muc menu rieng. Truy cap tu: (1) Chi tiet Vu viec MH-05.3 -> tab/section 'HD tu van lien ket', (2) Chi tiet TVV MH-04.3 -> tab 'Lich su' -> HD."

App thực tế:
- Sidebar KHÔNG có entry "Hợp đồng tư vấn" ✅ khớp
- NHƯNG URL `/hop-dong-tv/danh-sach` vẫn render full list view + filter + tabs trạng thái + tạo/sửa/xóa
- 2 entry embedded có hoạt động: TVV detail tab "HĐ tư vấn" + VV detail accordion "HĐ tư vấn liên kết"

→ Có thể intentional (giữ URL cho deep link / future re-enable sidebar). Cần PO confirm: nên ẩn URL hay giữ?

### OBS-FR14-B: Spinbutton "Giá trị HĐ" có a11y `valuemax="0"` sai

`<input type="spinbutton" aria-valuemax="0">` nhưng app cho nhập số > 0 (verify với 100tr OK). A11y label sai cho screen readers nhưng không block functionality.

### OBS-FR14-C: Session timeout < 2 phút

Trong quá trình smoke, app redirect `/login` 2 lần sau ~1-2 phút inactive (giữa các search action). Có thể cross-cutting (FR-II-CROSS-01 SLA job) — đã ghi nhận nhưng không thuộc scope FR-14.

---

## Withdrawn (false positive sau verify)

(Không có — tất cả 7 bug đều confirmed theo SRS local. Không cross-verify được NotebookLM do MCP browser conflict, nhưng SRS local = source of truth tương đương.)

---

## Smoke test status summary

| Phase | Status | Note |
|---|---|---|
| P0 — Seed verify | ✅ DONE | 11 TVV `DANG_HOAT_DONG`, 100 VV — đủ data, không cần seed thêm |
| P1 — Discovery entry | ✅ DONE | 3 entry: list view URL `/hop-dong-tv/danh-sach`, TVV detail tab, VV detail accordion |
| P2 — UI Inventory | ✅ DONE | Toolbar/filter/table/form đầy đủ uid map. Phát hiện thiếu field form |
| P3 — Smoke CRUD | ⚠️ PARTIAL | Create OK + Update OK + Delete FAIL (409). Tìm thấy 4 Critical bug |
| P4 — Search/Filter | ⚠️ PARTIAL | Keyword OK (SMK14 match, ZZZ empty). Không test được tab filter (session expire). Filter TVV thiếu (BUG-006) |
| P5 — Sub-tabs | ⚠️ PARTIAL | Mốc + GĐ verified (BUG-003). Accordion VV liên kết + Nhật ký KHÔNG tồn tại trong form (BUG-002) |
| P6 — Auth | ✅ INDIRECT | Session expire → redirect /login đúng. Không test direct URL khi unauth (out of scope smoke) |

**Kết luận:** Module FR-14 ở **Phase 1 hiện tại KHÔNG sẵn sàng cho test chi tiết** — cần BE team fix 4 Critical bug (timezone shift, thiếu fields form, thiếu trạng thái Mốc/GĐ, DELETE 409) trước khi viết test case detail.

**Account dùng để repro:** `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (fixed)
**App URL:** `http://103.172.236.130:3000`
**HĐ smoke đã tạo:** `HDTV-20260503-0001` (uuid `08514eb5-0f97-44e2-a953-d052f7747fad`) — không xóa được do BUG-004
