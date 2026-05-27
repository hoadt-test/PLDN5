# TODO — Round 4 QA Execution Checklist (v1.3)

**Plan ref:** [plan.md](plan.md) • **Start:** 2026-04-24 • **Target end:** 2026-05-29 (**5 tuần — pure phase**)
**Flow strategy:** Smoke → Seed → Workflow → Functional → Chi tiết + UI + Regression (theo §3.2 + §8.3 + §8.4 test-strategy)
**Account convention:** per `input/users.csv` — `qtht_01..03`, `cb_nv_{tw,bn,dp}_01..03`, `cb_pd_{tw,bn,dp}_01..03`, `cg/dn/nht/tvv_01..03`, `admin`. Fallback `_01 → _02 → _03`.
**Cascade-block rule:** module BLOCKED do upstream → mark + skip sang module kế.
**Gate policy:** hold-for-review bắt buộc C1, C2, C3, C4, C5.

Status legend: `[ ]` todo • `[~]` in-progress • `[x]` done clean • `[p]` partial-pass (có pending verify — ghi rõ defer đi đâu) • `[!]` blocked • `[c]` cascade-blocked • `[s]` skipped

**Bug-report workflow (plan v1.4):** Mỗi phase có 1 file consolidated trong `output/qa-reports/round4-2026-04-24/bug-reports/`:
- **P1 Block B** → `bug-report-seed-tier0-1.md` (T1.B1 + T1.B2 + T1.B3)
- **P2** → `bug-report-seed-tier2-4.md` (T2.*)
- **P3** → `bug-report-workflow-phase.md` (8 SM)
- **P4** → `functional/{module}/bug-report-{module}.md` (per module)
- Seed phase (P1-P2): typically 0 new bug (pure seed mindset — rule `feedback_bug_must_have_srs_ref.md`); chủ yếu track R1 regressions + observations. New SRS-ref bugs vẫn log ngay khi gặp.
- Task checklist chỉ tóm tắt, detail bug vào file consolidated.

**Checkpoint workflow (plan v1.5):** Sau mỗi phase complete, QA **bắt buộc tạo** file `output/qa-reports/round4-2026-04-24/_checkpoint-P{N}.md` tổng hợp 12 section (tasks rollup, acceptance vs actual, gate decision, bugs, regressions, observations, cascade-block, data seeded, metrics, risks, next-phase readiness, sign-off). File là input chính cho user tại C-gate review. Reference: [_checkpoint-P1.md](../output/qa-reports/round4-2026-04-24/_checkpoint-P1.md).

---

## Decisions log (2026-04-24)

- **Q1 Scope** → Full 16/16 module. Chi trả + TV Nhanh: data BE-synced.
- **Q2 Permission** → Full ~1.000 TC, tách **Round 5 riêng** ([plan-round5-permission.md](plan-round5-permission.md)).
- **Q3 Checkpoint** → Hold-for-review all gates C1-C5.
- **Q4 Cascade** → BLOCKED-CASCADE, chuyển module kế, không dừng round.
- **v1.3 restructure** → Pure phase, mỗi tuần 1 giai đoạn strategy.
- **v1.6 sync flow-module (2026-04-24 chiều)** → Đồng bộ với refactor `input/flow-module.md` + `input/quy-trinh-nghiep-vu/02-thu-tu-module.md` (tách FR-15 2 giai đoạn, FR-09 Biểu mẫu lên BƯỚC 2, thêm §16 FR-16 API). **Không dời task** — C1 giữ sign-off. 2 note patches bắt buộc đọc trước khi chạy: T2.C1 (seed CT_HTPLDN KH only, DOT_BC dời T3.8) + T3.8 (test 2 phase tuần tự SM-KH-CTHTPL trước, SM-DOT-BC sau khi Tier 3 có data). Detail: [plan.md §Change log v1.6](plan.md) + memory `qa_htpldn_flow_order_sync`.
- **v1.7 plan review delta (2026-04-25)** → 5 patches sau khi đối chiếu fresh-derive với `flow-module.md` + `logic-data.md` + `test-strategy.md`. Source: [plan-review-2026-04-25.md](plan-review-2026-04-25.md):
  - **Patch 1 (todo.md T1.B1):** Split `CAU_HINH_PHAN_CONG` Case A (CB only — đã có) vs Case B (TVV — defer sau T3.1 ACTIVE).
  - **Patch 2 (plan.md §3):** Surface 5 Gotcha checklist từ `logic-data.md §8` vào C-gate (VV bypass / KHOAHOC SRS contradict / CHITRA negative no-add / TVNHANH 2 path / DANHGIA double-state).
  - **Patch 3 (plan.md §4 P3 + todo.md):** Thêm **T3.9 SM-DANHGIA** (gap với strategy §6) — happy 7 bước theo `flow-module §11` + double-state assert. C3 gate chuyển 8 SM → 9 SM.
  - **Patch 4 (plan.md §5):** Thêm **R11 risk** HSPL prolonged BLOCKED + day-count escalation policy (D7=2026-05-01 deadline).
  - **Patch 5 (todo.md P4 T4.1-T4.6):** Annotate Upstream prereq + Cascade-skip cho 6 module P0 theo `logic-data.md §3` bảng FR-code.

---

## P0 — Prep (0.5 ngày, 2026-04-24)

- [x] **T0.1** Verify env + MCP + 11 vai trò login qua `users.csv` v2 → `_prep-log.md` *(10/11 PASS CMS + DN expected-block API-only; MCP 0 crash; env HTTP 200)*
- [x] **T0.2** Archive `round3-2026-04-20/` → `_archive/`; create `round4-2026-04-24/` skeleton *(11 subfolder ready per plan §9)*
- [x] **C0 auto-gate** → auto-continue P1

---

## P1 — GĐ 0 Smoke + GĐ 1 Seed Tier 0-1 (Tuần 1, 2026-04-25 → 05-01)

### Block A: Smoke (Ngày 1-2)

- [p] **T1.A1** Smoke 16 module × 5 role major (admin, cb_nv_tw_01, cb_pd_tw_01, cb_nv_bn_01, cb_nv_dp_01); verify Chi trả + TV Nhanh có data BE-synced → `smoke-test-report.md` *(14/16 click-thru PASS; M16 API N/A by design; **M14 HĐ TV PENDING-VERIFY defer T3.3 SM-VUVIEC** — fallback qua VV detail tab chưa test vì VV 0 record; 5/5 roles sidebar PASS; Chi trả + TV Nhanh 0 record → cascade-block registry)*

### Block B: Seed Tier 0-1 (Ngày 3-5)

- [p] **T1.B1** Seed Tier 0 QTHT (DM + DV + TK + SLA + PHAN_CONG + BIEU_MAU) qua `qtht_01` → `seed-checklist-QTHT.md` *(6/7 checks PASS: DM Lĩnh vực PL 12/≥6, DM Loại DN 5/≥4, DON_VI 83/≥5, 3 TAI_KHOAN, SLA hệ số=2>1, BIEU_MAU up; **PC Tab 2 MISS** — chỉ 1 section HD + 0 record, VV section missing → defer T3.2; observations: fixture code mismatch + thiếu HOP_DONG + Loại DN semantic quy mô vs legal form)*
  - **v1.7 patch — CAU_HINH_PHAN_CONG split case A/B (logic-data §1.5):**
    - **Case A — chỉ map CB phụ trách:** dùng TK CB từ Tier 0 (đã có sẵn) → seed ngay sau Tier 0. Đủ cho smoke FR-II-06 phân công Hỏi đáp + FR-V.I-09 phân công Vụ việc cấp CB NV. **Status:** PC Tab 2 hiện missing → defer reseed sau khi UI ready (T3.2 entry).
    - **Case B — map TVV phụ trách:** cần TVV `DANG_HOAT_DONG` → **dời sang sau P3 T3.1 SM-TVV happy PASS** (TVV qua workflow CB PD duyệt → ACTIVE). Khi đó revisit SCR-VIII-06 Tab 2 → seed mapping Lĩnh vực PL ↔ TVV. Đủ cho TC P1 "ưu tiên gợi ý TVV theo lĩnh vực" ở T4.1 HOI_DAP + T4.3 VUVIEC.
    - **Acceptance Case B:** Mapping ≥1 lĩnh vực ↔ ≥1 TVV ACTIVE seeded successfully → unblock T4.1/T4.3 các TC liên quan TVV-priority. Nếu Case B chưa seed → T4.1/T4.3 skip TC liên quan, defer sang Round 5 hoặc functional retry sau.
- [x] **T1.B2** Seed Tier 1 DN 6 variants qua `cb_nv_tw_01` → `seed-checklist-DN.md` *(6/6 PASS: DN-HNI-0001/0002, DN-HPG-0001/0002, DN-DNG-0001/0002; quy mô input = persist output; auto-gen `DN-{TINH}-{SEQ}` đúng BR-DATA-04; R1 regressions BUG-DN-004/005 vẫn present; float precision loss ≥50 tỷ reproduced — observations, không log bug)*
- [x] **T1.B3** Seed Tier 1 TVV 6 variants entry MOI_DANG_KY → `seed-checklist-TVV.md` *(**PASS 6/6** sau retry-3 2026-04-24 ~15:06-15:20 — `BUG-TVV-001-R4` **closed-verified**. Dev merged layer 2 (submit handler dayjs → ISO 8601) + layer 3 (BE error localization). 6 TVV entry `MOI_DANG_KY`: `TVV-BTP-TW-0001..0006`. UUIDs: fd76f004 / 63640ce9 / 09ef865d / 5bd3b075 / 6e9dfdf5 / df8f6a64. POST body field `ngaySinh` đúng format `YYYY-MM-DD` (1985-03-15 / 1980-07-22 / 1978-11-05 / 1975-02-18 / 1990-06-30 / 1988-09-12); BE 201 Created × 6 (reqid=258, 291, 304, 318, 330, 343). Cascade M2 TVV UN-BLOCKED — T3.1 SM-TVV / T3.3 VV Bước 3+ / T3.4 TVCS / T4.2 CG-TVV / T4.5 TVCS / P5 cross-module TVV↔VV giờ sẵn sàng. Evidence: [screenshots/tvv-retry3-success-6-list.png](../output/qa-reports/round4-2026-04-24/screenshots/tvv-retry3-success-6-list.png).)*

- [x] **C1 human-review** → ✅ **PASS — user go** (2026-04-24 ~15:30 sau retry-3 full fix). Input: [_checkpoint-P1.md](../output/qa-reports/round4-2026-04-24/_checkpoint-P1.md). Advance to P2 Seed Tier 2-4 immediately.

---

## P2 — GĐ 1 Seed Tier 2-4 xong hẳn (Tuần 2, 05-02 → 05-08)

> Pure seed mindset: CHỈ entry state. KHÔNG advance workflow. KHÔNG switch account. Bug gặp → note, không log (log ở T4).

### Block A: Seed Tier 2 (Ngày 1-3)

- [x] **T2.A1** Seed HOI_DAP 6 variants entry MOI → `seed-checklist-HOIDAP.md` *(**PASS 6/6** sau retry-1 2026-04-24 17:23-17:37 — `BUG-HDCR-500-R4` **closed-verified**. Initial 15:30 BLOCKED 6/6 BE 500 (reqid=553+555); dev merged fix giữa 15:32→16:11; QA retry Pha 1 canary fixture #2 (Beta/THUE/DVC) 17:25 PASS reqid=192 POST 201; Pha 2 seed 4 fixture còn lại (Gamma/Delta/Epsilon/Zeta) 17:32-17:37 PASS. 6 HD entry `MOI`: HD-20260424-002..007. UUIDs: 0b051db1 / 9d5b504a / cab92f6e / ccfa36c3 / f4a43279 / 51166651. Note fallback KDTM cho fixture #3 (HOP_DONG) + #4 (DOANH_NGHIEP) — dropdown FE thiếu 2 enum (obs R1 regression, không log). Cascade M4 HOI_DAP UN-BLOCKED — T3.2 SM-HOIDAP / T4.1 Functional 36 TC / P5 HD→KHOCH auto ready. Evidence: [screenshots/hoidap-t2a1-pass-6of6-list.png](../output/qa-reports/round4-2026-04-24/screenshots/hoidap-t2a1-pass-6of6-list.png).)*
- [x] **T2.A2** Seed VU_VIEC 6 variants entry DA_TIEP_NHAN → `seed-checklist-VUVIEC.md` *(**PASS 6/6** — 2 session 2026-04-24: session 1 @ 15:44-15:50 seed VV1-3 (Alpha/Lao động+Beta/Thuế+Gamma/KDTM fallback) + session 2 resume @ 15:57-16:04 seed VV4-6 (Delta/SHTT/Điện thoại + Epsilon/Đất đai/Trực tiếp + Zeta/KDTM fallback/Trực tiếp). Mã VV-BTP-TW-20260424-001..006. UUIDs: 3eac5c09 / a0b988e7 / 9554b8a6 / f106270e / 001bf602 / 99b06ceb. Deadline auto T+10 LV = 08/05/2026 đồng nhất (BR-CALC-04 OK). 5 form obs ngoài SRS track trong checklist (tieu_de + loai_hinh required không có trong SRS; kênh VV ≠ kênh HD; DM thiếu HOP_DONG+DOANH_NGHIEP → fallback KDTM; deadline OK). Cascade M3 VU_VIEC UN-DEFERRED — T3.3/T4.3/P5 cross-module ready full 6 variants. Evidence: [screenshots/vv-seed-complete-6-of-6.png](../output/qa-reports/round4-2026-04-24/screenshots/vv-seed-complete-6-of-6.png). **Note v1.6:** fixture `vu_viec_variants` có 7 records; #7 là `scenario_reserve` cho T3.3 test Admin reopen, không seed ở T2.A2.)*
- [x] **T2.A3** Seed TV_CHUYEN_SAU 6 variants entry TIEP_NHAN → `seed-checklist-TVCS.md` *(**PASS 6/6** sau retry-1 2026-04-24 20:25-20:35 — `BUG-TVCS-CR-R4` **closed-verified**. Dev fix FE routing `/tv-chuyen-sau/tao-moi` — giờ mount CREATE form thay vì detail view; `GET /noi-dung-tu-van-cs/tao-moi` 400 không còn fire. 6 TVCS entry `Tiếp nhận`: TVCS-20260424-0001..0006. UUIDs: 0b1391b1 / fad49a55 / 071475d9 / 490596a0 / 98318245 / 260b51f7. V5 Epsilon bị mất khi `/auth/refresh` 500 redirect /login giữa seed → re-login + re-create PASS. 6 observations (UI hình thức label ≠ SRS enum: HO_SO/TRUC_TIEP/TRUC_TUYEN vs HO_SO/VIDEO_CALL/DIEN_THOAI; HOP_DONG enum missing dropdown → fallback KDTM; "Invalid Date" leak list column; form thiếu `ngay_tu_van` field; `/auth/refresh` 500 instability; back button detail không navigate). Cascade M5 TV_CHUYEN_SAU UN-BLOCKED — T3.4 SM-TVCS / T4.5 Functional 44 TC / T5.1 tc-tvcs-chitiet / P5 TVCS↔VV + TVCS↔CG/TVV ready. Evidence: [screenshots/tvcs-retry1-pass-6of6-list.png](../output/qa-reports/round4-2026-04-24/screenshots/tvcs-retry1-pass-6of6-list.png).)*
- [!] **T2.A4** Seed HO_SO_PHAP_LY_DN 6 variants (nguồn: `seed-fixture.yaml > ho_so_phap_ly_dn_variants[1..6]` — add fixture v2.3 2026-04-24) → `seed-checklist-HSPL.md` *(**BLOCKED 0/6** — `BUG-HSPL-TAB-R4` Critical 2026-04-24 17:04-17:10: **regression broader BUG-QLDN-UI-001** (UI Round 1 2026-04-22, 2 ngày chưa fix). FE tab "Hồ sơ" trong SCR-V.III-02 render placeholder "Chức năng đang phát triển" trên 100% DN (verified DN-HNI-0001 + DN-HPG-0001 universal); 2 tab khác "Vụ việc" + "Lịch sử" cùng placeholder (3/4 tab DN detail broken). BE endpoint không tồn tại — 6 biến thể `/api/v1/ho-so-*` + `/api/v1/doanh-nghieps/{id}/ho-so-phap-ly` đều trả 404 `ERR-SYS-00-04-01`. Route alt `/ho-so-phap-ly-dn` FE 404. Full-stack missing feature, không có workaround pure-seed. Cascade E07 HSPL → P5 T5.4 cross-module DN/VV/HSPL + Preset P1 Tab #2 verify. See [bug-report-seed-tier2-4.md](../output/qa-reports/round4-2026-04-24/bug-reports/bug-report-seed-tier2-4.md) + [seed-checklist-HSPL.md](../output/qa-reports/round4-2026-04-24/seed/seed-checklist-HSPL.md). **Re-test khi dev fix:** dùng fixture v2.3.1 6 variants — SRS ref FR-X.1-04 UC150, screen MH-07.2 tab Hồ sơ Pháp lý DN, enum loai_ho_so = GIAY_PHEP/HOP_DONG/GIAY_CN/QUYET_DINH/KHAC, entry state HIEU_LUC.)*
- [ ] **T2.A5** Seed M6 Đào tạo — **4 sub-entity** theo `flow-module §8` + `seed-fixture v2.3 §Tier 2 Đào tạo` (gộp 1 task, acceptance ≥1 record/sub):
  - [ ] **T2.A5a** CTDT (M6.1-parent) 4 entry `DU_THAO` — `chuong_trinh_dao_tao_variants[1..4]` → `seed-checklist-CTDT.md`
  - [ ] **T2.A5b** KHOA_HOC (M6.1) 6 entry `DU_THAO` mapped CTDT — `khoa_hoc_variants[1..6]` → `seed-checklist-KHOAHOC.md` *(known R2 blocker CTDT approval → cascade-block nếu fail)*
  - [ ] **T2.A5c** BAI_GIANG (M6.2) 6 entry `KÍCH HOẠT` — `bai_giang_variants[1..6]` → `seed-checklist-BAIGIANG.md` *(⚠️ verify UI: SRS FR-III-08/09 Inputs không có `trang_thai` field, chỉ `cong_khai` boolean. Nếu form không có state "KÍCH HOẠT" → log bug fixture deviate SRS)*
  - [ ] **T2.A5d** NGAN_HANG_CH **7** + DE_KIEM_TRA 3 (M6.3) entry `KÍCH HOẠT`/`DỰ THẢO` — `ngan_hang_ch_variants[1..7]` + `de_kiem_tra_variants[1..3]` → `seed-checklist-NHCH.md` + `seed-checklist-DEKT.md` *(Fix count v1.6: fixture #7 Luật đất đai 2024 cần cho de_kiem_tra[3])*
  - [ ] **T2.A5e** GIANG_VIEN (M6.4) **6** entry `ĐANG HOẠT ĐỘNG` — `giang_vien_variants[1..6]` → `seed-checklist-GIANGVIEN.md` *(Fix count v1.6 + ⚠️ verify UI: SRS FR-III-11 line 827 enum `DANG_GIANG_DAY/TAM_DUNG`, fixture dùng "ĐANG HOẠT ĐỘNG" — verify label thực tế form)*

### Block B: Seed Tier 3 + verify BE-synced (Ngày 4-5)

- [ ] **T2.B1** Seed HOP_DONG_TV 6 variants (N:N VV bất kỳ state) → `seed-checklist-HDTV.md`
- [ ] **T2.B2** Seed DANH_GIA_HQ (1 kỳ + tiêu chí SUM=100%) → `seed-checklist-DANHGIA.md`
- [ ] **T2.B3** Seed KHO_CAU_HOI 6 thủ công CHO_DUYET → `seed-checklist-KHOCH.md`
- [ ] **T2.B4** Verify BE-synced HO_SO_CHI_TRA ≥3 record → `seed-checklist-CHITRA.md` (cascade-block nếu rỗng)
- [ ] **T2.B5** Verify BE-synced TV_NHANH_PHIEN ≥3 record → `seed-checklist-TVNHANH.md` (cascade-block nếu rỗng)

### Block C: Seed Tier 4 (Ngày 5)

- [ ] **T2.C1** Seed CT_HTPLDN KH entry `DU_THAO` only (GĐ1 Kế hoạch, `flow-module.md §4`) → `seed-checklist-CTHTPLDN.md`
  - ⚠️ **v1.6 patch:** DOT_BC (GĐ2, `flow-module.md §13`) entry `TAO_DOT` **pure-seed impossible** (guard CT phải `DANG_THUC_HIEN`) → dời sang **T3.8 workflow phase**. T2.C1 chỉ seed 1 KH entry `DU_THAO`.

- [ ] **C2 human-review** → all 11 entity Tier 2-4 có ≥1 Sample ID → user **go / hold**

---

## P3 — GĐ 2 Workflow xong hẳn (Tuần 3, 05-09 → 05-15)

> 8 SM × ~1 ngày/SM. Mỗi SM: happy + reject + auto-transition + guard. Account switch theo `flow-module.md`.

- [ ] **T3.1** Workflow SM-TVV (happy + YEU_CAU_BS + reject + guard xóa) — `cb_nv_tw_01` → `cb_pd_tw_01` → `workflow-test-report-TVV.md`
- [ ] **T3.2** Workflow SM-HOIDAP (happy + auto-transition + reject + phân công) → `workflow-test-report-HOIDAP.md`
- [ ] **T3.3** Workflow SM-VUVIEC (happy + YEU_CAU_BS x3→TU_CHOI + immutability) → `workflow-test-report-VUVIEC.md`
- [ ] **T3.4** Workflow SM-TVCS (happy + auto HOAN_THANH→CHO_PD + auto-save 30s) → `workflow-test-report-TVCS.md`
- [ ] **T3.5** Workflow SM-KHOAHOC (happy 10 bước + HUY cascade + SM-DKDT) → `workflow-test-report-KHOAHOC.md`
- [ ] **T3.6** Workflow SM-CHITRA (happy + reject + over-cap + immutability) → `workflow-test-report-CHITRA.md` (cascade-block if T2.B4)
- [ ] **T3.7** Workflow SM-TVNHANH (happy + HET_HAN + full-text) → `workflow-test-report-TVNHANH.md` (cascade-block if T2.B5)
- [ ] **T3.8** Workflow SM-CT_HTPLDN 2 phase tuần tự → `workflow-test-report-CTHTPLDN.md`
  - Phase A: **SM-KH-CTHTPL** (GĐ1 Kế hoạch, `flow-module.md §4`): happy 8 state `DU_THAO → DA_CONG_BO → DANG_THUC_HIEN → HOAN_THANH`. Test SỚM (chỉ cần Tier 0-1).
  - Phase B: **SM-DOT-BC** (GĐ2 Đợt BC, `flow-module.md §13`): happy 6 state `TAO_DOT → DA_TONG_HOP`, auto-transition kép, BC ĐP+BN → TW (BR-FLOW-08). Chờ sau phase A + Tier 3 (VV/Đào tạo) có ≥1 record trong kỳ.
  - Cascade-block lưu ý: nếu T3.6 CHITRA cascade-block thì phase B vẫn test được chỉ số VV/Đào tạo.

- [ ] **T3.9** Workflow SM-DANHGIA (v1.7 — gap fill, `flow-module.md §11`) → `workflow-test-report-DANHGIA.md`
  - Happy 7 bước: `LAP_KE_HOACH → PHAN_CONG → CHO_DUYET_PC → THUC_HIEN → BAO_CAO → CHO_PHE_DUYET → HOAN_THANH`. Account: `cb_nv_tw_01` → `cb_pd_tw_01` → đánh giá viên (1 TVV ACTIVE) → `cb_nv_tw_01` → `cb_pd_tw_01`.
  - Reject: CB PD từ chối PC → `LAP_KE_HOACH`; từ chối BC → `BAO_CAO`.
  - **Gotcha §3 bắt buộc:** assert SM=`LAP_KE_HOACH` vs DB=`NHAP` cùng tồn tại (logic-data §8 mục 2).
  - BR check: BR-CALC-04 SUM trọng số tiêu chí = 100%; auto sinh BC TT17 sau bước 5; immutability sau `DANG_DANH_GIA`.
  - Prereq: T2.B2 DANH_GIA_HQ seeded + ≥3 VV `HOÀN THÀNH` trong kỳ (cần T3.3 SM-VUVIEC happy đã chạy với ≥3 record).
  - Cascade-block if: T3.3 VV chưa đủ ≥3 HOÀN THÀNH → mark `BLOCKED-CASCADE-VV-INSUFFICIENT`, defer test sau T3.3 PASS.

- [ ] **C3 human-review** → 9 SM happy 100% (TVV/HD/VV/TVCS/KHOAHOC/CHITRA/TVNHANH/CTHTPLDN/DANHGIA) + 5 Gotcha asserted → user **go / hold**

---

## P4 — GĐ 3 Functional xong hẳn (Tuần 4, 05-16 → 05-22)

> Skip happy (đã cover T3). Test negative + alternative + edge + smoke-auth 40 TC/module lồng trong.

### Ngày 1 — Core business

- [ ] **T4.1** Functional HOI_DAP 36 TC → `functional-test-report-HOIDAP.md` *(prereq: M1 DN entry + CAU_HINH_PHAN_CONG Case A đã seed (T1.B1); Case B optional cho TC ưu tiên TVV theo lĩnh vực — cần T3.1 PASS. Cascade-skip if Case B chưa seed → defer TC liên quan TVV-priority Round 5)*
- [ ] **T4.2** Functional CG/TVV 31 TC → `functional-test-report-CGTVV.md` *(prereq: M2 TVV entry T1.B3 ✅ + 1 TVV ACTIVE qua T3.1 cho dropdown phân công)*
- [ ] **T4.3** Functional VUVIEC 35 TC → `functional-test-report-VUVIEC.md` *(prereq: M1 DN + M2 TVV ACTIVE (sau T3.1) + CAU_HINH_SLA T1.B1 + DM "Loại hình HT"+"Lĩnh vực PL". Cascade-skip if T2.A4 BLOCKED → skip TC tab HSPL liên kết only, các TC khác chạy bình thường)*

### Ngày 2

- [ ] **T4.4** Functional DN 18 TC → `functional-test-report-DN.md` *(prereq: Tier 0 DM "Loại DN"+"Tỉnh thành"+auto-suggest NĐ39/2018. Tab #2 Hồ sơ PL chỉ test sau khi T2.A4 unblock; Tab #3+#4 phụ thuộc downstream — log "tested in P5 cross-module" nếu prereq chưa đủ)*
- [ ] **T4.5** Functional TVCS 44 TC → `functional-test-report-TVCS.md` *(prereq: M1 DN + 1 CG/TVV ACTIVE sau T3.1. 3 UC API inbound UC149/UC151/UC153 — test negative-only Round 4 (BLOCKED do thiếu LGSP). Cascade-skip if CG chưa ACTIVE → skip TC phân công CG)*
- [ ] **T4.6** Functional KHOAHOC 40 TC → `functional-test-report-KHOAHOC.md` *(prereq: T2.A5a CTDT entry + T2.A5e GIANG_VIEN ACTIVE + (optional) T2.A5d NHCH cho TC tạo đề KT. Cascade-skip if T2.A5b KHOA_HOC BLOCKED (R6 risk: CTDT approval block) → skip TC KH workflow, sub-menu BAI_GIANG/NHCH/GIANG_VIEN test độc lập)*

### Ngày 3

- [ ] **T4.7** Functional Dashboard 34 TC → `functional-test-report-DASHBOARD.md`
- [ ] **T4.8** Functional Quản trị HT 32 TC → `functional-test-report-QTHT.md`
- [ ] **T4.9** Functional Đánh giá HQ 40 TC → `functional-test-report-DANHGIA.md`

### Ngày 4

- [ ] **T4.10** Functional Biểu mẫu 38 TC → `functional-test-report-BIEUMAU.md`
- [ ] **T4.11** Functional TV Nhanh 39 TC → `functional-test-report-TVNHANH.md`
- [ ] **T4.12** Functional Chi trả 30 TC → `functional-test-report-CHITRA.md`

### Ngày 5

- [ ] **T4.13** Functional Báo cáo 38 TC → `functional-test-report-BAOCAO.md`
- [ ] **T4.14** Functional HDTV 29 TC → `functional-test-report-HDTV.md`
- [ ] **T4.15** Functional CT HTPLDN 42 TC → `functional-test-report-CTHTPLDN.md`
- [ ] **T4.16** Functional API chia sẻ 42 TC → `functional-test-report-API.md`
- [ ] **T4.17** Edge BR-EC-01..23 → `edge-report.md`

- [ ] **C4 human-review** → P0 100% + P1 ≥90% + 0 Blocker/Critical → user **go / hold**

---

## P5 — §8.4 TC chi tiết + UI + Regression + Summary (Tuần 5, 05-23 → 05-29)

- [ ] **T5.1** TC chi tiết field-level (BVA/EP/XSS qua `/bmad-testarch-test-design`) cho 6 module P0:
  - [ ] HOI_DAP → `tc-hoidap-chitiet.md`
  - [ ] CG/TVV → `tc-cgtvv-chitiet.md`
  - [ ] VUVIEC → `tc-vuviec-chitiet.md`
  - [ ] DN → `tc-dn-chitiet.md`
  - [ ] TVCS → `tc-tvcs-chitiet.md`
  - [ ] KHOAHOC → `tc-khoahoc-chitiet.md`
- [ ] **T5.2** UI/UX /design-review 16 module → 16× `design-review-report-{module}.md`
- [ ] **T5.3** Regression re-test round-3 bugs (≥80% closed) → `regression-round4-report.md`
- [ ] **T5.4** Cross-module 6 flow (DN↔VV, TVV↔VV, HD↔PD, HD→KHOCH auto, DN/VV/HSPL, VV↔CHITRA) → `cross-module-report.md`
- [ ] **T5.5** Non-functional (perf < 3s, XSS/CSRF/session) → `nonfunc-report.md`
- [ ] **T5.6** Test Summary Round 4 → `test-summary-round4.md` (G1-G9 + cascade-block registry + release recommendation)

- [ ] **C5 human-signoff** → **accept Round 4 → kick off [Round 5 Permission Matrix](plan-round5-permission.md)** / redelivery / defer

---

## Cascade-block registry (populate khi xảy ra)

| Module BLOCKED | Upstream cause | Reason code | Affected downstream |
|---------------|----------------|-------------|---------------------|
| M6 Chi trả (HO_SO_CHI_TRA) | DVC/LGSP BE-sync empty 0 record (smoke T1.A1) | `BLOCKED-UPSTREAM-SYNC-MISSING` | P2 T2.B4, P3 T3.6, P4 T4.12 |
| M12 TV Nhanh (TV_NHANH_PHIEN) | Cổng PLQG BE-sync empty 0 record (smoke T1.A1) | `BLOCKED-UPSTREAM-SYNC-MISSING` | P2 T2.B5, P3 T3.7, P4 T4.11 |
| ~~M2 TU_VAN_VIEN~~ | ~~BUG-TVV-001-R4 Critical — FE ProForm DatePicker~~ | ~~`BLOCKED-FE-DATEPICKER-BROKEN`~~ | ✅ **UNBLOCKED 2026-04-24 retry-3** — dev full-fix merged, 6/6 TVV seeded PASS. T1.B3 `[x]`. T3.1/T3.3/T3.4/T4.2/T4.5/P5 cross-module ready. |
| ~~M4 HOI_DAP~~ | ~~BUG-HDCR-500-R4 Critical BE 500 regression~~ | ~~`BLOCKED-BE-500-HOIDAP`~~ | ✅ **UNBLOCKED 2026-04-24 17:37 retry-1** — dev merged BE fix, 6/6 HD seeded PASS (HD-20260424-002..007). T2.A1 `[x]`. T3.2/T4.1/P5 HD→KHOCH ready. |
| ~~M5 TV_CHUYEN_SAU~~ | ~~BUG-TVCS-CR-R4 Critical — FE routing bug~~ | ~~`BLOCKED-FE-ROUTE-BUG-TAO-MOI`~~ | ✅ **UNBLOCKED 2026-04-24 20:35 retry-1** — dev fix FE route, `[+ Tạo mới]` mount CREATE form đúng; 6/6 TVCS seeded PASS (TVCS-20260424-0001..0006). T2.A3 `[x]`. T3.4/T4.5/T5.1/P5 TVCS cross-module ready. |
| **E07 HO_SO_PHAP_LY_DN** | **BUG-HSPL-TAB-R4 Critical** — **regression broader BUG-QLDN-UI-001** (UI Round 1 2026-04-22 chưa fix sau 2 ngày). FE tab "Hồ sơ" trong SCR-V.III-02 placeholder "Chức năng đang phát triển" universal 100% DN; 2 tab kế ("Vụ việc" + "Lịch sử") cùng placeholder. BE endpoint 6 biến thể `/api/v1/ho-so-*` đều 404 `ERR-SYS-00-04-01` — chưa build. Route alt `/ho-so-phap-ly-dn` FE 404. Full-stack missing, không workaround pure-seed. (Phát hiện 2026-04-24 17:04-17:10. **Day count tracking — v1.7:** D1=2026-04-25, D7=2026-05-01 escalation deadline. Status as of 2026-04-25: D1 — chưa fix.) | `BLOCKED-FE-HSPL-TAB-PLACEHOLDER + BE-ENDPOINT-MISSING` | **T2.A4 + P5 T5.4 cross-module DN/VV/HSPL + flow-module Preset P1 Tab #2 verify** — Per R11 risk plan v1.7: nếu D7 chưa fix → mark P5 T5.4 phần HSPL `BLOCKED-CASCADE` permanent Round 4, defer Round 5 |

---

## Next: Round 5 — Permission Matrix & Data Isolation

Kick off sau C5 sign-off. Có thể song song dev hotfix Round 4 bugs.

- Plan: [plan-round5-permission.md](plan-round5-permission.md)
- Todo: [todo-round5.md](todo-round5.md)
- Scope: 11 role × 16 module × entity × CRUD ~1.000 TC + DI-01..09 deep
- Timeline: 1.5 tuần
