# 3. Màn hình chức năng

> **v2.1 Consolidation:** Nhom II gop tu 7 xuong 3 man hinh chinh. MH-02.4 (Phe duyet) → gop vao MH-02.1 tabs + MH-02.2 action buttons. MH-02.5 (Da xu ly) → gop vao MH-02.1 tab "Hoan thanh". MH-02.6 (Cau hinh Phan cong) → chuyen sang MH-10.7 Quan tri he thong. MH-02.7 (Mau phan hoi) → chuyen sang MH-10.7 Quan tri he thong.

## SCR-II-01: Danh sach Hoi dap (trang chinh)

**Loai man hinh:** Danh sach da tab + Form them moi (Drawer/Modal) + Hanh dong hang loat (phe duyet, cong khai, xoa)
**FR su dung:** FR-II-01, FR-II-02, FR-II-08 (batch approve/cong khai — gop MH-02.4), FR-II-09, FR-II-10 (da xu ly — gop MH-02.5)
**UX-Spec ref:** dac-ta-man-hinh-chuc-nang-v2.md — MH-02.1

### Thanh phan man hinh

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 1 | toolbar | Breadcrumb | breadcrumb | "Trang chu > Hoi dap > Quan ly hoi dap" | navigate | luon hien thi |
| 2 | toolbar | Nut Them moi | button | "+ Them moi" — mo drawer/modal (Thanh phan 6) | click → mo drawer ben phai hoac modal | co quyen tao |
| 3 | toolbar | Nut Xuat Excel | button | "Xuat Excel" (max 10.000 rows, WRN-HD-01) | click → tai file .xlsx theo filter hien tai | luon hien thi |
| 4 | toolbar | Nut Lam moi | button | "Lam moi" — AJAX reload, giu filter/scroll/trang hien tai | click → AJAX reload | luon hien thi |
| 5 | content | Tab "Tat ca" | tab | Toan bo HOI_DAP (is_deleted=0, phân quyền). So dem "(N)". Mac dinh active | click → filter | luon hien thi |
| 6 | content | Tab "Moi" | tab | trang_thai = 'MOI'. Badge do neu co yeu cau moi trong 24h | click → filter | luon hien thi |
| 7 | content | Tab "Dang xu ly" | tab | trang_thai IN ('TIEP_NHAN','DANG_XU_LY') | click → filter | luon hien thi |
| 8 | content | Tab "Cho phe duyet" | tab | trang_thai = 'CHO_PHE_DUYET'. CB PD thao tac chinh: duyet don/hang loat, tu choi. Badge do = so cho duyet | click → filter | luon hien thi |
| 9 | content | Tab "Da duyet" | tab | trang_thai = 'DA_DUYET'. San sang cong khai. Nut "Cong khai" don/hang loat | click → filter | luon hien thi |
| 10 | content | Tab "Cong khai" | tab | trang_thai = 'CONG_KHAI'. Da day len Cong PLQG. Nut "Huy cong khai" | click → filter | luon hien thi |
| 11 | content | Tab "Hoan thanh" | tab | trang_thai IN ('HOAN_THANH','HUY'). Read-only, tra cuu lich su (gop MH-02.5) | click → filter | luon hien thi |
| 12 | filter-bar | O tim kiem tu khoa | search-box | Full-text search (tsvector) tren noi_dung, ma_hoi_dap, nguoi_gui | enter/click → search | luon hien thi |
| 13 | filter-bar | Loc Linh vuc PL | select (searchable) | Danh muc Linh vuc phap luat (UC99) | change → filter | luon hien thi |
| 14 | filter-bar | Loc Trang thai | select | Tat ca + 9 trang thai SM-HOIDAP. Nhan hien thi tieng Viet + badge mau | change → filter | luon hien thi |
| 15 | filter-bar | Loc Kenh tiep nhan | select | DVC / CONG_PLQG / TRUC_TIEP / HE_THONG_KHAC | change → filter | luon hien thi |
| 16 | filter-bar | DatePicker Tu/Den ngay | date-picker | dd/mm/yyyy. Validation: tu_ngay <= den_ngay | change → filter | luon hien thi |
| 17 | filter-bar | Nut Tim kiem | button | "Tim kiem" — AND logic, dong bo URL | click → query | luon hien thi |
| 18 | filter-bar | Nut Xoa bo loc | button | "Xoa bo loc" — reset tat ca | click → reset | luon hien thi |
| 19 | content | Checkbox chon dong | checkbox | Chon nhieu dong → kich hoat thanh hanh dong hang loat | — | luon hien thi |
| 20 | content | Cot Ma HD | table-column | ma_hoi_dap (link). Click → SCR-II-02 chi tiet | click → navigate | luon hien thi |
| 21 | content | Cot Noi dung | table-column | Truncate 200 ky tu + "...". Hover → tooltip (500 ky tu) | hover → tooltip | luon hien thi |
| 22 | content | Cot Linh vuc | table-column | Ten linh vuc (tra cuu tu Danh muc) | — | luon hien thi |
| 23 | content | Cot Nguoi gui | table-column | ten_nguoi_gui. Neu NULL → "—" | — | luon hien thi |
| 24 | content | Cot Kenh tiep nhan | badge | DVC (xanh), CONG_PLQG (tim), TRUC_TIEP (cam), HE_THONG_KHAC (xam) | — | luon hien thi |
| 25 | content | Cot Trang thai | badge | Badge mau theo SM-HOIDAP | — | luon hien thi |
| 26 | content | Cot Thoi han | badge | 4 muc: BINH_THUONG / SAP_HET_HAN / QUA_HAN / QUA_HAN_NGHIEM_TRONG | — | khi co deadline |
| 27 | content | Cot Ngay tao | table-column | dd/mm/yyyy HH:mm. Sortable, mac dinh DESC | — | luon hien thi |
| 28 | content | Cot Han xu ly | table-column | dd/mm/yyyy. Neu NULL → "—" | — | luon hien thi |
| 29 | content | Cot Hanh dong | icon-buttons | Xem (→ SCR-II-02) / Sua (chi khi trang_thai != DA_DUYET && != HOAN_THANH) / Xoa (soft delete, chi khi trang_thai != DA_DUYET) | click → hanh dong | luon hien thi |
| 30 | content | Trang thai trong | label | "Chua co hoi dap nao. [+ Them moi]" | — | khi khong co du lieu |
| 31 | action-bar | Checkbox Chon tat ca | checkbox | Chon/bo chon tat ca dong trang hien tai | — | luon hien thi |
| 32 | action-bar | Label da chon | text | "Da chon N ban ghi" | — | khi N >= 1 |
| 33 | action-bar | Nut Xoa hang loat | button (danger) | Tab: Tat ca, Moi, Dang xu ly. Soft delete chi ban ghi NOT IN (DA_DUYET, CONG_KHAI, HOAN_THANH) | click → xac nhan | khi chon >= 1, tab tuong ung |
| 34 | action-bar | Nut Phe duyet hang loat | button (primary) | Tab: Cho phe duyet. Quyen: CB PD cung cap. Max 100/batch (BR-EC-19). Per-record. Trigger thong bao in-app cho CB NV | click → xac nhan | khi chon >= 1, tab Cho PD |
| 35 | action-bar | Nut Cong khai hang loat | button (primary) | Tab: Da duyet. Goi API truc tiep per-record. KHONG set CONG_KHAI truoc khi API thanh cong (EC-04) | click → xac nhan | khi chon >= 1, tab Da duyet |
| 36 | content | Phan trang | pagination | 20 muc/trang. "Hien thi 1-20 / {total_count} ket qua" | — | luon hien thi |

### Form Them moi / Chinh sua (Drawer/Modal — Thanh phan 6)

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 37 | form | Ma hoi dap | text-input (readonly) | Auto-gen HD-{YYYYMMDD}-{SEQ}. Read-only | — | luon hien thi |
| 38 | form | Noi dung cau hoi * | textarea | Bat buoc, max 5.000 ky tu, counter "{n}/5000". ERR-HD-01, ERR-HD-02 | — | luon hien thi |
| 39 | form | Linh vuc PL * | select (searchable) | Bat buoc, chon tu Danh muc Linh vuc phap luat. ERR-HD-03 | — | luon hien thi |
| 40 | form | Ten nguoi gui | text-input | Khong bat buoc | — | luon hien thi |
| 41 | form | Email nguoi gui | text-input (email) | Khong bat buoc, validation format email | — | luon hien thi |
| 42 | form | SDT nguoi gui | text-input | Khong bat buoc, chi so, 10-11 ky tu | — | luon hien thi |
| 43 | form | Doanh nghiep | select (searchable) | Khong bat buoc, tim theo ten/MST. FK DOANH_NGHIEP | — | luon hien thi |
| 44 | form | Kenh tiep nhan * | select | Bat buoc. DVC/CONG_PLQG/TRUC_TIEP/HE_THONG_KHAC. Auto-fill neu tu API | — | luon hien thi |
| 45 | form | File dinh kem | file-upload | Max 20MB/file. doc/docx/xls/xlsx/pdf. Quet virus ClamAV | — | luon hien thi |
| 46 | form | Nut Huy | button (secondary) | Dong drawer/modal. Xac nhan neu co thay doi chua luu | — | luon hien thi |
| 47 | form | Nut Luu | button (primary) | Them moi: INSERT, SET MOI, tinh deadline SLA. Sua: UPDATE (chi khi trang_thai != DA_DUYET && != HOAN_THANH) | click → xu ly | luon hien thi |

### Quy tac tuong tac
- Tab "Cho phe duyet" mac dinh active cho vai tro CB PD (gop MH-02.4)
- Tab "Hoan thanh" hien thi du lieu read-only voi filter cung trang_thai IN (HOAN_THANH, HUY) (gop MH-02.5)
- Xoa la soft delete (UPDATE is_deleted=1, BR-DATA-01). Audit log ghi nhan (BR-DATA-05)
- phân quyền theo đơn vị tu dong theo don vi dang nhap (BR-AUTH-08)
- Nut "Lam moi": AJAX reload khong reload trang, giu nguyen scroll/filter/trang
- Phe duyet hang loat: moi ban ghi trigger thong bao rieng. Khong ho tro "Tu choi hang loat" — chi tu choi don
- Cong khai: KHONG set CONG_KHAI truoc khi API Cong PLQG thanh cong (EC-04, BR-EC-20)

---

## SCR-II-02: Chi tiet & Soan Phan hoi (toan bo workflow)

**Loai man hinh:** Chi tiet + Form soan phan hoi + Action buttons phe duyet/cong khai/dong ho so (gop MH-02.2 + MH-02.4 actions + MH-02.5 timeline)
**FR su dung:** FR-II-03, FR-II-04, FR-II-07, FR-II-08 (nut PD/Tu choi/Cong khai/Huy CK/Dong HS — gop MH-02.4), FR-II-09/10 (Timeline lich su — gop MH-02.5)
**UX-Spec ref:** dac-ta-man-hinh-chuc-nang-v2.md — MH-02.2

### Thanh phan man hinh

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 1 | toolbar | Breadcrumb | breadcrumb | "Trang chu > Hoi dap > Quan ly hoi dap > Chi tiet #{ma_hoi_dap}" | navigate | luon hien thi |
| 2 | toolbar | Nut Quay lai | button (ghost) | "← Quay lai danh sach" — giu nguyen filter truoc do | click → navigate SCR-II-01 | luon hien thi |
| 3 | toolbar | Tieu de | label | "Chi tiet Hoi dap #{ma_hoi_dap}" | — | luon hien thi |
| 4 | toolbar | Badge trang thai | badge | Trang thai hien tai SM-HOIDAP ben phai tieu de | — | luon hien thi |
| 5 | toolbar | Nhan SLA | badge | Nhan canh bao SLA ben canh badge trang thai | — | khi co deadline |
| 6 | content | Stepper SM-HOIDAP | stepper | 6 buoc: Moi → Tiep nhan → Dang xu ly → Cho duyet → Da duyet → Cong khai/Hoan thanh. DA_TRA_LOI khong hien thi | — | luon hien thi |
| 7 | content | Khoi thong tin cau hoi (Accordion) | accordion | Ma HD, noi dung day du, linh vuc, nguoi gui (ten/email/sdt), DN, kenh, ngay tao, file dinh kem | — | mac dinh mo |
| 8 | content | Khoi Common Approval Fields (Accordion) | accordion | Ngay/nguoi tiep nhan, nguoi phan cong, deadline SLA (+ C07), nguoi/ngay duyet, nguoi/ngay tu choi, ly do tu choi (highlight do), thoi gian huy | — | mac dinh mo |
| 9 | action-bar | Nut "Tiep nhan" | button (primary) | → SET TIEP_NHAN, nguoi_tiep_nhan=@user, tinh deadline SLA. Concurrency: khoa ban ghi (optimistic locking) → ERR-TN-01 | click → cap nhat | chi khi trang_thai = MOI |
| 10 | action-bar | Nut "Phan cong" | button (primary) | → Mo modal phan cong (SCR-II-03) | click → mo modal | khi TIEP_NHAN/DANG_XU_LY, CB NV |
| 11 | action-bar | Nut "Soan phan hoi" | button (primary) | → Cuon den form phan hoi. WRN-PH-01 neu khong phai nguoi phan cong | click → scroll | khi DANG_XU_LY |
| 12 | action-bar | Nut "Huy yeu cau" | button (danger) | → SET HUY, thoi_gian_huy=NOW(). C12 xac nhan | click → xac nhan | khi MOI, khong co PHAN_HOI con |
| 13 | action-bar | Nut "Cap nhat thoi han" | button (secondary) | → Modal: nhap thoi han moi (C11) + ly do (C09). Luu → UPDATE + ghi AUDIT_LOG | click → mo modal | khi TIEP_NHAN/DANG_XU_LY, CB NV |
| 14 | action-bar | Nut "Phe duyet" | button (success) | → C12 xac nhan → SET DA_DUYET, nguoi_duyet=@user, ngay_duyet=NOW(). Gui TB in-app CB NV. Khac cap → ERR-PD-01 | click → xac nhan | khi CHO_PHE_DUYET, CB PD cung cap |
| 15 | action-bar | Nut "Tu choi" | button (danger) | → Modal tu choi: ly do bat buoc >= 10 ky tu (ERR-PD-02). SET DANG_XU_LY. Gui TB in-app + email CB NV | click → mo modal | khi CHO_PHE_DUYET, CB PD cung cap |
| 16 | action-bar | Nut "Cong khai" | button (primary) | → C12 → Goi API truc tiep Cong PLQG. KHONG set CONG_KHAI truoc API OK (EC-04). API fail → ERR-PD-04 | click → xac nhan | khi DA_DUYET |
| 17 | action-bar | Nut "Huy cong khai" | button (warning) | → C12 → Goi API go → SET DA_DUYET | click → xac nhan | khi CONG_KHAI |
| 18 | action-bar | Nut "Dong ho so" | button (secondary) | → C12 "Dong ho so? Ho so se khong the chinh sua." → SET HOAN_THANH | click → xac nhan | khi DA_DUYET/CONG_KHAI |
| 19 | content | Dropdown chen mau | select (searchable) | MAU_PHAN_HOI theo linh_vuc_id + don_vi_id theo đơn vị. Chon → prefill noi_dung_mau vao editor | change → prefill | khi soan phan hoi, DANG_XU_LY |
| 20 | content | Noi dung phan hoi * | rich-text-editor | Bat buoc khi gui. WYSIWYG, max 5.000 ky tu. ERR-PH-01 | — | khi soan phan hoi |
| 21 | content | Van ban phap luat | textarea | Trich dan VBPL lien quan. Khong bat buoc | — | khi soan phan hoi |
| 22 | content | Goi y cho DN | textarea | Goi y cho doanh nghiep. Khong bat buoc | — | khi soan phan hoi |
| 23 | content | File dinh kem phan hoi | file-upload | Max 20MB/file. doc/docx/xls/xlsx/pdf | — | khi soan phan hoi |
| 24 | content | Checkbox "Da tra loi" | checkbox | Tick → auto-transition DA_TRA_LOI → CHO_PHE_DUYET (BR-FLOW-01). Canh bao truoc khi tick | tick → canh bao + auto | khi soan phan hoi |
| 25 | content | Nut Luu nhap | button (secondary) | Luu/cap nhat phan hoi, giu trang thai DANG_XU_LY. Khong trigger auto-transition | click → luu | khi soan phan hoi |
| 26 | content | Nut Gui phan hoi | button (primary) | Validate noi_dung not blank → INSERT PHAN_HOI. Neu "Da tra loi" = true: AUTO SET CHO_PHE_DUYET + gui TB CB PD | click → gui | khi soan phan hoi |
| 27 | content | Lich su xu ly (Accordion) | accordion | Mac dinh thu gon. Timeline doc tu AUDIT_LOG: thoi gian, nguoi, hanh dong, gia tri cu→moi. Tu cuon den entry moi nhat | — | luon hien thi |
| 28 | content | Danh sach phan hoi cu | card-list | Neu co nhieu PHAN_HOI (do bi tu choi va soan lai): hien thi tat ca, danh so thu tu. Moi nhat tren cung | — | khi co nhieu phan hoi |

### Quy tac tuong tac
- Toan bo workflow tren 1 trang: tiep nhan → phan cong → soan phan hoi → phe duyet → cong khai → dong ho so
- Tat ca chuyen trang thai su dung optimistic locking (kiem tra version)
- Concurrency: 2 CB NV tiep nhan cung luc → khoa ban ghi (optimistic locking), nguoi thu 2 nhan ERR-TN-03
- CB PD chi duyet duoc ban ghi cung cap (BR-AUTH-05). Khac cap → ERR-PD-01
- Cong khai: KHONG set CONG_KHAI truoc khi API Cong PLQG thanh cong (EC-04, BR-EC-20)

---

## SCR-II-03: Phan cong xu ly (Modal)

**Loai man hinh:** Modal overlay tren SCR-II-02
**FR su dung:** FR-II-06, FR-II-NEW-01 (goi y tu CAU_HINH_PHAN_CONG)
**UX-Spec ref:** dac-ta-man-hinh-chuc-nang-v2.md — MH-02.3

### Thanh phan man hinh

| # | Vung | Thanh phan | Loai | Du lieu / Noi dung | Hanh vi | Dieu kien hien thi |
|---|------|-----------|------|--------------------| --------|-------------------|
| 1 | modal | Tieu de modal | text (H2) | "Phan cong xu ly — #{ma_hoi_dap}" | — | luon hien thi |
| 2 | modal | Thong tin tom tat | label (read-only) | Linh vuc PL, noi dung (100 ky tu), trang thai hien tai, deadline SLA | — | luon hien thi |
| 3 | modal | Nut dong | icon-button | Icon X goc tren phai → dong modal | click → dong | luon hien thi |
| 4 | modal | Bang goi y phan cong | table (compact) | CB/TVV khop linh vuc: Radio chon, Ho ten, Don vi, Linh vuc chuyen mon, Workload hien tai, Muc uu tien (tu CAU_HINH_PHAN_CONG.uu_tien). Sap xep: uu_tien ASC → workload ASC | click radio → auto-fill dropdown | luon hien thi |
| 5 | modal | Nhan workload canh bao | badge (do) | "Qua tai ({N} yeu cau)" — KHONG block phan cong (WRN-PC-01, chi canh bao) | — | khi workload vuot nguong |
| 6 | modal | Hang TK bi vo hieu | text (mo) | Dong mo, disabled, tooltip "Tai khoan da bi vo hieu hoa" (ERR-PC-01) | — | khi tk.trang_thai != HOAT_DONG |
| 7 | modal | Dropdown Nguoi xu ly * | select (searchable) | Bat buoc. nguoi_xu_ly_id FK TAI_KHOAN. Tim theo ten. Auto-fill neu da chon tu bang goi y. Validation: trang_thai = HOAT_DONG | — | luon hien thi |
| 8 | modal | Ghi chu phan cong | textarea | Khong bat buoc. Placeholder "Ghi chu cho nguoi duoc phan cong..." | — | luon hien thi |
| 9 | modal | Thoi han xu ly | date-picker | Khong bat buoc. Mac dinh: deadline SLA cua HOI_DAP. Cho phep ghi de | — | luon hien thi |
| 10 | modal | Nut Huy | button (secondary) | Dong modal, khong thay doi du lieu | click → dong | luon hien thi |
| 11 | modal | Nut Phan cong | button (primary) | Validate → UPDATE HOI_DAP SET nguoi_xu_ly_id, trang_thai=DANG_XU_LY. Neu workload vuot nguong → C12 xac nhan. Thanh cong → toast + dong modal + refresh SCR-II-02 | click → xu ly | luon hien thi |

### Quy tac tuong tac
- Chuyen trang thai: TIEP_NHAN → DANG_XU_LY (khi phan cong). Neu da DANG_XU_LY: giu DANG_XU_LY, chi doi nguoi_xu_ly_id
- Goi y phan cong chi hoat dong khi da co cau hinh linh vuc ↔ CB (FR-II-NEW-01, MH-10.7). Neu chua cau hinh → bang goi y trong, chi dung dropdown
- Cho phep phan cong lai (reassign) khi dang o DANG_XU_LY
- Phan cong thanh cong → Gui THONG_BAO in-app + email cho nguoi duoc phan cong + ghi AUDIT_LOG
