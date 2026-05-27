# Bug Report — CG-TVV Thẩm định (FR-IV-06)

**Date:** 2026-05-09
**Source TC:** `output/test-cases/CG-TVV/06-TC-FR-IV-06-tham-dinh.md`
**2-source verify:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + LOCAL `srs-fr-04-chuyen-gia-tvv- v3.1.md:484-552`

---

## BUG-CGTVV-019 — Tab Thẩm định MISSING field "Lĩnh vực" 🟡 Medium

- **TC:** TC-TD-013, TC-TD-UI-01
- **Status:** VALID
- **Severity:** Medium
- **Repro:** Login cb_nv_tw_01 → mở `/chuyen-gia-tvv/{id}` → tab Thẩm định
- **Expected (per spec UI table SCR-IV-03 Tab Thẩm định row "Lĩnh vực"):** "multi-select (CB NV được sửa nếu cần)" — phục vụ TC-TD-013
- **Actual:** Form không có field/control nào cho linh_vuc_ids — CB NV không sửa được lĩnh vực khi thẩm định
- **Impact:** Khi thẩm định nếu CB NV phát hiện lĩnh vực nhập sai/cần thêm, phải back qua tab Hồ sơ → Sửa hồ sơ tách rời (extra step)
- **2-source ref:** SRS local `srs-fr-04-chuyen-gia-tvv- v3.1.md` SCR-IV-03 Tab Thẩm định Inputs row 7 + TC-TD-013

---

## OBS-CGTVV-020 — Tab Thẩm định visible cho MOI_DANG_KY 🔵 OBS GAP

- **TC:** TC-TD-UI-01
- **Status:** GAP (spec restrictive vs UI permissive)
- **Severity:** Low (design choice — UI more flexible)
- **Detail:**
  - Spec TC-TVV-005 line 25: "Thẩm định (chỉ visible nếu DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET)"
  - UI: tab Thẩm định visible CHO MOI_DANG_KY và submit → backend chấp nhận, transition MOI_DANG_KY → DANG_THAM_DINH (TC-TD-001/006/008/009/010 tested)
- **Impact:** Có thể bypass step "Tiếp nhận hồ sơ" (D.2.1 OUT — gộp 1 thao tác). Cần BA confirm: UI behavior phù hợp với D.2.1 OUT design intent (gộp Tiếp nhận + Bắt đầu thẩm định) hay là bug visibility scope?
- **SPEC-CLARIFY-CGTVV-511 (đã thêm Gap-report)**

---

## OBS-CGTVV-021 — UI input controls không match spec 🔵 OBS

- **TC:** TC-TD-UI-01
- **Status:** GAP — design drift
- **Severity:** Low
- **Detail:**
  | Control | Spec | UI thực tế |
  |---|---|---|
  | Nhóm 2 Năng lực điểm | star-rating 1-5 | Slider 1-5 |
  | Nhóm 3 Hiệu quả điểm | star-rating 1-5 | Slider 1-5 |
  | Nhóm 4 Mạng lưới | radio Có/Không | Checkbox "Có tham gia" |
  | Kết luận | dropdown 3 lựa chọn | Radio 3 lựa chọn |
- **Impact:** UX design choice; backend chấp nhận giá trị giống nhau (boolean true/false, number 1-5, enum DAT/KHONG_DAT/YEU_CAU_BO_SUNG)
- **Recommend:** BA quyết định giữ design hiện tại hay sync với spec

---

## OBS-CGTVV-022 — Action button labels khác spec 🔵 OBS

- **TC:** TC-TD-UI-01
- **Status:** GAP
- **Severity:** Low
- **Detail:**
  - Spec: "Yêu cầu bổ sung / Trình duyệt (chỉ khi kết luận DAT) / Từ chối / Lưu nháp"
  - UI: "Hủy / Lưu nháp / **Gửi KQ** / Trình duyệt"
  - "Gửi KQ" gộp 3 hành động (YCBS/Trình duyệt/Từ chối) — chỉ chuyển trạng thái theo `ketLuan` field
  - "Trình duyệt" tách riêng — submit `trinhDuyet=true` → DANG_THAM_DINH → CHO_PHE_DUYET
- **Risk:** Tester không biết action nào tương ứng spec — confusing
- **Note:** Behavior backend đúng spec (DAT + trinhDuyet=true → CHO_PHE_DUYET, KHONG_DAT → TU_CHOI, YEU_CAU_BO_SUNG → YEU_CAU_BO_SUNG)

---

## OBS-CGTVV-023 — ERR message generic cho field validation 🔵 OBS

- **TC:** TC-TD-004, TC-TD-005, TC-TD-011
- **Status:** GAP — same family BUG-CGTVV-016
- **Severity:** Low
- **Detail:**
  - lyDo empty/short: "lyDo must be longer than or equal to 10 characters" vs spec ERR-TD-03 "Lý do yêu cầu bổ sung là bắt buộc"
  - nhom2Diem=6: "nhom2Diem must not be greater than 5" vs spec NGUYÊN VĂN ERR-TD ranger
- **Note:** Spec NGUYÊN VĂN error TD-02 "Không thể kết luận ĐẠT khi nhóm Pháp lý chưa đạt" ✅ MATCHED — chứng tỏ một số message đã được override; cần override tất cả

---

## OBS-CGTVV-024 — Response thẩm định không expose `diemTongThamDinh` 🔵 OBS

- **TC:** TC-TD-008, TC-TD-012
- **Status:** GAP (info verification)
- **Severity:** Low (data hiding — chưa block bug, nhưng test verify không thực hiện được)
- **Detail:** Response body `thamDinh` object chỉ có nhom1KetQua/nhom2Diem/nhom3Diem/nhom4ThamGia/ketLuan/lyDo/ngayThamDinh — không expose `diemTongThamDinh` (AVG computed). Cần expose để test rounding logic TC-TD-012 (round-half-up)

---

## CONFIRMED resolutions (đã được test)

### TC-TD-005 (lý do <10 ký) → resolves SPEC-CLARIFY-CGTVV-26 (TC source)
- TC source ghi: "SPEC-CLARIFY-CGTVV-26: SRS có ràng buộc ≥10 ký không?"
- Backend ENFORCE ≥10 ký validation rule (test 422 với "thieu" 5 ký) → ERR-TD-03 spec body Inputs row 6 đúng

---

**Total bugs:** 1 Medium VALID + 5 OBS GAP
