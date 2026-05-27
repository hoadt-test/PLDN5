# Seed Report — 01-TC-FR-VI-01-lap-ke-hoach

**Date:** 2026-05-11
**Tester:** Claude (cb_nv_tw_02 fallback do cb_nv_tw_01 hit rate limit)
**Module:** FR-08 Đánh giá hiệu quả HTPL — Phần A Lập kế hoạch (UC83)

## Data đã có sẵn trong môi trường

| Mã kế hoạch | Tên đợt | Tần suất | Đối tượng | Từ ngày | Đến ngày | Số VV | Trạng thái |
|---|---|---|---|---|---|---|---|
| DG-20260511-0001 | R11 QA TC FR-VI-01..10 _09 2026-05-11 | Sơ bộ 6 tháng | Vụ việc | 14/05/2026 | 10/11/2026 | 0 | Phân công |
| DG-20260510-0001 | QA R7.4.D2a HUY test LAP_KE_HOACH 20260510 | Sơ bộ 6 tháng | Vụ việc | 09/05/2026 | 09/08/2026 | 0 | Lập kế hoạch |
| DG-20260509-0001 | QA R7.4.D1 bo 03 202605091141 | Sơ bộ 6 tháng | Vụ việc | 31/03/2026 | 29/06/2026 | 1 | Thực hiện |

**Đủ data cho:**
- TC-001 (list view structure) — có ≥1 row
- TC-011 (Sửa LAP_KE_HOACH) — DG-20260510-0001 sẵn LAP_KE_HOACH
- TC-012 (Sửa guard THUC_HIEN) — DG-20260509-0001 sẵn THUC_HIEN
- TC-013 (Xóa LAP_KE_HOACH) — DG-20260510-0001 (cẩn thận không xóa nếu cần cho TC khác)
- TC-014 (Xóa guard) — DG-20260509-0001
- TC-015 (Hủy đợt LAP_KE_HOACH → HUY) — DG-20260510-0001
- TC-016 (Mở chi tiết 4 tabs) — bất kỳ đợt nào

**KHÔNG seed thêm vì:**
- TC-006 (Tạo happy path): Field `co_quan_duoc_danh_gia_id` MISSING trong UI Form → KHÔNG tạo được qua UI (xem BUG-DG-KH-001). Sẽ verify qua backend test nếu có thể.
- TC-018 (Pagination 25 đợt): cần 25 đợt → DEFER, không có cách seed nhanh (chỉ có 3 đợt env)
- TC-025 (Hủy HOAN_THANH): cần 1 đợt HOAN_THANH → DEFER, blocked bởi W3.2 VV HOAN_THANH + chain B1→B5 chưa làm xong
- TC-023 (Concurrency 2 user TW): cần 2 session → MCP hiện tại single context, DEFER
- TC-027/028 (file_dinh_kem 19/21MB): field MISSING → DEFER (xem BUG-DG-KH-002)

## Account thực dùng

- Primary lookup: `cb_nv_tw_01` — HIT 401/429 rate limit + auto-logout sau ~5min hoạt động
- Fallback per CLAUDE.md Rule 7: **`cb_nv_tw_02`** (same role CB_NV_TW + same đơn vị BTP-TW) — login OK, single role CB_NV_TW (không cross CB_PD_TW như cb_nv_tw_01)

## Env issues quan sát

1. **HTTP 429 rate limit** trên `/api/v1/auth/login` sau ~3-4 lần re-login cb_nv_tw_01 trong 5 phút. Reset window ~3-5 phút.
2. **HTTP 401** với cb_nv_tw_01 sau khi rate limit lan. cb_nv_tw_02 vẫn login được → có thể cb_nv_tw_01 đã bị tạm khóa ngắn.
3. **Auto-logout** sau ~5-7 phút hoạt động (chưa rõ trigger).
4. **Vite Modal warning:** `[antd: Modal] maskClosable is deprecated. Please use mask.closable instead.` — không phải bug, dev warning.
