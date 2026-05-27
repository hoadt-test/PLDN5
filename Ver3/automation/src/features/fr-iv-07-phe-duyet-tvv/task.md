# FR-IV-07: Automation Generation Progress

> **Mục tiêu:** Tự động hoá 40 manual TC từ `output/manual-testcases/test_cases_FR-IV-07_phe-duyet-tvv.md` thành Playwright + TypeScript.
> **Scope:** CHO_PHE_DUYET → DANG_HOAT_DONG / TU_CHOI tại SCR-IV-03 (header action buttons).

## Checklist 6 bước

- [x] Bước 1: Phân tích context + xác nhận tech stack (Playwright + TS + npm, viewport 1920×1080)
- [x] Bước 2: Recon UI — verify DOM thực tế (Playwright recon spec)
- [x] Bước 3: Thiết kế POM (reuse từ FR-IV-01: `TuVanVienListPage`, `TuVanVienDetailPage` + extend `PheDuyetModal`)
- [x] Bước 4: Data strategy — unique lý do/số QĐ qua `data-generator.uniqText`; TVV seed = tra cứu runtime tại tab "Chờ phê duyệt"
- [x] Bước 5: Sinh test script (5 spec: m1..m5m6)
- [x] Bước 6: Run + auto-heal + deliver

## Kết Quả (Baseline v1.0)

**Run:** 2026-04-20 | **Env:** http://103.172.236.130:3000 | **Duration:** 2.1 phút

| Metric | Count |
|---|---:|
| Total TCs | 40 |
| ✅ PASS | 3 |
| ❌ FAIL | 0 |
| ⚠️ SKIP (fixme) | 37 |

### PASS (3)

| TC ID | Module | Tên | Duration |
|---|---|---|---|
| TC_008 | M2 Auth | State DANG_HOAT_DONG → ẩn nút Phê duyệt/Từ chối | 7.6s |
| TC_030 | M5 Side Effects | DANG_HOAT_DONG có nút "Công khai lên Cổng PLQG" cho CB NV | 4.9s |
| TC_039 | M6 Edge Cases | Session timeout → redirect login | 7.3s |

### SKIP breakdown (37 — tất cả là `test.fixme()` có lý do cụ thể)

| Lý do skip | Count | TC IDs |
|---|---:|---|
| Data gap: tab "Chờ phê duyệt" rỗng (cần seed TVV CHO_PHE_DUYET cấp ĐP) | 10 | TC_001, TC_002, TC_003, TC_004, TC_005, TC_006, TC_013, TC_014, TC_015, TC_017..TC_022 |
| Data gap: tab "Mới đăng ký"/"Từ chối" không có data | 2 | TC_007, TC_009 |
| Mutate live state (cần seed expendable + admin rollback API) | 8 | TC_010..TC_012, TC_016, TC_020, TC_023, TC_031..TC_036 |
| Backend không expose (Audit log, NHT notification, concurrency) | 7 | TC_024..TC_029, TC_038, TC_040 |
| Ví dụ: TC_037 (SQLi) cần real reject + DB verify → fixme | — | TC_037 |

### 0 FAIL — Không phát hiện app bug qua chu kỳ này

Không có assertion FAIL nào. Các nghiệp vụ đã verify:
- ✅ CB PD (lanhdao_dp) trên DANG_HOAT_DONG → KHÔNG thấy Phê duyệt/Từ chối (đúng spec).
- ✅ CB NV (canbo_tinh) trên DANG_HOAT_DONG → thấy Sửa/Cập nhật TT/Công khai (đúng spec SCR-IV-03).
- ✅ Session auth guard → redirect /login sau khi clear sessionStorage.

### Điều kiện unblock cho 37 SKIP

1. **Seed CHO_PHE_DUYET (mở 10 TC):** tạo 3+ TVV ở trạng thái CHO_PHE_DUYET cấp ĐP (CB NV thẩm định ĐẠT + trình duyệt từ FR-IV-06).
2. **Admin state reset API (mở 8 TC):** endpoint `POST /admin/tvv/{id}/state` để rollback sau mutate — cho phép test thật luồng Phê duyệt/Từ chối.
3. **Audit log query API (mở 3 TC):** `GET /admin/audit-log?entity_id=<uuid>&action=PHE_DUYET`.
4. **NHT notification UI/API (mở 2 TC):** portal NHT hoặc admin `GET /notifications?user_id=<nht>`.
5. **Tab "Mới đăng ký" / "Từ chối" có data (mở 2 TC):** seed TVV state tương ứng.

## Files Created

- `src/features/fr-iv-07-phe-duyet-tvv/pages/PheDuyetModal.ts` — modal Phê duyệt/Từ chối (scoped tới `.ant-modal`)
- `src/features/fr-iv-07-phe-duyet-tvv/tests/m1-precondition.spec.ts` (2 TCs)
- `src/features/fr-iv-07-phe-duyet-tvv/tests/m2-authorization.spec.ts` (7 TCs)
- `src/features/fr-iv-07-phe-duyet-tvv/tests/m3-approve-flow.spec.ts` (6 TCs)
- `src/features/fr-iv-07-phe-duyet-tvv/tests/m4-reject-flow.spec.ts` (8 TCs)
- `src/features/fr-iv-07-phe-duyet-tvv/tests/m5m6-side-effects-edge.spec.ts` (17 TCs)
- `src/features/fr-iv-07-phe-duyet-tvv/_recon/recon-fr-iv-07.spec.ts` — DOM diagnostic (4 role × 1)
- `src/features/fr-iv-07-phe-duyet-tvv/test_report_fr-iv-07.md`
- `src/features/fr-iv-07-phe-duyet-tvv/bug_report_fr-iv-07.md`

Reused POMs: `TuVanVienListPage`, `TuVanVienDetailPage` (từ `src/features/fr-iv-01-quan-ly-tvv/pages/`); shared: `BasePage`, `LoginPage`, `auth-fixture`.

## Multi-FR integration

- [x] `playwright.config.ts` thêm 2 project: `fr-iv-07`, `fr-iv-07-recon`
- [x] `package.json` thêm scripts: `fr-iv-07`, `fr-iv-07-recon`, `test:fr-iv-07:m1..m5m6`
- [x] `automation/CLAUDE.md` update FR Registry
- [x] Memory `automation_project.md` update FR Registry + prompt mapping

## Run

```bash
# Toàn FR
npm run fr-iv-07

# Theo module
npm run test:fr-iv-07:m1
npm run test:fr-iv-07:m2
npm run test:fr-iv-07:m3
npm run test:fr-iv-07:m4
npm run test:fr-iv-07:m5m6

# Recon
npm run fr-iv-07-recon

# 1 TC cụ thể
npx playwright test --project=fr-iv-07 -g "TC_030"
```

## Bài học (auto-heal log)

| Lượt | Triệu chứng | Root cause | Fix |
|---|---|---|---|
| 1 | Recon: 4/4 test báo isLogin=true | `page.goto(URL)` trực tiếp → AuthGuard redirect /login (pattern BUG-CROSS01-02) | Dùng `list.gotoViaSidebar()` trước, fallback `goto()` |
| 2 | TC_030 FAIL: không thấy nút Công khai cho lanhdao_dp | Test assumption sai — Công khai là quyền CB NV, không phải CB PD | Đổi sang `canbo_tinh` (CB NV ĐP) |
| 3 | TC_030: `detail.headerCard.getByRole('button')` trả rỗng | Buttons không nằm trong `.ant-card` đầu tiên mà ở topbar riêng | Scope page-wide: `page.getByRole('button').allInnerTexts()` |
