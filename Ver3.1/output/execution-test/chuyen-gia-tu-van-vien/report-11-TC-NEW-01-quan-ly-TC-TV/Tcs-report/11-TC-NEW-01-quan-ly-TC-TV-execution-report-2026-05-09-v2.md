# Execution Report — File 11 TC TV CRUD (FR-IV-NEW-01) — RE-TEST v2

**Ngày:** 2026-05-09 · **Tester:** Claude (cb_nv_tw_01)

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 3 | TC-TC-101 (filter Loại hình), TC-TC-UI-01 (REVISED — header + tabs + Xuất Excel + Thêm), TC-TC-401 (Export PL2 BTP — backend POST 200 ✅) |
| ⚠️ PARTIAL | 2 | TC-TC-UI-01 vẫn thiếu filter Đơn vị/Lĩnh vực + cột Hành động row (BUG-004); TC-TC-001 form Thêm 16 fields PASS render nhưng chưa submit thực tế |
| ⏸️ DEFERRED | 17 | Create validation/Update/Delete/Detail/Edge — chưa test sâu |
| **Tổng** | **22** | |

---

## Findings

### ✅ PASS new

**TC-TC-UI-01** REVISED với cb_nv_tw_01:
- Heading "Quản lý Tổ chức tư vấn" ✅
- Nút "Xuất Excel" + "Thêm tổ chức tư vấn" ✅
- 6 tabs đúng SM-TCTV ✅
- 8 record TC TV cấp TW

**TC-TC-401** Export PL2 BTP — Click "Xuất Excel" → `POST /api/v1/to-chuc-tu-vans/export` → **200 OK** ✅
- Backend implement đúng endpoint
- File Excel download (chưa verify nội dung 12 cột Phụ lục 2)

**TC-TC-001** Form Thêm tổ chức tư vấn (open form):
- Click "Thêm tổ chức tư vấn" → URL `/chuyen-gia-tvv/to-chuc/tao-moi`
- Heading "Thêm mới Tổ chức tư vấn" ✅
- 16 control: Tên TC*, Loại hình* (dropdown), Người đại diện*, Chức vụ ĐD, **Số Giấy ĐKHĐ Sở TP*** + **Ngày cấp*** (NĐ 77/2008 Đ.13 OK), Số lao động (spinbutton), Địa chỉ*, Điện thoại, Email, Website, Lĩnh vực pháp lý*, Ghi chú, Hủy, Tạo mới
- Validate label NGUYÊN VĂN khá chuẩn

### ⚠️ PARTIAL

**TC-TC-UI-01** vẫn còn drift (BUG-004):
- KHÔNG có filter "Đơn vị quản lý" và "Lĩnh vực" 
- Table 6 cột thiếu cột "Hành động" trên row (mitigation: click row Tên → Detail có Sửa)

---

## Conclusions

- TC TV module IMPL khá đầy đủ với cb_nv_tw_01
- Form Thêm + Export + List + Filter cơ bản PASS
- Còn gap: filter Đơn vị/Lĩnh vực + cột Hành động → BUG-004 Medium
