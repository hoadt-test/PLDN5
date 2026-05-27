# Bug Report — B5

**Ngày:** 2026-05-09

Cross-ref **BUG-DM-008 (B2)** — UC110 TIEU_CHI_DG_CHI_PHI hiện nhầm UC109 layout. Critical.

Re-confirm B5 verify:
- Modal hiển thị 9 fields gồm 6 generic + Trọng số (%) + Thang điểm tối thiểu + Thang điểm tối đa
- Header indicator "Tổng trọng số: 100% ✓"
- KHÔNG có bất kỳ field nào của UC110 (quy_mo_dn enum, muc_chi_phi_max VNĐ, ty_le_phan_tram)

→ BUG-DM-008 VALID Critical, cần dev xây UC110 specialized modal riêng.
