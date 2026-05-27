# FR-07 W2.1 Quản lý DN — Phase B Aggregate Report

**Date**: 2026-05-09
**Tester**: Claude Code Phase B sweep (cb_nv_tw_01 + cb_nv_dp_01 + qtht_01)
**TC files executed**: 6/6 (B1-B6)
**Total TC**: 183
**Verification source**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + grep SRS local (`srs-fr-07-doanh-nghiep-v3.1.md` + `srs-v3.5.md` + `srs-fr-12-tv-chuyen-sau-v3.1.md` + `CHANGELOG-v3-to-v3.1.md`)

---

## A. Phase B summary per file

| File | TC | ✅ PASS | ⚠️ PARTIAL | 🚫 FAIL | ⏳ BLOCKED | 🔵 DEFERRED |
|------|---:|---:|---:|---:|---:|---:|
| B1 CRUD | 41 | 9 | 4 | 6 | 17 | 5 |
| B2 Search | 32 | 5 | 2 | 1 | 17 | 7 |
| B3 HSPL | 40 | 2 | 0 | 0 | 36 | 2 |
| B4 Lịch sử | 19 | 4 | 1 | 1 | 9 | 4 |
| B5 Chi trả | 18 | 3 | 1 | 0 | 12 | 2 |
| B6 Permission | 33 | 8 | 1 | 0 | 18 | 6 |
| **Total** | **183** | **31 (17%)** | **9 (5%)** | **8 (4%)** | **109 (60%)** | **26 (14%)** |

**Conclusion rate**: 31 PASS + 9 PARTIAL + 8 FAIL = **48 TC conclusive (26%)**. 109 BLOCKED + 26 DEFERRED = 135 (74%) requires data seed / cross-module / dev fix.

---

## B. Bugs VALID (9 total)

### Critical (1) — Block ship

| ID | Title | Component | Impact |
|----|-------|-----------|--------|
| BUG-DN-FUNC-005 | Phone validation reject 11-digit landline | SCR-V.III-02 form Điện thoại | Block edit DN có landline (mọi DN seed default đều bị) |

### Major (3)

| ID | Title | Component |
|----|-------|-----------|
| BUG-DN-FUNC-001 | Lĩnh vực KD textbox thay vì multi-select (Thay đổi 9 v3.1 chưa impl) | SCR-V.III-01 filter + SCR-V.III-02 form |
| BUG-DN-FUNC-006 | Detail/Edit không tách 2 URL (view-only mode missing) | SCR-V.III-02 routing |
| BUG-DN-FUNC-008 | Tab HSPL form thiếu 2 SRS field (`linh_vuc_id` + `file_dinh_kem`) | SCR-V.III-02 Tab 2 modal |

### Medium (3)

| ID | Title | Component |
|----|-------|-----------|
| BUG-DN-FUNC-003 | Form Tab Thông tin thiếu field "File đính kèm" | SCR-V.III-02 Tab 1 |
| BUG-DN-FUNC-007 | Doanh thu number precision loss (float32) | Spinbutton "Doanh thu (VNĐ)" |
| BUG-DN-FUNC-009 | Mã VV trong Tab Lịch sử HT không clickable | SCR-V.III-02 Tab 3 |

### Low (2)

| ID | Title | Component |
|----|-------|-----------|
| BUG-DN-FUNC-002 | Table list thiếu cột checkbox per row | SCR-V.III-01 table |
| BUG-DN-FUNC-004 | "Mã DN" không hiển thị field readonly trong form | SCR-V.III-02 Tab 1 |

---

## C. Observations (KHÔNG bug, chờ BA confirm)

| ID | Description |
|----|-------------|
| OBS-DN-001 | Role display drift: cb_nv_tw_01 (CB_NV_TW) UI hiện "CB_PD_TW" — TW only (cb_nv_dp_01 đúng "CB_NV_DP") |
| OBS-DN-002 | Currency symbol "đ" (Tab Chi trả) vs "₫" (Tab Lịch sử) — không nhất quán |
| OBS-DN-003 | Filter "Ngành nghề" extra (không trong SRS Inputs FR-V.III-02) |
| OBS-DN-004 | HSPL form có extra "Số/Ký hiệu" field (không trong SRS) |
| OBS-DN-005 | Modal "Xác nhận thay đổi" với diff cũ/mới — UI feature TỐT (ngoài SRS) |
| OBS-DN-PB-08 | Banner "Bộ Tư pháp — Cục Bổ trợ tư pháp" hardcoded — không reflect đúng đơn vị user |
| OBS-DN-PB-07 | Tab 4 Hồ sơ chi trả có 2 KPI bonus cards (ngoài SRS) — formalize? |

---

## D. Verification details — 2-source verify (per BUG)

| BUG | NotebookLM | SRS local | Status |
|-----|-----------|-----------|--------|
| BUG-DN-FUNC-001 | ✅ Multi-select FK→DANH_MUC required (Thay đổi 9) | ✅ CHANGELOG line 1427 + entity DOANH_NGHIEP_LINH_VUC | VALID |
| BUG-DN-FUNC-002 | (implied) | ✅ srs-fr-07:315 checkbox column | VALID |
| BUG-DN-FUNC-003 | (implied) | ✅ srs-fr-07:115 + :373 file_dinh_kem | VALID |
| BUG-DN-FUNC-004 | (implied) | ✅ srs-fr-07:350 Mã DN readonly | VALID |
| BUG-DN-FUNC-005 | ✅ "phone không có constraint format" | ✅ srs-fr-07:112 + srs-v3.5:1592 | VALID Critical |
| BUG-DN-FUNC-006 | ✅ NGUYÊN VĂN "URL: /doanh-nghiep/:id (xem) HOẶC /sua (chỉnh sửa)" | ✅ srs-fr-07:339 + CHANGELOG Thay đổi 6 | VALID Major |
| BUG-DN-FUNC-007 | (inferred VND không float) | ✅ srs-v3.5:1598 doanh_thu number | VALID Medium |
| BUG-DN-FUNC-008 | ✅ 11 fields list including linh_vuc_id + file_dinh_kem | ✅ srs-fr-12:534-547 | VALID Major |
| BUG-DN-FUNC-009 | (inferred per UX) | implied srs-fr-07:151 AC | VALID Medium |

---

## E. SPEC-CLARIFY mới phát sinh Phase B (8 entries)

DN-PB-01..08 đã list trong module-level Gap-report.

**Cộng dồn pre-existing Phase A SPEC-CLARIFY (DN-01..46) + DN-PB-01..08 = 54 SPEC-CLARIFY total pending BA**

---

## F. Critical paths verified

✅ **BR-AUTH-08 phân quyền 2 tầng**: cb_nv_tw_01 thấy 27 DN toàn cục, cb_nv_dp_01 (An Giang) chỉ 11 DN. IDOR URL cross-tenant DN-BCT-001 (HN) → "Không tìm thấy doanh nghiệp." (UI block + BE 404)

✅ **BR-AUTH-01 + TOTP 2FA**: OTP=666666 bypass env test. Login 3 role thành công.

✅ **ERR-DN-01 NGUYÊN VĂN**: "Tên doanh nghiệp là bắt buộc" — match SRS.

⚠️ **ERR-DN-02 NGUYÊN VĂN drift**: "Mã số thuế đã tồn tại trong hệ thống" — SRS = "Mã số thuế đã tồn tại" (extra "trong hệ thống").

✅ **Modal Xác nhận thay đổi (diff cũ/mới)**: Save flow trigger modal trước PUT — UX feature TỐT, aligns BR-DATA-05.

✅ **Counter sync KPI Tab 3**: DN-BCT-001 cột "Số lần HT=3" (list) khớp KPI 1 Tab 3 "Tổng vụ việc=3".

❌ **Lĩnh vực KD multi-select (Thay đổi 9 v3.1)**: KHÔNG implemented — UI textbox.

❌ **Phone validation 11-digit landline**: REJECT — block edit DN có landline (Critical regression).

❌ **URL view-only mode**: KHÔNG implement — `/doanh-nghiep/:id` cũng editable.

❌ **HSPL form 2 critical fields**: thiếu `linh_vuc_id` + `file_dinh_kem` — block toàn bộ workflow HSPL.

---

## G. Recommendations cho dev team

### Priority 1 (block ship)
1. **Fix BUG-DN-FUNC-005**: Loại bỏ regex 10-digit phone trên FE, hoặc nới rộng `^[0-9]{10,11}$` để accept landline.
2. **Fix BUG-DN-FUNC-006**: Implement view-only mode `/doanh-nghiep/:id` (readonly fields), edit chỉ khi `/sua` suffix.

### Priority 2 (Major — Thay đổi 9 v3.1 compliance)
3. **Fix BUG-DN-FUNC-001**: Convert Lĩnh vực KD filter + form thành multi-select FK DANH_MUC `loai='LINH_VUC_KINH_DOANH'`. Đảm bảo bảng junction DOANH_NGHIEP_LINH_VUC được tạo + UNIQUE constraint.
4. **Fix BUG-DN-FUNC-008**: Add 2 fields vào HSPL modal — `linh_vuc_id` (FK DANH_MUC select) + `file_dinh_kem` (upload PDF/image, max 20MB).

### Priority 3 (Medium)
5. **Fix BUG-DN-FUNC-003**: Add "File đính kèm" upload field vào form Tab Thông tin (form FR-V.III-01 Inputs row 19).
6. **Fix BUG-DN-FUNC-007**: Backend cast `doanh_thu` thành BIGINT/Long thay float32 để tránh precision loss.
7. **Fix BUG-DN-FUNC-009**: Mã VV trong Tab Lịch sử thành link/button → navigate `/vu-viec/{id}`.

### Priority 4 (Low + Observations)
8. Fix BUG-DN-FUNC-002 + 004 (UI compliance minor)
9. Verify OBS-DN-001 role mapping cho TW (cb_nv_tw_01 hiện "CB_PD_TW" badge)
10. Standardize currency symbol (OBS-DN-002): "₫" toàn bộ
11. Banner header dynamic theo đơn vị user (OBS-DN-PB-08)

---

## H. Next steps Phase C

- Phase C trigger khi SRS update file landing trong `input/srs-update-05-05-2026/`
- Phase B re-run sau dev fix BUG-DN-FUNC-005/006/008 (block ship critical)
- Re-test scope = 100% TC trong file affected (Option 1 full regression)

---

**— Hết Phase B Aggregate FR-07 W2.1 —**
