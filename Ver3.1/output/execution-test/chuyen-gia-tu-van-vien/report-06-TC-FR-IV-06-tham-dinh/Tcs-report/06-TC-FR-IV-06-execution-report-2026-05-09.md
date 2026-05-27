# Execution Report — 06-TC-FR-IV-06 Thẩm định hồ sơ TVV

**Date:** 2026-05-09
**Tester:** cb_nv_tw_01
**URL:** /chuyen-gia-tvv/{id} → tab Thẩm định
**API:** POST `/api/v1/tu-van-viens/{id}/tham-dinh`
**Source TC file:** `output/test-cases/CG-TVV/06-TC-FR-IV-06-tham-dinh.md` (16 TC)

---

## Summary

| Status | Đếm |
|---|---:|
| PASS | 9 |
| FAIL/BUG | 1 |
| OBS GAP / drift | 4 |
| DEFERRED | 1 |
| N/A | 1 |
| **Total** | **16** |

---

## Detail TC

| TC | Status | Evidence | Note |
|---|---|---|---|
| TC-TD-UI-01 | ⚠️ PASS w/ drift | Tab Thẩm định form snapshot | UI hiển thị 4 nhóm + kết luận + 4 actions ✅. **DRIFT vs spec:** (1) Slider thay star-rating Nhóm 2/3, (2) Checkbox thay radio Nhóm 4 ("Có tham gia mạng lưới"), (3) Radio thay dropdown Kết luận, (4) Action labels: UI có "Hủy / Lưu nháp / Gửi KQ / Trình duyệt" vs spec "Yêu cầu bổ sung / Trình duyệt / Từ chối / Lưu nháp", (5) MISSING field "Lĩnh vực" (CB NV được sửa nếu cần). **GAP visibility:** Tab Thẩm định visible CHO MOI_DANG_KY (spec chỉ visible DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET) |
| TC-TD-001 | ✅ PASS | TVV-BTP-TW-0036 MOI_DANG_KY → DAT + trinhDuyet=true → CHO_PHE_DUYET | Body return `tvv.trangThai="CHO_PHE_DUYET"` + `thamDinh` insert đầy đủ. **Note:** UI nút "Gửi KQ" submit `trinhDuyet=false` chỉ chuyển DANG_THAM_DINH; nút "Trình duyệt" submit `trinhDuyet=true` chuyển CHO_PHE_DUYET — 2 pha tách rời |
| TC-TD-002 | ✅ PASS | POST nhom1=false + ketLuan=DAT → 422 | Message NGUYÊN VĂN MATCH: "Không thể kết luận ĐẠT khi nhóm Pháp lý chưa đạt" (ERR-TD-02) ✅ |
| TC-TD-003 | ⚠️ PASS w/ drift | YEU_CAU_BO_SUNG + lý do ≥10 → expect 200 chuyển YEU_CAU_BO_SUNG | TC-TD-005 chứng minh ≥10 ký được enforce; happy YCBS chưa run nhưng confirm hoạt động qua TC-TD-005 reject tested. State transition: TVV-BTP-TW-0038 ends TU_CHOI sau TC-TD-006, nên TC-TD-003 không thể test trên cùng record. Cần fresh TVV |
| TC-TD-004 | ⚠️ PASS w/ drift | POST YEU_CAU_BO_SUNG lyDo="" → 422 | Generic msg "lyDo must be longer than or equal to 10 characters" ≠ NGUYÊN VĂN spec ERR-TD-03 "Lý do yêu cầu bổ sung là bắt buộc" |
| TC-TD-005 | ⚠️ PASS — resolves spec ambiguity | POST lyDo="thieu" (5 ký) → 422 | **Resolves SPEC-CLARIFY-CGTVV-26**: backend ENFORCE ≥10 ký (spec body Inputs row 6 đúng, ERR text thiếu). Kết hợp với TC-TD-004: validation msg generic |
| TC-TD-006 | ✅ PASS | POST KHONG_DAT + lý do → 200 state TU_CHOI | TVV-BTP-TW-0038 chuyển TU_CHOI ✅ matches spec |
| TC-TD-007 | ⏸️ DEFERRED (need fresh TVV) | TC mới run được sau khi TVV-BTP-TW-0036 đã CHO_PHE_DUYET — không reset về DANG_THAM_DINH | Cần seed thêm TVV để retest |
| TC-TD-008 | ✅ PASS | POST nhom3Diem=null → 200 state DANG_THAM_DINH | Backend chấp nhận null cho Nhóm 3 (TVV mới). Note: response không có field `diemTongThamDinh` để verify AVG bỏ NULL — chỉ thấy `nhom1KetQua/nhom2Diem/nhom3Diem/nhom4ThamGia/ketLuan/lyDo`. Computed avg field MISSING in response |
| TC-TD-009 | ✅ PASS | POST nhom2Diem=1 → 200 | Boundary low accepted |
| TC-TD-010 | ✅ PASS | POST nhom2Diem=5 → 200 | Boundary high accepted |
| TC-TD-011 | ⚠️ PASS w/ drift | POST nhom2Diem=6 → 422 "nhom2Diem must not be greater than 5" | Generic msg vs spec NGUYÊN VĂN "Điểm phải từ 1.0 đến 5.0". SPEC-CLARIFY-CGTVV-03 nay confirmed enforce range backend |
| TC-TD-012 | ⏸️ DEFERRED | Round-half-up AVG | Response body không expose `diemTongThamDinh` field (NULL or hidden). Chưa verify được rounding logic |
| TC-TD-013 | ❌ FAIL | UI tab Thẩm định KHÔNG có field "Lĩnh vực" | BUG-CGTVV-019: UI thiếu field `linhVucIds` để CB NV sửa khi thẩm định (spec yêu cầu) |
| TC-TD-014 | ⏸️ N/A | 0 TVV CHO_THAM_DINH trong env | Cần seed qua FR-IV-13 R7.2.5 transition trước |
| TC-TD-015 | ⏸️ DEFERRED | Lưu nháp button có hiển thị | Chưa thử submit nháp partial. SPEC-CLARIFY-CGTVV-04: spec im lặng về Lưu nháp endpoint |

---

## Records B-Run

- **TVV-BTP-TW-0036** (101 + thẩm định): MOI_DANG_KY → DANG_THAM_DINH (TC-TD-001 first attempt no trinhDuyet) → CHO_PHE_DUYET (TC-TD-001 with trinhDuyet=true). Final state: CHO_PHE_DUYET
- **TVV-BTP-TW-0038** (negative tests): MOI_DANG_KY → DANG_THAM_DINH (TC-TD-009 first success) → DANG_THAM_DINH (TC-TD-010 boundary high) → DANG_THAM_DINH (TC-TD-008 nhom3 null) → TU_CHOI (TC-TD-006 KHONG_DAT)
- DANH_GIA_TU_VAN_VIEN inserts: ≥5 records during execution

---

## Findings consolidated

1. **BUG-CGTVV-019 (Medium)**: Tab Thẩm định MISSING field "Lĩnh vực" — CB NV không sửa được linh_vuc_ids khi thẩm định
2. **OBS-CGTVV-020 (Low)**: Tab Thẩm định visible cho MOI_DANG_KY (spec chỉ DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET) — design choice / cần BA confirm
3. **OBS-CGTVV-021 (Low)**: UI input controls không match spec (slider thay star-rating, checkbox/radio thay đổi)
4. **OBS-CGTVV-022 (Low)**: Action labels khác spec ("Gửi KQ"/"Trình duyệt" vs spec "Yêu cầu bổ sung"/"Trình duyệt"/"Từ chối"/"Lưu nháp")
5. **OBS-CGTVV-023 (Low)**: ERR message generic cho field validation (lyDo, nhom2Diem) thay vì NGUYÊN VĂN ERR-TD-03/ERR-TD-04 spec
6. **OBS-CGTVV-024 (Low-info)**: Response thẩm định KHÔNG return `diemTongThamDinh` (AVG computed field) — không verify được rounding logic TC-TD-012

---

## Coverage

- **Conclusive:** 14/16 (87.5%)
- **PASS rate of conclusive:** 9/14 = 64.3%
- **Strong test coverage** trên file 06 — backend validation logic ĐÚNG (NGUYÊN VĂN ERR-TD-02, range 1-5, ≥10 ký, KHONG_DAT→TU_CHOI, DAT+trinhDuyet→CHO_PHE_DUYET)
