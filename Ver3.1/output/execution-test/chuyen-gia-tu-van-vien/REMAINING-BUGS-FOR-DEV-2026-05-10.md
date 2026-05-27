# 🐞 Còn 3 bug cần fix — CG/TVV (FR-04 v3.1)

**Date:** 2026-05-10 · **From:** QA Team · **To:** Dev Team
**Context:** Sau verify 16 bug từ 3 file bug-report → 13 PASS, **3 còn lại + 1 regression mới**

---

## ⚡ Ưu tiên fix theo thứ tự

| # | Bug ID | Severity | Khó/Dễ | Thời gian dự kiến |
|---|---|---|---|---|
| **1** | 🚨 **BUG-REGRESSION-001** (mới) | 🔴 **Critical** | Rất dễ | 5-15 phút |
| 2 | **BUG-CGTVV-028** | 🟢 Low | Trung bình | 30p - 2h |
| 3 | **BUG-CGTVV-016** | 🟢 Medium | Rất dễ | 5 phút |

---

## 🚨 #1. BUG-REGRESSION-001 — Trang "Tổ chức tư vấn" bị vỡ hoàn toàn

**Severity:** 🔴 **Critical** (Block toàn bộ module TC TV)
**Status:** Phát hiện mới khi verify 2026-05-10

### Repro
1. Login `cb_nv_tw_01` (hoặc role bất kỳ có quyền vào TC TV)
2. Mở URL `http://103.172.236.130:3000/chuyen-gia-tvv/to-chuc/danh-sach`
3. → Màn hình **trắng tinh**, không hiển thị table

### Network log
```
GET /api/v1/to-chuc-tu-vans/danh-sach     → 404
GET /api/v1/to-chuc-tu-vans/danh-sach     → 404 (retry)
```

### Root cause
- Frontend gọi: `/api/v1/to-chuc-tu-vans/danh-sach` ❌
- Backend chỉ có: `/api/v1/to-chuc-tu-vans` ✅ (đã verify trả 200 với data)

### Recommendation (chọn 1 trong 2)
**Cách 1 (FE — preferred):** Sửa URL trong frontend code
```typescript
// File: frontend/.../to-chuc-tu-van/api.ts (hoặc tương đương)
- const url = '/api/v1/to-chuc-tu-vans/danh-sach';
+ const url = '/api/v1/to-chuc-tu-vans';
```
Pattern này giống TVV list (`/api/v1/tu-van-viens` không có `/danh-sach`) — đang chạy ngon.

**Cách 2 (BE):** Thêm route alias
```typescript
// File: backend/src/to-chuc-tu-van/controller.ts
@Get('danh-sach')
async getDanhSach(@Query() q: ListQueryDto) {
  return this.findAll(q); // forward to existing GET /
}
```

### Impact
- Block module Tổ chức tư vấn 100%
- Block verify lại BUG-CGTVV-004 (filter Lĩnh vực/Đơn vị + cột Hành động) — đang BLOCKED chờ regression này fix
- CB Nghiệp vụ không thực hiện được CRUD TC TV

---

## 🟢 #2. BUG-CGTVV-028 — Field name backend `diemThoiGian` lệch spec

**Severity:** 🟢 Low (drift integration, không block functionality)
**Status:** Verify lần 1 phát hiện 2026-05-09, **vẫn FAIL** sau fix round 1

### Repro
```bash
# Test 1: theo spec → reject
POST /api/v1/tu-van-viens/{id}/danh-gia
Body: {"diemChuyenMon": 4, "diemThaiDo": 4, "diemDungHan": 4, "vuViecId": "...", "nhanXet": "..."}
→ 422 ERR-VAL-SYS-00-01
   field: "diemThoiGian"
   message: "Điểm đánh giá phải từ 1 đến 5"

# Test 2: theo backend hiện tại → 201 OK
POST /api/v1/tu-van-viens/{id}/danh-gia
Body: {"diemChuyenMon": 4, "diemThaiDo": 4, "diemThoiGian": 4, ...}
→ 201 Created
```

### Spec reference
SRS `srs-fr-04-chuyen-gia-tvv- v3.1.md` — Entity DANH_GIA_SAU_VU_VIEC + FR-IV-09 inputs:
- `diem_chuyen_mon` (chuyên môn)
- `diem_thai_do` (thái độ)
- **`diem_dung_han`** ← spec dùng tên này
- `diem_trung_binh = AVG(3 điểm)` (BR-CALC-06)

### Backend hiện tại
DTO + DB column dùng tên `diem_thoi_gian` / `diemThoiGian` (lệch spec)

### Recommendation (chọn 1 trong 3)
**Cách 1 (preferred — chuẩn nhất):** Rename field
```sql
ALTER TABLE danh_gia_sau_vu_viec RENAME COLUMN diem_thoi_gian TO diem_dung_han;
```
```typescript
// DTO
- diemThoiGian: number;
+ diemDungHan: number;
```

**Cách 2 (workaround nhanh):** Alias accept cả 2 tên
```typescript
import { Expose, Transform } from 'class-transformer';

class DanhGiaDto {
  @Expose({ name: 'diemDungHan' })
  @Transform(({ obj }) => obj.diemDungHan ?? obj.diemThoiGian)
  @IsNumber()
  diemDungHan: number;
}
```

**Cách 3:** BA quyết giữ tên cũ, update spec → SPEC-CLARIFY-CGTVV (BA confirm)

### Impact
- Tester viết test theo spec → fail vì sai field name
- Doc và code không khớp → confusion khi onboard dev mới
- Khi tích hợp Cổng PLQG / báo cáo Phụ lục, mapping lệch

---

## 🟢 #3. BUG-CGTVV-016 — Validator field `linhVucIds` báo lỗi tiếng Anh

**Severity:** 🟢 Medium (UX drift, không block)
**Status:** Fix một phần — 3/4 fields đã NGUYÊN VĂN, **còn 1/4 drift**

### Repro
```bash
POST /api/v1/tu-van-viens
Body: {"hoTen": "Test", ..., "linhVucIds": [], ...}
→ 422
   field: "linhVucIds"
   message: "linhVucIds must contain at least 1 elements"  ❌ Generic English
```

### Expected (Spec FR-IV-03 ERR-DK-08 NGUYÊN VĂN)
```
"Chọn ít nhất 1 lĩnh vực pháp lý"
```

### Đã fix tốt (3/4 fields)

| Field | Backend response | Status |
|---|---|---|
| Empty hoTen | "Họ tên là bắt buộc" | ✅ MATCH |
| Bad email | "Email không hợp lệ" | ✅ MATCH |
| Bad loaiTvv | "Loại phải là Tư vấn viên/Chuyên gia" | ✅ MATCH |
| **Empty linhVucIds** | **"linhVucIds must contain at least 1 elements"** | **❌ Generic** |

### Recommendation
Thêm 1 dòng decorator cho DTO field `linhVucIds`:
```typescript
// File: backend/src/tu-van-vien/dto/create-tvv.dto.ts (hoặc tương đương)
import { ArrayMinSize, IsUUID, IsArray } from 'class-validator';

class CreateTvvDto {
  @IsArray()
  @ArrayMinSize(1, { message: 'Chọn ít nhất 1 lĩnh vực pháp lý' })  // ← thêm message NGUYÊN VĂN
  @IsUUID('4', { each: true })
  linhVucIds: string[];
}
```

### Impact
- UX không nhất quán: 3 ô báo tiếng Việt, 1 ô báo tiếng Anh
- User Việt không hiểu "linhVucIds must contain at least 1 elements"
- Tester theo spec không assert exact match được message

---

## 📋 Checklist sau fix

Khi Dev fix xong, QA sẽ verify lại theo checklist:

- [ ] **Regression-001:** Mở `/chuyen-gia-tvv/to-chuc/danh-sach` → table load đầy đủ với data TC TV
- [ ] **Regression-001 follow-up:** Verify lại BUG-CGTVV-004 (filter Lĩnh vực/Đơn vị + cột Hành động row)
- [ ] **BUG-028:** POST `/danh-gia` body `{diemDungHan: 4}` → 201 Created (hoặc backend accept cả 2 alias)
- [ ] **BUG-016:** POST `/tu-van-viens` body `{linhVucIds: []}` → 422 với message "Chọn ít nhất 1 lĩnh vực pháp lý"

---

## 🎯 Tin tốt — Đã fix tốt 13/16 bug (81%)

**Tất cả Critical đã fix:**
- ✅ BUG-008 Export TVV API (POST `/export` 200 + Excel binary)
- ✅ BUG-013 List endpoint scope filter cho DP role
- ✅ BUG-022 Email duplicate enforce ERR-DK-09 NGUYÊN VĂN
- ✅ BUG-023 Modal Phê duyệt 2 fields + ERR-PD-05 NGUYÊN VĂN
- ✅ BUG-024 XSS sanitize strip `<script>`/`javascript:`/`onerror`

**High đã fix:**
- ✅ BUG-014/015 Form fields đầy đủ + PDF only 10MB
- ✅ BUG-025 NHT sidebar option "Đăng ký TVV vào mạng lưới"

**Medium đã fix:**
- ✅ BUG-005 NHT page filter "Đơn vị công tác" + cột "Tên đăng nhập"/"Chức vụ" + 5 trạng thái tabs
- ✅ BUG-006 Empty state TVV "Không tìm thấy tư vấn viên phù hợp" NGUYÊN VĂN
- ✅ BUG-017 Race 409 → 5/5 sequential POST đều 201
- ✅ BUG-026 NHT GET TC TV list 200
- ✅ BUG-027 Multi-role display "CB_PD_TW · CB_NV_TW"

**Bonus đã fix:**
- ✅ OBS-029 UI tabs giảm từ 6 xuống 5 (đúng spec, bỏ "HĐ tư vấn" thừa)

---

## Liên hệ

QA: gửi log + screenshot khi Dev cần thêm context
NotebookLM ref: `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (PLDN spec)
File chi tiết: `Ver3.1/output/execution-test/chuyen-gia-tu-van-vien/VERIFY-FIX-REPORT-2026-05-10.md`
