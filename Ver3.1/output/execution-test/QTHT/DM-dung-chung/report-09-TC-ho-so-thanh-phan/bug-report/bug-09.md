# Bug Report — B9

## BUG-DM-005 (cross-ref B2) [VALID, High]

UC106 HO_SO_DE_NGHI_HT + UC107 HO_SO_DE_NGHI_TT modal MISSING JSON repeater fields:
- `thanh_phan_bat_buoc` (UC106)
- `thanh_phan_tuy_chon` (UC106)
- `thanh_phan_ho_so` (UC107)

Modal hiện 6 generic fields. Cần dev xây JSON repeater UI component (dynamic add/remove rows + validate schema).
