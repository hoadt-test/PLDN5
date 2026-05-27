# Seed Report — 06-TC-FR-IV-06 Thẩm định hồ sơ TVV

**Date:** 2026-05-09
**Tester:** cb_nv_tw_01
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/{id} → tab Thẩm định
**API:** POST `/api/v1/tu-van-viens/{id}/tham-dinh`
**Source TC file:** `output/test-cases/CG-TVV/06-TC-FR-IV-06-tham-dinh.md` (16 TC)

---

## A. Initial state

| Trạng thái | Đếm | Ghi chú |
|---|---:|---|
| MOI_DANG_KY | 12 | Có thể submit thẩm định trực tiếp (UI cho phép từ trạng thái này, không cần tiếp nhận trước) |
| YEU_CAU_BO_SUNG | 2 | TVV-BTP-TW-0017, 0010 |
| HOAT_DONG | 14 | — |
| CHO_KICH_HOAT | 5 | — |
| TU_CHOI | 4 | — |
| **CHO_THAM_DINH / DANG_THAM_DINH / CHO_PHE_DUYET** | **0** | Cần seed qua submit thẩm định |

## B. Records sẽ touch

- **TVV-BTP-TW-0036** (MOI_DANG_KY ban đầu): TC-TD-001 happy path DAT + trình duyệt → CHO_PHE_DUYET ✅
- **TVV-BTP-TW-0038** (MOI_DANG_KY): TC-TD-002/004/005/006/008/009/010/011 → ends TU_CHOI
- 0 TVV CHO_THAM_DINH — TC-TD-014 (auto transition CHO_THAM_DINH → DANG_THAM_DINH) DEFERRED

## C. Validation

- Tab Thẩm định KHÔNG bị disabled khi MOI_DANG_KY (per spec chỉ visible DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET) — POTENTIAL BUG (TC-TD-UI-01 / FR-IV-06 visibility scope)
