# BUG REPORT TỔNG HỢP — FR-V.II Chi trả Phase B

> **Ngày**: 2026-05-11
> **Module**: FR-V.II Quản lý Chi trả Chi phí Tư vấn (W4.2)
> **Sessions**: Initial run 2026-05-10 + Re-run workflow walking 2026-05-11
> **Total TC executed**: 51/137 PASS conclusive (37%) — sau workflow walking +20 TC
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` + SRS local `srs-fr-06-chi-tra-v3.1 md` + `srs-v3.5.md`

---

## 🔄 Re-run update 2026-05-11

**Workflow walking trên cb_nv_dp_01 (AG, 40 HSCT đầy đủ 8/10 state + 3 quy mô).**

| Δ Type | Count | Detail |
|--------|-------|--------|
| ✅ STILL VALID | 1 BUG (PERM-001) + 7 OBS + 3 SPEC-CLARIFY | All re-confirmed |
| 🔴 NEW BUG Critical | **+1** (BUG-CT-PERM-002 — CB_NV phê duyệt vi phạm BR-AUTH-05) | Block ship |
| 🟢 NEW OBS Info | +1 (OBS-CALC-001 BR-CALC-02 verified với warning TRAN_NAM_DA_HET) | Positive |
| ✅ TC newly PASS | +20 | TC-CT-DG-002/003/004/005/007/008/010/011/018 + TC-CT-TD-002/003/004/007/009 + TC-CT-TRINH-001 + TC-CT-PD-004/007/012 + TC-CT-TT-002/006/007 |
| ✅ SPEC-CLARIFY RESOLVED | +1 | CT-01 RESOLVED (UC80 từ chối thanh toán dùng `ketQuaCuoi=TU_CHOI_THANH_TOAN`) |
| 📝 SPEC-CLARIFY mới | +3 | CT-12/13/14/15 |

**Detail Re-run**: xem [`_re-run-phase-b-2026-05-11.md`](_re-run-phase-b-2026-05-11.md)
**Detail Initial**: xem [`_aggregate-phase-b-2026-05-10.md`](_aggregate-phase-b-2026-05-10.md)

---

## TÓM TẮT QUẢN LÝ (Executive summary cumulative)

| Phân loại | Initial 2026-05-10 | Re-run 2026-05-11 | Cumulative | Block ship |
|-----------|---------------------|---------------------|------------|------------|
| 🔴 BUG Critical | 1 (PERM-001) | +1 (PERM-002) | **2** | YES |
| 🟡 BUG Major | 0 | 0 | 0 | — |
| 🟡 OBS Major | 3 (PD-001, PD-002, TD-001) | unchanged | 3 | NO |
| 🟢 OBS Low / Investigate | 4 (LIST-001, LIST-002, PD-003 verified, TB-001) | +1 (CALC-001) | 5 | NO |
| ❌ Endpoint MISSING | 12 (B7+B9 endpoints) | unchanged | 12 | YES (LGSP) |
| ✅ INVALIDATED | 1 (PD-003 spec verified OK) | 0 | 1 | — |
| 📋 SPEC-CLARIFY active | 1 (CT-12) | +3 (CT-13/14/15) | **4** | BA review |
| 📋 SPEC-CLARIFY resolved | 1 (CT-07) | +1 (CT-01) | 2 | — |
| **Tổng** | **22** | +5 net | **27 active findings** | — |

---

## 🔴 SECTION 1 — BUGS CRITICAL (BLOCK SHIP)

### BUG-CT-PERM-001 — qtht_01 KHÔNG R toàn HT vi phạm BR-AUTH-08 exception

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Security/Audit control failure |
| **Module** | FR-V.II-02 (UC69) HO_SO_CHI_TRA list — Permission filter |
| **TC liên quan** | TC-CT-PERM-001 (cumulative across all files) |
| **2-source verified** | ✅ NotebookLM `4dd0675e` session 3a53769d Q "QTHT R toàn HT" + SRS local srs-v3.5:5299 BR-AUTH-08 exception |
| **Detail file** | [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md) |

**Mô tả**:
1. `qtht_01` (role QTHT, vai trò R toàn HT theo Permission Matrix §3.4.2 dòng HO_SO_CHI_TRA = `R` không có dấu `*`) GET `/api/v1/ho-so-chi-tras?pageSize=100` chỉ trả về 5 HSCT của BTP-TW
2. Cùng API call với `cb_nv_dp_01` (scope DP-AG) trả về 40 HSCT thuộc AG
3. Env có ≥45 HSCT (5 BTP-TW + 40 STP-AG, có thể có thêm BG/BNI/BN). qtht_01 thấy 5 → backend filter sai

**Steps to reproduce**:
1. Login `qtht_01` / `Secret@123` (OTP 666666)
2. GET `/api/v1/auth/me` → verify role=`["QTHT"]`, capDonVi=null
3. GET `/api/v1/ho-so-chi-tras?pageSize=100`
4. **Expected**: ALL HSCT cross-units (≥45 records)
5. **Actual**: 5 records (chỉ BTP-TW)

**SRS reference (NGUYÊN VĂN)**:
- BR-AUTH-08 (srs-v3.5:5299): "Chính sách phân quyền dữ liệu theo đơn vị áp dụng cho MỌI bảng có cột don_vi_id. **Exception: (1) QTHT — không scoped theo đơn vị**; (2) MAU_PHAN_HOI — phân quyền kép..."
- Permission Matrix §3.4.2 dòng HO_SO_CHI_TRA: QTHT = `R` (không dấu `*`) — nghĩa là không bị scoped
- NotebookLM trích nguyên văn: "QTHT có quyền R toàn hệ thống và thấy được hồ sơ của tất cả đơn vị (TW + BN + ĐP). Việc không có dấu * đồng nghĩa với việc quyền Đọc của QTHT không bị giới hạn (scoped) theo đơn vị"

**Impact**:
- 🔴 Critical security control failure — QTHT KHÔNG audit/troubleshoot được data toàn HT → block governance + compliance audit
- 🔴 Vi phạm BR-AUTH-08 exception design
- 🔴 **Có thể ảnh hưởng cross-module entities** (VU_VIEC, HO_SO_PHAP_LY_DN, BIEU_MAU, HOI_DAP, etc.) — cần audit cross-module

**Suggested fix**:
1. Backend permission filter cho QTHT phải skip `donViId` scope cho ALL entities có cột `don_vi_id`
2. Add unit test: `GET *` cho QTHT phải returns ALL records cross-units
3. Audit cross-module same pattern (FR-02/05/07/09/10/14)

---

### BUG-CT-PERM-002 — CB_NV_DP phê duyệt thành công vi phạm BR-AUTH-05 SoD (NEW 2026-05-11)

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical — Block ship — Separation of Duties violation |
| **Module** | FR-V.II-12 (UC79) HO_SO_CHI_TRA phê duyệt |
| **TC liên quan** | TC-CT-PERM-002, TC-CT-PERM-004, TC-CT-PD-002, TC-CT-PD-010 |
| **2-source verified** | ✅ NotebookLM `4dd0675e` session 3a53769d Q "BR-AUTH-05 + UC79 phê duyệt" + SRS local srs-fr-06 BR-AUTH-05 + FR-V.II-12 Bước 1 |
| **Detail file** | [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-002.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-002.md) |

**Mô tả**:
1. `cb_nv_dp_01` (vaiTro=`["CB_NV_DP"]`, KHÔNG có permission `phe-duyet_ho_so_chi_tra`) gọi POST `/api/v1/ho-so-chi-tras/{HSCT-CHO-PHE-DUYET-cùng-đơn-vị}/phe-duyet`
2. Backend response **200 OK**, state CHO_PHE_DUYET → DA_DUYET
3. Field `nguoiDuyetId` ghi đúng cb_nv_dp_01.id
4. Backend KHÔNG check role CB_PD tại handler

**Steps to reproduce**:
1. Login `cb_nv_dp_01` / `Secret@123`
2. GET `/api/v1/auth/me` → verify role=`["CB_NV_DP"]`, permissions không có `phe-duyet_ho_so_chi_tra`
3. Find HSCT CHO_PHE_DUYET cùng đơn vị (ví dụ HSCT072 sau khi trinh PD)
4. POST `/api/v1/ho-so-chi-tras/f0000000-0000-4000-8005-000000000072/phe-duyet` body=`{soTienDuyet:3000000, version:5, ghiChuPheDuyet:'test'}`
5. **Expected**: 403 Forbidden (BR-AUTH-05 SoD)
6. **Actual**: 200 OK, state DA_DUYET, nguoiDuyetId set

**SRS reference (NGUYÊN VĂN)**:
- BR-AUTH-05 (srs-fr-06:1382): "CB NV cấp nào tạo → CB PD cùng cấp duyệt. KHÔNG xuyên cấp phê duyệt"
- FR-V.II-12 Bước 1 (srs-fr-06:734): "Kiểm tra quyền CB PD cùng cấp (user.don_vi_id = hs.don_vi_id) + ref BR-AUTH-05"
- Permission Matrix §3.4.2 dòng HO_SO_CHI_TRA: CB_NV có `CRUD*` (chỉ scope đơn vị), CB_PD có `RU*` với action APPROVE chỉ thuộc CB_PD
- NotebookLM trích nguyên văn: "**Chỉ Cán bộ Phê duyệt (CB_PD_TW/BN/DP) cùng cấp với đơn vị tạo hồ sơ mới được phép phê duyệt cuối**. Cán bộ Nghiệp vụ (CB_NV) hoàn toàn không có quyền thực hiện thao tác này"

**Evidence**:
```
GET /api/v1/auth/me (cb_nv_dp_01):
  vaiTro: ["CB_NV_DP"]
  permissions['phe-duyet_ho_so_chi_tra']: false  ← QUYỀN PD KHÔNG CÓ
  permissions['approve_ho_so_chi_tra']: true     ← Quyền approve generic có

POST /api/v1/ho-so-chi-tras/{HSCT072}/phe-duyet:
  → 200 OK
  → data.trangThai: "DA_DUYET"
  → data.nguoiDuyetId: "ce60da61-688a-461a-9c58-2eb8651af275" (cb_nv_dp_01)
```

**Impact**:
- 🔴 Critical SoD violation — vô hiệu hóa kiểm soát 4-eyes
- 🔴 Vi phạm **NĐ55/2019** yêu cầu CB PD độc lập với CB NV
- 🔴 Audit/Compliance failure — bất kỳ CB_NV nào cũng có thể tự duyệt HSCT mình tạo
- 🔴 **Possibly affects cross-module approve endpoints** (FR-05/08/11/15) — cùng pattern bug

**Suggested fix**:
1. Backend endpoint `/phe-duyet` enforce permission `phe-duyet_ho_so_chi_tra` (KHÔNG dùng `approve_ho_so_chi_tra`)
2. Add role check: `user.role IN ('CB_PD_TW', 'CB_PD_BN', 'CB_PD_DP')` tại handler
3. Thống nhất permission naming theo Action-level convention §3.4.2: `HO_SO_CHI_TRA_APPROVE`
4. Audit cross-module approve endpoints (FR-05/08/11/15/02) cùng pattern bug
5. Add integration test: CB_NV cố gọi /phe-duyet phải nhận 403

---

## 🟡 SECTION 2 — OBS MAJOR (UX/SPEC COMPLIANCE GAPS)

### OBS-CT-PD-001 — Spinbutton "Số tiền duyệt" valuemax=0 khi soTienDuocDuyet null

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium investigate — UX block trên 1 path |
| **Module** | FR-V.II-12 (UC79) Section 6 form Phê duyệt |
| **TC liên quan** | TC-CT-PD-001 (UI check) |

**Mô tả**: UI form spinbutton "Số tiền duyệt" có attributes invalid: `value="0" valuemax="0" valuemin="1"` (max < min). Khi soTienDuocDuyet=null từ BE, FE đặt valuemax=0 → user KHÔNG thể tăng giá trị qua UI spinbutton.

**Workaround**: Backend POST `/phe-duyet` accept positive number ANY value → tested PD-002 với 2.500.000 → DA_DUYET ✅ (UI form constraint client-only).

**Verified case**: HSCT000068 có `phiTuVan=11.950.556đ`, `quyMo=NHO 30%`, expected so_tien_duyet auto-calc = MIN(5.975.278, 3.585.166, 5M-da_chi). Nhưng HSCT này SEED không qua workflow Đánh giá → soTienDuocDuyet=null → FE valuemax=0.

**Suggested fix**:
1. FE fallback `valuemax = soTienDeNghi` nếu `soTienDuocDuyet` null
2. Hoặc disable spinbutton + show warning "HSCT chưa qua đánh giá, không thể phê duyệt"
3. Long-term: seed HSCT đầy đủ workflow trước khi đến CHO_PHE_DUYET

---

### OBS-CT-PD-002 — cb_nv_tw_01 multi-role + test residue role

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium investigate — Config issue, mask SoD enforcement |
| **Module** | FR-VIII (QTHT) seed users.csv |

**Mô tả**: API `/auth/me` cho cb_nv_tw_01 trả về `vaiTro: ["CB_PD_TW", "CB_NV_TW", "QA_VT_DEL_TEST_R7"]`. Theo users.csv chỉ có CB_NV_TW. Multi-role + test residue + violates SoD design.

**Impact**:
- Mask BUG-CT-PERM-002 detection (cb_nv_tw_01 có cả 2 role → phê duyệt OK đúng spec → không expose backend missing check). BUG-CT-PERM-002 chỉ phát hiện sau khi switch sang cb_nv_dp_01 (single role)
- Test residue role `QA_VT_DEL_TEST_R7` không có trong DM Vai trò

**Suggested fix**:
1. Re-seed DB strictly từ users.csv: cb_nv_tw_01 chỉ giữ CB_NV_TW
2. Xóa role test residue `QA_VT_DEL_TEST_R7`
3. Verify QTHT UC114 thấy role residue → xóa

---

### OBS-CT-TD-001 — tham-dinh API accept enum CAN_BO_SUNG không có trong SM-CHITRA

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Investigate — Spec compliance |
| **Module** | FR-V.II-09 (UC76) Thẩm định |

**Mô tả**: POST `/api/v1/ho-so-chi-tras/{id}/tham-dinh` schema accept `ketQuaThamDinh: 'DAT' | 'KHONG_DAT' | 'CAN_BO_SUNG'`. SM-CHITRA srs-fr-06:1268-1328 KHÔNG có transition DANG_THAM_DINH → bất kỳ trạng thái nào liên quan "Cần bổ sung" từ thẩm định.

**Possible**:
- Implementation extra (legacy hoặc planned future)
- Spec chưa đồng bộ
- BR-FLOW chưa định nghĩa hành vi khi CAN_BO_SUNG được chọn

**SPEC-CLARIFY-CT-13** (verify pending): query BA xác nhận enum CAN_BO_SUNG có sử dụng và transition đích là gì.

---

## 🟢 SECTION 3 — OBS LOW + SPEC-CLARIFY ACTIVE

### OBS-CT-LIST-001 — UI có 10 cột data (extra "MỨC HT %") vs SRS 9 cột

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Low — Design choice |
| **Module** | FR-V.II-02 (UC69) SCR-V.II-01 |

**Mô tả**: SRS line 919-928 spec 9 cột data (Mã HS / Tên DN / Quy mô / Số tiền đề nghị / Số tiền duyệt / Trạng thái / SLA / Ngày nộp / Hành động). UI thực có 10 cột — extra "MỨC HT %" giữa "Số tiền duyệt" và "Trạng thái".

**Behavior**: Cột MỨC HT % hiển thị `30%` cho HSCT NHO, `100%` cho SIEU_NHO, `10%` cho VUA — phái sinh từ BR-CALC-01.

**Recommendation**: Theo memory rule `feedback_business_spec_priority.md` — UI extra không vi phạm business. BA cân nhắc đồng bộ spec SCR-V.II-01 nếu chấp thuận giữ cột này.

---

### OBS-CT-LIST-002 — Excel export button disabled khi DS empty (positive UX)

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Info — Positive UX |
| **Module** | FR-V.II-02 toolbar |

**Mô tả**: Khi search keyword không match → DS empty → button "Xuất Excel" tự disabled. Hành vi tốt.

**Action**: Không log bug, ghi nhận positive practice.

---

### OBS-CT-TB-001 — TB nguoiNhanId trỏ về CB NV thay vì DN/TVV

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Investigate — Logic gap có thể do seed thiếu TVV |
| **Module** | FR-V.II-08 (UC75) THONG_BAO + BR-NOTIF-01 |

**Mô tả**: Sau UC79 (phê duyệt) + UC80 (cập nhật TT), TB sinh ra với `nguoiNhanId = cb_nv_tw_01.id` (chính người thực hiện). Theo SRS:
- UC79: TB CB NV (người trình) + TVV + DN
- UC80: TB DN + TVV

cb_nv_tw_01 nhận TB UC79 đúng (là người trình). Nhưng nhận TB UC80 — không khớp spec (spec nói chỉ DN + TVV).

**Mitigating factor**: HSCT000068 có `tuVanVienId=null` + DN Cty Hữu Nghị TW không có user account → có thể fallback gửi CB NV.

**SPEC-CLARIFY-CT-14**: TB recipient logic khi HSCT thiếu TVV/DN account → fallback gửi CB NV người trình?

---

### OBS-CT-CALC-001 — Auto-calc warning "TRAN_NAM_DA_HET" hoạt động đúng (NEW 2026-05-11)

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Info — Positive verification |
| **Module** | FR-V.II-05 (UC72) BR-CALC-01/02 |

**Mô tả**: POST `/danh-gia` với HSCT200010 (SIEU_NHO trần 3M, phí 25M, đề nghị 35M) → response field `warning: "TRAN_NAM_DA_HET"` + soTienDuocDuyet=0. DN đã chi đủ 3M trần năm SIEU_NHO. Tương tự HSCT200011 (NHO trần 5M).

**Verified BR-CALC-02 MIN formula**:
- HSCT200012 VUA trần 10M phí 1.5M đề nghị 2M → soTienDuocDuyet = **74.086đ** = MIN(2M, 1.5M×10%=150K, 10M-9.926M) ✅

**Action**: Positive practice — backend correctly tracks `da_chi_trong_nam` per DN.

---

### SPEC-CLARIFY active (chờ BA)

| # | ID | File | Câu hỏi |
|---|---|---|---|
| 1 | **SPEC-CLARIFY-CT-12** | B6 TT-005 | Backend có nên enforce `ngay_thanh_toan ≤ today` không? SRS v3.1 line 998 chỉ có FE rule "Validate: ≤ hôm nay"; NotebookLM v3.5 confirm KHÔNG có spec backend. POST với 2099-12-31 saved as-is. Đề xuất ERR-CT-TT-04 |
| 2 | **SPEC-CLARIFY-CT-13** | B4 TD-API | enum `CAN_BO_SUNG` trong tham-dinh API có dùng không? SM-CHITRA chỉ có DANG_THAM_DINH→{CHO_PHE_DUYET, TU_CHOI} |
| 3 | **SPEC-CLARIFY-CT-14** | B8 TB | TB recipient logic khi HSCT thiếu TVV/DN account: fallback gửi CB NV người trình? |
| 4 | **SPEC-CLARIFY-CT-15** | B5 PD-012 | `soTienDuyet=0`: backend reject "must be positive" — nhưng entity PHE_DUYET_CHI_TRA CHECK ≥ 0 cho phép (srs-fr-06:1237). Inconsistency entity-vs-handler |

### SPEC-CLARIFY RESOLVED qua test

| # | ID | Cách resolve |
|---|---|---|
| 1 | **SPEC-CLARIFY-CT-01** | UC80 "Từ chối thanh toán" implemented qua endpoint `cap-nhat-thanh-toan` với `ketQuaCuoi=TU_CHOI_THANH_TOAN` + `ghiChu` ≥10 chars. State DA_DUYET → TU_CHOI, lyDoTuChoi="THANH_TOAN: {ghi_chu}" |
| 2 | **SPEC-CLARIFY-CT-07** | nhanXet thẩm định max length = 2000 chars (verified backend schema 422 với 2001 chars) |

---

#