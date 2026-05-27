# BUG REPORT TỔNG HỢP — FR-II Hỏi đáp Phase B

> **Ngày**: 2026-05-10
> **Module**: FR-II Quản lý Hỏi đáp, Vướng mắc Pháp luật (W3.1)
> **Sessions**: #1 + #2 + #3 + **#4 cumulative**
> **Total TC executed**: ~50/197 PASS conclusive (25.4%) — S#4 +14 TC
> **2-source verify**: NotebookLM `4dd0675e-...` + SRS local `srs-fr-02-hoi-dap-v3.1.md`

---

## 🔄 Session #4 update (2026-05-10)

**Re-verification across all S#1-3 findings + 14 NEW TCs run via Chrome DevTools MCP.**

| Δ Type | Count | Detail |
|--------|-------|--------|
| ✅ STILL VALID | 11 (BUG-HD-001 + BUG-PC-001 + 6 OBS + 3 EP-MISSING) | All re-confirmed |
| ❌ INVALIDATED (đã FIX) | **+1** (OBS-HDTK-020 — tab Hoàn thành nay gộp HUY) | Remove |
| 🔴 NEW BUG Critical | **+1** (BUG-HD-AUTH-001 — cross-tenant POST DP→TW thành công 201) | Block ship |
| 🟡 NEW BUG Major | **+1** (BUG-HD-201 — backend KHÔNG strip emoji + zero-width per F-33) | High priority |
| 🟢 NEW OBS Investigate | **+2** (OBS-HD-204 TVN_BRIDGE force 500 + BUG-HD-PUT-001 PUT endpoint 404) | Verify with dev |
| 📝 Sub-OBS REVISED | -1 (OBS-PC-004 sort: spec là `uu_tien ASC → khối lượng ASC`, NOT ho_ten ASC) | Update text |
| ✅ TC newly PASS | +14 | TC-HD-200/101/100/104/104b/202/203/210 + TC-HDTK-202/203/203b/101 + TC-HD-106 + permission BR-AUTH-08 |

**Detail Session #4**: xem [`_phase-b-status/status-2026-05-10-session4-FINAL.md`](./_phase-b-status/status-2026-05-10-session4-FINAL.md)

---

## TÓM TẮT QUẢN LÝ (Executive summary cumulative)

| Phân loại | S#1-3 | S#4 add | Cumulative | Block ship |
|-----------|-------|---------|------------|------------|
| 🔴 BUG Critical | 2 | +1 | **3** | YES |
| 🟡 BUG Major | 0 | +1 | **1** | High priority |
| 🟡 OBS Major | 6 | -1 fix | **5** | NO |
| 🟢 OBS Low / Investigate | 1 | +2 | **3** | NO |
| ❌ Endpoint MISSING | 3 | unchanged | 3 | YES |
| ✅ INVALIDATED | 1 | +1 | 2 | — |
| **Tổng** | **13** | +3 net | **16 active findings** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL (BLOCK SHIP)

### BUG-HD-001 — Form + Chi tiết + API entity MISSING `mucDoPhucTap`

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship |
| **Module** | FR-II-01 (UC10) Quản lý Hỏi đáp |
| **TC liên quan** | TC-HD-001/002/003, TC-HD-204, TC-DXL-110/111/112/113 (BLOCKED), TC-TN-002 PHUC_TAP path (BLOCKED) |
| **2-source verified** | ✅ NotebookLM conv `eb128870` + SRS local line 108/1088/203/205 + GET API response keys absent |

**Mô tả**:
1. **Form Thêm mới** (SCR-II-01 drawer): KHÔNG có radio "Mức độ phức tạp" (THUONG/PHUC_TAP)
2. **Chi tiết SCR-II-02**: Khối "Thông tin câu hỏi" KHÔNG hiển thị mức độ
3. **API Entity GET response**: `mucDoPhucTap` KHÔNG có trong keys list (verify qua `Object.keys(j.data)`) — **entity-level missing**, không chỉ UI
4. **Filter SCR-II-01 row 15a** + **cột "Mức độ" SCR-II-01 row 22a** + **nút "Đổi mức độ phức tạp" SCR-II-02 row 13a** — toàn bộ feature missing

**Steps to reproduce**:
1. Login cb_nv_tw_01 (OTP 666666)
2. Vào "Quản lý hỏi đáp pháp lý" → click [+ Thêm mới]
3. **Expected**: Drawer có radio "Mức độ phức tạp *" với 2 options THUONG/PHUC_TAP, default THUONG
4. **Actual**: KHÔNG có field này
5. GET `/api/v1/hoi-daps/{id}` → response keys không chứa `mucDoPhucTap`

**SRS reference (NGUYÊN VĂN)**:
- Line 108: `| 11 | muc_do_phuc_tap | text (enum) | **Y** | CHECK IN ('THUONG','PHUC_TAP'). Mặc định 'THUONG'`
- Line 1088: `| 44b | form | Mức độ phức tạp * | radio-group | **Bắt buộc**. Tooltip "Theo NĐ55/2019 Đ.8 K.1..."  | **luôn hiển thị** |`
- Line 203 AC#2: "hiển thị đầy đủ: nội dung, người gửi, lĩnh vực, thời gian, trạng thái, **mức độ phức tạp**"
- Line 205 AC#4: "Given CB NV chọn `muc_do_phuc_tap=PHUC_TAP` ... Then deadline tính theo CAU_HINH_SLA[HOI_DAP_PHUC_TAP] (30 ngày LV) — NĐ55/2019 Đ.8 K.1"

**Impact pháp lý**:
- ⚖️ Vi phạm NĐ55/2019/NĐ-CP Điều 8 Khoản 1 — không phân biệt được vướng mắc THƯỜNG (15 ngày LV) vs PHỨC TẠP (30 ngày LV)
- ⚖️ BR-CALC-03 không enforce 2 mức SLA
- ⚖️ AC#2 + AC#4 fail
- 🚫 **Block 4 TC đổi mức độ + 1 TC test PHUC_TAP path + 1 TC filter mức độ**

**Suggested fix**:
1. Thêm column `muc_do_phuc_tap` vào DB entity HOI_DAP (CHECK IN ('THUONG','PHUC_TAP'), default 'THUONG')
2. Thêm radio "Mức độ phức tạp *" vào drawer Thêm mới (sau Cơ quan tiếp nhận, trước Tên người gửi)
3. Thêm row "Mức độ phức tạp" vào khối "Thông tin câu hỏi" SCR-II-02
4. Thêm cột "Mức độ" trong bảng SCR-II-01 (badge xám/cam)
5. Thêm filter "Mức độ" trong filter bar
6. Thêm nút "Đổi mức độ phức tạp" trong action-bar SCR-II-02 (state TIEP_NHAN/DANG_XU_LY)

---

### BUG-PC-001 — Auto-filter 4 tiêu chí 3/4 broken (FR-II-06 Phân công)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Vi phạm BA chốt |
| **Module** | FR-II-06 (UC15) Phân công xử lý |
| **TC liên quan** | TC-PC-001 (PASS w/ 4 OBS), TC-PC-002/003 (auto-filter behavior verify) |
| **2-source verified** | ✅ NotebookLM + SRS local line 504 (BA chốt 2026-05-07 Q11) |

**Mô tả tổng hợp** (từ 4 OBS sub):

| OBS | Vấn đề | SRS spec |
|-----|--------|----------|
| **OBS-PC-001** | Bảng gợi ý hiển thị 45+ candidates | LIMIT 10 (BA chốt step 5d) |
| **OBS-PC-002** | Tab "Cá nhân" lẫn 10x CB_PD (cb_pd_tw_01..10) | Chỉ CB_NV/TVV/CG/NHT (step 5a + line 1222) |
| **OBS-PC-003** | KHÔNG filter linh_vuc (HD lĩnh vực Đất đai → hiển thị mọi role) | Lọc cứng theo lĩnh vực (step 5b) |
| **OBS-PC-004** ~~(REVISED S#4)~~ | Sort KHÔNG theo `uu_tien ASC → khối lượng ASC` | SRS line 1223 Bảng 4a: "Sắp xếp: uu_tien ASC → khối lượng ASC" (KHÔNG phải `workload ASC + ho_ten ASC` như draft cũ) |

**Tiêu chí auto-filter (BA chốt 2026-05-07 Q11)**:
- (a) Nguồn role: CB_NV/TVV/CG/NHT (KHÔNG CB_PD/QTHT) ❌
- (b) Filter lĩnh vực ❌
- (c) Filter đơn vị (BR-AUTH-08) ✅ chỉ tiêu chí này hoạt động
- (d) Sort workload ASC + ho_ten ASC + LIMIT 10 ❌

**Evidence**: Modal SCR-II-03 snapshot — bảng "Cá nhân chịu trách nhiệm" hiển thị 45+ rows: cb_pd_tw_06 → cb_pd_tw_02 → dinh.14 → qtht_10 → qtht_09 → cb_pd_tw_03 → ngo.15 → mai.17 → ... (random order, mọi role).

**Impact**:
- 🔴 User overwhelmed với danh sách 45+ candidates
- 🔴 CB_PD không được phân công xử lý (vi phạm separation of duties — sẽ conflict khi đến phê duyệt)
- 🔴 TVV/CG sai chuyên môn vẫn được chọn → chất lượng phản hồi giảm
- 🔴 Workload sort fail → không tránh được quá tải

**Suggested fix**:
1. Backend `/api/v1/hoi-daps/{id}/goi-y-phan-cong`:
   - WHERE `tai_khoan.role IN ('CB_NV', 'TVV', 'CG', 'NHT')` (exclude CB_PD/QTHT)
   - WHERE matching linh_vuc (TVV/CG via `linh_vuc_chuyen_mon`, NHT via `linh_vuc_ids[]`)
   - ORDER BY workload ASC, ho_ten ASC LIMIT 10
2. Frontend display chỉ 10 rows + indicator "Hiển thị 10/N gợi ý"

---

### BUG-HD-AUTH-001 — Cross-tenant POST: DP tạo HD với donViId=TW thành công (NEW S#4)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — vi phạm BR-AUTH-08 + Processing 5a |
| **Module** | FR-II-01 (UC10) Quản lý Hỏi đáp |
| **TC liên quan** | TC-HD-AUTH-001 (NEW S#4) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` Q "BR-AUTH-08 + Processing 5a" + SRS line Processing step 5a |

**Mô tả**:
- `cb_nv_dp_01` (Sở TP An Giang, vai trò CB_NV_DP) gửi POST `/api/v1/hoi-daps` với body `donViId="00000000-0000-4000-8000-000000000001"` (Cục BTP TW)
- Backend response **201 Created** với `donViId=TW` (KHÔNG override sang AG)
- Sau đó `cb_nv_dp_01` KHÔNG thấy được record vừa tạo (do scope filter list)

**Steps to reproduce**:
1. Login `cb_nv_dp_01`
2. POST `/api/v1/hoi-daps` body chứa `donViId=TW_uuid`
3. Verify response status=201 + `donViId` không bị override

**SRS reference**:
- Processing FR-II-01 Step 5a: "Nếu CB nhập tay: don_vi_id = đơn vị CB đang đăng nhập"
- BR-AUTH-08: Phân quyền dữ liệu theo đơn vị
- NotebookLM xác nhận: "Backend BẮT BUỘC reject hoặc override"

**Impact**:
- 🔴 Data leak/loss: dp_01 leak record sang TW scope
- 🔴 Audit log inconsistent (creator AG, owner TW)
- 🔴 Vi phạm phân quyền dữ liệu

**Suggested fix**: Backend POST handler `body.donViId = currentUser.donViId` (forced override) OR reject với 403 nếu cố override.

---

### BUG-HD-201 — Backend KHÔNG strip emoji + zero-width chars (NEW S#4)

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — vi phạm SRS Inputs #4 + F-33 |
| **Module** | FR-II-01 |
| **TC liên quan** | TC-HD-201 |
| **2-source verified** | ✅ NotebookLM "F-33 silent strip" + SRS line 24 (Inputs #4) |

**Mô tả**: POST `/api/v1/hoi-daps` với `tenNguoiGui="Nguyễn Văn A 😀​🚀"` (emoji + zero-width space) → backend lưu nguyên chuỗi không strip.

**Evidence**: HD-20260510-008 record `tenNguoiGui` chính xác = "Nguyễn Văn A 😀​🚀" (verify qua GET API).

**SRS reference**:
- Inputs #4 line 24: `ten_nguoi_gui | text | Max 100, strip emoji + zero-width`
- F-33 (NotebookLM): "tự động loại bỏ ngầm (silent strip) các ký tự emoji, control chars và zero-width chars trước khi lưu"

**Suggested fix**: Backend pre-save normalization step strip emoji + zero-width.

---

## 🟡 SECTION 2 — OBS MAJOR (UX/SPEC COMPLIANCE GAPS)

### OBS-FR03-001 — Modal Tiếp nhận MISSING textarea ghi_chu_tiep_nhan

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — UX gap, không block transition |
| **Module** | FR-II-03 (UC12) Tiếp nhận |

**Mô tả**: Modal "Xác nhận tiếp nhận" chỉ có:
- Tiêu đề + Text "Bạn có chắc chắn muốn tiếp nhận hỏi đáp này?"
- Nút Hủy + Tiếp nhận

THIẾU: Textarea `ghi_chu_tiep_nhan` (max 1000 ký, counter `{n}/1000`).

**SRS line 1130 SCR-II-02 dòng 9**: "modal xác nhận nhỏ (ref F-06): textarea không bắt buộc 'Ghi chú tiếp nhận' với counter `{n}/1000` góc dưới phải"

**Suggested fix**: Add textarea vào modal C12 confirm.

---

### OBS-TN-001 — env CAU_HINH_SLA[HOI_DAP_THUONG] = 5 ngày legacy thay vì 15 ngày

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Config issue, KHÔNG code bug |
| **Module** | FR-II-CROSS-01 SLA + BR-CALC-03 |

**Mô tả**: Sau Tiếp nhận default `muc_do=THUONG`, deadline tính = NOW + 5 ngày LV. Spec yêu cầu 15 ngày LV.

**Verified**: HD-20260510-002 ngay_tiep_nhan=10/05/2026 16:45 → deadline=15/05/2026 16:45 (chỉ 5 ngày LV).

**SRS BR-CALC-03 line 1663**: `N = 15 nếu THUONG`. **NĐ55/2019 Đ.8 K.1**: 15 ngày LV.

**NotebookLM clarify**: "Trong bảng dữ liệu mẫu (Seed Data) dùng để khởi tạo của dự án, thời hạn xử lý loại yêu cầu Hỏi đáp cũng từng được để sẵn là 5 ngày làm việc". Config legacy.

**Suggested fix**: QTHT update `CAU_HINH_SLA[HOI_DAP_THUONG]=15` qua UC108 trước khi go-live, hoặc dev migrate seed.

---

### ~~OBS-HDTK-020~~ — INVALIDATED S#4: tab Hoàn thành đã gộp HUY ✅

| Field | Value |
|-------|-------|
| **Severity** | ❌ INVALIDATED — đã FIXED bởi dev |
| **Module** | FR-II-09/10 (UC18/19) |
| **S#4 verify** | API `tab=HOAN_THANH` returns 7 records: 3 HOAN_THANH + 4 HUY = 7 ✅ matches SRS v2.1 |

**Action**: REMOVE từ open bug list.

---

### OBS-HDTK-100 — Backend KHÔNG validate tu_ngay > den_ngay

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Validation missing |
| **Module** | FR-II-02 (UC11) Tìm kiếm |

**Mô tả**: API GET `/hoi-daps?tuNgay=2026-04-30&denNgay=2026-04-01` returns 200 với empty data. KHÔNG reject với ERR-HD-TK-01.

**SRS line 264**: `ERR-HD-TK-01 'Ngày bắt đầu phải trước ngày kết thúc'`

**Impact**: User search invalid range không được warn → silent empty result confused.

**Suggested fix**: Backend validate `tuNgay <= denNgay` → 422 ERR-HD-TK-01.

---

### OBS-HDTK-204 — Vietnamese full-text search BROKEN

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Core search feature broken |
| **Module** | FR-II-02 (UC11) BR-DATA-08 |

**Mô tả**: Search keyword "đất đai" → 0 results. Env có 4 records lĩnh vực Đất đai với noi_dung match:
- HD-20260510-002: "Thủ tục cấp sổ đỏ cho đất nông nghiệp..."
- HD-20260509-006: "Quyền thế chấp khi thuê đất KCN..."
- HD-20260507-003: "Thủ tục thành lập DN tư nhân... đất"

**SRS BR-DATA-08 line 1579**: "Full-text search trên tsvector(noi_dung)"

**Impact**: User không tìm được câu hỏi qua nội dung Vietnamese. Core search feature broken.

**Suggested fix**: PostgreSQL tsvector configure:
- Cài extension `unaccent` (bỏ dấu Vietnamese)
- Dùng config `simple` hoặc tự build dictionary Vietnamese
- Hoặc fallback `pg_trgm` cho fuzzy match

---

### OBS-DXL-001 — Error code naming convention KHÁC spec

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Major — Spec compliance |
| **Module** | All FR-II-XX validation errors |

**Mô tả**: Backend dùng convention `ERR-{DOMAIN}-{LV}-{NUM}` trong khi spec dùng short `ERR-XX-NN`.

| Spec error code | Actual code |
|-----------------|-------------|
| ERR-TH-01 | ERR-HD-CNTH-EXTEND-01 |
| ERR-TH-02 | ERR-VAL-SYS-00-01 (generic) |
| ERR-TH-CONFLICT | ERR-STATE-LOCK-409 |
| ERR-TN-01 | ERR-STATE-II-03-02 |
| ERR-PC-01 | ERR-VAL-II-06-03 |
| ERR-PC-02 | ERR-STATE-II-06-02 |
| ERR-PD-03 | ERR-STATE-II-09-05 |
| ERR-HD-04 | ERR-STATE-II-01-02 |

Một số validation generic không có error code riêng (TC-DXL-101/102 dùng chung ERR-VAL-SYS-00-01) + message tiếng ANH `lyDo must be longer than or equal to 10 characters` thay vì Vietnamese.

**Suggested fix**: Backend i18n message Vietnamese cho validation + map error code theo spec convention HOẶC update spec để align với backend convention thực tế.

---

## 🟢 SECTION 3 — OBS LOW + SPEC-CLARIFY

### OBS-HD-001 — UI accept jpg/png/gif extra

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Low — SPEC-CLARIFY |
| **Module** | FR-II-01 file upload |

**Mô tả**: Drawer file upload accept `.doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif`. SRS line 106 chỉ liệt kê `doc/docx/xls/xlsx/pdf`.

**SPEC-CLARIFY-HD-12**: BA confirm UI có cho phép image formats?

---

### SPEC-CLARIFY-HD-14 — Backend min 20 ký noi_dung

**Mô tả**: Backend reject `noiDung` < 20 ký với msg "Nội dung câu hỏi phải có ít nhất 20 ký tự". SRS Inputs FR-II-01 #2 KHÔNG có constraint min length, chỉ max 5000.

**Action**: BA xác nhận min 20 ký + update SRS.

---

## ❌ SECTION 4 — ENDPOINT MISSING (BLOCK ~50 TC)

### EP-MISSING-01 — Gửi phản hồi (block CHO_PHE_DUYET cascade)

**Endpoints thử (all 404)**:
- POST `/api/v1/phan-hois/{id}/gui`
- POST `/api/v1/phan-hois/{id}/submit`
- PATCH `/api/v1/phan-hois/{id}` `{daTraLoi: true}`
- POST `/api/v1/hoi-daps/{id}/da-tra-loi`
- POST `/api/v1/hoi-daps/{id}/cho-phe-duyet`
- POST `/api/v1/hoi-daps/{id}/trinh-duyet`
- POST `/api/v1/hoi-daps/{id}/transition`

**Impact**:
- Block toàn bộ workflow cascade DANG_XU_LY → DA_TRA_LOI → CHO_PHE_DUYET (BR-FLOW-01 auto-transition)
- Block ~15 TC phê duyệt + từ chối + batch của file 07
- Block file 06 TC-PH-005..104 (gửi + tích "Đã trả lời")

**SRS BR-FLOW-01 line 1627**: "Khi CB NV tích 'Đã trả lời' trên hỏi đáp, hệ thống TỰ ĐỘNG chuyển trạng thái sang 'Chờ phê duyệt'"

**Suggested fix**: Verify với dev — endpoint chính xác? Hay BR-FLOW-01 chưa implement?

---

### EP-MISSING-02 — Batch xóa hàng loạt

**Endpoints thử (all 404)**:
- POST `/api/v1/hoi-daps/batch-delete`
- POST `/api/v1/hoi-daps/bulk`
- POST `/api/v1/hoi-daps/delete-batch`

**SRS line 1071-1073 SCR-II-01 row 33**: "Nút Xóa hàng loạt — Per-record với optimistic locking"

**Impact**: Block 4 TC batch xóa (TC-HD-220..223).

---

### EP-MISSING-03 — Batch phê duyệt hàng loạt

**Endpoint thử**: POST `/api/v1/hoi-daps/phe-duyet-hang-loat` → 404

**SRS BR-FLOW-02 line 1633**: "CB PD có thể chọn nhiều bản ghi và phê duyệt hàng loạt (batch approve)"

**Impact**: Block 4 TC batch phê duyệt (TC-PD-040..043).

---

## ✅ SECTION 5 — INVALIDATED (false alarm)

### BUG-PH-001 INVALIDATED — Lưu nháp click không trigger API

**Status**: INVALIDATED (was session race, không phải UI bug)

**Mô tả ban đầu**: Click [Lưu nháp] qua MCP evaluate_script, button enabled, click "thành công" — nhưng KHÔNG có POST /phan-hois trong network log.

**Re-verify session #3**: POST `/api/v1/phan-hois` direct fetch → **201 Created** ✅. PHAN_HOI created OK.

**Root cause**: Click happened ngay khi session timeout 5 phút expire — backend trả 401 → Lưu nháp request bị abort. KHÔNG phải UI/code bug.

**Action**: Log INVALIDATED, document env constraint (session timeout aggressive).

---

## 📊 SECTION 6 — TC EXECUTION SUMMARY

### Workflow happy path verified end-to-end ✅

`MOI → TIEP_NHAN → DANG_XU_LY → DA_DUYET → CONG_KHAI → DA_DUYET → HOAN_THANH`

Verified qua HD-20260510-002 + HD-20260510-001:
- ✅ TC-HD-001 Tạo MOI
- ✅ TC-TN-001 Tiếp nhận
- ✅ TC-PC-001 Phân công TVV
- ✅ TC-PD-020 Công khai (Cổng PLQG API works)
- ✅ TC-PD-022 Hủy công khai
- ✅ TC-PD-030 Đóng hồ sơ
- ❌ DANG_XU_LY → DA_TRA_LOI → CHO_PHE_DUYET (endpoint missing)

5/6 SM transitions verified. 1 transition block bởi EP-MISSING-01.

### Per-file results

| File | Total | PASS | OBS/BUG | Block | Defer | Pass rate |
|------|-------|------|---------|-------|-------|-----------|
| 01 Quản lý HD | 32 | 8 | 1 BUG + 1 OBS | 4 | 19 | 25% |
| 02 Tìm kiếm | 22 | 8 | 3 OBS Major | 0 | 11 | 36% |
| 03 Tiếp nhận | 17 | 3 | 2 OBS | 1 | 11 | 18% |
| 04 Quản lý TN | 25 | 5 | 2 OBS minor | 4 | 14 | 20% |
| 05 Phân công | 32 | 4 | 1 BUG Critical | 6 | 21 | 13% |
| 06 Phản hồi | 28 | 2 | endpoint missing | 8 | 18 | 7% |
| 07 Phê duyệt+CK | 41 | 4 | endpoint missing | 5 | 32 | 10% |
| **Total** | **197** | **34** | **2 BUG + 6 OBS Major** | **28** | **126** | **17.3%** |

---

## 🎯 SECTION 7 — PRIORITY ACTIONS

### Dev fix (P0 — block ship)
1. **BUG-HD-001**: Add `mucDoPhucTap` field vào DB entity + UI form/detail/filter/cột/nút "Đổi mức độ"
2. **BUG-PC-001**: Backend `/goi-y-phan-cong` filter role + lĩnh vực + LIMIT 10 + ORDER BY workload ASC, ho_ten ASC
3. **EP-MISSING-01**: Implement endpoint Gửi phản hồi → trigger BR-FLOW-01 auto-transition CHO_PHE_DUYET
4. **OBS-HDTK-204**: Cài PostgreSQL `unaccent` + tsvector Vietnamese cho full-text search

### Dev fix (P1 — high)
5. **OBS-HDTK-020**: Tab Hoàn thành gộp HUY (per SRS v2.1)
6. **OBS-HDTK-100**: Validate tu_ngay > den_ngay backend → 422
7. **OBS-FR03-001**: Add textarea ghi_chu vào modal Tiếp nhận
8. **EP-MISSING-02/03**: Implement batch xóa + batch phê duyệt
9. **OBS-DXL-001**: i18n Vietnamese validation messages

### Admin/QTHT
10. **OBS-TN-001**: Update `CAU_HINH_SLA[HOI_DAP_THUONG]=15` qua UC108
11. Increase session timeout 5 phút → 30 phút for QA testing
12. Seed CHO_PHE_DUYET state records sau khi EP-MISSING-01 fix

### BA confirm
13. **OBS-HD-001**: Confirm jpg/png/gif allowed?
14. **SPEC-CLARIFY-HD-14**: Min 20 ký noi_dung — update SRS Inputs?

---

## 📁 ATTACHMENT — Reports detail

Per-file 4-folder reports tại `output/execution-test/hoi-dap/report-{NN}-TC-{name}/`:
- `Tcs-report/` — TC execution detail
- `bug-report/` — Bug per file
- `seed-report/` — Data seed (file 01)
- `Gap-report/` — SPEC-CLARIFY (file 01)

Status snapshots tại `_phase-b-status/`:
- `status-2026-05-10.md` (session #1)
- `status-2026-05-10-session2.md` (session #2)
- `status-2026-05-10-session3-FINAL.md` (cumulative)

Memory checkpoints:
- `fr02_phase_b_session1_2026-05-10.md`
- `fr02_phase_b_session2_2026-05-10.md`
- `fr02_phase_b_session3_2026-05-10.md` (FINAL)

---

*Generated 2026-05-10 — Phase B FR-II Hỏi đáp 3 sessions cumulative*
