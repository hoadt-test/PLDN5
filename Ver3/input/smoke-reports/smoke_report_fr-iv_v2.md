# Smoke Report — FR-IV Chuyên gia & Tư vấn viên (v2 — post rebuild)

- **Ngày**: 2026-04-20
- **App build**: rebuild sau v1 smoke (2026-04-20 07:30+)
- **Method**: /gstack browse (headless Chromium)
- **Go/No-go**: **GO cho automation detail** — BLOCKER v1 đã fix; còn 1 finding phân quyền cần clarify

---

## Kết quả 6 bước (so với v1)

| # | Bước | v1 | v2 |
|---|------|------|------|
| 1 | Recon route | ✅ | ✅ (route không đổi) |
| 2 | Auth matrix | ✅ | ✅ + **landing đã fix /403 → /dashboard** |
| 3 | SCR-IV-01 reachability | ✅ | ✅ |
| 4 | Happy path tạo TVV | ✅ | ✅ (`TVV-BKH-0001` = Smoke V2 TVV) |
| 5 | Workflow thẩm định → phê duyệt | ❌ BLOCKED | **✅ PASS** |
| 6 | Phân quyền cắt ngang | ❌ BLOCKED | ✅ với finding |

---

## BUG cũ đã FIX

### BUG-FRIV-SMOKE-01 (v1) — `GET /api/v1/tu-van-viens/{id}` 500 → FIXED ✅
Detail API trả 200 OK. SCR-IV-03 hiện đầy đủ 6 tab (Hồ sơ / Thẩm định / Năng lực / Lịch sử hỗ trợ / HĐ tư vấn / Đánh giá) + header action buttons.

### Anomaly cũ — landing /403 → FIXED ✅
Sau login bây giờ redirect `/dashboard` đúng.

---

## Finding mới trong v2

### FINDING-FRIV-V2-01 — Potential bug phân quyền BR-AUTH-08 (Medium)

**Mô tả**: `canbo_tinh` (CB_TINH, đơn vị ĐP Sở Tư pháp Hà Nội) khi mở detail TVV do `canbo_bn` (cấp BN Bộ KH&ĐT) tạo → thấy **3 nút mutating**: "Sửa hồ sơ", "Cập nhật trạng thái", "Công khai lên Cổng PLQG".

**Kỳ vọng theo SRS**:
- §896 "Nút Cập nhật TT ... **Chỉ CB NV**" — ngầm hiểu CB NV cùng đơn vị
- BR-AUTH-08 "phân quyền dữ liệu theo đơn vị" áp dụng FR-IV-01, FR-IV-02

**Repro**:
1. Login canbo_bn → tạo TVV → thẩm định ĐẠT → Trình duyệt
2. Login lanhdao_bn → phê duyệt → DANG_HOAT_DONG
3. Logout, login canbo_tinh (ĐP)
4. `/chuyen-gia-tvv/danh-sach` tab "Đang hoạt động" → thấy record BKH (của BN)
5. Click vào → header có 3 nút Sửa/Cập nhật TT/Công khai
6. Click "Cập nhật trạng thái" → modal mở ra, form active

**Chưa xác nhận**: backend có chặn khi submit không. Cần verify.

**Screenshot**: `screenshots-v2/08-canbo-tinh-detail.png`, `09-canbo-tinh-click-capnhat.png`

**Phân loại đề xuất**: cần PO/BA clarify
- Nếu cross-level là "xem-đọc" → bug (UI cần ẩn nút mutating)
- Nếu mạng lưới là public read-only + CB_TINH có quyền riêng → OK (nhưng cần backend 403)

### FINDING-FRIV-V2-02 — State machine shortcut (Info)

**Mô tả**: SRS §1184 yêu cầu chuỗi: `MOI_DANG_KY → CHO_THAM_DINH → DANG_THAM_DINH → CHO_PHE_DUYET`. Thực tế app cho phép nhảy thẳng `MOI_DANG_KY → CHO_PHE_DUYET` khi click "Trình duyệt" với Pháp lý=ĐẠT + Kết luận=ĐẠT (không qua 2 state trung gian).

**Phân loại**: có thể là simplification intentional (workflow optimization cho v1 MVP). Cần BA confirm — nếu state machine SRS là authoritative → bug; nếu simplification OK → update SRS.

---

## Workflow bước 5 — chi tiết đã verify PASS

| Bước | Actor | Action | State change | Evidence |
|------|-------|--------|--------------|----------|
| 5a | canbo_bn (CB NV) | Click tab Thẩm định, tick Pháp lý=ĐẠT + Kết luận=ĐẠT, click "Trình duyệt" | `MOI_DANG_KY → CHO_PHE_DUYET` | `04-after-trinh-duyet.png` |
| 5b | lanhdao_bn (CB PD) | Mở tab "Chờ phê duyệt", click record, click "Phê duyệt", confirm modal | `CHO_PHE_DUYET → DANG_HOAT_DONG` + `ngay_cong_nhan = 2026-04-20` | `06-pd-confirm.png`, `07-after-phe-duyet.png` |

**Tab "Thẩm định" thành phần match SRS §906-917**:
- Nhóm 1 Pháp lý (4 checkbox + radio Đạt/Không đạt)
- Nhóm 2 Năng lực chuyên môn (slider 0-10 + nhận xét)
- Nhóm 3 Hiệu quả & uy tín (N/A checkbox + slider + nhận xét)
- Nhóm 4 Mạng lưới (checkbox "Có tham gia" + nhận xét)
- Kết luận: ĐẠT / KHÔNG ĐẠT / YÊU CẦU BỔ SUNG
- Buttons: Hủy / Lưu nháp / Gửi KQ / Trình duyệt (disabled cho đến khi hợp lệ)

---

## Lưu ý test automation (update từ v1)

1. **Rate limit login**: server chặn sau nhiều login liên tiếp failed — `canbo_tw` v1 bị khóa 23 phút (`ERR-AUTH-LOCKED-01`). Automation suite nên:
   - Reuse auth session giữa test (cache qua `.auth/<username>.json`) thay vì login mới mỗi test
   - Có retry với backoff khi gặp `ERR-AUTH-LOCKED-*`

2. **Tab Chi tiết TVV = 6 tab** (SRS v2.1 ghi 5): thực tế thêm tab **"HĐ tư vấn"** (hợp đồng TV). Automation POM cần bổ sung.

3. **Mã TVV theo đơn vị**: canbo_tw → `TVV-BTP-TW-XXXX`, canbo_bn → `TVV-BKH-XXXX`. Regex test phải match cả 2 pattern.

4. **"Xuất Excel" hiện disabled ở tab rỗng** (v1 enabled ở mọi tab). Assert trước click phải check trạng thái button.

5. **SPA navigation rule vẫn đúng**: dùng click sidebar, không `page.goto(detail_url)` — access token in memory.

6. **Giới tính auto-reset** khi thao tác select khác — cần set lại ngay trước submit.

7. **Modal confirm Phê duyệt**: text là "Xác nhận phê duyệt" (không phải "C12 confirm" generic như SRS §897). Selector: `button:text("Phê duyệt")` trong `.ant-modal-footer`.

---

## Khuyến nghị tiếp theo

1. **Tiến hành generate automation chi tiết** — smoke đã PASS, blocker v1 đã clear.
2. **Báo PO/BA về FINDING-FRIV-V2-01** (phân quyền) và **FINDING-FRIV-V2-02** (state machine shortcut) để clarify spec trước khi viết TC chi tiết cho FR-IV-06/07/12.
3. **Auth strategy cho suite**: đọc `automation_project.md` — đã có pattern `.auth/<username>.json`. Reuse để tránh rate limit.

---

## Evidence

Đường dẫn: `input/smoke-reports/screenshots-v2/`

| File | Mô tả |
|------|-------|
| `00-login-error.png` | canbo_tw bị lock 23 phút (lý do pivot sang canbo_bn) |
| `01-scr-iv-01.png` | SCR-IV-01 tab "Đang hoạt động" canbo_bn |
| `02-detail-scr-iv-03.png` | **FIXED** — SCR-IV-03 load OK (v1 BLOCKER) |
| `03-tab-tham-dinh.png` | Tab Thẩm định full form 4 nhóm tiêu chí |
| `04-after-trinh-duyet.png` | State → "Chờ phê duyệt" sau Trình duyệt |
| `05-lanhdao-bn-detail.png` | lanhdao_bn thấy nút Phê duyệt + Từ chối |
| `06-pd-confirm.png` | Modal xác nhận phê duyệt |
| `07-after-phe-duyet.png` | State → "Đang hoạt động" + Ngày công nhận = 20/04 |
| `08-canbo-tinh-detail.png` | **FINDING** — CB_TINH thấy nút mutating trên record BN |
| `09-canbo-tinh-click-capnhat.png` | Modal Cập nhật TT mở được cho CB_TINH |
