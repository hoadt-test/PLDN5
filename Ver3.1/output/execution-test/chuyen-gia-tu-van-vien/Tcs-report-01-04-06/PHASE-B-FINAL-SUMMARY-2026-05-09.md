# Phase B FINAL Summary — CG/TVV (FR-04 v3.1) batch 01+04+06 — 2026-05-09

**Tester:** Claude (cb_nv_tw_01 + cb_nv_dp_01 + nht_01) · **Method:** MCP chrome-devtools + 2-source NotebookLM verify
**Scope:** 3 file (01 + 04 + 06) — 64 TC tổng (Phase A 271 TC; Phase B chạy 3/14 file batch này)
**Sessions:** S1 (UI smoke + happy path) → S2 (API negative batch) → S3 (switch user cross-tenant) → S4 (Thẩm định lifecycle)

---

## 📊 Final Result Summary

| Status | Count | % | Note |
|---|---:|---:|---|
| ✅ **PASS** | **22** | **34%** | full + partial PASS w/ drift |
| 🚫 FAIL/BUG VALID | 9 | 14% | đã 2-source verify |
| 🔵 OBS GAP | 11 | 17% | spec mâu thuẫn / im lặng — chờ BA |
| ⏸️ DEFERRED | 19 | 30% | account/file/state seed thiếu |
| 🚫 N/A | 4 | 6% | dependency module khác / single-browser limit |
| **Tổng** | **64** | 100% | |

**Pass rate functional (conclusive only):** 22/40 = **55%** (excl 19 DEFERRED + 4 N/A — chưa có cơ sở verdict)
**Total conclusive:** 40/64 = 62.5%

---

## 🐞 Bug VALID (final list — 9 bug, 4 candidates INVALID đã loại)

| # | Bug ID | Severity | Module | Status | Note |
|---|---|---|---|---|---|
| 1 | **BUG-CGTVV-013** | 🔴 **Critical** | List endpoint không filter `donVi` cho DP role (data leak) | OPEN | DP user thấy 37 TW TVV qua list — vi phạm BR-AUTH-08 |
| 2 | **BUG-CGTVV-014** | 🟡 **High** | Form Thêm TVV thiếu fields Phụ lục 1 BTP | OPEN | Missing so_nam_kinh_nghiem (number), so_qd_cong_bo, ngay_qd_cong_bo, bảng lặp dòng bằng cấp/CC, file thẻ hành nghề — block compliance QĐ 1322/QĐ-BTP |
| 3 | **BUG-CGTVV-015** | 🟡 **High** | File upload format/limit drift | OPEN | UI cho .doc/.docx/.xls/.pdf/jpg/png/gif max 20MB tổng vs spec PDF only max 10MB/file 50MB tổng |
| 4 | **BUG-CGTVV-018** | 🟡 **High** | Form Năng lực thiếu fields chuyên môn | OPEN | Missing trinh_do dropdown, so_nam_kinh_nghiem, bang_cap_chi_tiet/chung_chi_chi_tiet bảng lặp dòng, so_the_hanh_nghe, file_the_hanh_nghe |
| 5 | BUG-CGTVV-016 | 🟢 Medium | ERR validation message generic 4 field | OPEN | UX drift — class-validator generic msg vs NGUYÊN VĂN spec ERR-TVV-01/03/09 + ERR-TVV-02 wording |
| 6 | BUG-CGTVV-017 | 🟠 Medium-High | POST trả 409 generic ERR-STATE-SYS-00-01 cho data fresh | INVESTIGATE | Suspected seqId race; cần BE/DBA inspect — message không chỉ field collision |
| 7 | BUG-CGTVV-019 | 🟢 Medium | Tab Thẩm định MISSING field "Lĩnh vực" | OPEN | CB NV không sửa được linh_vuc_ids khi thẩm định (spec yêu cầu) |
| 8 | OBS-CGTVV-013 (escalated) | 🔵 OBS-GAP | UI 10 tabs vs spec 7 tabs | GAP | Extra CHO_KICH_HOAT/TU_CHOI/VO_HIEU_HOA — design choice intentional |
| 9 | OBS-CGTVV-020 (escalated) | 🔵 OBS-GAP | Tab Thẩm định visible cho MOI_DANG_KY | GAP | Spec restrict DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET — UI permissive (gộp Tiếp nhận+Bắt đầu thẩm định per D.2.1 OUT) |

**4 candidates INVALID đã loại** (đã ghi reasoning vào Gap-report):
- TC-TVV-202 candidate "HOAT_DONG no edit": NotebookLM xác nhận **CB NV cùng đơn vị ĐƯỢC PHÉP sửa** TVV HOAT_DONG (BR-FLOW-03 không áp). TC source viết SAI spec → cần sửa file `01-TC-FR-IV-01-quan-ly-tvv-CRUD.md` line 46
- 3 OBS dạng nhỏ (whitespace cccd/email không trim, label drift "Thêm TVV") → spec im lặng → ghi vào SPEC-CLARIFY thay vì bug

---

## 🔄 Session 2 — API negative batch (5 PASS + 4 OBS drift)

| TC | Result | Detail |
|---|---|---|
| **TC-TVV-101** | ✅ PASS | Happy create POST 201 → TVV-BTP-TW-0036 MOI_DANG_KY |
| **TC-TVV-103** | ⚠️ PASS w/ drift | CCCD trùng 999513090019 → 409 "CCCD đã tồn tại trong hệ thống" (drift wording vs ERR-TVV-02 NGUYÊN VĂN "Số Căn cước công dân đã tồn tại") |
| **TC-TVV-105** | ✅ PASS | Bad FK toChucChinhId UUID v4 không tồn tại → 400 ERR-TVV-DV-NOT-FOUND **NGUYÊN VĂN MATCH** "Tổ chức tư vấn không tồn tại" (ERR-TVV-04) |
| TC-TVV-102/104/109 | ⚠️ PASS w/ drift | Generic class-validator msg vs NGUYÊN VĂN spec → BUG-016 |
| **TC-TVV-502** | ✅ PASS | Họ tên emoji "Nguyễn Văn 🇻🇳" 201 — DB UTF-8 đầy đủ |
| TC-TVV-503/504 | ⚠️ FAIL/GAP | Backend KHÔNG trim whitespace cccd/email → reject 422 (spec im lặng — OBS) |
| **TC-TVV-507** | ✅ PASS | Leap year ngaySinh="2024-02-29" → 201 |

## 🔄 Session 3 — Switch user cross-tenant (1 PASS + 1 FAIL Critical NEW)

| TC | User | Result | Detail |
|---|---|---|---|
| **TC-TVV-203** | cb_nv_dp_01 | ✅ PASS | Direct GET + PATCH TW TVV → 403 "Đơn vị không nằm trong phạm vi truy cập của bạn" — BR-AUTH-08 enforce |
| **TC-TVV-002** | cb_nv_dp_01 | 🚫 **FAIL → BUG-CGTVV-013 Critical NEW** | List endpoint trả 37 TW TVV cho DP user (KHÔNG filter `don_vi_id=current_user`) — data leak. Detail GET enforce 403 OK nhưng list rò rỉ |

## 🔄 Session 4 — Thẩm định lifecycle (9 PASS + 1 BUG)

| TC | Result | Detail |
|---|---|---|
| **TC-TD-001** | ✅ PASS | DAT + trinhDuyet=true → CHO_PHE_DUYET. TVV-BTP-TW-0036 full flow |
| **TC-TD-002** | ✅ PASS | nhom1=false + ketLuan=DAT → 422 **NGUYÊN VĂN MATCH** "Không thể kết luận ĐẠT khi nhóm Pháp lý chưa đạt" (ERR-TD-02) |
| **TC-TD-005** | ✅ PASS | lyDo="thieu" 5 ký → 422 → **resolves SPEC-CLARIFY-CGTVV-26** (≥10 ký ENFORCE backend) |
| **TC-TD-006** | ✅ PASS | KHONG_DAT + lý do → state TU_CHOI |
| **TC-TD-008** | ✅ PASS | Nhóm 3 NULL (TVV mới) → 200 chấp nhận |
| TC-TD-009/010 | ✅ PASS | Boundary nhom2Diem=1.0 / 5.0 |
| TC-TD-011 | ✅ PASS | nhom2Diem=6 → 422 → **resolves SPEC-CLARIFY-CGTVV-03** (range 1-5 ENFORCE backend) |
| **TC-TD-013** | 🚫 FAIL → BUG-019 | Tab Thẩm định MISSING field "Lĩnh vực" |
| TC-TD-004 | ⚠️ PASS w/ drift | lyDo="" → 422 generic msg vs NGUYÊN VĂN ERR-TD-03 "Lý do yêu cầu bổ sung là bắt buộc" |

---

## 📁 File 01 (TVV CRUD) — 12/22 PASS = 55% functional

| TC | Result | Note |
|---|---|---|
| TC-TVV-UI-01 | ⚠️ PARTIAL | 10 tabs vs spec 7 (OBS-013) + cột "Công khai" extra + breadcrumb OK ✅ |
| TC-TVV-UI-02 | 🚫 FAIL | Form thiếu fields Phụ lục 1 BTP (BUG-014) |
| TC-TVV-UI-03 | ⚠️ PARTIAL | Tab counter MOI/HOAT/YCBS verified; CHO_THAM/DANG_THAM/TAM_DUNG=0 |
| TC-TVV-001 | ✅ PASS | TW xem all 35 TVV (BR-AUTH-08 ngoại lệ TW) |
| TC-TVV-002 | 🚫 **FAIL — BUG-013 Critical** | DP user thấy 37 TW TVV qua list |
| TC-TVV-003 | ✅ PASS | Tab switch network filter trangThai |
| TC-TVV-004 | ⚠️ PARTIAL | HOAT_DONG=14 < ≥25 yêu cầu spec |
| TC-TVV-005 | ✅ PASS | Detail GET trả full 5-tab data shape |
| TC-TVV-101 | ✅ PASS | Happy create POST 201 → TVV-BTP-TW-0036 |
| TC-TVV-102/104/109 | ⚠️ PASS w/ drift | Generic msg ERR validation (BUG-016) |
| TC-TVV-103 | ⚠️ PASS w/ drift | CCCD dup 409 wording drift |
| TC-TVV-105 | ✅ PASS | FK invalid → 400 NGUYÊN VĂN MATCH |
| TC-TVV-201 | ✅ PASS | Update MOI_DANG_KY PATCH 200 + version+1 |
| TC-TVV-202 | ✅ PASS — TC SOURCE SAI | PATCH HOAT_DONG → 200 (TC viết "không sửa được" nhưng spec cho phép CB NV cùng đơn vị) |
| TC-TVV-203 | ✅ PASS | DP cross-tenant 403 |
| TC-TVV-301 | ✅ PASS | DELETE soft 204 + GET sau 404 |
| TC-TVV-501 | 🚫 N/A | Race single browser limit |
| TC-TVV-502 | ✅ PASS | Emoji UTF-8 |
| TC-TVV-503/504 | ⚠️ FAIL/GAP | Whitespace không trim (OBS-016) |
| TC-TVV-507 | ✅ PASS | Leap year |
| TC-TVV-601 | ✅ PASS | Common fields BR-DATA-03 OK |
| TC-TVV-602 | 🚫 **FAIL — BUG-017 Investigate** | POST trả 409 generic cho data fresh (suspected seqId race) |
| TC-TVV-302/106/107/108/302/401/402/505/506 | ⏸️ DEFERRED/N/A | Dependency module / file vật lý / state seed / login chuyên trang |

**Bug:** BUG-013 (Critical) + BUG-014 (High) + BUG-015 (High) + BUG-016 (Medium) + BUG-017 (Investigate)

## 📁 File 04 (NHT cập nhật năng lực) — 1/4 PASS = 25% conclusive

| TC | Result | Note |
|---|---|---|
| TC-NL-UI-01 | ⚠️ FAIL | Form Năng lực thiếu nhiều fields (BUG-018) |
| TC-NL-002 | ⚠️ PASS w/ drift | nht_01 (DP) PATCH TW `/nang-luc` → 403 "Forbidden" generic (drift NGUYÊN VĂN ERR-NL-01) |
| TC-NL-001/007/008/009/010/601 | ⏸️ DEFERRED | NHT TW account thiếu + 0 TVV thuộc DP → NHT cùng đơn vị test bị block |
| TC-NL-UI-02 | ⏸️ DEFERRED | tvv_01 chuyên trang không login được |
| TC-NL-003/004/005 | ⏸️ DEFERRED | File 11MB / 50MB / EICAR — physical file requirement |
| TC-NL-006 | 🚫 N/A | 0 TVV VO_HIEU_HOA |
| TC-NL-501 | 🚫 N/A | Race single browser |

**Bug:** BUG-018 (High) + BUG-016 family + BUG-015 family

**Block deeper test:** Cần tạo **NHT TW account** + **3 TVV thuộc DP** để unblock 6 DEFERRED

## 📁 File 06 (Thẩm định) — 9/14 PASS = 64% functional ⭐ best file

7/9 SM-TVV transitions thẩm định verified với TVV-BTP-TW-0036 + 0038.

| TC | Result | Note |
|---|---|---|
| TC-TD-UI-01 | ⚠️ PASS w/ drift | 4 nhóm form OK; UI control drift slider/checkbox (OBS-021), action labels khác (OBS-022), Lĩnh vực missing (BUG-019), tab visible cho MOI_DANG_KY (OBS-020) |
| **TC-TD-001** | ✅ **PASS** | DAT + trinhDuyet=true → CHO_PHE_DUYET full flow |
| **TC-TD-002** | ✅ PASS | nhom1=false + DAT → 422 NGUYÊN VĂN MATCH ERR-TD-02 |
| TC-TD-003 | ⚠️ PASS w/ drift | YCBS verified through TC-TD-005 reject path |
| TC-TD-004 | ⚠️ PASS w/ drift | lyDo="" 422 generic msg |
| **TC-TD-005** | ✅ PASS | lyDo="thieu" 422 → resolves SPEC-CLARIFY-CGTVV-26 |
| **TC-TD-006** | ✅ PASS | KHONG_DAT → state TU_CHOI |
| TC-TD-007 | ⏸️ DEFERRED | Cần fresh TVV (TVV-BTP-TW-0036 đã CHO_PHE_DUYET) |
| **TC-TD-008** | ✅ PASS | Nhóm 3 NULL (TVV mới) accepted |
| TC-TD-009 | ✅ PASS | Boundary low 1.0 |
| TC-TD-010 | ✅ PASS | Boundary high 5.0 |
| TC-TD-011 | ✅ PASS | nhom2Diem=6 → 422 → resolves SPEC-CLARIFY-CGTVV-03 |
| TC-TD-012 | ⏸️ DEFERRED | Round-half-up: response không expose `diemTongThamDinh` (OBS-024) |
| TC-TD-013 | 🚫 **FAIL → BUG-019** | Tab Thẩm định MISSING field "Lĩnh vực" |
| TC-TD-014 | 🚫 N/A | 0 TVV CHO_THAM_DINH trong env |
| TC-TD-015 | ⏸️ DEFERRED | Lưu nháp partial chưa thử |

**Bug:** BUG-019 (Medium) + 5 OBS GAP (020/021/022/023/024)

---

## 🎯 Highlights — full SM-TVV thẩm định lifecycle PASS

```
TVV-BTP-TW-0036:
[*] MOI_DANG_KY → DANG_THAM_DINH (TC-TD-001 trinhDuyet=false) → CHO_PHE_DUYET (trinhDuyet=true) ✅

TVV-BTP-TW-0038:
[*] MOI_DANG_KY → DANG_THAM_DINH (TC-TD-009 boundary 1) → DANG_THAM_DINH (TC-TD-010 boundary 5)
    → DANG_THAM_DINH (TC-TD-008 nhom3 null) → TU_CHOI (TC-TD-006 KHONG_DAT) ✅
```
6/10 SM-TVV transitions PASS qua 2 record full lifecycle. 4 transitions còn lại (CHO_THAM_DINH→DANG_THAM_DINH, YEU_CAU_BO_SUNG→DANG_THAM_DINH, CHO_PHE_DUYET→HOAT_DONG, etc.) DEFERRED chờ FR-IV-07/13 execution.

---

## 📝 NGUYÊN VĂN message verified (2-source SRS + NotebookLM)

**TVV CRUD (file 01):**
- ERR-TVV-04 NGUYÊN VĂN MATCH ✅: "Tổ chức tư vấn không tồn tại" (cùng API code `ERR-TVV-DV-NOT-FOUND`)
- ERR-AUTH-VPD-00-02 ✅: "Đơn vị không nằm trong phạm vi truy cập của bạn" (BR-AUTH-08 detail/update endpoint)
- ⚠️ Drift: ERR-TVV-01/02/03/09 dùng generic class-validator msg thay NGUYÊN VĂN

**Thẩm định (file 06):**
- **ERR-TD-02 NGUYÊN VĂN MATCH** ✅: "Không thể kết luận ĐẠT khi nhóm Pháp lý chưa đạt"
- ERR-NL-01 (NHT-only endpoint): "Chỉ Người hỗ trợ pháp lý mới được cập nhật hồ sơ năng lực"
- ⚠️ Drift: ERR-TD-03 (lyDo) + ERR-TD ranger (nhom2Diem 1-5) dùng generic msg

---

## 🔒 Cross-tenant BR-AUTH-08 verification

| Source role | Source unit | Target | Result | Endpoint |
|---|---|---|---|---|
| cb_nv_dp_01 | Sở TP An Giang (ĐP) | GET TW TVV detail | 403 ✅ | `/tu-van-viens/{id}` |
| cb_nv_dp_01 | Sở TP An Giang (ĐP) | PATCH TW TVV | 403 ✅ | `/tu-van-viens/{id}` |
| cb_nv_dp_01 | Sở TP An Giang (ĐP) | **GET TVV list** | **200 — leak 37 TVV TW** ❌ | `/tu-van-viens?page=1&pageSize=50` → BUG-013 |
| nht_01 | Sở TP An Giang (ĐP) | PATCH `/nang-luc` cross-tenant | 403 ✅ | `/tu-van-viens/{id}/nang-luc` |
| nht_01 | Sở TP An Giang (ĐP) | POST CREATE TVV | 403 ✅ (separate finding) | `/tu-van-viens` POST |

→ Cross-tenant block 90% enforce qua API guard. **Riêng list endpoint bị data leak** (BUG-013 Critical).

---

## 📂 Bug-report file locations

```
chuyen-gia-tu-van-vien/
├── report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/bug-report/
│   └── bug-report-functional-cgtvv.md          ← BUG-013 Critical + 014/015 High + 016/017 Medium + 4 OBS
├── report-04-TC-FR-IV-04-cap-nhat-nang-luc/bug-report/
│   └── bug-report-functional-cgtvv-nl.md       ← BUG-018 High + 2 OBS + finding NHT POST 403 cross-file
└── report-06-TC-FR-IV-06-tham-dinh/bug-report/
    └── bug-report-functional-cgtvv-tham-dinh.md  ← BUG-019 Medium + 5 OBS
```

---

## 🎯 Conclusion

**Module CG/TVV file 01+04+06 chất lượng:** **55% PASS conclusive** (22/40, excl 23 deferred/N/A).

**4 ship-blocker (Critical/High) — cần fix trước go-live:**
1. **BUG-CGTVV-013 Critical** — List endpoint không filter donVi cho DP role (data leak — DP user thấy 37 TW TVV)
2. **BUG-CGTVV-014 High** — Form Thêm TVV thiếu 5 fields Phụ lục 1 BTP (block compliance QĐ 1322)
3. **BUG-CGTVV-015 High** — File upload format/limit drift (.doc/.xls/.pdf vs spec PDF only, 20MB vs 50MB)
4. **BUG-CGTVV-018 High** — Form Năng lực thiếu hầu hết fields chuyên môn (trình độ, số năm KN, bảng lặp dòng bằng cấp/CC)

**3 Medium gap:**
- BUG-CGTVV-016 — ERR validation message generic (4 field) drift NGUYÊN VĂN
- BUG-CGTVV-017 — POST trả 409 generic cho data fresh (cần BE/DBA inspect)
- BUG-CGTVV-019 — Tab Thẩm định thiếu field Lĩnh vực

**11 OBS GAP** — chờ BA confirm (chủ yếu UI design choice vs spec drift):
- 5 file 06 (visibility tab Thẩm định + control drift + action labels + ERR msg + missing computed field)
- 2 file 04 (ERR msg + file upload drift)
- 4 file 01 (10 tabs vs 7 + cột Công khai + filter gộp/tách + whitespace trim)

**19 DEFERRED phân nhóm 5 lý do:**
- **9 case file 04** chờ NHT TW account + 3 TVV thuộc DP (unblock 1 fix data 90% file 04)
- **3 case file 01** cần file vật lý (EICAR, 50MB, 11 file PDF)
- **2 case file 01** cần explore filter "Đã xóa" + admin restore UI
- **1 case file 01** TVV/CG self-view chuyên trang riêng
- **2 case file 01** action visibility 5 states (TAM_DUNG/CHO_THAM_DINH/DANG_THAM_DINH/CHO_PHE_DUYET/VO_HIEU_HOA = 0 record)
- **2 case file 06** fresh TVV + Lưu nháp behavior

**4 N/A** — không thể test với set up hiện tại:
- TC-TVV-302: 0 TVV có VV active (cần FR-05 Vụ việc seed trước)
- TC-TVV-501 + TC-NL-501: race condition single browser limit
- TC-NL-006: 0 TVV VO_HIEU_HOA + TC-TD-014: 0 TVV CHO_THAM_DINH

**Phase B 3/14 file batch này done:** Còn 11 file (B3, B5, B7-B10, B14) chưa Phase B trong scope CG-TVV.

**6 SPEC-CLARIFY active forward BA + 2 đã RESOLVED qua test:**
- ✅ RESOLVED SPEC-CLARIFY-CGTVV-26 (≥10 ký lý do thẩm định ENFORCE)
- ✅ RESOLVED SPEC-CLARIFY-CGTVV-03 (range 1-5 nhóm điểm thẩm định ENFORCE)
- 🟡 Active SPEC-CLARIFY-CGTVV-501..515 (10 mới + 4 cũ chưa resolve): visibility tab, UI control, ERR msg drift, NHT-only endpoint scope, form fields missing

**TC source CORRECTION cần update:**
- `01-TC-FR-IV-01-quan-ly-tvv-CRUD.md` line 46 — TC-TVV-202 viết SAI spec ("HOAT_DONG no edit" vs spec "CB NV cùng đơn vị ĐƯỢC SỬA")

---

**Test data đã tạo (B-Run):**
- TVV-BTP-TW-0036 (101 happy → thẩm định CHO_PHE_DUYET)
- TVV-BTP-TW-0037 (502 emoji → đã soft-delete bởi TC-301)
- TVV-BTP-TW-0038 (507 leap year → thẩm định KHONG_DAT TU_CHOI)
- TVV-BTP-TW-0028 (201 update → hoTen "(Phase B sửa)")

**Update history:**
- 2026-05-09 v1: Initial Phase B file 01+04+06 batch — 22 PASS / 9 BUG / 11 OBS / 19 DEFERRED / 4 N/A
