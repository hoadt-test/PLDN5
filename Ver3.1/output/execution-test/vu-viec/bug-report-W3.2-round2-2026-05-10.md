# Bug Report — W3.2 Vụ việc (Round 2 — Chrome DevTools MCP)

**Date:** 2026-05-10 round 2 (chiều)
**Tester:** `cb_nv_tw_01`
**Tool:** Chrome DevTools MCP — primary tool per CLAUDE.md mandate
**Verify nguồn:** SRS local `srs-fr-05-vu-viec.md` + API direct verify via `evaluate_script` fetch
**Scope:** Re-test 7 BUG đã log + discover new bugs

## Status summary R1 → R2

| Bug ID | Round 1 | Round 2 | Δ |
|--------|---------|---------|---|
| BUG-VV-DS-001 (Major) | OPEN | ⚠️ DOWNGRADE Minor → SPEC-CLARIFY-VV-DS-05 | Wording mismatch, không phải missing feature |
| BUG-VV-DS-002 (Medium) | OPEN | ❌ STILL OPEN | — |
| BUG-VV-DS-003 (Critical) | OPEN | ❌ STILL OPEN — verified API direct | Backend filter strict |
| BUG-VV-DS-004 (Critical) | OPEN | ❌ STILL OPEN — verified API direct | Backend filter strict |
| BUG-VV-NH-001 (Major) | OPEN | ❌ STILL OPEN | Form 2 nút thay 3 |
| BUG-VV-NH-002 (Critical) | OPEN | ❌ STILL OPEN | Form thiếu uu_tien input |
| BUG-VV-KT-001 (Critical) | OPEN | ❌ STILL OPEN | Modal Kiểm tra HS thiếu checklist |
| **🆕 BUG-VV-DS-005** | — | **NEW Critical** | FE→BE search param mismatch |
| **🆕 OBS-VV-DS-006** | — | NEW OBS | Backend search scope |

**Conclusion:** 0/7 BUG cũ được fix. 1 NEW Critical phát hiện qua API verify.

---

## 🆕 BUG-VV-DS-005 (NEW Critical) — FE→BE search param mismatch — Search broken

**FR/Screen:** FR-V.I-08 (UC58) / SCR-V.I-01 search filter
**Status:** 🚫 Open (NEW)

### Mô tả
Function tìm kiếm vụ việc qua filter "Từ khóa" trên SCR-V.I-01 hoàn toàn KHÔNG hoạt động. FE gửi query param `tuKhoa=...` nhưng BE expect param tên `keyword`. BE bỏ qua `tuKhoa` → search filter không apply, BE trả full list dù search query thế nào.

### Bước tái hiện
1. Login `cb_nv_tw_01` → vào `/vu-viec/danh-sach`.
2. Gõ "VV-NONEXIST-XYZ" vào ô "Từ khóa" → click Tìm kiếm.
3. **Kết quả thực tế:** Bảng vẫn hiển thị tất cả 17 VV (không filter).
4. **Verify backend behavior:**
```js
// API param matrix
const params = ['tuKhoa', 'tu_khoa', 'keyword', 'q', 'search', 'maVuViec', 'tieuDe', 'maVuViecOrTieuDe'];
for (const p of params) {
  fetch(`/api/v1/vu-viecs?${p}=VV-NONEXIST-XYZ-99999`).then(r=>r.json()).then(d=>{
    console.log(p, d?.data?.items?.length);
  });
}
// → tuKhoa: 17, tu_khoa: 17, keyword: 0, q: 17, search: 17, maVuViec: 17, tieuDe: 17, maVuViecOrTieuDe: 17
```

### Kết quả mong đợi
FE phải gửi `keyword=...` (hoặc BE phải accept alias `tuKhoa`). Sau search "VV-NONEXIST-XYZ" → 0 results + INF-VV-TK-01 wording.

### Kết quả thực tế
Search hoàn toàn bypass — user gõ gì cũng thấy full 17 VV. BR-EC-13 không kích hoạt được vì BE không nhận query.

### Bằng chứng
- API matrix test snapshot (xem `evaluate_script` log session 2026-05-10 chiều)
- Network tab: GET `/api/v1/vu-viecs?page=1&pageSize=20&tuKhoa=...` trả full list

### Severity rationale
**Critical** — UC58 toàn bộ flow search by mã VV / tên DN / tiêu đề trên SCR-V.I-01 không hoạt động. Cascade block 6 TC search-related (TC-203/204/205/206 PASS via `keyword` direct API nhưng UI không thể trigger).

### 2-source verify
- **SRS local:** srs-fr-05-vu-viec.md UC58 srs-fr-05:651-680 — quy định FR-V.I-08 search keyword + filter
- **NotebookLM HTPLDN:** *(chưa verify — tool không reconnect được lúc test, fallback 1-source)*. Mark as candidate, dev fix nhanh thì close ngay.

---

## 🆕 OBS-VV-DS-006 — Backend keyword scope chỉ scan `ten_doanh_nghiep`

**FR:** FR-V.I-08 (UC58) — search scope
**Status:** 📝 Observation — cần BA confirm

### Quan sát
API verify với param đúng `keyword=`:
- `keyword=VV-BTP-TW-20260510-001` (full mã VV exact) → **0 hits** ❌
- `keyword=Hoàng Gia` (tên DN) → **4 hits** ✅
- `keyword=test_dn` → 0 hits (không match VV nào)

→ Backend keyword search KHÔNG scan field `ma_vu_viec`. Spec UC58 (srs-fr-05:651-680) ghi search by "mã vụ việc + tên DN + tiêu đề".

### Action
- BA confirm scope search hoạt động đầy đủ chưa (mã VV + tên DN + tiêu đề)
- Dev verify backend SQL `WHERE ma_vu_viec ILIKE %keyword% OR ten_dn ILIKE %keyword% OR tieu_de ILIKE %keyword%`

---

## Re-confirmed open bugs (R1 evidence intact)

### BUG-VV-DS-002 (Medium) — Tab DS không có badge count

**Verify R2:** 6 tab "Tất cả/Chờ tiếp nhận/Đang xử lý/Chờ phê duyệt/Hoàn thành/Từ chối" hiển thị TEXT only, KHÔNG có numeric badge `(N)` realtime per spec srs-fr-05:1664. Action: dev render badge `Tất cả (17)`, `Đang xử lý (14)`, etc.

### BUG-VV-DS-003 (Critical) — Tab "Đang xử lý" filter strict

**Verify R2 via API direct:** `tab=DANG_XU_LY` → 0 items dù env có 14 VV thuộc composite states. Cần composite filter `IN (DA_TIEP_NHAN, DANG_KIEM_TRA, YEU_CAU_BO_SUNG, DA_PHAN_CONG, DANG_XU_LY)` per srs-fr-05:1664.

### BUG-VV-DS-004 (Critical) — Tab "Hoàn thành" filter strict

**Verify R2 via API direct:** `tab=HOAN_THANH` → 1 item (chỉ VV-009-008 HOAN_THANH). Thiếu VV-009-009 DA_DANH_GIA. Cần `IN (DA_DUYET, HOAN_THANH, DA_DANH_GIA)` per srs-fr-05:1664.

### BUG-VV-NH-001 (Major) — Action-bar form Nhập thủ công 2 nút thay 3

**Verify R2 UI:** Form `/vu-viec/tao-moi` action-bar dưới chỉ `[Hủy][Lưu]`. Spec srs-fr-05:1738 yêu cầu `[Hủy] [Lưu nháp] [Lưu & Tiếp nhận]`.

### BUG-VV-NH-002 (Critical) — Form thiếu uu_tien field

**Verify R2 UI:** Accordion "Nội dung Yêu cầu" có Tiêu đề/Nội dung yêu cầu/LV/Loại hình/Vướng mắc/Ghi chú. KHÔNG có field "Mức ưu tiên" (uu_tien) + "Lý do ưu tiên" (ly_do_uu_tien). Spec srs-fr-05:318-319 + 1722-1728. Detail screen render `Ưu tiên: Trung bình` chứng tỏ entity có field nhưng FE form thiếu UI input.

### BUG-VV-KT-001 (Critical) — Modal Kiểm tra HS thiếu checklist tương tác

**Verify R2 UI:** Click [Kiểm tra hồ sơ] trên VV `DA_TIEP_NHAN` → modal "Kiểm tra hồ sơ" hiển thị 6 hạng mục TĨNH (Văn bản đề nghị Mẫu 01 NĐ55 / Bản chụp GCNĐKKD / Tờ khai quy mô NĐ39 / Hợp đồng dịch vụ TVPL / Văn bản TVPL bản đầy đủ / Văn bản TVPL bản loại bỏ bí mật KD) + button [Hủy][Xác nhận]. THIẾU 6 radio Đạt/Không đạt per item, ghi_chu textarea, ket_luan dropdown (DAT/KHONG_DAT/YEU_CAU_BO_SUNG), counter "Lần bổ sung". Spec srs-fr-05:516-522 + 1765.

---

## Priority dev fix

| Priority | Bug | Lý do | ETA |
|---:|---|---|---|
| **P0** | BUG-VV-DS-005 (NEW) | Critical — Search broken, FE param fix 5 phút | < 1h |
| **P0** | BUG-VV-DS-003 + 004 | Critical — Backend filter strict, fix mapping enum | < 1 ngày |
| **P0** | BUG-VV-NH-002 | Critical — Form thiếu uu_tien block UC54 priority test | < 1 ngày |
| **P0** | BUG-VV-KT-001 | Critical — Modal Kiểm tra HS thiếu UI tương tác | < 2 ngày |
| **P1** | BUG-VV-NH-001 | Major — Form action-bar thiếu nút Lưu nháp | < 1 ngày |
| **P1** | BUG-VV-DS-002 | Medium — Tab badge count | < 4h |
| **P3** | BUG-VV-DS-001 | DOWNGRADE — Wording / SPEC-CLARIFY | BA decide |
