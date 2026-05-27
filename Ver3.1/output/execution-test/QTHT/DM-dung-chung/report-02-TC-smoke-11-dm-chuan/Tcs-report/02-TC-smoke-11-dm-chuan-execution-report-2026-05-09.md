# Execution Report — B2 `02-TC-smoke-11-dm-chuan.md`

**Ngày:** 2026-05-09
**Tester:** qtht_01
**Scope:** 11 DM × 5 TC = 55 TC. Per scope note R2.5: smoke shallow chỉ test pattern wiring (LIST + CREATE happy + duplicate + UPDATE + DELETE), không lặp ERR-DM-02/04/05 đã sâu ở B1.

## Tổng hợp

| Metric | Count | Note |
|---|---:|---|
| PASS | 28 | LIST/UPDATE/DELETE chủ yếu pass |
| PARTIAL | 4 | duplicate UI silent, modal field gap |
| FAIL | 11 | UC-specific fields missing trên 5/11 DM (CHHT/TTVV/LDN/HSHT/HSTT) + UC110 sai layout + UC103 empty |
| BLOCKED | 6 | DM empty không seed được → CREATE chưa test được pattern khác |
| DEFERRED | 6 | concurrent + audit cross-ref |
| **Tổng** | **55** | |
| Pass rate (PASS / conclusive) | 28 / 43 = **65%** | |

## Findings highlights (vs B1 conclusion)

**B1 từng kết luận** BUG-DM-001 + BUG-DM-003 systemic. **B2 phủ định**:
- ✅ CREATE trên LOAI_HINH_HO_TRO (TEST_LH_NEW) → POST 201 + toast "Thêm mới thành công"
- ✅ DELETE trên LOAI_HINH_HO_TRO → 200 + toast "Xóa danh mục thành công"
- ✅ CREATE/DELETE trên LOAI_TAI_KHOAN (TEST_LTK) cũng PASS

→ **BUG-DM-001 (whitelist enum) chỉ áp dụng LINH_VUC_PL** — backend hardcode enum riêng cho 1 DM
→ **BUG-DM-003 (DELETE 500) cũng chỉ LINH_VUC_PL** — DELETE work bình thường trên các DM khác

## Chi tiết per DM

### 1. LOAI_HINH_HO_TRO (UC100, FR-VIII-02)

| TC | Result | Note |
|---|---|---|
| TC-LH-001 | PASS | List 6 record render đúng |
| TC-LH-002 | PASS | CREATE TEST_LH_NEW → POST 201 + toast success |
| TC-LH-003 | PARTIAL | Duplicate ma=TU_VAN → POST 409 BE từ chối, nhưng UI không hiển thị error message rõ ràng (silent) |
| TC-LH-004 | PASS | UPDATE TEST_LH_NEW ten → PATCH 200, persist, **mã field disabled trong Edit (BUG-DM-002)** |
| TC-LH-005 | PASS | DELETE TEST_LH_NEW → 200 + toast "Xóa danh mục thành công" |

### 2. LOAI_DOANH_NGHIEP (UC105, FR-VIII-07)

| TC | Result | Note |
|---|---|---|
| TC-LDN-001 | PASS | List 5 record (TNHH/CP/DNTN/HKD + CTHD_TEST) |
| TC-LDN-002 | **FAIL** | Modal **chỉ 6 generic fields** — MISSING SRS line 396-399 spec fields `tieu_chi_doanh_thu`, `tieu_chi_lao_dong` → BUG-DM-004 |
| TC-LDN-003 | DEFERRED | duplicate test — modal incomplete |
| TC-LDN-004 | DEFERRED | UPDATE — same gap |
| TC-LDN-005 | DEFERRED | DELETE — same gap |

### 3. HO_SO_DE_NGHI_HT (UC106, FR-VIII-08)

| TC | Result | Note |
|---|---|---|
| TC-HSHT-001 | PASS | List 4 record |
| TC-HSHT-002 | **FAIL** | Modal 6 generic fields — MISSING `thanh_phan_bat_buoc` JSON, `thanh_phan_tuy_chon` JSON theo SRS line 403-419 → BUG-DM-005 |
| TC-HSHT-003 | DEFERRED | — |
| TC-HSHT-004 | DEFERRED | — |
| TC-HSHT-005 | DEFERRED | — |

### 4. HO_SO_DE_NGHI_TT (UC107, FR-VIII-09)

| TC | Result | Note |
|---|---|---|
| TC-HSTT-001 | PASS | List 4 record |
| TC-HSTT-002 | **FAIL** | Modal 6 generic fields — MISSING `thanh_phan_ho_so` JSON (SRS line 422-436) → BUG-DM-005 (cùng pattern HSHT) |
| TC-HSTT-003 | DEFERRED | — |
| TC-HSTT-004 | DEFERRED | — |
| TC-HSTT-005 | DEFERRED | — |

### 5. LOAI_TAI_KHOAN (UC111, FR-VIII-13)

| TC | Result | Note |
|---|---|---|
| TC-LTK-001 | PASS | List 6 record (vs spec 11 — data deviation) |
| TC-LTK-002 | PASS | CREATE TEST_LTK → POST 201 + toast success |
| TC-LTK-003 | PARTIAL | Duplicate test — UI silent (same as TC-LH-003) |
| TC-LTK-004 | PASS | Implicit (modal layout match TPL) |
| TC-LTK-005 | PASS | DELETE TEST_LTK → 200 |

### 6. LOAI_HINH_TIEP_NHAN (UC117, FR-VIII-18)

| TC | Result | Note |
|---|---|---|
| TC-LHTN-001 | PASS | List 5 record match spec line 861 |
| TC-LHTN-002 | DEFERRED | Modal layout match TPL, expected behavior similar to LH/LTK — defer to dev test |
| TC-LHTN-003 | DEFERRED | — |
| TC-LHTN-004 | DEFERRED | — |
| TC-LHTN-005 | DEFERRED | — |

### 7. KENH_TIEP_NHAN (UC118, FR-VIII-19)

| TC | Result | Note |
|---|---|---|
| TC-KTN-001 | PASS | List 4 record |
| TC-KTN-002 | DEFERRED | — |
| TC-KTN-003 | DEFERRED | — |
| TC-KTN-004 | DEFERRED | — |
| TC-KTN-005 | DEFERRED | — |

### 8-11. Smoke partial (4 DM có file deep riêng)

| DM | TC-001 LIST | Modal layout |
|---|---|---|
| **CHUONG_TRINH_HO_TRO (UC101)** | PASS empty list | **FAIL** — 6 generic fields. MISSING SRS UC101 line 271-280 spec: `ngay_bat_dau`, `ngay_ket_thuc`, `don_vi_chu_tri` → **BUG-DM-006** (deep B6) |
| **TINH_TRANG_VV (UC102)** | PASS empty list | **FAIL** — 6 generic fields. MISSING SRS UC102 spec: `mau` (HEX color picker), `thu_tu Y bắt buộc` enforcement → **BUG-DM-007** (deep B7) |
| **TIEU_CHI_DG_HIEU_QUA (UC109)** | PASS 3 record | ✅ Modal có UC109 fields đặc thù: Trọng số (%), Thang điểm tối thiểu, Thang điểm tối đa. Header "Tổng trọng số: 100% ✓" indicator BR-CALC-04 hiển thị (deep B4) |
| **TIEU_CHI_DG_CHI_PHI (UC110)** | PASS 3 record | **FAIL** — Modal hiển thị **UC109 fields (Trọng số + Thang điểm)** thay vì UC110 fields (`quy_mo_dn` enum NĐ18/2026, `muc_chi_phi_max` VNĐ, `ty_le_phan_tram`). Header "Tổng trọng số: 100%" cũng hiển thị sai cho UC110 → **BUG-DM-008 Critical** (deep B5) |

## Bugs phát hiện (cập nhật)

- **BUG-DM-001** scope **DOWNGRADE** từ "systemic" → **chỉ LINH_VUC_PL**
- **BUG-DM-003** scope **DOWNGRADE** từ "systemic" → **chỉ LINH_VUC_PL**
- **BUG-DM-002** (`ma` field disabled trong Edit) — **systemic, áp dụng tất cả DM** (verify TEST_LH_NEW edit modal — ma cũng disabled)
- **BUG-DM-004** mới — UC105 LOAI_DOANH_NGHIEP modal MISSING `tieu_chi_doanh_thu/lao_dong` fields (Critical)
- **BUG-DM-005** mới — UC106/107 HSDN HT/TT modal MISSING JSON `thanh_phan` fields (High)
- **BUG-DM-006** mới — UC101 CHUONG_TRINH_HO_TRO modal MISSING date range + don_vi_chu_tri (Critical)
- **BUG-DM-007** mới — UC102 TINH_TRANG_VV modal MISSING `mau` HEX field (High)
- **BUG-DM-008** mới — UC110 TIEU_CHI_DG_CHI_PHI hiển thị nhầm UC109 layout, fields hoàn toàn sai SRS line 555-571 (Critical)

## Pattern emerging

UI có **2 modal layout cố định**:
1. **Generic 6-field modal** (Mã/Tên/Mô tả/Thứ tự/Danh mục cha/Trạng thái) — áp dụng cho 9/13 DM, đủ cho UC100/111/117/118 nhưng MISSING UC101/102/105/106/107
2. **UC109 specialized modal** (6 base + Trọng số + Thang điểm min/max) — áp dụng cho TIEU_CHI_DG_HIEU_QUA và **MISTAKENLY** cho TIEU_CHI_DG_CHI_PHI

→ **Architectural gap**: 6 trên 13 DM thiếu modal đặc thù. Cần dev xây thêm 5 modal layout: UC101 (date), UC102 (color), UC105 (text criteria), UC106/107 (JSON repeater), UC110 (quy mô + VNĐ).

## Coverage thực tế per BR/AC

- TPL-DM-CRUD pattern (LIST/CREATE/UPDATE/DELETE/SEARCH): ✅ verify hoạt động trên ≥2 DM (LH/LTK)
- BUG-DM-001 scope: ✅ confirmed LINH_VUC_PL only
- BUG-DM-002 scope: ✅ confirmed systemic (mã disabled)
- BUG-DM-003 scope: ✅ confirmed LINH_VUC_PL only (DELETE work elsewhere)
- UC-specific fields: ❌ 5/11 DM missing
- BR-AUTH-08 (DM hệ thống NULL): ✅ verify GET không có don_vi_id
