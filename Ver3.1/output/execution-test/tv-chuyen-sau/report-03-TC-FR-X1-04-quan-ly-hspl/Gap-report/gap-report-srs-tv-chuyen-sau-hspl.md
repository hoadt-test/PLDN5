# Gap Report — B3 HSPL

**Ngày:** 2026-05-11

## OBS

- OBS-HSPL-005 BE error wording confusing (xem bug-report)

## DEFERRED (3 UI tests)

- TC-HSPL-018: tab nav từ DN detail page → "Hồ sơ PL" tab
- TC-HSPL-019: form CRUD inline trên tab
- TC-HSPL-020: file upload (cần multipart/form-data UI test)

## BLOCKED (4 role tests)

- TC-HSPL-014..017: NHT BR-AUTH-10 cross-tenant Read — cần login NHT account

## API contract notes

- Field name: `tenHoSo` (not `tenGiayPhep` như SRS quote một số chỗ)
- Error code: ERR-HSPL-05 (match SRS) ✅
- Endpoint export WORKS ✅
- Optimistic lock via `version` field ✅
- BR-DATA-04 auto-gen format `HSPL-YYYYMMDD-NNNN` ✅
