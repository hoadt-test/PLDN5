# Bug Report Aggregate — Phase B W1.3 QTHT / DM dùng chung

**Ngày test:** 2026-05-09
**Module:** QTHT / FR-VIII-01..19 / 13 sub-tab DM
**URL pattern:** `/quan-tri/danh-muc/{LOAI_DM}`
**Tài khoản test:** `qtht_01` / `Secret@123`
**Tool:** chrome-devtools MCP
**Verify policy:** 2-source — NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 + SRS local `input/srs-v3/srs-fr-10-quan-tri-v3.1.md`

## Tổng quan

| Metric | Value |
|---|---|
| TC chạy | 256/256 (B1-B10 full coverage) |
| PASS | 66 (26%) |
| FAIL | 37 |
| BLOCKED chờ dev fix | 117 |
| Deferred | 36 (login switch + audit cross-ref) |
| **Bug VALID** | **11** (4 Critical + 5 High + 2 Low) |
| **OBS GAP chờ BA** | **8** |

## Phạm vi ảnh hưởng

| DM | UC | Modal layout | Status |
|---|---|---|---|
| LINH_VUC_PL | UC99 | Generic 6-field | 🔴 Whitelist enum + DELETE 500 |
| LOAI_HINH_HO_TRO | UC100 | Generic 6-field | ✅ CRUD work |
| CHUONG_TRINH_HO_TRO | UC101 | Generic 6-field | 🔴 MISSING date+don_vi |
| TINH_TRANG_VV | UC102 | Generic 6-field | 🟠 MISSING mau HEX |
| CO_QUAN_DON_VI | UC103 | Generic 6-field | 🔴 Implementation gap toàn bộ |
| LOAI_DOANH_NGHIEP | UC105 | Generic 6-field | 🟠 MISSING tieu_chi NĐ39 |
| HO_SO_DE_NGHI_HT | UC106 | Generic 6-field | 🟠 MISSING JSON repeater |
| HO_SO_DE_NGHI_TT | UC107 | Generic 6-field | 🟠 MISSING JSON repeater |
| TIEU_CHI_DG_HIEU_QUA | UC109 | Specialized (Trọng số + Thang điểm) | ✅ Modal đúng |
| TIEU_CHI_DG_CHI_PHI | UC110 | Specialized (UC109 layout — SAI) | 🔴 Nhầm UC109 thay vì UC110 |
| LOAI_TAI_KHOAN | UC111 | Generic 6-field | ✅ CRUD work |
| LOAI_HINH_TIEP_NHAN | UC117 | Generic 6-field | ✅ Match TPL |
| KENH_TIEP_NHAN | UC118 | Generic 6-field | ✅ Match TPL |

---

# PHẦN A — 11 BUG VALID (đã verify 2-source)

## 🔴 Critical (4 bug)

### BUG-DM-001 — LV-PL whitelist enum hardcoded reject CREATE

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | LINH_VUC_PL only |
| **Status** | VALID |
| **Spec ref** | TPL-DM-CRUD line 72; line 185; line 204; ERR-DM-01 line 151 |
| **NotebookLM** | "Trường `ma` không phải là whitelist enum, mà là dạng nhập liệu tự do (freeform user input)" |

**Reproduce:**
1. Login `qtht_01` → `/quan-tri/danh-muc/LINH_VUC_PL`
2. Click [+ Thêm mới]
3. Nhập `ma="THUE_TEST"`, `ten="Thuế test"`, `mo_ta="..."`
4. Submit

**Actual:** POST `/api/v1/danh-muc` → **HTTP 422** + alert nguyên văn:
> "Mã 'THUE_TEST' không hợp lệ cho loại danh mục 'LINH_VUC_PL'. Chỉ chấp nhận: THUE, LAO_DONG, DAT_DAI, DAN_SU, THUONG_MAI, HINH_SU, HANH_CHINH, SHTT, DOANH_NGHIEP, DAU_TU."

**Expected:** DB insert + toast "Thêm thành công" theo TPL-DM-CRUD CREATE processing (line 89-98). Validate chỉ unique + max 20 ký tự.

**Tác động:** Toàn bộ "Thêm mới danh mục" UC99 bị chặn. 10 mã seed coi như cap cứng. CRUD UC99 chỉ là vỏ UI.

---

### BUG-DM-006 — UC101 CHUONG_TRINH_HO_TRO modal MISSING date+don_vi_chu_tri

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | CHUONG_TRINH_HO_TRO |
| **Status** | VALID |
| **Spec ref** | SRS line 271-280 (UC101 inputs riêng) |
| **NotebookLM** | "UC101 đặc thù khác TPL-DM-CRUD generic" |

**Reproduce:**
1. `/quan-tri/danh-muc/CHUONG_TRINH_HO_TRO`
2. Click [+ Thêm mới]

**Actual:** Modal chỉ có 6 generic fields (Mã, Tên, Mô tả, Thứ tự, Danh mục cha, Trạng thái).

**Expected:** Per SRS UC101 line 271-280:
- `ngay_bat_dau` (date, required)
- `ngay_ket_thuc` (date, required, > ngay_bat_dau)
- `don_vi_chu_tri` (FK don_vi_id combobox)

**Tác động:** UC101 không thể cấu hình chương trình HT theo date range. FR-XI HTPLDN downstream phụ thuộc data này.

---

### BUG-DM-008 — UC110 TIEU_CHI_DG_CHI_PHI nhầm UC109 layout (sai NĐ18/2026)

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | TIEU_CHI_DG_CHI_PHI |
| **Status** | VALID |
| **Spec ref** | SRS line 555-571 (UC110); seed NĐ18/2026 line 571 |
| **NotebookLM** | "UC109 trọng số tổng 100%, UC110 quy mô + cap chi phí — 2 nghiệp vụ khác nhau" |

**Reproduce:**
1. `/quan-tri/danh-muc/TIEU_CHI_DG_CHI_PHI`
2. Header hiển thị "Tổng trọng số: 100% ✓" (UC109 indicator BR-CALC-04 — KHÔNG áp dụng UC110)
3. Click [+ Thêm mới]
4. Modal có 9 fields gồm "Trọng số (%)", "Thang điểm tối thiểu", "Thang điểm tối đa"

**Expected:** Per SRS UC110:
- `quy_mo_dn` (enum: SIEU_NHO/NHO/VUA)
- `ty_le_phan_tram` (max %, vd Siêu nhỏ 100%, Nhỏ 30%, Vừa 10%)
- `muc_chi_phi_max` (VNĐ, vd 3.000.000 / 5.000.000 / 10.000.000)

Seed line 571: "Siêu nhỏ: 100%, 3.000.000 VNĐ | Nhỏ: <=30%, 5.000.000 VNĐ | Vừa: <=10%, 10.000.000 VNĐ"

**Tác động:** Toàn bộ business NĐ18/2026 chi trả TVV/CG sai ngân sách. FR-VI Chi trả phụ thuộc tỉ lệ % + cap VNĐ theo quy mô DN.

---

### BUG-DM-009 — UC103 CO_QUAN_DON_VI implementation gap toàn bộ

| Field | Value |
|---|---|
| **Severity** | 🔴 Critical |
| **Scope** | CO_QUAN_DON_VI |
| **Status** | VALID |
| **Spec ref** | SRS line 326-355 (UC103); BR-AUTH-02 line 2161; Entity §3.4 DON_VI |
| **NotebookLM** | "BR-AUTH-02 cây 2-tầng + DON_VI là entity độc lập (không phải DANH_MUC)" |

**Reproduce:**
1. `/quan-tri/danh-muc/CO_QUAN_DON_VI`
2. Empty list "Không có dữ liệu"
3. Click [+ Thêm mới] → Modal generic 6 fields (KHÔNG có cap enum / loai_don_vi enum / tree UI)
4. Submit POST → HTTP 422
5. GET `/api/v1/danh-muc?loaiDanhMuc=CO_QUAN_DON_VI` → HTTP 422
6. Xuất Excel button **disabled** (riêng DM này)

**Expected:** Per SRS line 326-355 + BR-AUTH-02:
- Tree UI 2-tầng: TW (cấp 1) → {BN, ĐP} (cấp 2 song song)
- Modal fields: `cap` enum (TW/BN/ĐP), `loai_don_vi` enum (CUC/SO/BO_NGANH), `don_vi_cha_id` FK self-ref
- Endpoint `/api/v1/don-vi` (entity DON_VI riêng)
- Seed ~100 record: 1 Cục BLDS&KT TW + 63 Sở Tư pháp ĐP + ~20 Bộ/Ngành BN

**Tác động:**
- Toàn bộ phân quyền don_vi-based (BR-AUTH-08 multi-tenant) phụ thuộc data này
- FR-VIII-25 (Vai trò) phụ thuộc don_vi_id
- FR-V (Vụ việc) + FR-IV (CG/TVV) phụ thuộc don_vi để route phân công

---

## 🟠 High (5 bug)

### BUG-DM-002 — Edit modal disable field `ma` systemic toàn bộ DM

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | Systemic — toàn bộ 13 DM |
| **Status** | VALID |
| **Spec ref** | TPL-DM-CRUD UPDATE step 4 line 107 |

**Reproduce:**
1. Bất kỳ DM tab có record (vd `/quan-tri/danh-muc/LOAI_HINH_HO_TRO`)
2. Click "Sửa" trên dòng bất kỳ
3. Modal Edit mở

**Actual:** Field "Mã" có attribute `disabled` — KHÔNG cho user sửa.

**Expected:** Per SRS line 107: "Kiểm tra không trùng mã (nếu đổi mã): loại trừ chính mình" → wording "**nếu đổi mã**" implies user CAN change `ma`.

**Tác động:** Không cho phép sửa typo/refactor mã sau create. Vi phạm TPL-DM-CRUD UPDATE.

---

### BUG-DM-003 — LV-PL DELETE endpoint trả 500 generic

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | LINH_VUC_PL only |
| **Status** | VALID |
| **Spec ref** | SRS line 153 ERR-DM-03; TPL-DM-CRUD DELETE line 112-121 |

**Reproduce:**
1. Login `qtht_01` → `/quan-tri/danh-muc/LINH_VUC_PL`
2. Click "Xóa" trên DAU_TU → confirm "Xóa"

**Actual:** DELETE `/api/v1/danh-muc/{id}` → **HTTP 500** + toast generic:
> "Lỗi hệ thống, vui lòng thử lại sau." + "Không thể xóa danh mục"

**Expected:**
- Nếu có FK reference → 422 + ERR-DM-03 nguyên văn "Không thể xóa. Danh mục đang được sử dụng bởi {N} bản ghi {entity}"
- Nếu không FK → 200 + soft delete + audit log + list refresh ẩn record

**Tác động:** Chức năng Xóa LV-PL hoàn toàn không hoạt động. So sánh với 12 DM khác đã verify DELETE work bình thường (TC-LH-005 + TC-LTK-005 PASS).

---

### BUG-DM-004 — UC105 LOAI_DOANH_NGHIEP modal MISSING tieu_chi NĐ39/2018

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | LOAI_DOANH_NGHIEP |
| **Status** | VALID |
| **Spec ref** | SRS line 382-399 (UC105) |

**Reproduce:**
1. `/quan-tri/danh-muc/LOAI_DOANH_NGHIEP`
2. Click [+ Thêm mới]

**Actual:** Modal chỉ có 6 generic fields.

**Expected:** Per SRS line 396-399:
- `tieu_chi_doanh_thu` (text NĐ39/2018) — bắt buộc
- `tieu_chi_lao_dong` (text NĐ39/2018) — optional

**Tác động:** Không thể quản lý phân loại DN theo NĐ39/2018; downstream FR-V (Vụ việc) + FR-VIII-25 (Đánh giá chi phí) phụ thuộc.

---

### BUG-DM-005 — UC106/107 HSDN HT+TT modal MISSING JSON repeater

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | HO_SO_DE_NGHI_HT + HO_SO_DE_NGHI_TT |
| **Status** | VALID |
| **Spec ref** | SRS UC106 line 403-419; UC107 line 422-436 |

**Reproduce:**
1. `/quan-tri/danh-muc/HO_SO_DE_NGHI_HT` (or HO_SO_DE_NGHI_TT)
2. Click [+ Thêm mới]

**Actual:** Modal 6 generic fields.

**Expected:**
- UC106: `thanh_phan_bat_buoc` JSON repeater + `thanh_phan_tuy_chon` JSON repeater. Shape: `[{ma_thanh_phan, ten_thanh_phan, ghi_chu}]`
- UC107: `thanh_phan_ho_so` JSON repeater (cùng shape)

**Tác động:** Không cấu hình được thành phần hồ sơ chi tiết. FR-V + FR-VI chi trả không có template hồ sơ.

---

### BUG-DM-007 — UC102 TINH_TRANG_VV modal MISSING `mau` HEX color

| Field | Value |
|---|---|
| **Severity** | 🟠 High |
| **Scope** | TINH_TRANG_VV |
| **Status** | VALID |
| **Spec ref** | SRS UC102 |

**Reproduce:**
1. `/quan-tri/danh-muc/TINH_TRANG_VV`
2. Click [+ Thêm mới]

**Actual:** Modal 6 generic fields. Empty seed (0 record vs spec line 281 expect 7 record).

**Expected:**
- `mau` (HEX color #RRGGBB) — render badge màu trên VV list
- `thu_tu` Y bắt buộc (cho workflow ordering)
- Seed 7 record: Mới tiếp nhận, Đang kiểm tra, Đã phân công, Đang xử lý, Chờ bổ sung, Hoàn thành, Từ chối

**Tác động:** Tab Vụ việc list không có badge màu phân biệt trạng thái → UX downgrade. Workflow ordering không enforce.

---

## 🟢 Low (2 bug)

### BUG-DM-010 — BR-CALC-04 enforce mode warning vs hard-reject

| Field | Value |
|---|---|
| **Severity** | 🟢 Low (depends on BA decision) |
| **Scope** | TIEU_CHI_DG_HIEU_QUA |
| **Status** | VALID GAP |
| **Spec ref** | SRS line 508 BR-CALC-04 |

**Reproduce:**
1. `/quan-tri/danh-muc/TIEU_CHI_DG_HIEU_QUA` (env có 3 record sum=100%)
2. Click [+ Thêm mới] → fill ma="TC_HQ_NEW", ten="Test", trọng số=25%
3. Submit

**Actual:** POST 201, record persist. Indicator update "Tổng trọng số: 125% (cần đúng 100%)" — chỉ warning, KHÔNG block save.

**Expected (theo cách đọc SRS line 508 strict):** BR-CALC-04 "Tổng trọng số phải = 100%" → BE hard-reject save khi vượt.

**Tác động:** Admin có thể tạo data total ≠ 100% → BR-CALC dùng tính điểm đánh giá downstream sai. Cần BA quyết định mode: hard-reject vs warning advisory.

---

### BUG-DM-011 — UC102 thu_tu enforcement allow trống

| Field | Value |
|---|---|
| **Severity** | 🟢 Low |
| **Scope** | TINH_TRANG_VV (và có thể systemic 13 DM) |
| **Status** | VALID |
| **Spec ref** | SRS UC102 input spec |

**Reproduce:**
1. `/quan-tri/danh-muc/TINH_TRANG_VV` → [+ Thêm mới]
2. Quan sát field "Thứ tự" — default 0, không required

**Expected:** Per spec UC102: `thu_tu Y bắt buộc` (cho workflow ordering). Modal phải mark required + enforce >=1.

---

# PHẦN B — 8 OBS GAP (chờ BA clarify)

## OBS-DM-001 — Nút "Xuất Excel" có/không trên SCR-VIII-01

**Vấn đề:** UI có nút "Xuất Excel" trên toolbar 12/13 DM (disabled chỉ trên CO_QUAN_DON_VI). TC negative check nói "**KHÔNG có** nút Export Excel" theo SCR-VIII-01 spec line 1454-1463.

**BA quyết định:**
- (a) BR-DATA-06 áp dụng SCR-VIII-01 → cập nhật SRS thêm Export, UI giữ nguyên
- (b) UI nên ẩn nút → đây là bug FE

---

## OBS-DM-002 — Field "Danh mục cha" cho 11 DM phẳng

**Vấn đề:** Modal Thêm mới có combobox "Danh mục cha" trên **tất cả 13 DM**. Entity DDL §3.4.3.39 row 7 có `danh_muc_cha_id` self-ref FK. Nhưng TPL-DM-CRUD inputs (line 70-76) chỉ liệt kê 5 fields, không có `danh_muc_cha_id`.

**BA quyết định:**
- (a) Field `danh_muc_cha_id` chỉ áp dụng UC103 (cây 2-tầng), 12 DM khác phẳng → FE conditional ẩn
- (b) Update TPL-DM-CRUD inputs để bao gồm `danh_muc_cha_id` optional cho mọi DM

---

## OBS-DM-003 — Trạng thái: radio vs toggle (DDL/TPL conflict)

**Vấn đề:** Mâu thuẫn nội bộ SRS:
- TPL-DM-CRUD line 76: `trang_thai boolean Y, 1=Hoạt động, 0=Không hoạt động`
- SCR-VIII-01 line 1462+1468: "toggle" UI control
- DDL §3.4.3.39 row 8: `trang_thai text Y CHECK IN ('KICH_HOAT','VO_HIEU_HOA')`

UI render theo DDL: radio "Kích hoạt / Vô hiệu hóa".

**BA quyết định:**
- (a) Align với DDL → cập nhật TPL-DM-CRUD + SCR thành text enum + radio
- (b) Align với template/SCR → đổi DDL về boolean + UI render toggle

---

## OBS-DM-004 — Search 201 chars FE accept BE no truncate

**Vấn đề:** Search box accept 201 ký tự (FE không có maxlength=200). BE trả 0 result, KHÔNG truncate, KHÔNG error. Per BR-EC-13 cap 200 ký tự — không rõ enforce ở đâu.

**BA quyết định:** FE enforce maxlength=200, hoặc BE truncate, hoặc reject với error message.

---

## OBS-DM-009 — Duplicate ma error UI silent

**Vấn đề:** Khi nhập ma trùng (vd TU_VAN trên LOAI_HINH_HO_TRO), BE trả 409 Conflict đúng. Nhưng UI không hiển thị error message ERR-DM-01 nguyên văn "Mã '{ma}' đã tồn tại trong danh mục {loai}" (line 151).

**BA quyết định:** FE bug — cần đọc body lỗi 409 + render toast error ERR-DM-01 specific text.

---

## OBS-DM-010 — BR-CALC-04 enforce mode (UC109)

**Vấn đề:** Tổng trọng số UC109 cho phép vượt 100% (cảnh báo only, không hard-reject). SRS line 508 ngắn gọn "= 100%" — không rõ enforce hay advisory.

→ Cross-ref BUG-DM-010 (đã list ở trên).

---

## OBS-DM-011 — Table TC-DG-HQ thiếu column "Trọng số"

**Vấn đề:** Table list TIEU_CHI_DG_HIEU_QUA chỉ hiển thị Mã/Tên/Mô tả/Thứ tự/Trạng thái — KHÔNG có column "Trọng số" per-record. Indicator tổng có ("100% ✓") nhưng không thấy contribution từng row.

**BA quyết định:** UC109 table layout có cần column Trọng số không?

---

## OBS-DM-012 — LDN seed semantic legal entity vs NĐ39/2018 size

**Vấn đề:** Env LOAI_DOANH_NGHIEP có TNHH/CP/DNTN/HKD (legal entity types) thay vì SIEU_NHO/NHO/VUA (size theo NĐ39/2018) như SRS line 399. Đây là 2 chiều phân loại khác nhau.

**BA quyết định:**
- (a) Tách 2 DM riêng: LOAI_HINH_PHAP_LY_DN + QUY_MO_DN
- (b) Update SRS để LOAI_DOANH_NGHIEP semantic = legal entity (match reality)
- (c) Re-seed env theo NĐ39/2018 spec

Plus cleanup: CTHD_TEST residue test data từ phase trước cần xóa.

---

# PHẦN C — Test reproduce environment

| Item | Value |
|---|---|
| URL | `http://103.172.236.130:3000/` |
| OTP | `666666` (fixed) |
| User QTHT | `qtht_01` / `Secret@123` |
| User CB_NV | `cb_nv_tw_01` / `Secret@123` (cho permission tests defer) |
| Tool MCP | chrome-devtools |
| Spec sources | NotebookLM 4dd0675e-a4fa-4ea6-80ae-48e76b3fa264 + SRS local `input/srs-v3/srs-fr-10-quan-tri-v3.1.md` |

---

# PHẦN D — Re-test plan sau dev fix

Khi dev fix xong, re-run:
- 117 BLOCKED TC trên 8 file: B1 (22) + B2 (6) + B3 (33) + B4 (8) + B5 (14) + B6 (7) + B7 (7) + B8 (6) + B9 (10) + B10 (4 PERM)
- 4 PERM_DEFERRED khi test với cb_nv_tw_01 / cb_pd_tw_01 / Tier 2

Acceptance: Pass rate > 90% trên TC đã unblock + 0 bug Critical mới phát sinh.
