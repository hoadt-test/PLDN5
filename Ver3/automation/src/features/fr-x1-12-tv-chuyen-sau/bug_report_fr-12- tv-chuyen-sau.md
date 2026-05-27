# Bug Report — FR-12 / FR-X.1 (Quản lý Nội dung Tư vấn Chuyên sâu — TVCS)

**Phase:** Smoke test (Chrome DevTools MCP)
**Ngày test:** 2026-05-03
**Tester:** QA Automation
**Account dùng:** `cb_nv_tw_01` / `Secret@123` / OTP=`666666` (Cục Bổ trợ tư pháp — TW, scope toàn quốc)
**SRS source:** `input/srs/srs-v3/srs-fr-12-tv-chuyen-sau.md`
**Cross-verify:** NotebookLM notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` query 2026-05-03 — tất cả 6 bug đều CONFIRMED theo SCR-X1-02 row #4/#5/#6/#9 + Inputs FR-X.1-01
**App URL:** `http://103.172.236.130:3000`
**Module URL:** `/tv-chuyen-sau/danh-sach` + `/tv-chuyen-sau/{id}` + `/tv-chuyen-sau/tao-moi`
**Rule:** SF (Spec-Faithful) + BR (Bug-Routed)

---

## Tóm tắt

| ID | Severity | Module | Title |
|---|---|---|---|
| BUG-FR12-001 | **Critical** | FR-X.1-01 / SCR-X1-02 row #9 | SCR-X1-02 chi tiết TVCS không có thanh hành động — mọi action SM-TVCS bị block (PHAN_CONG không có [Hủy yêu cầu], CG không có [Chấp nhận]/[Từ chối]) |
| BUG-FR12-002 | **High** | FR-X.1-06 / SCR-X1-02 row #6 | Tab "Tư liệu pháp luật" trống hoàn toàn — thiếu nút [+ Thêm tư liệu] + thiếu bảng tư liệu, không thể CRUD tư liệu PL từ UI |
| BUG-FR12-003 | **High** | FR-X.1-01 / SCR-X1-02 row #4 | Form Tạo mới TVCS thiếu field "Ngày tư vấn" (SRS bắt buộc Y), user không thể nhập ngày tư vấn khi tạo |
| BUG-FR12-004 | **Medium** | FR-X.1-01 / SCR-X1-02 row #5 | Field "Nội dung tư vấn" dùng plain textarea thay vì Rich Text Editor (SRS yêu cầu RTE, max 50KB) |
| BUG-FR12-005 | **Medium** | FR-X.1-01 / Inputs #3 | Field "Chuyên gia" trong form Tạo mới render là optional ("tùy chọn"), SRS quy định Y bắt buộc |
| BUG-FR12-006 | **Medium** | FR-X.1-01 / SCR-X1-02 row #9 | Form Tạo mới (state TIEP_NHAN initial) chỉ render 2 nút [Hủy] [Lưu], thiếu nút [Phân công CG ->] mà SRS quy định |

**Khả thi smoke:** D4 (DN ≥6), D5 (Chuyên gia ≥6), D6 (Lĩnh vực 6: Đất đai/Sở hữu trí tuệ/Thuế/Lao động/Hợp đồng/Doanh nghiệp), D7 (6 record TVCS toàn state PHAN_CONG). Không cần seed thêm.
**Skip:** FR-X.1-03/05/07 (API inbound từ Cổng PLQG — không có UI), D9 đánh giá CL (cần API endpoint admin).

---

## BUG-FR12-001 — SCR-X1-02 không có thanh hành động (Critical)

**Module:** FR-X.1-01 (UC147) — Quản lý nội dung TVCS
**Màn hình:** SCR-X1-02 → mở chi tiết TVCS bất kỳ
**URL repro:** `http://103.172.236.130:3000/tv-chuyen-sau/af8d7b3f-1791-471e-b041-65a06972e4e8`

### Steps to Reproduce

1. Login `cb_nv_tw_01` (Secret@123, OTP=666666)
2. Click sidebar `Quản lý tư vấn` → `Tư vấn chuyên sâu`
3. Click nút `edit` trên hàng đầu (TVCS-20260501-0006, state `Phân công`)
4. Cuộn xuống cuối trang xem action-bar

### Actual Behavior

Trang chi tiết render đầy đủ:
- Heading `TVCS-20260501-0006` + badge `Phân công`
- Stepper SM-TVCS 6 bước
- 5 accordion: Thông tin cơ bản / Nội dung tư vấn / Tư liệu pháp luật / Đánh giá chất lượng / Nhật ký

Nhưng main area **CHỈ có 1 button:** `[arrow-left Quay lại danh sách]`. **KHÔNG có bất kỳ action button nào** ở action-bar fixed — không [Hủy yêu cầu], không [Sửa], không [Phân công], không gì khác.

→ Test cùng record với mọi vai trò CB NV TW đều cho cùng kết quả zero action. State machine SM-TVCS không thể chuyển đổi qua UI:
- CB NV không thể Hủy yêu cầu
- CG không thể Chấp nhận/Từ chối phân công
- CB NV không thể Sửa thông tin
- CB NV không thể Trình phê duyệt
- CB Phê duyệt không thể Phê duyệt/Từ chối

### Expected Behavior (per SRS + NotebookLM)

> **SRS SCR-X1-02 row #9 (Thanh hành động cố định):**
> - **TIEP_NHAN:** `[Hủy] [Lưu] [Phân công CG ->]`
> - **PHAN_CONG:** `[Hủy yêu cầu]` + (CG được phân công: `[Chấp nhận] [Từ chối]`)
> - **DANG_TU_VAN:** `[Hủy] [Lưu]`
> - **HOAN_THANH:** `[Trình phê duyệt]`
> - **CHO_PHE_DUYET:** `[Phê duyệt] [Từ chối]` (CB Phê duyệt cùng cấp)
> - **DA_DUYET:** Read-only
>
> **NotebookLM 2026-05-03:** "Tại thành phần số 9 (Thanh hành động cố định) của màn hình SCR-X1-02, các nút action sẽ thay đổi linh hoạt theo trạng thái và vai trò"

Với record state `PHAN_CONG`, action-bar BẮT BUỘC phải có ít nhất nút `[Hủy yêu cầu]` cho CB NV TW.

### Evidence

![BUG-001 Detail page no action bar](_smoke/bug-001-detail-no-action-bar.png)

**Impact:** State machine SM-TVCS broken hoàn toàn — không thể vận hành quy trình tư vấn chuyên sâu qua UI. Chặn toàn bộ FR-X.1-01.

---

## BUG-FR12-002 — Tab Tư liệu PL thiếu nút [+ Thêm tư liệu] + thiếu bảng (High)

**Module:** FR-X.1-06 (UC152) — Quản lý tư liệu pháp lý vụ việc
**Màn hình:** SCR-X1-02 → Accordion "Tư liệu pháp luật"

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở chi tiết TVCS bất kỳ (vd TVCS-20260501-0006)
3. Click expand accordion "Tư liệu pháp luật"

### Actual Behavior

Accordion chỉ render text empty: **"Chưa có tư liệu pháp luật đính kèm."**

KHÔNG có:
- Nút `[+ Thêm tư liệu]` để CRUD
- Bảng tư liệu cột (Tên / Loại / Trạng thái / Số file / Hành động)
- Nút `[Công khai lên Cổng PLQG]`

→ Người dùng KHÔNG thể tạo tư liệu PL liên kết với vụ việc tư vấn → FR-X.1-06 (UC152) hoàn toàn không khả dụng từ UI.

### Expected Behavior (per SRS + NotebookLM)

> **SRS SCR-X1-02 row #6 (Accordion Tư liệu PL liên kết UC152):**
> "Bảng tư liệu: Tên / Loại / Trạng thái / Số file / Hành động. Nút **[+ Thêm tư liệu]** (inline trong tab này)"
>
> **SRS Quy tắc tương tác:** "Tư liệu PL (gộp từ MH-12.7): tab "Tư liệu PL" trong accordion. CRUD tư liệu inline. Nút [Công khai lên Cổng PLQG] khi NHAP + >= 1 file"
>
> **NotebookLM 2026-05-03:** "Có. Theo thiết kế tại Accordion: Tư liệu PL liên kết (UC152), vùng này hiển thị bảng danh sách tư liệu và có chứa nút [+ Thêm tư liệu] thao tác dạng inline ngay bên trong tab này"

Accordion phải có:
1. Bảng tư liệu (kể cả khi trống thì là empty state với header bảng)
2. Nút `[+ Thêm tư liệu]` inline để tạo mới
3. Khi tư liệu ở state NHAP và có ≥ 1 file: nút `[Công khai lên Cổng PLQG]`

### Evidence

Snapshot accordion chỉ có 1 StaticText "Chưa có tư liệu pháp luật đính kèm." — không có button nào theo sau.

**Impact:** FR-X.1-06 (UC152) không vận hành được. Vô hiệu hoá luồng công khai tư liệu lên Cổng PLQG (BR-FLOW-07).

---

## BUG-FR12-003 — Form Tạo mới thiếu field Ngày tư vấn (High)

**Module:** FR-X.1-01 (UC147) — Quản lý nội dung TVCS, mode Tạo mới
**Màn hình:** SCR-X1-02 form mode (`/tv-chuyen-sau/tao-moi`)

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/tv-chuyen-sau/danh-sach`
3. Click nút `[plus Tạo mới]`
4. Quan sát các field trong form

### Actual Behavior

Form render 7 field:
- *Doanh nghiệp (combobox required)
- *Lĩnh vực pháp lý (combobox required)
- Chuyên gia (tùy chọn) (combobox optional)
- Hình thức tư vấn (mặc định "Hồ sơ")
- *Nội dung tư vấn (textarea required)
- Tóm tắt (textarea, max 500)
- Ghi chú (textarea)

→ **KHÔNG có field "Ngày tư vấn" (date picker)**. User không thể nhập ngày tư vấn khi tạo TVCS. Click "Lưu" trống → app validate 3 field {DN, Lĩnh vực, Nội dung} nhưng không validate ngày tư vấn vì field thiếu.

### Expected Behavior (per SRS + NotebookLM)

> **SRS FR-X.1-01 Inputs #8:** `ngay_tu_van | date | **Y (bắt buộc)**`
>
> **SRS SCR-X1-02 row #4 (Accordion Thông tin cơ bản):** "Ngày tư vấn (date, **bắt buộc**)"
>
> **NotebookLM 2026-05-03:** "Trường Ngày tư vấn (`ngay_tu_van`) là trường bắt buộc nhập (Y)"

Form Tạo mới phải có:
- Date picker `Ngày tư vấn` với rule bắt buộc
- Validation `ERR-TVCS-XX: "Ngày tư vấn là bắt buộc"` khi submit trống

**Impact:** TVCS bản ghi mới luôn có `ngay_tu_van = NULL` → list page hiển thị "—" ở cột "Ngày bắt đầu" cho tất cả 6 record hiện có, vi phạm BR-DATA của entity.

---

## BUG-FR12-004 — Nội dung tư vấn dùng plain textarea thay vì Rich Text Editor (Medium)

**Module:** FR-X.1-01 (UC147) — Quản lý nội dung TVCS
**Màn hình:** SCR-X1-02 form mode `/tv-chuyen-sau/tao-moi` → Accordion "Nội dung tư vấn"

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/tv-chuyen-sau/tao-moi`
3. Inspect element field "Nội dung tư vấn"

### Actual Behavior

Field render là **plain `<textarea multiline>`** standard, không có:
- Toolbar formatting (bold/italic/underline/list/heading/link)
- Hỗ trợ rich content (table/image/code block)
- Counter chỉ định limit 50KB
- Indicator size đang dùng vs giới hạn

→ User chỉ có thể nhập plain text. Mất khả năng định dạng nội dung tư vấn pháp lý chuyên sâu (vốn cần liệt kê, tham chiếu điều khoản, format trích dẫn luật).

### Expected Behavior (per SRS + NotebookLM)

> **SRS SCR-X1-02 row #5 (Accordion Nội dung tư vấn):** "Nội dung TV chi tiết (**Rich Text Editor**, bắt buộc, **max 50KB**) / Tóm tắt (textarea, max 500)"
>
> **SRS FR-X.1-01 Inputs #5:** `noi_dung_tu_van | text (long) | Y | Không rỗng, max 50KB`
>
> **NotebookLM 2026-05-03:** "Trường Nội dung tư vấn (chi tiết) bắt buộc sử dụng Rich Text Editor với giới hạn tối đa 50KB. (Lưu ý thêm: đi kèm với nó là trường Tóm tắt sẽ dùng textarea thường với giới hạn 500 ký tự)"

Field phải:
1. Render là Rich Text Editor (Quill / TipTap / Slate)
2. Có toolbar formatting cơ bản
3. Counter byte-size, cảnh báo khi sắp đạt 50KB
4. Save HTML/Markdown sang DB

**Impact:** Nội dung tư vấn mất tính chuyên nghiệp, khó đọc khi xem chi tiết (current detail page render plain text trong `<StaticText>`).

---

## BUG-FR12-005 — Field Chuyên gia render là optional thay vì bắt buộc (Medium)

**Module:** FR-X.1-01 (UC147) — Quản lý nội dung TVCS
**Màn hình:** SCR-X1-02 form `/tv-chuyen-sau/tao-moi` → Accordion "Thông tin cơ bản"

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/tv-chuyen-sau/tao-moi`
3. Inspect label field thứ 3 (Chuyên gia)
4. Click `[Lưu]` với DN + Lĩnh vực + Nội dung điền nhưng để trống Chuyên gia

### Actual Behavior

- Label render: **"Chuyên gia (tùy chọn)"**
- Placeholder: "Có thể phân công sau..."
- Combobox không có dấu `*` required indicator
- Submit form không có Chuyên gia → app **không báo lỗi** → tạo bản ghi với `chuyen_gia_id = NULL`

→ Đây là lý do 6 record hiện có có thể đã được tạo mà thiếu Chuyên gia ban đầu, sau đó phân công riêng. Nhưng không khớp SRS Inputs.

### Expected Behavior (per SRS + NotebookLM)

> **SRS FR-X.1-01 Inputs #3:** `chuyen_gia_id | identifier | **Y (bắt buộc)** | FK -> TU_VAN_VIEN, phải đang hoạt động`
>
> **SRS SCR-X1-02 row #4:** "Chuyên gia (dropdown searchable WHERE hoạt động, **bắt buộc** — khi chọn hiện chuyên môn, SĐT, email)"
>
> **NotebookLM 2026-05-03:** "Trường Chuyên gia (`chuyen_gia_id`) cũng là một trường bắt buộc (Y). Theo thiết kế, đây là dropdown cho phép tìm kiếm các chuyên gia đang hoạt động trên hệ thống"

Field phải:
1. Label `Chuyên gia *` (required marker)
2. Combobox required, không cho submit nếu trống
3. Validation `ERR-TVCS-02 "Chuyên gia không hợp lệ hoặc đã ngừng hoạt động"` khi rỗng/inactive

**Note:** Nếu PO thật sự muốn cho phép tạo TVCS không cần chỉ định CG ngay (rồi phân công sau) thì cần update SRS để app khớp — hiện tại spec rõ ràng là `Y`.

---

## BUG-FR12-006 — Form Tạo mới thiếu nút [Phân công CG ->] (Medium)

**Module:** FR-X.1-01 (UC147) — Quản lý nội dung TVCS, action-bar
**Màn hình:** SCR-X1-02 form `/tv-chuyen-sau/tao-moi`

### Steps to Reproduce

1. Login `cb_nv_tw_01`
2. Mở `/tv-chuyen-sau/tao-moi`
3. Quan sát footer của form

### Actual Behavior

Footer render **chỉ 2 nút:**
- `[Hủy]`
- `[Lưu]`

→ Không có nút `[Phân công CG ->]` để vừa tạo vừa chuyển sang luồng phân công ngay.

### Expected Behavior (per SRS + NotebookLM)

> **SRS SCR-X1-02 row #9 (Thanh hành động cố định):**
> "TIEP_NHAN: `[Hủy] [Lưu] [Phân công CG ->]`"
>
> Vì record vừa tạo mới mặc định ở state TIEP_NHAN, action-bar phải có **3 nút**:
> - `[Hủy]` — quay về list không lưu
> - `[Lưu]` — lưu ở state TIEP_NHAN, ở lại form
> - `[Phân công CG ->]` — lưu + mở modal Phân công Chuyên gia + chuyển state PHAN_CONG
>
> **NotebookLM 2026-05-03:** "**TIEP_NHAN:** Hiển thị các nút **[Hủy]**, **[Lưu]**, **[Phân công CG ->]**"

Footer phải đủ 3 nút để cover cả 2 use case (lưu nháp ở TIEP_NHAN vs lưu + phân công ngay).

**Impact:** User phải làm 2 bước rời (1) Lưu form, (2) mở chi tiết, (3) tìm nút Phân công thay vì làm 1 bước. Liên đới với BUG-FR12-001 (chi tiết không có button), user không thể bao giờ chuyển state nếu chỉ có nút Lưu.

---

## Observations (chờ PO/BA xác nhận, không phải bug)

| ID | Module | Mô tả |
|---|---|---|
| OBS-FR12-01 | SCR-X1-01 row #3 | App render **4 tab** (Tất cả / Mới tiếp nhận / Đang xử lý / Hoàn tất) thay vì SRS quy định **3 tab** (Chờ xử lý / Đang tư vấn / Hoàn thành). API mapping đã verify CORRECT (Mới tiếp nhận → `?trangThai=TIEP_NHAN,PHAN_CONG`, Đang xử lý → `DANG_TU_VAN,HOAN_THANH,CHO_PHE_DUYET`, Hoàn tất → `DA_DUYET,HUY`) → chỉ là naming inconsistency, không phải behavior bug. |
| OBS-FR12-02 | SCR-X1-02 form Inputs | App có thêm field "Hình thức tư vấn" (HO_SO default) — không có trong SRS Inputs FR-X.1-01. Có thể đã được PO duyệt nhưng spec chưa update. |
| OBS-FR12-03 | SCR-X1-01 row #10 | Cột "Thao tác" trong list table chỉ có 1 nút `edit`. SRS quy định "Hành động (Xem / Sửa / Phân công CG / Hủy)" — 4 action. Liên đới BUG-FR12-001 (UI không cho thao tác sâu). |

---

## Smoke summary

| Phase | Item | Status |
|---|---|:-:|
| P0 — Recon | Login `cb_nv_tw_01` (OTP=666666) → URL `/tv-chuyen-sau/danh-sach` | ✅ |
| P0 — Seed | D4 DN (≥6) / D5 CG (≥6) / D6 Lĩnh vực (6) / D7 TVCS (6 record PHAN_CONG) | ✅ Đủ smoke |
| P1 — SCR-X1-01 | Filter dropdown Trạng thái render đủ 7 state SM-TVCS | ✅ |
| P1 — SCR-X1-01 | Tab Tất cả / Mới tiếp nhận / Đang xử lý / Hoàn tất → URL update + table refresh | ✅ |
| P1 — SCR-X1-01 | Filter Trạng thái = TIEP_NHAN → 0 record (correct) | ✅ |
| P1 — SCR-X1-01 | Filter Xóa bộ lọc → reset về 6 record | ✅ |
| P2 — SCR-X1-02 chi tiết | 5 accordion render + stepper SM-TVCS 6 bước | ✅ |
| P2 — SCR-X1-02 chi tiết | Action-bar theo state PHAN_CONG | ❌ **BUG-001** |
| P2 — SCR-X1-02 chi tiết | Tab Tư liệu PL CRUD | ❌ **BUG-002** |
| P3 — SCR-X1-02 form | Form Tạo mới render 7 field | ⚠️ Thiếu Ngày TV |
| P3 — SCR-X1-02 form | Field Ngày tư vấn | ❌ **BUG-003** |
| P3 — SCR-X1-02 form | Rich Text Editor cho Nội dung TV | ❌ **BUG-004** |
| P3 — SCR-X1-02 form | Chuyên gia required | ❌ **BUG-005** |
| P3 — SCR-X1-02 form | Action-bar 3 nút TIEP_NHAN | ❌ **BUG-006** |
| P3 — SCR-X1-02 form | Validation 3 field bắt buộc (DN/Lĩnh vực/Nội dung) | ✅ |
| P5 — Network | 0 lỗi 5xx, 1 lỗi 401 trên auth/refresh init (normal) | ✅ |

**Acceptance smoke:** 6 bug confirmed (1 Critical + 2 High + 3 Medium). 0 bug withdrawn sau verify NotebookLM. State machine SM-TVCS bị block hoàn toàn ở UI (BUG-001) là blocker chính.
