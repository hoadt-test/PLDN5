# Execution Report — B8 `08-TC-loai-dn-tieu-chi.md`

**Ngày:** 2026-05-09
**URL:** `/quan-tri/danh-muc/LOAI_DOANH_NGHIEP`
**Scope:** 10 TC UC105 NĐ39/2018, ID prefix TC-LDN-DEEP-XXX

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 1 (LIST 5 record) |
| FAIL | 3 (modal MISSING tieu_chi_doanh_thu/lao_dong, seed mismatch spec, semantic confusion legal entity vs size) |
| BLOCKED | 6 (validation NĐ39/2018 thresholds, FK guard với DOANH_NGHIEP entity) |
| **Tổng** | **10** |

## Findings

### PASS

- **TC-LDN-DEEP-001** LIST render 5 record (TNHH/CP/DNTN/HKD + CTHD_TEST residue)

### FAIL (BUG-DM-004 + semantic mismatch)

- **TC-LDN-DEEP-002** Modal MISSING fields đặc thù `tieu_chi_doanh_thu` + `tieu_chi_lao_dong` (BUG-DM-004 B2).
- **TC-LDN-DEEP-003** Seed data **NỘI DUNG SAI** SRS:
  - Reality: TNHH/CP/DNTN/HKD = phân loại pháp lý DN
  - Spec line 399: SIEU_NHO/NHO/VUA = phân loại quy mô NĐ39/2018
  - Đây là 2 chiều phân loại khác nhau!
- **TC-LDN-DEEP-004** CTHD_TEST residue (test data từ phase trước chưa cleanup) — dirty env.

### BLOCKED

- **TC-LDN-DEEP-005..010** (6 TC) — Validate NĐ39/2018 thresholds (doanh thu/lao động số quy đổi DN siêu nhỏ/nhỏ/vừa), cascade FK với DOANH_NGHIEP entity.

## Bugs

- **BUG-DM-004 cross-ref B2** — UC105 modal MISSING tieu_chi fields. Critical.
- **OBS-DM-012** mới — Seed data semantic confusion: legal entity types (TNHH/CP/...) vs NĐ39/2018 size classification (SIEU_NHO/NHO/VUA). Cần BA quyết định:
  - (a) Tách 2 DM riêng: LOAI_HINH_PHAP_LY_DN + QUY_MO_DN
  - (b) Update SRS để LOAI_DOANH_NGHIEP semantic = legal entity (match reality), bỏ size criteria khỏi UC105
  - (c) Re-seed env theo NĐ39/2018 spec
