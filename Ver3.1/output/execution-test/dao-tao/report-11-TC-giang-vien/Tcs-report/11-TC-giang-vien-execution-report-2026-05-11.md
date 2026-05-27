# Execution Report — 11-TC-giang-vien (B11)

> **Ngày**: 2026-05-11 · **TC file**: 13 TC · **Spec**: FR-III-11/12 UC30/UC31

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 7 |
| ⏸️ DEFERRED | 6 |
| **Total** | **13** |

## Endpoints
- GET `/api/v1/giang-viens?pageSize=100` 200 (8 records)
- POST `/api/v1/giang-viens` (loai: GIANG_VIEN, chuyenNganh, trinhDo, linhVucIds ≥1)
- GET/PATCH/DELETE `/api/v1/giang-viens/{id}`

## Verified

| TC | Verdict | Note |
|----|---------|------|
| Create happy | ✅ PASS | maGV `GV-BTP-TW-0009` auto-gen + state DANG_HOAT_DONG |
| ERR-GV-01 thiếu chuyên môn | ✅ PASS | 422 "linhVucIds must contain at least 1 elements" |
| Schema required: hoTen/loai/chuyenNganh/trinhDo/linhVucIds | ✅ PASS | BE enforce |
| Email/dienThoai optional | ✅ PASS | Create work with/without |
| Enum loai: GIANG_VIEN/TRO_GIANG | ✅ PASS | Inferred from existing data |
| Trạng thái 3 enum: DANG_HOAT_DONG/TAM_DUNG/VO_HIEU_HOA | ✅ PASS | OpenAPI verified |
| Cleanup soft-delete | ✅ PASS | 204 |

## DEFERRED
- Tab "Lịch sử" derive junction từ KHOA_HOC_GIANG_VIEN — cần KH có gắn GV này (TC-GV-H-005)
- Permission cross-tenant BR-AUTH-08
- soKhoaDaDay counter sync với junction (TC-GV-H-006)
- TC search keyword + filter
- Import Excel batch
- Cross-module: GV referenced trong KH dropdown (đã verify gián tiếp qua B5 create KH yêu cầu giangVienIds)
