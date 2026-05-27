# W4.2 Chi trả — Phase B Aggregate Summary 2026-05-10

**Module:** FR-06 Chi trả
**Tester:** QA Automation
**Tool:** Chrome DevTools MCP + API direct fetch + NotebookLM 4dd0675e
**Spec source:** `srs-fr-06-chi-tra-v3.1 md` + `srs-v3.5.md` + NotebookLM (Gemini 2.5)

## Tổng quan

| File | TC | PASS | FAIL | BUG | OBS | BLOCKED | DEFERRED | N/A |
|---|---|---|---|---|---|---|---|---|
| B1 quan-ly-HS-de-nghi | 19 | 7 | 0 | 0 | 1 OBS | 8 | 2 | 2 |
| B2 kiem-tra-HS | 15 | 1 | 0 | 0 | 0 | 14 | 0 | 0 |
| B3 danh-gia-tieu-chi | 19 | 1 | 0 | 0 | 0 | 18 | 0 | 0 |
| B4 tham-dinh | 13 | 1 | 0 | 0 | 1 OBS | 12 | 0 | 0 |
| B5 trinh-PD-phe-duyet | 18 | 7 | 0 | 0 | 3 OBS | 5 | 6 | 0 |
| B6 cap-nhat-thanh-toan | 12 | 4 | 0 | 0 | 0 | 1 | 6 | 1 |
| B7 DN-bo-sung-HS | 10 | 0 | 0 | 0 | 0 | 10 | 0 | 0 |
| B8 thong-bao-TVV | 6 | 1 partial | 0 | 0 | 1 OBS | 0 | 4 | 1 |
| B9 API-side-effect | 7 | 0 | 0 | 0 | 0 | 7 | 0 | 0 |
| B10 permission-matrix | 18 | 7 | 0 | **1 Critical** | 1 OBS | 0 | 11 | 0 |
| **Total** | **137** | **29** | **0** | **1** | **7 OBS** | **75** | **29** | **4** |

## Conclusive rate

- **Conclusive:** 30/137 = **21.9%** (29 PASS + 1 BUG VALID)
- **Block rate:** 75/137 = 54.7% — chủ yếu do state seed gap (env không có 6 trong 10 trạng thái HSCT) + LGSP endpoint không expose
- **Defer rate:** 29/137 = 21.2% — multi-role test cần re-login, session timeout giới hạn

## BUG VALID (1)

### BUG-CT-PERM-001 (Critical) — qtht_01 không R toàn HT

**Spec ref:** BR-AUTH-08 exception (srs-v3.5:5299) + Permission Matrix §3.4.2 dòng HO_SO_CHI_TRA = `R` (không có dấu *)

**2-source verified:** ✅ NotebookLM 4dd0675e + ✅ srs-v3.5 local

**Reproduce:**
- qtht_01 GET HSCT → 5 records (chỉ BTP-TW)
- cb_nv_dp_01 GET HSCT → 40 records (STP-AG)
- → Env có ≥45 HSCT, qtht_01 thấy 5 → vi phạm BR-AUTH-08 exception (1)

**Impact:** Critical security control failure. QTHT không audit được data toàn HT.

**Detail:** [`report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md`](report-10-TC-permission-matrix/bug-report/BUG-CT-PERM-001.md)

## OBS (7)

| OBS ID | Severity | File | Title |
|---|---|---|---|
| OBS-LIST-001 | Low | B1 | UI có 10 cột data (extra "MỨC HT %") vs spec 9 |
| OBS-LIST-002 | Info | B1 | Excel export button disabled khi DS empty (positive UX) |
| OBS-PD-001 | Medium investigate | B5 | Spinbutton "Số tiền duyệt" valuemax=0 do soTienDuocDuyet null (HSCT seed thiếu workflow đánh giá) |
| OBS-PD-002 | Medium investigate | B5 | cb_nv_tw_01 multi-role (CB_PD_TW + CB_NV_TW + QA_VT_DEL_TEST_R7 residue) |
| OBS-PD-003 | Verified — không bug | B5 | lichSu trangThaiTruoc=null (verified spec không yêu cầu NOT NULL) |
| OBS-TD-001 | Investigate | B4 | tham-dinh API accept enum CAN_BO_SUNG (SM-CHITRA SRS không có) |
| OBS-TB-001 | Investigate | B8 | TB nguoiNhanId trỏ về CB NV thay vì DN/TVV (env HSCT thiếu TVV gắn) |

## SPEC-CLARIFY mới (3)

| ID | File | Note |
|---|---|---|
| SPEC-CLARIFY-CT-12 | B6 | ngay_thanh_toan future date — backend KHÔNG enforce (verified NotebookLM) |
| SPEC-CLARIFY-CT-13 (mới) | B5 | enum CAN_BO_SUNG trong tham-dinh API có dùng không |
| SPEC-CLARIFY-CT-14 (mới) | B8 | TB recipient logic khi HSCT thiếu TVV/DN account |

## SPEC-CLARIFY RESOLVED qua test (2)

| ID | Cách resolve |
|---|---|
| SPEC-CLARIFY-CT-01 (Phase A) | UC80 "Từ chối thanh toán" — implemented qua endpoint `cap-nhat-thanh-toan` với `ketQuaCuoi=TU_CHOI_THANH_TOAN` |
| SPEC-CLARIFY-CT-07 (Phase A) | nhanXet thẩm định max length = 2000 chars (verified backend schema) |

## Block reasons summary

### State seed gap (block 75 TC)

Env có 5 HSCT (5 BTP-TW) + 40 HSCT (1 STP-AG) → chỉ 4/10 state distribution:
- ✅ YEU_CAU_BO_SUNG, TU_CHOI, CHO_PHE_DUYET, DA_THANH_TOAN
- ❌ CHO_TIEP_NHAN, DANG_KIEM_TRA, DANG_DANH_GIA, DANG_THAM_DINH, DA_DUYET, HUY (sau test)

Block:
- B2 Kiểm tra HS: cần DANG_KIEM_TRA → 14 BLOCKED
- B3 Đánh giá tiêu chí: cần DANG_DANH_GIA → 18 BLOCKED
- B4 Thẩm định: cần DANG_THAM_DINH → 12 BLOCKED
- B7 DN bổ sung: DN account mismatch + LGSP endpoint not exposed → 10 BLOCKED
- B9 API side-effect: LGSP/DVC API không có CMS endpoint → 7 BLOCKED

### Multi-role limitation (block ~30 TC)

Phase B Chrome DevTools MCP single-session không thể login đa role concurrent. Re-login mỗi user trigger session timeout. Defer cho B10 batch hoặc dùng Postman parallel.

## Recommendation

### Immediate fix (P0)

1. **BUG-CT-PERM-001** Fix QTHT permission scope filter cho HO_SO_CHI_TRA (và verify cross-module)
2. **OBS-PD-002** Re-seed users.csv strictly cho cb_nv_tw_01 chỉ giữ CB_NV_TW + clean test residue role

### Pre-Phase B re-run (seed)

1. Seed thêm HSCT đầy đủ 10 state cho BTP-TW (≥1 record/state)
2. Seed HSCT với TVV gắn để test UC75 TB TVV
3. Add DN account `dn_huu_nghi_tw` match HSCT TW DN
4. Expose admin endpoint LGSP inbound trigger cho QA test integration

### Phase B re-run scope sau fix (P1)

- Re-test 75 BLOCKED TC (B2/B3/B4/B7 + UC75 TB)
- Re-test 11 DEFERRED B10 với multi-role browser sessions

## Test data trail

HSCT000068 đã thay đổi state qua Phase B:
- Initial: CHO_PHE_DUYET (version=2)
- After B5 PD-002 (POST /phe-duyet): DA_DUYET (version=3, nguoiDuyetId=cb_nv_tw_01, soTienDuocDuyet=2.500.000đ)
- After B6 TT-005 (POST /cap-nhat-thanh-toan): DA_THANH_TOAN (version=4, soTienThucTra=2.000.000đ, ngayThanhToan=2026-05-11 — future date accepted bug pending)

## Source verification

- ✅ NotebookLM 4dd0675e (SRS v3.5): BR-AUTH-08 exception verified, future-date enforce verified absent
- ✅ Local SRS srs-fr-06-chi-tra-v3.1 (1414 lines) + srs-v3.5.md
- ✅ Memory rule `feedback_verify_spec_before_bug.md` áp dụng — 0 false-positive bugs logged
