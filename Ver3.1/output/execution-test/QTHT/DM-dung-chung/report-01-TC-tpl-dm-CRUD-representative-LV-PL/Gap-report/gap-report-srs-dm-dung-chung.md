# Gap Report — DM dùng chung (Phase B W1.3 / B1)

**Ngày:** 2026-05-09
**Module:** QTHT / DM dùng chung / FR-VIII-01
**Source:** TC file `01-TC-tpl-dm-CRUD-representative-LV-PL.md` smoke pass

## SPEC-CLARIFY entries (chờ BA)

### SPEC-CLARIFY-DM-NEW-03 — Export Excel có expose ở SCR-VIII-01?

**Câu hỏi:** SCR-VIII-01 layout spec (SRS line 1454-1463) mô tả toolbar gồm [+ Thêm mới] + ô search, KHÔNG đề cập Export Excel. Nhưng UI có nút "Xuất Excel". BA cho biết:
- (a) BR-DATA-06 (Export Excel) ÁP DỤNG cho SCR-VIII-01 → cập nhật SRS line 1456 thêm nút "Xuất Excel" vào toolbar; hoặc
- (b) BR-DATA-06 KHÔNG áp dụng cho per-DM management → UI nên ẩn nút "Xuất Excel" (đây là bug).

**TC chịu ảnh hưởng:** TC-LV-UI-01 (negative check fail), 02-TC-smoke-11-dm-chuan tương tự.

### SPEC-CLARIFY-DM-NEW-04 — TPL-DM-CRUD có nên include `danh_muc_cha_id` không?

**Câu hỏi:** Entity DANH_MUC §3.4.3.39 row 7 có `danh_muc_cha_id` self-ref FK. Nhưng TPL-DM-CRUD inputs chung (line 70-76) chỉ liệt kê 5 fields, KHÔNG có `danh_muc_cha_id`. UI render theo DDL có combobox "Danh mục cha".

BA cho biết:
- (a) Field `danh_muc_cha_id` chỉ áp dụng cho UC103 Cơ quan đơn vị (cây 2-tầng), KHÔNG cho 11 DM khác → TPL-DM-CRUD đúng, FE phải conditional ẩn cho LV PL/Loại HT/...; hoặc
- (b) `danh_muc_cha_id` là field optional chung cho tất cả DM (vd nhóm hierarchy LV PL: Thuế > Thuế TNDN/Thuế TNCN) → TPL-DM-CRUD cần update line 70-76 thêm field; UI giữ nguyên.

**TC chịu ảnh hưởng:** TC-LV-UI-01 modal 6 fields check, file 03-TC-co-quan-don-vi.

### SPEC-CLARIFY-DM-NEW-05 — Kiểu `trang_thai`: boolean hay text enum?

**Câu hỏi:** Mâu thuẫn nội bộ SRS:
- TPL-DM-CRUD line 76: `trang_thai boolean Y, 1=Hoạt động, 0=Không hoạt động`
- SCR-VIII-01 line 1462+1468: "toggle" UI control
- DDL §3.4.3.39 row 8: `trang_thai text Y CHECK IN ('KICH_HOAT','VO_HIEU_HOA') 'KICH_HOAT'`

UI render theo DDL (radio "Kích hoạt/Vô hiệu hóa").

BA quyết định: 
- (a) Align với DDL → cập nhật TPL-DM-CRUD line 76 + SCR line 1462 thành text enum + radio; hoặc
- (b) Align với template/SCR → đổi DDL về boolean + UI render toggle ON/OFF.

**TC chịu ảnh hưởng:** TC-LV-UI-01, TC-LV-016, TC-LV-042/043 (toggle inline), tất cả file 02-10.

---

## Existing SPEC-CLARIFY từ Phase A (re-check sau Phase B)

| ID | Status | Note |
|---|---|---|
| SPEC-CLARIFY-DM-01 | Pending | Empty state text exact — chưa observe Phase B (TC-LV-007) |
| SPEC-CLARIFY-DM-13 | Pending | Mã có khoảng trắng — chưa test (TC-LV-017) |
| SPEC-CLARIFY-DM-20 | Pending | Whitespace leading/trailing — chưa test edge (TC-LV-EDGE-003) |
| SPEC-CLARIFY-DM-21 | Pending | Soft-delete + re-create cùng mã — chưa test (TC-LV-EDGE-004) |
| SPEC-CLARIFY-DM-28 | Pending | Concurrent edit strategy — chưa test (TC-LV-026) |

## Bug bị loại (case ❌ "đúng spec" trong reasoning)

KHÔNG có. Tất cả 6 finding (3 BUG + 3 OBS) đều passed verify 2-source. 3 OBS chuyển GAP chờ BA, không loại.
