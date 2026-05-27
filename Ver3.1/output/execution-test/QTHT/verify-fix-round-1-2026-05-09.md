# Re-verify Round 1 — Dev báo fix QTHT W1.2 + W1.3

**Ngày verify:** 2026-05-09
**Tester:** QA via chrome-devtools MCP
**Account:** `qtht_01` / `Secret@123` / OTP `666666`
**Env:** http://103.172.236.130:3000/
**Source bugs:**
- `bug-report-09-05-2026-QTHT-Cau-hinh-he-thong.md` (8 bug)
- `bug-report-09-05-2026-QTHT-DM-dung-chung.md` (11 bug)

## Tổng kết

| Status | Count | % |
|---|---:|---:|
| ✅ PASS | 5 | 26% |
| ❌ FAIL | 11 | 58% |
| ⚠️ PARTIAL | 1 | 5% |
| ⚠️ SPEC_PENDING (chờ BA) | 2 | 11% |
| **Total** | **19** | 100% |

## PHẦN A — Cấu hình hệ thống (8 bug)

| Bug ID | Severity | Status | Evidence |
|---|---|---|---|
| BUG-CH-002 Tab Phân công deprecated | 🔴 Critical | ✅ PASS | Tab list 3 tab (SLA / Mẫu phản hồi / Ngày lễ); URL `?tab=phan-cong` fallback về SLA |
| BUG-CH-003 HOI_DAP=5 ngày | 🔴 Critical | ✅ PASS | API `/api/v1/cau-hinh/sla` HOI_DAP record `thoiHanNgay=5`. Match BA spec CAUHINH-09. |
| BUG-CH-004 Hệ số quá hạn extra field | 🟠 High | ⚠️ SPEC_PENDING | Cột + modal field `Hệ số quá hạn` vẫn còn — đây là OBS-CH-003 chờ BA, không phải code bug |
| BUG-CH-005 Validation thoi_han=0 | 🟠 High | ✅ PASS | Type "0" → Modal mở + error inline NGUYÊN VĂN "Thời hạn xử lý phải là số nguyên dương" + button Decrease disabled. Match ERR-SLA-01 |
| BUG-CH-006 CB2 valuemax | 🟠 High | ✅ PASS | spinbutton CB1 + CB2 đều `valuemax="99"` (CB2<100 strict) |
| BUG-CH-007 Toggle Email/TB inline | 🟠 High | ❌ FAIL | 4 row × 2 switch vẫn `disabled` trong list view. (Cũng có thể link với OBS-CH-004) |
| BUG-CH-008 InputNumber concat | 🟢 Low | ❌ FAIL | Reproduce: input value="5" → fill "12" → submit → BE persist `thoiHanNgay=512`. Đã restore qua API. |
| BUG-CH-009 Ghi chú leftover Tết | 🟢 Low | ❌ FAIL | Row 17/02/2026 `ghiChu="Mùng 1 Tết âm lịch — seed via API workaround vì FE BUG-NGAY-LE-001 lần 6 still open"` còn nguyên. Phát hiện thêm row mới 21/05 `tenNgayLe="QA R8 retest BUG-NGAY-LE-001 lần 8 (cache clear + calendar)"` — test residue tích lũy. |

## PHẦN B — DM dùng chung (11 bug)

| Bug ID | Severity | Status | Evidence |
|---|---|---|---|
| BUG-DM-001 LV-PL whitelist enum | 🔴 Critical | ❌ FAIL | POST `/api/v1/danh-muc {ma:"THUE_TEST_VFY", loaiDanhMuc:"LINH_VUC_PL"}` → 422 ERR-VAL-VIII-99-06 + message "Chỉ chấp nhận: THUE, LAO_DONG, DAT_DAI, DAN_SU, THUONG_MAI, HINH_SU, HANH_CHINH, SHTT, DOANH_NGHIEP, DAU_TU." |
| BUG-DM-002 Edit `ma` disabled systemic | 🟠 High | ❌ FAIL | LV-PL row THUE → Edit modal `textbox "* Mã" disabled value="THUE"` |
| BUG-DM-003 LV-PL DELETE 500 | 🟠 High | ❌ FAIL | DELETE `/api/v1/danh-muc/{DAU_TU.id}` → 500 ERR-SYS-00-00-01 "Lỗi hệ thống, vui lòng thử lại sau" — chưa map sang ERR-DM-03 |
| BUG-DM-004 UC105 LDN tieu_chi NĐ39 | 🟠 High | ❌ FAIL | Modal Thêm mới vẫn 6 generic fields; thiếu `tieu_chi_doanh_thu` + `tieu_chi_lao_dong`. Bonus: residue CTHD_TEST chưa cleanup |
| BUG-DM-005 UC106/107 JSON repeater | 🟠 High | ❌ FAIL | Modal 6 generic. Improvement nhỏ: list view có thêm column "LOẠI" (Bắt buộc/Tùy chọn) nhưng modal không có field tương ứng. Chưa có JSON repeater `thanh_phan_bat_buoc` / `thanh_phan_tuy_chon` |
| BUG-DM-006 UC101 CTHT date+don_vi | 🔴 Critical | ❌ FAIL | Modal 6 generic, thiếu ngay_bat_dau/ngay_ket_thuc/don_vi_chu_tri. Bonus regression: GET list trả `loaiDanhMuc không hợp lệ` + button Xuất Excel disabled (giống UC103) |
| BUG-DM-007 UC102 TINH_TRANG_VV mau HEX | 🟠 High | ❌ FAIL | Modal 6 generic, thiếu `mau` HEX color picker. Seed 0 record (spec expect 7). List 422 |
| BUG-DM-008 UC110 layout sai | 🔴 Critical | ❌ FAIL | Header vẫn "Tổng trọng số: 100% ✓" (UC109 indicator). Modal field: Trọng số / Thang điểm tối thiểu / Thang điểm tối đa (UC109 layout). Thiếu quy_mo_dn enum + ty_le_phan_tram + muc_chi_phi_max. 3 record sai semantic NĐ18/2026 |
| BUG-DM-009 UC103 CO_QUAN_DON_VI | 🔴 Critical | ⚠️ PARTIAL | **BE FIXED**: endpoint `/api/v1/don-vi` exists, 84 records (1 TW + 10+ BN + 9+ DP), cây 2-tầng `donViChaId` trỏ root TW, cap enum (TW/BN/DP). **FE NOT FIXED**: tab `/quan-tri/danh-muc/CO_QUAN_DON_VI` vẫn empty + API generic 422 + Excel disabled + modal 6 generic + chưa có tree UI |
| BUG-DM-010 BR-CALC-04 enforce | 🟢 Low | ⚠️ SPEC_PENDING | POST trọng số 25 đẩy total 100→125% → 201 + response `data.warning="Tổng trọ..."` (advisory only). OBS-DM-010 chờ BA quyết. Cleanup: DELETE OK 204 |
| BUG-DM-011 UC102 thu_tu required | 🟢 Low | ❌ FAIL | Field "Thứ tự" không có asterisk required, default 0 (spec yêu cầu required ≥1) |

## PHẦN C — Pattern phân tích bug FAIL

1. **DM modal MISSING UC-specific** (6 bug: DM-004/005/006/007/008/011): toàn bộ 13 DM vẫn share 1 modal generic 6 fields. Cần per-DM modal layout per UC spec.
2. **DM 3 entity riêng (UC101/102/103) FE chưa migrate**: list trả `loaiDanhMuc không hợp lệ` + Xuất Excel disabled — FE vẫn gọi API generic, BE đã có endpoint riêng cho DON_VI nhưng các 2 cái còn lại chưa.
3. **TPL CRUD generic chưa fix** (DM-001/002/003): whitelist enum LV-PL, Edit `ma` disabled systemic, DELETE 500 generic mapping.
4. **Data residue**: BUG-CH-009 (note Tết + R8 row), BUG-DM-004 (CTHD_TEST). Không phải code, cần cleanup DB.
5. **InputNumber library bug**: BUG-CH-008 — Ant InputNumber concat behavior. Có thể do InputNumber không call `parseFloat` trước save.

## PHẦN D — Recommendation cho dev round 2

**Priority 1 (Critical FAIL):**
- BUG-DM-001 LV-PL whitelist (1 line BE config remove enum check)
- BUG-DM-006 UC101 modal CTHT (date pickers + don_vi combobox)
- BUG-DM-008 UC110 modal đúng spec (layout NĐ18/2026)
- BUG-DM-009 FE migrate sang `/api/v1/don-vi` + tree UI 2-tầng

**Priority 2 (High FAIL):**
- BUG-DM-002/003 fix systemic Edit + DELETE behavior
- BUG-DM-004/005/007 modal per-DM với UC-specific fields
- BUG-CH-007 toggle inline (cần BA confirm trước)

**Priority 3 (Low):**
- BUG-CH-008 InputNumber Ant override (có thể workaround `parser`/`formatter` props)
- BUG-DM-011 add required indicator
- BUG-CH-009 data cleanup (DELETE row Tết note + 21/05 R8 row, re-seed clean)

**Priority 4 (chờ BA):**
- BUG-CH-004 + BUG-DM-010 + (BUG-CH-007 nếu BA chốt option (b)) — escalate BA Q meeting.

## PHẦN E — Re-test environment

| Item | Value |
|---|---|
| URL | http://103.172.236.130:3000/ |
| User | qtht_01 / Secret@123 |
| OTP | 666666 |
| Tool | chrome-devtools MCP (headless) |
| Spec | NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 + SRS local v3.1 |

Khi dev fix round 2 → re-test 11 FAIL + 1 PARTIAL theo cùng reproduce step trong 2 file bug-report gốc.
