# Seed Report — B1 `01-TC-tpl-dm-CRUD-representative-LV-PL.md`

**Ngày:** 2026-05-09
**Tài khoản:** qtht_01 / Secret@123
**URL test:** `/quan-tri/danh-muc/LINH_VUC_PL`
**Phạm vi:** Smoke pass 8 TC P0+P1 (UI-01, 001, 009, 010, 019, 027, 034, 046)

## Data hiện trạng (env đã có)

| # | ma | ten | thu_tu | trang_thai |
|---|---|---|---|---|
| 1 | THUE | Thuế | 1 | KICH_HOAT |
| 2 | LAO_DONG | Lao động | 2 | KICH_HOAT |
| 3 | DAT_DAI | Đất đai | 3 | KICH_HOAT |
| 4 | DAN_SU | Dân sự | 4 | KICH_HOAT |
| 5 | THUONG_MAI | Thương mại | 5 | KICH_HOAT |
| 6 | HINH_SU | Hình sự | 6 | KICH_HOAT |
| 7 | HANH_CHINH | Hành chính | 7 | KICH_HOAT |
| 8 | SHTT | Sở hữu trí tuệ | 8 | KICH_HOAT |
| 9 | DOANH_NGHIEP | Doanh nghiệp | 9 | KICH_HOAT |
| 10 | DAU_TU | Đầu tư | 10 | KICH_HOAT |

## Seed cần tạo: KHÔNG

10 record seed đầy đủ theo SRS line 204. Không cần seed thêm.

## State changes do test execution

| Action | Record | Result |
|---|---|---|
| TC-LV-009 POST `THUE_TEST` | — | 422 reject (no DB row created) |
| TC-LV-019 PATCH `THUE` ten | THUE id=`bbbbbbbb-0000-4000-8000-000000000018` | ten "Thuế" → "Thuế (đã sửa B1)" |
| TC-LV-027/028 DELETE `DAU_TU` | DAU_TU id=`bbbbbbbb-0000-4000-8000-00000000001b` | 500 server error, không xóa được |

## Cleanup pending

- Revert THUE.ten về "Thuế" sau khi báo cáo (giữ tạm để verify audit log W1.1)
