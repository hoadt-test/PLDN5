# Gap Report — DM dùng chung B2

**Ngày:** 2026-05-09

## SPEC-CLARIFY entries (chờ BA)

### SPEC-CLARIFY-DM-NEW-07 — Seed data DM hiện tại sai SRS expected

**Câu hỏi:** Reality:
- LOAI_DOANH_NGHIEP env có TNHH/CP/DNTN/HKD (legal types) thay vì SIEU_NHO/NHO/VUA (size theo NĐ39/2018) như SRS line 399
- LOAI_TAI_KHOAN env có 6 record cao cấp (CB/NHT/TVV/CG/DN/QTHT) thay vì 11 records chi tiết (CB_NV_TW/BN/DP, CB_PD_TW/BN/DP, ...) như SRS line 590
- LOAI_HINH_HO_TRO env có thêm "TRO_GIUP_KHAC" mã không có trong spec line 230

BA xác nhận:
- (a) Env mismatch SRS, cần re-seed theo spec; hoặc
- (b) Spec cần update cho khớp reality (TNHH/CP/HKD là phân loại pháp lý khác với NĐ39/2018 phân loại quy mô — 2 chiều khác nhau, có thể cần 2 DM riêng)

### SPEC-CLARIFY-DM-NEW-08 — UC110 fields có cần migrate khỏi UC109 layout?

**Câu hỏi:** TIEU_CHI_DG_CHI_PHI hiện dùng nhầm UC109 layout. Cần dev:
- (a) Xây UC110 modal đặc thù (quy_mo + VNĐ) — recommended; hoặc
- (b) Spec cập nhật để UC110 = UC109 layout (KHÔNG khả thi vì NĐ18/2026 hardcode quy mô DN, không phải trọng số %)

→ BUG-DM-008 confirm.

### SPEC-CLARIFY-DM-NEW-09 — UC101 date range fields có cần thêm vào DM modal?

**Câu hỏi:** Per SRS UC101 line 271-280: `ngay_bat_dau`, `ngay_ket_thuc`, `don_vi_chu_tri` là fields đặc thù của Chương trình HT. Modal hiện chỉ 6 generic fields. Cần dev xây thêm fields date + don_vi combobox trong modal CHHT.

### SPEC-CLARIFY-DM-NEW-10 — Field `mau` UC102 HEX color picker

**Câu hỏi:** UC102 TINH_TRANG_VV cần field `mau` HEX cho badge VV list. Modal hiện không có. UI/UX dev cần build color picker component.

---

## Existing SPEC-CLARIFY từ B1 — re-evaluate

| ID | Status | Note sau B2 |
|---|---|---|
| SPEC-CLARIFY-DM-NEW-03 | Pending | Export Excel button có ở **tất cả 13 DM** (verify qua nav) — confirm xuất hiện consistent. BA quyết định scope |
| SPEC-CLARIFY-DM-NEW-04 | Pending | "Danh mục cha" combobox hiển thị **tất cả 13 DM** (kể cả những DM không có hierarchy semantic). BA quyết định: ẩn cho DM không hierarchy, hay giữ universal |
| SPEC-CLARIFY-DM-NEW-05 | Pending | Trạng thái radio Kích hoạt/Vô hiệu hóa **systemic** trên tất cả DM |
| SPEC-CLARIFY-DM-NEW-06 | Pending | Search 201 chars FE accept, BE no truncate |

---

## Bug bị loại (case ❌)

KHÔNG có bug nào loại trong B2. Tất cả 5 BUG mới + 1 OBS đã verify 2-source và đúng spec deviation.
