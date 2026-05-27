# Execution Report — B6 `06-TC-chuong-trinh-ho-tro-date.md`

**Ngày:** 2026-05-09
**URL:** `/quan-tri/danh-muc/CHUONG_TRINH_HO_TRO`
**Scope:** 11 TC UC101 date range + don_vi_chu_tri + 1 edge snapshot

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 1 (LIST render empty state) |
| FAIL | 3 (modal missing date+don_vi, list empty không có seed) |
| BLOCKED | 7 (date validation, don_vi FK lookup, snapshot edge — chặn vì modal sai) |
| **Tổng** | **11** |

## Findings

### PASS

- **TC-CHHT-001** LIST render empty state "Trống / Không có dữ liệu" (BR-DATA-01 OK trên empty)

### FAIL (BUG-DM-006)

- **TC-CHHT-002..004** Modal Tạo mới — chỉ 6 generic fields. MISSING:
  - `ngay_bat_dau` (date required)
  - `ngay_ket_thuc` (date required, > ngay_bat_dau)
  - `don_vi_chu_tri` (FK don_vi_id combobox)

### BLOCKED

- **TC-CHHT-005..011** (7 TC) — Date range validation, don_vi lookup, snapshot guard, hủy CT đang chạy: tất cả chặn vì modal sai.

## Bugs

**BUG-DM-006 cross-ref B2** — UC101 modal MISSING date+don_vi_chu_tri fields. Critical.

## Spec verify (2-source)

- SRS local UC101 line 271-280: fields `ngay_bat_dau`, `ngay_ket_thuc`, `don_vi_chu_tri`
- NotebookLM xác nhận UC101 đặc thù khác TPL-DM-CRUD generic
