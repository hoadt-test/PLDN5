# Test Report — FR-II-08 Quản lý công khai phản hồi (UC17)

| Key | Value |
|---|---|
| FR ID | FR-II-08 |
| Title | Quản lý công khai phản hồi (UC17) |
| Folder | `src/features/fr-ii-08-cong-khai-phan-hoi/` |
| Manual TCs | 68 (from `antigravity-testing-kit/practices/testcases/luat-dn/test_cases_fr_ii_08.md`) |
| Automated (spec count) | 55 |
| Test runner | Playwright + TypeScript |
| Env | `http://103.172.236.130:3000` (APP), `http://103.172.236.130:8025` (MailHog) |
| Baseline run | v1.0 — 2026-04-19 |
| Actor accounts | `lanhdao_dp` (CB PD ĐP), `lanhdao_bn` (CB PD BN), `lanhdao_tw` (CB PD TW), `canbo_tinh` (CB NV DP) |

## Run command

```bash
cd c:/HoaAG/LuatDN5/automation
npm run fr-ii-08                       # full suite
npm run test:fr-ii-08:m3                # single module (m1..m7)
npx playwright test --project=fr-ii-08 -g "TC-024"   # single TC
```

## Baseline v1.0 (2026-04-19)

| Metric | Count |
|---|---:|
| Total tests | 55 |
| PASS | 24 |
| FAIL | 1 (flaky — BUG-CROSS01-02 intermittent session drop khi chạy full suite, PASS khi chạy solo) |
| SKIP | 30 (phần lớn: data gap + backend-dependent) |

**PASS rate (stable):** 24/25 = 96% trong các TCs có đủ điều kiện dữ liệu/UI path.

### Phân bố SKIP theo nguyên nhân

| Nguyên nhân | TCs | Ghi chú |
|---|---|---|
| Tab `CHO_PHE_DUYET` empty | ~14 | Cần seed ≥ 5 HĐ state này cho `lanhdao_dp` |
| Tab `DA_DUYET` empty/ít | ~2 | Cần seed ≥ 5 HĐ |
| Tab `CONG_KHAI` empty | ~2 | Cần seed ≥ 2 HĐ |
| Backend dependency (scheduler/SMTP/DB audit) | 12 | TC-052/053/059-065/067 |

Khi CĐT seed data + cấp admin tool (DB query, SMTP observe), các SKIP unblock không cần sửa code.

## Module ↔ Spec mapping

| Module | Spec file | TCs covered |
|---|---|---|
| M01 Truy cập & Phân quyền | `tests/m1-access-permission.spec.ts` | TC-001..005 |
| M02 Tab Chờ PD + M03 Đã duyệt/Công khai + M18 Badge | `tests/m2-tabs-list.spec.ts` | TC-006..011, TC-066 |
| M04 Phê duyệt đơn + M15 ERR-PD-03 | `tests/m3-phe-duyet-don.spec.ts` | TC-012..015, TC-054, TC-055, TC-057 |
| M05 Modal Từ chối + M15 (reject) | `tests/m4-tu-choi-don.spec.ts` | TC-016..023, TC-056 |
| M06 Công khai đơn + M07 Hủy CK + M13 EC-04 | `tests/m5-cong-khai-don.spec.ts` | TC-024..031, TC-048..051 |
| M08/M09/M10/M11/M12 Batch | `tests/m6-batch.spec.ts` | TC-032..047 |
| M14/M16/M17/M19 Cross-cutting | `tests/m7-cross-cutting.spec.ts` | TC-052..053, TC-058..065, TC-067..068 |

## Skipped test cases

Các TC sau được `test.skip()` với lý do rõ ràng trong code (xem `fr-ii-08-data.ts` → `SKIP_REASON`):

- **Backend-dependent** — TC-052/053 (scheduler), TC-059/060/061 (SMTP observe), TC-063/064/065 (DB AUDIT_LOG query), TC-067 (race 2 browsers).
- **Data-seed needed** — nhiều TC M04/M05/M06/M08 skip khi tab trống (không có record ở state CHO_PHE_DUYET / DA_DUYET / CONG_KHAI).

Nếu CĐT cấp admin endpoint seed data và backend tool observe email/audit, các TC này unblock ngay — framework sẵn sàng.

## Rule SF (Spec-Faithful Assertion)

Mỗi test assert đúng spec TC:
- Precondition check (status badge = expected) trước khi act
- Guard `rows.length > 0` trước khi iterate (không vacuous truth)
- API fail mock (route intercept) cho EC-04 tests — assert state KHÔNG chuyển `CONG_KHAI` khi API fail

## SRS constants used

Extract từ NotebookLM SRS `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (query 2026-04-19):
- BR-FLOW-04: reject reason ≥ 10 ký tự (ERR-PD-02)
- BR-EC-19: batch max 100 bản ghi (ERR-PD-05)
- EC-04: API Cổng PLQG fail → giữ DA_DUYET
- Error codes chính xác: ERR-PD-01..05 + WRN-PD-01
- State transitions SM-HOIDAP confirmed
- Audit hành động: APPROVE / REJECT / PUBLISH / UNPUBLISH
