# Seed Data Request gửi Dev — 16 module FR

> Người yêu cầu: QA Automation Lead
> Ngày: 2026-05-12
> Tổng seed items: 173
> Ref: `analyze-non-pass-summary.md` cột "Seed ref"

## Cách đọc

Mỗi seed item gồm:
- **ID**: mã tra cứu (Dev báo done bằng ID này)
- **Entity**: bảng / domain object cần insert
- **State**: trạng thái nghiệp vụ (giá trị enum)
- **Số lượng**: tối thiểu / chính xác
- **Role binding**: ai sở hữu / scope đơn vị nào
- **Ràng buộc**: BR / FK / business invariant cần thỏa
- **Block TC**: TC ID đang chờ seed này
- **Acceptance**: cách QA verify sau khi Dev seed xong

**Quy ước:**
- Dev tự viết SQL — file này chỉ chứa business spec.
- Tick-off theo SEED-ID khi xong.
- Ưu tiên seed theo order block TC nhiều (lượng TC unblock cao = ưu tiên cao).

---

## 1. Báo cáo TK (FR-11)

### SEED-BC-001 — Kỳ KHOANG/THANG không có HOI_DAP (empty state)
- **Entity**: HOI_DAP
- **State**: bất kỳ (toàn bộ HOI_DAP nằm ngoài khoảng kiểm thử)
- **Số lượng**: 0 record trong khoảng ngày cụ thể (vd kỳ tháng đã chọn không có bản ghi)
- **Role binding**: cb_nv_tw_01 scope Toàn quốc
- **Ràng buộc**: BR-DATA-01 không tính bản ghi soft-deleted; khoảng ngày phải ≤366 ngày để không trigger ERR-RPT-02
- **Block TC**: TC-BC-REP-022, TC-BC-REP-042
- **Acceptance**: Chạy BC HD kỳ THANG/KHOANG khoảng không có data → API trả tong_hoi_dap=0 + UI hiện INF-RPT-01 "Không có dữ liệu báo cáo cho kỳ và đơn vị đã chọn"

### SEED-BC-002 — Phân biệt CHO_DUYET vs DA_DUYET cho 3 BC mẫu HD/VV/HSCT
- **Entity**: HOI_DAP + VU_VIEC + HO_SO_CHI_TRA
- **State**: cùng kỳ tồn tại đồng thời CHO_DUYET (chưa duyệt) và DA_DUYET (đã duyệt)
- **Số lượng**: HD: 5 CHO_DUYET + 3 DA_TRA_LOI + 2 CHO_TRA_LOI; VV: ≥3 CHO_DUYET + ≥3 DA_DUYET; HSCT: ≥3 CHO_DUYET + ≥3 DA_THANH_TOAN
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BR-RPT-01 chỉ tính bản ghi đã duyệt; thuộc cùng kỳ THANG/NAM
- **Block TC**: TC-BC-REP-047, TC-BC-SM-XC-07
- **Acceptance**: Chạy 3 BC mẫu → tổng count = só bản ghi DA_DUYET (KHÔNG cộng CHO_DUYET)

### SEED-BC-003 — HOI_DAP lĩnh vực Dân sự
- **Entity**: HOI_DAP
- **State**: bất kỳ trạng thái (DA_TRA_LOI hoặc CHO_TRA_LOI)
- **Số lượng**: ≥5 HOI_DAP lĩnh vực Dân sự (+ giữ ≥5 lĩnh vực Hình sự để tương phản)
- **Role binding**: cb_nv_tw_01 scope Toàn quốc
- **Ràng buộc**: linh_vuc_id FK đến DANH_MUC.LINH_VUC_PL với mã/tên "Dân sự"
- **Block TC**: TC-BC-REP-060, TC-BC-REP-062
- **Acceptance**: Filter dropdown lĩnh vực=Dân sự → API trả ≥5 HD và theo_linh_vuc[] chỉ 1 entry Dân sự

### SEED-BC-004 — HOI_DAP mix trạng thái DA_TRA_LOI/CHO_TRA_LOI
- **Entity**: HOI_DAP
- **State**: DA_TRA_LOI và CHO_TRA_LOI tồn tại đồng thời
- **Số lượng**: ≥3 HD DA_TRA_LOI + ≥3 HD CHO_TRA_LOI
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cùng kỳ THANG hiện tại; tổng ≥6 để filter trả meaningful
- **Block TC**: TC-BC-REP-061
- **Acceptance**: Filter trạng_thái=CHO_TRA_LOI → cho_tra_loi≥3, da_tra_loi=0

### SEED-BC-005 — 3 HOI_DAP cùng lĩnh vực để test rounding 33.33%
- **Entity**: HOI_DAP
- **State**: 1 DA_TRA_LOI + 2 CHO_TRA_LOI cùng 1 lĩnh vực
- **Số lượng**: chính xác 3 record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cùng kỳ THANG, cùng linh_vuc_id → tỷ lệ trả lời=33.33% chính xác
- **Block TC**: TC-BC-REP-053
- **Acceptance**: API trả ty_le_tra_loi=33.33% và sum % theo lĩnh vực 99.99% hoặc 100% (verify rounding mode)

### SEED-BC-006 — Bản ghi nguồn lớn (10K-30K rows) cho boundary export
- **Entity**: HOI_DAP / VU_VIEC / HO_SO_CHI_TRA (bất kỳ entity export-able)
- **State**: bất kỳ trạng thái đã duyệt
- **Số lượng**: 10,000 rows (boundary BR-DATA-06) + thêm 1 row tới 10,001 + bộ ~30,000 rows cho progress toast
- **Role binding**: cb_nv_tw_01 scope Toàn quốc
- **Ràng buộc**: BR-DATA-06 cap 10K (BR formal §6) vs TPL inline 50K (đang mâu thuẫn — SPEC-CLARIFY-BC-01)
- **Block TC**: TC-BC-REP-055, TC-BC-EXP-004, TC-BC-EXP-005, TC-BC-EXP-013, TC-BC-EXP-023
- **Acceptance**: Export XLSX/PDF → file cắt đúng cap + WRN-RPT-01 trigger; pagination 250 rows verify hành vi load

### SEED-BC-007 — VU_VIEC qua kênh DVC
- **Entity**: VU_VIEC
- **State**: TIEP_NHAN trong kỳ THANG hiện tại
- **Số lượng**: ≥3 VV kênh_tiep_nhan=DVC (môi trường hiện chỉ có Trực tiếp/Điện thoại)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: kenh_tiep_nhan enum DVC/HE_THONG_KHAC/TRUC_TIEP/BUU_CHINH/DIEN_THOAI
- **Block TC**: TC-BC-SM-02b
- **Acceptance**: Filter kênh=DVC → chỉ trả VV qua DVC

### SEED-BC-008 — KE_HOACH_DG có ≥2 đợt + đợt soft-deleted + dữ liệu lượt đánh giá
- **Entity**: KE_HOACH_DG + DOT_DANH_GIA + LUOT_DANH_GIA
- **State**: KE_HOACH_DG active với ≥2 đợt "Q1/2026" + "Q2/2026" active + ≥1 đợt is_deleted=1; ≥3 VV được đánh giá
- **Số lượng**: ≥1 kế hoạch + 2 đợt active + 1 đợt soft-deleted + ≥3 lượt đánh giá
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BR-DATA-01 đợt soft-deleted KHÔNG hiện dropdown; ≥4 tiêu chí để render Radar chart
- **Block TC**: TC-BC-SM-09c, TC-BC-SM-09b, TC-BC-CHART-004
- **Acceptance**: Dropdown đợt hiện 2 entry active (không có soft-deleted); filter Q1 trả 1 đợt; Radar chart render khi tongLuotDanhGia>0

### SEED-BC-009 — Khóa học KH001 có ≥10 HV với kết quả kiểm tra
- **Entity**: KHOA_HOC + HOC_VIEN + KET_QUA_KIEM_TRA
- **State**: KH KET_THUC trong kỳ QUY với điểm kiểm tra của ≥10 HV
- **Số lượng**: ≥2 KH (mã KH001 + KH002) mỗi KH ≥10 HV có điểm
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: khoa_hoc.ma="KH001"; HV liên kết qua FK; KQ kiểm tra ≥10 record/KH
- **Block TC**: TC-BC-SM-10b
- **Acceptance**: Filter khóa học=KH001 → API trả 1 entry trong theo_khoa_hoc[]

### SEED-BC-010 — HO_SO_CHI_TRA + CT_HTPLDN có lĩnh vực phân loại
- **Entity**: HO_SO_CHI_TRA + CT_HTPLDN
- **State**: HSCT DA_THANH_TOAN trong kỳ NAM với linh_vuc_id ≠ null; CT_HTPLDN với linh_vuc_id ≠ null
- **Số lượng**: HSCT ≥5 với mix ≥3 lĩnh vực; CT ≥3 với mix ≥3 lĩnh vực
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: linh_vuc_id NOT NULL (hiện env có linhVucId=null) FK DANH_MUC.LINH_VUC_PL
- **Block TC**: TC-BC-SM-17, TC-BC-SM-22
- **Acceptance**: BC chi phí/CT theo lĩnh vực → data[] hiện ≥3 entry lĩnh vực thực (không phải "Không xác định")

### SEED-BC-011 — Đơn vị có tên 200+ ký tự
- **Entity**: DON_VI (BN hoặc ĐP)
- **State**: trạng thái HOAT_DONG
- **Số lượng**: 1 don_vi với ten dài chính xác ≥200 ký tự
- **Role binding**: cb_nv_tw_01 (admin tạo)
- **Ràng buộc**: cột ten DON_VI cho phép ≥200 ký tự; verify không vỡ UI dropdown
- **Block TC**: TC-BC-SM-XC-09
- **Acceptance**: Dropdown đơn vị hiện tên truncate với ellipsis "..." + tooltip hover full tên

### SEED-BC-012 — VU_VIEC DANG_HO_TRO seed thêm giữa 2 lần Xem
- **Entity**: VU_VIEC
- **State**: DANG_HO_TRO (snapshot mới tạo sau Xem lần 1)
- **Số lượng**: 1 VV mới được seed giữa 2 lần Xem cách 2 phút
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: VV phải nằm trong scope cb_nv_tw_01 (Toàn quốc) để được tính
- **Block TC**: TC-BC-SM-03c
- **Acceptance**: Lần 2 [Xem] BC FR-IX-03 → tổng tăng +1 so với lần 1 (verify snapshot realtime)

---

## 2. Biểu mẫu (FR-09)

### SEED-BM-001 — 105 THU_MUC_BIEU_MAU TW có ≥1 BM cho batch publish boundary
- **Entity**: THU_MUC_BIEU_MAU + BIEU_MAU (FK)
- **State**: trang_thai=NHAP, mỗi TM có ≥1 BM (NHAP)
- **Số lượng**: ≥105 TM cùng don_vi_id=TW
- **Role binding**: cb_nv_tw_01 (TW) tạo / sở hữu
- **Ràng buộc**: don_vi_id=TW, is_deleted=0, mỗi TM có ≥1 BM (cho điều kiện BR-BM-05). Tên unique trong đơn vị.
- **Block TC**: TC-BM-307 (Batch công khai hàng loạt boundary 100, BR-EC-19)
- **Acceptance**: ?don_vi_id=TW&trang_thai=NHAP → ≥105 record; mỗi TM ≥1 BM con (verify qua join hoặc count endpoint).

### SEED-BM-002 — 1 BIEU_MAU re-seed cho TC-BM-401 (đã bị xóa bởi TC-BM-406)
- **Entity**: BIEU_MAU
- **State**: trang_thai=NHAP, cong_khai=0, is_deleted=0
- **Số lượng**: ≥1 BM thuộc TM "HĐ LĐ"
- **Role binding**: cb_nv_tw_01 (TW) tạo
- **Ràng buộc**: thu_muc_id=TM "HĐ LĐ", ten_bieu_mau unique trong TM, file `.docx` ≤20MB, ClamAV SACH.
- **Block TC**: TC-BM-401b (UPDATE BM — đổi tên + replace file)
- **Acceptance**: ?thu_muc_id=HĐ_LĐ&is_deleted=0&trang_thai=NHAP → ≥1 record sau khi re-seed; PATCH endpoint accept.

### SEED-BM-003 — BIEU_MAU dataset cho SM-BIEUMAU 6 transitions
- **Entity**: BIEU_MAU
- **State**: NHAP (mới tạo) + cycle qua CONG_KHAI/AN/XOA
- **Số lượng**: ≥3 BM riêng (mỗi BM 1 transition path) hoặc 1 BM walk 6 cycle
- **Role binding**: cb_nv_tw_01 (TW) sở hữu
- **Ràng buộc**: Thuộc TM TW NHAP, ảnh + mô tả + file cong_khai chuẩn cho Switch ON/OFF, BR-PUBLIC-01.
- **Block TC**: TC-BM-424 (SM-BIEUMAU 6 transitions: NHAP / NHAP→CONG_KHAI / CONG_KHAI→AN / AN→CONG_KHAI / NHAP→XOA / AN→XOA)
- **Acceptance**: Verify cột BIEU_MAU.trang_thai sau mỗi transition khớp expected; SPEC-CLARIFY-BM-19 Switch OFF behavior xác nhận.

### SEED-BM-004 — Đơn vị TW với storage usage = 10GB (đầy quota)
- **Entity**: DON_VI (storage counter) + dummy files chiếm chỗ
- **State**: storage_used >= storage_quota = 10GB
- **Số lượng**: 1 đơn vị TW (cb_nv_tw_01 thuộc) usage = 10GB exact
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: BR-EC-04 quota 10GB/đơn vị. Seed bằng cách insert files tổng dung lượng = 10GB hoặc update storage counter trực tiếp.
- **Block TC**: TC-BM-606 (Storage quota 100% — bulk import reject)
- **Acceptance**: GET /don-vi/{TW.id}/storage trả storage_used=10GB; POST upload BM trả ERR-FILE-01.

### SEED-BM-005 — Account `cb_nv_tw_03` role low-priv không có BIEU_MAU.CRUD
- **Entity**: TAI_KHOAN + VAI_TRO + QUYEN
- **State**: account active, vai_tro KHÔNG include `manage_bieu_mau` / `create_bieu_mau`
- **Số lượng**: 1 account cb_nv_tw_03 (hoặc tương đương) cấp TW
- **Role binding**: bản thân account là test target
- **Ràng buộc**: Permissions = chỉ read_bieu_mau + read_thu_muc_bieu_mau, KHÔNG có create/update/delete/publish/import. Password Secret@123.
- **Block TC**: TC-BM-PERM-004 (CB_NV_TW low-priv không thấy nút [+ Thêm thư mục])
- **Acceptance**: Login cb_nv_tw_03 → SCR-VII-01 toolbar KHÔNG có nút [+ Thêm thư mục]; cột Hành động chỉ [Xem trước].

---

## 3. Chi trả (FR-06)

### SEED-CT-001 — Pool HSCT cho test pagination + sort
- **Entity**: HO_SO_CHI_TRA
- **State**: bất kỳ (mix tất cả 8 state)
- **Số lượng**: ≥100 record (để test pagination >20/trang + sort cột DESC + trang 2)
- **Role binding**: cb_nv_tw_01 (TW thấy toàn quốc)
- **Ràng buộc**: phân bổ ≥20 record/đơn vị tier TW+BN+DP, mix quy mô SIEU_NHO/NHO/VUA, mix so_tien_de_nghi để sort meaningful
- **Block TC**: TC-CT-LIST-005, TC-CT-LIST-009
- **Acceptance**: GET /chi-tra?pageSize=20&page=2 trả ≥20 dòng; sort so_tien_de_nghi DESC giữ qua trang 2

### SEED-CT-002 — HSCT trạng thái CHO_TIEP_NHAN multi-tenant
- **Entity**: HO_SO_CHI_TRA
- **State**: CHO_TIEP_NHAN
- **Số lượng**: ≥6 record (≥2/đơn vị TW, ≥2/AG, ≥2/BG hoặc BNI)
- **Role binding**: cb_nv_tw_01 thấy toàn quốc, cb_nv_dp_01 chỉ AG; DN owner phải có account trong users.csv
- **Ràng buộc**: ngay_tiep_nhan = NOW() khoảng range filter test; ≥1 record có ngày tiếp nhận 30/04/2026 để test SLA + ngày lễ 01/05
- **Block TC**: TC-CT-TIEP-NHAN-001, -002, -003, TC-CT-LIST-010, TC-CT-KT-009, TC-CT-DG-019
- **Acceptance**: GET /chi-tra?trang_thai=CHO_TIEP_NHAN trả ≥6 record; có record mỗi đơn vị TW/AG/BG

### SEED-CT-003 — HSCT trạng thái DANG_KIEM_TRA + biến thể bo_sung_count
- **Entity**: HO_SO_CHI_TRA
- **State**: DANG_KIEM_TRA + YEU_CAU_BO_SUNG
- **Số lượng**: ≥6 DANG_KIEM_TRA (mix bo_sung_count 0/1/2/3) + ≥2 YEU_CAU_BO_SUNG kèm file đính kèm bổ sung
- **Role binding**: cb_nv_tw_01 phụ trách, có file_dinh_kem cho biến thể đã bổ sung
- **Ràng buộc**: ≥1 record bo_sung_count=2 (test highlight đỏ), ≥1 record bo_sung_count=3 (test cap guard), ≥1 record với file XSS payload defense test
- **Block TC**: TC-CT-KT-001..008, -011..015, TC-CT-DG-009, TC-CT-API-002
- **Acceptance**: GET /chi-tra?trang_thai=DANG_KIEM_TRA trả ≥6 record; có ít nhất 1 record từng bo_sung_count 0/1/2/3

### SEED-CT-004 — HSCT trạng thái DANG_DANH_GIA đa quy mô + boundary calc
- **Entity**: HO_SO_CHI_TRA
- **State**: DANG_DANH_GIA
- **Số lượng**: ≥7 record (≥1/quy mô SIEU_NHO + NHO + VUA + boundary trần năm 1đ + phí_tu_van âm corruption + quy_mo NULL + phí=0)
- **Role binding**: cb_nv_tw_01 phụ trách
- **Ràng buộc**: SIEU_NHO phí 2.5M đề nghị 2.5M, NHO phí 10M đề nghị 5M đã hỗ trợ 3M (case AC chuẩn srs-fr-06:419), VUA phí 200M đề nghị 10M đã hỗ trợ 8M, ≥1 record đã hỗ trợ 4.999.999đ (boundary 1đ), ≥1 record phí_tu_van âm và quy_mo NULL (data corruption defense)
- **Block TC**: TC-CT-DG-001..008, -010, -013..018, TC-CT-TD-007
- **Acceptance**: GET /chi-tra?trang_thai=DANG_DANH_GIA trả ≥7 record; phủ 3 quy mô + 3 corruption variant

### SEED-CT-005 — HSCT trạng thái DANG_THAM_DINH + CHO_PHE_DUYET (multi-loop history)
- **Entity**: HO_SO_CHI_TRA + THAM_DINH_HO_SO + PHE_DUYET_CHI_TRA
- **State**: DANG_THAM_DINH (ket_qua=NULL/DAT/KHONG_DAT/CAN_BO_SUNG) + CHO_PHE_DUYET + multi-loop history (đã bị PD trả về)
- **Số lượng**: ≥8 record (≥1 DANG_THAM_DINH chưa thẩm định + ≥1 ket_qua=DAT + ≥1 KHONG_DAT + ≥1 CAN_BO_SUNG + ≥2 CHO_PHE_DUYET cả TW+AG + ≥1 đã trả về 3 lần)
- **Role binding**: cb_nv_tw_01 thẩm định, cb_pd_tw_01/cb_pd_dp_01 phê duyệt
- **Ràng buộc**: ≥1 HSCT AG state CHO_PHE_DUYET (cho permission cross-cấp), ≥1 record multi-loop 3 lần trả về để verify N:1 PHE_DUYET_CHI_TRA
- **Block TC**: TC-CT-TD-001..006, -008..013, TC-CT-TRINH-001, -002, TC-CT-PD-007, -014, TC-CT-API-004, TC-CT-PERM-006, -007
- **Acceptance**: GET /chi-tra?trang_thai=DANG_THAM_DINH trả ≥5 record (cả ket_qua variant); GET CHO_PHE_DUYET trả ≥2 record (TW+AG); ≥1 record có ≥3 PHE_DUYET_CHI_TRA TU_CHOI history

### SEED-CT-006 — HSCT DA_DUYET chưa thanh toán + DA_THANH_TOAN năm trước
- **Entity**: HO_SO_CHI_TRA
- **State**: DA_DUYET (chưa Cập nhật TT) + DA_THANH_TOAN năm 2025 (để test reset trần năm 1/1)
- **Số lượng**: ≥3 DA_DUYET + ≥1 DA_THANH_TOAN năm 2025 + ≥1 DA_THANH_TOAN năm 2025 + HSCT mới 2026 cùng DN (aggregate scope test)
- **Role binding**: cb_nv_tw_01 cập nhật thanh toán
- **Ràng buộc**: DA_DUYET ngay_phe_duyet=05/05/2026 (test TT trước PD), so_tien_duoc_duyet=2.5M; DA_THANH_TOAN 2025 với so_tien_thuc_tra=2M để test BR-CALC-01 aggregate năm
- **Block TC**: TC-CT-TT-006, TC-CT-DG-011, TC-CT-DG-017
- **Acceptance**: GET /chi-tra?trang_thai=DA_DUYET trả ≥3 record chưa thanh toán; có ≥1 cặp HSCT cùng DN khác năm để test aggregate

### SEED-CT-007 — DN account + HSCT owner match (DN chuyên trang)
- **Entity**: DOANH_NGHIEP + TAI_KHOAN_NGUOI_DUNG + HO_SO_CHI_TRA
- **State**: HSCT CHO_TIEP_NHAN + YEU_CAU_BO_SUNG + DANG_KIEM_TRA của DN có account login
- **Số lượng**: ≥3 DN có account (dn_01..03 trong users.csv) làm owner ≥1 HSCT/DN ở mỗi state CHO_TIEP_NHAN + YEU_CAU_BO_SUNG
- **Role binding**: dn_01..03 chuyên trang DN (HS của tôi)
- **Ràng buộc**: Map account dn_01 trong users.csv tới DOANH_NGHIEP_id của ≥1 HSCT; ≥1 HSCT của dn_02 (cho IDOR cross-DN test); DN owner KHÔNG dùng "Cty Hữu Nghị TW" mà dùng DN khớp account
- **Block TC**: TC-CT-RUT-001..004, TC-CT-BS-006, TC-CT-PERM-009, -010
- **Acceptance**: Login dn_01 + GET /chuyen-trang-dn/ho-so-chi-tra trả ≥2 HSCT; force GET HSCT dn_02 → 403/404

---

## 4. Chuyên gia / TVV (FR-04)

### SEED-CGTV-001 — TVV multi-state coverage (CHO_THAM_DINH/DANG_THAM_DINH/TAM_DUNG/YEU_CAU_BO_SUNG/VO_HIEU_HOA/CHO_KICH_HOAT/TU_CHOI)
- **Entity**: TU_VAN_VIEN (HO_SO_TU_VAN_VIEN)
- **State**: CHO_THAM_DINH, DANG_THAM_DINH, TAM_DUNG, YEU_CAU_BO_SUNG, VO_HIEU_HOA, CHO_KICH_HOAT, TU_CHOI
- **Số lượng**: ≥2 record / state (14 total tối thiểu)
- **Role binding**: cb_nv_tw_01 (TW), cb_nv_dp_01 (HN), nht_01 (HN)
- **Ràng buộc**: don_vi_id mix TW/HN/HP; linh_vuc_ids ≥1; version=0 freshly seeded
- **Block TC**: TC-TVV-UI-03, TC-TVV-401, TC-TN-002, TC-TN-003, TC-NL-006, TC-TD-007, TC-TD-014, TC-CK-203, TC-CNTT-004, TC-CNTT-106, TC-CNTT-107
- **Acceptance**: GET /api/v1/tu-van-viens?trangThai=<X> trả ≥2 records cho mỗi state; tab counter SCR-IV-01 hiển thị đúng badge ≥2 per tab

### SEED-CGTV-002 — TVV HOAT_DONG đủ pagination + batch
- **Entity**: TU_VAN_VIEN
- **State**: HOAT_DONG
- **Số lượng**: ≥25 record HOAT_DONG (hiện 14)
- **Role binding**: cb_nv_tw_01, qtht_01
- **Ràng buộc**: ngay_cong_nhan distinct; mix lĩnh vực + đơn vị TW/HN
- **Block TC**: TC-TVV-004, TC-CK-UI-02, TC-CK-201, TC-CK-303
- **Acceptance**: GET list trả total ≥25; Pagination Page 2 có data; Batch checkbox ≥3 row selectable

### SEED-CGTV-003 — TVV HOAT_DONG có VV đính kèm (DANG_XU_LY + HOAN_THANH)
- **Entity**: TU_VAN_VIEN + VU_VIEC + PHAN_CONG junction
- **State**: TVV HOAT_DONG; VV DANG_XU_LY và HOAN_THANH
- **Số lượng**: ≥1 TVV có 1 VV DANG_XU_LY (block delete); ≥1 TVV có ≥5 VV mix HT/DXL
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Junction PHAN_CONG mapping TVV ↔ VV; HOAN_THANH có diem_trung_binh
- **Block TC**: TC-TVV-302, TC-LS-001, TC-LS-002, TC-LS-003
- **Acceptance**: TVV.soVuViecDaXuLy >0; Tab Lịch sử list ≥3 VV; Delete reject ERR-TVV-05

### SEED-CGTV-004 — Bulk TVV >10K rows (warning trigger)
- **Entity**: TU_VAN_VIEN
- **State**: bất kỳ (HOAT_DONG ưu tiên)
- **Số lượng**: ≥10001 record
- **Role binding**: qtht_01
- **Ràng buộc**: Mass-insert via script; không cần data quality cao
- **Block TC**: TC-TIMKIEM-202
- **Acceptance**: Click Xuất Excel → toast WRN-TVV-01 "Export tối đa 10.000 dòng"

### SEED-CGTV-005 — TVV created_at boundary timezone + tie-breaker
- **Entity**: TU_VAN_VIEN
- **State**: HOAT_DONG
- **Số lượng**: ≥5 TVV created cùng giây; ≥1 TVV ngay_cong_nhan 2026-05-08 23:59:00 +0700
- **Role binding**: qtht_01
- **Ràng buộc**: created_at controlled via DB seed (cùng timestamp); timezone UTC+7
- **Block TC**: TC-TIMKIEM-304, TC-TIMKIEM-305
- **Acceptance**: Sort default tie → id DESC; Date filter boundary EXCLUSIVE

### SEED-CGTV-006 — TVV CHO_PHE_DUYET ≥3 TW + ≥3 DP cho batch + cross-cấp
- **Entity**: TU_VAN_VIEN
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥3 TVV TW + ≥3 TVV DP (HN) + ≥1 mixed cấp
- **Role binding**: cb_pd_tw_01, cb_pd_dp_01
- **Ràng buộc**: version=0; full thẩm định DAT từ cb_nv_tw_01/cb_nv_dp_01
- **Block TC**: TC-PD-UI-02, TC-PD-201, TC-PD-202, TC-PD-301, TC-PD-501, TC-PD-502, TC-PD-601, TC-PD-602, TC-PERM-102
- **Acceptance**: Tab "Chờ phê duyệt" badge ≥3 TW + ≥3 DP; Cross-cấp duyệt fail ERR-PD-02

### SEED-CGTV-007 — TO_CHUC_TU_VAN multi-state + TVV liên kết
- **Entity**: TO_CHUC_TU_VAN + TVV_TO_CHUC junction
- **State**: MOI_DANG_KY, CHO_PHE_DUYET (TW+DP+BN), HOAT_DONG (có TVV liên kết), TAM_DUNG, VO_HIEU_HOA, TU_CHOI
- **Số lượng**: ≥2 record / state; ≥1 HOAT_DONG có 2 TVV HOAT_DONG liên kết; ≥1 legacy so_giay_dkhd=NULL
- **Role binding**: cb_nv_tw_01, cb_pd_tw_01, cb_pd_dp_01, cb_pd_bn_01
- **Ràng buộc**: TVV_TO_CHUC junction; so_giay_dkhd + ngay_cap_dkhd bắt buộc trừ legacy
- **Block TC**: TC-CK-101, TC-CK-102, TC-TC-302, TC-TC-502, TC-TC-603, TC-TCPD-UI-01, TC-TCPD-004, TC-TCPD-102, TC-TCPD-103, TC-TCPD-106, TC-TCPD-601, TC-PERM-103, TC-PERM-104
- **Acceptance**: Mỗi state hiển thị ≥2 record qua filter; Delete reject khi có TVV; Cross-cấp duyệt fail ERR-PD-TC-02

### SEED-CGTV-008 — DANH_GIA_SAU_VU_VIEC for round-half-up cross-aggregation
- **Entity**: DANH_GIA_SAU_VU_VIEC + TU_VAN_VIEN
- **State**: TVV HOAT_DONG có VV HOAN_THANH
- **Số lượng**: 3 TVV pattern khác nhau: (a) 2 đánh giá TB 4.45+4.45, (b) 4.55+4.55, (c) 4.65+4.65; +1 TVV chỉ 1 đánh giá 4.3
- **Role binding**: dn_001 chuyên trang (FR-IV-09)
- **Ràng buộc**: VV HOAN_THANH gắn TVV; diem_cm/td/th hợp lệ 1-5
- **Block TC**: TC-CROSS-001, TC-CROSS-101, TC-CROSS-102
- **Acceptance**: TVV.diem_danh_gia_tb = round-half-up AVG (4.5/4.6/4.7/4.3)

### SEED-CGTV-009 — NHT có VV đang phụ trách (guard reject vô hiệu hóa)
- **Entity**: NGUOI_HO_TRO + VU_VIEC junction
- **State**: NHT HOAT_DONG; VV DANG_XU_LY (≥2 phân công NHT)
- **Số lượng**: ≥1 NHT có 2 VV DANG_XU_LY
- **Role binding**: qtht_01
- **Ràng buộc**: Junction NHT ↔ VU_VIEC (phụ trách); soVuViecDangPhuTrach ≥2
- **Block TC**: TC-NHT-102
- **Acceptance**: Action Vô hiệu hóa NHT reject ERR-NHT-04 với count đúng "2 vụ việc"

### SEED-CGTV-010 — Bulk NHT cho pagination
- **Entity**: NGUOI_HO_TRO
- **State**: HOAT_DONG
- **Số lượng**: ≥25 NHT HOAT_DONG
- **Role binding**: qtht_01
- **Ràng buộc**: Mix don_vi (TW/HN/HP) + lĩnh vực
- **Block TC**: TC-NHT-204
- **Acceptance**: Page 1: 20; Page 2: ≥5; pagination footer "1-20 / N"

### SEED-CGTV-011 — TVV soft-deleted record (admin restore)
- **Entity**: TU_VAN_VIEN
- **State**: is_deleted=1
- **Số lượng**: ≥3 TVV soft-deleted
- **Role binding**: qtht_01 (admin)
- **Ràng buộc**: is_deleted=1; deleted_at + deleted_by set
- **Block TC**: TC-TVV-505, TC-TVV-506, TC-TIMKIEM-302
- **Acceptance**: Filter "Đã xóa" hiển thị ≥3 record; Action Khôi phục available cho admin

---

## 5. CT HTPLDN GĐ1 (FR-15 W2.4)

### SEED-CTGD1-001 — Pool >10,000 CT để test cap export Excel
- **Entity**: CHUONG_TRINH_HTPL
- **State**: bất kỳ (mix DU_THAO/DA_DUYET/DANG_THUC_HIEN)
- **Số lượng**: >10,000 record (hoặc env hỗ trợ page_size cao)
- **Role binding**: cb_nv_tw_01 owner để scope thấy đủ
- **Ràng buộc**: BR-DATA-07 cap 10.000 dòng export
- **Block TC**: TC-CT-TK-007
- **Acceptance**: GET `/chuong-trinh-htpl?page_size=20` count ≥10,001 + click Xuất Excel trả file 10,000 dòng + toast WRN-XI-02-XL-01

### SEED-CTGD1-002 — CT DA_DUYET KHÔNG do user test tạo (bypass SoD)
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DA_DUYET
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_02 (khác cb_nv_tw_01), nguoi_phe_duyet=cb_pd_tw_01
- **Ràng buộc**: BR-AUTH-08 cùng đơn vị TW; SoD self-approve không cản
- **Block TC**: TC-LC-001, TC-LC-011b
- **Acceptance**: cb_nv_tw_01 mở chi tiết → nút Kích hoạt hiển thị + PATCH /activate 200

### SEED-CTGD1-003 — CT DA_CONG_BO (đã công bố Cổng PLQG)
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DA_CONG_BO
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_01, la_cong_bo=1
- **Ràng buộc**: ngay_cong_bo=NOW(); cần outbound publish thành công trước
- **Block TC**: TC-LC-002, TC-CB-CT-003
- **Acceptance**: GET DS với filter trang_thai=DA_CONG_BO trả ≥3 record + nút Kích hoạt/Hủy công bố hiển thị

### SEED-CTGD1-004 — CT DANG_THUC_HIEN KHÔNG do user test tạo
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DANG_THUC_HIEN
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_02, đã kích hoạt bởi cb_pd_tw_01
- **Ràng buộc**: BR-AUTH-08 cùng đơn vị TW; chưa có đợt BC nào DANG_LAP_BC
- **Block TC**: TC-LC-004, TC-LC-004b
- **Acceptance**: cb_pd_tw_01/cb_nv_tw_01 mở chi tiết → nút Tạm dừng hiển thị

### SEED-CTGD1-005 — CT TAM_DUNG có ly_do_tam_dung
- **Entity**: CHUONG_TRINH_HTPL
- **State**: TAM_DUNG
- **Số lượng**: ≥3 record
- **Role binding**: nguoi_tao=cb_nv_tw_02, người tạm dừng=cb_pd_tw_01
- **Ràng buộc**: ly_do_tam_dung NOT NULL; trước đó DANG_THUC_HIEN
- **Block TC**: TC-LC-007, TC-LC-004d, TC-LC-007b
- **Acceptance**: GET DS filter trang_thai=TAM_DUNG trả ≥3 + nút Tiếp tục hiển thị

### SEED-CTGD1-006 — CT DANG_THUC_HIEN + đợt BC trạng thái ≠ DA_TONG_HOP
- **Entity**: CHUONG_TRINH_HTPL + DOT_BAO_CAO
- **State**: CT=DANG_THUC_HIEN, đợt BC=CHO_DUYET_KQ (hoặc DANG_LAP_BC)
- **Số lượng**: 1 CT + ≥1 đợt BC chưa tổng hợp
- **Role binding**: nguoi_tao CT khác user test; CB_PD ở same đơn vị
- **Ràng buộc**: Đợt BC FK CT, han_nop chưa qua hoặc đã qua, trạng thái ngăn hoàn thành
- **Block TC**: TC-LC-010
- **Acceptance**: PATCH /complete trên CT trả error ERR-XI-01-HT-03

### SEED-CTGD1-007 — CT DU_THAO thiếu trường bắt buộc doi_tuong
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DU_THAO
- **Số lượng**: ≥1 record
- **Role binding**: nguoi_tao=cb_nv_tw_01
- **Ràng buộc**: doi_tuong=NULL/empty; các field khác đầy đủ
- **Block TC**: TC-TR-CT-004
- **Acceptance**: PATCH /submit trả error "Vui lòng nhập đầy đủ thông tin bắt buộc" + KHÔNG transition

### SEED-CTGD1-008 — CT DA_DUYET tại cấp ĐP (Sở TP AG) + CT DA_DUYET TW không-mine
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DA_DUYET
- **Số lượng**: ≥3 record ĐP (Sở TP AG) + ≥3 record TW không-mine
- **Role binding**: nguoi_tao_dp=cb_nv_dp_01, nguoi_tao_tw=cb_nv_tw_02
- **Ràng buộc**: BR-AUTH-08 scope đơn vị; tách CT-ĐP và CT-TW
- **Block TC**: TC-CB-CT-001, TC-CB-CT-006
- **Acceptance**: cb_nv_tw_01 mở CT-TW không-mine → nút Công bố hiện; cb_nv_bn_01 deep-link CT-ĐP → 403

### SEED-CTGD1-009 — Mock Cổng PLQG outbound API (5xx + race condition)
- **Entity**: External API mock (FR-XII-15)
- **State**: configurable response (5xx/timeout/200)
- **Số lượng**: 1 mock service
- **Role binding**: Cấu hình qua admin/QTHT
- **Ràng buộc**: Đáp ứng publish/unpublish endpoint Cổng PLQG; toggle fail-mode
- **Block TC**: TC-CB-CT-002, TC-CB-CT-008
- **Acceptance**: PATCH /publish thấy outbound call qua MCP list_network_requests + có thể force 5xx response

### SEED-CTGD1-010 — Pool ≥25 đợt BC trong 1 CT
- **Entity**: DOT_BAO_CAO
- **State**: mix (TAO_DOT/DANG_LAP_BC/CHO_DUYET_KQ/DA_TONG_HOP)
- **Số lượng**: ≥25 record cho 1 CT DANG_THUC_HIEN
- **Role binding**: FK CT do cb_nv_tw_01 quản lý
- **Ràng buộc**: BR-DATA-07 phân trang 20/page; ma_dot auto-format
- **Block TC**: TC-DOT-BC-004
- **Acceptance**: Tab Đợt báo cáo CT-TH09 hiện phân trang 2 trang (20+5)

### SEED-CTGD1-011 — CT DU_THAO/DA_DUYET/HUY (state ≠ DANG_THUC_HIEN/HOAN_THANH) để test guard tạo đợt
- **Entity**: CHUONG_TRINH_HTPL
- **State**: DU_THAO/DA_DUYET/HUY
- **Số lượng**: ≥1 record mỗi state
- **Role binding**: nguoi_tao=cb_nv_tw_01
- **Ràng buộc**: Đảm bảo state ngăn tạo đợt BC
- **Block TC**: TC-DOT-BC-005
- **Acceptance**: Tab Đợt báo cáo → nút Tạo đợt mới ẩn; force POST → ERR-XI-05a-01

### SEED-CTGD1-012 — CT DANG_THUC_HIEN có sẵn đợt SO_BO_6_THANG (test trùng kỳ)
- **Entity**: CHUONG_TRINH_HTPL + DOT_BAO_CAO
- **State**: CT=DANG_THUC_HIEN, đợt=TAO_DOT ky=SO_BO_6_THANG
- **Số lượng**: 1 CT + 1 đợt sẵn range 2026-01-01..2026-06-30
- **Role binding**: nguoi_tao=cb_nv_tw_01
- **Ràng buộc**: ky_bao_cao=SO_BO_6_THANG, không is_deleted
- **Block TC**: TC-DOT-BC-007
- **Acceptance**: POST /dot-bao-cao cùng ky+range → ERR-XI-05a-02 "Đã tồn tại đợt báo cáo cho kỳ này"

### SEED-CTGD1-013 — CT HOAN_THANH đã đóng đầy đủ đợt BC cũ
- **Entity**: CHUONG_TRINH_HTPL
- **State**: HOAN_THANH
- **Số lượng**: ≥1 record
- **Role binding**: nguoi_tao=cb_nv_tw_01, người hoàn thành=cb_pd_tw_01
- **Ràng buộc**: ngay_hoan_thanh NOT NULL; tất cả đợt BC con đã DA_TONG_HOP
- **Block TC**: TC-DOT-BC-009
- **Acceptance**: Tab Đợt báo cáo CT-HT01 hiện nút Tạo đợt mới + POST /dot-bao-cao 200

---

## 6. CT HTPLDN GĐ2 (FR-15 W5.1)

### SEED-CTGD2-001 — CT TAM_DUNG có đợt BC TAO_DOT
- **Entity**: CHUONG_TRINH_HTPL + DOT_BAO_CAO
- **State**: CT.trang_thai=TAM_DUNG có ≥1 DOT_BAO_CAO ở trang_thai=TAO_DOT (đợt tạo trước khi CT tạm dừng)
- **Số lượng**: 1 CT TAM_DUNG + 1 đợt BC TAO_DOT linked
- **Role binding**: cb_nv_tw_01 (TW) login drill-down
- **Ràng buộc**: Đợt BC TAO_DOT chưa transition; CT từng DANG_THUC_HIEN rồi chuyển TAM_DUNG
- **Block TC**: TC-LBC-013
- **Acceptance**: GET /chuong-trinhs?trangThai=TAM_DUNG ≥1 + nested có đợt BC TAO_DOT

### SEED-CTGD2-002 — Đợt BC MAU_21B
- **Entity**: DOT_BAO_CAO
- **State**: trang_thai=DANG_LAP_BC, bieuMauSuDung=MAU_21B
- **Số lượng**: ≥1 đợt riêng (KHÔNG ghi đè DOT-1-2 MAU_21A)
- **Role binding**: cb_nv_dp_01 (Sở TP AG) hoặc cb_nv_tw_01
- **Ràng buộc**: CT đang DANG_THUC_HIEN, kỳ + tu/den_ngay hợp lệ
- **Block TC**: TC-BC-002
- **Acceptance**: GET /dot-bao-caos?bieuMauSuDung=MAU_21B ≥1

### SEED-CTGD2-003 — Đợt BC CA_HAI
- **Entity**: DOT_BAO_CAO
- **State**: trang_thai=DANG_LAP_BC, bieuMauSuDung=CA_HAI
- **Số lượng**: ≥1 đợt
- **Role binding**: cb_nv_tw_01 login
- **Ràng buộc**: Đợt tạo mới với cả 2 schema 21a + 21b render
- **Block TC**: TC-BC-003
- **Acceptance**: GET /dot-bao-caos?bieuMauSuDung=CA_HAI ≥1

### SEED-CTGD2-004 — Cascade VV HOAN_THANH + Chi trả DA_DUYET cùng kỳ
- **Entity**: VU_VIEC + CHI_TRA (cross-module W3.2 + W4.2)
- **State**: ≥3 VV HOAN_THANH + ≥2 CHI_TRA DA_DUYET cùng kỳ với đợt BC test
- **Số lượng**: 3 VV + 2 CHI_TRA
- **Role binding**: cb_nv_tw_01 mở form gợi ý số liệu
- **Ràng buộc**: Cùng don_vi + cùng kỳ tu/den_ngay đợt BC; mapping cột BR-XI chưa rõ
- **Block TC**: TC-BC-005
- **Acceptance**: GET /bao-cao có trường gợi ý auto-fill từ VV/CHI_TRA count + SUM

### SEED-CTGD2-005 — Đợt DANG_LAP_BC + BC soLieuTongHop=null
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL
- **State**: Đợt DANG_LAP_BC, BC tạo via /start nhưng chưa PATCH soLieuTongHop
- **Số lượng**: ≥1 đợt mới riêng (không reuse DOT-1-2)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BC.so_lieu_tong_hop=null/empty, KHÔNG có /submit-bc lần nào
- **Block TC**: TC-BC-010, TC-TPD-010
- **Acceptance**: GET /bao-cao-cts/{id} → soLieuTongHop=null + dotBaoCao.trangThai=DANG_LAP_BC

### SEED-CTGD2-006 — Đợt CHO_DUYET_KQ + BC CHO_PHE_DUYET (TW)
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL
- **State**: Đợt CHO_DUYET_KQ, BC CHO_PHE_DUYET; CB NV TW đã trình
- **Số lượng**: ≥2 đợt riêng (1 cho TC-BC-011, 1 cho test reject TC-PD-BC-003/011)
- **Role binding**: cb_nv_tw_01 trình, cb_pd_tw_01 sắp duyệt
- **Ràng buộc**: BC đầy đủ so_lieu/nhan_xet, chưa duyệt/từ chối
- **Block TC**: TC-BC-011, TC-PD-BC-003, TC-PD-BC-011
- **Acceptance**: GET /dot-bao-caos?trangThai=CHO_DUYET_KQ ≥2

### SEED-CTGD2-007 — Đợt ĐP CHO_DUYET_KQ (cross-đơn vị)
- **Entity**: DOT_BAO_CAO ĐP
- **State**: 1 đợt Sở TP AG CHO_DUYET_KQ + 1 đợt khác đơn vị test cross-tenant
- **Số lượng**: 2 đợt ĐP (Sở TP AG + Sở TP BG) CHO_DUYET_KQ
- **Role binding**: cb_nv_dp_01 (AG) trình; cb_pd_tw_01 + cb_pd_dp_02 (BG) test deny
- **Ràng buộc**: don_vi_id khác nhau; cấp ĐP
- **Block TC**: TC-PD-BC-012, TC-PD-BC-013
- **Acceptance**: GET /dot-bao-caos?cap=DP&trangThai=CHO_DUYET_KQ ≥2 (2 don_vi_id khác nhau)

### SEED-CTGD2-008 — Đợt ĐP DA_DUYET_KQ end-to-end
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL ĐP
- **State**: Đợt DA_DUYET_KQ (BC DA_DUYET), daGuiTw=false, sẵn sàng [Gửi lên TW]
- **Số lượng**: ≥2 đợt ĐP (Sở TP AG) DA_DUYET_KQ
- **Role binding**: cb_nv_dp_01 trình, cb_pd_dp_01 duyệt, cb_nv_dp_01 Gửi TW
- **Ràng buộc**: Đủ chuỗi DANG_LAP_BC → CHO_DUYET_KQ → DA_DUYET_KQ
- **Block TC**: TC-GTW-001, TC-GTW-012, TC-GTW-014
- **Acceptance**: GET /dot-bao-caos?cap=DP&trangThai=DA_DUYET_KQ&daGuiTw=false ≥2

### SEED-CTGD2-009 — Đợt BN DA_DUYET_KQ + CHO_DUYET_KQ
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL BN
- **State**: 1 đợt BN DA_DUYET_KQ (cho Gửi TW) + 1 đợt BN CHO_DUYET_KQ (cho approve BN)
- **Số lượng**: 2 đợt BN (Bộ KH&ĐT) khác state
- **Role binding**: cb_nv_bn_01 trình, cb_pd_bn_01 + cb_pd_bn_03 duyệt
- **Ràng buộc**: cap=BN cùng đơn vị Bộ KH&ĐT
- **Block TC**: TC-GTW-003, TC-PERM-016
- **Acceptance**: GET /dot-bao-caos?cap=BN trả ≥2 state distinct

### SEED-CTGD2-010 — ≥25 BC ĐP/BN DA_GUI_TW cùng kỳ chưa tổng hợp
- **Entity**: DOT_BAO_CAO + BAO_CAO_CT_HTPL
- **State**: daGuiTw=true, đợt DA_GUI_TW (chưa DA_TONG_HOP), cùng kỳ SO_BO_NAM 2026
- **Số lượng**: ≥25 BC từ multiple đơn vị BN+ĐP (mix Sở TP AG/BG + Bộ KH&ĐT)
- **Role binding**: cb_nv_tw_01 (TW) tổng hợp
- **Ràng buộc**: Cùng kỳ; KHÔNG đã DA_TONG_HOP; SUM cột số liệu có giá trị
- **Block TC**: TC-TH-001, TC-TH-002, TC-TH-003, TC-TH-014, TC-TH-016
- **Acceptance**: GET /dot-bao-caos/tong-hop?daGuiTw=true&kyBaoCao=SO_BO_NAM ≥25

### SEED-CTGD2-011 — BC tổng hợp TONG_HOP_TW đã lưu
- **Entity**: BAO_CAO_CT_HTPL (loai=TONG_HOP_TW)
- **State**: Đã tổng hợp từ ≥2 BC, đã PATCH số liệu auto-SUM, lưu thành công
- **Số lượng**: ≥1 BC tổng hợp DA_DUYET hoặc DU_THAO
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: Source là SEED-CTGD2-010; có /tong-hop POST 200 trước đó
- **Block TC**: TC-TH-005, TC-TH-006
- **Acceptance**: GET /bao-cao-ct/tong-hop/{id} 200 + export?format=xlsx|docx 200

---

## 7. Đánh giá HQ (FR-08)

### SEED-DG-001 — Pagination 20+ đợt KH-DG
- **Entity**: KE_HOACH_DANH_GIA
- **State**: LAP_KE_HOACH
- **Số lượng**: ≥25 đợt (env hiện chỉ 3)
- **Role binding**: cb_nv_tw_01 (TW), don_vi_id=TW
- **Ràng buộc**: tu_ngay/den_ngay rải kỳ; tan_suat ∈ {SO_BO_6_THANG, TRON_NAM}; ten_dot unique
- **Block TC**: TC-DG-KH-018
- **Acceptance**: list `/danh-gia/ke-hoach/danh-sach?page=2` trả ≥5 record trang 2

### SEED-DG-002 — Đợt KH-DG state HOAN_THANH
- **Entity**: KE_HOACH_DANH_GIA
- **State**: HOAN_THANH (sau B5 phê duyệt BC)
- **Số lượng**: ≥1 đợt
- **Role binding**: cb_nv_tw_01 lập, cb_pd_tw_01 duyệt
- **Ràng buộc**: cascade flow đầy đủ LAP_KE_HOACH → PHAN_CONG → CHO_DUYET_PC → THUC_HIEN → BAO_CAO → CHO_PHE_DUYET → HOAN_THANH
- **Block TC**: TC-DG-KH-025
- **Acceptance**: filter ?trang_thai=HOAN_THANH trả ≥1 record; nút [Hủy đợt] ẩn

### SEED-DG-003 — Tiêu chí đánh giá tổng 100%
- **Entity**: TIEU_CHI_DANH_GIA (4 dòng/đợt)
- **State**: KICH_HOAT thuộc đợt LAP_KE_HOACH
- **Số lượng**: 4 tiêu chí cho ≥1 đợt KH-DG (40+30+20+10=100%)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: SUM trong_so=100%; mỗi tiêu chí có ten_tieu_chi/diem_toi_da>0/thu_tu
- **Block TC**: TC-DG-TC-002, TC-DG-TC-003
- **Acceptance**: Tab Tiêu chí hiển thị banner "Tổng trọng số: 100%" màu xanh

### SEED-DG-004 — Đợt KH-DG state THUC_HIEN + 18 VV HOAN_THANH
- **Entity**: KE_HOACH_DANH_GIA + VU_VIEC_DANH_GIA + 4 TIEU_CHI 100%
- **State**: THUC_HIEN (sau duyệt PC)
- **Số lượng**: ≥1 đợt THUC_HIEN kỳ 2026-01-01..2026-06-30 + 18 VV HOAN_THANH scope TW trong kỳ; thêm 1 đợt kỳ 2027 không có VV
- **Role binding**: cb_nv_tw_01 lập, cg_01 TRUONG_NHOM (+ cg_05 OUTSIDE phân công)
- **Ràng buộc**: VV.don_vi_id=TW; ngay_hoan_thanh ∈ kỳ; phân công ≥1 TRUONG_NHOM; tiêu chí 100%
- **Block TC**: TC-DG-DG-001..029, TC-DG-BC-026, TC-DG-PERM-015
- **Acceptance**: Tab Thực hiện multi-select trả 18 VV; bảng chấm rỗng KPI 0/0

### SEED-DG-005 — Đợt KH-DG state BAO_CAO + CHO_PHE_DUYET
- **Entity**: KE_HOACH_DANH_GIA + KET_QUA_DANH_GIA full
- **State**: BAO_CAO (sau Hoàn tất chấm) + 1 đợt CHO_PHE_DUYET (sau Trình BC)
- **Số lượng**: ≥1 đợt mỗi state; 5 VV chấm điểm đầy đủ
- **Role binding**: cb_nv_tw_01 lập + chấm; cb_pd_tw_01 chờ duyệt
- **Ràng buộc**: KQ chấm đủ 5/5 VV; nhan_xet/diem tổng calculated; kp_hoat_dong_khac/kp_xa_hoi_hoa nhập
- **Block TC**: TC-DG-BC-001..032 (chain), TC-DG-NK-004
- **Acceptance**: Tab Báo cáo show 13 cột TT17; nút [Trình duyệt BC] + [Phê duyệt BC] visible đúng state

### SEED-DG-006 — Đợt KH-DG state HOAN_THANH + scope BKH read
- **Entity**: KE_HOACH_DANH_GIA + BAO_CAO_DANH_GIA
- **State**: HOAN_THANH + 1 đợt HUY
- **Số lượng**: ≥2 đợt HOAN_THANH (1 scope BKH cho cb_nv_bn_01 read; 1 user lập); 1 đợt HUY scope BKH
- **Role binding**: cb_nv_tw_01 lập, cb_pd_tw_01 duyệt cuối, cb_nv_bn_01 (BKH) = cơ quan được ĐG
- **Ràng buộc**: co_quan_duoc_danh_gia_id=BKH; full flow cascade; mau_bao_cao=MAU_21A
- **Block TC**: TC-DG-NK-001..008, TC-DG-BC-012/013/023, TC-DG-PERM-016
- **Acceptance**: cb_nv_bn_01 mở danh sách thấy đợt; tab BC read-only; export XLSX/DOCX OK

### SEED-DG-007 — Seed phức hợp 13 cột TT17 BC
- **Entity**: KE_HOACH_TAP_HUAN (2) + HOI_NGHI (1) + VU_VIEC (3 UBND + 2 TV) + HO_SO_CHI_TRA (5)
- **State**: tất cả state cuối hợp lệ (HOAN_THANH/DA_THANH_TOAN) trong kỳ đợt
- **Số lượng**: 2 KH tập huấn, 1 hội nghị, 3 VV UBND, 2 VV TV, 5 HSCT DA_THANH_TOAN
- **Role binding**: cb_nv_tw_01 lập (don_vi_id=TW)
- **Ràng buộc**: thời gian record ∈ kỳ đợt 2026-01-01..2026-06-30; scope TW; cross-module FR-04/FR-06
- **Block TC**: TC-DG-BC-030
- **Acceptance**: Tab BC auto-fill cột 2..13 match seed (TVV active count, KH count, HS count...)

---

## 8. Đào tạo (FR-03)

### SEED-DT-001 — KH năm CHO_DUYET cấp TW
- **Entity**: KE_HOACH_DAO_TAO
- **State**: CHO_DUYET
- **Số lượng**: ≥2 record
- **Role binding**: cb_nv_tw_01 tạo, cb_pd_tw_01 duyệt
- **Ràng buộc**: don_vi cấp TW, ten_ke_hoach ≠ empty
- **Block TC**: TC-KH-NAM-S-019
- **Acceptance**: GET /ke-hoach-dao-taos?trang_thai=CHO_DUYET ≥2

### SEED-DT-002 — CTĐT DU_THAO + soft-delete cascade
- **Entity**: CHUONG_TRINH_DAO_TAO
- **State**: DU_THAO (≥1 chưa có KH con); DU_THAO có 2 KH con đều is_deleted=1
- **Số lượng**: 2 record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: TW01, lĩnh vực DAN_SU
- **Block TC**: TC-CTDT-X-020, TC-XUAT-N-011
- **Acceptance**: GET CTĐT DU_THAO ≥2 + 1 record có cascade soft-deleted KH

### SEED-DT-003 — Dataset CTĐT >10000 record
- **Entity**: CHUONG_TRINH_DAO_TAO
- **State**: any
- **Số lượng**: >10000 record
- **Role binding**: cb_nv_tw_01 export
- **Ràng buộc**: cùng năm/đơn vị để filter trả >10k
- **Block TC**: TC-CTDT-N-026
- **Acceptance**: GET CTĐT count >10000, POST /export trả cap warning

### SEED-DT-004 — Đề xuất đào tạo trạng thái MOI
- **Entity**: DE_XUAT_DAO_TAO
- **State**: MOI ≥3 + DA_TIEP_NHAN ≥1 + DA_THUC_HIEN ≥1
- **Số lượng**: ≥5 record
- **Role binding**: dn_01/nht_01 tạo (nguồn DN/NHT)
- **Ràng buộc**: don_vi_id_dich=TW, lĩnh vực DAN_SU
- **Block TC**: TC-DEXUAT-H-004, TC-DEXUAT-E-016
- **Acceptance**: GET /de-xuat?trang_thai=MOI ≥3

### SEED-DT-005 — Đề xuất DA_TIEP_NHAN sẵn ghép KH năm
- **Entity**: DE_XUAT_DAO_TAO
- **State**: DA_TIEP_NHAN
- **Số lượng**: ≥1
- **Role binding**: cb_nv_tw_01 tiếp nhận
- **Ràng buộc**: KH năm "KH-2026-001" DA_DUYET sẵn
- **Block TC**: TC-DEXUAT-H-013
- **Acceptance**: GET đề xuất DA_TIEP_NHAN ≥1 + KH năm DA_DUYET ≥1

### SEED-DT-006 — KH DANG_DIEN_RA + 5 HV + 6 buổi học
- **Entity**: KHOA_HOC + DANG_KY_DAO_TAO + LICH_HOC
- **State**: KH DANG_DIEN_RA, DK DA_DUYET, buổi học 6 ngày
- **Số lượng**: 1 KH + 5 HV + 6 buổi
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: hình thức TRUC_TIEP, GV đã gắn
- **Block TC**: TC-LICH-H-004, TC-KQ-H-001/002/E-004, TC-DK-H-004, TC-KQ-S-004
- **Acceptance**: GET KH state DANG_DIEN_RA + nested 5 DK + 6 lịch học

### SEED-DT-007 — KH DANG_DIEN_RA 0 buổi học
- **Entity**: KHOA_HOC
- **State**: DANG_DIEN_RA
- **Số lượng**: 1 record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: chưa có LICH_HOC nào
- **Block TC**: TC-LICH-H-005
- **Acceptance**: GET KH-EMPTY DANG_DIEN_RA + lich-hoc empty

### SEED-DT-008 — KH DA_CONG_KHAI chưa bắt đầu
- **Entity**: KHOA_HOC
- **State**: DA_CONG_KHAI
- **Số lượng**: ≥1
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ngay_bat_dau > NOW()
- **Block TC**: TC-LICH-H-008, TC-KH-S-021
- **Acceptance**: GET KH DA_CONG_KHAI ngay_bd tương lai

### SEED-DT-009 — Buổi học chi tiết để CRUD
- **Entity**: LICH_HOC
- **State**: active, KH DANG_DIEN_RA
- **Số lượng**: ≥3 buổi, ≥1 có điểm danh
- **Role binding**: cb_nv_tw_01, GV-001
- **Ràng buộc**: cùng GV để test overlap
- **Block TC**: TC-LICH-H-009/012/N-019
- **Acceptance**: GET nested lich-hoc ≥3, 1 buổi có KET_QUA_HOC_TAP

### SEED-DT-010 — KH DA_KET_THUC đủ/thiếu điểm
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP
- **State**: KH DA_KET_THUC, 3 variants (đầy đủ / thiếu điểm danh / thiếu điểm KT)
- **Số lượng**: 3 KH × 5 HV
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cấp TW, đã qua DANG_DIEN_RA
- **Block TC**: TC-LICH-H-010, TC-KH-S-022, TC-KQ-H-004..H-007/S-001..S-003/N-001..N-004/E-001..E-003/N-007
- **Acceptance**: GET 3 KH DA_KET_THUC + nested KQ 3 variant

### SEED-DT-011 — KH DA_DUYET có ≥5 HV DA_DUYET
- **Entity**: KHOA_HOC + DANG_KY_DAO_TAO
- **State**: KH DA_DUYET, DK 5 DA_DUYET
- **Số lượng**: 1 KH + 5 DK
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: cấp TW
- **Block TC**: TC-KH-N-016, TC-DK-E-002
- **Acceptance**: GET KH DA_DUYET với nested DK count=5 DA_DUYET

### SEED-DT-012 — KH CHO_DUYET_KQ + 4 DAT 1 KHONG_DAT
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP
- **State**: KH CHO_DUYET_KQ
- **Số lượng**: ≥3 KH (1 cho approve, 1 cho reject, 1 đã reject)
- **Role binding**: cb_nv_tw_01 + cb_pd_tw_01
- **Ràng buộc**: cấp TW, mix xếp loại 4 DAT + 1 KHONG_DAT
- **Block TC**: TC-KH-S-024/S-025, TC-KQ-N-003, TC-CB-001/H-001..H-003/H-005/N-002..N-004/E-002/E-003
- **Acceptance**: GET 3 KH CHO_DUYET_KQ với xếp loại đầy đủ

### SEED-DT-013 — Đăng ký DK đa trạng thái
- **Entity**: DANG_KY_DAO_TAO
- **State**: CHO_DUYET ≥1, DA_DUYET ≥1, TU_CHOI ≥1
- **Số lượng**: ≥5 DK/KH
- **Role binding**: dn_01 cử HV
- **Ràng buộc**: KH-TW-DDR-001 DANG_DIEN_RA
- **Block TC**: TC-DK-002/H-006/H-007/N-002/N-004
- **Acceptance**: GET ?trang_thai=CHO_DUYET ≥1, =DA_DUYET ≥1, =TU_CHOI ≥1

### SEED-DT-014 — File mẫu Excel + file upload vật lý
- **Entity**: file fixture (Excel + PDF + PPTX)
- **State**: N/A
- **Số lượng**: 6 file mẫu (Excel HV import / Excel KQ import / Excel sai format / PDF 19.5MB / PDF >20MB / xlsx fake-loại-PDF)
- **Role binding**: cb_nv_tw_01 upload
- **Ràng buộc**: filename Unicode + 0 byte + boundary 20MB
- **Block TC**: TC-DK-H-005, TC-KQ-H-003/N-005/N-006/E-008, TC-BG-007/008/012/019/020/028/030/031
- **Acceptance**: file vật lý tồn tại trên fixture path, ≥1 file mỗi loại

### SEED-DT-015 — KH DA_CONG_KHAI slot full
- **Entity**: KHOA_HOC + DANG_KY_DAO_TAO
- **State**: KH DA_CONG_KHAI, so_luong_toi_da=20, 20 DK DA_DUYET
- **Số lượng**: 1 KH + 20 DK
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: slot full, mở đăng ký
- **Block TC**: TC-DK-N-001
- **Acceptance**: KH có so_hv_dang_ky=20 = so_luong_toi_da

### SEED-DT-016 — KH DA_DUYET chưa công khai
- **Entity**: KHOA_HOC
- **State**: DA_DUYET, la_cong_khai=false
- **Số lượng**: ≥1
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: chưa publish
- **Block TC**: TC-DK-N-003
- **Acceptance**: GET KH DA_DUYET không la_cong_khai=true

### SEED-DT-017 — KH HOAN_THANH có 10 HV + CN
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP + CHUNG_NHAN
- **State**: HOAN_THANH
- **Số lượng**: 1 KH + 10 HV (8 DAT + 2 KHONG_DAT) + 8 CN
- **Role binding**: cb_nv_tw_01 + cb_pd_tw_01 duyệt
- **Ràng buộc**: cấp TW, file PDF CN sẵn
- **Block TC**: TC-KQ-002/003, TC-CB-003/H-006/N-004
- **Acceptance**: GET KH HOAN_THANH + 10 HV mix + 8 CN PDF link

### SEED-DT-018 — KH mass CHO_DUYET_KQ ≥50 HV
- **Entity**: KHOA_HOC + KET_QUA_HOC_TAP
- **State**: CHO_DUYET_KQ
- **Số lượng**: 1 KH + 50 HV (+ 1 KH 100 HV boundary)
- **Role binding**: cb_pd_tw_01 duyệt
- **Ràng buộc**: tất cả xếp loại DAT
- **Block TC**: TC-CB-H-004, TC-CB-E-001
- **Acceptance**: GET KH-LARGE 50 HV + KH-MASS 100 HV

### SEED-DT-019 — BAI_GIANG mix loại + cong_khai
- **Entity**: BAI_GIANG
- **State**: active
- **Số lượng**: ≥8 record (SLIDE/PDF/VIDEO mix, 4 cong_khai=true + 4 false)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ≥1 BG orphan, ≥1 đang dùng trong KH DU_THAO
- **Block TC**: TC-BG-002/003/004/011/013/014/015/016/017/018
- **Acceptance**: GET BG cover 3 loại + 2 cong_khai value + 1 orphan

### SEED-DT-020 — NGAN_HANG_CAU_HOI ≥30 mix
- **Entity**: NGAN_HANG_CAU_HOI
- **State**: NHAP + CONG_KHAI mix
- **Số lượng**: ≥30 record (cover 3 loại × 3 muc_do × 2 LV)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ≥5 NHCH CONG_KHAI cùng LV+muc_do để test NGAU_NHIEN
- **Block TC**: TC-NHCH-001/002/003/007, TC-DEKT-003/004/005, TC-NHCH-016
- **Acceptance**: GET NHCH count ≥30, filter ?linh_vuc=DAN_SU&muc_do=KHO ≥5

### SEED-DT-021 — DE_KIEM_TRA + DE_CAU_HOI mix state
- **Entity**: DE_KIEM_TRA + DE_CAU_HOI + DE_BAI_GIANG
- **State**: NHAP ≥3 + DA_PHAN_PHOI ≥2
- **Số lượng**: ≥5 đề
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: DEKT-001 có 5 NHCH; DEKT DA_PHAN_PHOI map KH+BG
- **Block TC**: TC-DEKT-002, TC-NHCH-008/010, TC-DEKT-006..011, TC-DEKT-013
- **Acceptance**: GET 5 đề mix state + nested DE_CAU_HOI tồn tại

### SEED-DT-022 — GIANG_VIEN mix + lịch sử + link TVV
- **Entity**: GIANG_VIEN + GV_LINH_VUC + (FR-04) TU_VAN_VIEN + LICH_HOC
- **State**: GV DANG_HOAT_DONG mix, TVV active/TAM_DUNG/VO_HIEU_HOA
- **Số lượng**: ≥6 GV (3 manual + 3 link TVV), 6 TVV mix state, ≥3 KH gắn GV
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: GV-002 đã dạy 3 KH; GV-006 đang dạy 2 KH DANG_DIEN_RA
- **Block TC**: TC-GV-002/004/006/007/011/012
- **Acceptance**: GET GV ≥6, TVV active ≥3, KH-GV junction ≥3

---

## 9. Dashboard (FR-01)

### SEED-DASH-001 — KPI-03 chú thích "Tính đến" 3 dạng kỳ
- **Entity**: VU_VIEC 5 enum sống (DA_TIEP_NHAN/DANG_KIEM_TRA/YEU_CAU_BO_SUNG/DA_PHAN_CONG/DANG_XU_LY)
- **State**: ≥1 VV mỗi enum tại boundary 3 kỳ (hiện tại / 2025-06-30 / 2025-12-31)
- **Số lượng**: ≥3 VV/state ≥9 record
- **Role binding**: cb_nv_tw_01 (TW scope)
- **Ràng buộc**: VV thuộc TW + cấp con per BR-AUTH-04
- **Block TC**: TC-DASH-024
- **Acceptance**: KPI-03 render 3 chú thích khác nhau theo 3 kỳ

### SEED-DASH-002 — Audit log snapshot kỳ trước
- **Entity**: AUDIT_LOG_KPI snapshot
- **State**: Có snapshot boundary cuối kỳ trước (tháng 3/2026) cho KPI-02/06/UC9
- **Số lượng**: ≥1 snapshot/KPI, KPI-02 kỳ này=10/kỳ trước=8, KPI-06 kỳ này=2/kỳ trước=4
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Year-Month boundary đúng theo SRS line 783-789
- **Block TC**: TC-DASH-017, 039, 043, 093, 171
- **Acceptance**: Trend hiển thị TANG/GIAM + % chính xác

### SEED-DASH-003 — VV transition giữa 2 kỳ
- **Entity**: VU_VIEC
- **State**: VV X transition DANG_XU_LY → HOAN_THANH tại 2026-03-15
- **Số lượng**: 1 VV với audit transition record
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ngay_hoan_thanh = 2026-03-15
- **Block TC**: TC-DASH-020
- **Acceptance**: KPI-03 ảnh chụp tháng 2 đếm VV X, kỳ hiện tại không đếm

### SEED-DASH-004 — Data lớn verify number format vi-VN
- **Entity**: HOI_DAP + VU_VIEC
- **State**: KPI-01=12345, KPI-02=1234567 active
- **Số lượng**: 12345 HD MOI + 1234567 VV
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Thuộc TW scope per BR-AUTH-04
- **Block TC**: TC-DASH-026
- **Acceptance**: UI render "12.345" + "1,2 triệu" + tooltip "1.234.567"

### SEED-DASH-005 — TVV 9 trạng thái pool
- **Entity**: TU_VAN_VIEN
- **State**: 9 trạng thái (DANG_HOAT_DONG=5 + 8 trạng thái loại trừ mỗi loại ≥1)
- **Số lượng**: ≥1 TVV/trạng thái, 5 DANG_HOAT_DONG thuộc DP
- **Role binding**: cb_nv_tw_01 (default L1='DP', L2='Tất cả ĐP')
- **Ràng buộc**: Pool thuộc DP scope, có audit transition DANG_HOAT_DONG→TAM_DUNG cho TC-DASH-045
- **Block TC**: TC-DASH-032, 045
- **Acceptance**: KPI-07 = 5; sau transition tick 60s = 4

### SEED-DASH-006 — Khóa học transition + boundary
- **Entity**: KHOA_HOC
- **State**: ≥3 KH DANG_DIEN_RA TW + KH A `ngay_ket_thuc=2026-03-31 23:59` + KH B `ngay_ket_thuc=2026-04-01 00:00` + KH X transition tháng 3-4 + AG 3 DA_KET_THUC vs BG 5
- **Số lượng**: ≥10 KH total
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG/BG)
- **Ràng buộc**: BR-AUTH-08 enforce theo đơn vị
- **Block TC**: TC-DASH-034, 046, 048, 217, 228, 229
- **Acceptance**: Drill-down URL + boundary tháng + AC#2 đếm đúng

### SEED-DASH-007 — TVV multi-BN/multi-ĐP
- **Entity**: TU_VAN_VIEN
- **State**: 4 TVV DANG_HOAT_DONG BN (BTC+BKH), ĐP X 4 TVV, BKH 6 TVV, BTC 4 TVV, ≥2 TVV BKH active
- **Số lượng**: ≥30 TVV total
- **Role binding**: cb_nv_tw_01 + cb_nv_bn_01 (BKH)
- **Ràng buộc**: Multi-tenant scope BR-AUTH-08
- **Block TC**: TC-DASH-037, 047, 218, 219, 230
- **Acceptance**: KPI-07 đếm theo L1/L2 + locked user thấy đúng BN

### SEED-DASH-008 — Cross-unit VV multi-role
- **Entity**: VU_VIEC
- **State**: AG 5 VV + BG 8 VV + BKH 3 VV + BTC 5 VV + TW có BN1=3, BN2=2, ĐP1=5, ĐP2=4
- **Số lượng**: ≥35 VV total
- **Role binding**: cb_nv_dp_01 (AG) + cb_nv_dp_02 (BG) + cb_nv_bn_01 (BKH) + cb_nv_tw_01
- **Ràng buộc**: BR-AUTH-08 isolate + BR-AUTH-04 cha thấy con + có 2 TVV AG vs 5 BG
- **Block TC**: TC-DASH-038, 042, 195, 196, 197, 198
- **Acceptance**: Cross-unit query = 0 + KPI đếm đúng scope

### SEED-DASH-009 — Chart đánh giá UC8 trái
- **Entity**: KQ_DANH_GIA
- **State**: 5 ĐP có điểm TB (A=80.5, B=72.3, C=65.1, D, E) + 4 BN data đánh giá + ĐP X 7 ngày tháng 4 + ĐP X 12 tháng năm 2025 + cỡ mẫu 42 + ĐP X N=8 (<10) + 30+ ĐP cho scroll + AG 4 tháng locked
- **Số lượng**: ≥80 record đánh giá
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG)
- **Ràng buộc**: Phân bố theo ngày + theo tháng + ≥1 cỡ mẫu nhỏ
- **Block TC**: TC-DASH-050, 051, 052, 053, 055, 056, 058, 059, 068, 072, 074, 075, 077, 079, 220, 221
- **Acceptance**: 2 biểu đồ render đúng axis + sort DESC + caption + tooltip mẫu nhỏ

### SEED-DASH-010 — Chart SLA UC8 phải BR-SLA-05
- **Entity**: VU_VIEC HT/quá hạn
- **State**: ĐP A 8 HT đúng/10 mẫu (8 HT + 2 quá hạn) + ĐP X kịch bản 1/2/3 BR-SLA-05 (100%/80%/62.5%) + AG 5 vụ HT (0 đánh giá) + ĐP Y N=7 + ĐP Y mẫu số=0
- **Số lượng**: ≥30 VV HT đa scenario
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01
- **Ràng buộc**: BR-SLA-05 mẫu số = HT + đang xử lý quá hạn
- **Block TC**: TC-DASH-054, 057, 060, 061, 062, 069, 073, 078
- **Acceptance**: Biểu đồ phải render tỷ lệ chính xác per BR-SLA-05

### SEED-DASH-011 — Đào tạo UC9 donut
- **Entity**: HOC_VIEN có diem_kiem_tra
- **State**: 50 HV 40 Đạt + 30 HV 5 GIOI/10 KHA/8 TB/2 DAT/5 KHONG_DAT + 5 HV điểm 8.5/7.0/6.5/9.0/5.5 + BN1 30HV/24 Đạt + BN2 20HV/15 Đạt + AG 25HV/20 Đạt điểm 7.0 + AG 0 HV tháng 4 + kỳ trước=0 kỳ này=10 (8 Đạt) + 20 HV 100% Đạt + 15 HV 0% + 3 HV điểm 0/10/5 + ĐP X 25HV
- **Số lượng**: ≥150 HV có điểm
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG)
- **Ràng buộc**: HV có diem_kiem_tra in range 0-10 + 2 HV NULL điểm (SPEC-CLARIFY-DASH-01)
- **Block TC**: TC-DASH-082, 083, 086, 087, 090, 094, 095, 096, 097, 098, 222
- **Acceptance**: Donut + ty_le_dat + diem_tb + sample_size + caption đúng

### SEED-DASH-012 — KPI-S-01 vụ qua YEU_CAU_BO_SUNG
- **Entity**: VU_VIEC HT với audit transitions
- **State**: 100 HT trong kỳ, 30 từng qua YEU_CAU_BO_SUNG + VV X qua YEU_CAU_BO_SUNG 3 lần tổng 10 HT + AG 5 HT/1 qua BS + 10 HT 0 BS + 5 HT 5 đều qua BS
- **Số lượng**: ≥120 VV HT đa audit
- **Role binding**: cb_nv_tw_01 + cb_nv_dp_01 (AG/BG)
- **Ràng buộc**: Audit transitions trace từng lượt YEU_CAU_BO_SUNG
- **Block TC**: TC-DASH-100, 101, 105, 117, 118
- **Acceptance**: KPI-S-01 = % chính xác per BR-AUTH-08

### SEED-DASH-013 — KPI-S-02 ngày làm việc + ngày lễ
- **Entity**: VU_VIEC HT + cấu hình ngày lễ
- **State**: VV tiếp nhận T2 05/01 HT T2 12/01/2026 (5 ngày) + 1 vụ có ngày lễ giữa (4 ngày) + 3 vụ HT ngày làm việc 5/7/8 + VV T6 02/01 HT T2 05/01 (1 ngày cuối tuần không đếm) + VV 31/03 (T2) HT 02/04 (T4) (2 ngày cross-month)
- **Số lượng**: ≥6 VV HT với audit ngày làm việc + 1 cấu hình ngày lễ 2026
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: BR-CALC-03 trừ ngày lễ + cuối tuần
- **Block TC**: TC-DASH-102, 103, 104, 116, 119
- **Acceptance**: KPI-S-02 ngày làm việc đóng góp chính xác

---

## 10. Hỏi đáp (FR-02)

### SEED-HD-001 — HD state MOI throwaway
- **Entity**: HOI_DAP
- **State**: MOI
- **Số lượng**: ≥3 records throwaway (chưa có PHAN_HOI)
- **Role binding**: cb_nv_tw_01 (TW), cb_nv_dp_01 (Sở TP AG)
- **Ràng buộc**: noi_dung ≥10 ký, linh_vuc_id NOT NULL, kenh ∈ {DVC/CONG_PLQG/TRUC_TIEP/HE_THONG_KHAC}
- **Block TC**: TC-HD-004, TC-HD-236
- **Acceptance**: GET /hoi-dap?trang_thai=MOI&don_vi_id=TW returns ≥3

### SEED-HD-002 — HD bulk dataset TW
- **Entity**: HOI_DAP
- **State**: mixed (MOI/TIEP_NHAN/DANG_XU_LY)
- **Số lượng**: ≥50 records (cho export pagination); ≥150 records (cho page_size=100 test)
- **Role binding**: cb_nv_tw_01 (TW scope)
- **Ràng buộc**: don_vi_id=TW, không cần PHAN_HOI cascade
- **Block TC**: TC-HD-006, TC-HDTK-202
- **Acceptance**: GET /hoi-dap?don_vi_id=TW returns ≥50 (≥150 for pagination)

### SEED-HD-003 — HD state DA_DUYET
- **Entity**: HOI_DAP
- **State**: DA_DUYET
- **Số lượng**: ≥3 records cùng cấp TW + ≥2 records cùng cấp ĐP
- **Role binding**: cb_nv_tw_01 / cb_nv_dp_01
- **Ràng buộc**: có PHAN_HOI hợp lệ + ngay_duyet NOT NULL + nguoi_duyet_id NOT NULL
- **Block TC**: TC-HD-103
- **Acceptance**: GET /hoi-dap?trang_thai=DA_DUYET returns ≥5

### SEED-HD-004 — HD state CONG_KHAI
- **Entity**: HOI_DAP
- **State**: CONG_KHAI
- **Số lượng**: ≥2 records TW + ≥1 record ĐP
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ngay_cong_khai NOT NULL, mo_ta_cong_khai filled
- **Block TC**: TC-HD-104
- **Acceptance**: GET /hoi-dap?trang_thai=CONG_KHAI returns ≥3

### SEED-HD-005 — HD bulk >10K cho export WRN
- **Entity**: HOI_DAP
- **State**: mixed
- **Số lượng**: ≥12,000 records scope TW
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: don_vi_id=TW, mix nhiều linh_vuc
- **Block TC**: TC-HD-105
- **Acceptance**: GET /hoi-dap?don_vi_id=TW count >10K

### SEED-HD-006 — HD batch xóa same state same đơn vị
- **Entity**: HOI_DAP
- **State**: MOI / TIEP_NHAN
- **Số lượng**: ≥5 records MOI + ≥3 records DA_DUYET (cho batch mix)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: cùng don_vi_id, có version field cho concurrent test
- **Block TC**: TC-HD-220, TC-HD-221, TC-HD-222
- **Acceptance**: ≥5 MOI + ≥2 DA_DUYET cùng don_vi_id TW

### SEED-HD-007 — DOANH_NGHIEP soft-deleted
- **Entity**: DOANH_NGHIEP
- **State**: is_deleted=1
- **Số lượng**: ≥1 record DN-VOHIEU
- **Role binding**: qtht_01 seed
- **Ràng buộc**: existing HD đã FK trỏ DN-VOHIEU (data cũ)
- **Block TC**: TC-HD-230
- **Acceptance**: GET /doanh-nghiep?is_deleted=true returns ≥1

### SEED-HD-008 — HD TVN_BRIDGE escalate
- **Entity**: HOI_DAP
- **State**: TIEP_NHAN/DANG_XU_LY
- **Số lượng**: ≥2 records
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: kenh_tiep_nhan=TVN_BRIDGE, tu_van_nhanh_goc_id NOT NULL
- **Block TC**: TC-HDTK-003
- **Acceptance**: GET /hoi-dap?kenh=TVN_BRIDGE returns ≥2

### SEED-HD-009 — HD state HOAN_THANH dataset
- **Entity**: HOI_DAP
- **State**: HOAN_THANH
- **Số lượng**: ≥5 records TW + ≥1 record AG (cross-tenant test)
- **Role binding**: cb_nv_tw_01 / cb_nv_dp_01
- **Ràng buộc**: AUDIT_LOG cascade ≥3 entries/record
- **Block TC**: TC-HDTK-020/021/022, TC-PD-060, TC-PD-070, TC-PD-073
- **Acceptance**: GET /hoi-dap?trang_thai=HOAN_THANH returns ≥6

### SEED-HD-010 — DM_NGAY_LE + deadline strategic
- **Entity**: DM_NGAY_LE
- **State**: KICH_HOAT
- **Số lượng**: ≥10 records (30/4, 1/5, 2/9, Tết, lễ VN khác 2026)
- **Role binding**: qtht_01 seed via UC ngày lễ
- **Ràng buộc**: ngay (date), ten, mo_ta; HD seed TIEP_NHAN với ngay_tiep_nhan strategic (Thứ 7, trước lễ)
- **Block TC**: TC-TN-200, TC-TN-201
- **Acceptance**: GET /dm-ngay-le returns ≥10 năm 2026

### SEED-HD-011 — HD deadline quá hạn QUA_HAN_NGHIEM_TRONG
- **Entity**: HOI_DAP
- **State**: TIEP_NHAN/DANG_XU_LY
- **Số lượng**: 1 deadline +5 ngày + 1 hôm nay + 1 quá 3 ngày + 1 quá 200%
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: deadline cũ strategic, muc_do_canh_bao tự tính sau SLA scan
- **Block TC**: TC-DXL-204, TC-DXL-210
- **Acceptance**: Cột "Còn N ngày" hiển thị 4 mức BINH_THUONG/SAP_HET/QUA_HAN/QUA_HAN_NGHIEM_TRONG

### SEED-HD-012 — TVV workload non-zero
- **Entity**: TU_VAN_VIEN
- **State**: HOAT_DONG
- **Số lượng**: ≥3 TVV cùng linh_vuc Dân sự với workload mix (2/2/5/15)
- **Role binding**: qtht_01 seed
- **Ràng buộc**: linh_vuc_chuyen_mon=Dân sự, ho_ten ASC alphabetical (An/Bình/Châu), workload đếm từ HD active
- **Block TC**: TC-PC-003, TC-PC-106
- **Acceptance**: GET /tu-van-vien?linh_vuc=Dân sự returns mix workload≥3

### SEED-HD-013 — HD DANG_XU_LY phân công cũ
- **Entity**: HOI_DAP
- **State**: DANG_XU_LY
- **Số lượng**: ≥1 record với nguoi_phan_cong_id=TVV-001
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: nguoi_phan_cong_id NOT NULL, audit log có entry PHAN_CONG
- **Block TC**: TC-PC-004
- **Acceptance**: GET /hoi-dap?trang_thai=DANG_XU_LY&nguoi_phan_cong=TVV-001 returns ≥1

### SEED-HD-014 — TO_CHUC_TU_VAN + TVV mapping
- **Entity**: TO_CHUC_TU_VAN, TU_VAN_VIEN
- **State**: HOAT_DONG (TC-A,TC-B) + TAM_DUNG (TC-XYZ)
- **Số lượng**: 2 TC HOAT_DONG (TC-A 3 TVV, TC-B 2 TVV) + 1 TC TAM_DUNG
- **Role binding**: qtht_01 seed
- **Ràng buộc**: linh_vuc match Doanh nghiệp, TVV.to_chuc_chinh_id FK chính xác
- **Block TC**: TC-PC-010, TC-PC-011, TC-PC-102
- **Acceptance**: GET /to-chuc-tu-van?linh_vuc=Doanh-nghiep returns ≥2 + TVV count đúng

### SEED-HD-015 — TVV trang_thai=VO_HIEU_HOA
- **Entity**: TU_VAN_VIEN
- **State**: VO_HIEU_HOA
- **Số lượng**: ≥1 TVV-VOHIEU + 1 TVV-Z với to_chuc_chinh_id NULL (data corruption)
- **Role binding**: qtht_01 seed
- **Ràng buộc**: trang_thai VO_HIEU_HOA, có history HOAT_DONG cũ
- **Block TC**: TC-PC-100, TC-PC-208
- **Acceptance**: GET /tu-van-vien?trang_thai=VO_HIEU_HOA returns ≥1

### SEED-HD-016 — MAU_PHAN_HOI dataset Mô hình B
- **Entity**: MAU_PHAN_HOI
- **State**: KICH_HOAT
- **Số lượng**: 3 mẫu TW_QUOC_GIA + 2 mẫu DP_RIENG (Sở TP AG) + 1 mẫu DP_RIENG (Sở TP BG) + 1 mẫu BN_RIENG
- **Role binding**: qtht_01 seed qua FR-10 QTHT MH-10.7
- **Ràng buộc**: linh_vuc=Đất đai, noi_dung filled, so_lan_su_dung default 0
- **Block TC**: TC-PH-007, TC-PH-008
- **Acceptance**: GET /mau-phan-hoi?linh_vuc=Dat-dai returns ≥7

### SEED-HD-017 — HD state CHO_PHE_DUYET dataset
- **Entity**: HOI_DAP + PHAN_HOI
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥5 records TW + ≥3 record ĐP + ≥101 records cho batch >100 test + ≥1 BN
- **Role binding**: cb_nv_tw_01 / cb_nv_dp_01 / cb_pd_bn_01
- **Ràng buộc**: PHAN_HOI có ngay_tra_loi NOT NULL, ngay_chuyen_pd NOT NULL
- **Block TC**: TC-PH-101, TC-PD-001..013, TC-PD-040..043, TC-PD-076
- **Acceptance**: GET /hoi-dap?trang_thai=CHO_PHE_DUYET&don_vi_cap=TW returns ≥5

### SEED-HD-018 — HD state DA_DUYET + mock Cổng PLQG
- **Entity**: HOI_DAP + Cổng PLQG mock
- **State**: DA_DUYET
- **Số lượng**: ≥3 TW + ≥2 ĐP + 1 DA_DUYET ngay_duyet=6 tháng trước
- **Role binding**: cb_pd_tw_01 / cb_pd_dp_01
- **Ràng buộc**: ngay_duyet NOT NULL, mock API Cổng PLQG configurable (OK/503/timeout)
- **Block TC**: TC-PD-020/021/024..027, TC-PD-030/032/033, TC-PD-050/051/052, TC-PD-064/069/070/071/072/075
- **Acceptance**: GET /hoi-dap?trang_thai=DA_DUYET returns ≥5 + mock API endpoint ready

### SEED-HD-019 — HD state CONG_KHAI + mock API gỡ
- **Entity**: HOI_DAP + Cổng PLQG mock
- **State**: CONG_KHAI
- **Số lượng**: ≥2 records TW + ≥1 ĐP
- **Role binding**: cb_pd_tw_01 / cb_pd_dp_01
- **Ràng buộc**: ngay_cong_khai NOT NULL, idempotency key tracked
- **Block TC**: TC-PD-022/023, TC-PD-031, TC-PD-069
- **Acceptance**: GET /hoi-dap?trang_thai=CONG_KHAI returns ≥3 + mock gỡ API ready

---

## 11. Hợp đồng TV (FR-14)

### SEED-HDTV-001 — HĐ ngắn hạn KT ≤ NOW+30d (highlight đỏ)
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: 2 (1 có KT ≤ NOW+15d, 1 có KT NOW+45d làm control)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: thoi_han_ket_thuc tính từ ngày hiện tại, tvv_id hợp lệ HOAT_DONG
- **Block TC**: TC-HDTV-021
- **Acceptance**: List view cột "Thời hạn KT" hiện ô đỏ cho HĐ ngắn hạn

### SEED-HDTV-002 — HĐ liên kết VV bị soft-delete (cascade test)
- **Entity**: HOP_DONG_TU_VAN + VU_VIEC + HD_VV junction
- **State**: HĐ DANG_THUC_HIEN, VV is_deleted=1
- **Số lượng**: 1 HĐ link 1 VV soft-deleted
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Junction tồn tại trước khi VV soft-delete (BR-DATA-01)
- **Block TC**: TC-LVV-022
- **Acceptance**: Accordion VV trên HĐ không hiển thị VV soft-deleted

### SEED-HDTV-003 — HĐ ngày đa dạng cho date filter test
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: ≥4 HĐ với thoi_han_bat_dau spread (2026-06, 2026-08, 2026-10, 2026-12)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Khác range để verify lọc theo thoi_han_bat_dau / ngay_ky
- **Block TC**: TC-HDTK-003
- **Acceptance**: Filter range trả về subset đúng số HĐ trong range

### SEED-HDTV-004 — HĐ có audit log unlink VV
- **Entity**: HOP_DONG_TU_VAN + HD_VV junction + audit_log
- **State**: HĐ DANG_THUC_HIEN, junction DELETE
- **Số lượng**: 1 HĐ đã có lịch sử link → unlink VV
- **Role binding**: cb_nv_tw_01 thao tác unlink
- **Ràng buộc**: Audit_log entry unlink phải có timestamp + user
- **Block TC**: TC-LVV-021
- **Acceptance**: Accordion "Nhật ký" hiển thị entry unlink VV (phụ thuộc dev fix BUG-AUDIT-001)

### SEED-HDTV-005 — HĐ ≥21 record TW cho pagination boundary
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: ≥21 record (env chỉ 6)
- **Role binding**: cb_nv_tw_01 (TW)
- **Ràng buộc**: don_vi_id=TW, mã HĐ unique theo BR-DATA-04
- **Block TC**: TC-HDTK-022
- **Acceptance**: Trang 1 = 20 row, trang 2 = ≥1 row, total count chính xác

### SEED-HDTV-006 — HĐ tên Unicode dấu tiếng Việt
- **Entity**: HOP_DONG_TU_VAN
- **State**: DANG_THUC_HIEN
- **Số lượng**: 1 HĐ tên có dấu (vd "Tư vấn Đại Học Bách Khoa")
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: ten_hop_dong chứa ký tự Unicode UTF-8 có dấu
- **Block TC**: TC-HDTK-025
- **Acceptance**: Search "Bách" trả match, search "Bach" không dấu verify collation rule

---

## 12. QTHT (FR-10)

### SEED-QTHT-001 — DM LV-PL seed mass + variant attribute
- **Entity**: DANH_MUC (loai_dm=LINH_VUC_PL)
- **State**: HOAT_DONG + VO_HIEU_HOA (mix)
- **Số lượng**: ≥150 record (test pagination 20/50/100), trong đó ≥21 cho page 2, ≥3 record cùng thu_tu=5 (sort secondary), ≥1 record mo_ta >100 ký tự (truncate)
- **Role binding**: qtht_01 (READ + CRUD), don_vi_id=NULL (DM hệ thống BR-AUTH-08 ngoại lệ)
- **Ràng buộc**: enum whitelist LINH_VUC_PL (THUE/LAO_DONG/...) — phụ thuộc BUG-DM-001 fix trước
- **Block TC**: TC-LV-002 (page 2), TC-LV-003 (truncate), TC-LV-005 (size 100), TC-LV-006 (sort), TC-LV-EDGE-001/002/003/007/008
- **Acceptance**: GET ?page=2&size=20 trả 21+ record + GET ?size=100 cap 100 + sort ten ASC secondary deterministic

### SEED-QTHT-002 — DM Loại tài khoản đủ 11 record per spec
- **Entity**: DANH_MUC (loai_dm=LOAI_TAI_KHOAN)
- **State**: HOAT_DONG
- **Số lượng**: 11 record (env hiện 6) — bổ sung 5 record theo spec UC111 line 591
- **Role binding**: qtht_01
- **Ràng buộc**: enum hợp lệ (QTHT/CB_NV/CB_PD/TVV/CG/NHT/DN...)
- **Block TC**: TC-LTK-001 (data deviation note)
- **Acceptance**: List render 11 record match spec

### SEED-QTHT-003 — DM Chương trình HT (UC101) cần seed sau khi fix BUG-DM-006
- **Entity**: DANH_MUC (loai_dm=CHUONG_TRINH_HT)
- **State**: HOAT_DONG (env hiện empty)
- **Số lượng**: ≥3 record với ngay_bat_dau + ngay_ket_thuc + don_vi_chu_tri đầy đủ
- **Role binding**: qtht_01
- **Ràng buộc**: don_vi_chu_tri FK đến DON_VI tồn tại
- **Block TC**: TC-CT-SM-001..005, TC-CT-001..010 + EDGE-001 (sau khi fix BUG-DM-006 modal)
- **Acceptance**: List render record với 3 cột date+don_vi visible

### SEED-QTHT-004 — TK TAM_KHOA seed cho test tab + reset password guard
- **Entity**: TAI_KHOAN
- **State**: TAM_KHOA
- **Số lượng**: ≥2 TK (1 do auto 5-fail-attempt + 1 do manual lock qtht)
- **Role binding**: qtht_01 (manage), assign vai trò bất kỳ
- **Ràng buộc**: so_lan_dang_nhap_sai ≥5 hoặc trang_thai=TAM_KHOA manual
- **Block TC**: TC-TK-102 (tab Tạm khóa empty), TC-PWD-121 (reset reject)
- **Acceptance**: Tab Tạm khóa counter ≥1 + filter trả TK badge đỏ

### SEED-QTHT-005 — TK lifecycle states (5 trạng thái + 7 SM transitions)
- **Entity**: TAI_KHOAN + TAI_KHOAN_VAI_TRO junction
- **State**: 5 trạng thái: CHO_KICH_HOAT / CHO_PHAN_QUYEN / HOAT_DONG / TAM_KHOA / VO_HIEU_HOA
- **Số lượng**: ≥3 record/state — đủ cho 7 SM transition test (T1..T12 trong SM-TAIKHOAN)
- **Role binding**: qtht_01 (manage all transitions)
- **Ràng buộc**: cần clock-mock 7 ngày (auto disable) + 30 phút (auto unlock) + token vĩnh viễn
- **Block TC**: TC-TK-130..142 (SM-T1..T12)
- **Acceptance**: Mỗi state có TK render trong tab tương ứng + transition button hiện đúng affordance

### SEED-QTHT-006 — TK CHO_PHAN_QUYEN từ DN self-reg flow
- **Entity**: TAI_KHOAN + DOANH_NGHIEP
- **State**: CHO_PHAN_QUYEN (sau khi DN self-reg + click kích hoạt mail + đặt MK, vai_tro=NULL chưa gán)
- **Số lượng**: ≥3 record CHO_PHAN_QUYEN
- **Role binding**: qtht_01 (approve), DN self-reg (origin)
- **Ràng buộc**: vai_tro_ids=NULL, don_vi_id assign sau approve
- **Block TC**: TC-TK-106 verified + TC-TK-V31-02 + TC-PWD-105
- **Acceptance**: Tab CHO_PHAN_QUYEN counter ≥3 + filter trả TK badge xanh dương

### SEED-QTHT-007 — TK VO_HIEU_HOA cho reset password guard
- **Entity**: TAI_KHOAN
- **State**: VO_HIEU_HOA (manual disable hoặc auto T12 expired)
- **Số lượng**: ≥1 TK
- **Role binding**: qtht_01 (manage)
- **Ràng buộc**: trang_thai=VO_HIEU_HOA, email valid
- **Block TC**: TC-PWD-122 (reset reject ERR-PWD-02)
- **Acceptance**: Submit reset email → toast ERROR "Tài khoản đã bị khóa hoặc vô hiệu hóa"

### SEED-QTHT-008 — DM Cơ quan ĐV cây 2-tầng đầy đủ (UC103 — phụ thuộc dev fix BUG-DM-009 trước)
- **Entity**: DON_VI
- **State**: HOAT_DONG (mix với TAM_DUNG cho test edge)
- **Số lượng**: 1 TW root + 18 BN + 63 DP (≥82 node tổng) — spec line 1475
- **Role binding**: qtht_01 (manage)
- **Ràng buộc**: cap enum {TW, BN, DP} + don_vi_cha_id FK; BN cha=TW; DP cha=TW (v3.1 2-tầng)
- **Block TC**: TC-CQDV-001..032 + EDGE-001..003 + FILL-001..003 (toàn bộ UC103)
- **Acceptance**: Tree expand đầy đủ + form CRUD với cap field hiện + Thêm con button enabled cho TW

### SEED-QTHT-009 — AUDIT_LOG seed đa-module ≥10K records 90 ngày
- **Entity**: AUDIT_LOG
- **State**: N/A (immutable)
- **Số lượng**: ≥10K record trải 90 ngày + đủ 7 action (CREATE/UPDATE/DELETE/APPROVE/REJECT/LOGIN/LOGOUT) + đa module (DN/VV/TK/VT/DM/...) + đa don_vi (TW/BN/DP)
- **Role binding**: qtht_01 (READ toàn HT — BR-AUTH-08 ngoại lệ)
- **Ràng buộc**: ip_address populated, chi_tiet JSON old/new cho UPDATE
- **Block TC**: TC-NK-101..144 (LIST + filter + export) — phụ thuộc fix mapping ID + report regen
- **Acceptance**: Filter 90 ngày trả ≥10K + export Excel boundary 9999/10000/10001

### SEED-QTHT-010 — TK seed đủ filter UC113 (vai trò + đơn vị + loại + status)
- **Entity**: TAI_KHOAN
- **Số lượng**: ≥22 TK (env hiện 39 nhưng cần variant theo từng filter: ≥3 mỗi vai trò × 11 vai trò; ≥3 mỗi cấp × 3 cấp; ≥3 mỗi loại TK × 3 loại)
- **State**: Mix 5 trạng thái
- **Role binding**: qtht_01 (manage), assign multi-tenant
- **Ràng buộc**: don_vi_id thuộc tree v3.1 + vai_tro junction insert
- **Block TC**: TC-TK-103..114 (search/filter chưa test full flow)
- **Acceptance**: Filter mỗi field trả ≥1 record + combo 3 filter AND

### SEED-QTHT-011 — DM Tiêu chí HQ + CP seed đủ test BR-CALC-04 indicator
- **Entity**: DANH_MUC (loai_dm=TIEU_CHI_DG_HIEU_QUA + TIEU_CHI_DG_CHI_PHI)
- **State**: HOAT_DONG (mix VO_HIEU_HOA cho test disable trigger WRN)
- **Số lượng**: TC-HQ ≥5 record sum=100% + ≥5 record sum=80% (test 2 màu indicator); TC-CP ≥3 record/quy_mo enum
- **Role binding**: qtht_01
- **Ràng buộc**: trong_so 0-100, thang_diem min/max valid, quy_mo enum {SIEU_NHO/NHO/VUA}
- **Block TC**: TC-TCHQ-002 (sum 80% màu đỏ — env hiện 100%), TC-TCCP-002..015 (sau khi fix BUG-DM-008)
- **Acceptance**: Indicator "Tổng trọng số: 80%/100%" render đúng màu + WRN-TC-01 trigger khi sum>100%

---

## 13. Quản lý DN (FR-07)

### SEED-DN-001 — Soft-deleted DN + restore admin tool
- **Entity**: DOANH_NGHIEP (soft-deleted)
- **State**: is_deleted=1
- **Số lượng**: ≥2 DN (1 vừa xóa cho TC-DN-015c/TC-HSPL-008b race + 1 cũ cho TC-DN-309 restore)
- **Role binding**: qtht_01 (admin DELETE) + cb_nv_tw_02 (user B với cached state)
- **Ràng buộc**: Phải có ≥1 junction DOANH_NGHIEP_LINH_VUC active trước soft-delete để verify cascade
- **Block TC**: TC-DN-015c, TC-DN-309, TC-HSPL-008b
- **Acceptance**: 1 DN soft-deleted có ≥2 LV junction trước xóa + 1 DN soft-deleted với MST cố định để test restore reject

### SEED-DN-002 — DN trống chưa có VV/HSPL/HSCT cho Delete + Empty state
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG, 0 VV liên kết, 0 HSPL, 0 HSCT
- **Số lượng**: ≥2 DN test (DN-TW-099 + DN-NEW-SN1)
- **Role binding**: cb_nv_tw_01 (CRUD scope TW)
- **Ràng buộc**: Không có FK reference từ VU_VIEC/HO_SO_*; tạo riêng cho mỗi run test xóa
- **Block TC**: TC-DN-101, TC-LS-004
- **Acceptance**: DN-TW-099 + DN-NEW-SN1 query API trả 0 VV/HSPL/HSCT, có thể click Delete không reject

### SEED-DN-003 — DN có VV active + chi phí cho ERR-DN-03 và KPI SUM
- **Entity**: DOANH_NGHIEP + VU_VIEC
- **State**: VV state DANG_XU_LY hoặc multi-state (LAP_KE_HOACH/DA_PHAN_CONG/...), chi_phi NOT NULL (vd 30M/50M/20M)
- **Số lượng**: 1 DN với ≥3 VV active có chi_phi + 1 DN với ≥21 VV cho pagination
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: VV.doanh_nghiep_id FK match; chi_phi nhập đa dạng để SUM KPI = 100M cụ thể
- **Block TC**: TC-DN-102, TC-LS-003, TC-LS-101
- **Acceptance**: Tab 3 hiển thị KPI Tổng VV = N, KPI tổng chi phí >0, click Xóa DN bị reject ERR-DN-03

### SEED-DN-004 — DN có VV state HOAN_THANH
- **Entity**: DOANH_NGHIEP + VU_VIEC
- **State**: VV.trang_thai = HOAN_THANH (toàn bộ pipeline đã đi qua: LAP_KE_HOACH → DA_PHAN_CONG → DANG_XU_LY → HOAN_THANH)
- **Số lượng**: 1 DN (DN-TW-088) có ≥3 VV HOAN_THANH
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: Phụ thuộc Wave VV (FR-05 W3.2) — env hiện 0 VV HOAN_THANH
- **Block TC**: TC-DN-105, TC-LS-002
- **Acceptance**: Tab 3 DN-TW-088 hiển thị KPI VV hoàn thành ≥3, Delete DN không bị reject

### SEED-DN-005 — Pool DN đa dạng cho filter combine
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG mixed quy_mo (SIEU_NHO/NHO/VUA) × tinh_thanh (≥3 tỉnh: HN/HCM/HP) × linh_vuc (Lao động/Thuế/Thương mại) × ngay_ho_tro (range trải dài Q1-Q2)
- **Số lượng**: ≥3 DN/mỗi quy_mo + ≥2 DN/mỗi tỉnh + 1 DN multi-LV (linh_vuc_ids ≥3)
- **Role binding**: qtht_01 hoặc cb_nv_tw_01
- **Ràng buộc**: DOANH_NGHIEP_LINH_VUC junction ≥1 row/LV; tinh_thanh_id mã GSO 01-63 hợp lệ
- **Block TC**: TC-DN-TK-003, TK-004, TK-005, TK-006, TK-101, TK-102
- **Acceptance**: Filter quy_mo=SIEU_NHO trả ≥3; filter tinh_thanh=01 trả ≥2; filter ngày range trả subset đúng

### SEED-DN-006 — Pool DN khối lượng lớn cho pagination + Export boundary
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG
- **Số lượng**: ≥21 DN (page 2) + ≥101 DN (page size 100) + 9999/10000/10001 DN (Export boundary)
- **Role binding**: qtht_01
- **Ràng buộc**: Đảm bảo updated_at đa dạng để sort DESC; FK tinh_thanh_id hợp lệ
- **Block TC**: TC-DN-TK-202, TK-203, TK-302, TK-304, TK-305, TK-306
- **Acceptance**: Pagination "1/N" với N ≥6 trang; Export 9999 OK, 10001 reject ERR-DN-04

### SEED-DN-007 — Pool HSPL đa dạng cho HSPL CRUD + filter
- **Entity**: HO_SO_PHAP_LY_DN
- **State**: HIEU_LUC + HET_HAN + THU_HOI mixed; loai_ho_so mixed (GIAY_PHEP/HOP_DONG/GIAY_CN/QUYET_DINH/KHAC); ngay_cap khác nhau
- **Số lượng**: ≥3 HSPL/state + ≥3 HSPL/loai trên 1 DN; ≥21 HSPL trên 1 DN (pagination); ≥2 DN có HSPL
- **Role binding**: cb_nv_tw_01 (CRUD HSPL của DN scope TW)
- **Ràng buộc**: doanh_nghiep_id FK match DN seeded; trang_thai default HIEU_LUC khi tạo
- **Block TC**: TC-HSPL-101..105, 201..202, 301..307, 601..602
- **Acceptance**: Tab 2 DN-001 trả ≥3 HSPL; filter loai=GIAY_PHEP trả ≥1; pagination ≥2 trang

### SEED-DN-008 — HSPL có file đính kèm thực tế
- **Entity**: HO_SO_PHAP_LY_DN + FILE_DINH_KEM
- **State**: HSPL HIEU_LUC, có 2 file FILE_DINH_KEM link entity_type=HO_SO_PHAP_LY_DN
- **Số lượng**: 1 HSPL có 2 file (a.pdf 5MB, b.png 1MB)
- **Role binding**: cb_nv_tw_01 (cần unblock BUG-DN-FUNC-008 upload trước)
- **Ràng buộc**: BUG-DN-FUNC-008 phải FIX (UI form thêm field file_dinh_kem) trước khi seed được
- **Block TC**: TC-HSPL-501, TC-HSPL-502
- **Acceptance**: Mở HSPL detail hiển thị 2 file với tên/loại/size; nút Tải download được

### SEED-DN-009 — Pool HSCT đa dạng cho Tab 4
- **Entity**: HO_SO_CHI_TRA + VU_VIEC + DOANH_NGHIEP
- **State**: HSCT mixed state (KHOI_TAO + CHO_PD + DA_DUYET + YC_BO_SUNG); ≥1 HSCT soft-deleted; chi_phi NOT NULL
- **Số lượng**: 1 DN có ≥4 HSCT khác state + 1 DN có ≥21 HSCT (pagination); ≥2 DN có HSCT
- **Role binding**: cb_nv_tw_01 (cross-FR-06 dependency)
- **Ràng buộc**: HSCT.vu_viec_id FK match VV; VV.doanh_nghiep_id FK match DN; soft-deleted is_deleted=1
- **Block TC**: TC-CT-UI-03, CT-001..004, CT-401
- **Acceptance**: Tab 4 DN-001 hiển thị ≥3 row, badge state đa dạng; soft-deleted không hiển thị

### SEED-DN-010 — Multi-role pool cho permission matrix tests
- **Entity**: TAI_KHOAN + DOANH_NGHIEP đa scope
- **State**: Active accounts cho 8 role (qtht/cb_nv_tw/bn/dp + cb_pd_tw/bn/dp + nht + tvv + cg + dn_role) + DN scope TW/BN/HN/HP
- **Số lượng**: Đủ 8 role x 4 scope đơn vị; ≥3 DN/đơn vị
- **Role binding**: All 8 roles per Permission Matrix
- **Ràng buộc**: cb_nv_bn_01 + cb_nv_dp_HN_01 + cb_nv_dp_HP_01 active; cb_pd_tw/bn/dp readonly account active; dn_01/tvv_01/cg_01/nht_01 hoạt động chuyên trang riêng
- **Block TC**: TC-DN-PERM-002, 004, 005, 006, 007, 502, 503; TC-LS-201, 202, 203; TC-CT-201..204
- **Acceptance**: 8 role login OK, cb_nv_dp_HN_01 query DN trả chỉ DN scope HN (BR-AUTH-08); cross-tenant URL → 403

---

## 14. TV chuyên sâu (FR-12)

### SEED-TVCS-001 — CG trạng thái VO_HIEU_HOA
- **Entity**: CHUYEN_GIA
- **State**: VO_HIEU_HOA
- **Số lượng**: ≥1
- **Role binding**: CG (mã TVV-INACTIVE)
- **Ràng buộc**: trang_thai=VO_HIEU_HOA để ERR-TVCS-02 fire
- **Block TC**: TC-TVCS-007
- **Acceptance**: GET /chuyen-gias?trangThai=VO_HIEU_HOA ≥1

### SEED-TVCS-002 — CG hoạt động kèm lvIds matching
- **Entity**: CHUYEN_GIA
- **State**: HOAT_DONG
- **Số lượng**: ≥5
- **Role binding**: CG, mỗi CG có ≥1 lĩnh vực DAN_SU/HINH_SU
- **Ràng buộc**: lvIds không rỗng để modal Phân công TOP 5 search được
- **Block TC**: TC-TVCS-009
- **Acceptance**: Modal Phân công CG trả ≥5 row khi lĩnh vực = DAN_SU

### SEED-TVCS-003 — TVCS trạng thái PHAN_CONG owner cg_01
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: PHAN_CONG
- **Số lượng**: ≥2 (cho T3 + T4)
- **Role binding**: chuyen_gia_id=cg_01
- **Ràng buộc**: cg_01 login được để Chấp nhận/Từ chối
- **Block TC**: TC-TVCS-010, TC-TVCS-011
- **Acceptance**: GET /tu-van-chuyen-sau?trangThai=PHAN_CONG&cgId=cg_01 ≥2

### SEED-TVCS-004 — TVCS trạng thái DANG_TU_VAN owner cg_01
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: DANG_TU_VAN
- **Số lượng**: ≥2 (cho T5 + T10)
- **Role binding**: chuyen_gia_id=cg_01, ket_qua đã nhập
- **Ràng buộc**: cg_01 có thể tích Hoàn thành
- **Block TC**: TC-TVCS-012, TC-TVCS-019
- **Acceptance**: GET /tu-van-chuyen-sau?trangThai=DANG_TU_VAN&cgId=cg_01 ≥2

### SEED-TVCS-005 — TVCS trạng thái HOAN_THANH
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: HOAN_THANH
- **Số lượng**: ≥2
- **Role binding**: created_by=cb_nv_tw_01, chuyen_gia_id=cg_01
- **Ràng buộc**: ngay_hoan_thanh set, cascade T6 chuẩn bị CHO_PHE_DUYET
- **Block TC**: TC-TVCS-013, TC-TVCS-021
- **Acceptance**: GET ?trangThai=HOAN_THANH ≥2

### SEED-TVCS-006 — TVCS trạng thái CHO_PHE_DUYET
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥3 (cover T7/T8/race/back)
- **Role binding**: don_vi_id=TW (cho cb_pd_tw_01); 1 record don_vi_id=BN (cho TC-PERM-005)
- **Ràng buộc**: nguoi_phe_duyet_id=NULL, có updated_at cho optimistic lock
- **Block TC**: TC-TVCS-014/015/016/017/022/032/034
- **Acceptance**: GET ?trangThai=CHO_PHE_DUYET ≥3

### SEED-TVCS-007 — TVCS trạng thái DA_DUYET owner cb_nv_tw_01
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: DA_DUYET
- **Số lượng**: ≥2
- **Role binding**: created_by=cb_nv_tw_01, cong_khai=0 ban đầu
- **Ràng buộc**: nguoi_phe_duyet_id set, sẵn sàng toggle CONG_KHAI
- **Block TC**: TC-TVCS-023/024/025/026/027/035/036/042
- **Acceptance**: GET ?trangThai=DA_DUYET ≥2

### SEED-TVCS-008 — Batch TVCS TIEP_NHAN 101 records
- **Entity**: TU_VAN_CHUYEN_SAU
- **State**: TIEP_NHAN
- **Số lượng**: ≥101 (BR-EC-19 boundary) + 10001 cho export cap
- **Role binding**: don_vi_id=TW scope cb_nv_tw_01
- **Ràng buộc**: phân bố trên 7 enum trạng thái nếu cần test pagination/export
- **Block TC**: TC-TVCS-029, TC-TVCS-TK-015
- **Acceptance**: GET ?trangThai=TIEP_NHAN ≥101; tổng ≥10001 cho export

### SEED-TVCS-009 — HỢP ĐỒNG TƯ VẤN linked TVCS
- **Entity**: HOP_DONG_TU_VAN (FR-14)
- **State**: ACTIVE + DELETED + INVALID
- **Số lượng**: 3 (HDTV-001 ACTIVE, HDTV-DELETED, HDTV-INVALID)
- **Role binding**: link TVCS-A.hop_dong_tv_id=HDTV-001
- **Ràng buộc**: FK qua FR-14 entity, navigation cross-FR phải hoạt động
- **Block TC**: TC-TVCS-043
- **Acceptance**: GET /hop-dong-tv/HDTV-001 200, TVCS-A.hopDongTvId=HDTV-001

---

## 15. TV nhanh (FR-13)

### SEED-TVN-001 — File Excel Q&A để verify Import endpoint
- **Entity**: KHO_CAU_HOI (import payload file)
- **State**: N/A (file fixture)
- **Số lượng**: 2 file (1 .xlsx 5 dòng hợp lệ + 1 .csv sai format)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: .xlsx tuân thủ template 10 mã LV whitelist; 5 row hợp lệ
- **Block TC**: TC-KHO-013, TC-KHO-103
- **Acceptance**: POST /import upload .xlsx 200 + 5 record CHO_DUYET nguon=IMPORT; .csv reject ERR-KHO-04

### SEED-TVN-002 — Kho Q&A rỗng để test transition DANG_TIM_KIEM→CB_TRA_LOI
- **Entity**: KHO_CAU_HOI
- **State**: 0 record DA_DUYET hieu_luc=1
- **Số lượng**: 0 (clear all)
- **Role binding**: scope keyword phiên TVN test
- **Ràng buộc**: Kho rỗng cho keyword cụ thể; phiên TVN MOI mới trigger search
- **Block TC**: TC-PHIEN-010
- **Acceptance**: Search Kho 0 result → phiên auto CB_TRA_LOI; banner WARN ERR-TVN-01

### SEED-TVN-003 — Q&A cụ thể đã có 4 DG để verify điểm TB tăng
- **Entity**: KHO_CAU_HOI + DANH_GIA_TV
- **State**: QA-100 CONG_KHAI + 4 DG đã chấm
- **Số lượng**: 1 QA + 4 DG (diem mix để TB=4.0)
- **Role binding**: cb_nv_tw_01
- **Ràng buộc**: 4 DG khác phiên khác DN; KHO_CAU_HOI.diem_danh_gia_tb=4.0
- **Block TC**: TC-DGTV-002
- **Acceptance**: Trigger DG diem=5 lần 5 → TB cập nhật 4.0→4.2

### SEED-TVN-004 — Phiên TVN HET_HAN để test API inbound DG
- **Entity**: TU_VAN_NHANH
- **State**: HET_HAN
- **Số lượng**: ≥1 phiên
- **Role binding**: DN test=100
- **Ràng buộc**: ngay_tao=NOW-31 ngày; batch auto-expire đã trigger
- **Block TC**: TC-DGTV-201
- **Acceptance**: Trigger API inbound DG trên phiên HET_HAN → 400 reject hoặc accept theo SPEC-CLARIFY-TVN-08

### SEED-TVN-005 — Phiên TVN DA_GOI_Y mới chưa HOAN_THANH
- **Entity**: TU_VAN_NHANH
- **State**: DA_GOI_Y (fresh, chưa có DG)
- **Số lượng**: ≥1 phiên
- **Role binding**: cb_nv_tw_01 + DN test=100
- **Ràng buộc**: trang_thai=DA_GOI_Y; chưa có DANH_GIA_TV record
- **Block TC**: TC-DGTV-301
- **Acceptance**: Trigger API inbound DG thiếu doanh_nghiep_id → 400 "doanh_nghiep_id is required"

### SEED-TVN-006 — Multi-role accounts không bị rate-limit 429
- **Entity**: USER login session
- **State**: Active không lock
- **Số lượng**: 6 account (qtht_01, dn_01, cb_nv_dp_02, cb_pd_tw_01, cb_pd_dp_01, tvv_01)
- **Role binding**: SSO VNeID cho dn_01; U/P cho 5 còn lại
- **Ràng buộc**: Bypass /auth/login 429 rate limit; relax env test
- **Block TC**: TC-KHO-018, TC-KHO-104, TC-KHO-105, TC-PHIEN-101, TC-CK-008, TC-PERM-001/003/004/005/006
- **Acceptance**: Login 6 role tuần tự không bị 429; sidebar render đúng quyền per role

---

## 16. Vụ việc (FR-05)

### SEED-VV-001 — VV phân công TO_CHUC
- **Entity**: VU_VIEC + PHAN_CONG_VU_VIEC
- **State**: DA_PHAN_CONG, loai=TO_CHUC
- **Số lượng**: ≥1 VV mỗi loại (chưa phân công / CA_NHAN / TO_CHUC)
- **Role binding**: cb_nv_tw_01 đọc tại DS VV
- **Ràng buộc**: to_chuc_tu_van_id NOT NULL khi TO_CHUC
- **Block TC**: TC-VV-DS-UI-02
- **Acceptance**: DS VV ≥1 record loai=TO_CHUC, cột Người xử lý hiện tên TC

### SEED-VV-002 — VV cảnh báo SLA 4 mức
- **Entity**: VU_VIEC
- **State**: BINH_THUONG / SAP_HET / QUA_HAN / QUA_HAN_NGHIEM_TRONG
- **Số lượng**: ≥1 VV mỗi muc_do_canh_bao
- **Role binding**: cb_nv_tw_01 đọc tại DS VV
- **Ràng buộc**: deadline_sla offset theo BR-SLA-01 để trigger từng mức
- **Block TC**: TC-VV-DS-UI-03
- **Acceptance**: filter SLA tab ra ≥1 record từng mức

### SEED-VV-003 — VV pagination ≥45 record
- **Entity**: VU_VIEC
- **State**: bất kỳ (mixed)
- **Số lượng**: ≥45 VV scope cb_nv_tw_01
- **Role binding**: cb_nv_tw_01 đọc tại DS VV
- **Ràng buộc**: tất cả is_deleted=0
- **Block TC**: TC-VV-DS-103, TC-VV-HK-304
- **Acceptance**: pagination 3 trang (20/20/5)

### SEED-VV-004 — Đơn vị 0 VV cho empty state
- **Entity**: DON_VI + USER
- **State**: chưa có VU_VIEC nào
- **Số lượng**: 1 user thuộc đơn vị mới
- **Role binding**: CB_NV cấp BN/DP scope đơn vị empty
- **Ràng buộc**: không có VV với don_vi_id này
- **Block TC**: TC-VV-DS-301
- **Acceptance**: login user thấy empty state INF-VV-01

### SEED-VV-005 — VV DANG_XU_LY cho batch action
- **Entity**: VU_VIEC
- **State**: DANG_XU_LY
- **Số lượng**: ≥2 VV
- **Role binding**: cb_nv_tw_01 trình PD batch
- **Ràng buộc**: đã có KQ NHT để trình PD hợp lệ
- **Block TC**: TC-VV-DS-303
- **Acceptance**: batch action-bar enable nút Trình PD

### SEED-VV-006 — DN MST với BR-CALC-04 đầy đủ
- **Entity**: DOANH_NGHIEP
- **State**: HOAT_DONG
- **Số lượng**: ≥2 DN (1 có BR-CALC-04 đủ, 1 thiếu)
- **Role binding**: cb_nv_tw_01 dùng modal Tìm DN
- **Ràng buộc**: 4 yếu tố ưu tiên BR-CALC-04 set rõ; MST 10/13 chữ số
- **Block TC**: TC-VV-NH-101
- **Acceptance**: lookup MST trả 1 DN với uu_tien tính được

### SEED-VV-007 — VV kênh HE_THONG_KHAC
- **Entity**: VU_VIEC
- **State**: mixed (CHO_TIEP_NHAN, DA_TIEP_NHAN, DA_PHAN_CONG…)
- **Số lượng**: ≥5 VV kênh HE_THONG_KHAC (≥3 he_thong_nguon distinct)
- **Role binding**: cb_nv_tw_01 / cb_nv_bn_01 (cross-unit)
- **Ràng buộc**: ma_ho_so_nguon unique, kenh=HE_THONG_KHAC
- **Block TC**: TC-VV-HK-UI-01 → TC-VV-HK-305 (16 TC)
- **Acceptance**: DS lọc kênh HT khác ra ≥5 record, ≥1 CHO_TIEP_NHAN cho xóa mềm

### SEED-VV-008 — VV DANG_KIEM_TRA cho phân công
- **Entity**: VU_VIEC
- **State**: DANG_KIEM_TRA (đã đạt KT)
- **Số lượng**: ≥3 VV
- **Role binding**: cb_nv_tw_01 mở modal phân công
- **Ràng buộc**: có lĩnh vực Lao động (match TVV pool)
- **Block TC**: TC-VV-PC-102, TC-VV-PC-103
- **Acceptance**: modal Phân công load DS TVV theo lĩnh vực

### SEED-VV-009 — TVV state TAM_DUNG/VHH
- **Entity**: TU_VAN_VIEN
- **State**: TAM_DUNG, VHH (vô hiệu hóa)
- **Số lượng**: ≥1 TVV mỗi state
- **Role binding**: cb_nv_tw_01 verify scope NHT
- **Ràng buộc**: trang_thai chính xác per SM-TVV
- **Block TC**: TC-VV-PC-302
- **Acceptance**: DS TVV filter trang_thai trả record

### SEED-VV-010 — VV CHO_PHE_DUYET cho batch PD
- **Entity**: VU_VIEC
- **State**: CHO_PHE_DUYET
- **Số lượng**: ≥5 VV
- **Role binding**: cb_pd_tw_01 batch phê duyệt
- **Ràng buộc**: đã có ket_qua NHT + ghi_chu_trinh
- **Block TC**: TC-VV-PD-104, TC-VV-PD-207, TC-VV-PD-306
- **Acceptance**: batch action-bar [Phê duyệt hàng loạt] enable

### SEED-VV-011 — VV YEU_CAU_BO_SUNG + multi state cho DN bổ sung
- **Entity**: VU_VIEC
- **State**: YEU_CAU_BO_SUNG (chưa quá hạn), TU_CHOI (bo_sung_count=3), DANG_KIEM_TRA, HOAN_THANH
- **Số lượng**: ≥4 VV thuộc dn_01 / 1 VV thuộc dn_02 (cross-tenant)
- **Role binding**: dn_01 bổ sung; cb_nv_tw_01 nhận TB
- **Ràng buộc**: bo_sung_count phù hợp BR-EC-15; deadline 5 ngày LV
- **Block TC**: TC-VV-BS-UI-01 → TC-VV-BS-302 (10 TC)
- **Acceptance**: DN thấy nút Bổ sung khi YCBS, ẩn khi state khác

---

## Phụ lục: Seed gom theo entity (cho Dev tối ưu)

> Nếu Dev muốn seed gộp theo bảng thay vì theo module, dùng bảng này. Một seed item có thể đụng nhiều entity (composite) — ô count = số seed item có entity đó xuất hiện trong trường Entity.

| Entity | Số items | Module liên quan | Ghi chú |
|--------|----------|------------------|---------|
| VU_VIEC | 21 | FR-01, FR-02, FR-04, FR-05, FR-07, FR-08, FR-11, FR-14, FR-15 (GĐ2) | State đa dạng (MOI, CHO_TIEP_NHAN, DANG_KIEM_TRA, DANG_XU_LY, CHO_PHE_DUYET, HOAN_THANH, YEU_CAU_BO_SUNG, TU_CHOI…); cascade nguồn cho nhiều BC/dashboard/đánh giá |
| HOI_DAP | 16 | FR-01, FR-02, FR-11 | Mix 6 state, bulk >10K, lĩnh vực Dân sự, TVN_BRIDGE, DA_DUYET + mock Cổng PLQG |
| TU_VAN_VIEN | 13 | FR-01, FR-02, FR-03, FR-04, FR-05 | 9 trạng thái pool, bulk >10K, multi-BN/ĐP, soft-deleted, workload non-zero, link GV |
| HO_SO_CHI_TRA | 13 | FR-01, FR-06, FR-07, FR-08, FR-11, FR-15 (GĐ2) | 8 state + boundary BR-CALC-01/02, multi-loop history, DN owner match |
| CHUONG_TRINH_HTPL | 11 | FR-15 GĐ1, FR-15 GĐ2 | Mix DU_THAO/DA_DUYET/DANG_THUC_HIEN/TAM_DUNG/DA_CONG_BO/HOAN_THANH; >10K cho export cap |
| DOT_BAO_CAO | 10 | FR-15 GĐ1, FR-15 GĐ2 | Mix TAO_DOT/DANG_LAP_BC/CHO_DUYET_KQ/DA_DUYET_KQ/DA_GUI_TW/DA_TONG_HOP; biểu mẫu MAU_21A/B/CA_HAI; cấp TW/BN/ĐP |
| KHOA_HOC | 10 | FR-01, FR-03, FR-11 | 6 state lifecycle (DANG_DIEN_RA → DA_KET_THUC → CHO_DUYET_KQ → HOAN_THANH); mass 50/100 HV; KH001 chuyên biệt |
| DOANH_NGHIEP | 10 | FR-02, FR-05, FR-06, FR-07, FR-15 | Soft-deleted + restore, pool đa dạng quy_mo × tỉnh × LV, bulk 9999/10000/10001 cho export boundary, DN account match HSCT/HD owner |
| TAI_KHOAN | 6 | FR-09, FR-10, FR-13 | Lifecycle 5 trạng thái (CHO_KICH_HOAT/CHO_PHAN_QUYEN/HOAT_DONG/TAM_KHOA/VO_HIEU_HOA); 7 SM transitions; multi-role bypass 429 |
| TU_VAN_CHUYEN_SAU | 7 | FR-12 | Full SM 7 trạng thái (TIEP_NHAN → PHAN_CONG → DANG_TU_VAN → HOAN_THANH → CHO_PHE_DUYET → DA_DUYET); batch 101+ |
| DANH_MUC | 5 | FR-10 | loai_dm LINH_VUC_PL (≥150), LOAI_TAI_KHOAN (11), CHUONG_TRINH_HT (≥3), TIEU_CHI_DG_HIEU_QUA/CHI_PHI |
| KE_HOACH_DANH_GIA | 5 | FR-08, FR-11 | LAP_KE_HOACH/THUC_HIEN/BAO_CAO/CHO_PHE_DUYET/HOAN_THANH/HUY; cascade full flow đánh giá |
| HOP_DONG_TU_VAN | 7 | FR-12, FR-14 | Pool ngắn hạn highlight, ngày đa dạng, ≥21 pagination, Unicode, ACTIVE/DELETED/INVALID cho link TVCS |
| THU_MUC_BIEU_MAU | 1 | FR-09 | 105 TM TW có ≥1 BM con cho batch publish boundary |
| BIEU_MAU | 3 | FR-09 | NHAP / CONG_KHAI / AN / XOA — SM 6 transitions |
| DON_VI | 4 | FR-09, FR-11, FR-15 GĐ1, FR-05 | Storage 10GB quota, tên ≥200 ký tự, cây 2-tầng TW/BN/ĐP, đơn vị empty 0 VV |
| KE_HOACH_DAO_TAO | 1 | FR-03 | KH năm CHO_DUYET cấp TW |
| CHUONG_TRINH_DAO_TAO | 2 | FR-03 | DU_THAO + soft-delete cascade; bulk >10K cho export |
| DE_XUAT_DAO_TAO | 2 | FR-03 | MOI / DA_TIEP_NHAN / DA_THUC_HIEN |
| DANG_KY_DAO_TAO | 4 | FR-03 | 5 HV / 20 slot full / mix state CHO_DUYET-DA_DUYET-TU_CHOI |
| LICH_HOC | 2 | FR-03 | Buổi học + điểm danh, overlap GV |
| KET_QUA_HOC_TAP | 5 | FR-01, FR-03 | KH DA_KET_THUC + thiếu điểm + CHO_DUYET_KQ + HOAN_THANH + mass 50/100 HV |
| HOC_VIEN | 2 | FR-01, FR-11 | Điểm KT mix xếp loại, ≥10 HV/KH cho BC, donut UC9 |
| CHUNG_NHAN | 1 | FR-03 | 8 CN PDF link KH HOAN_THANH |
| BAI_GIANG | 1 | FR-03 | SLIDE/PDF/VIDEO mix + cong_khai toggle |
| NGAN_HANG_CAU_HOI | 1 | FR-03 | ≥30 record × 3 loại × 3 muc_do × 2 LV |
| DE_KIEM_TRA | 1 | FR-03 | NHAP + DA_PHAN_PHOI |
| GIANG_VIEN | 1 | FR-03 | Mix manual + link TVV; lịch sử giảng dạy |
| KHO_CAU_HOI | 3 | FR-13 | File import .xlsx/.csv; kho rỗng; QA có ≥4 DG |
| TU_VAN_NHANH | 2 | FR-13 | HET_HAN + DA_GOI_Y cho API inbound DG |
| DANH_GIA_TV | 1 | FR-13 | 4 DG để verify TB tăng |
| DANH_GIA_SAU_VU_VIEC | 1 | FR-04 | Round-half-up cross-aggregation |
| CHUYEN_GIA | 2 | FR-12 | VO_HIEU_HOA + HOAT_DONG kèm lvIds matching |
| TO_CHUC_TU_VAN | 2 | FR-02, FR-04 | Multi-state + TVV liên kết; HOAT_DONG/TAM_DUNG |
| NGUOI_HO_TRO | 2 | FR-04 | Có VV đang phụ trách (guard reject); bulk pagination |
| MAU_PHAN_HOI | 1 | FR-02 | Dataset Mô hình B (TW_QUOC_GIA + DP_RIENG + BN_RIENG) |
| PHAN_HOI | 1 | FR-02 | Gắn vào HD CHO_PHE_DUYET |
| THAM_DINH_HO_SO | 1 | FR-06 | Multi-loop ket_qua DAT/KHONG_DAT/CAN_BO_SUNG |
| PHE_DUYET_CHI_TRA | 1 | FR-06 | Multi-loop history ≥3 lần trả về |
| HO_SO_PHAP_LY_DN | 2 | FR-07 | HIEU_LUC/HET_HAN/THU_HOI; có file đính kèm |
| FILE_DINH_KEM | 1 | FR-07 | 2 file gắn HSPL (PDF + PNG) |
| DOANH_NGHIEP_LINH_VUC | (junction) | FR-07 | Cascade soft-delete với DN |
| DM_NGAY_LE | 1 | FR-02 | ≥10 records năm 2026 (Tết / 30-4 / 1-5 / 2-9) |
| AUDIT_LOG | 1 | FR-10 | ≥10K record 90 ngày, 7 action, đa module |
| AUDIT_LOG_KPI | 1 | FR-01 | Snapshot KPI cuối kỳ trước cho trend |
| CT_HTPLDN | 1 | FR-11 | Linh_vuc_id NOT NULL cho BC theo lĩnh vực |
| BAO_CAO_CT_HTPL | 4 | FR-15 GĐ2 | soLieuTongHop null / CHO_PHE_DUYET / DA_DUYET_KQ / TONG_HOP_TW |
| BAO_CAO_DANH_GIA | 1 | FR-08 | scope BKH read + export XLSX/DOCX |
| TIEU_CHI_DANH_GIA | 1 | FR-08 | Tổng trọng số 100% (4 dòng) |
| VU_VIEC_DANH_GIA | 1 | FR-08 | 18 VV HOAN_THANH cho đợt THUC_HIEN |
| KET_QUA_DANH_GIA | 1 | FR-08 | 5 VV chấm điểm đầy đủ |
| KE_HOACH_TAP_HUAN | 1 | FR-08 | 2 KH tập huấn cho BC TT17 cột 2..13 |
| HOI_NGHI | 1 | FR-08 | 1 hội nghị cho BC TT17 |
| KE_HOACH_DG (báo cáo) | 1 | FR-11 | ≥2 đợt + soft-deleted cho BC FR-IX-09 |
| DOT_DANH_GIA | 1 | FR-11 | Active + is_deleted cho dropdown filter |
| LUOT_DANH_GIA | 1 | FR-11 | ≥3 lượt cho Radar chart |
| KET_QUA_KIEM_TRA | 1 | FR-11 | ≥10 HV/KH cho BC khóa học |
| KQ_DANH_GIA | 1 | FR-01 | 5 ĐP điểm TB cho chart UC8 trái |
| PHAN_CONG_VU_VIEC | 1 | FR-05 | loai=TO_CHUC + to_chuc_tu_van_id |
| PHAN_CONG (junction TVV ↔ VV) | (junction) | FR-04 | Block delete TVV; lịch sử giảng dạy |
| TVV_TO_CHUC (junction) | (junction) | FR-04 | Liên kết TVV ↔ TO_CHUC_TU_VAN |
| HD_VV (junction) | (junction) | FR-14 | Junction HOP_DONG_TU_VAN ↔ VU_VIEC; cascade soft-delete |
| VAI_TRO + QUYEN | 1 | FR-09 | Low-priv account không có BIEU_MAU.CRUD |
| TAI_KHOAN_NGUOI_DUNG | 1 | FR-06 | dn_01..03 mapping tới DN owner HSCT |
| External API mock (Cổng PLQG) | 2 | FR-02, FR-15 GĐ1 | Configurable response 5xx/timeout/200 cho publish/unpublish |
| File fixture (Excel/PDF/PPTX) | 2 | FR-03, FR-13 | 6 file mẫu Excel HV/KQ import + boundary 20MB + filename Unicode |
| USER session | 1 | FR-13 | 6 multi-role bypass rate-limit 429 |
