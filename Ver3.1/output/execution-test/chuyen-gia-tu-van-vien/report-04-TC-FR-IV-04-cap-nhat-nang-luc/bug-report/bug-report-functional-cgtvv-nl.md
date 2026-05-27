# Bug Report — CG-TVV NHT Năng lực (FR-IV-04)

**Date:** 2026-05-09
**Source TC:** `output/test-cases/CG-TVV/04-TC-FR-IV-04-cap-nhat-nang-luc.md`
**2-source verify:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + LOCAL `srs-fr-04-chuyen-gia-tvv- v3.1.md:361-429`

---

## BUG-CGTVV-018 — Form Năng lực thiếu nhiều fields theo SRS ⚠️ High

- **TC:** TC-NL-UI-01
- **Status:** VALID
- **Severity:** High (block core UC42 NHT cập nhật năng lực hồ sơ năng lực đầy đủ)
- **Repro:**
  1. Login cb_nv_tw_01
  2. Mở `/chuyen-gia-tvv/4929bde5-9b63-4272-908f-eb55b5692573` → tab Năng lực → "Cập nhật năng lực"
- **Expected (per spec FR-IV-04 + SCR-IV-03 Tab Năng lực):**
  - `trinh_do` (dropdown Cử nhân/Thạc sĩ/Tiến sĩ/Khác)
  - `so_nam_kinh_nghiem` (number ≥0)
  - `bang_cap_chi_tiet` (JSON array editor / bảng lặp dòng)
  - `chung_chi_chi_tiet` (JSON array)
  - `chung_chi_moi` (file upload PDF max 10MB tổng 50MB max 10 file)
  - `so_the_hanh_nghe`
  - `file_the_hanh_nghe` (PDF max 10MB)
  - `linh_vuc_ids` (multi)
  - `mo_ta_kinh_nghiem` (textarea max 5000)
  - `ghi_chu_cap_nhat` (max 2000)
- **Actual:** Form chỉ có:
  - Kinh nghiệm tư vấn (textbox 5000 ký) — chỉ 1 field tự do thay vì cả group năng lực
  - Chuyên ngành (textbox)
  - Lĩnh vực pháp luật (multi-select) ✅
  - Chứng chỉ hiện có (read-only list)
  - Thêm chứng chỉ mới (file upload — same drift format)
  - Ghi chú cập nhật (textbox 2000 ký) ✅
- **MISSING:** trinh_do, so_nam_kinh_nghiem (number), bang_cap_chi_tiet, chung_chi_chi_tiet (chỉ list display, không có editor), so_the_hanh_nghe, file_the_hanh_nghe
- **Impact:** NHT không thể cập nhật trình độ học vấn / số năm KN / số thẻ / bằng cấp chi tiết qua tab Năng lực — phải dùng SCR-IV-02 form chính. Chưa rõ có overlap không
- **2-source ref:** NotebookLM `srs-fr-04-chuyen-gia-tvv- v3.1.md:361-429` Tab Năng lực Inputs

---

## OBS-CGTVV-018 — ERR-NL-01 message generic "Forbidden" ≠ NGUYÊN VĂN spec 🔵 OBS

- **TC:** TC-NL-002
- **Status:** GAP (drift)
- **Severity:** Low
- **Repro:** Login nht_01 (DP/AG) → PATCH `/api/v1/tu-van-viens/{tw_id}/nang-luc` → 403 "Forbidden"
- **Expected NGUYÊN VĂN (per TC line 21):** "Bạn không có quyền cập nhật hồ sơ tư vấn viên này (khác đơn vị)" với code ERR-NL-01
- **Actual:** "Forbidden" generic + code ERR-PERM-SYS-00-01
- **Note:** Cb_nv_tw_01 cùng endpoint trả message khác: "ERR-NL-01: Chỉ Người hỗ trợ pháp lý mới được cập nhật hồ sơ năng lực" — tức là 2 nhánh permission check khác nhau, message inconsistent

---

## OBS-CGTVV-019 — File upload Năng lực dùng cùng format/limit drift 🔵 OBS

- **TC:** TC-NL-UI-01 (footer note)
- **Status:** GAP — same root cause BUG-CGTVV-015
- **Severity:** Low (cross-ref)
- **Detail:** UI Năng lực file uploader: "Tối đa 10 tệp. Định dạng: .doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif. Dung lượng tối đa: 20MB" (cùng pattern form chính). Spec yêu cầu PDF only, max 10MB/file, total 50MB. Fix một lần áp dụng cả 2 form

---

## NHT-only endpoint behavior — FINDING (chưa log bug, cần BA confirm)

- **Trigger:** cb_nv_tw_01 PATCH `/api/v1/tu-van-viens/{id}/nang-luc` → 403 ERR-NL-01 "Chỉ Người hỗ trợ pháp lý mới được cập nhật hồ sơ năng lực"
- **Spec:** FR-IV-04 = "NHT cập nhật năng lực" — NHT-only intended
- **NotebookLM SCR-IV-02:** "Quyền truy cập: NHT + CB NV cùng đơn vị: cập nhật/sửa hồ sơ TVV/CG cùng đơn vị" — implied CB NV CŨNG được sửa, ít nhất qua form chính
- **Question:** Tab Năng lực dùng endpoint riêng `/nang-luc` chỉ NHT, vs form chính `/{id}` PATCH cho cả NHT + CB NV. **Đây là design choice intended hay bug?**
- **SPEC-CLARIFY:** đã thêm vào Gap-report

---

## BUG candidate (additional, ngoài scope file 04 nhưng phát hiện)

- **NHT cannot CREATE TVV via POST `/api/v1/tu-van-viens` → 403 Forbidden**
- Per FR-IV-03 spec: NHT submit hồ sơ ứng viên là core capability
- Need verify: có endpoint riêng cho NHT submit không (ví dụ `/dang-ky-ung-vien`), hay cùng POST endpoint mà permission missing
- **Move to file 03 Phase B (`03-TC-FR-IV-03-13-dang-ky-tiep-nhan.md`) — out of scope file 04**

---

**Total bugs:** 1 High + 2 OBS Low + 1 finding cross-file
