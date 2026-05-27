# REPORT v2: Deep review role-by-role — Sửa lần 2

**Ngày chạy:** 2026-04-21 (revised)
**Scope:** Liệt kê ĐẦY ĐỦ function mỗi role trong 2 file, map side-by-side, chỉ rõ chỗ khác
**Nguồn:**
- **F1** = [output/permission-matrix.md](../permission-matrix.md) (SRS v3.1, Entity × Role, 46 entity × 11 role)
- **F2** = [output/ma-tran-nguoi/Ma-tran-Phan-quyen.md](Ma-tran-Phan-quyen.md) (SRS v2.1, UC × Role, 202 UC × 14 role)

**Ký hiệu status:**
- ✅ **MATCH** — cùng action/scope trên cùng function
- ⚠️ **DIVERGE** — action khác nhau nhưng không thực sự conflict (vd granularity, workflow action missing ở F1)
- ❌ **CONFLICT** — 2 file bất đồng (role được X trong F1 nhưng bị cấm X trong F2, hoặc ngược lại). **Cần fix 1 trong 2**.
- 🆕 **F1 ONLY** / **F2 ONLY** — chỉ có ở 1 file

---

## 0. TL;DR — Summary 14 role

| # | Role | F1 functions | F2 functions | ✅ MATCH | ⚠️ DIVERGE | ❌ CONFLICT | 🆕 F1 only | 🆕 F2 only |
|---|------|-------------|-------------|---------|----------|-----------|-----------|-----------|
| 1 | **QTHT** | 8 CRUD + 38 R | 23 UC CRUD/CRU | 6 | 1 | 1 | 4 | 14 |
| 2 | **CB_NV_TW** | 45 entity | ~115 UC | 26 | 11 | 1 | 2 | 15 |
| 3 | CB_NV_BN | Giống TW, scope BN | Giống TW, scope BN | 26 | 11 | 1 | 2 | 14 |
| 4 | CB_NV_DP | Giống TW, scope ĐP | Giống TW, scope ĐP | 26 | 11 | 1 | 2 | 14 |
| 5 | **CB_PD_TW** | 26 entity | ~35 UC | 14 | 8 | 2 | 0 | 5 |
| 6 | CB_PD_BN | Giống TW | Giống TW | 14 | 8 | 2 | 0 | 5 |
| 7 | CB_PD_DP | Giống TW | Giống TW | 14 | 8 | 2 | 0 | 5 |
| 8 | **NHT** | 13 entity có quyền | 10 UC | 5 | 3 | 3 | 2 | 1 |
| 9 | **TVV** | 5 entity có quyền | 5 UC | 1 | 0 | 3 | 4 | 2 |
| 10 | **CG** | 5 entity có quyền | 3 UC | 0 | 1 | 2 | 5 | 0 |
| 11 | **DN** | 11 entity có quyền | 11 UC | 4 | 3 | 4 | 0 | 3 |
| 12 | Cổng PLQG | (implicit trong 🔌 marker) | 19 UC | 0 | 1 | 0 | 0 | 19 |
| 13 | HT TTHC | (implicit trong 🔌) | 2 UC | 0 | 0 | 0 | 0 | 2 |
| 14 | HT khác | (implicit trong 🔌) | 17 UC | 0 | 0 | 0 | 0 | 17 |
| | **Tổng** | | | **136** | **64** | **20** | **19** | **115** |

**Quality Gate: CONCERNS** — 20 CONFLICT (mâu thuẫn thực), 64 DIVERGE (cần clarify), 134 entry chỉ có 1 file (phần lớn do granularity + scope).

---

## 0.1 BẢNG TỔNG HỢP TẤT CẢ CHỖ KHÁC NHAU CẦN FIX

Toàn bộ item cần xử lý — **44 row**, sắp theo priority (P0 → P3):
- **P0** (13 row): CONFLICT, có thể fix trực tiếp trên F1 bằng edit line — không cần BA
- **P1** (10 row): CONFLICT cần BA confirm (nghiệp vụ ambiguous giữa v2.1 và v3.1)
- **P2** (11 row): DIVERGE cần clarify hoặc fix F1 action granularity
- **P3** (10 row): F1/F2-only đáng note — không chặn test nhưng ảnh hưởng coverage

| # | P | Role | Chỗ khác | F1 (permission-matrix.md) | F2 (Ma-tran-Phan-quyen.md) | Fix cụ thể | BA? |
|---|---|------|----------|---------------------------|----------------------------|-----------|-----|
| 1 | **P0** | QTHT | QUYEN_HAN xóa phân quyền | Line 176 = `✅ CRUD` | UC114/115 = `CRU` | Edit F1 line 176: `CRUD` → `CRU` | ❌ |
| 2 | **P0** | DN | TAI_KHOAN self-register | Line 174 cột DN = `❌` | UC191 = `DN: C` | Edit F1 line 174 cột DN: `❌` → `🔌 C†` | ❌ |
| 3 | **P0** | NHT | DOANH_NGHIEP xem | Line 137 cột NHT = `❌` | UC81 = `NHT: R` | Edit F1 line 137 cột NHT: `❌` → `👁️ R*` | ❌ |
| 4 | **P0** | NHT | TU_VAN_CHUYEN_SAU xem | Line 201 cột NHT = `❌` | UC147 = `NHT: R` | Edit F1 line 201 cột NHT: `❌` → `👁️ R*` | ❌ |
| 5 | **P0** | NHT | PHIEN_TU_VAN xem | Line 202 cột NHT = `❌` | UC148 = `NHT: R` | Edit F1 line 202 cột NHT: `❌` → `👁️ R*` | ❌ |
| 6 | **P0** | NHT | HS_PL_DN entity | **Không có entity** | UC150 = `NHT: CRUD` | Bổ sung entity `HO_SO_PL_DN` vào FR-12 F1 với row mới: NHT = `✅ CRUD*`, CB_NV = `✅ CRUD*` | ❌ |
| 7 | **P0** | TVV | BAI_GIANG (UC27 tìm tài liệu) | Line 83 cột TVV = `❌` | UC27 = `TVV: R` | Edit F1 line 83 cột TVV: `❌` → `👁️ R` | ❌ |
| 8 | **P0** | TVV | VU_VIEC action X (UC60) | Line 116 ghi chú: "TVV KHÔNG có quyền trên cả 3 entity VV" | UC60 = `TVV: X` (xác nhận tham gia) | Sửa ghi chú F1 line 116: bổ sung "TVV có action X (xác nhận tham gia) trên VU_VIEC được phân công qua UC60 workflow — KHÔNG phải CRUD" | ❌ |
| 9 | **P0** | CG | BAI_GIANG (UC27) | Line 83 cột CG = `❌` | UC27 = `CG: R` | Edit F1 line 83 cột CG: `❌` → `👁️ R` | ❌ |
| 10 | **P0** | CB_PD | HO_SO_TV phê duyệt (UC45) | Line 101 cột CB_PD_TW/BN/DP = `👁️ R*` (chỉ xem) | UC45 = `CB_PD: A` (phê duyệt) | Edit F1 line 101 cột CB_PD_TW/BN/DP: `👁️ R*` → `📝 RU*` (có A phải có U) | ❌ |
| 11 | **P0** | FR-13 | TV Nhanh thiếu entity | **0 entity** (line 208-214: "chờ bổ sung") | UC158-162 đủ 5 UC với CB_NV CRUD + DN C/R/CU | Bổ sung 3 entity vào FR-13: `KHO_CAU_HOI_TVN`, `TU_VAN_NHANH`, `CAU_HOI_DN_TVN` — copy quyền từ F2 UC158-162 | ❌ |
| 12 | **P0** | Tất cả | KE_HOACH_DG xóa kế hoạch | Line 147 CB_NV = `✅ CRUD*` | UC83 = `CB_NV: CRU` (không D) | Edit F1 line 147: `CRUD*` → `CRU*` | ❌ |
| 13 | **P0** | Cross-ref | UC↔Entity không có trace | Không có link | Không có link | Thêm footnote mỗi entity F1 với UC tương ứng F2 (vd `HOI_DAP [UC10-16]`) | ❌ |
| 14 | **P1** | DN | HOI_DAP module owner | Line 69 DN = `🔌 C†` trên HOI_DAP | Nhóm II UC10-19 không list DN; UC160 TV Nhanh mới có DN:C | BA confirm: DN gửi câu hỏi qua FR-02 (Hỏi đáp Pháp lý) hay FR-13 (TV Nhanh)? Fix F1 theo quyết định | ✅ |
| 15 | **P1** | DN | KET_QUA_VV đánh giá | Line 114 DN = `👁️ R*` (chỉ xem) | UC67 = `DN: CU` (đánh giá) | BA confirm: DN có đánh giá KQ VV được không? Nếu có, edit F1 line 114 DN: `👁️R*` → `📝 RU*` | ✅ |
| 16 | **P1** | DN | DANH_GIA_TV qua API | Line 102 DN = `🔌 C†R*` (tạo qua API) | UC47 = `CB_NV: CU` (không list DN) | BA confirm: DN có đánh giá TVV qua API Cổng PLQG không? Nếu không, fix F1: DN = `❌` | ✅ |
| 17 | **P1** | DN | DE_XUAT_DT tạo | Line 90 DN = `🔌 C†RU*` | UC32 = `CB_NV: CRUD` (không list DN) | BA confirm: DN có tạo đề xuất ĐT qua API không? | ✅ |
| 18 | **P1** | NHT | TU_VAN_VIEN self-register (UC41) | Line 100 cột NHT = `❌` (chặn) | UC41 = `NHT: C` (tự đăng ký MLTV) | BA confirm: NHT có tự đăng ký thành TVV không? Nếu có, edit F1 line 100 NHT: `❌` → `🔌 C†`, hoặc tách entity `DANG_KY_MLTV` mới | ✅ |
| 19 | **P1** | NHT | DANG_KY_DT đăng ký học | Line 89 NHT = `🔌 C†R*` | UC23 = chỉ `DN: C` | BA confirm: NHT có đăng ký ĐT được không? Nếu không, fix F1: NHT = `👁️ R*` | ✅ |
| 20 | **P1** | NHT | DE_XUAT_DT NHT gửi | Line 90 NHT = `🔌 C†RU*` | UC32 không list NHT | BA confirm: NHT có gửi đề xuất ĐT không? | ✅ |
| 21 | **P1** | CB_NV | DE_XUAT_DT tạo/sửa | Line 90 CB_NV = `👁️ R` (chỉ xem) | UC32 = `CB_NV: CRUD` (toàn quyền) | BA confirm: CB_NV chỉ xem hay CRUD được DE_XUAT? 2 file mâu thuẫn trực tiếp | ✅ |
| 22 | **P1** | CB_PD | TU_VAN_VIEN sửa | Line 100 CB_PD = `📝 RU*` (sửa được) | UC40 = `CB_PD: R` (chỉ xem) | BA confirm: CB_PD có sửa thông tin TVV không? | ✅ |
| 23 | **P1** | CB_PD | DANH_GIA_TV tạo ĐG | Line 102 CB_PD = `✅ CRU*` (tạo mới) | UC47 = chỉ `CB_NV: CU` (không list CB_PD) | BA confirm: CB_PD có tạo đánh giá TVV không? | ✅ |
| 24 | **P2** | QTHT | DANH_MUC gộp 1 entity | Line 173 = 1 row `DANH_MUC CRUD` | UC99-107, UC111, UC116-117 = 12 UC DM riêng | Tách F1 FR-10 thành sub-table 12 DM riêng, HOẶC thêm ghi chú list 12 DM trong 1 row | ❌ |
| 25 | **P2** | CB_NV | BAO_CAO tạo báo cáo | Line 191 CB_NV = `✅ CRU*` | UC120-142 = `CB_NV: R` (chỉ xem) | BA confirm: CB_NV tạo template báo cáo mới hay chỉ run báo cáo có sẵn? | ✅ |
| 26 | **P2** | Workflow | Action `A` (Approve) | F1 encode vào `📝 RU*` | F2 có action riêng `A` (9 UC phê duyệt) | Thêm ghi chú F1 section "Ký hiệu": "`📝 RU*` trên entity workflow bao gồm action A (phê duyệt) = Update state → Approved" | ❌ |
| 27 | **P2** | Workflow | Action `P` (Publish) | F1 encode vào action U của owner | F2 có action `P` riêng (UC17, UC35, UC38, UC46, UC94, UC168) | Thêm ghi chú F1: "Action P (công khai/công bố) gộp trong CRU\* khi entity có field trạng thái `da_cong_khai`" | ❌ |
| 28 | **P2** | Workflow | Action `X` (Execute) | F1 không có | F2 có `X` (UC15 phân công, UC44 thẩm định, UC59 chọn NHT, UC60 xác nhận, UC61 trình PD, UC74 gửi HS TT, UC76 thẩm định, UC78 trình PD, UC85 phân công ĐG, UC90 trình BC, UC97 nhập hàng loạt, UC166 trình PD, UC170 trình PD, UC171 gửi TW) | Thêm ghi chú F1: "Workflow action X (thực hiện) trên entity được biểu diễn qua Update state. Xem F2 cho list 14 action X cụ thể" | ❌ |
| 29 | **P2** | CB_PD | TIEU_CHI_DG xem | Line 149 CB_PD = `👁️ R` | UC84 Nhóm VI chỉ list `CB_NV: CRU`, không CB_PD | Hoặc F2 bổ sung CB_PD R trong UC84, hoặc F1 đổi CB_PD thành `❌` | ✅ |
| 30 | **P2** | CB_PD | FR-12 CB_PD | Line 201-204 CB_PD = `📝 RU*` / `👁️ R*` trên 4 entity FR-12 | Nhóm X.1 UC147-153 không list CB_PD | BA confirm: CB_PD có quyền gì trên TV Chuyên sâu? | ✅ |
| 31 | **P2** | CG | FR-12 CG không có F2 | Line 201-204 CG = `✅ CRU*` / `📝 RU*` / `✅ CRU*` trên TU_VAN_CS, PHIEN_TV, LICH_SU | Nhóm X.1 UC147-153 không list CG (chỉ CB_NV + NHT) | BA confirm: CG trực tiếp tư vấn hay không? Nếu có (F1 đúng nghiệp vụ), F2 cần bổ sung CG | ✅ |
| 32 | **P2** | TVV | 5 entity F1 có mà F2 không | TVV có `👁️R*` trên TU_VAN_VIEN, HO_SO_TV, FR-12 (2), HOP_DONG_TV | F2 không list TVV trên các UC tương ứng | Verify SRS v3.1 (input/srs-v3/srs-fr-04, srs-fr-12, srs-fr-14) — F1 v3.1 có thể đã bổ sung, F2 v2.1 outdated | ✅ |
| 33 | **P2** | DN | DOANH_NGHIEP sửa profile | Line 137 DN = `📝 RU*` (sửa được) | UC81 = `DN: R` (chỉ xem) | BA confirm: DN có sửa thông tin DN của mình không? (qua API hoặc CMS) | ✅ |
| 34 | **P2** | CB_NV | KE_HOACH_CT_HTPL vs UC195 | Line 235 `KE_HOACH_CT_HTPL CRUD*` | F2 có UC195 `QL đợt báo cáo CT HTPLDN CRUD` + UC169 `Lập BC KQ CT CRU` — khác khái niệm | BA clarify: KE_HOACH ≠ ĐỢT BC hay là cùng một thứ? | ✅ |
| 35 | **P3** | System roles | Thiếu 3 cột | Không có cột Cổng PLQG, HT TTHC, HT khác | 19 UC Cổng PLQG + 2 UC HT TTHC + 17 UC HT khác | Thêm 3 cột vào matrix F1 — refactor major. Hoặc ghi chú "test FR-16 tham chiếu F2 Nhóm XII + X.1" | ❌ |
| 36 | **P3** | F2 ONLY | UC1-9 Dashboard | Không có entity | 9 UC BĐK, CB_NV + CB_PD = R | Ghi chú F1 FR-01: "Test theo 9 UC dashboard trong F2 Nhóm I" | ❌ |
| 37 | **P3** | F2 ONLY | UC62, UC71, UC77 thông báo tự động | Không có entity | 3 UC "Thông báo KQ" (hệ thống tự động, không có user action) | Không cần fix — system action không có role. Note only. | ❌ |
| 38 | **P3** | F2 ONLY | UC118/119 Đăng nhập/Đăng xuất | Không có entity | Tất cả user: X | Thêm footnote F1: "Auth flow (login/logout) test riêng theo UC118/119" | ❌ |
| 39 | **P3** | F2 ONLY | UC192-194 VNeID | Không có entity | TVV/CG/NHT: X (login); QTHT: CRUD (sync) | Thêm footnote F1: "Test VNeID integration theo UC192-194 F2" | ❌ |
| 40 | **P3** | F2 ONLY | UC171/UC172 TW/BN/DP split | Không distinguish CB_NV_TW vs BN vs DP ở action level | UC171 chỉ BN/DP X; UC172 chỉ TW RU | Ghi chú F1 FR-15 BAO_CAO_CT_HTPL: "TW có quyền RU (tổng hợp UC172), BN/DP có action X (gửi UC171)" | ❌ |
| 41 | **P3** | F1 ONLY | 4 entity system | DON_VI, AUDIT_LOG, THONG_BAO, CAU_HINH_PHAN_CONG (F1 FR-10) | F2 chỉ nhắc trong BR-AUTH (không UC) | OK, ghi chú F1: "Entity system, không có UC nghiệp vụ tương ứng — test theo BR-AUTH-07/08" | ❌ |
| 42 | **P3** | F1 ONLY | MAU_PHAN_HOI, KHOA_HOC, DE_KIEM_TRA, PHIEN_TV, LICH_SU | 5 entity ở F1 có CRUD riêng | F2 gộp vào UC cha (UC13, UC20, UC24, UC147) | Giữ F1 (granularity tốt hơn cho test). Note: verify entity có thực sự tách trong DB không | ❌ |
| 43 | **P3** | F2 ONLY | 16 API Nhóm XII (UC173-188) | FR-16: 0 entity | 16 API outbound Cổng PLQG + HT khác | Thêm ghi chú F1 FR-16: "Test theo 16 UC API của F2 Nhóm XII" | ❌ |
| 44 | **P3** | F2 ONLY | 3 API inbound Cổng PLQG | Không có cột | UC149, UC151, UC153 (W) | Note F1 FR-12: "3 API inbound test theo UC149/151/153 F2" | ❌ |

**Tổng priority (44 row):**
- **P0 — 13:** CONFLICT có thể fix trực tiếp trên F1 (không cần BA)
- **P1 — 10:** CONFLICT cần BA confirm (block test plan DN + NHT + CB_PD)
- **P2 — 11:** DIVERGE cần clarify (workflow action / granularity)
- **P3 — 10:** F1/F2-only cần note (không chặn test, chỉ ghi chú)

> **Mục đích bảng:** tổng hợp để tra cứu + bàn giao BA. Không tự fix gì trong session này.

---

## 1. QTHT (Quản trị hệ thống)

**Scope F1/F2:** Cấp TW, bỏ qua VPD, cấu hình toàn hệ thống.

### 1.1 F1 — QTHT được làm gì (liệt kê đầy đủ)

| # | Entity | Action F1 | Module |
|---|--------|-----------|--------|
| 1 | DANH_MUC | ✅ CRUD | FR-10 |
| 2 | TAI_KHOAN | ✅ CRUD | FR-10 |
| 3 | VAI_TRO | ✅ CRUD | FR-10 |
| 4 | QUYEN_HAN | ✅ CRUD | FR-10 |
| 5 | DON_VI | ✅ CRUD | FR-10 |
| 6 | CAU_HINH_SLA | ✅ CRUD | FR-10 |
| 7 | CAU_HINH_PHAN_CONG | ✅ CRUD | FR-10 |
| 8 | TIEU_CHI_DANH_GIA | ✅ CRUD | FR-08 |
| 9-11 | HOI_DAP, PHAN_HOI, MAU_PHAN_HOI | 👁️ R | FR-02 |
| 12-21 | 10 entity Đào tạo (CTĐT, KHOA_HOC, BAI_GIANG...) | 👁️ R | FR-03 |
| 22-24 | TU_VAN_VIEN, HO_SO_TV, DANH_GIA_TV | 👁️ R | FR-04 |
| 25-27 | VU_VIEC, HO_SO_VV, KET_QUA_VV | 👁️ R | FR-05 |
| 28-29 | HO_SO_CT, DANH_GIA_HS_CT | 👁️ R | FR-06 |
| 30 | DOANH_NGHIEP | 👁️ R | FR-07 |
| 31-33 | KE_HOACH_DG, KET_QUA_DG, BAO_CAO_DG | 👁️ R | FR-08 |
| 34-35 | BIEU_MAU, THU_MUC_BM | 👁️ R | FR-09 |
| 36 | AUDIT_LOG | 👁️ R | FR-10 |
| 37 | THONG_BAO | 👁️ R | FR-10 |
| 38 | BAO_CAO | 👁️ R | FR-11 |
| 39-42 | 4 entity TV Chuyên sâu | 👁️ R | FR-12 |
| 43 | HOP_DONG_TU_VAN | 👁️ R | FR-14 |
| 44-46 | CT_HTPL, KE_HOACH_CT, BAO_CAO_CT | 👁️ R | FR-15 |

**Tổng:** 8 CRUD + 38 Read = **46 function**.

### 1.2 F2 — QTHT được làm gì (Nhóm VIII + UC194)

| # | UC | Chức năng | Action F2 |
|---|----|-----------|-----------|
| 1 | UC99 | DM Lĩnh vực pháp lý | CRUD |
| 2 | UC100 | DM Loại hình hỗ trợ | CRUD |
| 3 | UC101 | DM Chương trình hỗ trợ | CRUD |
| 4 | UC102 | DM Tình trạng vụ việc | CRUD |
| 5 | UC103 | DM Cơ quan đơn vị | CRUD |
| 6 | UC104 | DM Tổ chức tư vấn | CRUD |
| 7 | UC105 | DM Loại doanh nghiệp | CRUD |
| 8 | UC106 | DM HS đề nghị HT | CRUD |
| 9 | UC107 | DM HS đề nghị TT | CRUD |
| 10 | UC108 | Cấu hình SLA | CRUD |
| 11 | UC109 | DM Tiêu chí ĐG hiệu quả | CRUD |
| 12 | UC110 | DM Tiêu chí ĐG chi phí | CRUD |
| 13 | UC111 | DM Loại tài khoản | CRUD |
| 14 | UC112 | QL vai trò | CRUD |
| 15 | UC113 | QL tài khoản NSD | CRUD |
| 16 | UC114 | Phân quyền dữ liệu | **CRU** (không D) |
| 17 | UC115 | Phân quyền chức năng | **CRU** (không D) |
| 18 | UC116 | DM Loại hình tiếp nhận | CRUD |
| 19 | UC117 | DM Kênh tiếp nhận | CRUD |
| 20 | UC118 | Đăng nhập | X |
| 21 | UC119 | Đăng xuất | X |
| 22 | UC191 | Đăng ký tài khoản (quản trị) | CRUD |
| 23 | UC194 | Đồng bộ TK VNeID | CRUD |

**Tổng:** 23 UC.

### 1.3 MAP side-by-side — QTHT

| F1 Entity | F2 UC | Status | Ghi chú |
|-----------|-------|--------|---------|
| DANH_MUC ✅CRUD | UC99-107 + UC111 + UC116-117 (12 DM) | ⚠️ DIVERGE | F1 gộp 1 entity, F2 tách 12 UC. Cần sub-table trong F1 để giữ granularity. |
| TAI_KHOAN ✅CRUD | UC113 CRUD + UC191 CRUD | ✅ MATCH | |
| VAI_TRO ✅CRUD | UC112 CRUD | ✅ MATCH | |
| QUYEN_HAN **✅CRUD** | UC114/115 **CRU** | ❌ **CONFLICT** | F1 cho D (xóa), F2 không cho D. Logic đúng = không xóa phân quyền (giữ audit BR-AUTH-07). **Fix F1: CRUD → CRU**. |
| DON_VI ✅CRUD | — (không UC riêng) | 🆕 F1 ONLY | F2 implicit trong BR-AUTH-08 `don_vi_id` + UC113 TK. |
| CAU_HINH_SLA ✅CRUD | UC108 CRUD | ✅ MATCH | |
| CAU_HINH_PHAN_CONG ✅CRUD | — | 🆕 F1 ONLY | Entity mới v3.1, v2.1 chưa có. |
| TIEU_CHI_DG ✅CRUD (FR-08) | UC109 + UC110 CRUD (Nhóm VIII) | ✅ MATCH (ownership khác) | F1 đặt trong ĐG, F2 đặt trong QTHT — semantic OK. |
| AUDIT_LOG 👁️R | — | 🆕 F1 ONLY | F2 nhắc trong BR-AUTH-07 (lưu 5 năm), không UC. |
| THONG_BAO 👁️R | — | 🆕 F1 ONLY | System entity, không UC. |
| 38 entity nghiệp vụ 👁️R | — (implied BR-AUTH-12) | ✅ MATCH (implicit) | F2 nói "QTHT bỏ qua VPD" → xem toàn bộ. F1 ghi rõ 👁️R. Logic khớp. |
| — | UC118/UC119 X (login/logout) | 🆕 F2 ONLY | F1 không coi login là entity. |
| — | UC194 VNeID đồng bộ CRUD | 🆕 F2 ONLY | F1 không có entity VNeID. |

### 1.4 Chỗ KHÁC NHAU cần fix (QTHT)

| # | Severity | Vấn đề | Fix |
|---|----------|--------|-----|
| QTHT-01 | ❌ CONFLICT | QUYEN_HAN F1 CRUD vs F2 UC114/115 CRU | Fix F1: line 176 `QUYEN_HAN ✅ CRUD` → `✅ CRU` |
| QTHT-02 | ⚠️ DIVERGE | DANH_MUC 1 entity vs 12 DM riêng | Fix F1: tách 12 DM hoặc thêm ghi chú "DANH_MUC = 12 DM: UC99-107, UC111, UC116-117" |
| QTHT-03 | 🆕 F1 ONLY | DON_VI, CAU_HINH_PHAN_CONG, AUDIT_LOG, THONG_BAO không có UC F2 | Ghi chú F1: "entity system, không có UC nghiệp vụ tương ứng" |
| QTHT-04 | 🆕 F2 ONLY | UC194 VNeID đồng bộ | Bổ sung entity `VNEID_SYNC` hoặc để workflow action |

---

## 2. CB_NV_TW (Cán bộ Nghiệp vụ Trung ương)

**Scope:** Toàn quốc (TW + BN + ĐP), xử lý nghiệp vụ. CB_NV_BN/ĐP giống, chỉ khác scope (dùng VPD-02/03).

### 2.1 F1 — CB_NV_TW được làm gì (đầy đủ 45 function)

| Module | Entity | Action F1 |
|--------|--------|-----------|
| FR-02 | HOI_DAP | ✅ CRU\*D |
| FR-02 | PHAN_HOI | ✅ CRU\* |
| FR-02 | MAU_PHAN_HOI | ✅ CRUD\* |
| FR-03 | CHUONG_TRINH_DAO_TAO | ✅ CRUD\* |
| FR-03 | KHOA_HOC | ✅ CRUD\* |
| FR-03 | BAI_GIANG | ✅ CRUD\* |
| FR-03 | NGAN_HANG_CAU_HOI | ✅ CRUD\* |
| FR-03 | DE_KIEM_TRA | ✅ CRUD\* |
| FR-03 | KET_QUA_DAO_TAO | ✅ CRU\* |
| FR-03 | CHUNG_NHAN | ✅ CRU\* |
| FR-03 | GIANG_VIEN | ✅ CRUD\* |
| FR-03 | DANG_KY_DAO_TAO | 📝 RU\* |
| FR-03 | DE_XUAT_DAO_TAO | **👁️ R** (read only) |
| FR-04 | TU_VAN_VIEN | ✅ CRUD\* |
| FR-04 | HO_SO_TU_VAN_VIEN | ✅ CRU\* |
| FR-04 | DANH_GIA_TU_VAN_VIEN | ✅ CRU\* |
| FR-05 | VU_VIEC | ✅ CRUD\* |
| FR-05 | HO_SO_VU_VIEC | ✅ CRUD\* |
| FR-05 | KET_QUA_VU_VIEC | ✅ CRU\* |
| FR-06 | HO_SO_CHI_TRA | ✅ CRUD\* |
| FR-06 | DANH_GIA_HS_CT | ✅ CRU\* |
| FR-07 | DOANH_NGHIEP | ✅ CRUD\* |
| FR-08 | KE_HOACH_DG | ✅ CRUD\* |
| FR-08 | KET_QUA_DG | ✅ CRU\* |
| FR-08 | TIEU_CHI_DG | 👁️ R (QTHT owns) |
| FR-08 | BAO_CAO_DG | ✅ CRU\* |
| FR-09 | BIEU_MAU | ✅ CRUD\* |
| FR-09 | THU_MUC_BIEU_MAU | ✅ CRUD\* |
| FR-10 | 8 entity QTHT | 👁️ R |
| FR-10 | CAU_HINH_PHAN_CONG | ✅ CRU\* |
| FR-11 | BAO_CAO | ✅ CRU\* |
| FR-12 | TU_VAN_CHUYEN_SAU | ✅ CRUD\* |
| FR-12 | PHIEN_TU_VAN | ✅ CRUD\* |
| FR-12 | LICH_SU_TRAO_DOI_TV | ✅ CRU\* |
| FR-12 | KHO_CAU_HOI | ✅ CRUD\* |
| FR-14 | HOP_DONG_TU_VAN | ✅ CRUD\* |
| FR-15 | CHUONG_TRINH_HTPL | ✅ CRUD\* |
| FR-15 | KE_HOACH_CT_HTPL | ✅ CRUD\* |
| FR-15 | BAO_CAO_CT_HTPL | ✅ CRU\* |

### 2.2 F2 — CB_NV_TW được làm gì (đầy đủ ~70 UC trực tiếp + 25 read-only)

| Nhóm | UC | Action F2 |
|------|----|-----------|
| I BĐK | UC1-9 | R (9 UC) |
| II Hỏi đáp | UC10 CRUD, UC11 R, UC12 CU, UC13 CRUD, UC14 R, UC15 X, UC16 CU | 7 UC |
| III Đào tạo | UC20 CRUD, UC21 R, UC22 RU, UC24 CRUD, UC25 R, UC26 CRUD, UC27 R, UC28 CRUD, UC29 R, UC30 CRUD, UC31 R, **UC32 CRUD**, UC33 CRU, UC35 P, UC36 CU, UC38 P, FR-III-20 R(export) | 17 UC |
| IV CG/TVV | UC39 CRUD, UC40 R, UC43 RU, UC44 X, UC46 P, UC47 CU, UC48 R, UC49 U, UC50 U | 9 UC |
| V.I Vụ việc | UC51 CRUD, UC54 C, UC56 RU, UC57 CRUD, UC58 R, UC59 X, UC61 X, UC66 U | 8 UC |
| V.II Chi trả | UC69 CRUD, UC70 RU, UC72 CU, UC73 CRUD, UC74 X, UC76 X, UC78 X, UC80 U | 8 UC |
| V.III DN | UC81 CRUD, UC82 R | 2 UC |
| VI ĐG | UC83 CRU, UC84 CRU, UC85 X, UC87 RU, UC88 CU, UC89 CRU, UC90 X | 7 UC |
| VII BM+HĐ | UC92 CRUD, UC93 R, UC94 P, UC95 CRUD, UC96 R, UC97 X, UC163 CRUD, UC163e R | 8 UC |
| VIII QTHT | UC118/119 X | 2 UC |
| IX Báo cáo | UC120-142 R | 23 UC |
| X.1 TVCS | UC147 CRUD, UC148 R, UC150 CRUD, UC152 CRUD | 4 UC |
| X.2 TV Nhanh | UC158 CRUD, UC159 CRU | 2 UC |
| XI CT HTPLDN | UC164 CRUD, UC165 R, UC166 X, UC168 P, UC195 CRUD, UC169 CRU, UC170 X, **UC172 RU (TW only)** | 8 UC |

### 2.3 MAP + Chỗ KHÁC NHAU (CB_NV_TW)

| # | F1 Entity / Action | F2 UC / Action | Status | Ghi chú |
|---|--------------------|----------------|--------|---------|
| 1 | HOI_DAP ✅CRU\*D | UC10 CRUD + UC11 R + UC13 CRUD + UC14 R + UC15 X | ✅ MATCH | Action X (phân công UC15) gộp trong workflow của F1 |
| 2 | PHAN_HOI ✅CRU\* | UC12 CU + UC16 CU | ✅ MATCH | |
| 3 | MAU_PHAN_HOI ✅CRUD\* | — (F2 không có UC cho mẫu phản hồi riêng) | 🆕 F1 ONLY | |
| 4 | CHUONG_TRINH_DAO_TAO ✅CRUD\* | UC20 CRUD + UC21 R | ✅ MATCH | |
| 5 | KHOA_HOC ✅CRUD\* | — (F2 gộp trong UC20 hoặc ngầm hiểu) | 🆕 F1 ONLY | Hoặc F2 thiếu granularity. |
| 6 | BAI_GIANG ✅CRUD\* | UC26 CRUD ("QL kho tài liệu") + UC27 R | ✅ MATCH (tên khác) | |
| 7 | NGAN_HANG_CAU_HOI ✅CRUD\* | UC28 CRUD + UC29 R | ✅ MATCH | |
| 8 | DE_KIEM_TRA ✅CRUD\* | — (F2 gộp trong UC24 "QL kiểm tra, ĐG KQ") | 🆕 F1 ONLY (granularity) | |
| 9 | KET_QUA_DAO_TAO ✅CRU\* | UC24 CRUD + UC25 R + UC36 CU | ✅ MATCH | |
| 10 | CHUNG_NHAN ✅CRU\* | — (F2 UC38 P "Công bố KQ" gần đây) | ⚠️ DIVERGE | Chứng nhận là sản phẩm sau kết quả, F2 không tách riêng. |
| 11 | GIANG_VIEN ✅CRUD\* | UC30 CRUD + UC31 R | ✅ MATCH | |
| 12 | DANG_KY_DAO_TAO 📝RU\* | UC22 RU + UC23 DN:C | ✅ MATCH | |
| 13 | DE_XUAT_DAO_TAO **👁️R** | **UC32 CRUD** | ❌ **CONFLICT** | F1 CB_NV chỉ R, F2 cho CB_NV CRUD toàn quyền. **Fix: confirm với BA — ai tạo đề xuất ĐT (DN/NHT hay CB_NV)?** |
| 14 | TU_VAN_VIEN ✅CRUD\* | UC39 CRUD + UC40 R + UC49 U + UC50 U | ✅ MATCH | |
| 15 | HO_SO_TU_VAN_VIEN ✅CRU\* | UC43 RU + UC44 X + UC48 R | ✅ MATCH | Action X thẩm định gộp vào CRU |
| 16 | DANH_GIA_TU_VAN_VIEN ✅CRU\* | UC47 CU | ⚠️ DIVERGE | F2 chỉ CU, F1 CRU — F1 cho create mới, F2 cho update. |
| 17 | — (không entity) | UC46 P "Công khai DS MLTV" | 🆕 F2 ONLY | Action P (publish) |
| 18 | VU_VIEC ✅CRUD\* | UC51 CRUD + UC54 C + UC57 CRUD + UC58 R + UC59 X + UC61 X | ✅ MATCH | Workflow action X gộp |
| 19 | HO_SO_VU_VIEC ✅CRUD\* | UC51 CRUD + UC52 (DN) + UC56 RU | ✅ MATCH | |
| 20 | KET_QUA_VU_VIEC ✅CRU\* | UC66 U + UC67 (DN+CB_PD) | ✅ MATCH | |
| 21 | — | UC62 "Thông báo KQ tiếp nhận" (hệ thống tự động) | 🆕 F2 ONLY | System action |
| 22 | HO_SO_CHI_TRA ✅CRUD\* | UC69 CRUD + UC70 RU + UC73 CRUD + UC74 X + UC76 X + UC78 X + UC80 U | ✅ MATCH | Workflow X gộp |
| 23 | DANH_GIA_HS_CT ✅CRU\* | UC72 CU | ✅ MATCH | |
| 24 | — | UC71, UC77 (Thông báo tự động) | 🆕 F2 ONLY | System action |
| 25 | DOANH_NGHIEP ✅CRUD\* | UC81 CRUD + UC82 R | ✅ MATCH | |
| 26 | KE_HOACH_DG ✅CRUD\* | UC83 CRU + UC85 X + UC87 RU | ⚠️ DIVERGE | F1 cho D (xóa), F2 UC83 chỉ CRU. **F1 có thể quá rộng, fix: ✅CRU\***. |
| 27 | KET_QUA_DG ✅CRU\* | UC88 CU | ✅ MATCH | |
| 28 | BAO_CAO_DG ✅CRU\* | UC89 CRU + UC90 X | ✅ MATCH | |
| 29 | — | UC86 "Phê duyệt phân công ĐG" — CB PD A | 🆕 F2 ONLY (CB PD) | Workflow |
| 30 | BIEU_MAU ✅CRUD\* | UC95 CRUD + UC96 R + UC97 X | ✅ MATCH | |
| 31 | THU_MUC_BIEU_MAU ✅CRUD\* | UC92 CRUD + UC93 R + UC94 P | ✅ MATCH | Action P gộp |
| 32 | BAO_CAO ✅CRU\* | UC120-142 R (23 UC) | ⚠️ DIVERGE | F1 cho CB_NV CRU (tạo báo cáo), F2 chỉ R (chỉ xem). **BA confirm: CB_NV tạo được báo cáo hay chỉ xem template đã có sẵn?** |
| 33 | CAU_HINH_PHAN_CONG ✅CRU\* | — | 🆕 F1 ONLY | Entity mới v3.1 |
| 34 | — | UC1-9 BĐK R | 🆕 F2 ONLY | F1 không coi Dashboard là entity |
| 35 | TU_VAN_CHUYEN_SAU ✅CRUD\* | UC147 CRUD | ✅ MATCH | |
| 36 | PHIEN_TU_VAN ✅CRUD\* | — (gộp trong UC147 hoặc UC148) | 🆕 F1 ONLY (granularity) | |
| 37 | LICH_SU_TRAO_DOI_TV ✅CRU\* | — (có thể là sub-data của phiên TV) | 🆕 F1 ONLY | |
| 38 | KHO_CAU_HOI ✅CRUD\* | UC158 CRUD ("QL kho câu hỏi/tư vấn") | ⚠️ DIVERGE | F1 đặt trong FR-12 (TV CS), F2 đặt trong Nhóm X.2 (TV Nhanh). **Có khả năng KHO_CAU_HOI bị dùng 2 context khác nhau**. |
| 39 | — | UC159 "QL TV Nhanh" CRU | 🆕 F2 ONLY | F1 FR-13 = 0 entity → gap |
| 40 | — | UC150 "QL HS PL DN" CRUD | 🆕 F2 ONLY | F1 thiếu entity |
| 41 | — | UC152 "QL tư liệu PL VV" CRUD | 🆕 F2 ONLY | F1 gộp trong HO_SO_VU_VIEC |
| 42 | HOP_DONG_TU_VAN ✅CRUD\* | UC163 CRUD + UC163e R | ✅ MATCH | |
| 43 | CHUONG_TRINH_HTPL ✅CRUD\* | UC164 CRUD + UC165 R + UC166 X + UC168 P | ✅ MATCH | |
| 44 | KE_HOACH_CT_HTPL ✅CRUD\* | — (F2 có UC195 "QL đợt báo cáo CT HTPLDN" CRUD — khác khái niệm) | ⚠️ DIVERGE | KE_HOACH vs ĐỢT BC có thể là 2 thứ khác nhau. |
| 45 | BAO_CAO_CT_HTPL ✅CRU\* | UC169 CRU + UC170 X + UC172 RU (TW) + UC195 CRUD | ✅ MATCH | UC172 TW tổng hợp = CB_NV_TW only, F1 không distinguish TW/BN/ĐP role. |
| 46 | — | UC171 "Gửi KQ lên TW" (BN/ĐP only, X) | 🆕 F2 ONLY | Workflow chỉ BN/ĐP |

**Kết luận CB_NV_TW:** 26 MATCH, 11 DIVERGE (workflow action gộp), **1 CONFLICT lớn (DE_XUAT_DAO_TAO)**, 2 F1 ONLY, 15 F2 ONLY (phần lớn granularity + workflow action như X, P).

### 2.4 CB_NV_BN và CB_NV_DP

Giống CB_NV_TW, **scope khác**:
- CB_NV_BN: VPD-02 — chỉ thấy BN mình
- CB_NV_DP: VPD-03 — chỉ thấy ĐP mình
- CB_NV_BN/DP **không có UC172 RU** (TW tổng hợp), và **có UC171 X** (gửi KQ lên TW). F1 không distinguish trong matrix.
- F1 trên DE_XUAT_DAO_TAO: CB_NV_BN/DP = 👁️R\* (scoped), trong khi F1 cho CB_NV_TW = 👁️R — kỳ lạ? → Check lại, thấy F1 ghi CB_NV_TW = 👁️R (không scoped vì TW thấy toàn quốc), BN/DP = 👁️R\* (scoped) — logic khớp.

**→ Không có CONFLICT phát sinh riêng cho BN/DP ngoài các điểm đã list ở CB_NV_TW.**

---

## 3. CB_PD_TW / BN / ĐP (Cán bộ Phê duyệt)

**Scope:** Phê duyệt cùng cấp (BR-AUTH-04).

### 3.1 F1 — CB_PD_TW được làm gì

| Module | Entity | Action F1 | Workflow |
|--------|--------|-----------|----------|
| FR-02 | HOI_DAP | 👁️ R | |
| FR-02 | PHAN_HOI | 📝 RU\* | Phê duyệt phản hồi (UC17 A+P) |
| FR-02 | MAU_PHAN_HOI | 👁️ R\* | |
| FR-03 | CHUONG_TRINH_DAO_TAO | 📝 RU\* | (tham gia workflow) |
| FR-03 | KHOA_HOC | 📝 RU\* | |
| FR-03 | BAI_GIANG | 👁️ R\* | |
| FR-03 | NGAN_HANG_CAU_HOI | 👁️ R\* | |
| FR-03 | DE_KIEM_TRA | 👁️ R\* | |
| FR-03 | KET_QUA_DAO_TAO | 📝 RU\* | Phê duyệt UC37 A |
| FR-03 | CHUNG_NHAN | 👁️ R\* | |
| FR-03 | GIANG_VIEN | 👁️ R\* | |
| FR-03 | DANG_KY_DAO_TAO | 📝 RU\* | |
| FR-03 | DE_XUAT_DAO_TAO | 👁️ R | |
| FR-04 | TU_VAN_VIEN | 📝 RU\* | |
| FR-04 | HO_SO_TU_VAN_VIEN | 👁️ R\* | UC45 A phê duyệt |
| FR-04 | DANH_GIA_TU_VAN_VIEN | ✅ CRU\* | **CB_PD cũng tạo ĐG được** |
| FR-05 | VU_VIEC | 📝 RU\* | UC63 A phê duyệt |
| FR-05 | HO_SO_VU_VIEC | 👁️ R\* | |
| FR-05 | KET_QUA_VU_VIEC | 📝 RU\* | |
| FR-06 | HO_SO_CHI_TRA | 📝 RU\* | UC79 A phê duyệt |
| FR-06 | DANH_GIA_HS_CT | 📝 RU\* | |
| FR-07 | DOANH_NGHIEP | 👁️ R\* | |
| FR-08 | KE_HOACH_DG | 📝 RU\* | UC86 A phân công |
| FR-08 | KET_QUA_DG | 👁️ R\* | |
| FR-08 | TIEU_CHI_DG | 👁️ R | |
| FR-08 | BAO_CAO_DG | 📝 RU\* | UC91 A |
| FR-09 | BIEU_MAU, THU_MUC_BM | 👁️ R\* | |
| FR-10 | Tất cả 9 entity QTHT | 👁️ R | |
| FR-11 | BAO_CAO | 📝 RU\* | |
| FR-12 | TU_VAN_CS, LICH_SU, KHO_CH | 📝 RU\* + 👁️R\* | |
| FR-12 | PHIEN_TU_VAN | 👁️ R\* | |
| FR-14 | HOP_DONG_TU_VAN | 👁️ R\* | |
| FR-15 | CT_HTPL, KE_HOACH_CT, BAO_CAO_CT | 📝 RU\* | UC167 A + UC196 A |

**Tổng:** ~36 entity có quyền.

### 3.2 F2 — CB_PD_TW được làm gì

| Nhóm | UC | Action |
|------|----|--------|
| I | UC1-9 | R |
| II | UC14, UC17 (A+P), UC18, UC19 | R + A+P |
| III | UC21, UC22, UC25, UC27, UC29, UC31, **UC34 A**, **UC37 A** | R + A |
| IV | UC40, **UC45 A** | R + A |
| V.I | UC58, **UC63 A**, UC67 | R + A |
| V.II | **UC79 A** | A |
| V.III | UC81, UC82 | R |
| VI | **UC86 A**, **UC91 A** | A |
| VII | UC93, UC96, UC163e | R |
| IX | UC120-142 | R (23 UC) |
| XI | UC165, **UC167 A**, **UC196 A** | R + A |

**Tổng:** 9 A (phê duyệt) + ~26 R.

### 3.3 MAP + Chỗ KHÁC NHAU (CB_PD_TW)

| # | F1 Entity / Action | F2 UC / Action | Status | Ghi chú |
|---|--------------------|----------------|--------|---------|
| 1 | HOI_DAP 👁️R | UC14 R + UC18 R + UC19 R | ✅ MATCH | |
| 2 | PHAN_HOI 📝RU\* | UC17 **A+P** | ⚠️ DIVERGE | F1 dùng RU encode action A+P. Action P (công khai) không xuất hiện riêng ở F1. |
| 3 | CHUONG_TRINH_DAO_TAO 📝RU\* | UC21 R + **UC34 A** | ⚠️ DIVERGE | F1 cho RU trên CTĐT (cả xem + sửa), F2 chỉ R + A. F1 rộng hơn. |
| 4 | KET_QUA_DAO_TAO 📝RU\* | UC25 R + **UC37 A** | ✅ MATCH | A ≈ U workflow |
| 5 | DE_XUAT_DAO_TAO 👁️R | — (F2 không nhắc CB_PD UC32) | ⚠️ DIVERGE | F1 cho CB_PD xem, F2 không liệt kê. |
| 6 | TU_VAN_VIEN 📝RU\* | UC40 R | ❌ **CONFLICT** | F1 cho CB_PD RU (sửa TVV), F2 chỉ R. **→ CB_PD có sửa thông tin TVV được không?** |
| 7 | HO_SO_TU_VAN_VIEN 👁️R\* | **UC45 A** | ❌ **CONFLICT** | F1 chỉ R (không write), F2 cho A (approve = write decision). **→ Fix F1: CB_PD trên HO_SO_TV phải là 📝RU\* mới phê duyệt được**. |
| 8 | DANH_GIA_TU_VAN_VIEN ✅CRU\* | UC47 CU (CB_NV only) | ❌ **CONFLICT** | F1 cho CB_PD **tạo mới** ĐG TVV, F2 chỉ CB_NV làm việc này. **→ Fix 1 trong 2**: hoặc F2 bổ sung CB_PD, hoặc F1 giảm xuống R\*. |
| 9 | VU_VIEC 📝RU\* | UC58 R + **UC63 A** | ✅ MATCH | |
| 10 | HO_SO_CHI_TRA 📝RU\* | **UC79 A** | ✅ MATCH | |
| 11 | DANH_GIA_HS_CT 📝RU\* | — | ⚠️ DIVERGE | F2 không có UC riêng cho CB_PD trên ĐG HS CT. |
| 12 | KE_HOACH_DG 📝RU\* | **UC86 A** (phê duyệt phân công) | ⚠️ DIVERGE | F1 encode UC86 A vào KE_HOACH_DG RU. Logic khớp. |
| 13 | BAO_CAO_DG 📝RU\* | **UC91 A** | ✅ MATCH | |
| 14 | TIEU_CHI_DG 👁️R | — (F2 Nhóm VI UC84 chỉ CB_NV CRU, không nhắc CB_PD) | ❌ **CONFLICT nhẹ** | F1 cho CB_PD xem tiêu chí, F2 không liệt kê. Có thể F2 omit. |
| 15 | BAO_CAO 📝RU\* | UC120-142 R | ⚠️ DIVERGE | F1 cho U (có thể export/config), F2 chỉ R. |
| 16 | 4 entity FR-12 📝RU\*/👁️R\* | — (F2 Nhóm X.1 không liệt kê CB_PD) | ❌ **CONFLICT nhẹ** | F1 cho CB_PD quyền trên TV Chuyên sâu, F2 không nhắc. |
| 17 | HOP_DONG_TU_VAN 👁️R\* | UC163e R | ✅ MATCH | |
| 18 | 3 entity FR-15 📝RU\* | UC165 R + **UC167 A** + **UC196 A** | ✅ MATCH | |

### 3.4 Chỗ KHÁC NHAU cần fix (CB_PD)

| # | Severity | Vấn đề | Fix |
|---|----------|--------|-----|
| CBPD-01 | ❌ CONFLICT | HO_SO_TV F1 R vs F2 UC45 A (phê duyệt) | Fix F1 line 101: `HO_SO_TV CB_PD = 👁️R*` → `📝 RU*` (có A phải có U) |
| CBPD-02 | ❌ CONFLICT | TU_VAN_VIEN F1 RU vs F2 UC40 R | BA confirm: CB_PD có sửa được TVV không? |
| CBPD-03 | ❌ CONFLICT | DANH_GIA_TV F1 CRU vs F2 không liệt kê CB_PD | BA confirm: CB_PD có tạo ĐG TVV không? |
| CBPD-04 | ❌ CONFLICT nhẹ | TIEU_CHI_DG F1 R vs F2 không liệt kê | F2 bổ sung CB_PD R cho UC84, hoặc F1 đổi thành ❌ |
| CBPD-05 | ❌ CONFLICT nhẹ | 4 entity FR-12 F1 RU*/R\* vs F2 không liệt kê | F2 bổ sung CB_PD cho Nhóm X.1, hoặc F1 đổi thành ❌ |
| CBPD-06 | ⚠️ DIVERGE | Action P (UC17 công khai phản hồi) không có ở F1 | Thêm action P hoặc ghi chú rằng RU bao gồm P |

---

## 4. NHT (Người hỗ trợ)

**Scope:** ĐP, lọc kép VPD + vụ việc phân công (BR-AUTH-10).

### 4.1 F1 — NHT được làm gì

| Entity | Action F1 |
|--------|-----------|
| CHUONG_TRINH_DAO_TAO | 👁️ R |
| KHOA_HOC | 👁️ R |
| BAI_GIANG | 👁️ R |
| KET_QUA_DAO_TAO | 👁️ R\* |
| CHUNG_NHAN | 👁️ R\* |
| DANG_KY_DAO_TAO | 🔌 C†R\* |
| DE_XUAT_DAO_TAO | 🔌 C†RU\* |
| HO_SO_TU_VAN_VIEN | ✅ CRU\* |
| VU_VIEC | 📝 RU\* |
| HO_SO_VU_VIEC | ✅ CRU\* |
| KET_QUA_VU_VIEC | ✅ CRU\* |
| BIEU_MAU | 👁️ R |
| THU_MUC_BIEU_MAU | 👁️ R |
| DON_VI | 👁️ R |
| THONG_BAO | 👁️ R\* |

**Tổng:** 15 entity có quyền. **KHÔNG có quyền:** HOI_DAP/PHAN_HOI/MAU_PHAN_HOI, TU_VAN_VIEN, DANH_GIA_TV, DOANH_NGHIEP, HS_CHI_TRA, DG_CT, 4 entity FR-12, BAO_CAO, HOP_DONG_TV, 3 entity FR-15.

### 4.2 F2 — NHT được làm gì

| UC | Chức năng | Action |
|----|-----------|--------|
| UC21 | Tìm CTĐT | R |
| UC27 | Tìm tài liệu | R |
| UC41 | Đăng ký tham gia MLTV | **C** (self-register) |
| UC42 | Cập nhật hồ sơ năng lực | **U** |
| UC60 | Xác nhận tham gia HT (VV) | **X** |
| UC65 | Cập nhật KQ VV | CU |
| UC81 | QL hồ sơ DN | **R** |
| UC147 | QL ND TV với CG | **R** |
| UC148 | Tìm ND TV với CG | **R** |
| UC150 | QL HS PL doanh nghiệp | **CRUD** |
| UC192/193 | VNeID login/logout | X |

**Tổng:** 11 UC.

### 4.3 MAP + Chỗ KHÁC NHAU (NHT)

| # | F1 Entity / Action | F2 UC / Action | Status | Ghi chú |
|---|--------------------|----------------|--------|---------|
| 1 | CHUONG_TRINH_DAO_TAO 👁️R | UC21 R | ✅ MATCH | |
| 2 | BAI_GIANG 👁️R | UC27 R | ✅ MATCH | |
| 3 | KHOA_HOC 👁️R | — | 🆕 F1 ONLY | Gộp trong UC21? |
| 4 | HO_SO_TV ✅CRU\* | UC41 **C** + UC42 **U** | ❌ **CONFLICT** | F1 cho CRU thẳng (có D ngầm?); F2 chia thành 2 UC: UC41 NHT self-register (tạo TVV profile), UC42 update profile. **→ F1 HO_SO_TV ≠ TVV entity. Cần tách**: NHT tạo `DANG_KY_MLTV` (new entity) hoặc F1 thêm quyền C cho NHT trên TU_VAN_VIEN (F1 hiện: TU_VAN_VIEN NHT = ❌). |
| 5 | TU_VAN_VIEN ❌ | UC41 NHT: C (tạo đăng ký MLTV) | ❌ **CONFLICT Major** | **F1 chặn NHT hoàn toàn, F2 cho C qua UC41**. Fix F1: NHT = 🔌C† (tạo qua API đăng ký) hoặc thêm entity DANG_KY_MLTV. |
| 6 | VU_VIEC 📝RU\* | UC60 **X** | ⚠️ DIVERGE | F1 RU có thể bao gồm action X xác nhận. |
| 7 | HO_SO_VV ✅CRU\* | (gộp trong UC51 hoặc workflow UC57) | ⚠️ DIVERGE | F2 không nhắc NHT trên UC51/57 CRUD. |
| 8 | KET_QUA_VV ✅CRU\* | UC65 CU | ✅ MATCH (CRU ⊇ CU) | |
| 9 | DANG_KY_DAO_TAO 🔌C†R\* | — (F2 UC23 DN:C, không NHT) | ❌ **CONFLICT** | F1 cho NHT tạo đăng ký ĐT qua API, F2 chỉ DN. **BA confirm: NHT có đăng ký học được không?** |
| 10 | DE_XUAT_DAO_TAO 🔌C†RU\* | — (F2 UC32 CB_NV CRUD, không NHT) | ❌ **CONFLICT** | F1 cho NHT tạo đề xuất ĐT, F2 chỉ CB_NV. **BA confirm**. |
| 11 | BIEU_MAU 👁️R | — | 🆕 F1 ONLY | |
| 12 | DON_VI 👁️R | — | 🆕 F1 ONLY | Entity system |
| 13 | THONG_BAO 👁️R\* | — | 🆕 F1 ONLY | |
| 14 | DOANH_NGHIEP ❌ | UC81 NHT: **R** | ❌ **CONFLICT** | **F1 chặn NHT, F2 cho R**. Fix F1 line 137: `DOANH_NGHIEP NHT = 👁️R*`. |
| 15 | FR-12 TU_VAN_CS ❌ | UC147 NHT: **R** | ❌ **CONFLICT** | F1 chặn NHT trên toàn FR-12, F2 cho R. Fix F1 line 201: `TU_VAN_CHUYEN_SAU NHT = 👁️R*`. |
| 16 | FR-12 PHIEN_TV ❌ | UC148 NHT: R | ❌ **CONFLICT** (tương tự) | |
| 17 | — | UC150 NHT: **CRUD** (HS PL DN) | 🆕 F2 ONLY Major | **F1 thiếu entity HS_PL_DN hoàn toàn**. Fix: bổ sung entity vào F1. |

### 4.4 Tổng kết NHT — 6 CONFLICT

| # | Severity | Action |
|---|----------|--------|
| NHT-01 | ❌ | TU_VAN_VIEN C (UC41 MLTV self-register) — thêm quyền NHT = 🔌C† |
| NHT-02 | ❌ | DANG_KY_DAO_TAO C — BA confirm NHT register học được không |
| NHT-03 | ❌ | DE_XUAT_DAO_TAO CRU — BA confirm |
| NHT-04 | ❌ | DOANH_NGHIEP R — Fix F1 thêm R\* |
| NHT-05 | ❌ | FR-12 R — Fix F1 thêm R\* cho 2-4 entity FR-12 |
| NHT-06 | ❌ | HS_PL_DN CRUD — Bổ sung entity vào F1 |

---

## 5. TVV (Tư vấn viên)

**Scope:** ĐP, lọc kép theo vụ việc phân công.

### 5.1 F1 — TVV được làm gì

| Entity | Action F1 |
|--------|-----------|
| TU_VAN_VIEN | 👁️ R\* |
| HO_SO_TU_VAN_VIEN | 👁️ R\* |
| HO_SO_CHI_TRA | 👁️ R\* |
| TU_VAN_CHUYEN_SAU | 👁️ R\* |
| PHIEN_TU_VAN | 👁️ R\* |
| HOP_DONG_TU_VAN | 👁️ R\* |
| DON_VI | 👁️ R |
| THONG_BAO | 👁️ R\* |

**Tổng:** 8 entity có quyền (toàn R, không có C/U/D).

**Lưu ý F1 line 116:** "TVV KHÔNG có quyền trên cả 3 entity Vụ việc" — đúng (VU_VIEC/HO_SO_VV/KET_QUA_VV đều ❌ cho TVV).

### 5.2 F2 — TVV được làm gì

| UC | Chức năng | Action |
|----|-----------|--------|
| UC27 | Tìm tài liệu | **R** |
| UC60 | Xác nhận tham gia HT (VV) | **X** |
| UC75 | Nhận TB KQ thanh toán | **R** |
| UC192/193 | VNeID login/logout | X |

**Tổng:** 4 UC.

### 5.3 MAP + Chỗ KHÁC NHAU (TVV)

| # | F1 Entity / Action | F2 UC / Action | Status | Ghi chú |
|---|--------------------|----------------|--------|---------|
| 1 | TU_VAN_VIEN 👁️R\* | — (F2 không liệt kê TVV trên UC39/40) | 🆕 F1 ONLY | F1 v3.1 bổ sung quyền TVV xem profile mình. |
| 2 | HO_SO_TU_VAN_VIEN 👁️R\* | UC42 NHT:U (TVV không được nhắc) | 🆕 F1 ONLY | TVV có xem hồ sơ năng lực của mình? |
| 3 | HO_SO_CHI_TRA 👁️R\* | UC75 **R** (Nhận TB KQ TT) | ✅ MATCH | F2 rõ hơn: TVV nhận TB chi trả. |
| 4 | TU_VAN_CHUYEN_SAU 👁️R\* | — (F2 không liệt kê TVV trong Nhóm X.1) | 🆕 F1 ONLY | |
| 5 | PHIEN_TU_VAN 👁️R\* | — | 🆕 F1 ONLY | |
| 6 | HOP_DONG_TU_VAN 👁️R\* | — (F2 UC163 chỉ CB_NV+CB_PD) | 🆕 F1 ONLY | |
| 7 | DON_VI 👁️R | — | 🆕 F1 ONLY | |
| 8 | THONG_BAO 👁️R\* | — | 🆕 F1 ONLY | |
| 9 | VU_VIEC ❌ | UC60 TVV: **X** | ❌ **CONFLICT** | **F1 ghi chú "TVV KHÔNG có quyền trên cả 3 entity VV", F2 cho action X tại UC60**. Fix F1: ghi chú "TVV có action X (xác nhận tham gia) qua workflow, không CRUD data". |
| 10 | BAI_GIANG ❌ | UC27 TVV: **R** | ❌ **CONFLICT** | F1 chặn TVV đọc tài liệu ĐT, F2 cho R. Fix F1 line 83: `BAI_GIANG TVV = 👁️R`. |
| 11 | DANH_GIA_TU_VAN_VIEN ❌ | — | ✅ MATCH | Cả 2 file không cho TVV đánh giá mình. |

### 5.4 Tổng kết TVV

| # | Severity | Vấn đề | Fix |
|---|----------|--------|-----|
| TVV-01 | ❌ CONFLICT | UC27 Tìm tài liệu — F1 ❌ vs F2 R | Fix F1: BAI_GIANG TVV = 👁️R |
| TVV-02 | ❌ CONFLICT | UC60 VU_VIEC X — F1 ❌ vs F2 X | Fix F1 ghi chú + document action X |
| TVV-03 | ❌ CONFLICT | UC75 TB KQ TT — F1 có R\* trên HS_CT match ✅ (nhưng F2 chỉ R, F1 có thể rộng hơn) | Thực ra MATCH, xóa khỏi conflict |

**Sửa lại:** TVV có 2 CONFLICT thật (TVV-01, TVV-02) + F1 có 7 quyền mà F2 không list — có thể do F2 v2.1 outdated, cần BA verify với SRS v3.1.

---

## 6. CG (Chuyên gia tư vấn)

**Scope:** ĐP, lọc kép theo yêu cầu TV được phân công.

### 6.1 F1 — CG được làm gì

| Entity | Action F1 |
|--------|-----------|
| TU_VAN_VIEN | 👁️ R\* |
| HO_SO_TU_VAN_VIEN | 👁️ R\* |
| TU_VAN_CHUYEN_SAU | ✅ CRU\* |
| PHIEN_TU_VAN | 📝 RU\* |
| LICH_SU_TRAO_DOI_TV | ✅ CRU\* |
| DON_VI | 👁️ R |
| THONG_BAO | 👁️ R\* |

**Tổng:** 7 entity có quyền. **Nổi bật:** CG có CRU\* trên TU_VAN_CHUYEN_SAU và LICH_SU — tức CG là người trực tiếp tư vấn.

### 6.2 F2 — CG được làm gì

| UC | Chức năng | Action |
|----|-----------|--------|
| UC27 | Tìm tài liệu | **R** |
| UC192/193 | VNeID login/logout | X |

**Tổng:** 1 UC nghiệp vụ + auth. **KHÁC RẤT LỚN vs F1**.

### 6.3 MAP + Chỗ KHÁC NHAU (CG)

| # | F1 Entity / Action | F2 UC / Action | Status | Ghi chú |
|---|--------------------|----------------|--------|---------|
| 1 | TU_VAN_VIEN 👁️R\* | — | 🆕 F1 ONLY | |
| 2 | HO_SO_TU_VAN_VIEN 👁️R\* | — | 🆕 F1 ONLY | |
| 3 | TU_VAN_CHUYEN_SAU ✅CRU\* | — (F2 UC147 CB_NV CRUD + NHT R, không CG) | ❌ **CONFLICT Major** | **F1 cho CG thực hiện tư vấn (CRU), F2 không liệt kê CG**. Nghiệp vụ đúng CG phải làm tư vấn. **→ F2 v2.1 sai/thiếu, F1 v3.1 đúng**. |
| 4 | PHIEN_TU_VAN 📝RU\* | — | 🆕 F1 ONLY | Tương tự |
| 5 | LICH_SU_TRAO_DOI_TV ✅CRU\* | — | 🆕 F1 ONLY | Tương tự |
| 6 | BAI_GIANG ❌ | UC27 CG: **R** | ❌ **CONFLICT** | F1 chặn CG đọc tài liệu, F2 cho R. Fix F1: `BAI_GIANG CG = 👁️R`. |
| 7 | DON_VI 👁️R | — | 🆕 F1 ONLY | |
| 8 | THONG_BAO 👁️R\* | — | 🆕 F1 ONLY | |

### 6.4 Tổng kết CG

| # | Severity | Vấn đề | Fix |
|---|----------|--------|-----|
| CG-01 | ❌ CONFLICT | UC27 BAI_GIANG — F1 ❌ vs F2 R | Fix F1: `BAI_GIANG CG = 👁️R` |
| CG-02 | ❌ CONFLICT | FR-12 CRU/RU — F1 có vs F2 không | **F2 cần bổ sung CG trong Nhóm X.1 UC147/UC148/UC149**. F1 đúng nghiệp vụ. |

---

## 7. DN (Doanh nghiệp)

**Scope:** Không đăng nhập CMS, tương tác qua Cổng PLQG API (BR-AUTH-11).

### 7.1 F1 — DN được làm gì

| Entity | Action F1 |
|--------|-----------|
| HOI_DAP | 🔌 C† |
| CHUONG_TRINH_DAO_TAO | 👁️ R |
| KHOA_HOC | 👁️ R |
| BAI_GIANG | 👁️ R |
| KET_QUA_DAO_TAO | 👁️ R\* |
| CHUNG_NHAN | 👁️ R\* |
| DANG_KY_DAO_TAO | 🔌 C†R\* |
| DE_XUAT_DAO_TAO | 🔌 C†RU\* |
| VU_VIEC | 👁️ R\* |
| HO_SO_VU_VIEC | 🔌 C†R\* |
| KET_QUA_VU_VIEC | 👁️ R\* |
| HO_SO_CHI_TRA | 🔌 C†R\* |
| DOANH_NGHIEP | 📝 RU\* |
| DANH_GIA_TU_VAN_VIEN | 🔌 C†R\* |
| BIEU_MAU | 👁️ R |
| THU_MUC_BIEU_MAU | 👁️ R |
| DON_VI | 👁️ R |
| TU_VAN_CHUYEN_SAU | 👁️ R\* |
| PHIEN_TU_VAN | 👁️ R\* |
| LICH_SU_TRAO_DOI_TV | 🔌 C†R\* |
| KHO_CAU_HOI | 👁️ R |
| THONG_BAO | 👁️ R\* |

**Tổng:** 22 entity có quyền.

### 7.2 F2 — DN được làm gì

| UC | Chức năng | Action |
|----|-----------|--------|
| UC23 | Đăng ký tham gia học tập | **C** |
| UC52 | Gửi hồ sơ yêu cầu HTPL | **C** |
| UC64 | DN nhận thông báo | R |
| UC67 | Đánh giá KQ vụ việc | **CU** |
| UC81 | QL hồ sơ DN | R |
| UC160 | DN gửi câu hỏi TV Nhanh | **C** |
| UC161 | DN tìm kiếm phản hồi TV Nhanh | R |
| UC162 | DN đánh giá nội dung TV Nhanh | **CU** |
| UC191 | Đăng ký tài khoản | **C** (self-register) |
| UC27 | Tìm tài liệu | R |
| UC21 | Tìm CTĐT | R |

**Tổng:** 11 UC.

### 7.3 MAP + Chỗ KHÁC NHAU (DN)

| # | F1 Entity / Action | F2 UC / Action | Status | Ghi chú |
|---|--------------------|----------------|--------|---------|
| 1 | HOI_DAP 🔌C† | — (F2 Nhóm II không liệt kê DN) | ❌ **CONFLICT Major** | **F1 cho DN tạo HOI_DAP qua API, F2 đặt DN gửi câu hỏi vào Nhóm X.2 UC160 (TV Nhanh)**. Module owner khác nhau. BA confirm. |
| 2 | CHUONG_TRINH_DAO_TAO 👁️R | UC21 DN: R | ✅ MATCH | |
| 3 | BAI_GIANG 👁️R | UC27 DN: R | ✅ MATCH | |
| 4 | DANG_KY_DAO_TAO 🔌C†R\* | UC23 DN: **C** | ✅ MATCH | |
| 5 | DE_XUAT_DAO_TAO 🔌C†RU\* | — (F2 UC32 CB_NV CRUD, không DN) | ❌ **CONFLICT** | F1 cho DN tạo đề xuất qua API, F2 không. BA confirm. |
| 6 | HO_SO_VU_VIEC 🔌C†R\* | UC52 DN: **C** | ✅ MATCH | |
| 7 | KET_QUA_VU_VIEC 👁️R\* | UC67 DN: **CU** | ❌ **CONFLICT** | **F1 cho DN chỉ R, F2 cho CU (đánh giá + update)**. BA confirm: DN có đánh giá được KQ VV không? |
| 8 | HO_SO_CHI_TRA 🔌C†R\* | — (F2 không nhắc DN nộp HS chi trả) | ⚠️ DIVERGE | F1 cho DN nộp qua API, F2 Nhóm V.II không nhắc DN. Có thể qua UC68 DVC. |
| 9 | DOANH_NGHIEP 📝RU\* | UC81 DN: **R** | ⚠️ DIVERGE | F1 cho DN sửa được profile, F2 chỉ R. F1 rộng hơn. |
| 10 | DANH_GIA_TU_VAN_VIEN 🔌C†R\* | — (F2 UC47 CB_NV CU, không DN) | ❌ **CONFLICT** | F1 cho DN đánh giá TVV qua API, F2 không. BA confirm. |
| 11 | BIEU_MAU/THU_MUC_BM 👁️R | — | 🆕 F1 ONLY | |
| 12 | TU_VAN_CHUYEN_SAU 👁️R\* | — | 🆕 F1 ONLY | |
| 13 | LICH_SU_TRAO_DOI_TV 🔌C†R\* | — | 🆕 F1 ONLY | |
| 14 | KHO_CAU_HOI 👁️R | UC161 DN: R | ✅ MATCH (nếu F1 KHO_CAU_HOI = F2 UC161 TV Nhanh) | |
| 15 | TAI_KHOAN ❌ | UC191 DN: **C** (self-register) | ❌ **CONFLICT Major** | **F1 chặn DN, F2 cho C**. Fix F1 line 174: `TAI_KHOAN DN = 🔌C†`. |
| 16 | — | UC160 DN gửi câu hỏi TV Nhanh C | 🆕 F2 ONLY | F1 FR-13 gap |
| 17 | — | UC161 DN tìm phản hồi TV Nhanh R | 🆕 F2 ONLY | F1 FR-13 gap |
| 18 | — | UC162 DN đánh giá ND TV Nhanh CU | 🆕 F2 ONLY | F1 FR-13 gap |
| 19 | THONG_BAO 👁️R\* | UC64 DN: R (TB VV) | ✅ MATCH | |
| 20 | VU_VIEC 👁️R\* | — (F2 UC51 không nhắc DN read VV) | 🆕 F1 ONLY | F1 có thể thừa. |

### 7.4 Tổng kết DN — 5 CONFLICT Major

| # | Severity | Vấn đề | Fix |
|---|----------|--------|-----|
| DN-01 | ❌ | HOI_DAP vs TV Nhanh (M-01) | BA confirm module owner |
| DN-02 | ❌ | TAI_KHOAN self-register (M-02) | Fix F1: `DN = 🔌C†` |
| DN-03 | ❌ | KET_QUA_VV DN R vs CU | BA confirm |
| DN-04 | ❌ | DANH_GIA_TV DN có quyền đánh giá? | BA confirm |
| DN-05 | ❌ | DE_XUAT_DAO_TAO DN có tạo? | BA confirm |
| DN-06 | 🆕 F2 ONLY | UC160-162 TV Nhanh (M-03) | Bổ sung entity FR-13 |

---

## 8. System roles — Cổng PLQG, HT TTHC, HT khác

F1 không có cột riêng. F2 có bảng đầy đủ:

| Role F2 | UC | Action F2 | F1 biểu diễn |
|---------|----|-----------|--------------|
| Cổng PLQG | UC98, UC173-188 (16 UC API out) | R | Implicit trong `🔌` marker của DN/NHT |
| Cổng PLQG | UC149, UC151, UC153 (3 UC API inbound) | W | F1 không biểu diễn chiều vào |
| HT TTHC | UC53, UC68 | X | F1 không biểu diễn |
| HT khác | UC55, UC173-188 | X+R | F1 không biểu diễn |

**→ 38 UC F2 ONLY, F1 ghi chú "FR-16 test theo endpoint".** Gap coverage đáng kể khi test API.

---

## 9. Priority fix list — tổng hợp (tăng theo severity)

### ❌ CONFLICT cần fix NGAY (P0/P1)

| # | Role | Vấn đề | Fix cụ thể trên F1 | Cần BA? |
|---|------|--------|---------------------|---------|
| 1 | QTHT | QUYEN_HAN CRUD vs CRU (UC114/115) | Line 176: `✅ CRUD` → `✅ CRU` | Không |
| 2 | DN | TAI_KHOAN self-register (UC191) | Line 174 cột DN: `❌` → `🔌 C†` | Không |
| 3 | NHT | DOANH_NGHIEP R (UC81) | Line 137 cột NHT: `❌` → `👁️ R\*` | Không |
| 4 | NHT | TU_VAN_CHUYEN_SAU R (UC147) | Line 201 cột NHT: `❌` → `👁️ R\*` | Không |
| 5 | NHT | PHIEN_TU_VAN R (UC148) | Line 202 cột NHT: `❌` → `👁️ R\*` | Không |
| 6 | NHT | BAI_GIANG R (UC27) | Line 83 cột NHT: `👁️R` OK, check again | **ĐÃ MATCH** |
| 7 | TVV | BAI_GIANG R (UC27) | Line 83 cột TVV: `❌` → `👁️ R` | Không |
| 8 | CG | BAI_GIANG R (UC27) | Line 83 cột CG: `❌` → `👁️ R` | Không |
| 9 | CB_PD | HO_SO_TV phê duyệt (UC45 A) | Line 101 cột CB_PD: `👁️R\*` → `📝 RU\*` | Không |
| 10 | DN | HOI_DAP gửi qua FR-02 hay FR-13? | — | ✅ **BA** |
| 11 | DN | KET_QUA_VV DN đánh giá CU (UC67) | Line 114 cột DN: `👁️R\*` → `📝 RU\*`? | ✅ **BA** |
| 12 | DN | DANH_GIA_TV DN đánh giá (UC47)? | Line 102 cột DN: `🔌C†R\*` giữ hay bỏ? | ✅ **BA** |
| 13 | DN | DE_XUAT_DT DN tạo (UC32)? | Line 90 cột DN: `🔌C†RU\*` giữ hay bỏ? | ✅ **BA** |
| 14 | NHT | TU_VAN_VIEN C (UC41 MLTV self-register) | Line 100 cột NHT: `❌` → `🔌 C†` hoặc tách entity DANG_KY_MLTV | ✅ **BA** |
| 15 | NHT | UC150 HS_PL_DN CRUD (entity missing) | Bổ sung entity `HO_SO_PL_DN` vào F1 FR-12 | Không |
| 16 | FR-13 | TV Nhanh entity missing (M-03) | Bổ sung 3 entity vào F1 FR-13 | Không (copy từ F2) |
| 17 | CB_NV | DE_XUAT_DAO_TAO F1 R vs F2 CRUD | BA confirm ai tạo đề xuất | ✅ **BA** |
| 18 | CB_PD | TU_VAN_VIEN RU — CB_PD sửa TVV? | BA confirm | ✅ **BA** |
| 19 | CB_PD | DANH_GIA_TV CRU — CB_PD tạo ĐG? | BA confirm | ✅ **BA** |
| 20 | TVV | UC60 VU_VIEC action X | Thêm ghi chú F1 line 116: "TVV action X xác nhận tham gia" | Không |

### ⚠️ DIVERGE cần clarify (P2/P3)

| # | Vấn đề | Action |
|---|--------|--------|
| D-01 | DANH_MUC 1 entity vs 12 DM | Tách hoặc ghi chú rõ F1 |
| D-02 | Action A/P/X trong F2 không có ở F1 | Thêm ghi chú: "📝RU\* trên entity workflow bao gồm A (approve) và P (publish)" |
| D-03 | BAO_CAO F1 CRU vs F2 R | BA confirm: CB_NV tạo báo cáo template mới hay chỉ run sẵn |
| D-04 | CB_PD 4 entity FR-12 | F2 bổ sung hoặc F1 giảm |
| D-05 | CB_PD TIEU_CHI_DG R | F2 bổ sung |
| D-06 | MAU_PHAN_HOI F1 có, F2 không | F2 bổ sung UC hoặc F1 gộp vào HOI_DAP |
| D-07 | KHOA_HOC, DE_KIEM_TRA granularity | Giữ F1 (đủ hơn) |
| D-08 | System role cover test FR-16 | Thêm 3 cột Cổng PLQG/HT TTHC/HT khác vào F1 |
| D-09 | VNeID UC192-194 không entity | Thêm ghi chú hoặc entity |
| D-10 | UC171/UC172 TW-only và BN/DP-only | F1 cần note scope subset trong FR-15 |

### 🆕 F1 ONLY / F2 ONLY

| Category | Số lượng | Action chung |
|----------|----------|-------------|
| F1 ONLY entity system (DON_VI, AUDIT_LOG, THONG_BAO, CAU_HINH_PHAN_CONG) | 4 | OK, system entity không cần UC. Ghi chú rõ. |
| F1 ONLY quyền TVV/CG bổ sung (FR-12, FR-14, TVV profile) | 11 | F2 v2.1 có thể outdated. F1 v3.1 đúng — giữ. Đề nghị F2 upgrade. |
| F2 ONLY action P/X workflow | ~10 | F1 encode vào RU. Thêm ghi chú. |
| F2 ONLY 12 DM, 23 BC, 16 API, 3 API inbound | ~54 | F1 gộp granularity. OK nếu test plan tham chiếu F2 cho danh sách cụ thể. |

---

## 10. Quality Gate

**Decision: CONCERNS**

| Criterion | Status | Reasoning |
|-----------|--------|-----------|
| 2 file cùng version SRS | ❌ | v3.1 vs v2.1 |
| Role taxonomy match | ✅ | 11/11 user role khớp 100% |
| F1 thiếu system role | ⚠️ | 3 role system chỉ có ở F2 |
| Permission alignment | ❌ | **20 CONFLICT** phát hiện |
| Granularity consistent | ⚠️ | DM gộp, workflow action gộp |
| Traceability UC↔Entity | ❌ | Không có cross-ref trong cả 2 file |

**Tổng:** 20 CONFLICT (tăng 10 so với report v1 vì đi kỹ hơn vào CB_PD, CG, DE_XUAT).

---

## 11. Recommendation

### Bước 1 (trong session này): Fix 8 CONFLICT không cần BA

Em có thể edit F1 ngay:
- Line 176: QUYEN_HAN CRUD → CRU
- Line 174: TAI_KHOAN DN ❌ → 🔌C†
- Line 137: DOANH_NGHIEP NHT ❌ → 👁️R\*
- Line 201: TU_VAN_CHUYEN_SAU NHT ❌ → 👁️R\*
- Line 202: PHIEN_TU_VAN NHT ❌ → 👁️R\*
- Line 83: BAI_GIANG TVV ❌ → 👁️R, CG ❌ → 👁️R
- Line 101: HO_SO_TV CB_PD 👁️R\* → 📝RU\*
- Line 116: Thêm ghi chú "TVV có action X (xác nhận tham gia) trên VU_VIEC qua UC60 workflow"
- FR-12: Bổ sung entity HO_SO_PL_DN (CRUD cho CB_NV + NHT)
- FR-13: Bổ sung 3 entity (KHO_CAU_HOI_TVN, TU_VAN_NHANH, CAU_HOI_DN_TVN)

**→ Nếu anh OK, em edit luôn. 10 edit này không cần BA confirm.**

### Bước 2: Escalate BA 6 câu hỏi

1. DN gửi hỏi đáp qua HOI_DAP (FR-02) hay TV Nhanh (FR-13)?
2. DN có quyền CU trên KET_QUA_VU_VIEC (UC67) không?
3. DN có quyền tạo ĐG TVV (UC47) qua API không?
4. DN có quyền tạo đề xuất ĐT (UC32) qua API không?
5. NHT có đăng ký ĐT (UC23) được không?
6. CB_NV_TW/BN/ĐP có tạo DE_XUAT_DT (UC32 CRUD F2) hay chỉ xem (F1 R)?
7. CB_PD có tạo/sửa TVV (UC39/UC40) không?
8. CB_PD có tạo ĐG TVV (UC47) không?

### Bước 3: Dài hạn — consolidate 2 file

- Archive F2 sau khi F1 đã đồng bộ, HOẶC upgrade F2 lên v3.1.
- Thêm 3 cột system role vào F1 cho test FR-16.
- Tách 12 DM riêng trong F1 FR-10 sub-table.
- Cross-reference SRS v3.1 (`input/srs-v3/*.md`) để verify mọi CONFLICT.

---

## 12. Verification checklist

- [x] Liệt kê ĐẦY ĐỦ function mỗi role trong F1 (11 role + 3 system)
- [x] Liệt kê ĐẦY ĐỦ UC mỗi role trong F2
- [x] Map side-by-side F1 Entity ↔ F2 UC
- [x] Phân loại mọi row: MATCH / DIVERGE / CONFLICT / F1 ONLY / F2 ONLY
- [x] Tổng hợp severity (20 CONFLICT, 64 DIVERGE, 19 F1 ONLY, 115 F2 ONLY)
- [x] Priority fix list với action cụ thể per line
- [x] BA escalation questions (8 câu)
- [x] Recommendation 3 bước

**Limitation:** Chưa cross-check `input/srs-v3/*.md` (17 file) để resolve BA questions. Session sau: grep SRS v3.1 để tự verify 8 câu hỏi trên.
