# Gap Report — FR-08 Đánh giá HQ — File 02 Tab Tiêu chí

**Date:** 2026-05-11

## SPEC-CLARIFY pending BA

### SPEC-CLARIFY-DG-TCB2-01 — Cột bảng Tab Tiêu chí: SCR-VI-01 vs entity TIEU_CHI_DANH_GIA

**Source SRS:**
- SCR-VI-01 line 836: cột "STT / Tên tiêu chí / **Mô tả** / Trọng số / Điểm tối đa / **Thứ tự** / Hành động"
- Entity line 1071-1091: schema "ma_tieu_chi / ten_tieu_chi / **nhom_tieu_chi** / trong_so / diem_toi_da / **trang_thai** / don_vi_id / created_at..."

**UI observed:** Bảng UI 7 cột: STT / Tên / **Nhóm** / Trọng số / Điểm tối đa / **Trạng thái** / Thao tác.

**Question:** UI dùng entity schema chứ không follow SCR-VI-01. Spec internal inconsistency — cần BA chốt source of truth:
- Option A: Update SCR-VI-01 line 836 cho match entity (bỏ "Mô tả" + "Thứ tự", thêm "Nhóm tiêu chí" + "Trạng thái")
- Option B: Update entity thêm column `mo_ta` + `thu_tu` để UI hiển thị đầy đủ theo SCR-VI-01

---

### SPEC-CLARIFY-DG-TCB2-02 — Modal Thêm tiêu chí có "Mô tả" nhưng entity không có column

**Source SRS:** Entity TIEU_CHI_DANH_GIA line 1077-1091 KHÔNG có column `mo_ta` hay tương đương.
**UI observed:** Modal Thêm tiêu chí (uid=27_19) có textbox "Mô tả" multiline, counter "0/2000".
**Risk:** User nhập "Mô tả" trong modal — nếu entity không có column, data bị silently dropped khi save.
**Question:** Thêm column `mo_ta TEXT` vào entity TIEU_CHI_DANH_GIA (BR-DATA-XX), hoặc bỏ field khỏi modal UI.

---

### SPEC-CLARIFY-DG-TCB2-03 — Drag&drop "Thứ tự" feature missing entity column

**Source SRS:** SCR-VI-01 line 836 "Thứ tự (drag & drop)"
**UI observed:** Không có cột "Thứ tự" + không có drag handle UI. Entity miss `thu_tu` column.
**Block TC:** TC-DG-TC-008.
**Question:** Implement feature (cần entity column `thu_tu INTEGER` + UI drag handle) hay bỏ feature?

---

### SPEC-CLARIFY-DG-TCB2-04 — Warning "Tổng trọng số" wording WRN-TC-01 vs ERR-DG-TC-01

**Source SRS:**
- Line 838 WRN-TC-01: "Tổng trọng số hiện tại: {X}%. Cần đảm bảo = 100%"
- Line 220 ERR-DG-TC-01: "Tổng trọng số phải bằng 100%"

**UI observed:** "Tổng trọng số: 60% (Tổng trọng số phải bằng 100%)" — wording lai trộn.
**Question:** WRN-TC-01 (warning) và ERR-DG-TC-01 (error block submit) có wording khác nhau hay cùng? Khi nào dùng nào?

---

## TC bị LOẠI khỏi bug report (case ❌)

### OBS-DG-TC-003 cosmetic wording warning Tổng trọng số

**Reasoning:** Per memory `feedback_business_spec_priority.md` + `feedback_ui_pass_enough_api_contract.md` — wording mismatch là cosmetic. UI functional pass (hiển thị tổng + cảnh báo realtime đúng). KHÔNG log bug.

---

## NotebookLM verify status

NotebookLM tool `mcp__notebooklm__ask_question` thất bại trong session ("Could not find NotebookLM chat input"). Bug VALID verify single-source SRS local. Re-verify NotebookLM khi tool active.
