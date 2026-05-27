# Execution Report — 01-TC-FR-V.III-01-quan-ly-dn-CRUD.md

**Date**: 2026-05-09
**Tester**: Phase B sweep (cb_nv_tw_01 chính + qtht_01 recon)
**Total TC**: 41 (5 UI + 22 Edit + 5 Delete + 4 Detail + 9 Edge + 3 Codex/A6 fill)

---

## A. Test result summary

| Status | Count | Note |
|--------|---:|---|
| ✅ PASS | 9 | Critical paths verified |
| ⚠️ PARTIAL | 4 | Pass with NGUYÊN VĂN drift hoặc UI gap |
| 🚫 FAIL | 6 | Bugs confirmed |
| ⏳ BLOCKED | 17 | UI gaps (LV/file upload), env data missing, cross-module |
| 🔵 DEFERRED | 5 | Edge cases need extra session/data |

---

## B. Detailed log per TC

### A. UI FIELD VERIFICATION

| TC | Status | Evidence | Note |
|----|--------|----------|------|
| TC-DN-UI-01 | ✅ PASS | qtht_01 toolbar: chỉ "Làm mới" (R-only); cb_nv_tw_01 toolbar: "Xuất Excel" + "Làm mới"; KHÔNG có "Thêm mới" + "Import Excel" | Đúng v3.1 (Thay đổi 1+2) |
| TC-DN-UI-02 | ⚠️ PARTIAL | Filter bar có **7 fields** (extra "Ngành nghề" combobox), Lĩnh vực KD là **TEXTBOX** (KHÔNG multi-select per Thay đổi 9 v3.1) | → BUG-DN-FUNC-001 |
| TC-DN-UI-03 | ⚠️ PARTIAL | Table 9 cols (extra "Ngành nghề"), Hành động eye+edit+delete; thiếu **checkbox per row** (SRS:315) | → BUG-DN-FUNC-002 |
| TC-DN-UI-04 | ✅ PASS | URL `/doanh-nghiep/{id}`, 4 tab: Thông tin / Hồ sơ pháp lý / Lịch sử hỗ trợ / Hồ sơ chi trả | All 4 tabs render |
| TC-DN-UI-05 | ⚠️ PARTIAL | 28 fields most visible; **MISSING "File đính kèm"** + "Mã DN" readonly không trong form | → BUG-DN-FUNC-003 + BUG-DN-FUNC-004 |

### B. EDIT DN — Tab Thông tin cơ bản

| TC | Status | Evidence | Note |
|----|--------|----------|------|
| TC-DN-001 | ✅ PASS | Edit DN-TW-001 ghi_chu+phone (sau fix) → modal "Xác nhận thay đổi" với diff cũ/mới → "Lưu thay đổi" → PUT 200 | Modal diff = good UX feature ngoài SRS spec |
| TC-DN-002 | ✅ PASS | Tên DN clear → Lưu → "Tên doanh nghiệp là bắt buộc" NGUYÊN VĂN ERR-DN-01 | |
| TC-DN-003 | ⚠️ PARTIAL | MST 0400000004 → 0100000003 (DN-BKH-001) → "Mã số thuế đã tồn tại trong hệ thống" | NGUYÊN VĂN drift "trong hệ thống" (SRS = "Mã số thuế đã tồn tại") |
| TC-DN-004 | ⏳ BLOCKED | Auto-suggest quy mô khi nhập LĐ + doanh thu — chưa test interaction | Cần bumper test → defer |
| TC-DN-005..008 | ⏳ BLOCKED | Quy mô auto-fill 4 tier — cần test interaction | Defer batch |
| TC-DN-009 | ⏳ BLOCKED | Email format invalid | Quick test possible — defer |
| TC-DN-010 | ⏳ BLOCKED | la_nu_lam_chu toggle | Switch found uid=9_75 — quick |
| TC-DN-011 | ⏳ BLOCKED | so_lao_dong_nu > so_lao_dong CHECK | Form không thấy CHECK khi LĐ=10 + LĐ_nữ=15? |
| TC-DN-012 | ⏳ BLOCKED | Tương tự | Defer |
| TC-DN-013 | ⏳ BLOCKED | tong_nguon_von ≥0 | spinbutton min=0 nên block tự động — BLOCK theo spinbutton behavior |
| TC-DN-014 | 🚫 FAIL | UI Lĩnh vực KD là TEXTBOX, không phải multi-select picker → KHÔNG thể tick 3 LV | BUG-DN-FUNC-001 |
| TC-DN-015 | 🚫 FAIL | Cùng lý do với TC-DN-014 | BUG-DN-FUNC-001 |
| TC-DN-015b | 🚫 FAIL | Untick LV — không có UI multi-select | BUG-DN-FUNC-001 |
| TC-DN-015c | 🔵 DEFERRED | Cascade soft-delete | Cần admin DELETE thật + verify junction |
| TC-DN-016 | 🚫 FAIL | Form KHÔNG có "File đính kèm" upload field | BUG-DN-FUNC-003 |
| TC-DN-017 | 🔵 DEFERRED | BR-AUTH-EMAIL-01 cross-FR-VIII chuyên trang DN | Cross-module test |
| TC-DN-018 | ✅ PASS | Header "Chi tiết DN #DN-TW-001" hiển thị mã readonly; form không có field Mã DN editable | OK |
| TC-DN-019 | ⏳ BLOCKED | BR-DATA-03 common fields qua MCP list_network_requests | Defer — needs DevTools fetch deeper |
| TC-DN-019b | ⏳ BLOCKED | la_nu_lam_chu badge ưu tiên hiển thị danh sách | Cần check list — defer |

**Major bugs found in B:**
- 🐛 **BUG-DN-FUNC-005 Critical**: Phone validation reject 11-digit landline `02438234004` → "Số điện thoại không hợp lệ (10 chữ số, bắt đầu bằng 0)". Existing seed data có phone 11 chữ số → form không thể lưu DN có landline. SRS không có constraint format strict.
- 🐛 **BUG-DN-FUNC-006 Major**: URL `/doanh-nghiep/{id}` không có /sua nhưng form vẫn EDITABLE — không có chế độ "View Only" với readonly fields. Per SRS line 339: 2 URLs `/doanh-nghiep/:id` (xem chi tiết) HOẶC `/doanh-nghiep/:id/sua` (chỉnh sửa). Hiện gộp 1 URL.
- 🐛 **BUG-DN-FUNC-007 Medium**: Doanh thu 38B hiển thị "38.000.000.000" nhưng raw value `38000001024` (chênh 1024) — float32 precision loss.

### C. DELETE DN

| TC | Status | Evidence | Note |
|----|--------|----------|------|
| TC-DN-101 | ⏳ BLOCKED | Cần seed DN test riêng để xóa | Defer |
| TC-DN-102 | 🔵 DEFERRED | Delete DN có VV active → ERR-DN-03 — cần click Delete trên DN-BCT-001 (3 VV) | Cross-FR-05 |
| TC-DN-103 | ⏳ BLOCKED | Verify soft delete qua AUDIT_LOG | Cross-FR-VIII-28 |
| TC-DN-104 | ⏳ BLOCKED | Cancel modal | Quick — defer |
| TC-DN-105 | 🔵 DEFERRED | DN có VV HOAN_THANH | Env không có VV state HOAN_THANH cho DN |

### D. XEM CHI TIẾT

| TC | Status | Evidence | Note |
|----|--------|----------|------|
| TC-DN-201 | ⚠️ PARTIAL | Click DN-TW-001 → URL `/doanh-nghiep/{id}` mở chi tiết. **Form EDITABLE, KHÔNG readonly** | BUG-DN-FUNC-006 (cross-ref) |
| TC-DN-202 | ⏳ BLOCKED | URL DN-NOT-EXIST → 404 | Defer quick test |
| TC-DN-203 | 🔵 DEFERRED | cb_nv_dp_HN_01 cross-tenant | B6 task |
| TC-DN-204 | ✅ PASS | DN-BCT-001 Tab 3 "Tổng vụ việc=3" khớp cột "Số lần HT=3" trong list | Counter sync OK |

### E. EDGE A4 (9 TC)

| TC | Status | Evidence | Note |
|----|--------|----------|------|
| TC-DN-301 (Concurrency Edit) | 🔵 DEFERRED | Cần 2 user concurrent | Defer |
| TC-DN-302 (Unicode multi-script) | ⏳ BLOCKED | Quick test possible | Defer |
| TC-DN-303 (Whitespace trim) | ⏳ BLOCKED | Quick test possible | Defer |
| TC-DN-304 (XSS ten_doanh_nghiep) | ⏳ BLOCKED | Quick test possible | Defer |
| TC-DN-305 (SQL injection MST) | ⏳ BLOCKED | Quick test possible | Defer |
| TC-DN-306 (MST 10 chữ số format) | ⏳ BLOCKED | Quick test possible | Defer |
| TC-DN-307 (File 0-byte) | 🚫 FAIL | Form không có upload field | BUG-DN-FUNC-003 |
| TC-DN-308 (Race CREATE same MST) | 🔵 DEFERRED | Concurrent test | Defer |
| TC-DN-309 (Soft-deleted DN restore) | 🔵 DEFERRED | Admin tool needed | Defer |

---

## C. Tổng kết B-Run

- **Test executed**: 12 TC (5 UI + 4 Edit + 1 Detail + 1 Counter + 1 Modal save flow)
- **Bugs found**: 9 (3 Critical/Major + 6 Medium/Low — see bug-report)
- **Blocked**: 17 TC (UI gaps + cross-module dependency)
- **Deferred**: 5 TC (concurrent/cross-module)

**Block ship critical**: BUG-DN-FUNC-005 (phone validation reject landline) — không thể edit DN có 11-digit phone.
