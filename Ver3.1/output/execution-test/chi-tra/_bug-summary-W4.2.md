# W4.2 Chi trả (FR-06) — Bug Summary Consolidated

> **Module:** FR-06 Chi trả Chi phí Tư vấn
> **Phase:** B (Execution)
> **Run dates:** 2026-05-10 (initial) + 2026-05-11 (re-run workflow walking)
> **Tester:** QA Automation (Chrome DevTools MCP + API direct fetch)
> **Spec source:** SRS v3.1 + v3.5 + NotebookLM 4dd0675e (Gemini 2.5 RAG)
> **TC total:** 137 (10 file UC: 01-10)
> **Conclusive:** 51/137 = **37%** (49 PASS + 2 BUG Critical)

---

## 🚨 BUG VALID — 2 Critical

### 1. BUG-CT-PERM-001 (Critical) — qtht_01 KHÔNG R toàn HT

**Detail:** [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md)

| Aspect | Value |
|---|---|
| **Severity** | Critical (Security / Audit failure) |
| **Module** | HO_SO_CHI_TRA — Permission filter |
| **Spec ref** | BR-AUTH-08 exception (srs-v3.5:5299) + Permission Matrix §3.4.2 dòng HO_SO_CHI_TRA = `R` (no `*`) |
| **2-source verified** | ✅ NotebookLM 4dd0675e + ✅ Local SRS |

**Repro:**
```
Login qtht_01 / Secret@123 (OTP=666666)
GET /api/v1/ho-so-chi-tras?pageSize=100
→ Expected: ALL HSCT (≥45 records cross-units)
→ Actual:   5 records (chỉ BTP-TW)
```

**Impact:** QTHT không audit data toàn HT. Có thể ảnh hưởng cross-module entity khác có `don_vi_id` (VU_VIEC, HO_SO_PHAP_LY_DN, BIEU_MAU, etc.).

---

### 2. BUG-CT-PERM-002 (Critical) — CB_NV_DP phê duyệt vi phạm BR-AUTH-05 SoD

**Detail:** [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-002.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-002.md)

| Aspect | Value |
|---|---|
| **Severity** | Critical (SoD violation) |
| **Module** | HO_SO_CHI_TRA UC79 phê duyệt |
| **Spec ref** | BR-AUTH-05 (srs-fr-06) + FR-V.II-12 Bước 1 "Kiểm tra quyền CB PD cùng cấp" |
| **2-source verified** | ✅ NotebookLM 4dd0675e + ✅ Local SRS |

**Repro:**
```
Login cb_nv_dp_01 / Secret@123 (role=[CB_NV_DP], NO phe-duyet_ho_so_chi_tra perm)
POST /api/v1/ho-so-chi-tras/{HSCT-CHO-PHE-DUYET-cùng-đơn-vị}/phe-duyet
  body: { soTienDuyet: 3000000, version: N, ghiChuPheDuyet: '...' }
→ Expected: 403 Forbidden (BR-AUTH-05)
→ Actual:   200 OK, state DA_DUYET, nguoiDuyetId = cb_nv_dp_01.id
```

**Impact:** Critical SoD failure. Bất kỳ CB_NV nào cũng có thể tự duyệt HSCT mình tạo → vô hiệu hóa kiểm soát 4-eyes. Vi phạm NĐ55. **Có thể ảnh hưởng cross-module approve endpoints** (FR-05/08/11/15) — cần audit.

---

## ⚠️ OBS — 8 (chưa tới mức BUG)

| # | OBS ID | Severity | File | Title | Note |
|---|---|---|---|---|---|
| 1 | OBS-LIST-001 | Low | B1 | UI có 10 cột data (extra "MỨC HT %") vs spec 9 | Design choice, không log bug |
| 2 | OBS-LIST-002 | Info | B1 | Excel export button disabled khi DS empty | Positive UX |
| 3 | OBS-PD-001 | Medium investigate | B5 | Spinbutton "Số tiền duyệt" valuemax=0 khi soTienDuocDuyet null | Do HSCT seed thiếu workflow đánh giá |
| 4 | OBS-PD-002 | Medium investigate | B5 | cb_nv_tw_01 multi-role (CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7 residue) | Seed config issue |
| 5 | OBS-PD-003 | Resolved | B5 | lichSu trangThaiTruoc=null | Verified SRS không yêu cầu NOT NULL → KHÔNG bug |
| 6 | OBS-TD-001 | Investigate | B4 | tham-dinh API accept enum `CAN_BO_SUNG` không có trong SM-CHITRA | SPEC-CLARIFY-CT-13 |
| 7 | OBS-TB-001 | Investigate | B8 | TB nguoiNhanId trỏ về CB NV thay vì DN/TVV | Env HSCT thiếu TVV gắn |
| 8 | OBS-CALC-001 | Info | B3 | Auto-calc warning "TRAN_NAM_DA_HET" hoạt động đúng | Verified BR-CALC-02 với 2 HSCT đã chi đủ trần năm |

---

## 📋 SPEC-CLARIFY — 4 active + 2 RESOLVED

### Active (chờ BA)

| # | ID | File | Câu hỏi |
|---|---|---|---|
| 1 | SPEC-CLARIFY-CT-12 | B6 | Backend có nên enforce `ngay_thanh_toan ≤ today` không? SRS v3.1 line 998 chỉ có FE rule "Validate: ≤ hôm nay"; NotebookLM v3.5 confirm KHÔNG có spec backend. POST với 2099-12-31 saved as-is. Đề xuất ERR-CT-TT-04 |
| 2 | SPEC-CLARIFY-CT-13 | B4 | enum `CAN_BO_SUNG` trong tham-dinh API có dùng không? SM-CHITRA chỉ có DANG_THAM_DINH→{CHO_PHE_DUYET, TU_CHOI} |
| 3 | SPEC-CLARIFY-CT-14 | B8 | TB recipient logic khi HSCT thiếu TVV/DN account: fallback gửi CB NV người trình? |
| 4 | SPEC-CLARIFY-CT-15 | B5 | `soTienDuyet=0` PD-012: backend reject "must be positive" — nhưng entity PHE_DUYET_CHI_TRA CHECK ≥ 0 cho phép (srs-fr-06:1237). Inconsistency entity-vs-handler |

### RESOLVED qua test

| # | ID | Cách resolve |
|---|---|---|
| 1 | SPEC-CLARIFY-CT-01 | UC80 "Từ chối thanh toán" implemented qua endpoint `cap-nhat-thanh-toan` với `ketQuaCuoi=TU_CHOI_THANH_TOAN` + `ghiChu` ≥10 chars |
| 2 | SPEC-CLARIFY-CT-07 | nhanXet thẩm định max length = 2000 chars (backend schema verified) |

---

## 📊 Block reasons (45 BLOCKED final)

| Block reason | Count | Why không seed được | Action |
|---|---|---|---|
| CHO_TIEP_NHAN/DANG_KIEM_TRA seed | ~14 (B2) | DN nộp qua DVC external + LGSP inbound endpoint chưa expose. NotebookLM Phụ lục D-02 chờ HT TTHC BTP cung cấp API spec | Re-test sau khi LGSP integration ready |
| DN bổ sung qua DVC | 10 (B7) | Verified 12 endpoint variants `/bo-sung/*` đều 404 — không có CMS endpoint | Test E2E qua DVC mock |
| LGSP inbound/outbound | 7 (B9) | Endpoint chưa định nghĩa SRS Phụ lục D | Setup mock LGSP server hoặc Postman test integration |
| Edge UI tests | 8 | Hover/responsive/save-draft cần MCP detail UI walking | Re-test trong UI smoke session |
| Race condition concurrent | 6 | Cần multi-session browser | Defer cho load test phase |

---

## 📂 File structure

```
output/execution-test/chi-tra/
├── _bug-summary-W4.2.md                          ← FILE NÀY (consolidated)
├── _aggregate-phase-b-2026-05-10.md              ← initial run summary
├── _re-run-phase-b-2026-05-11.md                 ← workflow walking summary
├── report-01-TC-FR-V.II-02-quan-ly-HS-de-nghi/
│   ├── Tcs-report/TCs-result.md
│   ├── bug-report/ (empty — không có bug)
│   ├── Gap-report/OBS-list.md
│   └── seed-report/state-gap.md
├── report-02-TC-FR-V.II-03-kiem-tra-HS/...
├── report-03-TC-FR-V.II-05-danh-gia-tieu-chi/...
├── report-04-TC-FR-V.II-09-tham-dinh/...
├── report-05-TC-FR-V.II-11-12-trinh-PD-phe-duyet/...
├── report-06-TC-FR-V.II-13-cap-nhat-thanh-toan/...
├── report-07-TC-FR-V.II-14-DN-bo-sung-HS/...
├── report-08-TC-FR-V.II-08-thong-bao-TVV/...
├── report-09-TC-API-side-effect/...
└── report-10-TC-permission-matrix/
    ├── Tcs-report/TCs-result.md
    └── bug-report/
        ├── BUG-CT-PERM-001.md                    ← Critical
        └── BUG-CT-PERM-002.md                    ← Critical
```

---

## 🎯 Recommendation cho team dev (priority)

### P0 — Ship-blocker

1. **BUG-CT-PERM-002**: Fix endpoint `/phe-duyet` enforce permission `phe-duyet_ho_so_chi_tra` (không phải `approve_ho_so_chi_tra`) + role check `user.role IN (CB_PD_TW, CB_PD_BN, CB_PD_DP)` tại handler. **Audit cross-module** (FR-05/08/11/15) cùng pattern bug.
2. **BUG-CT-PERM-001**: Fix backend permission filter cho QTHT skip `donViId` scope cho ALL entities có `don_vi_id`. **Audit cross-module** (VU_VIEC, HO_SO_PHAP_LY_DN, BIEU_MAU, etc.).

### P1 — Pre-prod

3. **SPEC-CLARIFY-CT-12 + CT-13 + CT-14 + CT-15**: BA xác nhận + update SRS v3.6
4. **OBS-PD-002**: Re-seed users.csv strictly cho cb_nv_tw_01 chỉ giữ CB_NV_TW + clean test residue role `QA_VT_DEL_TEST_R7`
5. **OBS-PD-001**: FE fallback valuemax = soTienDeNghi nếu soTienDuocDuyet null

### P2 — Test infra setup

6. Setup mock LGSP server (DVC simulator) hoặc expose admin endpoint `/admin/lgsp-inbound-trigger` chỉ test env → unblock 45 BLOCKED TC
7. Add DN account `dn_huu_nghi_tw` + multi-session browser cho race condition tests
8. Seed thêm HSCT đầy đủ 10 state cho mỗi đơn vị TW/BN/DP để cover edge cases

---

## 🔗 Source verification trail

- ✅ NotebookLM 4dd0675e session_id 3a53769d — 4 queries: seed endpoint / ngày thanh toán / QTHT permission / BR-AUTH-05 phê duyệt
- ✅ Local SRS srs-fr-06-chi-tra-v3.1 (1414 lines) + srs-v3.5.md
- ✅ Memory rule `feedback_verify_spec_before_bug.md` áp dụng nghiêm — **0 false-positive bugs**
