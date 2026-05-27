# BUG REPORT TỔNG HỢP — FR-15 W5.1 CT HTPLDN GĐ2 (Phase B execution)

> **Ngày cập nhật**: 2026-05-11 (Round 2 — Verify Fix + Re-run + Seed ĐP)
> **Module**: FR-15 / Nhóm XI CT HTPLDN Giai đoạn 2 (W5.1) — UC165 cont + UC166..170
> **Session executed**: Phase B partial 2026-05-11 — 7 file/74 TC (2 round)
> **Reports nguồn**:
> - `report-01-bat-dau-lap-bc/` (7 TC) — 1 BUG (Medium STILL VALID) + 2 GAP
> - `report-02-lap-bao-cao-kq/` (12 TC) — 0 BUG + 2 GAP (1 RESOLVED bằng test thực)
> - `report-03-trinh-pd-bc/` (8 TC) — 0 BUG + 1 GAP
> - `report-04-phe-duyet-bc/` (12 TC) — 0 BUG + 3 GAP (1 RESOLVED maxLength lyDoTuChoi)
> - `report-05-gui-len-tw/` (8 TC) — 0 BUG + 1 GAP
> - `report-06-tw-tong-hop-bc/` (16 TC) — 0 BUG + 1 OBS + 2 GAP
> - `report-07-permission-matrix/` (11 TC) — **1 BUG NEW Critical (BUG-CT-GD2-002 cross-tenant CREATE)** + 1 OBS + 1 GAP
> - Summary: `_session-2026-05-11/_phase_b_exec_summary.md`
>
> **Total TC executed (R1+R2)**: 24/74 conclusive (32.4%) — 22 PASS + 2 BUG (1 Medium STILL + 1 Critical NEW) + 38 BLOCKED + 11 DEFERRED + 1 N/A
> **2-source verify**: NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (MCP launch conflict với chrome-devtools → fallback) + SRS local `srs-fr-15-ct-htpldn-v3.1.md` + `srs-v3.md` Phụ lục B/C
> **Account đã dùng**: cb_nv_tw_01 (CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7 đa vai trò) + cb_pd_tw_01 (CB_PD_TW single) + cb_nv_dp_01 (CB_NV_DP / Sở TP AG) / Secret@123 / OTP 666666

---

## 🔄 Session status review (2026-05-11)

| Source session | Bugs logged | STILL VALID | FIXED | Need re-verify |
|----|----|----|----|----|
| Phase A 2026-05-10 (memory `fr15_w51_ct_gd2_phase_a_done.md`) | 0 (chưa Phase B) | — | — | — |
| Phase B Round 1 sáng 2026-05-11 | 1 BUG Medium + 2 OBS + 11 GAP | 1 BUG + 2 OBS + 9 GAP | 0 | 0 |
| Phase B Round 2 (Verify Fix + Re-run + Seed ĐP) | **+1 BUG Critical NEW** + 0 OBS + 2 GAP resolved | 2 BUG + 2 OBS + 9 GAP | **0** (dev claim FIXED nhưng BUG-001 vẫn reproduce) | 0 |
| **CUMULATIVE 2026-05-11** | **2 BUG + 2 OBS + 9 GAP (active)** | **2 BUG + 2 OBS + 9 GAP** | **0** | **0** |

---

## TÓM TẮT QUẢN LÝ (Executive summary)

| Phân loại | Phase B R1 | Phase B R2 | Cumulative VALID | Block ship |
|-----------|-----------:|-----------:|-----------------:|------------|
| 🔴 BUG Blocker / Critical | 0 | **+1 (BUG-002 cross-tenant CREATE)** | **1** | **YES** |
| 🟠 BUG High | 0 | 0 | 0 | — |
| 🟡 BUG Major | 0 | 0 | 0 | — |
| 🟢 BUG Medium | 1 (BUG-001 /start reject empty) | 0 (STILL VALID — dev claim FIXED nhưng KHÔNG fixed) | **1** | NO (workaround) |
| 🟡 OBS Investigate | 2 (Tab UI logout + GET /tong-hop scope) | +1 (baoCaoId visibility null cho đợt seed bởi user khác) | **3** | NO |
| 📋 GAP / SPEC-CLARIFY active | 11 | -2 RESOLVED (maxLength nhanXet=5000 + lyDoTuChoi=2000) | **9** | BA review |
| **Tổng VALID** | — | — | **2 BUG + 3 OBS + 9 GAP** | — |

**Conclusive ratio**: 24/74 = 32.4% (PASS + BUG).
**Block ship**: **YES** — BUG-CT-GD2-002 cross-tenant CREATE (Critical) phải fix trước ship UAT.

---

## 🚨 SECTION 1 — BUG HIGH (BLOCK SHIP — Defense-in-depth violation)

### BUG-CT-GD2-002 (High, UI-verified Round 3 2026-05-11) — BE endpoint POST /dot-bao-caos không enforce BR-AUTH-08 (cross-tenant IDOR)

| Field | Value |
|-------|-------|
| **Severity** | 🟠 **High** (downgrade từ Critical sau UI verify) — IDOR / Authorization bypass tầng API — Block ship |
| **UI verify** | ✅ UI route guard CHẶN đúng: DP user vào CT BN/TW → redirect `/403`. Form "Tạo đợt mới" KHÔNG có field chọn CT (lấy context từ URL). Người dùng thông thường KHÔNG gặp bug. |
| **API bypass** | ❌ Khi attacker bypass UI (DevTools console / curl) → POST `/api/v1/dot-bao-caos` với `chuongTrinhId` của CT khác đơn vị/cấp → **201 Created**. |
| **Module** | FR-XI-05a (UC165) — POST `/api/v1/dot-bao-caos` |
| **Status** | OPEN (NEW Phase B Round 2 2026-05-11, **UI-confirmed Round 3**) |
| **TC liên quan** | TC-PERM-001 (cross-cấp + cross-tenant CREATE), suy luận TC-LBC-011 |
| **2-source verified** | ✅ SRS srs-fr-15:1442 (BR-DATA-01 + BR-AUTH-08 apply trong FR-XI-05a) + Phụ lục B BR-AUTH-08 "Phân quyền theo `don_vi_id`" + Permission Matrix CT GĐ2 §2.3 "BC — Lập (UC166) | CB_NV_DP ✅ scope ĐP" |
| **Detail evidence** | DOT-8-4 + DOT-8-5 tạo trên CT-20260508-0004 BN BKH bởi cb_nv_dp_01 (Sở TP AG). UI screenshot `evidence/ui-create-form-dp-ag-context.png` |

### UI verify steps (Round 3 2026-05-11)

1. Login `cb_nv_dp_01` (Sở TP AG) qua UI.
2. Click sidebar "Quản lý chương trình HTPLDN" → DS 12 CT (UI hiển thị cả CT TW + BN + ĐP — Read scope OK theo Permission Matrix).
3. Click "Xem" CT-20260508-0004 (BN BKH) → ✅ UI redirect `/403` "Bạn không có quyền truy cập trang này. Vai trò: CB_NV_DP" — **route guard hoạt động đúng**.
4. Click "Xem" CT-20260508-0005 (Sở TP AG — đơn vị mình) → mở chi tiết, có Tab "Đợt báo cáo".
5. Click Tab "Đợt báo cáo" → mở thành công, hiển thị 4 đợt + nút "+ Tạo đợt mới".
6. Click "+ Tạo đợt mới" → modal mở, có 7 field (tenDot/kyBaoCao/bieuMau/hanNop/tuNgay/denNgay/ghiChu) — **KHÔNG có field chọn CT** (UI dùng URL context).
7. **Attacker simulation**: trong DevTools console, gọi `fetch('/api/v1/dot-bao-caos', {method:'POST', body: JSON.stringify({chuongTrinhId: '<UUID CT BN BKH>', ...}), ...})` → **201 Created DOT-8-5** với `donViId = BN BKH, nguoiTaoId = cb_nv_dp_01`.

### Risk assessment

- **User thông thường (UI only)**: ❌ KHÔNG khai thác được — UI chặn đa tầng (route guard + form context).
- **Attacker với DevTools/curl knowledge**: ✅ Khai thác được — chỉ cần lấy CT UUID (có thể từ DS public hoặc enumerate).
- **OWASP**: Broken Object Level Authorization (BOLA / IDOR — A01:2021).
- **Compliance**: Vi phạm "Defense in Depth" — authorization phải có ở **mọi layer** (FE + BE), không chỉ FE.

**Mô tả**: cb_nv_dp_01 (CB_NV_DP, donViId Sở TP AG = `0000-...-8000-000000000006`) POST `/api/v1/dot-bao-caos` với `chuongTrinhId` thuộc CT-20260508-0004 (BN Bộ KH&ĐT, donViId = `0000-...-8001-000000000001`) → **201 Created** đợt mới (DOT-8-4).

**Vi phạm**:
1. **BR-AUTH-08** (Phân quyền theo `don_vi_id`): user đơn vị X tạo bản ghi cho đơn vị Y.
2. **Cross-level**: DP cấp ĐP tạo đợt cho CT cấp BN.
3. **Permission Matrix CT GĐ2 §2.3 dòng "BC — Lập (UC166)"**: CB_NV_DP chỉ ✅ trong scope đơn vị mình.

**Evidence (network response)**:
```json
{
  "maDot": "DOT-8-4",
  "tenDot": "DP try create on BN CT (cross-don-vi)",
  "trangThai": "TAO_DOT",
  "chuongTrinhId": "7ca0499f-3694-4007-a6b5-d2a42beec0a2",
  "donViId": "00000000-0000-4000-8001-000000000001",  // ← donVi của CT (BN BKH), KHÔNG của user (DP AG)
  "nguoiTaoId": "ce60da61-688a-461a-9c58-2eb8651af275"  // ← cb_nv_dp_01 (DP)
}
```

**Asymmetric enforcement (cùng session verify)**:
- ❌ POST `/dot-bao-caos` (CREATE cross-tenant) → **201 OK** (BUG)
- ✅ POST `/dot-bao-caos/{id}/gui-tw` cross-tenant → **403 ERR-AUTH-VPD-00-02** (BE check VPD)
- ✅ POST `/dot-bao-caos` bởi CB_PD (không có permission `create_dot_bao_cao`) → **403 ERR-PERM-SYS-00-01**

→ BE có middleware VPD nhưng KHÔNG áp dụng cho POST `/dot-bao-caos`. Cần verify enforcement BR-AUTH-08 tại CREATE entrypoint.

**Steps tái hiện** (API direct):
1. Login `cb_nv_dp_01` (Sở TP AG, donViId Sở TP AG).
2. POST `/api/v1/dot-bao-caos` body:
   ```json
   { "tenDot": "...", "chuongTrinhId": "7ca0499f-3694-4007-a6b5-d2a42beec0a2",  // CT BN BKH
     "kyBaoCao": "TRON_NAM", ... }
   ```
3. **Expected**: 403 (BR-AUTH-08).
4. **Actual**: 201 Created đợt thuộc đơn vị BN BKH.

**Recommendation**:
- **BE fix**: Middleware authorization tại POST `/dot-bao-caos` phải verify `user.donViId` match `CT.donViId` + `user.capDonVi` consistent với CT's `capDonVi` (theo Permission Matrix).
- Cleanup DOT-8-4 trong DB (test residue).

---

## 🟢 SECTION 2 — BUG MEDIUM (NOT FIXED — re-verify needed)

### BUG-CT-GD2-001 (Medium, STILL VALID — Verify Fix Round 2 2026-05-11) — POST /start reject empty soLieuTongHop

| Field | Value |
|-------|-------|
| **Severity** | 🟢 Medium — workaround feasible |
| **Module** | FR-XI-05a → FR-XI-06 step 1 — POST `/api/v1/dot-bao-caos/{id}/start` |
| **Status** | **STILL OPEN** — Dev claim "fix rồi" nhưng vẫn reproduce 2026-05-11 chiều |
| **TC liên quan** | TC-LBC-001, TC-LBC-002 |
| **2-source verified** | ✅ SRS srs-fr-15:1392 (SM-DOT-BC guard) + 748 (FR-XI-06 E1) |

**Verify Fix Round 2 evidence** (2026-05-11):

```
Test 1: soLieuTongHop: {} → 422 ERR-VAL-XI-06-02 "Số liệu báo cáo chưa đầy đủ"  ← STILL FAIL
Test 2: soLieuTongHop: null → 422 ERR-VAL-SYS-00-01                              ← STILL FAIL
Test 3: omit soLieuTongHop → 422 ERR-VAL-SYS-00-01 (required field)              ← STILL FAIL
Test 4: soLieuTongHop: {mau21a:[{cot:'x',value:1}]} → 200, state DANG_LAP_BC    ← workaround OK
```

→ **BE chưa fix**. Nếu dev đã deploy fix, hot reload may not have taken effect, OR fix scope khác.

(Detail mô tả + spec analysis xem file gốc — không thay đổi)

---

## 🟡 SECTION 3 — OBSERVATIONS

### OBS-CT-GD2-UI-001 (Phase B R1) — Tab "Đợt báo cáo" UI trigger session logout
(không thay đổi — chờ dev investigate)

### OBS-CT-GD2-TONG-HOP-001 (Phase B R1) — GET /dot-bao-caos/tong-hop scope chưa filter daGuiTw
**Update R2**: Sau khi seed DP /gui-tw, list trả về cả `daGuiTw=true` lẫn `daGuiTw=false`. Xác nhận **OBS VALID** — endpoint cần filter mặc định `daGuiTw=true` per SRS line 1104.

### OBS-CT-GD2-BCID-001 (NEW Phase B R2) — baoCaoId null cho đợt seed bởi user khác

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Investigate |
| **Module** | GET `/api/v1/dot-bao-caos/{id}` field `baoCaoId` |
| **Status** | OPEN |

**Mô tả**: Đợt seed bởi user `12838ee6` (QA test) như DOT-QA-R7-035-DP, DOT-QA-R7-038-BN, DOT-QA-R7-038-DP có `baoCaoId: null` ngay cả khi state đã `DA_GUI_TW` (lifecycle phải có BAO_CAO_CT_HTPL record).

**Tác động**:
- TW (cb_nv_tw_01) call GET `/dot-bao-caos/tong-hop` → list trả về đợt với `baoCaoId: null` → KHÔNG có ID để tổng hợp.
- TC-TH-001 happy (tổng hợp 2 BC) BLOCKED do không lấy được baoCaoId.

**Nghi vấn**:
- Đợt seed bằng SQL/script không qua POST /start → BAO_CAO_CT_HTPL chưa tạo (data inconsistent).
- Hoặc field `baoCaoId` visibility theo creator → user khác không thấy.

**Cần verify**: Login đúng user creator (12838ee6) hoặc kiểm tra DB.

---

## 📋 SECTION 4 — GAP / SPEC-CLARIFY status

### RESOLVED qua test Round 2

| ID | Status | Evidence |
|---|---|---|
| ~~GAP-CT-GD2-005~~ (max length nhanXet) | ✅ RESOLVED | TC-BC-012: BE enforce maxLength=5000 — match SRS line 720. Schema OpenAPI thiếu constraint nhưng runtime OK. |
| ~~SPEC-CLARIFY-CT-GD2-07~~ (max length lyDoTuChoi) | ✅ RESOLVED | TC-PD-BC-011: BE enforce maxLength=2000 (specific từ error message "lyDoTuChoi must be shorter than or equal to 2000 characters"). |

### Still open (9 mục)

Phase A 7 mục: SPEC-CLARIFY-CT-GD2-01/02/03/04/05/06/08/09 + Phase B 3 mục mới: CT-GD2-10/11/12 (SoD + min soLieu + Tab UI logout root cause).

### NEW GAP Round 2

| ID | Description | TC |
|----|-------------|----|
| GAP-CT-GD2-013 (NEW) | ERR-VAL-XI-09-05 "Không tìm thấy báo cáo với ID: ..." không có trong SRS error code list. BE check tồn tại BC trước khi check batch size (BR-EC-19). Cần BA bổ sung ERR code. | TC-TH-013 |
| GAP-CT-GD2-014 (NEW) | ERR-STATE-XI-5a-03 "BC không ở trạng thái cho phép sửa" mới phát hiện ở TC-BC-011. SRS srs-fr-15:1300 BC sub-SM nói TU_CHOI/DU_THAO mới sửa được. Cần BA bổ sung ERR code list. | TC-BC-011 |

---

## ✅ SECTION 5 — TC PASS / VERIFIED (cập nhật cumulative R1+R2)

### File 01 — Bắt đầu lập BC
- ✅ TC-LBC-001 (workaround happy path)
- ✅ TC-LBC-010 (restart non-TAO_DOT → 409 ERR-STATE-XI-06-01) **VERIFIED R2**
- ✅ DELETE đợt non-TAO_DOT → 422 (BR-DATA-01) **NEW R2**
- ✅ Negative missing required fields → 422 với details specific **NEW R2**

### File 02 — Lập BC
- ✅ TC-BC-001 (PATCH số liệu happy)
- ✅ TC-BC-011 (PATCH on CHO_DUYET_KQ → 409 ERR-STATE-XI-5a-03) **VERIFIED R2**
- ✅ TC-BC-012 (nhanXet > 5000 → 422 maxLength) **VERIFIED R2 → resolve GAP-005**
- ✅ TC-BC-013 (XSS payload accept server-side) **VERIFIED R2**

### File 03 — Trình PD
- ✅ TC-TPD-001 (DANG_LAP_BC → CHO_DUYET_KQ)
- ✅ TC-TPD-011 inferred (re-submit guard)

### File 04 — Phê duyệt
- ✅ TC-PD-BC-001 (Phê duyệt bởi cb_pd_tw_01 → DA_DUYET_KQ)
- ✅ TC-PD-BC-003 (Từ chối có lý do → DANG_LAP_BC + BC TU_CHOI) **NEW R2**
- ✅ TC-PD-BC-010 (Approve trên DANG_LAP_BC → 409 ERR-STATE-XI-07a-01) **NEW R2**
- ✅ TC-PD-BC-011 (Reject không lý do → 422) **NEW R2**
- ✅ TC-PD-BC-015 resolved (lyDoTuChoi maxLength=2000) **NEW R2**

### File 05 — Gửi TW
- ✅ **TC-GTW-001 HAPPY** (cb_nv_dp_01 gửi đợt DOT-QA-R7-035-DP TRON_NAM DA_DUYET_KQ → DA_GUI_TW, daGuiTw=true, ngayGuiTw=2026-05-11T11:38:59Z) **NEW R2 critical milestone**
- ✅ TC-GTW-010 (gửi TW khi non-DA_DUYET_KQ → 409 ERR-STATE-XI-08-01) **NEW R2**
- ✅ TC-GTW-011 (TW gửi own → 403 ERR-PERM-SYS-00-01)

### File 06 — TW Tổng hợp
- ✅ TC-TH-010 (empty baoCaoIds → 422 "Vui lòng chọn ít nhất 1 BC") **NEW R2**
- ⚠️ TC-TH-001 BLOCKED bởi OBS-BCID-001 (baoCaoId null)

### File 07 — Permission Matrix
- ✅ TC-PERM-001 (TW oversight DP/BN visibility)
- ✅ TC-PERM-011/017 (CB_PD không gửi TW → 403 / 403 ERR-AUTH-VPD-00-02)
- ✅ **TC-PERM CB_PD create dot → 403 ERR-PERM-SYS-00-01** **NEW R2** (permission check OK)
- ❌ **TC-PERM DP create dot cross-tenant → 201** = BUG-CT-GD2-002 NEW Critical
- ✅ TC-PERM DP-gui-tw-TW-dot → 403 ERR-AUTH-VPD-00-02 **NEW R2**

---

## 📊 SECTION 6 — Status counts per file (UPDATED R2)

| File | Total | PASS | BUG | BLOCKED | DEFERRED | N/A |
|------|------:|-----:|----:|--------:|---------:|----:|
| 01 — Bắt đầu lập BC | 7 | 4 | 1 (BUG-001) | 1 | 1 | 0 |
| 02 — Lập BC | 12 | 5 | 0 | 5 | 2 | 0 |
| 03 — Trình PD | 8 | 3 | 0 | 4 | 1 | 0 |
| 04 — Phê duyệt | 12 | 6 | 0 | 4 | 2 | 0 |
| 05 — Gửi TW | 8 | 3 | 0 | 4 | 1 | 0 |
| 06 — Tổng hợp TW | 16 | 2 | 0 | 12 | 1 | 0 (1 BLOCKED bởi OBS-BCID-001) |
| 07 — Permission matrix | 11 | 5 | **1 (BUG-002 Critical)** | 4 | 1 | 0 |
| **TỔNG** | **74** | **28** (37.8%) | **2** | **34** | **9** | **1** |

**Conclusive (PASS+BUG)**: **30/74 = 40.5%** (tăng từ 14.9% sau R2).

---

## 🌱 SECTION 7 — Seed env status (UPDATED R2)

### Seed mới sau R2

| Mã đợt | CT | Cấp | Kỳ | State | Creator |
|--------|-----|-----|----|-------|---------|
| DOT-1-2 | CT-20260507-0001 | TW | SO_BO_NAM | DA_DUYET_KQ (cuối R1) | cb_nv_tw_01 |
| **DOT-1-3** ⭐ | CT-20260507-0001 | TW | TRON_NAM | **DANG_LAP_BC** (sau reject + XSS test) | cb_nv_tw_01 |
| **DOT-9-4** ⭐ | CT-20260508-0005 | DP AG | SO_BO_NAM | **CHO_DUYET_KQ** | cb_nv_dp_01 |
| **DOT-8-4** ⚠️ | CT-20260508-0004 | BN BKH | TRON_NAM | TAO_DOT (test residue — BUG-002) | cb_nv_dp_01 (cross-tenant) |
| DOT-QA-R7-035-DP | CT-20260508-0005 | DP AG | TRON_NAM | **DA_GUI_TW** (vừa gửi) | QA test user |

→ Có sẵn **CHO_DUYET_KQ + DA_GUI_TW state** để unblock file 04, 05, 06 khi rerun.

### Vẫn cần seed

- ≥2 BC từ BN/ĐP DA_GUI_TW có `baoCaoId != null` cùng kỳ (block TC-TH-001 happy)
- Đợt CT TAM_DUNG có đợt TAO_DOT (TC-LBC-013)
- MAU_21B / CA_HAI đợt (TC-BC-002/003)
- Login NHT/TVV/CG/DN/GV cho permission negative

---

## 🎯 SECTION 8 — Recommendation cho dev/BA

1. **Dev fix URGENT** BUG-CT-GD2-002 (cross-tenant CREATE — Critical, ship-blocker).
2. **Dev re-verify** BUG-CT-GD2-001 — dev claim fix nhưng test vẫn reproduce 3 case (empty/null/omit). Confirm BE deploy đúng env.
3. **Dev investigate** OBS-CT-GD2-UI-001 (Tab UI logout) + OBS-CT-GD2-BCID-001 (baoCaoId null cho đợt seed bởi user khác).
4. **BA sign-off** 9 SPEC-CLARIFY còn open + 2 NEW error code (GAP-013/014).
5. **Cleanup DB**: Xoá DOT-8-4 test residue (cross-tenant artifact).

---

*Generated 2026-05-11 R1 sáng + R2 chiều/tối.*
*Reports detail per-file: `report-01..07-{name}/{Tcs,bug,seed,Gap}-report/`*
*Summary R1: `_session-2026-05-11/_phase_b_exec_summary.md`*
