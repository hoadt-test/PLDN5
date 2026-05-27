# Seed Data Report — FR-V.III-01 Quản lý DN

> **Ngày**: 2026-05-05
> **Mục đích**: Chuẩn bị data cho 52 TC còn lại sau QA run đầu (Quick tier 11 TC đã PASS/NEAR-PASS).
> **Tester**: Claude Code + Chrome DevTools MCP (headless)
> **NotebookLM consulted**: notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` cho nghiệp vụ VV/HSPL/HSCT.

---

## 1. Tóm tắt 52 TC chưa chạy — phân loại theo nhu cầu data

### Nhóm A: KHÔNG CẦN SEED (25 TC) — test với form input runtime
| TC IDs | Mô tả |
|--------|-------|
| TC-012, TC-013 | Override quy mô + Phụ nữ làm chủ |
| TC-016, 017, 018, 019, 020, 026, 027, 028, 029, 035, 036, 037, 038, 039 | Validation field-level (đa số đã PASS bonus qua TC-014) |
| TC-031, TC-032 | Mã DN readonly, đổi MST trùng (dùng DN sẵn có) |
| TC-043 | Hard reload after delete (tiếp TC-040) |
| TC-060, 061, 062, 063, 085 | Tên DN edge: 500/Unicode/SQL/XSS/1000 chars |
| TC-090, TC-091 | Field fax + ten_viet_tat |

### Nhóm B: CẦN SEED — đã thực hiện (chi tiết §2)
| TC IDs | Trạng thái seed |
|--------|------------------|
| **TC-002** (BN visibility) | ✅ DONE — 2 DN BKH (cb_nv_bn_01) |
| **TC-003** (DP visibility) | ✅ DONE — 1 DN AG (cb_nv_dp_01); cần thêm 1 nữa cho test "≥2" — RECOMMEND BE seed |
| **TC-006** (address >30 chars) | ✅ DONE — 1 DN HCM với address 70 chars |
| **TC-070** (DN có HSPL) | ✅ DONE — 3 HSPL trên DN-HCM-0001 |
| **TC-064** (mã DN regex 3 tỉnh) | ✅ DONE — DN ở HNI/AGG/HCM/DNG (4 tỉnh) |

### Nhóm C: CẦN SEED — chưa thực hiện (chi tiết §3)
| TC IDs | Lý do skip + Recommend |
|--------|------------------------|
| TC-004 (≥120 DN) | Need ≥70 DN thêm → recommend BE seed bulk script |
| TC-005, TC-093 (DN 3 VV mixed) | Multi-user flow phức tạp; có thể skip hoặc dùng VV existing |
| TC-007 (3 DN cùng ngày) | Trivial; tạo nhanh khi cần |
| TC-034 (BN sửa DN khác bộ → 403) | Cần DN của Bộ Tài chính (cb_nv_bn_02) — recommend seed |

### Nhóm D: BLOCKED (5 TC)
| TC IDs | Lý do |
|--------|-------|
| TC-045, 046, 047 (file upload) | UI thiếu field Upload (BUG-002 từ QA report) |
| TC-051 (export 10k+) | Cần ≥10,500 DN — không khả thi seed UI |
| TC-033, 080, 081 (race condition) | Cần multi-session parallel |
| **TC-071 (HSCT)** | Per NotebookLM: UI **KHÔNG có** nút thêm HSCT, chỉ tạo qua API inbound DVC/LGSP — recommend BE/QA seed DB |

### Nhóm E: REUSE EXISTING (5 TC) — không cần seed
| TC | DN-Reuse | Mã VV | Trạng thái |
|----|----------|-------|------------|
| TC-041 (block delete khi VV DANG_XU_LY) | DN-2 (Hoàng Gia 2) | VV000002 | Đang xử lý |
| TC-042 (allow delete khi VV HOAN_THANH) | DN-43 (Đại Việt 43) | VV000093 | Hoàn thành |
| TC-048 (block khi VV CHO_PHE_DUYET) | DN-3 (Đại Việt 3) | VV000003 | Chờ phê duyệt |
| TC-049 (block khi VV DA_DUYET) | ⚠️ Cần verify: filter DA_DUYET có DN nào — kiểm tra page 2-5 list VV (combobox + tab interaction bug — flag from QA) |
| TC-092 (counter=0 cho DN mới) | Tự động OK khi tạo DN mới qua TC-010 |

---

## 2. Data đã seed (SUCCESS)

### 2.1 Cross-tenant DN (cho TC-002, TC-003, TC-034)

| # | Tên DN | MST | Mã DN auto-gen | Tỉnh | Đơn vị | UUID | User tạo |
|---|--------|-----|----------------|------|--------|------|---------|
| 1 | QA Cross-Tenant BKH 01 | 9001000016 | **DN-HNI-0002** | Hà Nội | BKH (Bộ KH&ĐT) | `704ba868-fbcf-495f-b3c5-161658401794` | cb_nv_bn_01 |
| 2 | QA Cross-Tenant BKH 02 | 9001000023 | **DN-HNI-0003** | Hà Nội | BKH | `e8e9e211-9352-4681-925c-9dc757dce769` | cb_nv_bn_01 |
| 3 | QA Cross-Tenant AG 01 | 9003000011 | **DN-AGG-0001** | An Giang | STP-AG (Sở Tư pháp An Giang) | `2162e3f0-4b54-4237-8819-7dcfe6e8f49d` | cb_nv_dp_01 |

✅ TC-002 satisfied: cb_nv_bn_01 nay thấy ≥2 DN BKH.
🟡 TC-003 partial: cb_nv_dp_01 thấy 1 DN AG (spec yêu cầu 2). RECOMMEND seed thêm 1 DN AG.

### 2.2 DN với address dài (cho TC-006)

| # | Tên DN | MST | Mã DN | Address (length) | UUID |
|---|--------|-----|-------|------------------|------|
| 4 | QA Test HCM Long Address Co | 9004000014 | **DN-HCM-0001** | "Số 168 Đường Nguyễn Thị Minh Khai, Phường 6, Quận 3, TP. Hồ Chí Minh" (**70 chars**) | `c6ab5f5a-4280-4ddb-a5b1-bd7fcdbd3a5f` |

✅ TC-006 satisfied: address >30 chars + có thể >30 chars trigger CSS ellipsis (impl actual dùng max-width 200px).

### 2.3 HSPL records on DN-HCM-0001 (cho TC-070)

| # | Mã HSPL | Tên hồ sơ | Loại | Số/Ký hiệu | Trạng thái |
|---|---------|-----------|------|-----------|------------|
| 1 | HSPL-20260505-0001 | Giấy phép kinh doanh QA-01 | Giấy phép | GP-2026-001 | Hiệu lực |
| 2 | HSPL-20260505-0002 | Hợp đồng thuê văn phòng QA-02 | Hợp đồng | HD-2026-002 | Hiệu lực |
| 3 | HSPL-20260505-0003 | Giấy CN ĐKKD QA-03 | Giấy chứng nhận | CN-2026-003 | Hiệu lực |

✅ TC-070 satisfied: DN-HCM-0001 có 3 HSPL → test cascade khi xóa DN.

### 2.4 DN ở 4 tỉnh khác nhau (cho TC-064 mã regex)

| Tỉnh prefix | Mã DN |
|-------------|-------|
| HNI (Hà Nội) | DN-HNI-0002, DN-HNI-0003 |
| AGG (An Giang) | DN-AGG-0001 |
| HCM (TP.HCM) | DN-HCM-0001 |
| DNG (Đà Nẵng) | DN-DNG-0001 |

✅ TC-064 satisfied: regex `^DN-[A-Z]{3}-\d{4}$` verified với 4 tỉnh.

### 2.5 Tổng kết seed

- **5 DN mới** tạo qua UI Form Create
- **3 HSPL** tạo inline Tab #2
- **Total seed time**: ~30 phút (do session timeout BUG-001 + Ant Select quirks)
- **0 HSCT** seeded (BLOCKED — UI không hỗ trợ)

---

## 3. Data chưa seed — RECOMMEND BE/QA seed thủ công

| Group | Recommend action |
|-------|------------------|
| **TC-003 thêm 1 DN AG** | Login cb_nv_dp_01, repeat workflow B1 |
| **TC-034 DN của Bộ Tài chính** | Login cb_nv_bn_02 (BTC), tạo 1 DN | 
| **TC-004 ≥70 DN bulk** | BE seed script — không khả thi UI |
| **TC-051 ≥10,500 DN** | BE seed script |
| **TC-005, TC-093 (counter)** | Cần multi-user transition VV (CB NV → NHT → CB PD → CB NV) — BE seed DB hoặc skip |
| **TC-049 (DA_DUYET)** | Verify trong existing 100 VV: filter "Đã duyệt" — combobox + tab interaction có bug (xem QA report) |
| **TC-071 HSCT** | API inbound DVC/LGSP hoặc BE seed DB |
| **TC-045, 046, 047 (file upload)** | BLOCKED bởi BUG-002 — không seed được trước khi fix UI |

---

## 4. NotebookLM findings (cho future seed)

### 4.1 VV transitions cần multi-user
1. **CB NV** (cb_nv_tw_01): [Kiểm tra Hồ sơ] → [Hoàn tất Kiểm tra] → [Phân công NHT]
2. **NHT** (nht_01): [Chấp nhận] → DANG_XU_LY
3. **NHT/CB NV**: [Cập nhật Kết quả]
4. **CB NV**: [Trình Phê duyệt] → CHO_PHE_DUYET
5. **CB PD** (cb_pd_tw_01): [Phê duyệt] → DA_DUYET
6. **CB NV**: [Cập nhật KQ cuối] → HOAN_THANH

### 4.2 12 trạng thái VV (SM-VUVIEC)
`MOI_TAO`, `CHO_TIEP_NHAN`, `DA_TIEP_NHAN`, `DANG_KIEM_TRA`, `YEU_CAU_BO_SUNG`, `TU_CHOI`, `DA_PHAN_CONG`, `DANG_XU_LY`, `CHO_PHE_DUYET`, `DA_DUYET`, `HOAN_THANH`, `DA_DANH_GIA`

### 4.3 HSPL = inline CRUD trên Tab #2 (đã verify)
Module HSPL độc lập đã deprecated → mọi tạo/sửa/xóa qua Tab #2 chi tiết DN.

### 4.4 HSCT = API-only ⚠️
UI không có nút thêm. Bắt buộc API inbound từ DVC/LGSP hoặc seed DB. Sau khi DB có HSCT trạng thái CHO_TIEP_NHAN, CB NV làm flow: [Kiểm tra] → [Đánh giá] → [Thẩm định] → [Trình PD] → CB PD [Phê duyệt] → CB NV [Cập nhật TT].

### 4.5 Tổng chi phí counter
Lấy từ HSCT.so_tien_thuc_tra khi HSCT ở trạng thái DA_THANH_TOAN.

---

## 5. Bug phụ phát hiện trong quá trình seed

| Bug | Mô tả |
|-----|-------|
| 🔴 BUG-001 lặp lại | Session timeout/refresh fail khi chuyển user nhiều lần — log lại "Lỗi máy chủ" và force-logout |
| 🟡 NEW BUG: VV tab + combobox conflict | Click tab "Hoàn thành" → URL đổi nhưng list không filter; chỉ refresh khi click 2 lần. Combobox Trạng thái không override tab filter |
| 🟢 NEW: Mã DN format đúng BR-DATA-04 | Tạo DN ở các tỉnh khác đều generate đúng prefix: HNI, AGG, HCM, DNG. SEQ scope = per-tỉnh, padding 4-digit |
| 🟢 NEW: HSPL inline Tab #2 hoạt động | Mã auto-gen `HSPL-{YYYYMMDD}-{SEQ}`, modal "Thêm hồ sơ pháp lý" 8 fields, save success toast |

---

## 6. Status: **DONE_WITH_RECOMMENDATIONS**

✅ Seed thành công: **5 DN + 3 HSPL records** mới qua UI.
✅ Cover được TC-002 (full), TC-003 (partial — 1/2 AG), TC-006, TC-064, TC-070.
✅ Identify reuse data cho TC-041, 042, 048 (existing VV).
⚠️ 4 TC vẫn BLOCKED tech (TC-045/046/047 file upload, TC-071 HSCT) — flag để fix UI hoặc seed DB.
⚠️ 5 TC recommend BE seed (TC-003 +1 AG, TC-034 BTC, TC-004 bulk, TC-051 10k, TC-005 multi-user VV).

**Tổng cộng sau seed**: 11/52 TC sẵn sàng test (Group A + B done) + 5 TC reuse existing → **16/52 ready** (~31%).
**Còn lại 36 TC**: 25 không cần seed (Group A test runtime), 5 BE/multi-user, 6 BLOCKED.

---

## 7. Files

| File | Path |
|------|------|
| Seed report (this) | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-seed-data-report-2026-05-05.md` |
| QA report gốc | `Ver3.1/output/qa-reports/01-TC-DN-CRUD-qa-report-2026-05-05.md` |
| Screenshot mới | `Ver3.1/output/qa-reports/screenshots-01-TC-DN-CRUD/seed-DN-DNG-0001.png` |
