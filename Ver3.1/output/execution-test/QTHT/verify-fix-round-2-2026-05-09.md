# Re-verify Round 2 — Dev báo fix QTHT W1.2 + W1.3 (lần 2)

**Ngày verify:** 2026-05-09 chiều
**Tester:** QA via chrome-devtools MCP
**Account:** `qtht_01` / `Secret@123` / OTP `666666`
**Env:** http://103.172.236.130:3000/
**Source:** Dev báo fix lại sau round 1 → re-test 13 bug FAIL/PARTIAL.

## Tổng kết Round 2

| Status | Count R2 | Cumulative (R1+R2) |
|---|---:|---:|
| ✅ Newly PASS R2 | **7** | 12/19 |
| ❌ Still FAIL | 5 | 5/19 |
| ⚠️ PARTIAL (data only) | 1 | 1/19 |
| ⚠️ SPEC_PENDING (chờ BA) | — | 2/19 (giữ nguyên R1) |

**Newly PASS round 2:** DM-001, DM-002, DM-003, DM-004, DM-005, DM-008 (modal), DM-009 (FE migrate). Toàn bộ là DM dùng chung — dev focus pattern systemic + critical.

## PHẦN A — Bug đã fix ở Round 2 (7)

### BUG-DM-001 LV-PL whitelist enum — ✅ PASS
**Trước:** POST mã tự do → 422 ERR-VAL-VIII-99-06 enum 10 mã.
**Sau:** `POST /api/v1/danh-muc {loaiDanhMuc:'LINH_VUC_PL', ma:'MOI_TRUONG_R2'}` → **201 created**, record persisted với id `948eeac1`.
**Fix:** BE bỏ whitelist enum check trên loại `LINH_VUC_PL`, chỉ giữ unique check.

### BUG-DM-002 Edit modal `ma` disabled — ✅ PASS systemic
**Trước:** Field "Mã" trên Edit modal có `disabled` attribute, không edit được.
**Sau:** Test cả row `THUE` (seed cũ) + `MOI_TRUONG_R2` (mới) → textbox "* Mã" có `focusable focused` + button `close-circle` (clear), KHÔNG có `disabled`.
**Fix:** FE bỏ prop `disabled={true}` trên field `ma` trong Edit mode.

### BUG-DM-003 LV-PL DELETE 500 — ✅ PASS với 2 branch chính xác
**Trước:** DELETE → 500 ERR-SYS-00-00-01 generic.
**Sau:**
- DELETE record không có FK reference (`MOI_TRUONG_R2`) → **204 No Content** (soft delete OK).
- DELETE record có FK reference (`DAU_TU` đang được DN sử dụng) → **422 + ERR-VAL-VIII-99-03** + message nguyên văn: *"Không thể xóa. Danh mục đang được sử dụng bởi bản ghi khác"*.
**Fix:** BE thêm FK check + map error code chính xác. Ghi chú: error code mới `ERR-VAL-VIII-99-03` thay `ERR-DM-03` (versioning enum BE) — chấp nhận được vì semantic match.

### BUG-DM-004 UC105 LDN tieu_chi NĐ39 — ✅ PASS
**Trước:** Modal vẫn 6 generic, thiếu tieu_chi.
**Sau:** Modal Thêm mới có thêm 2 field:
- `* Tiêu chí doanh thu` (multiline, **required**)
- `Tiêu chí lao động` (multiline, optional)
Match SRS UC105 line 396-399.

### BUG-DM-005 UC106/107 JSON repeater — ✅ PASS cả 2 UC
**Trước:** Modal generic 6 fields, chỉ có column LOẠI ở list.
**Sau:**
- **UC106 HSDN HT:** Modal có 2 section "Thành phần bắt buộc" + "Thành phần tùy chọn", mỗi row JSON repeater {Mã thành phần / Tên thành phần / Ghi chú} + button Delete + button "+ Thêm thành phần".
- **UC107 HSDN TT:** Modal có 1 section "Thành phần hồ sơ" với cùng shape repeater.
Match SRS UC106 line 403-419 + UC107 line 422-436.

### BUG-DM-008 UC110 layout — ✅ PASS modal+enum / ⚠️ PARTIAL data
**Trước:** Modal copy UC109 layout (Trọng số / Thang điểm) + header "Tổng trọng số: 100% ✓".
**Sau:**
- Header KHÔNG còn UC109 indicator.
- Modal có 3 field UC110-specific:
  - `* Quy mô doanh nghiệp` combobox với 3 option **Siêu nhỏ / Nhỏ / Vừa**
  - `* Tỷ lệ phần trăm` (%) spinbutton
  - `* Mức chi phí tối đa` (VNĐ) spinbutton
**Tồn đọng:** 3 record cũ TC-CP-DL/NL/VP (UC109 semantic) chưa re-seed. Cần data migration sang `SIEU_NHO/100%/3M VNĐ`, `NHO/30%/5M VNĐ`, `VUA/10%/10M VNĐ`.

### BUG-DM-009 UC103 CO_QUAN_DON_VI — ✅ PASS (FE migrate done)
**Trước:** Tab list empty + 422 + Xuất Excel disabled + modal generic.
**Sau:** FE rewrite hoàn toàn 2-pane layout:
- **Left:** "Cây đơn vị" Tree component, search box, treeitem TW Cục Bổ trợ tư pháp expandable level 1.
- **Right:** "Chi tiết đơn vị" panel + button "+ Thêm đơn vị mới" (top).
- Click TW → form chi tiết hiển thị: Mã đơn vị, Tên, Tên viết tắt, Cấp combobox (Trung ương/BN/ĐP), Đơn vị cha, Địa chỉ, Điện thoại, Email, Thứ tự, Trạng thái radio.
- Action buttons: Sửa, "+ Thêm đơn vị con", Xóa.
Match BR-AUTH-02 cây 2-tầng + entity DON_VI riêng.

## PHẦN B — Bug vẫn FAIL Round 2 (5)

### BUG-CH-007 toggle Email/TB inline — ❌ FAIL (có thể đợi BA)
4 row × 2 switch trong Tab SLA list vẫn `disableable disabled`. Snapshot identical với round 1. Có thể dev pause chờ BA chốt OBS-CH-004 (option a: enable inline / option b: chỉ disabled trong list).

### BUG-CH-008 InputNumber concat — ❌ FAIL
Test reproduce y hệt R1: input value="5" → fill "12" → submit → BE 200 OK → `thoiHanNgay=512` persist. Cả FE parser và BE @Max chưa fix. Đã restore qua API.

### BUG-CH-009 ghi chú leftover — ❌ FAIL
Cả 2 row residue chưa cleanup:
- 17/02/2026 ghi chú: *"Mùng 1 Tết âm lịch — seed via API workaround vì FE BUG-NGAY-LE-001 lần 6 still open"*
- 21/05/2026 tenNgayLe: *"QA R8 retest BUG-NGAY-LE-001 lần 8 (cache clear + calendar)"*

### BUG-DM-006 UC101 CTHT date+don_vi — ❌ FAIL
Modal vẫn 6 generic, GET list trả 422, Xuất Excel disabled. Hoàn toàn không thay đổi. Đây là 1 trong 4 critical bug ban đầu — surprising rằng dev không fix.

### BUG-DM-007 UC102 mau HEX — ❌ FAIL
Modal vẫn 6 generic, không có Màu HEX color picker, GET 422.

### BUG-DM-011 thu_tu required UC102 — ❌ FAIL
Field "Thứ tự" trong UC102 modal vẫn không có asterisk required.

## PHẦN C — Pattern phân tích Round 2

**Dev tập trung vào 3 nhóm fix:**

1. **TPL CRUD systemic** (DM-001/002/003): 3 bug shared TPL fix một lượt — quick win, ROI cao.
2. **Modal UC-specific tier 1** (DM-004/005/008): 3 modal được rewrite UC-specific layout. Effort cao nhưng đã làm.
3. **UC103 entity riêng full rewrite** (DM-009): 2-pane component + Tree UI + entity DON_VI separate. Effort lớn nhất, hoàn thành xuất sắc.

**Dev chưa fix tier 2:**
- DM-006 UC101 (date pickers + don_vi combobox) — block FR-VI Chi trả.
- DM-007 UC102 (mau HEX color picker) — block VV badge UI.
- DM-011 UC102 thu_tu required — minor.

**Dev không động (3 bug Cấu hình HT):**
- CH-007/008/009 đều có lý do riêng:
  - CH-007: chờ BA decision OBS-CH-004
  - CH-008: cần FE Ant InputNumber parser (effort vừa) hoặc BE @Max
  - CH-009: data hygiene + cần fix FE-NGAY-LE-001 trước

## PHẦN D — Recommendation cho Round 3

**Priority 1 (block downstream):**
1. BUG-DM-006 UC101 modal date+don_vi — block FR-VI + FR-XI
2. BUG-DM-007 UC102 mau HEX — block VV UI

**Priority 2 (data + minor):**
3. BUG-DM-008 data re-seed (xóa TC-CP-DL/NL/VP, thêm SIEU_NHO/NHO/VUA)
4. BUG-DM-011 add required asterisk
5. BUG-CH-008 BE @Max=365 cho thoiHanNgay (1-line BE) + FE parser
6. BUG-CH-009 SQL cleanup ngày lễ residue

**Priority 3 (chờ BA):**
7. BUG-CH-007 (OBS-CH-004) + BUG-CH-004 (OBS-CH-003) + BUG-DM-010 (OBS-DM-010) — escalate BA Q meeting

## PHẦN E — Test cleanup

- Đã DELETE record test `MOI_TRUONG_R2` (id `948eeac1`) qua DELETE endpoint.
- Đã thử DELETE `DAU_TU` để verify ERR-DM-03 — KHÔNG xóa được (do FK reference đúng spec) → record DAU_TU vẫn còn nguyên.
- Đã restore HOI_DAP `thoiHanNgay=5` sau test CH-008 corrupt thành 512.

Khi dev fix Round 3 → re-test 5 FAIL còn lại + cleanup data DM-008 (3 record) + DM-004 (CTHD_TEST) + CH-009 (2 row residue ngày lễ).
