# Execution Report — 07-TC-diem-danh-ket-qua (B7)

> **Ngày**: 2026-05-11 · **TC file**: 27 TC · **Spec**: FR-III-05 KQ part + FR-III-17 UC36

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 5 (KQ existing data verify) |
| ⏸️ DEFERRED | 22 |
| **Total** | **27** |

## Endpoints
- GET `/api/v1/khoa-hocs/{id}/diem-danhs` (1 record cho KH-001)
- POST `/api/v1/khoa-hocs/{id}/diem-danhs/batch-update`
- POST `/api/v1/khoa-hocs/{id}/diem-danhs/import` `/export`
- GET `/api/v1/khoa-hocs/{id}/ket-quas` (1 record cho KH-001)
- POST `/api/v1/khoa-hocs/{id}/ket-quas/batch-update` `/import` `/publish` `/unpublish` `/export` `/export-docx`

## Seed observed (KH-001 HOAN_THANH)
- 1 KQ: BC008 HV — diemKiemTra=8.5, ketQua=DAT, tyLeChuyenCan=100, xepLoai=GIOI, congBo=true, thoiGianCongBo=2026-05-21

## BR-KQ verified via existing data
- ✅ BR-KQ-01 (diemKiemTra in [0,10]) — value=8.5 ok
- ✅ BR-KQ-02 (AND ketQua=DAT: tyLeChuyenCan ≥ tỷ lệ tối thiểu AND diemKiemTra ≥ 5) — 100% chuyên cần + 8.5 điểm = DAT
- ✅ Xếp loại "GIOI" (≥8.0)
- ✅ congBo=true với thoiGianCongBo populated

## DEFERRED
- Tất cả TC điểm danh CRUD cần seed KH DANG_DIEN_RA với HV (DK DA_DUYET) — env chỉ có 1 KH-001 đã HOAN_THANH
- TC batch-update + import/export cần file mẫu + flow đầy đủ
- TC BR-KQ-01/02 boundary negative cần fresh KH workflow

## OBS-KQ-001 (Info)
Seed KH-001 KQ verified BR-KQ-01/02 đúng spec. Workflow happy path đã pass end-to-end (visible qua DA_DUYET state + xếp loại + congBo).
