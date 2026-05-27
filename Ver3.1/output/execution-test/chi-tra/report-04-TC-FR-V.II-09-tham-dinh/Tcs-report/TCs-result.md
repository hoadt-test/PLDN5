# Phase B — TC Result: 04-TC-FR-V.II-09-tham-dinh.md

**Module:** FR-06 Chi trả — W4.2 B4
**Run date:** 2026-05-10
**State seed gap:** Env 0 HSCT DANG_THAM_DINH → block 12/13 TC

## Result Matrix

| TC ID | Status | Note |
|---|---|---|
| TC-CT-TD-001 | BLOCKED | UI section 5 verify cần HSCT DANG_THAM_DINH |
| TC-CT-TD-002 | BLOCKED | Đối chiếu 4 checklist + DAT |
| TC-CT-TD-003 | BLOCKED | KHONG_DAT → TU_CHOI |
| TC-CT-TD-004 | BLOCKED | Validation lý do KHONG_DAT |
| TC-CT-TD-005 | PASS | State guard: POST `/tham-dinh` với HSCT non-DANG_THAM_DINH (HSCT066 YEU_CAU_BO_SUNG, full body `{ketQuaThamDinh:'DAT', nhanXet:'...', soTienDeXuat:100000, version:5}`) → 409 ERR-CT-TD-01 "Hồ sơ không ở trạng thái DANG_THAM_DINH" ✅ |
| TC-CT-TD-006 | BLOCKED | Race condition multi-thẩm-định |
| TC-CT-TD-007 | BLOCKED | Permission BR-AUTH-08 scope |
| TC-CT-TD-008 | BLOCKED | XSS payload nhận xét |
| TC-CT-TD-009 | BLOCKED | Max length nhận xét — schema verified backend cap 2000 chars |
| TC-CT-TD-010 | BLOCKED | Multi-loop |
| TC-CT-TD-011 | BLOCKED | UI conditional render |
| TC-CT-TD-012 | BLOCKED | Audit log immutable |
| TC-CT-TD-013 | BLOCKED | Section 8 Timeline |

## Tổng kết

- **Total:** 13 TC
- **PASS:** 1 (TD-005 state guard)
- **BLOCKED:** 12

**Conclusive:** 1/13 = **7.7%** — không có BUG.

## Schema discovery (Codex helper)

POST `/tham-dinh` schema (backend validation):
- `ketQuaThamDinh: 'DAT' | 'KHONG_DAT' | 'CAN_BO_SUNG'` — required ⚠️ enum CAN_BO_SUNG **KHÔNG có trong SM-CHITRA SRS** (SM chỉ có DANG_THAM_DINH → CHO_PHE_DUYET / TU_CHOI). Có thể implementation extra → **OBS-TD-001 verify pending**.
- `nhanXet: string, 10-2000 chars` — required (resolves SPEC-CLARIFY về max length)
- `soTienDeXuat: number ≥ 0` — required
- `version: integer` — required (optimistic lock)

## OBS-TD-001 — enum CAN_BO_SUNG trong tham-dinh API

**Severity:** Investigate

API tham-dinh accept enum CAN_BO_SUNG nhưng SRS SM-CHITRA srs-fr-06:1268-1328 KHÔNG có transition DANG_THAM_DINH → bất kỳ trạng thái "Cần bổ sung". Nếu CAN_BO_SUNG được chọn thì state nào thực hiện? Có thể implementation thừa (legacy hoặc planned future) hoặc spec chưa đồng bộ.

**Verify pending:** Query NotebookLM/BA xác nhận enum CAN_BO_SUNG có sử dụng và transition đích là gì.
