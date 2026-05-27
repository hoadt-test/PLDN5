# Execution Report — 09-TC-bai-giang-kho-tai-lieu (B9)

> **Ngày**: 2026-05-11 · **TC file**: 17 TC · **Spec**: FR-III-07/08 UC26/UC27

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 4 |
| 🟡 OBS | 1 |
| ⏸️ DEFERRED | 12 |
| **Total** | **17** |

## Endpoints
- GET `/api/v1/bai-giangs?pageSize=100` 200 (8 records, loaiTaiLieu enum)
- POST `/api/v1/bai-giangs` (yêu cầu `loaiTaiLieu: SLIDE|PDF|VIDEO`)
- GET `/api/v1/bai-giangs/{id}/preview-url`
- POST `/api/v1/bai-giangs/upload-file`

## Verified
- ✅ List 8 bài giảng có `loaiTaiLieu: SLIDE/PDF/VIDEO` (enum 3 giá trị)
- ✅ Common fields BR-DATA-03 đủ (nguoiTao, ngayTao, version, donVi)
- ✅ FK `linhVucs` array junction
- ✅ Field `fileUrl`, `dungLuong`, `anhDaiDien`, `moTaCongKhai`, `fileDinhKemCongKhai` (5 CPF)

## OBS-BG-001 — TC file enum khác BE
TC file ghi `PPTX/PDF/YouTube`. BE enum chuẩn `SLIDE/PDF/VIDEO`. **TC file outdated**, không phải bug.

## DEFERRED
- ERR-BG-01 (file > 20MB) — cần upload file vật lý
- ERR-BG-02 (loại file invalid) — cần upload file lạ
- Cross-module: bài giảng dùng cho KH (junction)
- Permission: NHT/DN public view
