# Bug Report — FR-14 / Liên kết Vụ việc (file 04)

**Run date**: 2026-05-11  
**Verification**: NotebookLM 4dd0675e (queried 2026-05-11) + SRS local.

---

## VALID

### BUG-LVV-001 [Critical] — UI thiếu Accordion "Vụ việc liên kết" + nút [+ Liên kết VV]

**Severity**: Critical (block toàn bộ UC link/unlink VV)  
**TC ref**: TC-LVV-001..025 (toàn bộ 11 TC trong file 04)  
**Observation**:  
- Modal `Tạo hợp đồng tư vấn` (snapshot uid=5_2): chỉ có "Thông tin chung" + "Mốc tiến độ" (button uid=5_46) + "Thanh toán giai đoạn" (button uid=5_48). KHÔNG có accordion "Vụ việc liên kết" + nút [+ Liên kết VV].
- Modal `Cập nhật hợp đồng tư vấn` (snapshot uid=32_0): tương tự — không có accordion VV.
- Detail page (`/hop-dong-tv/{id}`): chỉ hiện count "Vụ việc liên kết: 0" trong section "Thông tin hợp đồng", KHÔNG có accordion VV độc lập với table + button [+ Liên kết VV].

**Expected**:  
- SRS line 280 (SCR-X3-01 row#7): `Accordion: Vụ việc liên kết | table + modal | Bảng VV liên kết: Mã VV / Tên DN / Lĩnh vực / Trạng thái / [Bỏ liên kết]. Nút [+ Liên kết VV] -> modal multi-select. N:N`
- NotebookLM citation 2 cited_table row#7 (queried 2026-05-11) nguyên văn: `["7","content (form)","Accordion: Vụ việc liên kết","table + modal","Bảng VV liên kết: Mã VV / Tên DN / Lĩnh vực / Trạng thái / [Bỏ liên kết]. Nút [+ Liên kết VV] -> modal multi-select. N:N","click -> action","trang thêm/sửa"]`
- SRS:88: `vu_viec_ids[] | identifier[] | N | FK[] -> VU_VIEC (many-to-many)`
- Business flow §⑩ FR-14 + junction `HD_VV` đã có entity.

**Impact**: 
- KHÔNG thể liên kết VV vào HĐ qua UI.
- KHÔNG thể bỏ liên kết.
- Cột "VỤ VIỆC" trên list page hiện count (1 cho HDTV-20260510-0001) → backend hỗ trợ M2M nhưng UI bị thiếu phần quản lý.
- 1 HĐ pre-seed có link 1 VV (HDTV-20260510-0001) → cho thấy link được tạo qua channel khác (seed script / API). UI thiếu phần edit.

**Status**: VALID — block ship cho file 04. Cross-reference với SRS line 280 nguyên văn + NotebookLM cited_table.

---

## GAP

(không có GAP — bug clear và 2-source verify đầy đủ)

## DROPPED

(không có — chưa thu thập đủ observation cho TC khác.)

*Generated 2026-05-11*
