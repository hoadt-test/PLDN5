# Bug Report — CG-TVV Functional (FR-IV-01)

**Date:** 2026-05-09
**Source TC:** `output/test-cases/CG-TVV/01-TC-FR-IV-01-quan-ly-tvv-CRUD.md`
**2-source verify:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + LOCAL `srs-fr-04-chuyen-gia-tvv- v3.1.md`

> Mỗi entry có status:
> - `VALID`: cả 2 source xác nhận sai spec
> - `GAP`: 2 source mâu thuẫn / im lặng → SPEC-CLARIFY chờ BA

---

## BUG-CGTVV-013 — List endpoint không filter by donVi cho DP role 🚨 Critical

- **TC:** TC-TVV-002
- **Status:** VALID
- **Severity:** Critical (data leak)
- **Repro:**
  1. Login `cb_nv_dp_01` (Sở TP AG)
  2. GET `/api/v1/tu-van-viens?page=1&pageSize=50`
  3. Response: `meta.total=37`, `data.length=37` — gồm CẢ 35 TVV TW (BTP-TW)
- **Expected:** Per BR-AUTH-08 + spec TC-TVV-002 line 22: "Query có filter `don_vi_id=current_user.don_vi_id` ... Chỉ hiển thị 3 TVV thuộc HN; 2 TVV HP KHÔNG xuất hiện"
- **Actual:** List returns ALL 37 TVV irrespective of DP user's donViId
- **Note:** Detail GET enforce 403 đúng — chỉ list endpoint rò rỉ. UX confusing: thấy TVV trong list nhưng click vào → 403
- **2-source ref:**
  - NotebookLM: BR-AUTH-08 enforce phạm vi đơn vị quản lý cho CB NV DP/BN (chỉ TW có ngoại lệ)
  - SRS local: `srs-fr-04-chuyen-gia-tvv- v3.1.md` BR-AUTH-08 row + Permission Matrix

---

## BUG-CGTVV-014 — Form SCR-IV-02 thiếu 3 field Phụ lục 1 BTP + bảng lặp dòng ⚠️ High

- **TC:** TC-TVV-UI-02
- **Status:** VALID
- **Severity:** High (block xuất Phụ lục 1 BTP)
- **Repro:** Mở `/chuyen-gia-tvv/tao-moi`
- **Expected (per NotebookLM + SRS Inputs §2 + Entity §4):**
  - Nhóm 2 (Thông tin nghề nghiệp) PHẢI có:
    - `bang_cap_chi_tiet` (bảng lặp dòng: tên trường, năm tốt nghiệp, chuyên ngành)
    - `chung_chi_chi_tiet` (bảng lặp dòng: tên chứng chỉ, ngày cấp, nơi cấp)
    - `so_nam_kinh_nghiem` (number ≥0 — đổi từ free-text)
    - `file_the_hanh_nghe` (PDF max 10MB, bắt buộc nếu Loại=TVV)
  - Nhóm 5 (mới — A-ITEM-03): `so_qd_cong_bo` (text), `ngay_qd_cong_bo` (date)
- **Actual:** UI có:
  - "Kinh nghiệm tư vấn" textbox free-text (sai kiểu — phải `number`)
  - "Bằng cấp chi tiết" + "Chứng chỉ chi tiết" KHÔNG có (form chỉ có "Chứng chỉ hành nghề / Chuyên ngành" textbox đơn)
  - File thẻ hành nghề riêng KHÔNG có
  - "Số QĐ công bố" + "Ngày QĐ công bố" KHÔNG có
  - "Chức vụ" + "Nơi công tác" KHÔNG có (mặc dù Spec UI table có ✅ — confirm fully missing)
- **Impact:** Cán bộ không nhập được dữ liệu yêu cầu để xuất mẫu Phụ lục 1 QĐ 1322/QĐ-BTP — block compliance
- **2-source ref:**
  - NotebookLM citation #3 (CR Q-03 BA chốt) + #4 (Inputs row 13/14/15/21/22)
  - SRS local: `srs-fr-04-chuyen-gia-tvv- v3.1.md` Inputs §2 FR-IV-01

---

## BUG-CGTVV-015 — File upload nhóm "File đính kèm" sai format/limit ⚠️ High

- **TC:** TC-TVV-UI-02
- **Status:** VALID
- **Severity:** High
- **Repro:** Mở `/chuyen-gia-tvv/tao-moi` → Nhóm 4 "File đính kèm"
- **Expected (per NotebookLM + SRS UI §3 row 5.1):**
  - Format: **PDF only**
  - Max 10MB/file, **tổng 50MB**, max 10 file
  - Quét virus ClamAV 30s
- **Actual UI text:** "Tối đa 10 tệp. Định dạng: .doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif. Dung lượng tối đa: **20MB**"
- **Drift:** Format mở rộng (8 format vs 1 PDF) + total 20MB vs spec 50MB
- **Impact:** Cho upload non-PDF có thể vi phạm yêu cầu format Cổng PLQG; total 20MB nhỏ hơn 50MB nên còn an toàn nhưng inconsistent
- **2-source ref:** NotebookLM citation #2 (SCR-IV-02 row 5.1) + #4 (Inputs row 20)

---

## BUG-CGTVV-016 — Validation error message drift (4 field) 🟡 Medium

- **TC:** TC-TVV-102, TC-TVV-104, TC-TVV-109 (+ TC-TVV-103 minor drift)
- **Status:** VALID
- **Severity:** Medium (UX inconsistent)
- **Repro:** POST `/api/v1/tu-van-viens` với invalid input từng field
- **Expected NGUYÊN VĂN spec:**
  - Empty hoTen: "Họ tên là bắt buộc" (ERR-TVV-01)
  - Bad email: "Email không hợp lệ" (ERR-TVV-03)
  - Bad loaiTvv: "Loại phải là Tư vấn viên/Chuyên gia" (ERR-TVV-09)
  - Dup CCCD: "Số Căn cước công dân đã tồn tại" (ERR-TVV-02)
- **Actual:**
  - hoTen empty: `"hoTen must be longer than or equal to 1 characters"` (generic class-validator message)
  - email: `"email must be an email"` (generic)
  - loaiTvv: `"loaiTvv must be one of the following values: TVV, CG"` (generic)
  - CCCD dup: `"CCCD đã tồn tại trong hệ thống"` (gần đúng nhưng dùng "CCCD" abbreviation thay "Số Căn cước công dân")
- **Impact:** UX không match SRS NGUYÊN VĂN; testers không assert exact match được
- **2-source ref:** NotebookLM citation #2 (SCR-IV-02 row 2.4 "Lỗi rỗng: 'Họ tên là bắt buộc'", row 2.7, row 2.8)

---

## BUG-CGTVV-017 — POST trả 409 generic ERR-STATE-SYS-00-01 cho data fresh 🟡 Medium-High

- **TC:** TC-TVV-602
- **Status:** VALID (cần investigate)
- **Severity:** Medium-High (block test workflow)
- **Repro:** POST `/api/v1/tu-van-viens` với CCCD/email/dienThoai unique fresh, toChucChinhId hợp lệ, ≥3 lần liên tiếp đều trả 409
- **Expected:** 201 Created
- **Actual:** 409 `"Bản ghi đã tồn tại — vui lòng thử lại"` — generic, không chỉ field nào collision
- **Pattern observed:** TC-101/502/507 thành công, các POST sau đó (v3..v8) đều 409 dù data fresh
- **Possible cause:** seqId race condition, hoặc 1 unique constraint trên field khác (ngày tạo, transaction-level cache)
- **Impact:** Block automated tests sau N lần POST. Không reproduce được sau cùng pattern
- **Action:** Cần BE/DBA inspect — 409 message phải point đến field cụ thể (ERR-STATE-SYS-00-01 quá chung)

---

## OBS-CGTVV-013 — UI có 10 tab vs spec 7 tab (gain 3 tab) 🔵 OBS GAP

- **TC:** TC-TVV-UI-01
- **Status:** GAP (spec rõ 7 tab nhưng UI thêm 3 tab có thể là design enhancement)
- **Severity:** Low (UX choice)
- **Detail:**
  - Spec: 7 tab — Đang HD / Tạm dừng / Mới ĐK / Chờ TĐ / Đang TĐ / Y/c BS / Chờ PD (CB PD only)
  - UI: 10 tab — thêm CHO_KICH_HOAT / TU_CHOI / VO_HIEU_HOA
- **Spec rationale:** "Cán bộ muốn tra cứu hồ sơ ở các trạng thái này sẽ phải dùng bộ lọc dropdown 'Trạng thái' (chứa đủ 10 trạng thái)" — tức là design intentional dùng filter, không tab
- **SPEC-CLARIFY-CGTVV-501:** UI extra tabs có gây confusion vs filter dropdown không? BA decide giữ 10 tab hay revert 7 tab?

---

## OBS-CGTVV-014 — Tab badge "Mới đăng ký 1 0" hiển thị tách số 🔵 OBS GAP

- **TC:** TC-TVV-UI-03
- **Status:** GAP (UI rendering issue)
- **Severity:** Low
- **Detail:** Tab text node hiển thị "Mới đăng ký 1 0" — số 10 bị tách thành "1 0" qua a11y tree (có thể CSS gap quá rộng giữa label + badge)
- **Verify trên thực UI screenshot cần thiết để confirm visual**

---

## OBS-CGTVV-015 — Tab "Mới đăng ký" filter chỉ MOI_DANG_KY (không gộp YEU_CAU_BO_SUNG) 🔵 OBS GAP

- **TC:** TC-TVV-003
- **Status:** GAP (TC viết theo §3 line 197 nhưng implementation dùng tab tách)
- **Severity:** Low
- **Detail:** Spec line 197 nói "Mới đăng ký" gộp 2 trạng thái MOI_DANG_KY + YEU_CAU_BO_SUNG. Implementation tách 2 tab riêng. Tab "Mới đăng ký" chỉ filter `trangThai=MOI_DANG_KY`
- **SPEC-CLARIFY-CGTVV-503:** Spec table SCR-IV-01 chỉ định 7 tab tách rời, nhưng note line 197 trong text body bảo gộp — mâu thuẫn nội bộ SRS

---

## OBS-CGTVV-016 — Backend không trim whitespace cho cccd/email 🔵 OBS GAP

- **TC:** TC-TVV-503, TC-TVV-504
- **Status:** GAP (spec im lặng)
- **Severity:** Low
- **Detail:** POST với cccd `"  099201202503  "` → 422 "must be shorter than or equal to 12 characters" — backend KHÔNG trim trước validate
- **NotebookLM:** "hoàn toàn không có thông tin nào đề cập về trim whitespace ... thường ở Technical Design"
- **SPEC-CLARIFY-CGTVV-504:** Yêu cầu backend trim trước validate hay reject leading/trailing whitespace?

---

## INVALID — Withdrawn after 2-source verify

### ~~BUG candidate TC-TVV-202~~ → INVALID
- TC viết: "KHÔNG sửa được TVV HOAT_DONG (chỉ NHT cùng đơn vị qua FR-IV-11)"
- NotebookLM xác nhận: "**CB NV cùng đơn vị ĐƯỢC PHÉP sửa**, BR-FLOW-03 không áp cho TVV HOAT_DONG (chỉ áp 'Đã duyệt'/'Hoàn thành' workflow entities). TVV chỉ bị block khi `VO_HIEU_HOA`"
- Behavior thực tế (PATCH 200) PHÙ HỢP spec
- → **Loại khỏi bug-report. Move to Gap-report — TC source `01-TC-FR-IV-01-quan-ly-tvv-CRUD.md` line 46 cần sửa**

---

**Total bugs:** 7 (1 Critical + 2 High + 4 Medium/OBS) — 4 OBS GAP chờ SPEC-CLARIFY
