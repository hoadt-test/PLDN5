# Bug Report — CG/TVV Module (FR-04 v3.1) — Phase B 2026-05-09 (REVISED #2)

**Scope:** 4 files (02 + 11 + 12 + 13) — 82 TC tổng
**Tester:** Claude · **Method:** MCP chrome-devtools
**Roles tested:** qtht_01 (initial — wrong) + **cb_nv_tw_01** (re-test — đúng per Permission Matrix)
**B-Verify:** 2-source NotebookLM (id `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264`) + SRS local `srs-fr-04-chuyen-gia-tvv- v3.1.md`

---

## ⚠️ REVISION HISTORY

**v1 (initial 2026-05-09):** Log 7 bug với role qtht_01 — user feedback "manual không thấy bug".
**v2 (re-verify):** NotebookLM xác nhận qtht_01 chỉ Read access. Re-test với cb_nv_tw_01 → loại 4 false-positive.
**v3 (final + re-run real flow):** Bonus tested click "Thêm" + "Xuất Excel" + form open → phát hiện 1 BUG REAL Critical (Export API 404 backend).

---

## ✅ VALID BUGS — sau 2-source verify với đúng role cb_nv_tw_01

### BUG-CGTVV-008 — 🔴 Critical — Backend API Export PL1 BTP TVV trả 404

**Status:** ✅ VALID
**Affects:** File 02 TC-TIMKIEM-201/202 — Export PL1 BTP compliance
**File TC:** `02-TC-FR-IV-02-tim-kiem-tvv.md` TC-TIMKIEM-201

**Quan sát thực tế (cb_nv_tw_01):**
- Frontend nút "Xuất Excel" header SCR-IV-01 hiển thị ✅
- Click nút → Network call `GET /api/v1/tu-van-viens/export?trangThai=HOAT_DONG` → **HTTP 404 Not Found**
- Console error: `Failed to load resource: the server responded with a status of 404 (Not Found)`
- KHÔNG có toast/alert thông báo user lỗi
- KHÔNG có file download

**Expected (NotebookLM SCR-IV-01 row 2 + FR-IV-02 Processing bước 4):**
- Click "Xuất Excel" → tải file Excel `.xlsx` theo Phụ lục 1 — QĐ 1322/QĐ-BTP ngày 01/6/2020 (10 cột cố định)
- Network status 200 với `Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`

**SRS ref:**
- LOCAL: `srs-fr-04-chuyen-gia-tvv- v3.1.md:242` (FR-IV-02 Processing bước 4)
- NotebookLM: cited table SCR-IV-01 row 2 — "Xuất Excel → tải file (tối đa 10.000 dòng)"

**Impact:**
- Block CB Nghiệp vụ xuất danh sách TVV theo mẫu Bộ Tư pháp QĐ 1322
- Vi phạm yêu cầu compliance pháp lý
- TC TV Export PL2 BTP: PASS (`POST /api/v1/to-chuc-tu-vans/export` 200) → backend API endpoint khác — chỉ TVV bị thiếu

---

### BUG-CGTVV-004 — 🟢 Medium — SCR-IV-NEW-01 thiếu filter Lĩnh vực + Đơn vị + cột Hành động trên row

**Status:** ✅ VALID
**Affects:** File 11 (TC-TC-UI-01)

**Quan sát (cb_nv_tw_01):**
- Filter có: Tìm theo tên/mã + Loại hình combobox = **2 filter**
- Table 6 cột: Mã / Tên / Loại hình / Người đại diện / Trạng thái / Công khai
- **MISSING cột "Hành động"** với icon Sửa/Xem/Xóa trên row (mitigation: click row Tên → Detail có thể có Sửa — chưa verify)
- **MISSING filter "Đơn vị quản lý"** + **MISSING filter "Lĩnh vực"**

**Expected (NotebookLM SCR-IV-NEW-01):**
- 5 filter: tu_khoa + Loại hình + Lĩnh vực + Đơn vị quản lý + Trạng thái multi
- Cột Hành động (icon Xem/Sửa + dropdown "...")

**Impact:** Medium — UX limit, không block Create core (form Thêm 16 fields PASS)

---

### BUG-CGTVV-005 — 🟢 Medium — SCR-IV-NHT-01 thiếu 3 tabs + filter Đơn vị + cột Chức vụ; cột "Email" vs spec "Tên đăng nhập"

**Status:** ✅ VALID PARTIAL
**Affects:** File 13

**Quan sát (cb_nv_tw_01):**
- Heading "Người hỗ trợ pháp lý" (drift minor, SRS NGUYÊN VĂN: "Quản lý Người hỗ trợ pháp lý")
- Filter có: Search + "Tất cả trạng thái" combobox + "Lọc theo lĩnh vực" combobox = 3 filter
- **MISSING filter "Đơn vị công tác"**
- **MISSING 3 tabs** (Đang HĐ / Tạm dừng / Vô hiệu hóa) — chỉ có Trạng thái combobox
- Table 8 cột: Mã NHT, Họ tên, **Email**, Đơn vị, Lĩnh vực, VV phụ trách, Trạng thái, Thao tác
- **MISSING cột "Chức vụ"**
- Cột "Email" thay vì NGUYÊN VĂN SRS "Tên đăng nhập" (lấy từ TAI_KHOAN.username)
- Row action: eye/edit/swap (Cập nhật trạng thái)/delete ✅ ĐỦ
- Modal Thêm NHT: 4 fields (Họ tên/Email/Username/Lĩnh vực) — Đơn vị auto-set theo current_user (per spec OK)

**Expected (NotebookLM SCR-IV-NHT-01):** 3 tabs + filter Đơn vị công tác + cột Tên đăng nhập + cột Chức vụ

**SPEC-CLARIFY-PB-03:** App hiển thị Email vs SRS yêu cầu Tên đăng nhập — confirm BA có giữ Email hay đổi?

**Impact:** Medium — UX limit nhưng core CRUD đầy đủ + Modal Thêm + Edit/Swap/Delete actions hoạt động

---

### BUG-CGTVV-006 — 🟢 Medium — Empty state text drift TVV "Không có dữ liệu" vs SRS NGUYÊN VĂN

**Status:** ✅ VALID
**Affects:** File 02 (TC-TIMKIEM-005)

**Quan sát:** Search "ZZZZ-not-exists" trên SCR-IV-01 → empty state hiển thị "Không có dữ liệu" (generic AntD)
**Expected:** SRS row 28 NGUYÊN VĂN "Chưa có tư vấn viên nào trong mục này" hoặc INF-TVV-01 "Không tìm thấy tư vấn viên phù hợp"
**Impact:** Minor UX drift

---

## ❌ INVALID — đã loại sau re-verify với cb_nv_tw_01

### ~~BUG-CGTVV-001~~ ❌ INVALID
- Original: SCR-IV-01 thiếu nút "+ Thêm tư vấn viên" + "Xuất Excel"
- Re-test cb_nv_tw_01: Nút "Thêm TVV" ✅ + "Xuất Excel" ✅ visible. Mỗi row có Sửa/Xem/Xóa.
- Reasoning: qtht_01 chỉ Read access (Permission Matrix `R`) — đúng spec.

### ~~BUG-CGTVV-002~~ ❌ INVALID
- Original: SCR-IV-NEW-01 thiếu nút "+ Thêm tổ chức tư vấn"
- Re-test: Nút "Thêm tổ chức tư vấn" ✅ + "Xuất Excel" ✅. Form Thêm 16 fields đầy đủ, navigate `/chuyen-gia-tvv/to-chuc/tao-moi`.

### ~~BUG-CGTVV-003~~ ❌ INVALID
- Original: SCR-IV-NHT-01 thiếu nút "+ Thêm Người hỗ trợ"
- Re-test: Nút "Thêm mới" ✅ visible. Modal Thêm 4 fields. Row action: eye/edit/swap/delete ✅.
- Note: Label "Thêm mới" rút gọn vs SRS NGUYÊN VĂN "+ Thêm Người hỗ trợ" → text drift cosmetic, không log bug.

### ~~BUG-CGTVV-007~~ ❌ INVALID
- Original: SPA routing lag click submenu lần đầu
- Re-test cb_nv_tw_01: Click sub-menu render đúng ngay lập tức ✅. Vấn đề ban đầu có thể do session state qtht_01.

---

## Summary FINAL

| Bug ID | Severity | Module | Status |
|---|---|---|---|
| **BUG-CGTVV-008** | 🔴 **Critical** | TVV Export API 404 (backend missing) | ✅ VALID — block PL1 BTP compliance |
| BUG-CGTVV-004 | 🟢 Medium | TC TV thiếu filter Đơn vị/Lĩnh vực + cột Hành động row | VALID |
| BUG-CGTVV-005 | 🟢 Medium | NHT thiếu tabs + filter Đơn vị + cột Chức vụ; Email vs spec Tên đăng nhập | VALID |
| BUG-CGTVV-006 | 🟢 Medium | Empty state text drift TVV | VALID |
| ~~001/002/003/007~~ | — | — | ❌ INVALID — false positive (sai role) |

**REVISED Total: 4 bug VALID — 1 Critical (Backend API Export TVV) + 3 Medium**

---

## Lesson learned

1. **Role-aware testing**: Phải dùng đúng role per SRS Permission Matrix. qtht_01 chỉ có Read cho TVV/TC TV; CB NV mới thấy CRUD action.
2. **Test API endpoints**: Bug Export API 404 chỉ phát hiện sau khi click thử nút (không hiển thị toast lỗi → user không biết backend lỗi).
3. **2-source verify URGENT**: NotebookLM + SRS xác nhận spec → loại được 4 false-positive trong v1.
