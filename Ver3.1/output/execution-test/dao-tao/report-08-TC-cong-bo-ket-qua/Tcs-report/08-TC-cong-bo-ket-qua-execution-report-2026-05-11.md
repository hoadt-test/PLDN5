# Execution Report — 08-TC-cong-bo-ket-qua (B8)

> **Ngày**: 2026-05-11 · **TC file**: 19 TC · **Spec**: FR-III-18/19 UC37/UC38

## Kết quả tổng

| Phân loại | Số TC |
|-----------|------:|
| ✅ PASS | 3 |
| ⏸️ DEFERRED | 16 |
| **Total** | **19** |

## Endpoints (existence via OpenAPI)
- POST `/api/v1/khoa-hocs/{id}/ket-quas/publish` `/unpublish`
- POST `/api/v1/khoa-hocs/{id}/approve-result` `/reject-result` `/submit-result`

## Verified via existing data
- ✅ KQ congBo=true cho KH-001 HOAN_THANH (state HOAN_THANH = post-approve-result transition success)
- ✅ thoiGianCongBo=2026-05-21T03:00:00 timestamp set
- ✅ CHO_DUYET_KQ → HOAN_THANH transition đã chạy (qua /approve-result trên KH-001)

## DEFERRED
- Test FR-III-18 UC37 CB PD duyệt KQ (cần KH CHO_DUYET_KQ — env có 0)
- Test FR-III-19 UC38 cấp chứng nhận + export (cần auto-gen CHUNG_NHAN entity)
- Test BR-INTG-05 retry outbound API (mock)
- Test reject_result với lý do (cần KH CHO_DUYET_KQ)
- Test xuất Excel/DOCX KQ kèm chứng nhận

## OBS-KQ-002 (Info)
Workflow happy end-to-end FR-III-17/18/19 đã có evidence trong env qua KH-001 + KH-007 (cả 2 HOAN_THANH). Chỉ thiếu seed cho test negative & permission.
