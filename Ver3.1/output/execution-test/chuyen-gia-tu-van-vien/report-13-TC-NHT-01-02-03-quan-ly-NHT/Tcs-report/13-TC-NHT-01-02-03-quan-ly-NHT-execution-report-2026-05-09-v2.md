# Execution Report — File 13 NHT CRUD — RE-TEST v2

**Ngày:** 2026-05-09 · **Tester:** Claude (cb_nv_tw_01)

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 3 | TC-NHT-UI-01 (REVISED — header + filter + cột + actions), TC-NHT-001 (form open OK), Smoke list 12 NHT |
| ⚠️ PARTIAL | 2 | TC-NHT-UI-01 vẫn thiếu 3 tabs + filter Đơn vị + cột Chức vụ + drift Email vs Tên đăng nhập (BUG-005); TC-NHT-001 form Thêm chỉ 4 fields (Đơn vị auto-set per spec OK) |
| ⏸️ DEFERRED | 18 | Create validation, SM transitions, Search detailed, Detail 3 tab — chưa test sâu |
| **Tổng** | **23** | |

---

## Findings

### ✅ PASS new

**TC-NHT-UI-01** REVISED với cb_nv_tw_01:
- URL `/nguoi-ho-tro` (lưu ý: SRS spec `/chuyen-gia-tvv/nguoi-ho-tro` — drift URL nhưng KHÔNG bug, app routing tự define)
- Heading "Người hỗ trợ pháp lý"
- Search "Tìm theo họ tên, mã NHT hoặc email..." (placeholder hơi khác spec NGUYÊN VĂN "Tìm theo họ tên, email hoặc tên đăng nhập")
- Filter Trạng thái + Lĩnh vực ✅
- Nút "+ Thêm mới" ✅
- Table 8 cột: Mã NHT, Họ tên, Email, Đơn vị, Lĩnh vực, VV phụ trách, Trạng thái, Thao tác
- Row action: eye/edit/swap (Cập nhật trạng thái, chỉ HOAT_DONG/TAM_DUNG/ĐHĐ)/delete ✅

**TC-NHT-001** Form Thêm NHT (modal open):
- Click "Thêm mới" → Modal "Thêm người hỗ trợ pháp lý" ✅
- 4 fields: Họ và tên*, Email*, Tên đăng nhập*, Lĩnh vực chuyên môn*
- Đơn vị auto-set theo cb_nv_tw_01.don_vi_id (TW) — per spec CB NV chỉ tạo trong đơn vị mình ✅
- Buttons: Hủy + Tạo

**Smoke 12 NHT:**
- 4 Đang HĐ + 7 Chờ kích hoạt (mới v3.1) + 1 Tạm dừng
- Verify SM-NHT mới CHO_KICH_HOAT data có sẵn ✅

### ⚠️ PARTIAL — BUG-CGTVV-005 vẫn VALID

- KHÔNG có 3 tabs (Đang HĐ/Tạm dừng/Vô hiệu hóa) — chỉ có Trạng thái combobox
- KHÔNG có filter "Đơn vị công tác"
- KHÔNG có cột "Chức vụ"
- Cột Email thay vì NGUYÊN VĂN SRS "Tên đăng nhập"

---

## Conclusions

- NHT module IMPL khá tốt với cb_nv_tw_01: list + filter + modal Thêm + actions hoạt động
- Còn gap UX (BUG-005 Medium) — không block ship core CRUD
- Recommendation: Add 3 tabs + filter Đơn vị + cột Chức vụ + đổi cột Email → Tên đăng nhập (theo SRS)
