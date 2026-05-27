# Bug Report — FR-II-05 (Tìm kiếm hỏi đáp đã tiếp nhận — UC14)

| Thông tin | Chi tiết |
|-----------|----------|
| **FR ID** | FR-II-05 — Tìm kiếm hỏi đáp đã tiếp nhận (UC14) |
| **Test baseline** | v1.0 (37 PASS / 13 FAIL / 6 SKIP) |
| **Ngày initial** | 2026-04-19 |
| **Ngày verify** | 2026-04-19 (re-run via [_recon/verify-bugs.spec.ts](_recon/verify-bugs.spec.ts)) |
| **Tester** | Automation Agent (Playwright) |

## Tóm tắt

Sau khi verify bằng `_recon/verify-bugs.spec.ts` với evidence + screenshots tại [_recon/verify-evidence/](_recon/verify-evidence/):

**4 active bug** (1 Critical, 2 High, 1 Medium).

| Bug ID | Severity | TC Affected | Status |
|--------|----------|-------------|--------|
| **BUG-FR5-01** | **Critical** | TC-006, TC-007, TC-008, TC-038 | ✅ CONFIRMED — Backend không enforce filter cứng `trang_thai IN (...)` |
| **BUG-FR5-04** | **High** | TC-018 | ✅ CONFIRMED — Thiếu validation `tu_ngay <= den_ngay` (ERR-HD-TK-01) |
| **BUG-FR5-07** | **High** | TC-033 | ✅ CONFIRMED — Thiếu cột "Người phân công" trong schema bảng |
| **BUG-FR5-08** | **Medium** | TC-037 | ✅ CONFIRMED — SLA hiển thị relative `"Còn X ngày LV"` thay vì `dd/mm/yyyy` |

**1 bug pending DB access:** BUG-FR5-06 (FTS verification cần seed dataset).

---

## BUG-FR5-01 — Filter cứng trạng thái KHÔNG được enforce

| Thuộc tính | Giá trị |
|-----------|---------|
| **Severity** | **Critical** |
| **Priority** | P0 |
| **TCs** | TC-006, TC-007, TC-008, TC-038 |
| **Module** | M02 + M07 |
| **SRS ref** | FR-II-05 Inputs — *"filter cứng: trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)"* |
| **Screen** | `/hoi-dap?tab=dang-xu-ly&page=1` |
| **Verify evidence** | [verify-evidence/bug-01-08-tab-dang-xu-ly.png](_recon/verify-evidence/bug-01-08-tab-dang-xu-ly.png) |

**Verify output (2026-04-19):**
```
Trạng thái 20 rows đầu: ["Tiếp nhận","Tiếp nhận","Tiếp nhận","Tiếp nhận","Tiếp nhận",
  "Đang xử lý","Tiếp nhận","Tiếp nhận","Tiếp nhận","Tiếp nhận","Tiếp nhận","Mới",
  "Đang xử lý","Mới","Đang xử lý","Đã duyệt","Đã duyệt","Đã duyệt","Mới","Tiếp nhận"]
Whitelist rows: 14 | Forbidden rows: 6
Forbidden breakdown: ["Mới","Đã duyệt"]
[VERIFY-BUG-FR5-01] CONFIRMED — Tab Đang xử lý chứa trạng thái ngoài whitelist
```

**Reproduce:**
1. Login `canbo_tinh` / OTP 666666
2. Navigate "Quản lý hỏi đáp pháp lý" → tab "Đang xử lý"
3. Observe cột "Trạng thái" — thấy rows `Mới`, `Đã duyệt`
4. Expected per SRS: chỉ "Tiếp nhận" / "Đã phân công" / "Đang xử lý"

**Impact:** CB NV không thể dùng tab này tập trung công việc đang xử lý. Scope UC14 bị vi phạm.

**Root cause (giả thuyết):** Backend `GET /api/v1/hoi-daps?tab=DANG_XU_LY` không áp `WHERE trang_thai IN (...)`. Param `tab` không enforce SQL filter.

---

## BUG-FR5-04 — Không validate `tu_ngay > den_ngay`

| Thuộc tính | Giá trị |
|-----------|---------|
| **Severity** | **High** |
| **Priority** | P1 |
| **TCs** | TC-018 |
| **Module** | M04 |
| **SRS ref** | ERR-HD-TK-01 *"Ngày bắt đầu phải trước ngày kết thúc"* |
| **Verify evidence** | [verify-evidence/bug-04-date-validation.png](_recon/verify-evidence/bug-04-date-validation.png) |

**Verify output:**
```
=== [VERIFY BUG-FR5-04] tu=24/04, den=14/04 ===
API fired: true
Inline errors: []
Toasts: []
[VERIFY-BUG-FR5-04] CONFIRMED — Form submit với invalid date, KHÔNG có ERR-HD-TK-01 message
```

**Reproduce:**
1. Tab "Đang xử lý"
2. Từ ngày: `24/04/2026`, Đến ngày: `14/04/2026` (tu > den)
3. Click "Tìm kiếm"
4. **Actual:** Form submit → API fire → không có inline error, không có toast
5. **Expected:** Lỗi inline "Ngày bắt đầu phải trước ngày kết thúc" (ERR-HD-TK-01), form KHÔNG submit

**Recommendation:** Thêm Ant Form validator:
```ts
{ validator: (_, __) => tu_ngay <= den_ngay ? Promise.resolve() : Promise.reject('ERR-HD-TK-01') }
```

---

## BUG-FR5-07 — Schema bảng THIẾU cột "Người phân công"

| Thuộc tính | Giá trị |
|-----------|---------|
| **Severity** | **High** |
| **Priority** | P1 |
| **TCs** | TC-033 |
| **Module** | M07 |
| **SRS ref** | FR-II-05 Outputs — `nguoi_phan_cong` (người được phân công xử lý) |
| **Verify evidence** | [verify-evidence/bug-07-schema.png](_recon/verify-evidence/bug-07-schema.png) |

**Verify output:**
```
Headers actual: ["Mã HD","Tiêu đề / Nội dung","Lĩnh vực PL","Người gửi","Kênh",
  "Trạng thái","SLA / Thời hạn","Ngày tạo","Hành động"]
SRS FR-II-05 Outputs yêu cầu: id, ma_hoi_dap, noi_dung, ten_linh_vuc, nguoi_phan_cong,
  trang_thai, ngay_tao, deadline_sla, total_count
[VERIFY-BUG-FR5-07] CONFIRMED — Bảng có "Người gửi" thay cho "Người phân công"
```

**Impact:** Cán bộ không thấy ai đang được phân công xử lý 1 hỏi đáp — đây là thông tin cốt lõi của tab "Đang xử lý". UX mất ý nghĩa chức năng.

**Root cause (giả thuyết):** App dùng chung schema cho mọi tab (schema FR-II-02 cần "Người gửi"). Cần differentiate output column theo tab — khi tab=DANG_XU_LY → thay cột "Người gửi" bằng "Người phân công" (hoặc add cột mới bên cạnh).

---

## BUG-FR5-08 — Cột SLA hiển thị "Còn X ngày LV" thay vì `deadline_sla`

| Thuộc tính | Giá trị |
|-----------|---------|
| **Severity** | **Medium** |
| **Priority** | P2 |
| **TCs** | TC-037 |
| **Module** | M07 |
| **SRS ref** | FR-II-05 Outputs — `deadline_sla: date, format dd/mm/yyyy` |
| **Verify evidence** | [verify-evidence/bug-01-08-tab-dang-xu-ly.png](_recon/verify-evidence/bug-01-08-tab-dang-xu-ly.png) |

**Verify output:**
```
SLA 10 rows: ["Còn 10 ngày LV","Còn 10 ngày LV","Còn 10 ngày LV","Còn 10 ngày LV",
  "Còn 10 ngày LV","Còn 10 ngày LV","Còn 10 ngày LV","Còn 10 ngày LV",
  "Còn 10 ngày LV","Còn 10 ngày LV"]
[VERIFY-BUG-FR5-08] CONFIRMED — 20/20 SLA cells không phải dd/mm/yyyy
```

**Impact:** Người dùng không biết deadline chính xác, không thể plan schedule hoặc integrate với calendar bên ngoài. SRS yêu cầu `dd/mm/yyyy` để user tra cứu ngày cụ thể.

**Recommendation:** 
- Hiển thị ngày tuyệt đối: `"26/04/2026"` thay vì relative `"Còn 10 ngày LV"`.
- Có thể enhance bằng badge màu (xanh/vàng/đỏ) theo ngưỡng, nhưng TEXT chính phải là ngày tuyệt đối.

---

## BUG-FR5-06 — Pending DB Access

FTS verification cần DB seed control để check unaccent / case-insensitive / match-on-truncated. Không thể kết luận qua UI vì dataset hiện tại không có records "Test" trong tab Đang xử lý. Đưa vào "Điều kiện unblock" trong [test_report_fr-ii-05.md](test_report_fr-ii-05.md).

---

## Recommended Actions

1. **P0 (ngay):** Fix BUG-FR5-01 — Backend enforce `WHERE trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY)` khi tab=DANG_XU_LY. Đây là core chức năng UC14.
2. **P1 (cao):**
   - Fix BUG-FR5-04 — Thêm Ant Form rule validate tu_ngay ≤ den_ngay
   - Fix BUG-FR5-07 — Thêm cột "Người phân công" (map từ field `nguoi_xu_ly` qua user display name)
3. **P2 (trung):** Fix BUG-FR5-08 — Cell SLA render thẳng `deadline_sla` format dd/mm/yyyy
