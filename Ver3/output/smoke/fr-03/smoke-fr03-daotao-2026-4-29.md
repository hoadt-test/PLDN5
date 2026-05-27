# SMOKE TEST — FR-03 Đào tạo, Tập huấn

**Ngày chạy:** 2026-04-29 10:05–10:18 (~13 phút)
**Tester:** Claude Code + Chrome DevTools MCP (headless, isolated)
**Build:** http://103.172.236.130:3000
**SRS ref:** `input/srs/srs-v3/srs-fr-03-dao-tao.md`

---

## 1. Verdict tổng

**❌ FAIL — BLOCKER trên publish endpoint.**

Smoke phát hiện 1 blocker server-side ngắt chuỗi state machine SM-KHOAHOC từ giai đoạn `DA_DUYET → DA_CONG_KHAI` trở đi. Toàn bộ luồng học viên đăng ký, kết quả, công bố — không thể test do dependency.

**Khuyến nghị:** **KHÔNG chạy detail FR-III-04 đến FR-III-19** cho đến khi BUG-FR03-002 được fix. Detail của FR-III-01, 02, 07, 08, 09, 10, 11, 12, 13 (CRUD độc lập) có thể chạy song song.

---

## 2. Kết quả 13 step + sub-menu

| # | Bước | Actor | Kết quả | Bằng chứng |
|---|------|-------|---------|-----------|
| S1 | Login + mở SCR-III-01 | cb_nv_tw_01 | ✅ PASS | `/api/v1/chuong-trinh-dao-taos?page=1&pageSize=20` = 200, no console error |
| S2 | Tạo CTDT | cb_nv_tw_01 | ✅ PASS | Mã auto-gen `CTDT-BTP-TW-2026-0007`, route `/dao-tao/chuong-trinh/{uuid}` |
| S3 | Tạo Khóa học | cb_nv_tw_01 | ✅ PASS | Mã `KH-20260429-001`, stepper 8 state khớp SM-KHOAHOC, 6 tabs khớp SCR-III-02 |
| S4 | Gửi phê duyệt | cb_nv_tw_01 | ✅ PASS | DU_THAO → CHO_DUYET, toast "Đã gửi phê duyệt thành công" |
| S5 | CB PD duyệt khóa | cb_pd_tw_01 | ✅ PASS | CHO_DUYET → DA_DUYET, toast "Đã phê duyệt khóa học thành công" |
| S6 | Công khai khóa | cb_nv_tw_01 / cb_pd_tw_01 | ❌ **FAIL** | **POST `/api/v1/khoa-hocs/{id}/publish` = 502** (cb_nv_tw_01) và 403 (cb_pd_tw_01) — verify trên 2 record (smoke + seed) |
| S7 | DN đăng ký khóa | dn_01 | ⏭️ BLOCKED | Phụ thuộc DA_CONG_KHAI |
| S8 | Duyệt đăng ký | cb_nv_tw_01 | ⏭️ BLOCKED | Phụ thuộc S7 |
| S9 | Kích hoạt + kết thúc | cb_nv_tw_01 | ⏭️ BLOCKED | Phụ thuộc DA_CONG_KHAI |
| S10 | Ghi nhận kết quả | cb_nv_tw_01 | ⏭️ BLOCKED | Phụ thuộc S9 |
| S11 | Trình duyệt KQ | cb_nv_tw_01 | ⏭️ BLOCKED | Phụ thuộc S10 |
| S12 | Duyệt KQ + công bố | cb_pd_tw_01 | ⏭️ BLOCKED | Phụ thuộc S11 |
| S13 | Export Excel CTDT | cb_nv_tw_01 | ✅ PASS | POST `/chuong-trinh-dao-taos/export` = 200, **không lặp pattern xlsx 404 của BUG-FR07-001** |
| S14a | Tab Đề xuất | cb_nv_tw_01 | ✅ PASS | URL `?type=de-xuat&page=1`, 6 status tabs render |
| S14b | Kho tài liệu (SCR-III-03) | cb_nv_tw_01 | ✅ PASS | 8 records, 3 type icons (Slide/PDF/Video) |
| S14c | NHCH (SCR-III-04) | cb_nv_tw_01 | ✅ PASS | 2 tabs Câu hỏi/Đề KT, 10 records, 4 filter dropdowns |
| S14d | Giảng viên (SCR-III-05) | cb_nv_tw_01 | ✅ PASS | 8 records, edit/delete actions |

**Tổng:** 11 PASS, 1 FAIL, 6 BLOCKED.

---

## 3. Bugs phát hiện

### BUG-FR03-001 (Medium) — UI không hide nút action theo role

**Trạng thái:** Open
**Severity:** Medium (UX, không phải security — API có enforce)
**Repro:**
1. Login `cb_nv_tw_01`, vào khóa học state CHO_DUYET → thấy nút **Phê duyệt** dù không có quyền.
2. Login `cb_pd_tw_01`, vào khóa học state DA_DUYET → thấy nút **Công khai** dù không có quyền.
3. Click nút → API trả 403, không có toast/error UI rõ ràng.

**Expected:** UI hide nút action không thuộc quyền user dựa trên role + state.
**Evidence:** POST `/khoa-hocs/{id}/publish` = `403` cho cb_pd_tw_01.
**SRS ref:** BR-AUTH-05 (cùng cấp duyệt), BR-FLOW-03.

---

### BUG-FR03-002 (CRITICAL — BLOCKER) — Publish endpoint trả 502

**Trạng thái:** Open
**Severity:** Critical
**Repro:**
1. Login bất kỳ CB NV (đã thử cb_nv_tw_01).
2. Mở khóa học state DA_DUYET (đã thử 2 record: smoke `KH-20260429-001` và seed `KH-20260427-001`).
3. Click "Công khai" → confirm dialog → click "Công khai".
4. POST `/api/v1/khoa-hocs/{id}/publish` trả `502 Bad Gateway`.
5. State giữ nguyên DA_DUYET sau reload.

**Expected:** Status 200, state đổi sang DA_CONG_KHAI.
**Evidence:**
- reqid=572 POST `/api/v1/khoa-hocs/68c7e804-c932-40fc-91fa-60dac09b8f0a/publish` = 502
- reqid=741 POST `/api/v1/khoa-hocs/a01bb27c-8e7f-4392-935f-d98e6950af0a/publish` = 502
- Console error: `Failed to load resource: the server responded with a status of 502 (Bad Gateway)`
- 0/8 khóa học seed đang ở state DA_CONG_KHAI hoặc xa hơn → nghi ngờ bug có từ ngày seed data, chưa từng publish thành công.

**Impact:** Blocker toàn bộ downstream FR-III-04, 05, 06, 17, 18, 19. Học viên không thể đăng ký khóa nào.
**SRS ref:** SM-KHOAHOC transition `DA_DUYET → DA_CONG_KHAI`, FR-III-16.
**Đề xuất:** Backend team kiểm log container API tại thời điểm `2026-04-29 10:11–10:14` cho route `POST /api/v1/khoa-hocs/*/publish`.

---

## 4. SRS divergences (không phải bug, cần update spec)

| ID | Nội dung | Vị trí UI | SRS hiện tại |
|----|----------|-----------|--------------|
| SRS-GAP-01 | CTDT có state machine 5 stage (Dự thảo / Chờ duyệt / Đã duyệt / Đang thực hiện / Hoàn thành) — UI đã implement stepper + nút "Gửi phê duyệt" / "Hủy chương trình" | Detail CTDT (`/dao-tao/chuong-trinh/{id}`) | SRS chỉ document state `NHAP` cho CTDT (FR-III-01 Processing step 4). Thiếu SM-CTDT |
| SRS-GAP-02 | "Khóa học" tách thành sidebar riêng `/dao-tao/khoa-hoc/danh-sach` thay vì drill-down từ CTDT | Sidebar "Đào tạo, tập huấn" có 5 mục con | SRS section 3 nói SCR-III-02 là drill-down từ SCR-III-01. UI thực tế là sub-menu độc lập |
| SRS-GAP-03 | Detail CTDT KHÔNG có nút "Add Khóa học" — bắt buộc tạo khóa học từ menu Khóa học rồi gán CTDT qua dropdown | Section "Khóa học thuộc chương trình" trong CTDT detail | SRS hàm ý có flow inline create khóa học từ CTDT |
| SRS-GAP-04 | Combobox "Chương trình đào tạo" trong form tạo khóa chỉ liệt kê CTDT đã duyệt (filter ngầm) | Form `/dao-tao/khoa-hoc/tao-moi` | SRS không nói rõ rule này. Hint "Chỉ hiển thị các chương trình đã được phê duyệt" có sẵn trong UI |

---

## 5. Tài khoản đã dùng

| Account | Vai trò | Đơn vị | Steps |
|---------|---------|--------|-------|
| cb_nv_tw_01 | CB_NV_TW | BTP-TW | S1-S4, S6, S13, S14 |
| cb_pd_tw_01 | CB_PD_TW | BTP-TW | S5, S6 (verify 403) |
| dn_01 | DN | STP-AG | (BLOCKED, không sử dụng) |

OTP login: 666666 (hard-coded per memory).

---

## 6. Artifacts

- `SMOKE-REPORT.md` (file này)
- Network/console traces: thu trực tiếp qua Chrome DevTools MCP, key requests đã citation trong bugs trên
- DOM snapshot screenshots: skip (smoke chỉ chụp khi fail; trace + console đã đủ evidence)

---

## 7. Records test data tạo ra (cleanup nếu cần)

| Entity | ID | Mã | State |
|--------|-----|-----|-------|
| CTDT | bcb93113-7a84-49d2-aa43-989a1a75a850 | CTDT-BTP-TW-2026-0007 (SMOKE-CTDT-20260429) | Dự thảo |
| KHOA_HOC | 68c7e804-c932-40fc-91fa-60dac09b8f0a | KH-20260429-001 (SMOKE-KH-20260429) | DA_DUYET (kẹt do BUG-FR03-002) |

CTDT-0007 chưa gán khóa học (smoke khóa học đã link vào CTDT-0006). Có thể xóa.

---

## 8. Roadmap detail test sau khi fix BUG-FR03-002

**Có thể chạy ngay (không phụ thuộc publish):**
- FR-III-01 CRUD CTDT (full)
- FR-III-02 Tìm kiếm CTDT
- FR-III-07, 08 Kho bài giảng
- FR-III-09, 10 Ngân hàng câu hỏi
- FR-III-11, 12 Giảng viên
- FR-III-13 Đề xuất
- FR-III-NEW-01, 02, 03 Đề kiểm tra
- FR-III-20 Xuất docx/PDF ký số

**Phải chờ fix BUG-FR03-002:**
- FR-III-03 Quản lý đăng ký
- FR-III-04 Đăng ký tham gia (chuyên trang DN/NHT)
- FR-III-05, 06 Kiểm tra & kết quả
- FR-III-14, 15, 16 Kế hoạch + công khai
- FR-III-17, 18, 19 Ghi nhận / phê duyệt / công bố KQ

**Bổ sung khi fix BUG-FR03-001:**
- Test ma trận role × state để verify UI button visibility (nên thêm vào regression suite).
