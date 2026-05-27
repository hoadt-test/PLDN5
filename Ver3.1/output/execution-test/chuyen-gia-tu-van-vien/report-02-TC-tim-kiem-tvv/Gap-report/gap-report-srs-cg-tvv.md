# Gap Report — CG/TVV Module Phase B 2026-05-09 (REVISED #2)

**Scope:** 4 files (02 + 11 + 12 + 13)
**Tester:** Claude · **B-Verify:** 2-source NotebookLM + SRS local

---

## A. INVALID bugs đã loại sau re-verify với đúng role cb_nv_tw_01

### Reasoning
- 2-source (NotebookLM Permission Matrix + SRS local) xác nhận:
  - **qtht_01** chỉ có Read access cho TVV (entity TU_VAN_VIEN R) và TC TV (entity TO_CHUC_TU_VAN R)
  - **CB Nghiệp vụ TW** có CRUD* trên cả 2 entity → thấy nút "+ Thêm" + "Xuất Excel"
  - **NHT module** cả QTHT + CB NV đều thấy "+ Thêm"

### Bug INVALID đã loại

1. **~~BUG-CGTVV-001~~** — Original: "TVV header thiếu nút". Re-test cb_nv_tw_01: nút có ✅. Loại — qtht_01 đúng spec không thấy.
2. **~~BUG-CGTVV-002~~** — Original: "TC TV thiếu nút Thêm". Re-test: có ✅. Loại.
3. **~~BUG-CGTVV-003~~** — Original: "NHT thiếu nút Thêm". Re-test: nút "Thêm mới" có ✅. Loại.
4. **~~BUG-CGTVV-007~~** — Original: "SPA routing lag". Re-test: routing OK ✅. Loại.

---

## B. SPEC-CLARIFY entries (active sau revise)

### SPEC-CLARIFY-PB-03 (cross-ref BUG-005)
- **Issue:** SCR-IV-NHT-01 hiển thị cột "Email" thay vì NGUYÊN VĂN SRS "Tên đăng nhập" (lấy từ TAI_KHOAN.username)
- **Forward BA:** Confirm có giữ Email hay đổi?

### SPEC-CLARIFY-PB-04
- **Issue:** SCR-IV-NEW-01 hiển thị "Riêng tư" cho cột Công khai vs SRS NGUYÊN VĂN "Đã công khai" (xanh) / "Chưa công khai" (xám)
- **Forward BA:** Text design system "Riêng tư" có chính thức không?

### SPEC-CLARIFY-PB-05 (NEW)
- **Issue:** Drift label nút header tóm tắt: "Thêm TVV" (vs NGUYÊN VĂN "+ Thêm tư vấn viên"), "Thêm mới" cho NHT (vs "+ Thêm Người hỗ trợ")
- **Forward BA:** Có yêu cầu NGUYÊN VĂN không? Hay chấp nhận shortcut UX?

### SPEC-CLARIFY-PB-06 (NEW — URL drift)
- **Issue:** SRS spec `/chuyen-gia-tvv/nguoi-ho-tro` cho SCR-IV-NHT-01 nhưng app implement ở `/nguoi-ho-tro`
- **Forward BA:** Có cần move route về under `/chuyen-gia-tvv/`?

### SPEC-CLARIFY-PB-07 (NEW — Display role)
- **Issue:** Banner top hiển thị "CB_PD_TW" cho cb_nv_tw_01 (vai trò trong users.csv: CB_NV_TW)
- **Forward BA:** Display vai trò sai không? Có thể user thực có 2 vai trò assigned (CB_PD + CB_NV) — cần check DB.

---

## C. Final summary

- **4 BUG VALID** sau revise (1 Critical Backend Export 404 + 3 Medium gap UX)
- **4 BUG INVALID** loại (do dùng sai role qtht_01 ban đầu)
- **5 SPEC-CLARIFY** active forward BA
