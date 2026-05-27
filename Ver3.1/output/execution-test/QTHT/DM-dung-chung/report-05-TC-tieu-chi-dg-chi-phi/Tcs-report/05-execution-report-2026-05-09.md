# Execution Report — B5 `05-TC-tieu-chi-dg-chi-phi.md`

**Ngày:** 2026-05-09
**URL:** `/quan-tri/danh-muc/TIEU_CHI_DG_CHI_PHI`
**Scope:** 19 TC UC110 quy mô NĐ18/2026 + format VNĐ + 2 edge + 2 R2 fill (muc/tran required)

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 1 (LIST render 3 record TC-CP-DL/NL/VP) |
| FAIL | 4 (modal layout sai UC109 thay vì UC110, header indicator sai, fields hoàn toàn khác spec) |
| BLOCKED | 14 (tất cả TC liên quan UC110 specific behavior — quy_mo_dn enum + muc_chi_phi VNĐ + ty_le_phan_tram) |
| **Tổng** | **19** |

## Findings

### PASS

- **TC-CP-001** LIST render: 3 record TC-CP-DL (Chi phí đi lại) / TC-CP-NL (Chi phí nhân lực) / TC-CP-VP (Chi phí văn phòng + pháp lý). Tên/Mô tả khớp business chi phí UC110.

### FAIL (BUG-DM-008 đã log ở B2)

- **TC-CP-002** Modal layout — hiện UC109 fields (Trọng số/Thang điểm) thay vì UC110 (quy_mo_dn enum + muc_chi_phi VNĐ + ty_le_phan_tram).
- **TC-CP-003** Header indicator "Tổng trọng số: 100% ✓" — UC109 indicator BR-CALC-04, KHÔNG áp dụng UC110.
- **TC-CP-004** quy_mo_dn enum (SIEU_NHO/NHO/VUA) — MISSING.
- **TC-CP-005** muc_chi_phi_max VNĐ format (3.000.000/5.000.000/10.000.000) — MISSING.

### BLOCKED

- **TC-CP-006..019** (14 TC) — Toàn bộ business UC110 NĐ18/2026 không thể test do modal sai. Bao gồm:
  - Edge boundary VNĐ (0/3M/5M/10M)
  - Edge ty_le_phan_tram (10%/30%/100%)
  - Validate muc/tran required
  - Per quy_mo_dn enum logic

## Bugs

**BUG-DM-008 cross-ref B2** — UC110 modal hiển thị nhầm UC109 layout. Critical, cần dev re-build UC110 specialized modal.

## Spec verify (2-source)

- SRS local line 555-571 UC110: fields `quy_mo_dn`, `muc_chi_phi_max`, `ty_le_phan_tram`
- SRS line 571 Seed Data NĐ18/2026: "Siêu nhỏ: 100%, 3.000.000 VNĐ | Nhỏ: <=30%, 5.000.000 VNĐ | Vừa: <=10%, 10.000.000 VNĐ"
- NotebookLM xác nhận UC110 đặc thù khác UC109 (UC109 trọng số tổng 100%, UC110 quy mô + cap chi phí)
