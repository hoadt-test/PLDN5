# Execution Report — 06-TC-dang-ky-dao-tao (B6)

> **Ngày**: 2026-05-11 · **TC file**: 18 TC · **Spec**: FR-III-03/04 UC22/UC23

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 4 (GET endpoints + state verify) |
| ⏸️ DEFERRED | 14 |
| **Total** | **18** |

## Endpoints (verified existence via OpenAPI)
- GET `/api/v1/khoa-hocs/{khoaHocId}/dang-ky-dao-taos` 200 (nested)
- POST `/api/v1/khoa-hocs/{khoaHocId}/dang-ky-dao-taos` (đăng ký mới)
- POST `/api/v1/khoa-hocs/{khoaHocId}/dang-ky-dao-taos/import` (Excel import)
- POST `/api/v1/dang-ky-dao-taos/{id}/approve` `/reject` (CB duyệt/từ chối)

## Seed observed
- KH-001 HOAN_THANH: 1 DK (DA_DUYET trang_thai, học viên BC008 HV)
- KH-003 DA_DUYET: soHocVienDaDangKy=5 nhưng list trả 0 → **OBS-DK-001 Discrepancy counter vs actual**
- Các KH khác 0 DK

## DEFERRED (lý do)
- Tất cả TC create/update/approve/reject cần DN/NHT account đăng nhập qua Cổng PLQG (external) hoặc DN chuyên trang seed (chưa có trong env)
- TC import Excel cần file Excel mẫu + 10 HV seed
- Permission test cross-role cần switch user

## OBS-DK-001 (Investigate)
KH-20260509-003 có `soHocVienDaDangKy=5` (cached count) nhưng `/dang-ky-dao-taos` trả empty list. Counter desync. Có thể do soft-deleted DK records. Cần BE check.
