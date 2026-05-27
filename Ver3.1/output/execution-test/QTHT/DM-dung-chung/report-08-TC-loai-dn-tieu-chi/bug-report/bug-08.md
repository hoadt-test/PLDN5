# Bug Report — B8

## BUG-DM-004 (cross-ref B2) [VALID, Critical]

UC105 LOAI_DOANH_NGHIEP modal MISSING `tieu_chi_doanh_thu` + `tieu_chi_lao_dong` fields.

## OBS-DM-012 [GAP]

**Mô tả:** Env có TNHH/CP/DNTN/HKD (legal entity types) thay vì SIEU_NHO/NHO/VUA (NĐ39/2018 size). 2 ý nghĩa kinh doanh khác nhau. CTHD_TEST cũng là test residue cần cleanup.

**Spec verify:**
- SRS line 399 spec NĐ39/2018: DN siêu nhỏ/nhỏ/vừa
- Reality: legal types

**BA quyết định:** (a) Tách 2 DM, (b) Update SRS theo reality, hoặc (c) Re-seed.

**Status:** GAP.
