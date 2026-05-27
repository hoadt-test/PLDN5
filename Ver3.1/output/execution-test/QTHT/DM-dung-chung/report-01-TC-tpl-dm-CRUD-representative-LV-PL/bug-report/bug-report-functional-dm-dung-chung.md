# Bug Report — DM dùng chung (Phase B W1.3 / B1)

**Ngày:** 2026-05-09
**Module:** QTHT / DM dùng chung / FR-VIII-01 / UC99 LV PL
**TC file source:** `01-TC-tpl-dm-CRUD-representative-LV-PL.md`
**Verify policy:** 2-source (SRS local + NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264) trước khi log

| Status | Count |
|---|---|
| VALID | 3 |
| GAP (BA clarify) | 3 |

---

## BUG-DM-001 — Backend whitelist enum cho field `ma` LINH_VUC_PL [VALID, Critical]

**TC:** TC-LV-009 (Happy CREATE)
**Severity:** Critical (chặn toàn bộ CREATE chức năng quản lý DM)
**Reproduce:**
1. Login `qtht_01`
2. Vào `/quan-tri/danh-muc/LINH_VUC_PL`
3. Click [+ Thêm mới]
4. Fill `ma="THUE_TEST"`, `ten="Thuế test"`, `mo_ta="Test"` → [Đồng ý]

**Expected:** DB insert + toast "Thêm thành công" (theo TPL-DM-CRUD CREATE processing).

**Actual:** POST `/api/v1/danh-muc` trả **HTTP 422** + error message:
> "Mã 'THUE_TEST' không hợp lệ cho loại danh mục 'LINH_VUC_PL'. Chỉ chấp nhận: THUE, LAO_DONG, DAT_DAI, DAN_SU, THUONG_MAI, HINH_SU, HANH_CHINH, SHTT, DOANH_NGHIEP, DAU_TU."

**Spec verify (2-source):**
- **SRS local** `input/srs-v3/srs-fr-10-quan-tri-v3.1.md`:
  - Line 72 (TPL-DM-CRUD inputs chung): `| 1 | ma | text | Y | Duy nhất trong loại, max 20 ký tự | — | user input |` — chỉ unique + length
  - Line 185 (FR-VIII-01 inputs riêng): `| 1 | ma | text | Y | VD: THUE, LAO_DONG | — | user input |` — "VD" = ví dụ
  - Line 204: "Seed Data: Thuế, Lao động, Đất đai..." — initial data, không enum
  - Line 151 ERR-DM-01 chỉ định format error: "Mã '{ma}' đã tồn tại trong danh mục {loai}" (duplicate, không phải invalid enum)
- **NotebookLM 4dd0675e:** Xác nhận trực tiếp:
  > "Trường `ma` không phải là whitelist enum, mà là dạng nhập liệu tự do (freeform user input). Hệ thống hoàn toàn cho phép QTHT thêm mới các mã khác (như 'THUE_TEST'). Hệ thống chỉ validate tính duy nhất và độ dài (≤ 20 ký tự)."
- **Entity DDL** §3.4.3.39 row 3: `ma text Y UNIQUE per loai_danh_muc` — DB constraint chỉ UNIQUE, không CHECK enum

**Tác động:** Toàn bộ chức năng "Thêm mới danh mục" (UC99 + 12 UC tương tự dùng TPL-DM-CRUD) bị block. Mỗi LV PL/LH HT/Loại DN/Tình trạng VV/... đều có whitelist enum hardcoded.

**Đề xuất fix:** Bỏ check enum hardcoded; chỉ giữ check unique per loai_danh_muc + max 20 ký tự + non-empty + sanitize. Error message duplicate dùng đúng ERR-DM-01 SRS line 151.

**Status:** VALID — 2 source xác nhận sai spec.

---

## BUG-DM-002 — Edit modal disable field `ma` không cho sửa [VALID, High]

**TC:** TC-LV-019 sub-finding
**Severity:** High (chặn UPDATE đổi mã, vi phạm SRS TPL-DM-CRUD)
**Reproduce:**
1. Login `qtht_01`
2. `/quan-tri/danh-muc/LINH_VUC_PL`
3. Click "Sửa" trên dòng bất kỳ (vd THUE)
4. Quan sát field "Mã" trong modal Edit

**Actual:** Field "Mã" có attribute `disabled` — KHÔNG cho user sửa. Snapshot uid=8_6: `textbox "* Mã" disableable disabled value="THUE"`.

**Expected:** Field "Mã" editable. Validate qua TPL-DM-CRUD UPDATE step 4 (loại trừ chính mình khi check unique).

**Spec verify (2-source):**
- SRS local line 107 (TPL-DM-CRUD UPDATE processing):
  > "4 | Kiểm tra không trùng mã (nếu đổi mã): loại trừ chính mình"
  → Wording "**nếu đổi mã**" implies user CAN change `ma`.
- NotebookLM xác nhận same template — không có bất cứ điều khoản nào nói `ma` immutable sau create.

**Quan hệ:** Cùng root cause với BUG-DM-001 (backend treat `ma` enum-locked → frontend disable edit để tránh user submit invalid value).

**Đề xuất fix:** Sau khi BUG-DM-001 fix (bỏ whitelist enum), enable field `ma` trong Edit modal.

**Status:** VALID.

---

## BUG-DM-003 — DELETE endpoint trả 500 generic error thay vì 422 + ERR-DM-03 [VALID, High]

**TC:** TC-LV-027 (Happy soft delete) + TC-LV-028 (Reject FK)
**Severity:** High (chặn toàn bộ soft delete + error handling không tuân spec)
**Reproduce:**
1. Login `qtht_01`
2. `/quan-tri/danh-muc/LINH_VUC_PL`
3. Click "Xóa" trên DAU_TU → confirm "Xóa"

**Actual:** DELETE `/api/v1/danh-muc/{id}` trả **HTTP 500** + toast generic:
> "Lỗi hệ thống, vui lòng thử lại sau." + "Không thể xóa danh mục"

**Expected (per SRS):**
- Nếu record có FK reference (HOI_DAP/VU_VIEC/TVV/CAU_HINH_PHAN_CONG/KHO_CAU_HOI) → 422 + ERR-DM-03 nguyên văn "Không thể xóa. Danh mục đang được sử dụng bởi {N} bản ghi {entity}" (SRS line 153)
- Nếu không FK → 200 + soft delete + audit log + list refresh ẩn record

**Spec verify (2-source):**
- SRS local line 112-121 (TPL-DM-CRUD DELETE processing): bước 3 "Kiểm tra ràng buộc tham chiếu: nếu có entity khác đang tham chiếu → từ chối"; bước 4 "Đánh dấu bản ghi là đã xóa (soft delete)"
- SRS line 153 ERR-DM-03 format: "Không thể xóa. Danh mục đang được sử dụng bởi {N} bản ghi {entity}"
- NotebookLM: same — không có scenario 500 hợp lệ

**Tác động:** Chức năng Xóa hoàn toàn không hoạt động — cả happy path lẫn reject FK đều trả 500.

**Đề xuất fix:** 
- BE: catch FK constraint exception → trả 422 + ERR-DM-03 với entity count. Bug 500 có thể là unhandled exception trong query đếm FK references.
- FE: cải thiện error display (đọc body lỗi từ BE thay vì hiển thị generic)

**Status:** VALID.

---

## OBS-DM-001 — Toolbar có nút "Xuất Excel" [GAP — chờ BA]

**TC:** TC-LV-UI-01 negative check
**Severity:** Medium
**Mô tả:** UI có nút "Xuất Excel" trên toolbar (uid=4_59).
**TC negative check:** "**KHÔNG có**: nút Xóa hàng loạt, **nút Export Excel** (BR-DATA-06 không expose ở SCR-VIII-01)"

**Spec verify (2-source):**
- SRS local SCR-VIII-01 spec (line 1454-1463) mô tả layout: breadcrumb + sub-tab + toolbar (Thêm mới + Search) + table 6 cột — KHÔNG mention Export Excel
- BR-DATA-06 = "Export Excel cap 10K rows" exists in SRS as common rule — nhưng SCR-VIII-01 không expose
- NotebookLM (chưa query riêng): TC quote nguyên SRS layout → consistent

**Status:** GAP — BA xác nhận:
- (a) BR-DATA-06 áp dụng SCR-VIII-01 (TC sai, UI đúng) → withdraw
- (b) SCR-VIII-01 không expose Export Excel (UI thừa, đây là bug)

→ Cross-ref `gap-report-srs-dm-dung-chung.md` SPEC-CLARIFY-DM-NEW-03.

---

## OBS-DM-002 — Modal có thêm field "Danh mục cha" [GAP — chờ BA]

**TC:** TC-LV-UI-01 modal 6 fields check
**Severity:** Low (extra UX, không phá nghiệp vụ)
**Mô tả:** Modal Thêm mới có field "Danh mục cha" combobox (uid=5_18) không có trong TPL-DM-CRUD inputs (line 70-76 chỉ liệt kê 5 fields).

**Spec verify (2-source):**
- TPL-DM-CRUD inputs (line 70-76): chỉ ma/ten/mo_ta/thu_tu/trang_thai (5 fields)
- Entity DDL §3.4.3.39 row 7: `danh_muc_cha_id identifier N FK → DANH_MUC(id)` — DDL có support self-ref
- NotebookLM: "DM cha (self-ref)" — DDL cho phép parent-child

**Conflict:** TPL-DM-CRUD không liệt kê `danh_muc_cha_id` nhưng DDL có. UI render theo DDL.

**Status:** GAP → SPEC-CLARIFY-DM-NEW-04 (BA cập nhật TPL-DM-CRUD inputs để bao gồm danh_muc_cha_id).

---

## OBS-DM-003 — Trạng thái dùng radio thay vì toggle [GAP — chờ BA]

**TC:** TC-LV-UI-01 + TC-LV-016
**Severity:** Low
**Mô tả:** Field Trạng thái render là radio "Kích hoạt / Vô hiệu hóa" (2 options) thay vì toggle ON/OFF.

**Spec verify (2-source):**
- TPL-DM-CRUD line 76: `trang_thai | boolean | Y | 1 = Hoạt động, 0 = Không hoạt động | 1 | user input` — boolean
- SCR-VIII-01 line 1462: cột Trạng thái "(toggle)"; line 1468 modal field "Trạng thái (toggle default ON)"
- DDL §3.4.3.39 row 8: `trang_thai text Y CHECK IN ('KICH_HOAT','VO_HIEU_HOA') 'KICH_HOAT'` — text enum, **không phải boolean**

**Conflict nội bộ SRS:** TPL-DM-CRUD/SCR nói boolean toggle, DDL nói text enum 2 giá trị. UI render theo DDL (radio).

**Status:** GAP → SPEC-CLARIFY-DM-NEW-05 (BA quyết định: align TPL-DM-CRUD với DDL hoặc đổi DDL về boolean).
