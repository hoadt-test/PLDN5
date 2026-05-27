# Execution Report — 04-TC-lich-hoc (B4)

> **Ngày**: 2026-05-11 · **Tài khoản**: cb_nv_tw_01 · **Tool**: API direct
> **TC file**: 16 TC · **Spec**: FR-III-22 lịch học

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 6 |
| 🔴 BUG | 0 |
| 🟡 OBS | 1 |
| ⏸️ DEFERRED | 9 |
| **Total** | **16** |

## Endpoints verified
- GET `/api/v1/lich-hocs` 200
- POST `/api/v1/khoa-hocs/{khoaHocId}/lich-hocs` (NESTED, schema: `ngayHoc`/`gioBatDau`/`gioKetThuc`/`hinhThucBuoi: TRUC_TIEP|TRUC_TUYEN`/`diaDiem`/`linkZoom`/`noiDung`)
- DELETE `/api/v1/lich-hocs/{id}` (top-level, not nested) — 204

## Verified
- ✅ POST nested path enforce schema
- ✅ TRUC_TUYEN buổi yêu cầu `linkZoom` (400 "Buổi học trực tuyến phải có linkZoom")
- ✅ `gioBatDau` ≥ `gioKetThuc` → 400 "Giờ bắt đầu phải sớm hơn giờ kết thúc"
- ✅ List per KH (DANG_DIEN_RA KH-002 có 3 lich hoc)
- ✅ Schema HH:MM regex `\d\d:\d\d` enforce
- ✅ Cleanup DELETE OK

## OBS-LICH-001 — TC file dùng `/api/v1/lich-hocs` POST (top-level)
TC file viết POST trên `/api/v1/lich-hocs` nhưng BE chỉ accept GET top-level + nested POST `/khoa-hocs/{id}/lich-hocs`. **TC file outdated** — không phải bug.

## DEFERRED
- AT time-driven transition (TC-LICH-S-013/014 — cần cron job test)
- Overlap detection (cần multi lich-hoc seed)
- Permission scope cross-tenant
