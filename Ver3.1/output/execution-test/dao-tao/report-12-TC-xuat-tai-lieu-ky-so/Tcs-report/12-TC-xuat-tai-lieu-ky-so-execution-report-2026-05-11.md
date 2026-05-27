# Execution Report — 12-TC-xuat-tai-lieu-ky-so (B12)

> **Ngày**: 2026-05-11 · **TC file**: 7 TC · **Spec**: FR-III-20 Xuất docx/PDF CTĐT ký số

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| 🔴 BUG | 2 (BUG-EXP-001 + BUG-EXP-002 Critical) |
| ⏸️ DEFERRED | 5 |
| **Total** | **7** |

## Endpoint
- POST `/api/v1/chuong-trinh-dao-taos/{id}/export-doc` requires body `{ dinhDang: "DOCX" | "PDF" }`

## BUG-EXP-001 (Critical) — Export DOCX trả 501 Not Implemented

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Feature missing |
| **Module** | FR-III-20 |
| **Status** | OPEN VALID |
| **2-source** | ✅ SRS Inputs/Outputs FR-III-20 yêu cầu export DOCX/PDF ký số |

**Steps**: POST `/api/v1/chuong-trinh-dao-taos/{ctdt-da-duyet}/export-doc` body `{dinhDang: "DOCX"}`
**Actual**: 501 (Not Implemented)
**Expected**: 200 + DOCX file blob

## BUG-EXP-002 (Critical) — Export PDF trả 500 server error

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Feature broken |
| **Module** | FR-III-20 |
| **Status** | OPEN VALID |

**Steps**: POST same với `{dinhDang: "PDF"}`
**Actual**: 500 Internal Server Error
**Expected**: 200 + PDF file blob (kèm chữ ký số BHXH/CA service per FR-III-20)

## DEFERRED
- TC test ký số BHXH/CA outbound (cần mock service)
- Test export trên các state khác (DA_CONG_KHAI, HOAN_THANH)
- AUDIT_LOG ghi action EXPORT
