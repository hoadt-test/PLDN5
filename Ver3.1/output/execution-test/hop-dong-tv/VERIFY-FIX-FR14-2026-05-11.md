# VERIFY FIX — FR-X.3 Hợp đồng Tư vấn (Phase B re-verify)

> **Ngày verify**: 2026-05-11 (chiều)
> **Module**: FR-14 / Nhóm X.3 Quản lý Hợp đồng Tư vấn (W4.1)
> **Source bug list**: `BUG-REPORT-TONG-HOP-FR14-2026-05-11.md` — 7 BUG VALID + 1 OBS GAP
> **Method**: Chrome DevTools MCP — UI snapshot + API POST verify
> **Account**: cb_nv_tw_01 (CB_PD_TW · CB_NV_TW · QA_VT_DEL_TEST_R7 multi-role) / Secret@123 / OTP 666666
> **Records dùng**:
> - HDTV-20260511-0001 (existing) — verify Detail page + Edit modal
> - HDTV-20260511-0006 (NEW seed) — POST `/api/v1/hop-dong-tu-vans` với noiDung + ghiChu + fileDinhKem
> - `/api/v1/auth/me` confirm permissions: user có `create_hop_dong_tu_van` + `update_hop_dong_tu_van`

---

## 📊 Tổng kết verify

| ID | Severity | Status | Action |
|----|----------|--------|--------|
| BUG-HDTV-FUNC-001 | Critical | 🔴 **STILL VALID** — chưa fix | block ship |
| BUG-HDTV-FUNC-002 | Major | 🔴 **STILL VALID** — UI thiếu field, BE OK | dev complete UI |
| BUG-HDTV-FUNC-003 | Major | 🔴 **STILL VALID** — same | dev complete UI |
| BUG-HDTV-FUNC-004 | Major | 🔴 **STILL VALID** — UI thiếu upload, BE chưa verify column | dev complete |
| BUG-HDTV-AUDIT-001 | Major | ✅ **FIXED** | close |
| BUG-LVV-001 | Critical | 🔴 **STILL VALID** — chưa fix | block ship |
| BUG-HDTK-001 | Major | 🔴 **STILL VALID** — Filter bar không có TVV dropdown | dev fix |
| OBS-HDTV-001 | GAP | ⚠️ STILL GAP — mã vẫn 4 digit | chờ BA clarify SPEC-CLARIFY-HDTV-15 |

**Score**: 1/7 FIXED (14%) + 6/7 STILL VALID + 1 OBS unchanged.

**NEW regression**: 2 phát hiện mới (xem Section 3).

---

## 🔴 SECTION 1 — STILL VALID (chưa fix)

### BUG-HDTV-FUNC-001 [Critical] — Bên A vẫn KHÔNG auto-fill

**Verify**: POST `/api/v1/hop-dong-tu-vans` không gửi `benA` → 422 (HDTV-20260511-0006 attempt):
```json
{
  "code": "ERR-VAL-SYS-00-01",
  "field": "benA",
  "message": "benA should not be empty",
  "details": [
    {"field":"benA","message":"benA must be shorter than or equal to 500 characters"},
    {"field":"benA","message":"benA should not be empty"}
  ]
}
```

UI Edit modal "Cập nhật hợp đồng tư vấn" (snapshot uid=60_10): field "Bên A" vẫn là `textbox required` user nhập tay; KHÔNG readonly / disabled / auto-set.

**Status**: 🔴 STILL VALID — dev chưa fix.

---

### BUG-HDTV-FUNC-002 [Major] — Form thiếu field "Nội dung" (noi_dung)

**Verify**: 
- Edit modal: scan uid=60_0..60_50 — không có textarea / input "Nội dung".
- Detail page HDTV-20260511-0006 (đã POST với `noiDung="Nội dung HĐ verify"`): section "Thông tin hợp đồng" KHÔNG render "Nội dung". BE OK (response trả `noiDung` value); UI Detail + Edit thiếu hoàn toàn.

**Status**: 🔴 STILL VALID — dev chưa fix UI.

---

### BUG-HDTV-FUNC-003 [Major] — Form thiếu field "Ghi chú" (ghi_chu)

**Verify**: 
- Edit modal: không có "Ghi chú" textarea.
- Detail page HDTV-20260511-0006 (POST với `ghiChu="Ghi chú verify"`): section "Thông tin hợp đồng" KHÔNG render "Ghi chú". BE lưu, UI thiếu.

**Status**: 🔴 STILL VALID — dev chưa fix UI.

---

### BUG-HDTV-FUNC-004 [Major] — Form thiếu field "File đính kèm" (file_dinh_kem)

**Verify**: 
- Edit modal: không có component upload / file list.
- Detail page: không có section attachments.
- BE response (HDTV-20260511-0006): `fileDinhKem` không xuất hiện trong response (BE có thể bỏ field hoặc lưu nhưng không trả lại).

**Status**: 🔴 STILL VALID — dev chưa fix UI.

---

### BUG-LVV-001 [Critical] — UI thiếu Accordion "Vụ việc liên kết" + nút [+ Liên kết VV]

**Verify**:
- Edit modal (snapshot uid=60_0 đến 60_50): chỉ có Mốc tiến độ (uid=60_45/46) + Thanh toán giai đoạn (uid=60_47/48) + buttons [Hủy]/[Cập nhật]. KHÔNG có accordion "Vụ việc liên kết" + nút [+ Liên kết VV].
- Detail page (HDTV-20260511-0001, 0006): chỉ hiển thị count "Vụ việc liên kết: 0" làm field thuộc "Thông tin hợp đồng". KHÔNG có table accordion + button add/remove link.

**Status**: 🔴 STILL VALID — dev chưa fix.

---

### BUG-HDTK-001 [Major] — Filter bar thiếu dropdown TVV (searchable)

**Verify** (list page snapshot uid=58_120 đến 58_192): Filter bar có:
- `Từ khóa` textbox (uid=58_134)
- `Từ ngày` date picker (uid=58_150)
- `Đến ngày` date picker (uid=58_167)
- `[Tìm kiếm]` button (uid=58_182)
- `[Xóa bộ lọc]` button (uid=58_188)

KHÔNG có `<Select searchable>` TVV. 

**Status**: 🔴 STILL VALID — dev chưa fix.

---

## ✅ SECTION 2 — FIXED

### BUG-HDTV-AUDIT-001 [Major] — Accordion "Nhật ký hoạt động" trên Detail page ✅ FIXED

**Verify**: Detail page HDTV-20260511-0001 + 0006 (snapshot uid=59_46 / 61_84): có section **"Nhật ký hoạt động"** với table 6 cột:
- Thời gian
- Hành động
- Người thực hiện
- Vai trò
- Endpoint
- HTTP

3 entries hiển thị đúng:
- `11/05/2026 14:00` — Cập nhật — CB Nghiệp vụ TW 01 — Cán bộ Nghiệp vụ TW, Cán bộ Phê duyệt TW, Test xoa role gan TK R7 — `PATCH /api/v1/hop-dong-tu-vans/...` — 200
- `11/05/2026 13:59` — Tạo mới — (CMS internal) — —
- `11/05/2026 13:59` — Tạo mới — `POST /api/v1/hop-dong-tu-vans` — 201

Pagination hoạt động (uid=59_72/74/75 — `1` page).

**Quality**: timeline render đẹp, hiển thị role multi (cb_nv_tw_01 có 3 role display đúng), HTTP status code present. Vượt expectation spec SRS:280 row#10 chỉ yêu cầu "Lịch sử CUD, mốc, thanh toán, liên kết VV".

**Status**: ✅ FIXED — close.

---

## ⚠️ SECTION 3 — NEW REGRESSION / NEW OBS phát sinh

### NEW-REGRESSION-001 [Major] — Toolbar mất nút [+ Tạo hợp đồng]

**Observation**: List page `/hop-dong-tv/danh-sach` snapshot uid=58_217 đến 58_229 — toolbar chỉ có:
- `[Xuất Excel]` (uid=58_220)
- `[Làm mới]` (uid=58_225)

KHÔNG có nút **`[+ Tạo hợp đồng]`** (trước fix có ở vị trí đầu toolbar — Phase B 2026-05-11 snapshot uid=4_55 / 19_55 / 30_55 / 38_55).

**Verify permission**: `GET /api/v1/auth/me` cho cb_nv_tw_01 → `permissions` array CÓ `create_hop_dong_tu_van`.

**Verify URL Direct**: navigate `/hop-dong-tv/tao-moi` → redirect `/login` (session purge sau direct nav — không xác định được route exists hay không).

**Impact**: User không tạo HĐ qua UI. Phải gọi API trực tiếp.

**Hypothesis**: Dev thay đổi UI flow tạo HĐ (refactor sang trang riêng) nhưng nút trigger trên list bị bỏ quên, HOẶC permission check UI cứng dùng single role (CB_PD chỉ Read) trong khi user multi-role.

**Status**: NEW OPEN — cần dev investigate.

---

### NEW-OBS-002 [Investigate] — Detail page thiếu "Nội dung" / "Ghi chú" trên view dù BE lưu

Đã cover trong BUG-FUNC-002 + 003 STILL VALID. Note: Phase B 2026-05-11 chỉ verify EDIT modal thiếu — verify này confirm thêm DETAIL page cũng thiếu render → severity vẫn Major, scope rộng hơn (Edit + Display).

---

## ⚠️ SECTION 4 — OBS GAP carry-over (chưa fix do chờ BA)

### OBS-HDTV-001 [GAP] — Mã HĐ 4-digit (HDTV-YYYYMMDD-NNNN)

**Verify**: POST HDTV-20260511-0006 → mã `HDTV-20260511-0006` (4 chữ số) — BE vẫn dùng 4-digit format. SPEC-CLARIFY-HDTV-15 chờ BA.

**Status**: ⚠️ STILL GAP — chờ BA clarify.

---

## 📌 SECTION 5 — Re-test priority (sau verify này)

1. **🔴 Dev fix BUG-HDTV-FUNC-001** (ben_a auto) → unblock TC-HDTV-001/023 + data integrity.
2. **🔴 Dev fix BUG-LVV-001** (accordion VV) → unblock 11 TC file 04.
3. **🔴 Dev fix BUG-HDTV-FUNC-002/003/004** (3 field thiếu) → unblock TC-026 + feature parity.
4. **🔴 Dev fix BUG-HDTK-001** (TVV filter dropdown) → unblock TC-HDTK-002/021.
5. **🔴 Dev investigate NEW-REGRESSION-001** (Create button missing).
6. **🟡 BA resolve SPEC-CLARIFY-HDTV-15** (3 vs 4 digit).

Khi 5 bug + 1 regression fix → re-run scope 100% 85 TC.

---

## 📁 SECTION 6 — Records seed mới

| Mã | Mục đích | Ngày tạo |
|----|---------|---------|
| HDTV-20260511-0006 | Verify BUG-FUNC-002/003 (noiDung+ghiChu lưu BE OK, UI thiếu) | 11/05 18:39 |

Existing records giữ nguyên: HDTV-20260510-0001, HDTV-20260511-0001..0005, HDTV-QA-R7-059 (env auto-seed).

---

*Generated 2026-05-11 chiều — Verify fix 7 BUG W4.1*
