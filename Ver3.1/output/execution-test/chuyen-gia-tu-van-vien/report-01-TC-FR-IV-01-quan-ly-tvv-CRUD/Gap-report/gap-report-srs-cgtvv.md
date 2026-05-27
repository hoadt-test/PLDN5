# Gap Report — CG-TVV SRS Clarify (FR-IV-01)

**Date:** 2026-05-09
**Source TC:** `output/test-cases/CG-TVV/01-TC-FR-IV-01-quan-ly-tvv-CRUD.md`
**2-source check:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + LOCAL `srs-fr-04-chuyen-gia-tvv- v3.1.md`

---

## SPEC-CLARIFY items (cần BA confirm)

| ID | Trigger TC | Vấn đề | NotebookLM | SRS local | Đề xuất |
|---|---|---|---|---|---|
| SPEC-CLARIFY-CGTVV-501 | TC-TVV-UI-01 | UI có 10 tab vs spec 7 tab (extra CHO_KICH_HOAT/TU_CHOI/VO_HIEU_HOA) | Spec rõ 7 tab, dùng dropdown filter cho 3 trạng thái còn lại | UI table SCR-IV-01 row 3-9 chỉ list 7 tab | BA decide: giữ UI 10 tab hay revert spec 7 tab. Nếu giữ UI → update SCR-IV-01 spec |
| SPEC-CLARIFY-CGTVV-502 | TC-TVV-UI-01 | Cột "Công khai" trong table list — không có trong spec | Spec list 10 cột (Mã/Họ tên/Loại/Lĩnh vực/Tổ chức/Điểm/Trạng thái/Ngày/Hành động) | UI thêm cột "Công khai" — design enhancement | Confirm có giữ cột "Công khai" → update spec |
| SPEC-CLARIFY-CGTVV-503 | TC-TVV-003 | Tab "Mới đăng ký" filter param khớp spec không? | Spec UI table 7 tab tách (line 197 body bảo gộp) | Mâu thuẫn nội bộ | BA chốt 1 nguồn — gộp hay tách? |
| SPEC-CLARIFY-CGTVV-504 | TC-TVV-503/504 | Backend có yêu cầu trim whitespace cho cccd/email không? | "hoàn toàn không có thông tin... thường ở Technical Design" | SRS im lặng | BA chốt: trim trước validate hay reject leading/trailing whitespace? |
| SPEC-CLARIFY-CGTVV-505 | TC-TVV-101 | Form spec có "Đơn vị quản lý" readonly nhưng UI thiếu | NotebookLM citation #2 row 2.11 ghi rõ field này | UI form `/tao-moi` không hiển thị field này | Confirm: hide field nếu auto-derive từ user, hay show readonly? |
| SPEC-CLARIFY-CGTVV-506 | TC-TVV-102/104/109 | ERR message generic class-validator vs NGUYÊN VĂN spec | Spec list NGUYÊN VĂN (e.g. "Họ tên là bắt buộc") | UI trả generic | BA confirm: yêu cầu BE override message theo spec hay accept generic? |

---

## TC source corrections (cần update file TC)

### TC-TVV-202 — TC viết SAI spec → cần SỬA

- **File:** `output/test-cases/CG-TVV/01-TC-FR-IV-01-quan-ly-tvv-CRUD.md` line 46
- **Hiện tại:** "KHÔNG sửa được TVV đã CHO_KICH_HOAT/HOAT_DONG (sau phê duyệt) ... chỉ NHT cùng đơn vị mới sửa được qua FR-IV-11"
- **Đúng spec:** Per NotebookLM SCR-IV-02 row "Quyền truy cập: Cán bộ Nghiệp vụ: cập nhật/sửa hồ sơ TVV/CG cùng đơn vị. Chỉ cho phép sửa khi trạng thái khác 'Vô hiệu hóa'"
- **Đề xuất sửa:**
  ```
  TC-TVV-202 — CB NV cùng đơn vị SỬA được TVV HOAT_DONG (BR-AUTH-08 + SCR-IV-02 quyền)
  Pre: cb_nv_tw_01, TVV TVV-TW-010 HOAT_DONG
  Steps: 1. Mở chi tiết TVV-TW-010 → tab Hồ sơ → Click "Sửa hồ sơ" → đổi 1 field → Lưu
  Expect: STATE: TU_VAN_VIEN.* update, version+1, AUDIT_LOG INSERT. UI: Toast "Cập nhật thành công". Negative: Nếu trạng thái=VO_HIEU_HOA → 400 ERR-CN-03 "Hồ sơ đã bị vô hiệu hóa, không thể chỉnh sửa"
  ```

### TC-TVV-UI-02 — Mốt số field trong spec mâu thuẫn nội bộ

- **File:** Same
- **Vấn đề:** Per NotebookLM citation #2: SCR-IV-02 UI table thiếu so_nam_kinh_nghiem/so_qd_cong_bo/ngay_qd_cong_bo (lỗi nội bộ với Inputs §2 + Entity §4 đều có)
- **TC hiện tại đã ghi đúng list 5 accordion theo Inputs/Entity** — nhưng spec UI table phải sync. Cần BA update SCR-IV-02 UI table thêm 3 field

### TC-TVV-002 (negative scenario coverage)

- **Vấn đề:** TC chỉ test cb_nv_dp_01 see TVV thuộc HN — không test edge case data leak qua list endpoint
- **Đề xuất:** Thêm sub-step "Verify response.data KHÔNG chứa TVV thuộc đơn vị khác" để catch BUG-CGTVV-013

---

## INVALID candidates (đã loại sau verify, ghi lại reasoning)

### ~~Initial bug candidate: TC-TVV-202 PATCH HOAT_DONG TVV ALLOWED~~
- **Reasoning:** NotebookLM xác nhận behavior đúng spec (CB NV cùng đơn vị có quyền sửa). TC source viết sai. Move issue sang TC source correction.

---

**Tổng:** 6 SPEC-CLARIFY pending BA + 3 TC source correction
