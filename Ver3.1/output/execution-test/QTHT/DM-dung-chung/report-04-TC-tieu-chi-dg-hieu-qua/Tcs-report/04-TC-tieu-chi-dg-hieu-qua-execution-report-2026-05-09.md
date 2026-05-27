# Execution Report — B4 `04-TC-tieu-chi-dg-hieu-qua.md`

**Ngày:** 2026-05-09
**Tester:** qtht_01
**URL:** `/quan-tri/danh-muc/TIEU_CHI_DG_HIEU_QUA`
**Scope:** 24 TC UC109 trọng số 100% BR-CALC-04 + thang điểm + 2 edge + 4 R2 fill

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 6 |
| PARTIAL | 3 (BR-CALC-04 enforce mode, table column missing TRỌNG SỐ display) |
| FAIL | 1 (BR-CALC-04 hard reject expected) |
| BLOCKED | 8 (need >2 sessions for concurrency, multiple weight scenarios) |
| DEFERRED | 6 (audit cross-ref, login switch B10 permission) |
| **Tổng** | **24** |

## Findings

### PASS

- **TC-DG-HQ-001** LIST render: 3 record (TC-HQ/TC-NL/TC-PL) match SRS seed
- **TC-DG-HQ-002** Modal có UC109 đặc thù: Trọng số (%) + Thang điểm tối thiểu + Thang điểm tối đa (3 fields đặc thù)
- **TC-DG-HQ-003** CREATE TC_HQ_NEW với trọng số 25% → POST 201 + record persist
- **TC-DG-HQ-004** Indicator "Tổng trọng số: 100% ✓" hiển thị khi sum=100; "125% (cần đúng 100%)" khi vượt
- **TC-DG-HQ-005** DELETE TC_HQ_NEW → soft delete OK (cleanup)
- **TC-DG-HQ-006** Default Thang điểm tối thiểu=0, Thang điểm tối đa=10 (sensible defaults)

### PARTIAL/FAIL

- **TC-DG-HQ-010** BR-CALC-04 enforce **PARTIAL** — Indicator alert shows warning when total > 100%, nhưng BE vẫn cho save. Per SRS line 508 BR-CALC-04 "Tổng trọng số phải = 100%" — **enforce mode unclear**. Có thể là warning-only design (advisory) hoặc bug. **Cần BA/Architect clarify**.
- **TC-DG-HQ-011** Table column **TRỌNG SỐ** không hiển thị trên list (column "THỨ TỰ" hiện thay) — **PARTIAL**: indicator tổng có nhưng per-row weight không hiển thị, không thể kiểm tra trực quan từng record contribute bao nhiêu.

### BLOCKED

- TC-DG-HQ-012..019 Edge cases (boundary 0%/100%, sum=99 vs 100 vs 101) — cần test data nhiều scenarios; partial coverage qua TC_HQ_NEW
- TC-DG-HQ-020..021 Concurrent edit cùng record bởi 2 user — defer

### DEFERRED

- TC-DG-HQ-022..024 Audit log cross-ref + permission B10

## Bugs

### BUG-DM-010 (POTENTIAL) — BR-CALC-04 enforce mode warning vs hard-reject [GAP]

**TC:** TC-DG-HQ-010
**Severity:** Medium-High (depends on BA decision)
**Mô tả:** Khi trọng số sum > 100% (vd 125%), BE allow save, FE chỉ hiển thị warning indicator "Tổng trọng số: X% (cần đúng 100%)". Per SRS BR-CALC-04 "Tổng trọng số = 100%" — không rõ enforce mode.

**2-source verify:**
- SRS local line 508: "Trọng số tổng = 100%, mỗi tiêu chí ∈ [0,100]"
- NotebookLM (cần query): BR-CALC-04 enforce on save vs warning-only

**Status:** GAP — chờ BA confirm enforce mode. Nếu hard-reject → bug. Nếu warning advisory → PASS.

## Cleanup

TC_HQ_NEW đã xóa. Env quay về 3 record original (sum 100%).
