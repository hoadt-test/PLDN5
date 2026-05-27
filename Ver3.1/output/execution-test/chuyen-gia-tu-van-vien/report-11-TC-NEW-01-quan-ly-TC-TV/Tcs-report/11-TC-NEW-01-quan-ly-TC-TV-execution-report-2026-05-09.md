# Execution Report — File 11 TC TV CRUD (FR-IV-NEW-01)

**Ngày:** 2026-05-09 · **Tester:** Claude (qtht_01)
**TC source:** `output/test-cases/CG-TVV/11-TC-FR-IV-NEW-01-quan-ly-TC-TV.md` (22 TC tổng)
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/to-chuc

---

## Result summary

| Status | Count | TC IDs |
|---|---:|---|
| ✅ PASS | 1 | TC-TC-101 (Filter Loại hình smoke) |
| ⚠️ PARTIAL | 1 | TC-TC-UI-01 (heading + tabs + Xuất Excel ✅; nhưng MISSING nút "+ Thêm" + filter Đơn vị/Lĩnh vực + cột Hành động) |
| 🚫 BLOCKED | 9 | TC-TC-001..007 Create + TC-TC-301/302 Delete + TC-TC-201 Update — block bug 002 (nút Thêm missing) |
| ⏸️ DEFERRED | 11 | UI-02 form, 102/103 Detail/AUTH-08 dependent, 401 Export PL2, 501/502 Công khai, 601/602/603 edge — chưa test |
| **Tổng** | **22** | |

**Pass rate:** 1/2 = 50% tested · 1/22 = 4.5% overall

---

## TC Detail

### ✅ PASS

**TC-TC-101** Filter Loại hình smoke
- Module render đúng SCR-IV-NEW-01: heading "Quản lý Tổ chức tư vấn", 6 tabs (Đang HĐ default + Chờ PD + Mới ĐK + Đã từ chối + Tạm dừng + Vô hiệu hóa) match SM-TCTV ✅
- 8 record TC-BTP-TW-0001..0008 hiển thị, pagination 20/trang
- Loại hình combobox có 4 enum (CONG_TY_LUAT/VP_LUAT_SU/TT_TVPL/KHAC) ✅
- Search box "Tìm theo tên hoặc mã tổ chức" ✅

### ⚠️ PARTIAL

**TC-TC-UI-01** UI Verification SCR-IV-NEW-01
- ✅ Heading "Quản lý Tổ chức tư vấn"
- ✅ Nút "Xuất Excel" header (download icon)
- ✅ 6 tabs đúng SM-TCTV
- ❌ MISSING nút "+ Thêm tổ chức tư vấn" → BUG-CGTVV-002
- ❌ MISSING filter "Đơn vị quản lý" → BUG-CGTVV-004
- ❌ MISSING filter "Lĩnh vực" → BUG-CGTVV-004
- ❌ MISSING filter "Trạng thái multi" (acceptable do tab thay thế)
- ❌ MISSING cột "Hành động" (icon Sửa/Xem/dropdown "...") → BUG-CGTVV-004

### 🚫 BLOCKED

**TC-TC-001..007** (Create/Validation) — Block bởi BUG-CGTVV-002 (nút Thêm missing → KHÔNG mở form được)
**TC-TC-201** (Update) — Block bởi BUG-CGTVV-004 (KHÔNG có cột Hành động + icon Sửa)
**TC-TC-301/302** (Delete soft + ERR-TCTV-02) — Block bởi BUG-CGTVV-004

### ⏸️ DEFERRED

11 TC chưa test do block hoặc complexity:
- TC-TC-UI-02 (Form 17 fields) — không mở được form
- TC-TC-102 (Detail SCR-IV-NEW-03)
- TC-TC-103 (BR-AUTH-08 cross-tenant) — cần switch user
- TC-TC-202 (BR-FLOW-03) — cần test sau khi Update unblocked
- TC-TC-401 (Export PL2 BTP) — nút Xuất Excel có nhưng chưa test thực tế download
- TC-TC-501/502 (Công khai) — chưa test
- TC-TC-601/602/603 (Edge: diacritics URL, IDOR field, Export legacy)
- TC-TC-701 (WRN-TCTV-04 API Cổng fail)

---

## Conclusion

- TC TV module render đúng SCR-IV-NEW-01 (đa số structure OK) ✅
- Xuất Excel header CÓ ✅ (better than TVV module — file 02)
- **CRITICAL ship-block:** BUG-CGTVV-002 thiếu nút "+ Thêm" → KHÔNG seed được data CHO_PHE_DUYET → cascade block file 12 (FR-IV-NEW-04 Phê duyệt)
- 4 high-priority bugs cần dev fix trước retry: BUG-CGTVV-002 + BUG-CGTVV-004
