# Test Report — FR-IV-07 (Phê duyệt Tư vấn viên — UC45)

> **Version:** v1.0  | **Date:** 2026-04-20  | **Env:** http://103.172.236.130:3000  | **Browser:** Chromium 1920×1080
> **Spec manual:** `output/manual-testcases/test_cases_FR-IV-07_phe-duyet-tvv.md` (40 TC)

## Tổng kết

| Status | Count |
|---|---:|
| ✅ PASS | **3** |
| ❌ FAIL | **0** |
| ⚠️ SKIP (fixme) | **37** |
| TOTAL | 40 |
| Duration | 2.1 phút |

## Module breakdown

| Module | Total | PASS | SKIP | Pass rate (của phần chạy được) |
|---|---:|---:|---:|---:|
| M1 Precondition | 2 | 0 | 2 | — (data gap) |
| M2 Authorization | 7 | 1 | 6 | 1/1 (TC_008) |
| M3 Approve Flow | 6 | 0 | 6 | — (data gap + mutate) |
| M4 Reject Flow | 8 | 0 | 8 | — (data gap + mutate) |
| M5+M6 Side Effects/Edge | 17 | 2 | 15 | 2/2 (TC_030, TC_039) |

## Detailed Results

### ✅ PASS (3)

| TC ID | Title | Duration | Ghi chú |
|---|---|---|---|
| TC_008 | State DANG_HOAT_DONG → ẩn nút Phê duyệt/Từ chối (role CB PD) | 7.6s | Verify BR-AUTH-05 — CB PD không có action trên state đã duyệt |
| TC_030 | DANG_HOAT_DONG có nút "Công khai lên Cổng PLQG" cho CB NV | 4.9s | Verify role CB NV thấy Sửa/Cập nhật TT/Công khai |
| TC_039 | Session timeout → redirect login | 7.3s | Auth guard verify |

### ⚠️ SKIP — 37 TCs với `test.fixme()` có lý do cụ thể

**Nhóm A — Data gap (cần seed):** 10 TCs
- TC_001, TC_002 (M1): cần TVV state CHO_PHE_DUYET cấp ĐP để hiển thị header + tab Thẩm định
- TC_003, TC_004, TC_005, TC_006 (M2): cần TVV CHO_PHE_DUYET cấp ĐP (đã login role khác nhau)
- TC_007 (M2): tab "Mới đăng ký" rỗng
- TC_009 (M2): không có TVV state TU_CHOI hoặc tab không tồn tại
- TC_013, TC_014, TC_015 (M3): cần CHO_PHE_DUYET để mở modal Phê duyệt
- TC_017, TC_018, TC_019, TC_021, TC_022 (M4): cần CHO_PHE_DUYET để mở modal Từ chối
- TC_032, TC_034 (M6): cần CHO_PHE_DUYET để test double-click/mất mạng

**Nhóm B — Mutate live state (cần admin rollback):** 8 TCs
- TC_010, TC_011, TC_012 (M3 approve): sẽ chuyển state CHO_PHE_DUYET → DANG_HOAT_DONG permanently
- TC_016, TC_020, TC_023 (M4 reject): sẽ chuyển state → TU_CHOI
- TC_031, TC_035, TC_036, TC_040 (M5/M6): phụ thuộc real approve

**Nhóm C — Backend không expose (audit/TB/concurrency):** 7 TCs
- TC_024 (ngay_cong_nhan): gián tiếp verify được qua header sau real approve
- TC_025, TC_026 (NHT notification): cần UI portal NHT
- TC_027, TC_028, TC_029 (audit log): cần admin endpoint query AUDIT_LOG
- TC_033 (concurrency): cần 2 context parallel + mutate
- TC_037 (SQLi), TC_038 (XSS): cần real reject + verify escape

## Rule BR — 0 app bug detect

Không có assertion FAIL trong run này. Các nghiệp vụ verify:
- ✅ CB PD (lanhdao_dp) trên DANG_HOAT_DONG: KHÔNG có Phê duyệt/Từ chối → đúng spec (state != CHO_PHE_DUYET).
- ✅ CB NV (canbo_tinh) trên DANG_HOAT_DONG: có Sửa hồ sơ + Cập nhật trạng thái + Công khai lên Cổng PLQG → đúng spec SCR-IV-03.
- ✅ CB NV không có Phê duyệt/Từ chối (verify gián tiếp qua TC_030 button list).
- ✅ Auth guard: clear sessionStorage + reload → /login.

Recon log ghi nhận:
```
[TC_030] page buttons: [..., "Sửa hồ sơ", "Cập nhật trạng thái", "Công khai lên Cổng PLQG", ...]
```

## Điều kiện unblock baseline tiếp theo

1. **Seed 3+ TVV CHO_PHE_DUYET cấp ĐP:** chạy FR-IV-06 thẩm định ĐẠT + "Trình duyệt" để đưa state lên CHO_PHE_DUYET → unlock 10 TC (Nhóm A).
2. **Admin endpoint `POST /admin/tvv/{id}/state-reset`:** cho phép mutate → rollback → re-run → unlock 8 TC (Nhóm B).
3. **Admin endpoint `GET /admin/audit-log?entity_id=<uuid>`:** verify audit log → unlock 3 TC.
4. **Seed tab "Mới đăng ký" + "Từ chối":** unlock TC_007, TC_009.

## Rule SF — Assertion chuẩn

Tất cả TC PASS đều theo Rule SF:
- Precondition → assertion (guard `rowCount > 0`, `hasRecord` check trước khi click).
- Count + content: `btnSet.some((t) => /Công khai.*Cổng PLQG/i.test(t))` vừa check count (non-empty array) vừa check content (regex match).
- Không bao giờ loop mà không có guard length.

## Stability

Single run — đề xuất run lần 2 sau khi unblock data seed để confirm 2/2 stable trên các TC đang PASS.

## Files

```
src/features/fr-iv-07-phe-duyet-tvv/
├── pages/PheDuyetModal.ts
├── tests/
│   ├── m1-precondition.spec.ts       (2 TC)
│   ├── m2-authorization.spec.ts      (7 TC)
│   ├── m3-approve-flow.spec.ts       (6 TC)
│   ├── m4-reject-flow.spec.ts        (8 TC)
│   └── m5m6-side-effects-edge.spec.ts (17 TC)
├── _recon/recon-fr-iv-07.spec.ts
├── test_report_fr-iv-07.md (file này)
├── bug_report_fr-iv-07.md
└── task.md
```

## Run

```bash
npm run fr-iv-07                # full suite
npm run test:fr-iv-07:m2        # 1 module
npx playwright test --project=fr-iv-07 -g "TC_030"  # 1 TC
```
