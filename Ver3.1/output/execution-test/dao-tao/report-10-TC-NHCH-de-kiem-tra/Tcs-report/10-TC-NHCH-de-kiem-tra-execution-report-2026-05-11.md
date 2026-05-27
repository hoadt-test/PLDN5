# Execution Report — 10-TC-NHCH-de-kiem-tra (B10)

> **Ngày**: 2026-05-11 · **TC file**: 26 active TC (1 LOẠI A7) · **Spec**: FR-III-09/10 + FR-III-NEW-01/02/03

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 8 |
| 🔴 BUG | 1 (OpenAPI docs schema mismatch) |
| ⏸️ DEFERRED | 17 |
| **Total** | **26** |

## Endpoints
- GET/POST `/api/v1/ngan-hang-cau-hois` 200
- POST `/import/template`, `/import/validate`, `/import/confirm`
- POST `/export`
- GET/PATCH/DELETE `/{id}`
- GET/POST `/api/v1/de-kiem-tras` (5 records: NHAP=4, DA_PHAN_PHOI=1)
- POST `/api/v1/de-kiem-tras/{id}/distribute`

## NHCH Verified

| TC | Verdict | Note |
|----|---------|------|
| Schema (actual BE) | ✅ | `noiDung`, `linhVucId`, `loaiCauHoi: TRAC_NGHIEM_MOT\|TRAC_NGHIEM_NHIEU\|TU_LUAN`, `mucDo`, `cacLuaChon[]`, `dapAnDung[]` |
| ERR-NHCH-01 thiếu đáp án đúng | ✅ PASS | 400 "Câu hỏi trắc nghiệm phải có ít nhất 1 đáp án đúng" |
| TRAC_NGHIEM_MOT 2 đáp án | ✅ PASS | 400 "Câu hỏi trắc nghiệm một đáp án chỉ được chọn đúng 1 đáp án" |
| Create happy | ✅ PASS | 201 |
| Delete | ✅ PASS | 204 |

## OpenAPI BUG-NHCH-001 (Documentation Major)
OpenAPI `/api/docs-json` schema cho `CreateKhoCauHoiDto`/`CreateNganHangCauHoiDto` ghi field `cauHoi`/`cauTraLoi`. **BE thực tế dùng `noiDung`/`cacLuaChon`/`dapAnDung`**. → API consumer dùng docs sẽ fail. **Doc misalignment**.

## DEFERRED
- Đề KT auto-gen (random từ NHCH theo lĩnh vực) — chưa test  
- Đề KT phân phối qua /distribute — cần seed KH state phù hợp
- Import/export NHCH file Excel — cần file mẫu
- Permission BR-AUTH-08 cross-tenant
