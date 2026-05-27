# 3. Màn hình chức năng

> **v2.1 Consolidation:** Nhom IV gop tu 8 xuong 3 man hinh chinh. MH-04.4 (Tham dinh) → tab trong MH-04.3. MH-04.5 (Phe duyet) → action buttons trong MH-04.3. MH-04.6 (Danh gia) → tab trong MH-04.3. MH-04.7 (Cap nhat TT) → action button modal trong MH-04.1/MH-04.3. MH-04.8 (Cong khai MLTV) → batch action trong MH-04.1 + action button trong MH-04.3.

## SCR-IV-01: Danh sach Tu van vien (trang chinh)

**Loai man hinh:** Danh sach 5 tab + Batch actions (cong khai — gop MH-04.8)
**FR su dung:** FR-IV-01, FR-IV-02, FR-IV-08 (cong khai MLTV — gop MH-04.8), FR-IV-12 (cap nhat TT — gop MH-04.7)
**UX-Spec ref:** dac-ta-man-hinh-chuc-nang-v2.md — MH-04.1

### Thanh phan man hinh

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 1 | toolbar | Breadcrumb | breadcrumb | "Trang chu > Chuyen gia/TVV > Quan ly tu van vien" | navigate | Luon |
| 2 | toolbar | Tieu de + Nut Them TVV + Xuat Excel | label + buttons | "Quan ly Tu van vien" + [+ Them TVV] [Xuat Excel] | click → tuong ung | Luon |
| 3 | tab | Tab "Dang hoat dong" | tab | trang_thai = 'DANG_HOAT_DONG'. So dem ({count}). Mac dinh active | click → filter | Luon |
| 4 | tab | Tab "Tam dung" | tab | trang_thai = 'TAM_DUNG'. So dem | click → filter | Luon |
| 5 | tab | Tab "Moi dang ky" | tab | trang_thai IN ('MOI_DANG_KY','YEU_CAU_BO_SUNG'). Badge do neu > 0 | click → filter | Luon |
| 6 | tab | Tab "Cho tham dinh" | tab | trang_thai = 'DANG_THAM_DINH'. CB NV thao tac tham dinh 4 tieu chi | click → filter | Luon |
| 7 | tab | Tab "Cho phe duyet" | tab | trang_thai = 'CHO_PHE_DUYET'. CB PD thao tac phe duyet/tu choi. Batch approve | click → filter | Luon |
| 8 | filter-bar | Tu khoa | search-box | "Tim theo ten, ma TVV hoac CMND/CCCD". LIKE tren ho_ten, ma_tvv, cmnd_cccd | change → filter | Luon |
| 9 | filter-bar | Linh vuc | multi-select | Danh muc Linh vuc phap luat. Loc theo linh vuc cua TVV | change → filter | Luon |
| 10 | filter-bar | Dia ban | select (searchable) | Danh sach don vi cap Tinh/TP | change → filter | Luon |
| 11 | filter-bar | To chuc | select (searchable) | Danh sach to chuc tu van dang hoat dong | change → filter | Luon |
| 12 | filter-bar | Trang thai | select | Tat ca gia tri SM-TVV. An neu dang o tab cu the | change → filter | Luon |
| 13 | filter-bar | Ngay cong nhan tu/den | date-picker | — | change → filter | Luon |
| 14 | filter-bar | Nut Tim kiem / Xoa bo loc | button | AND logic + phân quyền dữ liệu | click → query/reset | Luon |
| 15 | table | Checkbox | checkbox | Chon hang loat | — | Luon |
| 16 | table | Anh | image (40x40, bo tron) | anh_chan_dung. Mac dinh: avatar placeholder | — | Luon |
| 17 | table | Ma TVV | table-column | Auto-gen: TVV-{DON_VI_CODE}-{SEQ} | — | Luon |
| 18 | table | Ho ten (link) | table-column (bold) | Click → SCR-IV-03 (Ho so chi tiet) | click → navigate | Luon |
| 19 | table | Loai | badge | TVV=xanh duong, CG=tim, NHT=xanh la | — | Luon |
| 20 | table | Linh vuc | tags | Ten linh vuc cua TVV (tra cuu tu Danh muc). Max 3 tag + "+N" | — | Luon |
| 21 | table | To chuc | table-column | Ten to chuc tu van. Cat 30 ky | — | Luon |
| 22 | table | Diem DG | number + stars | diem_danh_gia_tb. "8.5" + sao. Neu chua danh gia → "—" | — | Luon |
| 23 | table | Trang thai | badge | SM-TVV. Mau: MOI_DANG_KY=xam, DANG_THAM_DINH=vang nhat, YEU_CAU_BO_SUNG=cam, CHO_PHE_DUYET=vang, DANG_HOAT_DONG=xanh la, TAM_DUNG=xam, VO_HIEU_HOA=den, TU_CHOI=do | — | Luon |
| 24 | table | Ngay cong nhan | table-column (date) | dd/mm/yyyy. Neu null → "—" | — | Luon |
| 25 | table | Hanh dong | icon-buttons | Xem (→ SCR-IV-03), Sua (→ SCR-IV-02, chi khi NOT VO_HIEU_HOA), Xoa (chi khi khong co VV dang xu ly) | click → tuong ung | Luon |
| 26 | pagination | Phan trang | pagination | 20 muc/trang. Hien thi tong moi tab | — | Luon |

### Quy tac tuong tac
- Xuat Excel: max 10.000 dong (WRN-TVV-01)
- Xoa mem: kiem tra khong co vu viec dang xu ly (ERR-TVV-05)
- 3 vai tro KHAC NHAU: NHT, TVV, CG
- Batch cong khai (gop MH-04.8): tren tab "Dang hoat dong", chon nhieu TVV → nut "Cong khai len Cong PLQG" → goi API per-record. Chi TVV DANG_HOAT_DONG duoc cong khai (ERR-CK-01). API loi → retry 3 lan (WRN-CK-01)
- Batch huy cong khai: tren tab "Dang hoat dong", chon TVV da cong khai → nut "Huy cong khai" → goi API go

---

## SCR-IV-02: Them moi / Chinh sua TVV

**Loai man hinh:** Form nhap lieu (Accordion 5 muc) — du day du field SRS
**FR su dung:** FR-IV-01, FR-IV-03 (dang ky UC41), FR-IV-04 (cap nhat nang luc UC42)
**UX-Spec ref:** dac-ta-man-hinh-chuc-nang-v2.md — MH-04.2

### Thanh phan man hinh

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 1 | toolbar | Breadcrumb | breadcrumb | "Trang chu > Chuyen gia/TVV > Them moi TVV" hoac "... > Chinh sua [Ten TVV]" | navigate | Luon |
| 2 | accordion-1 | Thong tin ca nhan | accordion | Ma TVV (readonly, auto-gen chi hien khi edit), Anh chan dung (max 5MB, .jpg/.png, preview 120x160), Ho ten * (max 200 ky, ERR-TVV-01), Ngay sinh * (<=hom nay), Gioi tinh * (NAM/NU), So CMND/CCCD * (max 12, UNIQUE toan he thong, ERR-TVV-02), Email * (RFC 5322, ERR-TVV-03), SDT * (10-11 chu so), Dia chi * | — | Luon |
| 3 | accordion-2 | Thong tin nghe nghiep | accordion | Trinh do * (Cu nhan/Thac si/Tien si/Khac), Chung chi hanh nghe, So the hanh nghe, Kinh nghiem tu van (max 5000 ky) | — | Luon |
| 4 | accordion-3 | To chuc & Mang luoi | accordion | To chuc chinh * (searchable, FK TO_CHUC_TU_VAN, ERR-TVV-04), To chuc doi tac (multi-select, N:N qua TVV_TO_CHUC), Linh vuc PL * (multi-select, >= 1), Dia ban hoat dong * (multi-select, DON_VI tinh/TP) | — | Luon |
| 5 | accordion-4 | File dinh kem | accordion | Bang cap/Chung chi * (bat buoc khi dang ky UC41, multi-file, max 10MB/file, tong 50MB, PDF only, ERR-DK-02/03), The hanh nghe (max 10MB, PDF). Danh sach file: ten + kich thuoc + nut xoa/xem | upload | Luon |
| 6 | accordion-5 | Ghi chu | accordion | Max 5000 ky. Khong bat buoc | — | Luon |
| 7 | action-bar | Huy / Luu | button | Huy: quay lai, confirm neu unsaved. Luu: tao moi hoac cap nhat TVV + lien ket to chuc + linh vuc. Tao moi: SET MOI_DANG_KY. Ghi audit log | click → tuong ung | Luon |

### Quy tac tuong tac
- Chi sua khi NOT VO_HIEU_HOA
- CMND/CCCD unique toan he thong
- UC41 (NHT dang ky): kiem tra chua co ho so dang cho (ERR-DK-01)
- UC42/UC49 (NHT cap nhat): kiem tra so huu ho so (ERR-NL-01, ERR-CN-02)
- Tao moi → gui TB CB NV cung don vi: "Ho so TVV moi dang ky: [ten]"

---

## SCR-IV-03: Ho so Chi tiet TVV (toan bo workflow)

**Loai man hinh:** Chi tiet 5 tab: Ho so, Tham dinh (gop MH-04.4), Nang luc, Lich su ho tro, Danh gia (gop MH-04.6). Action buttons: Phe duyet/Tu choi (gop MH-04.5), Cap nhat TT (gop MH-04.7), Cong khai (gop MH-04.8)
**FR su dung:** FR-IV-05, FR-IV-04, FR-IV-06 (tham dinh — gop MH-04.4), FR-IV-07 (phe duyet — gop MH-04.5), FR-IV-08 (cong khai — gop MH-04.8), FR-IV-09 (danh gia — gop MH-04.6), FR-IV-10, FR-IV-12 (cap nhat TT — gop MH-04.7)
**UX-Spec ref:** dac-ta-man-hinh-chuc-nang-v2.md — MH-04.3

### Thanh phan man hinh — Header + Action buttons

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 1 | toolbar | Breadcrumb | breadcrumb | "Trang chu > Chuyen gia/TVV > [Ten TVV]" | navigate | Luon |
| 2 | toolbar | Nut Quay lai | button (ghost) | "← Quay lai danh sach" | click → navigate SCR-IV-01 | Luon |
| 3 | header | Header info | card | Anh chan dung (80x100), Ten TVV (bold 20px), Ma TVV, Trang thai (badge lon), Diem danh gia TB (sao), Ngay cong nhan | — | Luon |
| 4 | header | Nut Sua | button (secondary) | "Sua ho so" → SCR-IV-02. An neu VO_HIEU_HOA | click → navigate | NOT VO_HIEU_HOA |
| 5 | header | Nut Cap nhat TT (gop MH-04.7) | button (secondary) | "Cap nhat trang thai" → modal: chon TT moi (Tam dung/Khoi phuc/Vo hieu hoa) + ly do (bat buoc, min 10 ky tu). Validate: vo hieu hoa chi khi khong co VV dang XL (ERR-TVV-VH-01 kiem tra ca VU_VIEC va HOI_DAP). Khi vo hieu hoa → auto go Cong PLQG | click → mo modal | Chi CB NV |
| 6 | header | Nut Phe duyet (gop MH-04.5) | button (primary) | "Phe duyet" → C12 confirm → SET DANG_HOAT_DONG, ngay_cong_nhan=NOW(). Gui TB NHT | click → chuyen TT | Khi CHO_PHE_DUYET, CB PD cung cap |
| 7 | header | Nut Tu choi (gop MH-04.5) | button (danger) | "Tu choi" → modal ly do bat buoc >= 10 ky tu (ERR-PD-03). SET TU_CHOI. Gui TB NHT | click → mo modal | Khi CHO_PHE_DUYET, CB PD |
| 8 | header | Nut Cong khai (gop MH-04.8) | button (primary) | "Cong khai len Cong PLQG" → goi API Cong PLQG | click → API call | Khi DANG_HOAT_DONG AND cong_khai=false |

### 5 Tabs

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 9 | tab-1 | Tab Ho so | tab | 5 accordion read-only: Thong tin ca nhan (ho ten, ngay sinh, gioi tinh, CMND, email, SDT, dia chi), Nghe nghiep (trinh do, chung chi, so the, kinh nghiem), To chuc (to chuc chinh link, doi tac tags), Mang luoi (linh vuc tags, dia ban tags), File dinh kem (ten + kich thuoc + nut xem/tai) | — | Luon |
| 10 | tab-2 | Tab Tham dinh (gop MH-04.4) | tab | Form cham diem 4 nhom tieu chi. Chi hien khi TT in {DANG_THAM_DINH, CHO_PHE_DUYET} | — | Khi DANG_THAM_DINH/CHO_PHE_DUYET |
| 11 | tab-2 | Nhom 1 — Phap ly (bat buoc) | scoring-section | Checklist: Bang cap hop le, Chung chi hanh nghe, The hanh nghe con hieu luc, Khong vi pham. Ket luan: Dat/Khong dat. Neu Khong dat → toan bo = Khong dat | — | Tab Tham dinh |
| 12 | tab-2 | Nhom 2 — Nang luc chuyen mon | scoring-section | Diem (0-10) + slider + nhan xet | — | Tab Tham dinh |
| 13 | tab-2 | Nhom 3 — Hieu qua & uy tin | scoring-section | Diem (0-10) + nhan xet. N/A checkbox neu TVV moi | — | Tab Tham dinh |
| 14 | tab-2 | Nhom 4 — Mang luoi | scoring-section | Diem (0-10) + nhan xet | — | Tab Tham dinh |
| 15 | tab-2 | Ket luan tham dinh | radio | DAT / KHONG_DAT / YEU_CAU_BO_SUNG. DAT chi khi nhom 1 = Dat. ERR-TD-02 | — | Tab Tham dinh |
| 16 | tab-2 | Ly do yeu cau bo sung | textarea | Bat buoc khi ket_luan = YEU_CAU_BO_SUNG. ERR-TD-03 | — | Khi YEU_CAU_BO_SUNG |
| 17 | tab-2 | Action: Huy / Luu nhap / Gui KQ / Trinh duyet | button | Gui KQ → INSERT THAM_DINH_TVV → chuyen TT. Trinh duyet (chi khi DAT) → SET CHO_PHE_DUYET + gui TB CB PD. ERR-TD-04 neu ket_luan != DAT | click → tuong ung | Tab Tham dinh |
| 18 | tab-3 | Tab Nang luc (UC42) | tab | Bang cap chi tiet, Chung chi chi tiet, Kinh nghiem chi tiet, Tom tat ho so nang luc. Nut "Cap nhat nang luc" (UC42) — chi NHT so huu hoac CB NV → form inline edit | — | Luon |
| 19 | tab-4 | Tab Lich su ho tro (UC48) | tab | Filter thoi gian + trang thai. Bang: Ma VV (link), Ten VV, DN, Linh vuc, Vai tro (NHT/TVV), Ngay phan cong, Ngay hoan thanh, Ket qua, Danh gia (sao). Phan trang 20/trang. Thong ke mini: Tong VV, Hoan thanh, Diem TB. Timeline tong hop | — | Luon |
| 20 | tab-5 | Tab Danh gia (gop MH-04.6, UC47) | tab | Diem tong hop: so lon (vd: 8.5/10) + sao + "(N danh gia)". 3 progress bar: Chuyen mon, Thai do, Dung han (avg/10 moi loai). Danh sach danh gia: Nguoi DG, Vu viec, Ngay, 3 diem thanh phan, Nhan xet. Phan trang 10/trang | — | Luon |
| 21 | tab-5 | Form danh gia moi (gop MH-04.6) | form | Chon TVV * (auto-fill), Vu viec lien ket, 3 star-rating (0-10): Chuyen mon, Thai do, Dung han. Diem tong auto AVG. Nhan xet (max 5000 ky). Nut "Gui danh gia" → INSERT + UPDATE diem_danh_gia_tb | — | Khi co quyen danh gia |

### Quy tac tuong tac
- Toan bo workflow tren 1 trang: xem ho so → tham dinh → trinh duyet → phe duyet → cong khai → cap nhat TT
- Tham dinh: MOI_DANG_KY → DANG_THAM_DINH (lan dau). YEU_CAU_BO_SUNG → goi TB NHT. DAT + "Trinh duyet" → CHO_PHE_DUYET + TB CB PD. KHONG_DAT → TU_CHOI + TB NHT
- Phe duyet: CHO_PHE_DUYET → DANG_HOAT_DONG (SET ngay_cong_nhan). Tu choi → TU_CHOI
- Cap nhat TT: DANG_HOAT_DONG ⟷ TAM_DUNG, DANG_HOAT_DONG → VO_HIEU_HOA (kiem tra VV), VO_HIEU_HOA → DANG_HOAT_DONG
- CB PD chi duyet ho so cung cap (BR-FLOW-03)
- Sau DANG_HOAT_DONG: TVV duoc phep tham gia ho tro vu viec + co the cong khai len Cong PLQG

---
