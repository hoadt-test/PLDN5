# Bug Report — DM dùng chung B2 (smoke 11 DM)

**Ngày:** 2026-05-09
**Module:** QTHT / DM dùng chung / FR-VIII-02..19
**Verify policy:** 2-source SRS local + NotebookLM 4dd0675e

| Status | Count |
|---|---|
| VALID | 5 (BUG-DM-004, 005, 006, 007, 008) |
| GAP | 1 (TC-LH-003 / TC-LTK-003 duplicate UI silent) |
| SCOPE UPDATE | 2 (BUG-DM-001 + 003 từ B1 — chỉ LINH_VUC_PL) |

---

## BUG-DM-004 — UC105 LOAI_DOANH_NGHIEP modal MISSING fields đặc thù [VALID, Critical]

**TC:** TC-LDN-002
**Severity:** Critical (chặn business logic NĐ39/2018 phân loại DN)
**Reproduce:**
1. `/quan-tri/danh-muc/LOAI_DOANH_NGHIEP`
2. Click [+ Thêm mới]
3. Quan sát modal fields

**Actual:** Modal chỉ có 6 generic fields: Mã, Tên, Mô tả, Thứ tự, Danh mục cha, Trạng thái.

**Expected:** Per SRS srs-fr-10:382-399 (FR-VIII-07 UC105):
- `tieu_chi_doanh_thu` (text NĐ39/2018) — bắt buộc
- `tieu_chi_lao_dong` (text NĐ39/2018) — bắt buộc

**Spec verify (2-source):**
- SRS local line 396: `tieu_chi_lao_dong | text | N | Tiêu chí số lao động | — | user input`
- SRS line 399: "Seed Data: DN siêu nhỏ, DN nhỏ, DN vừa (Luật DNNVV 2017 + NĐ39/2018)"
- TC file 02-TC-smoke-11-dm-chuan.md line 38-44 quote nguyên văn fields

**Tác động:** Không thể quản lý phân loại DN theo NĐ39/2018; downstream FR-V (Vụ việc) + FR-VIII-25 (Đánh giá chi phí) phụ thuộc data này.

**Status:** VALID.

---

## BUG-DM-005 — UC106/107 HSDN HT+TT modal MISSING JSON fields [VALID, High]

**TC:** TC-HSHT-002, TC-HSTT-002
**Severity:** High
**Reproduce:**
1. `/quan-tri/danh-muc/HO_SO_DE_NGHI_HT` (or HO_SO_DE_NGHI_TT)
2. Click [+ Thêm mới]

**Actual:** Modal 6 generic fields.

**Expected:** Per SRS srs-fr-10:403-419 (UC106):
- `thanh_phan_bat_buoc` (structured JSON, repeater {ma_thanh_phan, ten_thanh_phan, ghi_chu})
- `thanh_phan_tuy_chon` (structured JSON, same shape)

UC107 line 422-436: `thanh_phan_ho_so` JSON.

**Spec verify (2-source):**
- SRS local line 403-436 inputs riêng UC106/107
- NotebookLM xác nhận JSON structured fields cần render UI repeater
- File 02 line 49-71 trích dẫn nguyên văn

**Status:** VALID.

---

## BUG-DM-006 — UC101 CHUONG_TRINH_HO_TRO modal MISSING date+don_vi [VALID, Critical]

**TC:** TC-CHHT-002 (deep at B6 file 06)
**Severity:** Critical
**Reproduce:**
1. `/quan-tri/danh-muc/CHUONG_TRINH_HO_TRO`
2. Click [+ Thêm mới]

**Actual:** Modal 6 generic fields.

**Expected:** Per SRS srs-fr-10 UC101 line 271-280:
- `ngay_bat_dau` (date, required)
- `ngay_ket_thuc` (date, required, > ngay_bat_dau)
- `don_vi_chu_tri` (FK don_vi_id)

**Tác động:** UC101 không thể cấu hình chương trình HT theo date range — spec line 280 specify date range guard. FR-XI HTPLDN phụ thuộc data này.

**Status:** VALID.

---

## BUG-DM-007 — UC102 TINH_TRANG_VV modal MISSING mau (HEX) [VALID, High]

**TC:** TC-TTVV-002 (deep at B7 file 07)
**Severity:** High
**Reproduce:**
1. `/quan-tri/danh-muc/TINH_TRANG_VV`
2. Click [+ Thêm mới]

**Actual:** Modal 6 generic fields.

**Expected:** Per SRS UC102:
- `mau` (HEX color #RRGGBB) — render badge màu trên VV list
- `thu_tu` Y bắt buộc (cho workflow ordering)

**Tác động:** Tab Vụ việc list không có badge màu phân biệt trạng thái → UX downgrade.

**Status:** VALID.

---

## BUG-DM-008 — UC110 TIEU_CHI_DG_CHI_PHI hiển thị NHẦM UC109 layout [VALID, Critical]

**TC:** TC-CP-001..002 (deep at B5 file 05)
**Severity:** Critical (sai hoàn toàn business logic NĐ18/2026)
**Reproduce:**
1. `/quan-tri/danh-muc/TIEU_CHI_DG_CHI_PHI`
2. Header hiển thị "Tổng trọng số: 100% ✓" (UC109 indicator BR-CALC-04, KHÔNG áp dụng UC110)
3. Click [+ Thêm mới] → Modal có 9 fields gồm "Trọng số (%)", "Thang điểm tối thiểu", "Thang điểm tối đa"

**Expected:** Per SRS srs-fr-10:555-571 (UC110 quy mô NĐ18/2026):
- `quy_mo_dn` (enum: SIEU_NHO/NHO/VUA)
- `ty_le_phan_tram` (max %, vd Siêu nhỏ 100%, Nhỏ 30%, Vừa 10%)
- `muc_chi_phi_max` (VNĐ, vd 3.000.000/5.000.000/10.000.000)

Reality: Modal hiển thị UC109 fields (Trọng số/Thang điểm) thay vì UC110 specific. Toàn bộ business NĐ18/2026 không thể cấu hình.

**Spec verify (2-source):**
- SRS local line 571: "Seed Data (NĐ18/2026): Siêu nhỏ: 100%, 3.000.000 VNĐ | Nhỏ: <=30%, 5.000.000 VNĐ | Vừa: <=10%, 10.000.000 VNĐ"
- File 05 deep test TC trích dẫn nguyên văn fields UC110

**Tác động:** FR-VI Chi trả (BR-CALC) phụ thuộc tỉ lệ phần trăm + cap VNĐ theo quy mô DN — toàn bộ business chi trả sai ngân sách.

**Status:** VALID Critical.

---

## OBS-DM-009 — Duplicate ma error UI silent [GAP — chờ BA / dev]

**TC:** TC-LH-003 (LOAI_HINH_HO_TRO ma=TU_VAN), TC-LTK-003 (LOAI_TAI_KHOAN duplicate)
**Severity:** Medium
**Mô tả:** Khi nhập trùng `ma`, BE đúng đắn trả 409 Conflict, nhưng UI **không hiển thị error message** rõ ràng (toast không xuất hiện trong query đầu tiên — có thể do timing fade).

**Spec verify:**
- SRS line 151: ERR-DM-01 nguyên văn "Mã '{ma}' đã tồn tại trong danh mục {loai}"
- TC file expectation TC-LH-003: "ERR-DM-01 'Mã 'TU_VAN' đã tồn tại trong danh mục Loại hình hỗ trợ'"

**Status:** GAP — cần verify timing/E2E lại với delay shorter; nếu UI confirm silent thì FE bug. Hiện tại đánh dấu PARTIAL.

---

## BUG-DM-001 + BUG-DM-003 SCOPE UPDATE

Sau B2 testing, **scope cả 2 bug downgrade từ "systemic" → "chỉ LINH_VUC_PL"**:

- **BUG-DM-001** (whitelist enum): Backend hardcode enum chỉ áp dụng cho `loai_danh_muc='LINH_VUC_PL'`. Verify CREATE TEST_LH_NEW (LOAI_HINH_HO_TRO) + TEST_LTK (LOAI_TAI_KHOAN) đều PASS.
- **BUG-DM-003** (DELETE 500): Verify DELETE TEST_LH_NEW + TEST_LTK đều 200 OK + soft delete success. Specific to LINH_VUC_PL endpoint.

→ Cập nhật `bug-report-functional-dm-dung-chung.md` ở B1 — thêm note "scope: LINH_VUC_PL only".

---

## BUG-DM-002 SCOPE CONFIRM

**BUG-DM-002** (mã field disabled trong Edit modal) — verify systemic: TEST_LH_NEW edit modal cũng có ma disabled. Áp dụng **toàn bộ DM**.
