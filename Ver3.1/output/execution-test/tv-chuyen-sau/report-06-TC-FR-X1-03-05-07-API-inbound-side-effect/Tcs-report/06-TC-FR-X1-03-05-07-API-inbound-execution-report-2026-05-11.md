# Execution Report — B6 FR-X1-03/05/07 API Inbound Side-effect

**Ngày test:** 2026-05-11
**TC file:** `output/test-cases/tv-chuyen-sau/06-TC-FR-X1-03-05-07-API-inbound-side-effect.md` (15 TC)
**Tester:** cb_nv_tw_01

## Tổng kết

| Status | Count |
|---|---:|
| ✅ PASS (Thông báo in-app) | 2 |
| 🚫 BLOCKED (DG/Nhật ký endpoint MISSING) | 11 |
| 🔴 BUG NEW | 1 |
| ⏳ DEFERRED (badge UI verify) | 2 |

## TC chi tiết

### ✅ TC-API-IN-TB-001 PASS — In-app Thông báo endpoint

- GET `/api/v1/thong-baos/unread-count` → 200 `{count: 229}` ✅
- GET `/api/v1/thong-baos?page=1&pageSize=5` → 200, 229 total
- Schema: `id / nguoiNhanId / tieuDe / noiDung / loai / entityType / entityId / daDoc / createdAt`
- Sample notification: "Tài khoản vừa đăng nhập ở nơi khác" (HE_THONG/TAI_KHOAN) — system notification works

### ✅ TC-API-IN-TB-002 PASS — Notification entity linking

- Field `entityType / entityId` cho phép link notification → entity related (TAI_KHOAN observed)
- Side-effect UI badge "Thông báo, 229 chưa đọc" hiển thị trên top-banner

### 🚫 TC-API-IN-DG-001..005 BLOCKED — Đánh giá DG endpoint MISSING

Endpoint discovery FAIL:
- `/api/v1/danh-gia-tvcs` → 404
- `/api/v1/danh-gias-tvcs` → 404
- `/api/v1/danh-gia` → 404
- `/api/v1/danh-gia-tu-van-cs` → 404
- Sub-resource `/noi-dung-tu-van-cs/{id}/danh-gia` → 404

**Note:** Có thể DG là inline field trên TVCS record (`diemDanhGiaDn / nhanXetDn`) - không cần endpoint riêng. Accordion "Đánh giá chất lượng" hiển thị inline data này. Per `feedback_ui_pass_enough_api_contract.md` — design choice OK.

### 🚫 TC-API-IN-PHIEN-001..003 BLOCKED — Phiên tư vấn endpoint MISSING

Endpoint discovery FAIL:
- `/api/v1/phien-tu-van` → 404
- `/api/v1/phien-tu-vans` → 404
- `/api/v1/phien-tu-van-cs` → 404

UC149 quote PHIEN_TU_VAN entity tạo khi T3 CG chấp nhận → backend MISSING endpoint expose.

### 🚫 TC-API-IN-NK-001..003 BLOCKED — Nhật ký accordion empty + endpoint MISSING

- B1 đã observe: accordion "Nhật ký" empty sau CREATE + HUY workflow (OBS-TVCS-AUDIT-001).
- Sub-resource `/noi-dung-tu-van-cs/{id}/nhat-ky` → 404
- Sub-resource `/noi-dung-tu-van-cs/{id}/audit-log` → 404
- → Cách hiển thị UI nhật ký không rõ — likely empty backend or different endpoint not discovered.

### ⏳ TC-API-IN-BADGE-001..002 DEFERRED — Badge "Mới" + count tab

UI test cần observe TVCS list realtime when API inbound triggers. Defer.

## BUG NEW

Xem [bug-report](../bug-report/bug-report-functional-tv-chuyen-sau-api-inbound.md).

## Findings cumulative

- 2 PASS (in-app TB endpoint + side-effect badge)
- 11 BLOCKED do endpoint MISSING (DG/Phiên TV/Nhật ký)
- 1 BUG NEW (cascade ALL BLOCKED is essentially same root cause: backend not implementing UC149/151/153 endpoints)

## Đề xuất resolution

1. **Dev clarify**: DG inline trên TVCS hay separate entity?
2. **Dev implement PHIEN_TU_VAN endpoint** nếu cần expose UI quản lý phiên
3. **Dev implement Nhật ký endpoint** hoặc xác nhận audit-log không hiển thị UI
4. Sau dev clarify → resume B6 full test
