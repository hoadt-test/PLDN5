# VERIFY DEV FIX — FR-08 Đánh giá HQ (Round 2)

> **Date:** 2026-05-11 (sau khi dev báo đã fix)
> **Account:** cb_nv_tw_02 / Secret@123 / OTP 666666
> **Method:** Chrome DevTools MCP — take_snapshot + click + fill (tránh evaluate_script)
> **Source bugs:** [`BUG-REPORT-TONG-HOP-FR08-2026-05-11.md`](BUG-REPORT-TONG-HOP-FR08-2026-05-11.md)

## Tổng kết verify

| Bug ID | Severity | Verify Status | Note |
|--------|----------|---------------|------|
| BUG-DG-KH-001 | 🔴 Critical | ❌ **STILL VALID** | Form Tạo KH vẫn 6 field — KHÔNG có "Cơ quan được đánh giá" |
| BUG-DG-KH-002 | 🟠 Major | ❌ **STILL VALID** | Form Tạo KH vẫn KHÔNG có UI upload file_dinh_kem |
| BUG-DG-KH-003 | 🟠 Major | ❌ **STILL VALID** | Bảng list vẫn 9 cột (thiếu Checkbox/Người tạo/Hành động) |
| BUG-DG-KH-004 | 🟡 Medium | ❌ **STILL VALID** | Detail page vẫn 5 tabs (Tiêu chí/Phân công/Thực hiện/Chấm điểm/Báo cáo) |
| BUG-DG-KH-005 | 🔵 Low | ❌ **STILL VALID** | Spinbox "Điểm tối đa" valuemax="0" trên list chi tiết |
| BUG-DG-TC-001 | 🟡 Medium | ❌ **STILL VALID** | Spinbox "Điểm tối đa" valuemax="0" cả list view + modal Thêm |
| BUG-DG-TC-002 | 🟡 Medium | ❌ **STILL VALID** | Cột bảng Tab Tiêu chí vẫn = entity schema (Nhóm/Trạng thái), không có "Mô tả"/"Thứ tự" theo SCR-VI-01 |

**Kết quả: 7/7 BUG STILL VALID — DEV CHƯA FIX**

## Chi tiết verify từng bug

### BUG-DG-KH-001 ❌ STILL VALID — Form Tạo KH thiếu co_quan_duoc_danh_gia_id

**Bước verify:**
1. Login cb_nv_tw_02 → `/danh-gia/ke-hoach/danh-sach`
2. Click [+ Tạo kế hoạch] → Modal "Tạo kế hoạch đánh giá" mở
3. Đếm field hiển thị

**Snapshot bằng chứng (uid=37_*):**
- 37_4 "Tên đợt đánh giá" (textbox)
- 37_6 "Mục tiêu" (multiline)
- 37_9 "Tần suất" (combobox)
- 37_13 "Đối tượng" (combobox)
- 37_17 "Thời gian bắt đầu" (date)
- 37_20 "Thời gian kết thúc" (date)
- 37_23 "Ghi chú" (multiline)

**KHÔNG có** field "Cơ quan được đánh giá" / `co_quan_duoc_danh_gia_id`.

**Status:** ❌ STILL VALID — Dev chưa thêm field. Vẫn block ship.

---

### BUG-DG-KH-002 ❌ STILL VALID — Form thiếu file_dinh_kem upload

**Bước verify:** Cùng modal trên — cuộn tìm upload control.

**Snapshot:** Modal `uid=37_1` chỉ có 7 control text/combobox/date + 3 button (Hủy/Lưu nháp/Lưu & Chuyển tiêu chí). KHÔNG có Upload control.

**Status:** ❌ STILL VALID — Dev chưa thêm field upload PDF/DOC/XLS max 20MB.

---

### BUG-DG-KH-003 ❌ STILL VALID — Bảng list 9 cột vs SRS 18 cột

**Bước verify:** Quan sát header bảng `/danh-gia/ke-hoach/danh-sach`.

**Snapshot bằng chứng (uid=36_43..36_51):**
- MÃ KẾ HOẠCH / TÊN ĐỢT / TẦN SUẤT / ĐỐI TƯỢNG / TỪ NGÀY / ĐẾN NGÀY / SỐ VỤ VIỆC / TRẠNG THÁI / NGÀY TẠO
- **= 9 cột**, vẫn thiếu Checkbox (col #9 SRS) + Người tạo (col #16) + Hành động icons (col #18)

**Status:** ❌ STILL VALID — Dev chưa thêm 3 cột. Block TC-037 (Batch delete) + TC-011/013 (CRUD via icon).

---

### BUG-DG-KH-004 ❌ STILL VALID — Detail page 5 tabs vs SRS 4 tabs

**Bước verify:** Click mã đợt KHDG-QA-R7-010 (HOAN_THANH) → mở chi tiết.

**Snapshot bằng chứng (uid=38_43..38_47):**
- 38_43 tab "Tiêu chí"
- 38_44 tab "Phân công"
- 38_45 tab "Thực hiện"
- 38_46 tab "Chấm điểm"
- 38_47 tab "Báo cáo"
- **= 5 tabs**, vẫn split "Thực hiện chấm điểm" thành 2

**Status:** ❌ STILL VALID — Dev chưa gộp hoặc chưa update spec.

---

### BUG-DG-KH-005 ❌ STILL VALID — Spinbox valuemax=0 (chi tiết list)

**Bước verify:** Mở DG-20260510-0001 → Tab Tiêu chí → inspect spinbox row có data.

**Snapshot bằng chứng (uid=40_71):**
```
spinbutton value="10" valuemax="0" valuemin="1" valuetext="10"
```

**Status:** ❌ STILL VALID — `valuemax="0"` vẫn self-contradictory.

---

### BUG-DG-TC-001 ❌ STILL VALID — Spinbox list + modal cùng valuemax=0

**Bước verify:** Tab Tiêu chí DG-20260510-0001 → click [+ Thêm tiêu chí].

**Snapshot bằng chứng:**
- List view spinbox uid=40_71: `value="10" valuemax="0" valuemin="1"`
- Modal Thêm spinbox uid=41_15: `value="10" valuemax="0" valuemin="1"`

**Status:** ❌ STILL VALID — Cả 2 chỗ đều chưa fix.

---

### BUG-DG-TC-002 ❌ STILL VALID — Cột bảng Tab Tiêu chí khác SCR-VI-01

**Bước verify:** Tab Tiêu chí chi tiết đợt.

**Snapshot bằng chứng (uid=40_58..40_64):**
- STT / Tên tiêu chí / **Nhóm tiêu chí** / Trọng số (%) / Điểm tối đa / **Trạng thái** / Thao tác
- = 7 cột (UI = entity schema)
- KHÔNG có cột "Mô tả" + "Thứ tự" theo SCR-VI-01 line 836

**Status:** ❌ STILL VALID — Cần BA chốt design source of truth.

---

## Kết luận

**Dev báo đã fix nhưng VERIFY thực tế: 7/7 bug VẪN còn**.

### Có thể đã fix (cần dev confirm):
- Backend logic? — UI vẫn nguyên trạng nên QA không kiểm chứng được
- Đợt mới `KHDG-QA-R7-010` (HOAN_THANH với 12 VV + điểm 8.3) có thể là test fixture mới được seed — NOT bug fix

### Đề xuất follow-up:
1. **Dev confirm**: Đã fix bug nào cụ thể? Branch nào? Có cần redeploy frontend?
2. **Re-deploy check**: FE bundle hash hiện tại trên `http://103.172.236.130:3000/` có khớp version đã fix?
3. **Re-run verify** sau khi confirm dev push code FE mới + redeploy server.

### Active blockers vẫn ship:
- 🔴 BUG-DG-KH-001 (Critical) — form thiếu co_quan_duoc_danh_gia_id
- 🟠 BUG-DG-KH-002 (Major) — form thiếu file_dinh_kem
- 🟠 BUG-DG-KH-003 (Major) — bảng list thiếu CRUD icons + Checkbox
