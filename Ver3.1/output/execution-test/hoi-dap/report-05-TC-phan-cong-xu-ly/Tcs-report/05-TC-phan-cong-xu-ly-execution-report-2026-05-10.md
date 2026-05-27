# Execution Report — File 05 Phân công xử lý (FR-II-06 UC15)

> **Ngày**: 2026-05-10 (Session #2)
> **TK**: cb_nv_tw_01
> **Total TC**: 32

---

## 1. Summary

| Status | Count | TC IDs |
|--------|-------|--------|
| ✅ PASS | 1 | TC-PC-001 (Phân công Cá nhân tự do happy) |
| 🔴 BUG OBS | 4 | OBS-PC-001 LIMIT 10, OBS-PC-002 CB_PD trong Cá nhân, OBS-PC-003 không filter linh_vuc, OBS-PC-004 sort không workload+ho_ten |
| 🔴 BLOCKED | 6 | TC-PC-010 (TO_CHUC — cần seed TC TV + TVV mapping), TC-PC-002/003 (auto-filter LIMIT verify — cần fix dev trước), TC-PC-100..107 (negative paths) |
| 🔴 DEFERRED | 21 | xem section 3 |

---

## 2. PASS detail

### TC-PC-001 ✅ Phân công Cá nhân tự do happy

- **Steps**: SCR-II-02 HD-20260510-002 (state TIEP_NHAN) → click [Phân công] → modal SCR-II-03 mở → tab "Cá nhân" default → chọn radio "TVV R13 A19 Gate Verify" → click [Phân công].
- **API**: POST `/api/v1/hoi-daps/{id}/phan-cong` → 200 OK (req#2856)
- **Verification**:
  - Modal title: "Phân công xử lý — #HD-20260510-002" ✅ (đúng SRS dòng 1219)
  - Tabs: "Cá nhân" + "Tổ chức tư vấn" segmented control ✅
  - Default tab: "Cá nhân" checked ✅
  - State sau submit → "Đang xử lý" (DANG_XU_LY) ✅
  - Người phân công: "TVV R13 A19 Gate Verify" ✅
  - Form Soạn phản hồi auto-mở (FR-II-07 entry) ✅
  - Action bar đổi: [Phân công] giữ (cho phân công lại) + [Cập nhật thời hạn] + [Sửa]
  - Stepper: bước 1 Mới ✅, bước 2 Tiếp nhận ✅ (cả 2 checked)

---

## 3. BUG / OBS detail (4 critical findings — auto-filter logic broken)

### OBS-PC-001 (Major) — Bảng gợi ý KHÔNG enforce LIMIT 10

**Status**: VALID

**Mô tả**: Bảng "Cá nhân chịu trách nhiệm" hiển thị **45+ candidates** thay vì LIMIT 10.

**SRS line 504 step 5d**: "Sort `workload ASC` rồi `ho_ten ASC`, **LIMIT 10**" (BA chốt 2026-05-07 Q11)

**Evidence**: Modal snapshot đếm 45+ radio rows: cb_pd_tw_06 → cb_pd_tw_02 → dinh.14 → qtht_10 → qtht_09 → cb_pd_tw_03 → ngo.15 → mai.17 → cb_nv_tw_09 → cb_nv_tw_10 → ... → tvv.r12.a18 → tvv.r11.a16 → nht_tc001_btp_tw → ... (45+ visible).

**Impact**: User overwhelmed với danh sách dài. Workload sort không hiệu quả.

### OBS-PC-002 (Major) — Tab "Cá nhân" có CB_PD (vi phạm role list)

**Status**: VALID

**Mô tả**: Tab "Cá nhân" hiển thị 10x CB_PD_TW (cb_pd_tw_01..10) cùng với TVV/CG/NHT.

**SRS line 504 step 5a**: "nhánh CA_NHAN lấy TAI_KHOAN của **CB NV / TVV / CG / NHT** trạng thái HOAT_DONG" — KHÔNG có CB_PD.

**SRS line 1222 (SCR-II-03 dòng 4)**: Tab 1 "Cá nhân tự do": **CB / TVV / NHT cá nhân** (FK TAI_KHOAN)

**Impact**: CB_PD không nên được phân công xử lý — vi phạm separation of duties (CB_PD chỉ phê duyệt). Phân công CB_PD có thể conflict khi đến bước phê duyệt (cùng người tạo + duyệt).

### OBS-PC-003 (Major) — Bảng gợi ý KHÔNG filter linh_vuc (Đất đai)

**Status**: VALID

**Mô tả**: HD-20260510-002 có `linh_vuc=Đất đai`. Bảng gợi ý hiển thị tất cả role (CB_NV, CB_PD, QTHT, TVV, CG, NHT) bất kể chuyên môn lĩnh vực.

**SRS line 504 step 5b**: "Lọc cứng theo **lĩnh vực**: TVV/CG dùng `TU_VAN_VIEN.linh_vuc_chuyen_mon`; NHT dùng `NGUOI_HO_TRO.linh_vuc_ids[]`; TC TV dùng lĩnh vực đăng ký; CB Nghiệp vụ bỏ qua filter"

**Expected**: chỉ hiển thị TVV/CG có linh_vuc_chuyen_mon='Đất đai' + NHT có linh_vuc_ids chứa Đất đai + tất cả CB_NV cùng đơn vị (bypass).

**Actual**: Tất cả TK trong đơn vị TW xuất hiện. Cũng không có TVV nào có chuyên môn Đất đai cụ thể được highlight.

**Impact**: Auto-filter 4 tiêu chí (BA chốt 2026-05-07 Q11) chỉ implement 1 (đơn vị). Tiêu chí lĩnh vực + workload sort + LIMIT 10 đều miss.

### OBS-PC-004 (Minor) — Sort không workload ASC + ho_ten ASC

**Status**: VALID

**Mô tả**: Order bảng: cb_pd_tw_06 → cb_pd_tw_02 → dinh.14 → qtht_10 → qtht_09 → cb_pd_tw_03 → ngo.15 → mai.17 → cb_nv_tw_09. Tất cả workload="0 yêu cầu" (tie). Per spec → tiebreaker ho_ten ASC alphabetical Vietnamese. Order không alphabetical: "CB Phê duyệt TW 06" trước "CB Phê duyệt TW 02"; "Đinh" trước "Ngô" (đúng) nhưng "qtht_10" trước "qtht_09".

**Impact**: User khó dự đoán order. Sort field không xác định.

---

## 4. BLOCKED / DEFERRED

| TC | Lý do |
|----|-------|
| TC-PC-002 NHT N:N | Không kiểm chứng được bởi OBS-PC-003 (filter linh_vuc broken) |
| TC-PC-003 sort workload | Không có data workload >0 để verify (env all zero) |
| TC-PC-004 phân công lại | Cần thêm record DANG_XU_LY cùng đơn vị |
| TC-PC-010 TO_CHUC happy | Cần seed TC TV (Cty Luật/VP LS/TT TVPL) + TVV mapping `to_chuc_chinh_id` |
| TC-PC-011 bảng 4c filter | DEPEND on TC-PC-010 |
| TC-PC-100 ERR-PC-01 cá nhân vô hiệu | Cần seed TVV trang_thai=VO_HIEU_HOA |
| TC-PC-101 ERR-PC-02 F-15 state đổi | Concurrent test |
| TC-PC-102 ERR-PC-03 TC vô hiệu | DEPEND on TC TV seed |
| TC-PC-103..105 ERR-PC-04/05/06 | Force API qua DevTools |
| TC-PC-106 WRN-PC-01 quá tải | Có 1 record cb_nv_tw_05 quá tải 10 yêu cầu visible — verify badge OK |
| TC-PC-107 CB_PD attempt | OBS-PC-002 confirm CB_PD CÓ thể phân công (vi phạm spec) |
| TC-PC-108 linh_vuc NULL | Edge case |
| TC-PC-200..213 edge cases | Skip env constraint |

---

## 5. WRN-PC-001 visible: cb_nv_tw_05 quá tải 10 yêu cầu

Bảng row cuối hiển thị "CB Nghiệp vụ TW 05 — Quá tải (10 yêu cầu)" — confirms WRN-PC-01 badge UI implementation ✅ (TC-PC-106 partial PASS).

---

*Generated 2026-05-10 — Phase B Session #2 file 05 partial*
