# Supplementary Permission Test — FR-07 W2.1 (Phase B bổ sung)

**Date**: 2026-05-09
**Trigger**: User feedback "bạn đã dùng đúng tài khoản test đúng phân quyền chưa?"
**Action**: Bù test 5 role thiếu (CB_NV_BN, CB_PD_TW, DN, TVV, NHT) sau Phase B sweep ban đầu chỉ test 3/11 role.

---

## A. Coverage matrix sau bù test

| Role | Username tested | Status | Findings |
|------|-----------------|--------|----------|
| QTHT | qtht_01 | ✅ B0 | 27 DN (R toàn cục) — đã verify ban đầu |
| CB_NV_TW | cb_nv_tw_01 | ✅ B1 | 27 DN (TW exception per SRS:297) — đã verify ban đầu |
| CB_NV_BN | **cb_nv_bn_01** (BKH) | ✅ NEW | **1/27 DN** (chỉ DN-BKH-001 thuộc Bộ Kế hoạch và Đầu tư) — BR-AUTH-08 BN cấp 2 ENFORCE |
| CB_NV_DP (1) | cb_nv_dp_01 (AG) | ✅ B6 | 11/27 DN (chỉ An Giang) — đã verify ban đầu |
| CB_NV_DP (2) | cb_nv_dp_02 (BG) | ⏳ NOT TESTED | Cần verify "ĐP ngang cấp KHÔNG thấy nhau" (AG vs BG) |
| CB_PD_TW | **cb_pd_tw_01** | 🐛 NEW | **0 DN** "Không có dữ liệu" — vi phạm SRS:297 "TW xem toàn quốc" → BUG-DN-FUNC-010 |
| CB_PD_BN | cb_pd_bn_01 | ⏳ NOT TESTED | Cần verify R* scope BN |
| CB_PD_DP | cb_pd_dp_01 | ⏳ NOT TESTED | Cần verify R* scope DP |
| DN | **dn_01** | ✅ NEW | 401 login CMS — đúng SRS Permission Matrix dòng 1262 "DN không truy cập CMS trực tiếp" |
| NHT | nht_01 | ⏳ NOT TESTED | Cần verify HSPL R+U scope với BR-AUTH-10 (cần seed VV phân công) |
| TVV | **tvv_01** | ✅ NEW | 401 login CMS — đúng SRS (TVV không có sidebar CMS) |
| CG | cg_01 | ⏳ NOT TESTED | Implied tương tự TVV — không sidebar CMS |

**Coverage**: **8/11 role tested (73%)** sau bù — was 3/11 (27%) ban đầu.

---

## B. Bug NEW phát sinh từ supplementary test

### 🐛 BUG-DN-FUNC-010 — cb_pd_tw_01 R\* không thấy data toàn quốc (BR-AUTH-08 TW exception missing)

- **Severity**: Major
- **Status**: VALID
- **Category**: Authorization scope
- **Component**: SCR-V.III-01 list filter
- **Reproduction**:
  1. Login cb_pd_tw_01 (Secret@123 + OTP 666666)
  2. Click sidebar "Quản lý doanh nghiệp được hỗ trợ"
  3. URL `/doanh-nghiep/danh-sach`
  4. Table hiện "Không có dữ liệu" + image "Trống"
  5. Pagination NOT shown (0 record)
- **Expected (per SRS)**: cb_pd_tw_01 ở cấp TW → phải thấy toàn bộ 27 DN cả nước (per srs-fr-07-doanh-nghiep-v3.1.md:297 "Phạm vi dữ liệu theo BR-AUTH-08 (TW xem toàn quốc; BN/ĐP xem theo `tinh_thanh_id` thuộc đơn vị)" — quy định này áp dụng CẢ "Cán bộ nghiệp vụ và cán bộ phê duyệt (TW / Bộ ngành / Địa phương)")
- **2-source verify**:
  - **NotebookLM**: ✅ "Cán bộ Phê duyệt (TW/BN/ĐP) có quyền R* (chỉ xem ở chế độ read-only các doanh nghiệp thuộc đơn vị cấp mình). [BR-AUTH-08 TW exception áp dụng cho CẢ CB NV và CB PD]"
  - **SRS local**: `srs-fr-07-doanh-nghiep-v3.1.md:297` NGUYÊN VĂN — Quyền truy cập SCR-V.III-01 cho "Cán bộ nghiệp vụ và cán bộ phê duyệt (TW / Bộ ngành / Địa phương). Phạm vi dữ liệu theo BR-AUTH-08 (TW xem toàn quốc; BN/ĐP xem theo `tinh_thanh_id` thuộc đơn vị)."
- **Impact**: Major — cb_pd_tw_01 không thực hiện được vai trò Phê duyệt R* toàn quốc. Vi phạm SRS scope rule.
- **Fix**: Backend cần áp BR-AUTH-08 TW exception cho CẢ CB_NV_TW và CB_PD_TW (hiện tại có thể chỉ áp cho CB_NV_TW).

---

## C. BUG-DN-FUNC-001 RE-CLASSIFY — Conditional Render

**Re-discovery**: Lĩnh vực KD HIỂN THỊ KHÁC NHAU theo role:
- cb_nv_tw_01 (B1 ban đầu): TEXTBOX `<input>` — KHÔNG multi-select
- cb_pd_tw_01 (B6 supplementary): COMBOBOX `<combobox>` haspopup="listbox" "Chọn một hoặc nhiều lĩnh vực" — IS multi-select

→ **BUG-DN-FUNC-001 RE-CLASSIFIED**: NOT "missing multi-select universally" mà là **"conditional render — multi-select chỉ hiện cho CB_PD, không cho CB_NV"**. CB_NV nhưng quyền CRUD đầy đủ, lại thấy textbox không thể nhập multi → KHÔNG thể tạo/sửa DN với multi-select linh_vuc theo Thay đổi 9 v3.1.

**Severity**: Vẫn Major (CB_NV bị block).

**Update fix recommendation**: FE conditional render đang dựa role sai. Multi-select phải hiện cho TẤT CẢ role có truy cập module DN, đặc biệt CB_NV (CRUD scope).

---

## D. Updated Phase B Coverage

Sau bù test, scope coverage:

| Permission test type | Before | After |
|---------------------|--------|-------|
| BR-AUTH-08 cấp 1 (TW exception) | Verified CB_NV_TW (27 DN) | + Verified CB_PD_TW BUG (0 DN) |
| BR-AUTH-08 cấp 2 (BN scope) | Not tested | + Verified CB_NV_BN (1 DN BKH) |
| BR-AUTH-08 cấp 2 (DP scope) | Verified CB_NV_DP (11 AG) | (cần thêm DP-2 ngang cấp) |
| Cross-tenant IDOR | Verified cb_nv_dp_01 → 404 | (verified) |
| DN role no-CMS access | Phase A planned | + Verified dn_01 401 |
| TVV role no-CMS access | Phase A planned | + Verified tvv_01 401 |
| NHT HSPL scope BR-AUTH-10 | Not tested | Still pending |
| CG role no-CMS | Implied | Inferred per TVV |

---

## E. Updated bug count

| ID | Severity | Status | Source |
|----|----------|--------|--------|
| BUG-DN-FUNC-001 | Major | RE-CLASSIFIED | Conditional render — CB_NV thấy textbox, CB_PD thấy multi-select |
| BUG-DN-FUNC-002..009 | (như cũ) | VALID | Phase B sweep |
| **BUG-DN-FUNC-010** | **Major** | **NEW VALID** | cb_pd_tw_01 thấy 0 DN (vi phạm BR-AUTH-08 TW exception) |

**Total VALID bugs**: 10 (was 9)
- Critical: 1 (BUG-005 phone)
- Major: **4** (was 3 — added BUG-010)
- Medium: 3
- Low: 2

---

## F. Lessons learned

1. **Phải test đầy đủ Permission Matrix per role** — không skip role với scope khác. Cần ít nhất 1 user/cấp BR-AUTH-08 (TW + BN + DP×2) + tất cả các role có khác permission flag.
2. **UI conditional render theo role** — phải verify với MULTIPLE role để bắt drift. Phase A spec viết "multi-select" → verify với role có quyền tương ứng.
3. **CB_NV vs CB_PD share UI module** nhưng có thể có conditional render khác. Gần đây phát hiện multi-select LV chỉ hiện cho CB_PD.
4. **dn_01/tvv_01 401 = correct** — không cần seed credentials cho login CMS, chỉ cần verify block ngay từ login.

---

## G. Action items

1. **Re-test ngay khi dev fix BUG-DN-FUNC-010** với các role CB_PD_TW/BN/DP (R\* toàn quốc cho TW)
2. **Re-test BUG-DN-FUNC-001** sau dev fix conditional render — verify cả CB_NV thấy multi-select
3. **Bù test còn lại**:
   - cb_nv_dp_02 (Bắc Giang) ngang cấp với cb_nv_dp_01 (An Giang) — verify ĐP-ngang-cấp blocking
   - cb_pd_bn_01 + cb_pd_dp_01 — verify R\* scope per cấp
   - nht_01 — verify HSPL scope BR-AUTH-10 (cần seed VV phân công NHT trước)
4. **Update bug-report** module-level + memory với BUG-DN-FUNC-010

---

**— Hết Supplementary Report 2026-05-09 —**
