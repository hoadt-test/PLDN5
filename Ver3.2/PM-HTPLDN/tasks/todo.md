# TODO — QA HTPLDN Round 7 (apply SRS update 2026-05-05)

**App:** http://103.172.236.130:3000/ · **MailHog:** http://103.172.236.130:8025  
**Plan:** [plan.md](plan.md) v2.6.5 · **Plan trigger:** [plan-r7-trigger.md](plan-r7-trigger.md) · **Spec data:** [seed-fixture.yaml v2.7.2](../input/data/seed-fixture.yaml)  
**R6 frozen:** [_archive/round6-frozen-2026-05-06.md](_archive/round6-frozen-2026-05-06.md) (74 task, ref lịch sử)  
**Spec sync chi tiết R7:** [session-handoff-r7-spec-sync.md](session-handoff-r7-spec-sync.md)  
**Today:** 2026-05-06

**Trạng thái icon:** 🟢 sẵn sàng · 🔵 đang làm · ✅ xong · ⚠️ partial · 🚫 block · ⏳ chờ upstream  
**Tag kế thừa R6:** 🔄 KEPT (spec không đổi, re-seed/re-test) · ✏️ MODIFIED (spec đổi) · 🆕 NEW (feature SRS update)

---

## Tổng hợp Round 7

| Phase | Việc | Tổng | 🟢 | 🔵 | ✅ | ⚠️ | 🚫 | ⏳ |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 0 | Pre-test (verify deploy + bug gap + fixture + spec review) | 7 | - | - | 5 | 2 | - | - |
| 1 | Re-seed Tier 0 (DM/đơn vị/SLA/MPH/ngày lễ) | 6 | - | - | 3 | 3 | - | - |
| 2 | Re-seed Tier 1 (TC TV/DN/TVV/CG/NHT/account) | 8 | - | - | 6 | - | 1 | 1 |
| 3 | Re-seed Tier 2 (transactional entry state) +**2 sub-task FR-02 v3.5** (R7.3.1.MoB + R7.3.1.TVN) | 17 | 1 | - | 6 | 3 | 4 | 3 |
| 4 | Workflow E2E (Trụ A/B/C/D) +**2 task FR-05 v3.5** (R7.4.A3-PUBLIC + R7.4.A3-DN-BS) | 20 | 2 | - | - | 1 | - | 17 |
| 5 | Verification (KPI/cross/SLA/audit) | 5 | 2 | - | - | 1 | - | 2 |
| 6 | Workflow đầu ra hậu kỳ (Chi trả/TVN/CT) | 5 | 1 | - | - | - | 1 | 3 |
| 7 | Functional 17 module + 2 NEW + **4 sub-task FR-06 v3.5** | 28 | 8 | - | 2 | - | 2 | 16 |
| 8 | Cross-cutting + Profile + Permission | 5 | 5 | - | - | - | - | - |
| Trụ E | Monitor unblock | 4 | 3 | - | - | - | - | 1 |
| **Tổng** | | **105** | **22** | **0** | **22** | **10** | **8** | **43** |

---

## Mục lục theo Module (click ID để jump)

| Module | Tasks |
|---|---|
| **Pre-test** | ✅ [R7.0.1](#r7-0-1) deploy · ⚠️ [R7.0.2](#r7-0-2) bug-deploy · ✅ [R7.0.3](#r7-0-3) fixture · ✅ [R7.0.4](#r7-0-4) login · ⚠️ [R7.0.6](#r7-0-6) UI-audit · ✅ [R7.0.7](#r7-0-7) SRS-FR10-review |
| **TVV** | ⏳ [R7.2.5](#r7-2-5) seed · ⏳ [R7.4.A1](#r7-4-a1) workflow · ⏳ [R7.4.A1.5](#r7-4-a1-5) PC · ⏳ [R7.4.A2](#r7-4-a2) tiếp-nhận · ⏳ [R7.7.2](#r7-7-2) functional |
| **CG** | ✅ [R7.2.6](#r7-2-6) seed · ⚠️ [R7.4.A1-CG](#r7-4-a1-cg) advance · ⏳ [R7.7.2](#r7-7-2) functional (chung TVV) |
| **NHT** 🆕 | ✅ [R7.2.7](#r7-2-7) seed (auto-tạo TK qua FR-VIII-15) · ⏳ [R7.7.4.5](#r7-7-4-5) functional |
| **TC TV** 🆕 | ✅ [R7.2.2](#r7-2-2) seed · ✅ [R7.2.3](#r7-2-3) phê-duyệt · ⏳ [R7.7.4.6](#r7-7-4-6) functional |
| **DN** | ✅ [R7.2.4](#r7-2-4) seed · ✅ [R7.3.4](#r7-3-4) HSPL 10/10 · ✅ [R7.5.2](#r7-5-2) cross-module · ✅ [R7.7.4](#r7-7-4) functional 11/14 v3.5 |
| **Hỏi đáp** ✏️ v3.5 | ✅ [R7.3.1](#r7-3-1) seed · ⏳ [R7.4.A4](#r7-4-a4) workflow 11 paths · ⏳ [R7.7.1](#r7-7-1) functional 60 TC v3.5 · ✅ [R7.3.1.MoB](#r7-3-1-mob) seed Mẫu Mô hình B (UI Tab Mẫu phản hồi) 🆕 · 🟢 [R7.3.1.TVN](#r7-3-1-tvn) seed TVN ESCALATE (UI FR-13) 🆕 |
| **Vụ việc** ✏️ | ✅ [R7.3.2](#r7-3-2) seed (re-seed 2026-05-07) · 🚫 [R7.4.A3](#r7-4-a3) workflow base (BUG-VV-A3-003 Critical) · 🚫 [R7.4.A3-PUBLIC](#r7-4-a3-public) công khai 🆕 · 🚫 [R7.4.A3-DN-BS](#r7-4-a3-dn-bs) DN bổ sung HS 🆕 · ⚠️ [R7.7.3](#r7-7-3) functional 72 TC (~30-40% TC block) · 🚫 [R7.7.3-PRIVACY](#r7-7-3-privacy) 2 TC P0 Critical 🆕 |
| **TVCS** | ✅ [R7.3.3](#r7-3-3) seed · ⏳ [R7.4.A5](#r7-4-a5) workflow · ⏳ [R7.7.5](#r7-7-5) functional |
| **HĐ TV** ✏️ | ⏳ [R7.3.14](#r7-3-14) seed · ⏳ [R7.7.14](#r7-7-14) functional · 🟢 [R7.E1](#r7-e1) monitor |
| **KH năm** 🆕 | ⏳ [R7.3.5](#r7-3-5) seed · ⏳ [R7.4.B0](#r7-4-b0) workflow |
| **CTĐT** | 🚫 [R7.3.6](#r7-3-6) seed · ⏳ [R7.4.B1](#r7-4-b1) workflow |
| **Khóa học** | ⏳ [R7.3.15](#r7-3-15) seed · ⏳ [R7.4.B7](#r7-4-b7) workflow · ⏳ [R7.4.B11](#r7-4-b11) phê-duyệt · ⏳ [R7.7.6](#r7-7-6) functional |
| **NHCH** | ✅ [R7.3.8](#r7-3-8) seed · ⏳ [R7.4.B5b](#r7-4-b5b) publish |
| **ĐKT** 🆕 | 🚫 [R7.3.9](#r7-3-9) seed · ⏳ [R7.4.B10](#r7-4-b10) workflow |
| **Bài giảng** | ⚠️ [R7.3.10](#r7-3-10) seed |
| **Giảng viên** | ✅ [R7.3.11](#r7-3-11) seed |
| **Học viên** 🆕 | 🚫 [R7.3.12](#r7-3-12) seed |
| **Lịch học** 🆕 | 🚫 [R7.3.13](#r7-3-13) seed · ⏳ [R7.4.B12](#r7-4-b12) workflow |
| **Biểu mẫu** ✏️ | ✅ [R7.3.7](#r7-3-7) seed · 🟢 [R7.4.C1](#r7-4-c1) workflow · 🟢 [R7.7.10](#r7-7-10) functional |
| **Đánh giá Hiệu quả HTPL** ✏️ | ✅ [R7.4.D1](#r7-4-d1) tạo · ⚠️ [R7.4.D2](#r7-4-d2) workflow · ⏳ [R7.4.D2a](#r7-4-d2a) HUY 🆕 · ⏳ [R7.4.D2b](#r7-4-d2b) FR-VI-10 🆕 · ⏳ [R7.7.9](#r7-7-9) functional 46 TC |
| **Kho QA** | ⏳ [R7.4.D3](#r7-4-d3) tạo |
| **Chi trả** ✏️ v3.5 | ⚠️ [R7.6.1](#r7-6-1) workflow 9/14 · ⚠️ [R7.7.12](#r7-7-12) functional 22/22 · ⚠️ [R7.7.12.1](#r7-7-12-1) smoke IMPACT 🆕 · 🚫 [R7.7.12.2](#r7-7-12-2) FR-V.II-14 🆕 · ⚠️ [R7.7.12.3](#r7-7-12-3) CB PD trả về 🆕 single OK · ⚠️ [R7.7.12.4](#r7-7-12-4) UI Việt 🆕 · ⚠️ [R7.E3](#r7-e3) monitor 78/100
| **TV nhanh** | ⏳ [R7.6.2](#r7-6-2) tay · ⏳ [R7.6.3](#r7-6-3) PUBLIC · ⏳ [R7.7.11](#r7-7-11) functional · ⏳ [R7.E4](#r7-e4) monitor |
| **CT HTPLDN** | 🟢 [R7.6.4](#r7-6-4) GĐ1 · ⏳ [R7.6.5](#r7-6-5) GĐ2 · ⏳ [R7.7.15](#r7-7-15) functional · 🟢 [R7.E2](#r7-e2) monitor |
| **QTHT — Tier 0 seed** | ✅ [R7.0.5](#r7-0-5) button · ✅ [R7.1.1](#r7-1-1) LV · ⚠️ [R7.1.2](#r7-1-2) Loại-DN · ✅ [R7.1.3](#r7-1-3) Đơn-vị · ✅ [R7.1.4](#r7-1-4) SLA · ⚠️ [R7.1.5](#r7-1-5) Ngày-lễ 5/5 · ⚠️ [R7.1.6](#r7-1-6) 9-DM 8/9 |
| **QTHT — Tier 1 + Functional** | 🚫 [R7.2.1](#r7-2-1) MPH · ✅ [R7.2.9](#r7-2-9) mail-kích-hoạt · ✅ [R7.7.8](#r7-7-8) DM-CRUD 24/25 · ⚠️ [R7.7.8a](#r7-7-8a) TK-SM 5+1/6 · 🟢 [R7.7.8b](#r7-7-8b) Self-reg-DN · 🟢 [R7.7.8c](#r7-7-8c) reset-MK · ⚠️ [R7.7.8d](#r7-7-8d) Audit-log 5/7 · ⚠️ [R7.7.8e](#r7-7-8e) Vai-trò 7/11 |
| **Dashboard** | ⏳ [R7.5.1](#r7-5-1) KPI · ⏳ [R7.7.7](#r7-7-7) functional |
| **Báo cáo** | 🟢 [R7.5.4](#r7-5-4) BC04 · ⏳ [R7.7.13](#r7-7-13) functional |
| **SLA cảnh báo** | ⏳ [R7.5.3](#r7-5-3) banner |
| **Audit log** | 🟢 [R7.5.5](#r7-5-5) ≥100 entry |
| **API** ✏️ | ⏳ [R7.7.16](#r7-7-16) 42 TC + 8 mock |
| **Edge BR** | ⏳ [R7.7.17](#r7-7-17) BR-EC-01..23 |
| **Cross-cutting** | 🟢 [R7.8.1](#r7-8-1) hard-del · 🟢 [R7.8.2](#r7-8-2) ClamAV · 🟢 [R7.8.3](#r7-8-3) lưu-nháp · 🟢 [R7.8.4](#r7-8-4) profile · 🟢 [R7.8.5](#r7-8-5) permission |

> **Status icon ref:** 🟢 sẵn sàng · 🔵 đang làm · ✅ xong · ⚠️ partial · 🚫 block · ⏳ chờ upstream · 🆕 module mới R7

---

## Phase 0 — Pre-test (gate before run)

- ✅ <a id="r7-0-1"></a>**R7.0.1** Verify deploy + scenario reset DB — DONE 2026-05-06
  - **Kết quả:** Scenario MIX — partial reset (DN 30 mới, TVV/CG/KH=0, VV=70) + 10/18 deploy OK + 8 gap. [plan-r7-trigger.md](plan-r7-trigger.md)
- ⚠️ <a id="r7-0-2"></a>**R7.0.2** 🆕 Log + gửi dev bug deploy gap `[~70% — log 6/8 verified done, gửi dev chưa]`
  - **Kết quả:** Log 6/8 bug (3M+2Me+1Mi), 2 false positive drop. Gửi dev chưa làm.
  - **Bug:** [bug-report-deploy-gap.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-deploy-gap.md) — 0/6 đóng (3 Major + 2 Medium + 1 Minor)
- ✅ <a id="r7-0-3"></a>**R7.0.3** 🆕 Bump fixture v2.7.0 → v2.7.1 (R7.0.3 done 2026-05-06)
  - **Kết quả:** v2.7.1 header note instruction strip `dia_ban_ids` + `loai_tvv:NHT` khỏi payload khi seed. 24 dòng dia_ban_ids giữ legacy R6 reference. [seed-fixture.yaml v2.7.1](../input/data/seed-fixture.yaml)
- ✅ <a id="r7-0-4"></a>**R7.0.4** 🔄 Verify users.csv accounts còn login
  - **Kết quả:** PASS 10/10 sample (QTHT/CB_NV_TW/CB_PD_TW/CB_NV_DP/CB_NV_BN/NHT×3/CG/TVV). cg_tw_01..06 không có CSV — sub cg_01. [seed-checklist-login.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-login.md)
- ✅ <a id="r7-0-5"></a>**R7.0.5** 🔄 Verify SCR-VIII-02 button [Thêm mới] visible
  - **Kết quả:** PASS — button uid 33_27 visible, 34 TK list. [seed-checklist-scr-viii-02-button.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-scr-viii-02-button.md)
- ⚠️ <a id="r7-0-6"></a>**R7.0.6** 🆕 Pre-test UI surface audit per SRS update `[~95% — 18 PASS / 4 FAIL / 3 DEFER sau dev fix 2 bug FR-07]`
  - **Kết quả:** 4 DEPLOY confirmed + 2 false pos RESOLVED + 2 NEW gap FR-07 → dev fix Closed 2026-05-06. [ui-surface-audit.md](../output/qa-reports/round7-2026-05-06/seed/ui-surface-audit.md)
  - **Bug:** [bug-report-r7-0-6-fr-07-buttons.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-0-6-fr-07-buttons.md) — 2/2 đóng (FR07-UI-001/002 Major Closed)
- ✅ <a id="r7-0-7"></a>**R7.0.7** 🆕 Deep review SRS FR-10 v3.5 + log inconsistency (2026-05-06)
  - **Kết quả:** 11 SRS bug (3 Major BLOCK + 8 Minor doc) + 10 câu BA. Sync 9 file QA spec.
  - **Bug:** [bug-report-r7-srs-fr10-inconsistency.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-srs-fr10-inconsistency.md) — 0/11 đóng (3 Major: BUG-SRS-FR10-001 NGAY_LE schema / 002 TINH_THANH UI / 003 CHO_PHAN_QUYEN scenario; 8 Minor doc)
  - **Output:** [6.10-sm-taikhoan.md](../output/smoke/6.10-sm-taikhoan.md) (4→5 states) · [7.10-quan-tri-he-thong.md](../output/funtion/7.10-quan-tri-he-thong.md) (Tier 1/2/3) · [6.10-smoke-taikhoan.md](../output/smoke-specs/6.10-smoke-taikhoan.md) · [02-thu-tu-module.md](../input/quy-trinh-nghiep-vu/02-thu-tu-module.md) · [test-strategy.md](../output/test-strategy.md) · [permission-matrix-by-fr.md](../output/permission-matrix-by-fr.md) · [permission-matrix-by-role.md](../output/permission-matrix-by-role.md) · [7.7-quan-ly-doanh-nghiep.md](../output/funtion/7.7-quan-ly-doanh-nghiep.md)

---

## Phase 1 — Re-seed Tier 0 (qtht_01)

- ✅ <a id="r7-1-1"></a>**R7.1.1** 🔄 DM LINH_VUC_PL (6 LV)
  - **Kết quả:** PASS 12/6+ pre-existing cover 6 LV fixture. [seed-checklist-r7-1-1-linh-vuc-pl.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-1-1-linh-vuc-pl.md)
- ⚠️ <a id="r7-1-2"></a>**R7.1.2** 🔄 DM LOAI_DN (TNHH/CP/DNTN/HKD) `[~43% — 3/7, retest FAIL: 422→500 + spec contradiction]`
  - **Kết quả:** ⚠️ 3/7 — retest 16:14 FAIL: dev bỏ enum-guard nhưng BE 500 mọi POST. [seed-checklist-r7-1-2-loai-dn.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-1-2-loai-dn.md)
  - **Bug:** [bug-report-r7-1-2-loai-dn-be-enum-guard.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-1-2-loai-dn-be-enum-guard.md) — 0/1 đóng (BUG-LOAI-DN-002 Major Open re-test FAIL)
- ✅ <a id="r7-1-3"></a>**R7.1.3** 🔄 DON_VI 7 đơn vị (TW + 3 BN + AG/BG/BNI)
  - **Kết quả:** PASS 7/7 pre-existing (BTP-TW + BKH/BTC/BCT + STP-AG/BG/BNI). [seed-checklist-r7-1-3-don-vi.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-1-3-don-vi.md)
- ✅ <a id="r7-1-4"></a>**R7.1.4** 🔄 SLA 4 loại (HOI_DAP 10d, VV 10d, HSHT 15d, HSTT 10d, hệ số 2.0)
  - **Kết quả:** PASS 4/4 pre-existing match spec, hệ số 2.0, cảnh báo 50/90%. [seed-checklist-r7-1-4-sla.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-1-4-sla.md)
- ⚠️ <a id="r7-1-5"></a>**R7.1.5** 🆕 Seed 5 ngày lễ 2026 qua UI Tab Ngày lễ SCR-VIII-06 (FR-VIII-29) `[5/5 data, FE submit silent block UI; account qtht_02]`
  - **Kết quả:** 5/5 (4 pre-existing + Tết NĐ qua API workaround do FE submit silent). [r7-1-5-tab-ngay-le-5-record-final.png](../output/qa-reports/round7-2026-05-06/seed/r7-1-5-tab-ngay-le-5-record-final.png)
  - **Bug:** [bug-report-r7-1-5-fe-submit-silent.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-1-5-fe-submit-silent.md) — 0/1 đóng (BUG-NGAY-LE-001 Major FE submit silent — user chốt bỏ Tab Quy trình → BUG-NGAY-LE-002 dropped)
- ⚠️ <a id="r7-1-6"></a>**R7.1.6** 🆕 Seed 9 DM còn lại qua UI SCR-VIII-01 (account qtht_02) `[~89% — 8/9 PASS, DM2 BLOCK BE 422]`
  - **Kết quả:** ⚠️ 8/9 — 6 DM pre-existing đủ + DM6/7 seed 3 (Σ=100%). DM2 CHUONG_TRINH_HT BLOCK. [seed-checklist-r7-1-6-9-dm-con-lai.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-1-6-9-dm-con-lai.md)
  - **Bug:** [bug-report-r7-1-6-dm-cthttp.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-1-6-dm-cthttp.md) — 0/2 đóng (BUG-DM-CTHT-001 BE 422 enum + BUG-DM-CTHT-002 UI form thiếu 3 trường SRS, 2 Major)

---

## Phase 2 — Re-seed Tier 1 (master actor) — strict thứ tự FK

> **Dependency:** TC TV → TVV/CG (FK to_chuc_chinh_id phải HOAT_DONG); NHT seed → activate; account login → FK link.

- 🚫 **R7.2.1** 🔄 Seed 12 mẫu phản hồi (cover 6 LV × 2 mẫu/LV) `[block: R7.1.1 DM LV mismatch SRS — BUG-DM-LVPL-001]`
  - **Kết quả:** 🚫 BLOCK 0/12 — modal MPH dropdown LV thiếu DOANH_NGHIEP/THUONG_MAI → 3 variants không seed được. Fixture đã v2.7.2.
  - **Bug:** [bug-report-r7-1-1-dm-linh-vuc-pl-mismatch.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-1-1-dm-linh-vuc-pl-mismatch.md) — 0/1 đóng (cùng bug R7.1.1)
  - **Cần có sẵn:** R7.1.1 ✅ (DM LV đủ 10 SRS)
- ✅ <a id="r7-2-2"></a>**R7.2.2** 🆕 Seed 6 Tổ chức tư vấn qua API (cb_nv_tw_02)
  - **Kết quả:** PASS 5/5 OK + 1 BVA-422 đúng kỳ vọng. TC-BTP-TW-0001..0005 MOI_DANG_KY. [seed-checklist-r7-2-2-tc-tv.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-2-2-tc-tv.md)
- ✅ <a id="r7-2-3"></a>**R7.2.3** 🆕 Phê duyệt TC TV → HOAT_DONG (FR-IV-NEW-04, cb_pd_tw_02)
  - **Kết quả:** PASS 5/5 → HOAT_DONG, soQdCongBo + ngayCongNhan set đầy đủ. [seed-checklist-r7-2-3-phe-duyet-tc-tv.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-2-3-phe-duyet-tc-tv.md)
- ✅ **R7.2.4** ✏️ Seed DN — acceptance filter-based v3.5
  - **Kết quả:** PASS 36 DN cover 3 quy mô × 3 ngành (verified MCP). [seed-checklist-r7-2-4-dn.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-2-4-dn.md)
  - **Bug:** [bug-report-r7-2-4-throttle-self-reg.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-2-4-throttle-self-reg.md) — 0/2 đóng (Major+Medium, không block R7.7.4)
- 🚫 <a id="r7-2-5"></a>**R7.2.5** ✏️ Seed 6 TVV TW (bỏ dia_ban_ids, MOI_DANG_KY) `[block 2026-05-07: BUG-FORM-TVV-TC-001 Major — FE combobox Tổ chức không link entity TC TV mới (R7.2.2/R7.2.3 HOAT_DONG), vẫn fetch DM cũ 3 items]`
  - **Bug:** [bug-report-r7-2-5-form-tvv-tc.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-2-5-form-tvv-tc.md) — 0/2 đóng (1 Major form FE-form-TVV-TC + 1 Minor combobox refetch)
  - **Cascade block:** R7.4.A1 / R7.4.A1.5 / R7.4.A2 (cần TVV active) — switch sang Trụ B/C/D song song.
- ✅ <a id="r7-2-6"></a>**R7.2.6** ✏️ Seed 6 CG TW (`loai_tvv=CG`, MOI_DANG_KY)
  - **Kết quả:** PASS 6/6 TVV-BTP-TW-0001..0006 cover 6 LV (DN/TM/LĐ/Thuế/SHTT/ĐĐ). [seed-checklist-r7-2-6-cg-tw.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-2-6-cg-tw.md)
- ✅ <a id="r7-2-7"></a>**R7.2.7** 🆕 Seed 3 NHT qua FR-IV-NHT-01 (qtht_02 — CB_NV_TW không có quyền)
  - **Kết quả:** PASS 3/3 NHT-STP-AG/DN/HP-0001 CHO_KICH_HOAT + auto-tạo TK. [seed-checklist-r7-2-7-nht.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-2-7-nht.md)
- ✅ <a id="r7-2-9"></a>**R7.2.9** ✏️ Verify 9 TK CG/NHT click mail kích hoạt → đặt MK → HOAT_DONG (FR-VIII-26) — happy path
  - **Kết quả:** PASS 9/9 đặt MK Secret@123 + TK HOAT_DONG. [workflow-test-report-r7-2-9-mail-kich-hoat.md](../output/qa-reports/round7-2026-05-06/workflow/workflow-test-report-r7-2-9-mail-kich-hoat.md)
  - **Scope:** ⚠️ HAPPY PATH — chưa cover link expired / token reuse / validation MK. Full FR-VIII-26 ở R7.7.8c.
---

## Phase 3 — Re-seed Tier 2 (transactional entry state)

- ✅ <a id="r7-3-1"></a>**R7.3.1** 🔄 Seed 6 Hỏi đáp entry MOI cover 6 LV × 4 kênh
  - **Kết quả:** PASS 6/6 cover 6 LV × 4 kênh. [seed-checklist-r7-3-1-hd.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-3-1-hd.md)
- ✅ <a id="r7-3-1-mob"></a>**R7.3.1.MoB** 🆕 Seed Mẫu Mô hình B qua UI Tab Mẫu phản hồi 3 cấp (FR-II-NEW-02)
  - **Kết quả:** PASS 3/3 — TW (Lao động) + BN-BTC (Thuế) + DP-BG (SHTT) auto cấp đúng. [r7-3-1-mob-dp-list.png](../output/qa-reports/round7-2026-05-06/seed/r7-3-1-mob-dp-list.png)
  - **Bug:** [bug-report-r7-3-1-mob-mph-display.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-3-1-mob-mph-display.md) — 0/1 đóng (BUG-MPH-DISP-01 Major UI list sai SRS — cột "Phạm vi"+"Tác giả" thay vì "Cấp tạo")
- 🟢 <a id="r7-3-1-tvn"></a>**R7.3.1.TVN** 🆕 Seed phiên TV nhanh ESCALATE → HD `kenh=TVN_BRIDGE` qua UI FR-13
  - **Cần có sẵn:** R7.6.2 ⏳ (walk UI FR-13 ESCALATE, không POST API)
- ✅ <a id="r7-3-2"></a>**R7.3.2** 🔄 Seed 6 VV entry DA_TIEP_NHAN cover 6 LV (top up pre-existing 10)
  - **Kết quả:** PASS 16/16 (10 cũ + 6 mới VV-BTP-TW-20260506-001..006). Pre-existing chỉ 2 LV → seed thêm 4 LV. [seed-checklist-r7-3-2-vv.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-3-2-vv.md)
  - **Re-seed 2026-05-07:** env wipe overnight → re-seed 6 VV qua UI Nhập thủ công (cb_nv_tw_01) PASS 6/6 cover 6 LV: VV-BTP-TW-20260507-001..006. [r7-3-2-reseed-6-vv-2026-05-07.png](../output/qa-reports/round7-2026-05-06/seed/r7-3-2-reseed-6-vv-2026-05-07.png)
- ✅ <a id="r7-3-3"></a>**R7.3.3** ✏️ Seed 10 TVCS entry TIEP_NHAN cover 6 LV (endpoint thực `/api/v1/noi-dung-tu-van-cs`)
  - **Kết quả:** PASS 10/10 TVCS-20260506-0001..0010. 5/10 fail VIDEO_CALL → retry HO_SO. [seed-checklist-r7-3-3-tvcs.md](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-3-3-tvcs.md)
  - **Bug:** [bug-report-r7-3-3-tvcs-video-call-500.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-3-3-tvcs-video-call-500.md) — 0/1 đóng (Major BE 500 hinhThucTv=VIDEO_CALL)
- ✅ <a id="r7-3-4"></a>**R7.3.4** 🔄 Seed 10 HSPL DN cover 5 loại × 3 state × 5 DN
  - **Kết quả:** PASS 10/10 HSPL-20260507-0011..0020 cover 5 DN-NEW-* (SN1/SN2/NH1/NH2/VU1) × 5 loại (Giấy phép/Hợp đồng/Giấy chứng nhận/Quyết định/Khác) × 3 state (Hiệu lực 5/Hết hạn 3/Thu hồi 2). Block cũ tự gỡ vì env hiện có 23 DN (16 + 7 NEW).
  - **Output:** [functional-test-report-r7-7-4-dn-2026-05-07.md](../output/qa-reports/round7-2026-05-07/dn-flow/functional/functional-test-report-r7-7-4-dn-2026-05-07.md) §Bước 3
- ⏳ <a id="r7-3-5"></a>**R7.3.5** 🆕 Seed Kế hoạch ĐT năm (KE_HOACH_DAO_TAO — Mô hình A 3 cấp) `[need: dev confirm endpoint deploy]`
- 🚫 <a id="r7-3-6"></a>**R7.3.6** ✏️ Seed 6 CTĐT entry DU_THAO
  - **Kết quả:** 🚫 BLOCK — BE 422 `keHoachId must be a UUID`. UI form thiếu field FK Kế hoạch (R7.3.5 ⏳).
  - **Bug:** [bug-report-r7-3-6-ctdt-form.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-3-6-ctdt-form.md) — 0/1 đóng (BUG-CTDT-FE-01 Major form thiếu keHoachId)
- ✅ <a id="r7-3-7"></a>**R7.3.7** ✏️ Seed 4 TM (v3.5 enum `NHAP/CONG_KHAI/AN`) + 7 BM entry NHAP
  - **Kết quả:** TM 4/4 PASS — filter LV cover 4/4 (Lao động/KDTM/Thuế/SHTT). BM 0/7 defer (env limit thiếu file .docx). [r7-3-7-tm-list.png](../output/qa-reports/round7-2026-05-06/seed/r7-3-7-tm-list.png)
- ✅ <a id="r7-3-8"></a>**R7.3.8** 🔄 Seed 10 NHCH entry NHAP
  - **Kết quả:** 7/7 cover full filter — 5 LV + 3 mức độ + 3 loại (TN-1/TN-nhiều/Tự luận). [r7-3-8-nhch-list-7-final.png](../output/qa-reports/round7-2026-05-06/seed/r7-3-8-nhch-list-7-final.png)
- 🚫 <a id="r7-3-9"></a>**R7.3.9** 🔄 Seed 5 ĐKT entry NHAP cover 5 LV
  - **Kết quả:** 🚫 BLOCK — BE 422 `Ngân hàng không đủ câu hỏi thỏa điều kiện`. NHCH state NHAP, BE filter KICH_HOAT.
  - **Bug:** [bug-report-r7-3-9-dkt-nhch.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-3-9-dkt-nhch.md) — 0/2 đóng (BUG-DKT-FE-01 Major Điểm đạt FE max=100 vs BE=10 + BUG-SRS-NHCH-STATE-01 Medium FR-III-09 typo state máy)
- ⚠️ <a id="r7-3-10"></a>**R7.3.10** 🔄 Seed 8 bài giảng entry KICH_HOAT
  - **Kết quả:** ⚠️ 5/8 PASS — Video type cover 5 LV (Lao động/Thuế/KDTM/SHTT/Đất đai). Slide/PDF skip do file upload. [r7-3-10-bai-giang-list.png](../output/qa-reports/round7-2026-05-06/seed/r7-3-10-bai-giang-list.png)
- ✅ <a id="r7-3-11"></a>**R7.3.11** ✏️ Seed 8 giảng viên entry HOAT_DONG (verify FR-III-11 refactor)
  - **Kết quả:** PASS 8/8 cover 6 LV (Dân sự/Lao động/Thuế/SHTT/KDTM/Đất đai/Hành chính/KDQT). [r7-3-11-giang-vien-list.png](../output/qa-reports/round7-2026-05-06/seed/r7-3-11-giang-vien-list.png)
- 🚫 <a id="r7-3-12"></a>**R7.3.12** 🆕 Seed 8 Học viên (HOC_VIEN entity mới — Mô hình A) `[block: dev fix entity 404 /api/v1/hoc-viens]`
- 🚫 <a id="r7-3-13"></a>**R7.3.13** 🆕 Seed Lịch học (LICH_HOC — FR-III-22) `[block: chưa rõ endpoint deploy]`
- ⏳ <a id="r7-3-14"></a>**R7.3.14** 🆕 Seed 6 Hợp đồng TV entry DANG_THUC_HIEN cover 6 LV `[need: R7.4.A1 ⏳ TVV active + R7.4.A3 ≥1 VV HOAN_THANH; unblock R7.7.14 functional]`
- ⏳ <a id="r7-3-15"></a>**R7.3.15** 🆕 Seed 8 Khóa học entry DU_THAO direct (bypass workflow B7 nếu block) cover 6 LV + 2 hình thức `[need: R7.3.6 🚫 CTĐT DU_THAO; unblock R7.7.6 functional 40 TC khi B7 block dev]`

---

## Phase 4 — Workflow E2E (multi-role)

### 🟦 Trụ A — TVV → PC → CG → VV → HD → TVCS

- ⏳ <a id="r7-4-a1"></a>**R7.4.A1** ✏️ Workflow TVV (SM 9→**10 state**, thêm CHO_KICH_HOAT, hệ thống tự cấp TK qua FR-VIII-15 step 6) `[need: R7.2.5 ⏳ + R7.2.6 ✅; spec: 7.4-chuyen-gia-tvv.md + 6.4-sm-tvv.md (sync 2026-05-06)]`
- ⚠️ <a id="r7-4-a1-cg"></a>**R7.4.A1-CG** ✏️ Advance 8 CG → DANG_HOAT_DONG + 14 TC (BR-AUTH-05/08 + LEGAL-04 + opt-lock)
  - **Kết quả:** 11/14 PASS, 1 ⚠️ DEVIATION (state name spec v3.5), 2 BLOCKED (TK + audit endpoint defer). [workflow-test-report-r7-4-a1-cg.md](../output/qa-reports/round7-2026-05-06/workflow/workflow-test-report-r7-4-a1-cg.md)
  - **Bug:** [bug-report-r7-4-a1-cg-state-deviation.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-4-a1-cg-state-deviation.md) — 0/1 đóng (BUG-CG-A1-001 Major Open: state DANG_HOAT_DONG vs CHO_KICH_HOAT spec)
- ⏳ <a id="r7-4-a1-5"></a>**R7.4.A1.5** ✏️ Đợt 2 PC TVV backfill — verify dropdown "Người xử lý" có TAI_KHOAN role NHT mới sau khi NHT tách entity `[need: R7.4.A1 ⏳ + R7.4.A1-CG ⚠️; verify 2 BE bug Open R6 (CHPC-001/002) còn không sau dev deploy]`
- ⏳ <a id="r7-4-a2"></a>**R7.4.A2** 🆕 Tiếp nhận TVV (FR-IV-13) — 3 transition mới (MOI_DANG_KY→CHO_THAM_DINH, YEU_CAU_BO_SUNG→DANG_THAM_DINH, TU_CHOI→CHO_THAM_DINH) `[need: R7.4.A1 ≥1 TVV MOI_DANG_KY]`
- 🚫 <a id="r7-4-a3"></a>**R7.4.A3** ✏️ Workflow VV (FR-05 v3.5 refactor — bỏ `nguoi_ho_tro_id`, thay 3 cột phân công + 2 thẻ Cá nhân/Tổ chức + SLA 15 ngày + CB PD từ chối → DANG_XU_LY) `[block 2026-05-07: BUG-VV-A3-003 Critical — CG không có quyền truy cập module Vụ việc /403; PARTIAL: VV-001 đẩy 2/5 transition (DA_TIEP_NHAN→DANG_KIEM_TRA→DA_PHAN_CONG)]`
  - **Bug:** [bug-report-r7-4-a3-cg-permission-403.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-4-a3-cg-permission-403.md) — 0/3 đóng (1 Critical CG perm + 1 Major UI 1 dropdown vs 3 cột + 1 Medium state DA_PHAN_CONG mismatch)
  - **Cascade block:** R7.4.A3-PUBLIC + DN-BS + R7.7.3-PRIVACY + R7.7.3 + R7.5.1 + R7.6.1 + R7.4.D1/D2.
- 🚫 <a id="r7-4-a3-public"></a>**R7.4.A3-PUBLIC** 🆕 Workflow Công khai VV lên Cổng PLQG (FR-V.I-NEW-05 — 2 self-loop SM trên DA_DUYET + HOAN_THANH) `[block 2026-05-07: cascade từ R7.4.A3 🚫 BUG-VV-A3-003 — không tạo được VV DA_DUYET; account: cb_pd_<cap>_01 cùng cấp với CB NV xử lý VV (BR-AUTH-05)]`
- 🚫 <a id="r7-4-a3-dn-bs"></a>**R7.4.A3-DN-BS** 🆕 Workflow DN bổ sung HS qua chuyên trang VNeID (FR-V.I-NEW-02 — formal hoá YEU_CAU_BO_SUNG → DANG_KIEM_TRA) `[block 2026-05-07: cascade từ R7.4.A3 🚫 — không tạo được VV YEU_CAU_BO_SUNG; cần DN VNeID Tier 2 sandbox; account: dn_<X>_01 với VNeID]`
- ⏳ <a id="r7-4-a4"></a>**R7.4.A4** ✏️ Workflow Hỏi đáp 11 paths v3.5 (dropdown TC TV + TVN_BRIDGE + Đóng HS thủ công) `[need: R7.2.9 ✅ + R7.3.1 ✅ + R7.3.1.MoB + R7.3.1.TVN; spec: 6.2-sm-hoidap.md v3.5]`
- ⏳ <a id="r7-4-a5"></a>**R7.4.A5** ✏️ Workflow TVCS 11 bước (dropdown CG enum đổi) `[need: R7.2.6 ✅ + R7.3.3 ✅]`

### 🟩 Trụ B — Đào tạo

- ⏳ <a id="r7-4-b0"></a>**R7.4.B0** 🆕 Workflow KH năm (SM-KH-DAO-TAO refinement TU_CHOI→CHO_DUYET) `[need: R7.3.5 ⏳]`
- ⏳ <a id="r7-4-b1"></a>**R7.4.B1** ✏️ Workflow CTĐT SM-CTDT mới (DU_THAO→CHO_DUYET→DA_DUYET) `[need: R7.3.6 🚫; UNBLOCKED — SRS update giải quyết spec contradiction R6.4.B2]`
- ⏳ <a id="r7-4-b5b"></a>**R7.4.B5b** 🔄 Publish NHCH NHAP→CONG_KHAI `[need: R7.3.8 ✅]`
- ⏳ <a id="r7-4-b7"></a>**R7.4.B7** ✏️ Workflow KH SM-KHOAHOC 11 state (thêm TU_CHOI + TU_CHOI_KQ) — 12 bước `[need: R7.4.B1 ⏳ DA_DUYET; UNBLOCKED]`
- ⏳ <a id="r7-4-b10"></a>**R7.4.B10** 🆕 Workflow Đề kiểm tra (FR-III-NEW-01/02/03) — tạo + phân phối + map bài giảng `[need: R7.3.9 🚫 + R7.4.B5b ⏳]`
- ⏳ <a id="r7-4-b11"></a>**R7.4.B11** 🆕 Phê duyệt khóa học (FR-III-21) `[need: R7.4.B7 ≥1 KH DA_KET_THUC]`
- ⏳ <a id="r7-4-b12"></a>**R7.4.B12** 🆕 Quản lý lịch học (FR-III-22) `[need: R7.3.13 🚫]`

### 🟨 Trụ C — Biểu mẫu

- 🟢 <a id="r7-4-c1"></a>**R7.4.C1** ✏️ Workflow BM v3.5 — SM-BIEUMAU 3 transition + Switch công khai 4 trường + BR-PUBLIC-01/02/03 `[need: ≥3 BM ở NHAP có 4 trường công khai NULL (verify R7.3.7 done)]`

### 🟧 Trụ D — Theo dõi Đánh giá Hiệu quả HTPL + Kho QA

- ✅ <a id="r7-4-d1"></a>**R7.4.D1** ✏️ Tạo kỳ Đánh giá Hiệu quả HTPL `LAP_KE_HOACH` (v3.5: +2 field)
  - **Kết quả:** PASS 1/1 — DG-20260506-0001 LAP_KE_HOACH. R6 DG-001/002 ✅ FIXED. [seed-checklist](../output/qa-reports/round7-2026-05-06/seed/seed-checklist-r7-4-d1-danhgiahq.md)
- ⚠️ <a id="r7-4-d2"></a>**R7.4.D2** ✏️ Workflow 9 bước v3.5 (8 state + HUY)
  - **Kết quả:** ⚠️ 5/11 R7. B6 FAIL cascade B7-B10. 2 bug mới (DG-006 Major + DG-007 Medium). [report](../output/qa-reports/round7-2026-05-06/workflow/workflow-test-report-DanhGiaHQ.md)
  - **Bug:** [bug-report-flow-danhgia.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-flow-danhgia.md) — 5/7 đóng (5 R6 closed + 0/2 R7 mới)
  - **Cần có sẵn:** dev fix BUG-FUNC-DG-006 + ≥1 VV HOAN_THANH match đợt scope
- ⏳ <a id="r7-4-d2a"></a>**R7.4.D2a** 🆕 State HUY transition (4 state → HUY + guard HOAN_THANH)
  - **Cần có sẵn:** R7.4.D2 ⚠️ workflow forward
- ⏳ <a id="r7-4-d2b"></a>**R7.4.D2b** 🆕 FR-VI-10 read-only cross-co-quan (CB NV `co_quan_duoc_danh_gia_id` xem KQ HOAN_THANH)
  - **Cần có sẵn:** R7.4.D2 ⚠️ ≥1 đợt HOAN_THANH + variant cross-co-quan + 2 CB NV BN khác đơn vị
- ⏳ **R7.4.D3** ✏️ Tạo Kho QA `[need: dev item 4 fix bug R6.4.D3]`

---

## Phase 5 — Verification

- ⏳ <a id="r7-5-1"></a>**R7.5.1** ✏️ Dashboard KPI counter HD/VV/TVCS/CT (KPI-07 count đổi do NHT tách entity) `[need: R7.4.A1/A3/A4/A5 ✅]`
- ⚠️ <a id="r7-5-2"></a>**R7.5.2** 🔄 Cross-module DN: Tab #2 HSPL + Tab #3 KPI + Tab #4 Chi trả ≥1 record/tab
  - **Kết quả 2026-05-07:** PASS với 2 BUG cross-tab. 3/3 tab có data trên DN-AG-001 (Tab #2: 2 HSPL, Tab #3: 1 VV `DA_PHAN_CONG`, Tab #4: 5 HSCT). [cross-module-dn-tabs-2026-05-07.md](../output/qa-reports/round7-2026-05-06/functional/cross-module-dn-tabs-2026-05-07.md)
  - **Bug cross-tab:** BUG-FR07-CT-001 Medium (tổng chi phí "010617247.00 đ" thừa "0") + BUG-FR07-CT-002 Medium (status enum thô `CHO TIEP NHAN` cross-tab) + BUG-FR07-CT-003 Low (date không pad 0). Cùng pattern lặp ở Tab #3 LSHT (`DA_PHAN_CONG` raw). Chi tiết: [bug-report-fr06-chi-tra-consolidated-2026-05-07.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-fr06-chi-tra-consolidated-2026-05-07.md)
- ⏳ <a id="r7-5-3"></a>**R7.5.3** ✏️ SLA cảnh báo banner — verify trừ ngày lễ (BR-CALC-03) `[need: R7.1.5 ⚠️ + ≥1 HD/VV deadline >70%]`
- 🟢 <a id="r7-5-4"></a>**R7.5.4** 🔄 BC04 export Excel có data `[~0% — ready, need R7.4.A3 + R7.4.A4 ⏳]`
- 🟢 <a id="r7-5-5"></a>**R7.5.5** 🔄 Audit log ≥100 entry qua Nhật ký HT (FR-VIII-28) `[~0% — ready, accumulate qua Phase 4]`

---

## Phase 6 — Workflow đầu ra hậu kỳ (mapping R5 P3)

- ⚠️ <a id="r7-6-1"></a>**R7.6.1** ✏️ Workflow Chi trả v3.5 — 12 bước, SM 10 state
  - **Kết quả 2026-05-07:** ~64% — verified **9/14 transition** SM-CHITRA qua walked workflow Wave 2 với 70 HSCT seed sẵn (PASS: tiếp nhận / kiểm tra-Đạt / yêu cầu bổ sung / đánh giá / thẩm định / trình PD / CB PD trả về / cập nhật TT / từ chối thanh toán). 4 transition còn lại block: DN rút (CT-029/032 — DN account env thiếu) + DVC bổ sung (CT-033 — LGSP) + UNIQUE ma_ho_so_dvc (CT-034 — LGSP) + KIEM_TRA→TU_CHOI + DANG_THAM_DINH→TU_CHOI (chưa test, không có TC trong spec). Chi tiết: [functional-test-report-ChiTra-v3.5.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-ChiTra-v3.5.md) Section 5.
  - **Bug major workflow:** BUG-FR06-FUNC-007 High (BE bypass `phi > 0`) + BUG-FR06-FUNC-004 Major (spinbox bound invalid khi over-cap). Chi tiết: [bug-report-fr06-chi-tra-consolidated-2026-05-07.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-fr06-chi-tra-consolidated-2026-05-07.md)
  - **Output:** workflow-test-report-ChiTra-v3.5.md (defer — đã merge vào functional-test-report)
  - **Cần có sẵn:** BE inject API + ≥1 VV HOAN_THANH (R7.4.A3 ⏳) + DN 3 quy mô (R7.2.4 ✅).
  - **Output:** workflow-test-report-ChiTra-v3.5.md
- ⏳ <a id="r7-6-2"></a>**R7.6.2** 🔄 Workflow TV nhanh nhập tay (5 trạng thái) `[need: R7.4.D3 ⏳ Kho QA UI]`
- ⏳ <a id="r7-6-3"></a>**R7.6.3** 🔄 Workflow TV nhanh PUBLIC (DN qua Cổng PLQG) `[need: R7.E4 ⏳ + R7.7.16 API ✅]`
- 🟢 <a id="r7-6-4"></a>**R7.6.4** 🔄 Workflow CT HTPLDN GĐ1 11 bước `[~0% — ready, verify 3 CT data (CT-001/002/003) còn không]`
- ⏳ <a id="r7-6-5"></a>**R7.6.5** 🔄 Workflow CT HTPLDN GĐ2 Đợt BC 7 bước `[need: R7.6.4 🟢 + R7.6.1 ≥6 Chi trả + R7.4.A3 ≥6 VV HOAN_THANH]`

---

## Phase 7 — Functional 17 module + 2 NEW (negative + edge + 40 TC perm)

- ⏳ <a id="r7-7-1"></a>**R7.7.1** ✏️ Hỏi đáp 60 TC v3.5 (35 base updated + 25 mới HD-040..064) `[need: R7.3.1 ✅ + R7.3.1.MoB + R7.3.1.TVN + R7.4.A4; spec: 7.2-hoi-dap-phap-ly.md v3.5]`
  - **Cần có sẵn:** DEV schema v3.5 ❌ + R7.3.1/MoB/TVN re-seed ❌ + file test (ảnh 5MB, PDF 19/21MB)
- ⏳ <a id="r7-7-2"></a>**R7.7.2** ✏️ CG/TVV 31 TC (enum loai_tvv đổi) `[need: R7.2.5/6 ✅]`
- ⚠️ <a id="r7-7-3"></a>**R7.7.3** ✏️ Vụ việc 72 TC v3.5 (33 base + 42 mới Cluster 1-8) `[partial 2026-05-07: ~30-40% TC BLOCK do BUG-VV-A3-001 Major (modal Phân công 1 dropdown vs spec 3 cột + 2 thẻ → block Cluster 1-3 phân công đa role/N:N/tổ chức); ~60-70% TC khác chưa chạy được do cascade R7.4.A3 🚫 thiếu state cuối; spec mới: 7.5-vu-viec-htpl.md v3.0 (sync 2026-05-06)]`
  - **Cần có sẵn:** R7.3.2 ✅ + R7.4.A3 🚫 + R7.4.A3-PUBLIC 🚫 + R7.4.A3-DN-BS 🚫 + DN VNeID Tier 2 + CB PD cùng cấp
  - **Bug:** [bug-summary-fr-05-vu-viec-2026-05-07.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-summary-fr-05-vu-viec-2026-05-07.md) — 0/5 đóng (BUG-VV-A3-001/002/003 + 2 cascade FR-IV)
- 🚫 <a id="r7-7-3-privacy"></a>**R7.7.3-PRIVACY** 🆕 **2 TC P0 Critical privacy NĐ 13/2023** (verify riêng đầu tiên, escalate ngay nếu FAIL) `[block 2026-05-07: cascade từ R7.4.A3-PUBLIC 🚫 → không tạo được VV cong_khai=1 và VV scope đa DN; need: R7.2.4 ≥1 DN test với VV]`
- ✅ <a id="r7-7-4"></a>**R7.7.4** ✏️ DN 17 TC v3.5 (4 TC mới DN-021..024)
  - **Kết quả:** PASS 11/14 (78%), 2 FAIL (DN-006 Critical + DN-022), 1 PARTIAL (DN-009 auto-suggest), 3 SKIP (Tier 2/3 + cần DN/NHT account). 2 bug R6 RESOLVED. [functional-test-report-r7-7-4-dn-2026-05-07.md](../output/qa-reports/round7-2026-05-07/dn-flow/functional/functional-test-report-r7-7-4-dn-2026-05-07.md)
  - **Bug:** [bug-report-r7-fr07-dn-2026-05-07.md](../output/qa-reports/round7-2026-05-07/dn-flow/bug-reports/bug-report-r7-fr07-dn-2026-05-07.md) — 0/7 đóng sau 2-source verify (1 Critical FR07-008 + 2 Major FR07-005/006 + 3 Medium FR07-007/009/010 + 1 Minor FR07-011). RESOLVED R6: BUG-FR07-001/002
- ⏳ <a id="r7-7-4-5"></a>**R7.7.4.5** 🆕 NHT functional 10 TC (CRUD + permission + workflow kích hoạt) `[need: R7.2.9 ✅ + R7.4.A2 ⏳]`
- ⏳ <a id="r7-7-4-6"></a>**R7.7.4.6** 🆕 TC TV functional 10 TC (CRUD + permission + phê duyệt edge) `[need: R7.4.B1 ⏳ — wait actually R7.2.3 ✅]`
- ⏳ <a id="r7-7-5"></a>**R7.7.5** 🔄 TVCS 44 TC `[need: R7.4.A5 ⏳; UNBLOCKED]`
- ⏳ <a id="r7-7-6"></a>**R7.7.6** ✏️ Khóa học 40 TC + FR-III mới (B10/B11/B12 + Đề KT + Lịch học) `[need: R7.4.B7+B10+B11+B12 ✅]`
- ⏳ <a id="r7-7-7"></a>**R7.7.7** ✏️ Dashboard 34 TC (KPI-07 count đổi) `[need: R7.4 trụ A ✅]`
- ✅ <a id="r7-7-8"></a>**R7.7.8** ✏️ QTHT 14 DM CRUD functional (DM-only scope; FR-VIII-01..09/11/12/13/18/19/29)
  - **Kết quả:** PASS 24/25 TC (DM1 10/10 + DM6 BR-CALC-04 3/3 + DM14 UPDATE/DELETE + 11 DM smoke). 1 BLOCK CREATE NGAY_LE (BUG-NGAY-LE-001 known). [functional-test-report-QTHT-14DM.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-QTHT-14DM.md)
  - **Bug:** Không có bug mới R7.7.8. 4 bug đã log từ trước (CTHT-001/002, LOAI-DN-002, NGAY-LE-001) Open chờ dev fix.
- ⚠️ <a id="r7-7-8a"></a>**R7.7.8a** 🆕 TAI_KHOAN SM 5 states (TP-TK-01..11)
  - **Kết quả:** PASS 5/6 + 1 partial (TP-01/06/07/09/10 + TP-05 lock confirmed). [functional-test-report-FR-VIII-15-tk-sm.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-FR-VIII-15-tk-sm.md)
  - **Bug:** [bug-report-r7-7-8a-tk-sm.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-7-8a-tk-sm.md) — 0/2 đóng (BUG-TK-SM-002 Major counter không reset BR-AUTH-07 + BUG-TK-SM-003 Minor tabs); BUG-TK-SM-001 dropped per user chốt 2026-05-07.
  - **Cần có sẵn:** TP-04 ⏳ R7.7.8b/R7.2.6 ✅; TP-02/03 cần legacy seed; TP-08/11 P2 SQL backdate.
- 🟢 <a id="r7-7-8b"></a>**R7.7.8b** 🆕 FR-VIII-22 Self-reg DN E2E (form 21 trường + cam_ket + 6 ERR-REG-* + bypass CHO_PHAN_QUYEN) `[~0% — ready; chờ BA Q3 verify scenario CHO_PHAN_QUYEN]`
- 🟢 <a id="r7-7-8c"></a>**R7.7.8c** 🆕 FR-VIII-26 reset MK + kích hoạt lần đầu (4 case TVV/NHT activate + HOAT_DONG quên MK token 30p + neutral message) `[~0% — ready]`
- ⚠️ <a id="r7-7-8d"></a>**R7.7.8d** 🆕 FR-VIII-28 Audit log functional
  - **Kết quả:** ⚠️ 5/7 PASS (READ + filter Module/Hành động + Chi tiết + Empty). 2 FAIL BE 90-day + Export 400. [functional-test-report-FR-VIII-28-audit-log.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-FR-VIII-28-audit-log.md)
  - **Bug:** [bug-report-r7-7-8d-audit-log.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-7-8d-audit-log.md) — 0/6 đóng (2 Major + 2 Medium + 2 Minor)
- ⚠️ <a id="r7-7-8e"></a>**R7.7.8e** 🆕 FR-VIII-14 Vai trò CRUD (VAI_TRO entity, SCR-VIII-02)
  - **Kết quả:** ⚠️ 7/11 PASS — TC02/04/05/06/07/09/11 PASS; TC01/03/10 partial; TC08 FAIL Critical. [functional-test-report-FR-VIII-14-vai-tro.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-FR-VIII-14-vai-tro.md)
  - **Bug:** [bug-report-r7-7-8e-vai-tro.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-7-8e-vai-tro.md) — 0/7 đóng (1C + 2M + 2Me + 2Mi)
- ⏳ <a id="r7-7-9"></a>**R7.7.9** ✏️ Đánh giá Hiệu quả HTPL functional 46 TC v3.5 (10 FR)
  - **Cần có sẵn:** R7.4.D2 ⚠️ + R7.4.D2a/D2b ✅
- 🟢 <a id="r7-7-10"></a>**R7.7.10** ✏️ Biểu mẫu v3.5 — 7 TC cũ + ~6 TC mới (Switch + 4 trường + BR-PUBLIC) `[~0% — ready, was R6.7.10 ⚠️ 71%; spec v3.5 — file 7.9 chưa sync, dùng SRS làm authoritative]`
- ⏳ <a id="r7-7-11"></a>**R7.7.11** 🔄 TV nhanh 39 TC `[need: R7.6.2 ⏳ + R7.4.D3 ⏳]`
- ⚠️ <a id="r7-7-12"></a>**R7.7.12** ✏️ Chi trả v3.5 — 35 TC (30 base + 5 mới)
  - **Kết quả 2026-05-07 (Wave 1 + Wave 2 + Extension + verify spec):** **22 PASS / 0 FAIL / 13 DEFER** (effective **22/22 = 100%** trên TC chạy được). Verify 9/14 transition SM-CHITRA + BR-CALC-01/02 đầy đủ 3 quy mô × 2 nhánh + over-cap full + partial cap + CB PD duyệt thật. [functional-test-report-ChiTra-v3.5.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-ChiTra-v3.5.md)
  - **Bug (sau verify NotebookLM + SRS):** 2 Major (FUNC-014 form CB NV cho edit phí + 004A spinbox bound) + 6 Medium (004B CB PD cap, 012 thiếu "Số tiền đề nghị" preview, OBS-008 Mức HT % preview, OBS-009 session timeout 8-10p vi phạm BR-AUTH-06 30p, OBS-005 Lịch sử enum thô, FR07-CT-001/002 cross-tab) + 4 Low (VN-001, FUNC-006, FUNC-013, FR07-CT-003) + 3 Defer (FUNC-011, OBS-001, OBS-003 closed). Chi tiết: [bug-report-fr06-chi-tra-consolidated-2026-05-07.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-fr06-chi-tra-consolidated-2026-05-07.md)
  - **❌ 2 false positive đã loại sau verify spec:** ~~BUG-FR06-FUNC-007~~ (BE accept phí=0 — SRS EC-01 line 426 cho phép) + ~~OBS-FR06-FUNC-002~~ (stepper 6 vs 12 — SRS line 971 ghi rõ 6 bước). Lesson learned: bắt buộc verify NotebookLM 4dd0675e + full SRS trước log bug.
  - **TC PASS (22):** CT-001/002/003/004/005/007/008/009/010/011/012/013/014/015/016/017/018/020/023/031/035. CT-017 đổi từ FAIL → PASS sau verify EC-01.
  - **TC DEFER (13):** CT-024-028 + CT-029/032 (chờ DN/role account env) + CT-006/021 (chờ BA Q1/Q2) + CT-019/033/034 (LGSP integration) + CT-022 (permission Excel).

- ⚠️ <a id="r7-7-12-1"></a>**R7.7.12.1** 🆕 Smoke regression IMPACT — FR-07/08/11/13 × 5 phút
  - **Kết quả 2026-05-07:** 4/4 module render UI OK + 0 console errors. **3 BUG-FR07-CT-* trong Tab "Hồ sơ chi trả"** của FR-07 detail (regression do FR-06 v3.5): BUG-FR07-CT-001 Medium (tổng "010617247.00 đ" thừa "0") + BUG-FR07-CT-002 Medium (status enum `CHO TIEP NHAN` raw) + BUG-FR07-CT-003 Low (date `4/5/2026` không pad). 3 GAP data: GAP-FR08-001 (0 kế hoạch đánh giá), GAP-FR11-001 (0 CT HTPLDN), GAP-FR13-001 (0 phiên TV nhanh — known từ memory). [smoke-test-report-fr06-impact-2026-05-06.md](../output/qa-reports/round7-2026-05-06/smoke/smoke-test-report-fr06-impact-2026-05-06.md)

- 🚫 <a id="r7-7-12-2"></a>**R7.7.12.2** 🆕 FR-V.II-14 DN bổ sung HS `[block: thiếu HSCT YEU_CAU_BO_SUNG — chờ R7.6.1]`
  - **Cần có sẵn:** R7.6.1 🚫 tới state YEU_CAU_BO_SUNG + file mock 5 định dạng.
  - **Output:** functional-test-report-fr-v.ii-14-2026-05-06.md

- ⚠️ <a id="r7-7-12-3"></a>**R7.7.12.3** 🆕 CB PD trả về DANG_THAM_DINH + PHE_DUYET_CHI_TRA N:1
  - **Kết quả 2026-05-07:** PARTIAL — đã verify **CT-014 single CB PD trả về** trên HSCT000001 (cb_pd_dp_01 click "Từ chối" với lý do ≥10 ký tự → CHO_PHE_DUYET → DANG_THAM_DINH). Entity `PHE_DUYET_CHI_TRA` đã tạo. **Chưa test phần N:1** (CB PD trả về ≥2 lần trên 1 HSCT để verify N record `PHE_DUYET_CHI_TRA` cho 1 HSCT). Để verify N:1 cần walk lại workflow: CB NV sửa thẩm định + trình PD lần 2 → CB PD trả về lần 2.
  - **Output:** đã merge vào [functional-test-report-ChiTra-v3.5.md](../output/qa-reports/round7-2026-05-06/functional/functional-test-report-ChiTra-v3.5.md) Section CT-014.

- ⚠️ <a id="r7-7-12-4"></a>**R7.7.12.4** 🆕 UI tiếng Việt thuần SCR-V.II-01/02
  - **Kết quả 2026-05-07:** PASS — SCR-V.II-01 list (12/13 nhóm Việt OK) + SCR-V.II-02 detail (10/10 Việt OK). 1 minor BUG-FR06-VN-001 Low: placeholder filter "Chọn quy mô **dn**" lowercase. [ui-audit-report-fr06-vietnamese-2026-05-06.md](../output/qa-reports/round7-2026-05-06/functional/ui-audit-report-fr06-vietnamese-2026-05-06.md)
  - **Note:** 8 status enum đầy đủ Việt hóa (Chờ tiếp nhận / Đang kiểm tra / Đang đánh giá / Đang thẩm định / Chờ phê duyệt / Đã duyệt / Đã thanh toán / Yêu cầu bổ sung / Từ chối). Workflow stepper 6 bước (spec ghi 12 — OBS-FR06-FUNC-002 chờ BA confirm gap). Lịch sử xử lý có gap i18n (action enum thô) → OBS-FR06-FUNC-005 chuyển sang R7.7.12.
- ⏳ <a id="r7-7-13"></a>**R7.7.13** 🔄 Báo cáo 38 TC `[need: ≥1 BC từ HD/VV/TVCS/CT/Đào tạo ready]`
- ⏳ <a id="r7-7-14"></a>**R7.7.14** 🔄 HĐ tư vấn (UC163 sub-resource v2.1) `[need: R7.4.A3 + R7.4.A1 ⏳]`
- ⏳ <a id="r7-7-15"></a>**R7.7.15** 🔄 CT HTPLDN 42 TC `[need: R7.6.4 🟢]`
- ⏳ <a id="r7-7-16"></a>**R7.7.16** ✏️ API 42 TC + 8 API inbound mock (v3.5 rename filter `cong_khai=1`) `[need: data upstream state cuối từ HD/VV/TVCS/Chi trả/CT/TVN]`
- ⏳ <a id="r7-7-17"></a>**R7.7.17** 🔄 Edge BR-EC-01..23 (4 BR scope) `[need: infra/wait/integration cho 19 BR còn lại]`

---

## Phase 8 — Cross-cutting + Profile + Permission

- 🟢 <a id="r7-8-1"></a>**R7.8.1** 🆕 Verify hard delete (DELETE → record không còn trong GET list) `[~0% — ready, item 9 dev list; mâu thuẫn SRS modal MD-XOA vẫn ghi xóa mềm]`
- 🟢 <a id="r7-8-2"></a>**R7.8.2** 🆕 Verify bỏ ClamAV (upload `.exe` → BE behavior, security regression risk) `[~0% — ready, item 10 dev list]`
- 🟢 <a id="r7-8-3"></a>**R7.8.3** 🆕 Verify bỏ lưu nháp scope hẹp (button [Lưu nháp] bỏ, state DU_THAO/NHAP/MOI_DANG_KY giữ) `[~0% — ready, scope HẸP verified từ SRS]`
- 🟢 <a id="r7-8-4"></a>**R7.8.4** 🆕 Profile + đổi MK self-service (ho-so-doi-mat-khau.md) `[~0% — ready, verify 3 mâu thuẫn FR-VIII-26]`
- 🟢 <a id="r7-8-5"></a>**R7.8.5** 🆕 Permission 49 entity × 11 role sample 40 TC/module `[~0% — ready, was R5 scope]`

---

## 🟥 Trụ E — Theo dõi unblock (xuyên suốt R7, không gate)

- 🟢 <a id="r7-e1"></a>**R7.E1** 🔄 HĐ tư vấn (FR-X3-01) — sub-resource VV/TVV `[~0% — ready, verify URL 404 đúng spec v2.1]`
- 🟢 <a id="r7-e2"></a>**R7.E2** 🔄 CT HTPLDN GĐ1 (FR-15) — verify 3 CT data còn `[~0% — ready, verify CT-001/002/003 còn]`
- ⚠️ <a id="r7-e3"></a>**R7.E3** 🔄 Chi trả (FR-06) — verify 100 record HSCT còn
  - **Kết quả 2026-05-07:** PARTIAL PASS — env có **70 HSCT** (HSCT000001..000070), thiếu 30 record so spec. 8/10 state đầy đủ + 4 quy mô (SIEU_NHO/NHO/VUA + UI Việt). Đủ data chạy 16/35 TC functional. **Gap CT-008/009/010**: tất cả 70 HSCT seed wide vi phạm BR-CALC-01 (DN đã chi > trần năm) → công thức MIN luôn clamp 0 ₫. Đã viết [data-seed-request-fr06-chi-tra-2026-05-07.md](../output/qa-reports/round7-2026-05-06/bug-reports/data-seed-request-fr06-chi-tra-2026-05-07.md) yêu cầu BE seed 7 HSCT mới.
- ⏳ <a id="r7-e4"></a>**R7.E4** 🔄 TV nhanh (FR-13.A) — ≥1 phiên tồn tại `[need: R7.6.2 + R7.6.3]`

---

## 🔓 Open issues — defer log bug khi gặp behavior thực tế

- **Item 3** — Migration `loai_tvv='NHT'` cũ sang NGUOI_HO_TRO. [trigger R7.4.A2/R7.7.2]
- **Item 6** — Migration DN cũ tạo bằng CB NV → có cần convert TK-first? [trigger R7.7.4]
- **Item 9** — DN không email/chưa ĐKKD vào hệ thống cách nào? [trigger R7.2.4]
- **Item 11** — NGAY_LE seed danh sách 2026 — BA cấp file Excel? [trigger R7.1.5]
- **SRS FR-10 v3.5** — 11 inconsistency + 10 câu BA. 3 hard block (Q1/Q2/Q3) block Tier 2 R7.7.8. [bug-report](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-srs-fr10-inconsistency.md)
- **SRS FR-07 v3.5** — 2 gap UI khi chạy R7.7.4 (filter Lĩnh vực textbox + cột Ngành nghề thừa).
- **SRS FR-06 v3.5** — 2 BA Q + LGSP integration thiếu. [ba-questions-fr06](../output/qa-reports/round7-2026-05-06/bug-reports/ba-questions-fr06-2026-05-06.md)
- **SRS FR-05 v3.5** — 7 defer items (SLA NĐ55 / migration `nguoi_ho_tro_id` / sandbox VNeID Tier 2 / BR-CALC-04 ID conflict 7.5 vs 7.8 / 3 transition không FR formal / 2 P0 privacy / BR-AUTH-08 exception TW). Chi tiết [session-handoff-r7-spec-sync.md](session-handoff-r7-spec-sync.md).
- **SRS FR-02 v3.5** — DA_PHAN_CONG (LỖI A) là typo SRS sao chép nhầm template từ FR-V.I-09 VU_VIEC, **KHÔNG block test** (Master truth = HOI_DAP 9 state, test plan đã đúng); FR-II-NEW-02 đã CĐT chốt 2026-05-02. R7.3.1.MoB seed qua UI Tab Mẫu phản hồi (deploy ✅ verified bug R7.1.1) — auto `pham_vi_ap_dung` theo cấp user. R7.3.1.TVN walk UI FR-13 ESCALATE (R7.6.2 ⏳). Chi tiết [session-handoff-r7-spec-sync.md](session-handoff-r7-spec-sync.md).

---

## Bug deploy gap

[bug-report-deploy-gap.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-deploy-gap.md) — 6 bug verified MCP (3 Major DEPLOY-001/002/003 + 2 Medium DEPLOY-004/006 + 1 Minor DEPLOY-005). + 2 bug FR-07 đã Closed: [bug-report-r7-0-6-fr-07-buttons.md](../output/qa-reports/round7-2026-05-06/bug-reports/bug-report-r7-0-6-fr-07-buttons.md). + 2 false positive (sub-menu NHT/TC TV) DROPPED — bài học `feedback_verify_ui_gap_role_permission`.
