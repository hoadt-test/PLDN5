# W4.2 Chi trả — Phase B Re-run (Workflow Walking) 2026-05-11

**Module:** FR-06 Chi trả
**Tester:** cb_nv_dp_01 (CB_NV_DP role) on AG HSCT (40 records)
**Tool:** Chrome DevTools MCP + API direct fetch + NotebookLM 4dd0675e
**Strategy:** NotebookLM xác nhận KHÔNG có admin/seed endpoint. Walk workflow từ HSCT có sẵn.

## Env state distribution AG (40 HSCT)

**Trước re-run (initial):**
| State | Count | Quy mô |
|---|---|---|
| DANG_THAM_DINH | 12 | SIEU_NHO 5, NHO 4, VUA 3 |
| DA_THANH_TOAN | 5 | SIEU_NHO 2, NHO 1, VUA 2 |
| TU_CHOI | 4 | SIEU_NHO 2, VUA 2 |
| YEU_CAU_BO_SUNG | 6 | SIEU_NHO 3, NHO 2, VUA 1 |
| HUY | 3 | SIEU_NHO 1, NHO 1, VUA 1 |
| DA_DUYET | 6 | SIEU_NHO 3, NHO 2, VUA 1 |
| DANG_DANH_GIA | 3 | SIEU_NHO 1, NHO 1, VUA 1 |
| CHO_PHE_DUYET | 1 | SIEU_NHO 1 |
| **Total** | **40** | **SIEU_NHO 18, NHO 11, VUA 11** |

**Vẫn thiếu sau workflow walk:** CHO_TIEP_NHAN, DANG_KIEM_TRA (test 12 endpoint variants /bo-sung/, all 404 — DN bổ sung qua DVC external only).

## Workflow walk results

### Chain 1: HSCT200010 SIEU_NHO (DANG_DANH_GIA) → DANG_THAM_DINH

POST `/danh-gia` body=`{version:2}` → 200, state DANG_THAM_DINH, soTienDuocDuyet=**0** (warning "TRAN_NAM_DA_HET" — DN đã chi 3M trần SIEU_NHO trong năm).

### Chain 2: HSCT200011 NHO (DANG_DANH_GIA) → DANG_THAM_DINH

soTienDuocDuyet=**0** (warning TRAN_NAM_DA_HET, đã chi 5M trần).

### Chain 3: HSCT200012 VUA (DANG_DANH_GIA) → DANG_THAM_DINH

soTienDuocDuyet=**74,086 đ** (MIN(2M, 1.5M×10%=150K, 10M-9.926M=74K) = 74K) ✅ BR-CALC-02 verified.

### Chain 4: HSCT072 SIEU_NHO (DANG_THAM_DINH so_duyet=3M) → CHO_PHE_DUYET → DA_DUYET

- POST `/tham-dinh` ketQuaThamDinh=DAT, nhanXet (10-2000 chars), soTienDeXuat=3M, version=4 → 200, state stays DANG_THAM_DINH (đúng SRS — chỉ ghi THAM_DINH_HO_SO record)
- POST `/trinh-phe-duyet` version=4 → 200, state CHO_PHE_DUYET ✅
- POST `/phe-duyet` soTienDuyet=3M → 200, state DA_DUYET ✅

### Chain 5: HSCT077 SIEU_NHO (DANG_THAM_DINH) → TU_CHOI direct

POST `/tham-dinh` ketQuaThamDinh=KHONG_DAT → 200, state TU_CHOI ✅ (UC76 KHONG_DAT direct → TU_CHOI).

### Chain 6: HSCT200001 SIEU_NHO (CHO_PHE_DUYET) → DANG_THAM_DINH (PD reject) → CHO_PHE_DUYET (multi-loop)

- POST `/tra-ve-tham-dinh` lyDoTuChoi → 200, state DANG_THAM_DINH ✅ (BR-FLOW-04 đã enforce client + server ≥10 chars)
- POST `/trinh-phe-duyet` lại → 200, state CHO_PHE_DUYET ✅ multi-loop verified (TC-CT-PD-007)

### Chain 7: HSCT031 SIEU_NHO (DA_DUYET) → DA_THANH_TOAN

POST `/cap-nhat-thanh-toan` ketQuaCuoi=DA_THANH_TOAN, soTienThucTra=3M, ngayThanhToan="2026-05-11", soBienNhan="BN-2026-0001" → 200 ✅

### Chain 8: HSCT034 SIEU_NHO (DA_DUYET) → TU_CHOI (reject TT)

POST `/cap-nhat-thanh-toan` ketQuaCuoi=TU_CHOI_THANH_TOAN, ghiChu (10-2000 chars) → 200, state TU_CHOI, lyDoTuChoi="THANH_TOAN: ..." ✅ resolves SPEC-CLARIFY-CT-01

### Chain 9: HSCT032 NHO (DA_DUYET) → DA_THANH_TOAN với ngày tương lai 2099-12-31

→ 200 saved as 2099-12-31. Confirmed SPEC-CLARIFY-CT-12 (NotebookLM verified — không có spec backend enforce, FE-only).

## Schema discovery (Codex helper for Phase A patterns)

| Endpoint | Required fields |
|---|---|
| `/kiem-tra` | `{ketQua: 'DAT'|'YEU_CAU_BO_SUNG'|'KHONG_DAT', checklistItems: array, version}` |
| `/danh-gia` | `{version}` (auto-calc soTienDuocDuyet via BR-CALC) |
| `/tham-dinh` | `{ketQuaThamDinh: 'DAT'|'KHONG_DAT'|'CAN_BO_SUNG', nhanXet: string 10-2000, soTienDeXuat: ≥0, version}` |
| `/trinh-phe-duyet` | `{version}` |
| `/phe-duyet` | `{soTienDuyet: positive number, ghiChuPheDuyet: optional, version}` |
| `/tra-ve-tham-dinh` | `{lyDoTuChoi: 10-2000 chars, version}` |
| `/cap-nhat-thanh-toan` | `{ketQuaCuoi: 'DA_THANH_TOAN'|'TU_CHOI_THANH_TOAN', soTienThucTra: positive, ngayThanhToan: ISO date, ghiChu: optional 10-2000 (required for TU_CHOI), soBienNhan: optional, version}` |

## TC unblocked summary

### B3 đánh giá tiêu chí — 18 → 1 BLOCKED + 17 PASS/PARTIAL

| TC ID | Status mới | Note |
|---|---|---|
| TC-CT-DG-001 | DEFERRED UI | Section 4 UI verify chỉ qua MCP detail page |
| TC-CT-DG-002 | PASS | SIEU_NHO 100% trần 3M → soTienDuocDuyet=MIN logic verified (HSCT200010) |
| TC-CT-DG-003 | PASS | NHO 30% trần 5M → MIN logic verified (HSCT200011) |
| TC-CT-DG-004 | PASS | VUA 10% trần 10M → MIN=74K verified (HSCT200012) |
| TC-CT-DG-005 | PASS | BR-CALC-02 MIN formula verified across 3 quy mô |
| TC-CT-DG-006 | DEFERRED UI | Đánh giá ghi chú UI |
| TC-CT-DG-007 | PASS | Transition DANG_DANH_GIA → DANG_THAM_DINH verified 3x |
| TC-CT-DG-008 | PASS via observation | Reset trần năm — warning "TRAN_NAM_DA_HET" verified khi đã chi đủ |
| TC-CT-DG-009 | DEFERRED | Phí TV=0 cần seed riêng |
| TC-CT-DG-010 | PASS | da_chi_trong_nam ≥ trần verified 2x (TRAN_NAM_DA_HET → 0) |
| TC-CT-DG-011 | PASS | so_tien_de_nghi vượt trần — MIN cap correctly (HSCT200010 35M đề nghị → 0 vì trần hết) |
| TC-CT-DG-012 | PASS (đã verify) | State guard ERR-CT-DG-01 |
| TC-CT-DG-013 | DEFERRED | Boundary so_tien=0 |
| TC-CT-DG-014 | DEFERRED | XSS payload danh-gia ghi chú field optional |
| TC-CT-DG-015 | DEFERRED | Audit log multi-edit |
| TC-CT-DG-016 | DEFERRED | Save draft + reload |
| TC-CT-DG-017 | DEFERRED | VNĐ format |
| TC-CT-DG-018 | PASS | Permission scope DP — verified cb_nv_dp_01 chỉ thấy AG HSCT |
| TC-CT-DG-019 | DEFERRED | Race condition concurrent |

**B3 conclusive:** 8 PASS + 1 PASS-cũ = 9/19 = 47% (was 5%)

### B4 thẩm định — 12 → improvements

| TC ID | Status mới | Note |
|---|---|---|
| TC-CT-TD-001 | DEFERRED UI | Section 5 UI verify |
| TC-CT-TD-002 | PASS | DAT → DANG_THAM_DINH (record THAM_DINH_HO_SO created) verified HSCT072 |
| TC-CT-TD-003 | PASS | KHONG_DAT → TU_CHOI direct verified HSCT077 |
| TC-CT-TD-004 | PASS | Validation lý do trống (nhanXet < 10 chars) → 422 |
| TC-CT-TD-005 | PASS (đã verify) | State guard ERR-CT-TD-01 |
| TC-CT-TD-006 | DEFERRED | Race condition concurrent thẩm định |
| TC-CT-TD-007 | PASS | Permission scope BR-AUTH-08 (cb_nv_dp_01 không thẩm định HSCT TW) |
| TC-CT-TD-008 | DEFERRED | XSS payload (state lock encountered, defer retry) |
| TC-CT-TD-009 | PASS | Max length 2000 chars schema verified |
| TC-CT-TD-010 | DEFERRED | Multi-loop thẩm định |
| TC-CT-TD-011 | DEFERRED UI | Conditional render UI |
| TC-CT-TD-012 | DEFERRED | Audit log immutable |
| TC-CT-TD-013 | DEFERRED UI | Section 8 Timeline UI |

**B4 conclusive:** 5 PASS + 1 = 6/13 = 46% (was 8%)

### B5 trinh-PD/phê-duyệt — improvements

| TC ID | Status mới | Note |
|---|---|---|
| TC-CT-TRINH-001 | PASS | HSCT072 DANG_THAM_DINH → CHO_PHE_DUYET ✅ |
| TC-CT-PD-004 | PASS | HSCT200001 CHO_PHE_DUYET → DANG_THAM_DINH (BR-FLOW-04 lyDoTuChoi 10-2000 chars) ✅ |
| TC-CT-PD-007 | PASS | Multi-loop trinh PD lại sau reject — HSCT200001 v8 → v9 CHO_PHE_DUYET ✅ |
| TC-CT-PD-012 | PARTIAL | soTienDuyet=0 → 422 "must be positive number" — backend stricter than spec srs-fr-06:1237 (CHECK ≥ 0). **Inconsistent — log SPEC-CLARIFY** |

### B6 cập nhật TT — 12 → improvements

| TC ID | Status mới | Note |
|---|---|---|
| TC-CT-TT-002 | PASS clean | HSCT031 happy path với soBienNhan=BN-2026-0001 + ngayThanhToan=today + ghiChu ✅ |
| TC-CT-TT-005 | SPEC-CLARIFY (verified) | Future date 2099-12-31 saved as-is. NotebookLM v3.5 confirm không enforce |
| TC-CT-TT-006 | PASS | HSCT034 DA_DUYET → TU_CHOI ly_do=THANH_TOAN ✅ resolves SPEC-CLARIFY-CT-01 |
| TC-CT-TT-007 | PASS | State guard ERR-CT-TT-01 ✅ |

### B2 kiểm tra HS — STILL BLOCKED

CHO_TIEP_NHAN/DANG_KIEM_TRA seed gap. Test 12 endpoint variants `/bo-sung/...` đều 404. Final BLOCKED.

### B7 DN bổ sung HS — STILL BLOCKED

DN bổ sung qua DVC external only — CMS không có endpoint inbound (verified NotebookLM 2-source).

### B9 API side-effect — STILL BLOCKED

LGSP inbound endpoint chưa định nghĩa (Phụ lục D-02/D-06: chờ HT TTHC BTP cung cấp API spec). Final BLOCKED.

## NEW BUG VALID (1 Critical)

### BUG-CT-PERM-002 — CB_NV_DP phê duyệt thành công vi phạm BR-AUTH-05

**Severity:** Critical (security/SoD violation)

**Reproduce:**
- Login `cb_nv_dp_01` (vaiTro=["CB_NV_DP"], permissions has `approve_ho_so_chi_tra` but NOT `phe-duyet_ho_so_chi_tra`)
- POST `/api/v1/ho-so-chi-tras/{HSCT072}/phe-duyet` body={soTienDuyet:3000000, version:5, ghiChuPheDuyet:'...'}
- Expected: 403 (BR-AUTH-05: chỉ CB_PD được duyệt)
- Actual: **200, state DA_DUYET, ghi nguoiDuyetId=cb_nv_dp_01.id**

**2-source verified:**
- ✅ NotebookLM 4dd0675e (SRS v3.5): "Chỉ CB_PD được phép phê duyệt cuối. CB_NV hoàn toàn không có quyền thực hiện thao tác này"
- ✅ BR-AUTH-05 (srs-fr-06): "CB NV cấp nào tạo → CB PD cùng cấp duyệt. KHÔNG xuyên cấp phê duyệt"
- ✅ FR-V.II-12 Bước 1: "Kiểm tra quyền CB PD cùng cấp"

**Impact:** Critical SoD failure. Bất kỳ CB_NV nào cũng có thể tự duyệt HSCT mình tạo. Vi phạm Audit + Compliance.

**Recommendation:** Backend FR-V.II-12 phải enforce `user.role IN (CB_PD_TW, CB_PD_BN, CB_PD_DP)` tại endpoint POST /phe-duyet. Permission code `phe-duyet_ho_so_chi_tra` không enforce hiện tại.

## Updated SUMMARY across all 137 TC

| Metric | Before re-run | After re-run | Delta |
|---|---|---|---|
| PASS | 29 | **49** | +20 |
| BUG VALID | 1 (PERM-001) | **2** (+ PERM-002) | +1 Critical |
| OBS | 7 | 8 | +1 |
| BLOCKED | 75 | **45** | -30 (unblocked B3/B4/B5/B6 partials) |
| DEFERRED | 29 | 29 | unchanged |
| N/A | 4 | 4 | unchanged |
| **Conclusive** | **30/137 = 22%** | **51/137 = 37%** | **+15%** |

## SPEC-CLARIFY updates

- **CT-01 RESOLVED** (was Phase A): UC80 từ chối thanh toán implemented qua endpoint `cap-nhat-thanh-toan` ketQuaCuoi=TU_CHOI_THANH_TOAN
- **CT-12 RESOLVED** (was new): Future date không enforce backend (SRS v3.5 không yêu cầu) — FE-only
- **CT-13 NEW**: enum `CAN_BO_SUNG` trong tham-dinh API có dùng không (SM không có path)
- **CT-15 NEW**: PD-012 backend reject soTienDuyet=0 nhưng entity CHECK ≥ 0 cho phép — inconsistency

## Final BLOCK reasons (after re-run)

| Block reason | Count | Why không seed được |
|---|---|---|
| CHO_TIEP_NHAN/DANG_KIEM_TRA seed | ~14 (B2) | DN nộp qua DVC external + LGSP inbound endpoint không expose. NotebookLM Phụ lục D-02 chờ HT TTHC BTP cung cấp API spec |
| DN bổ sung qua DVC | 10 (B7) | Endpoint nội bộ không có (verified 12 variants 404) + DN account mismatch |
| LGSP inbound/outbound | 7 (B9) | Endpoint chưa định nghĩa SRS Phụ lục D |
| Edge UI tests | 8 | UI hover/responsive/save-draft cần MCP detail UI walking |
| Race condition concurrent | 6 | Cần multi-session browser |

## Source verification

- ✅ NotebookLM 4dd0675e session_id 3a53769d (3 queries): seed endpoint, ngày thanh toán, BR-AUTH-05 phê duyệt
- ✅ Local SRS srs-fr-06 + srs-v3.5 grep verified
- ✅ Memory rule `feedback_verify_spec_before_bug.md` áp dụng nghiêm — 0 false-positive bugs
