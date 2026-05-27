# Plan Review 2026-04-25 — Fresh-derive vs plan v1.6

**Mục đích:** User yêu cầu lên plan test full project (dựa `flow-module.md` + `logic-data.md` + `test-strategy.md`) và đối chiếu với [plan.md](plan.md) v1.6 để đề xuất update/bổ sung.

**Phương pháp:** (1) Build plan fresh-derived từ 3 input — không peek plan.md. (2) So sánh với plan v1.6. (3) Đề xuất concrete patches có rank.

**Verdict tổng quan:** Plan v1.6 đã match 3 input gần như 1:1 (đã sync 2026-04-24 sau khi flow-module refactor). **Không cần rewrite** — chỉ 5 patches gap + 2 enhancement đáng làm. State hiện tại: P1 done sign-off C1, P2 in-progress (3/16 task done, 1 BLOCKED, 12 pending).

---

## Section 1 — Plan fresh-derived từ 3 input

### 1.1 Dependency graph (5 LỚP DATA)

```
LỚP 1 QUẢN TRỊ (QTHT pre-seed)              ← prereq tất cả
   DANH_MUC + DON_VI + TAI_KHOAN + CAU_HINH_SLA + BIEU_MAU
                       │
                       ▼ + Cấu hình Phân công (xen kẽ — Case A trước Tier 1, Case B sau)
LỚP 2 MASTER DATA                            ← song song
   DOANH_NGHIEP · TU_VAN_VIEN · BIEU_MAU · CT_HTPLDN GĐ1 Kế hoạch
                       │
                       ▼
LỚP 3 GIAO DỊCH LÕI                          ← cần Lớp 2
   VU_VIEC · HOI_DAP · TV_CHUYEN_SAU · KHOA_HOC (+ HSPL_DN)
                       │
                       ▼
LỚP 4 HẬU KỲ                                 ← cần Lớp 3 state cuối
   HOP_DONG_TV · HO_SO_CHI_TRA · DANH_GIA_HQ · KHO_CAU_HOI
   ⚠️ Chi trả (10) + Phiên TV Nhanh (12A) BLOCKED-UPSTREAM-SYNC
                       │
                       ▼
LỚP 5 ĐẦU RA                                 ← read-only aggregate
   CT_HTPLDN GĐ2 Đợt BC · BAO_CAO 23 loại · Dashboard 9 KPI · API 18 outbound
```

**Iron rule:** Seed xong LỚP N rồi mới chạm LỚP N+1. Bỏ qua = tab rỗng / workflow block / KPI = 0.

### 1.2 Phase mapping (4 GĐ × pure-phase)

| Phase | GĐ | Mục tiêu | Output gate |
|-------|-----|----------|-------------|
| **P0 Prep** | — | Verify env + 11 role login + tool MCP + archive round trước | Auto-gate |
| **P1 Smoke + Seed Lớp 1+2** | GĐ 0 + GĐ 1 (partial) | Smoke 16 module × 5 role major; seed QTHT + DN + TVV (+ BIEU_MAU + CT_HTPLDN GĐ1 nếu cần) | Hold-for-review C1 |
| **P2 Seed Lớp 3+4** | GĐ 1 (complete) | 11 entity entry state: HD/VV/TVCS/HSPL/Đào tạo (4 sub)/HDTV/DANH_GIA/KHOCH/CT_KH; verify BE-sync Chi trả/TV Nhanh | Hold-for-review C2 |
| **P3 Workflow** | GĐ 2 | 8 SM walk lifecycle (TVV/HD/VV/TVCS/KHOAHOC/CHITRA/TVNHANH/CT_HTPLDN 2 phase) — happy + reject + auto + guard | Hold-for-review C3 |
| **P4 Functional** | GĐ 3 | 16 module functional (negative + alternative + edge) + smoke-auth 40 TC/module + BR-EC-01..23 | Hold-for-review C4 |
| **P5 Chi tiết + UI + Regression + Summary** | §8.4 + Lệnh 5 | TC chi tiết BVA/EP/XSS cho 6 module P0 + /design-review 16 module + regression + cross-module + non-func + summary | Human sign-off C5 → Round 5 |

**Tổng timeline:** 5 tuần (T1→T5) + 1.5 tuần Round 5 permission matrix riêng.

### 1.3 Acceptance criteria (G1..G9)

| # | Tiêu chí | Ngưỡng | Source |
|---|---------|--------|--------|
| G1 | P0 pass rate | 100% | strategy §10.1 |
| G2 | P1 pass rate | ≥ 90% | strategy §10.1 |
| G3 | Blocker/Critical open | 0 | strategy §10.1 |
| G4 | Authorization smoke 40 TC/module | 100% | strategy §5 |
| G5 | 8 SM happy path | 100% | strategy §6 |
| G6 | Data isolation DI-01..09 sample | ≥1 module/scenario PASS | strategy §5.2 |
| G7 | Audit log CUD trace | full | strategy §10.1 |
| G8 | UI deviation vs Prototype | Minor/Trivial only | strategy §8.3 |
| G9 | TC chi tiết field-level (6 module P0) | sinh ≥30 TC/module | strategy §8.4 |

### 1.4 Cascade-block rule

Module M[i] BLOCKED do upstream → mark `BLOCKED-CASCADE + reason code`, chuyển module kế cùng tier, **không dừng round**. Loại khỏi pass-rate denominator.

**Reason code chuẩn (strategy §7.0c):** `EXTERNAL_API` | `AUTO_TRANSITION` | `TIME_TRAVEL` | `CRON_DEPENDENT` | `UI_BUG` | `ENDPOINT_404` | `FORM_VALIDATION` | `WORKFLOW_STUCK`.

### 1.5 Pre-known BLOCKED (không chạy qua UI)

| Module | Lý do | Reason code | Workaround |
|--------|-------|-------------|-----------|
| HO_SO_CHI_TRA (LỚP 4) | DN nộp Mẫu 01 qua DVC/LGSP — không có nút [+ Thêm mới] | `EXTERNAL_API` | Chờ BE inject SQL/test API |
| TV_NHANH_PHIEN (LỚP 4) | DN gửi từ chat Cổng PLQG | `EXTERNAL_API` | Chờ integration |
| Inbound 8 API (LỚP 5) | JWT LGSP chưa có | `EXTERNAL_API` | Chờ infra |

Negative test bắt buộc: verify CB NV **KHÔNG thấy** nút `[+ Thêm mới]` trên SCR-V.II-01 (Chi trả). Có = BUG.

### 1.6 Bước 1.5 — CAU_HINH_PHAN_CONG (logic-data §1.5 — KEY INSIGHT)

`CAU_HINH_PHAN_CONG` (SCR-VIII-06 Tab 2) **không thuần Lớp 1** — phụ thuộc TVV `DANG_HOAT_DONG`. Có 2 case seed:

| Case | Map với ai | Thứ tự thực hiện |
|------|-----------|------------------|
| **A — chỉ map CB phụ trách** | TK CB có sẵn từ QTHT | Làm ngay sau Lớp 1 |
| **B — map TVV phụ trách** | TVV `DANG_HOAT_DONG` | Phải làm sau khi TVV qua workflow CB PD duyệt (sau P3 SM-TVV) |

→ **Smoke test Phân công Hỏi đáp/Vụ việc** phải dùng Case A trước (TVV chưa active), test full scenario ưu tiên TVV theo lĩnh vực ở P4 sau khi Case B sẵn sàng.

### 1.7 Gotcha (logic-data §8)

1. **Vụ việc bypass 2 state thủ công** (`MỚI TẠO` + `CHỜ TIẾP NHẬN`) — khi DVC integration xong test lại 9 state.
2. **Đánh giá HQ double-state**: SM=`LAP_KE_HOACH` vs DB=`NHAP` — assert cả 2.
3. **Kho Q&A 2 nguồn**: `THU_CONG` (có duyệt) vs `TU_DONG` (auto từ HD `DA_DUYET`, bỏ qua duyệt) — test tách rõ.
4. **CT HTPLDN 2 giai đoạn**: GĐ1 Kế hoạch test sau QTHT độc lập; GĐ2 Đợt BC chỉ chạy khi CT `DANG_THUC_HIEN` + Lớp 3+4 có data trong kỳ.
5. **Chi trả là module DUY NHẤT chặn nhập tay** — verify negative.
6. **KHOA_HOC `DA_CONG_KHAI`** có trong DB ENUM nhưng Phụ lục C.2 SRS bỏ sót transition — confirm với BA.

---

## Section 2 — Plan v1.6 hiện trạng + status

### 2.1 Match với plan fresh

| Aspect | Plan fresh | Plan v1.6 | Match? |
|--------|-----------|-----------|--------|
| 5 LỚP / 4 GĐ phase pure | ✅ | ✅ Restructure v1.3 | ✅ |
| 5 phase P0..P5 + 5 C-gate hold-for-review | ✅ | ✅ §3 | ✅ |
| Cascade-block rule + reason code | ✅ | ✅ §2 (cascade) + bảng Q3 | ✅ |
| Pre-known BLOCKED (Chi trả + TV Nhanh) | ✅ | ✅ T2.B4/B5 + R8 risk | ✅ |
| 8 SM + 16 module functional + 6 TC chi tiết P0 + UI 16 + regression | ✅ | ✅ T3.1-3.8 + T4.1-4.16 + T5.1-5.6 | ✅ |
| CT HTPLDN tách 2 giai đoạn | ✅ | ✅ T2.C1 + T3.8 (sync v1.6) | ✅ |
| FR-09 Biểu mẫu lên BƯỚC 2 | ✅ | ✅ comment v1.6 (chưa task riêng — xem gap §3.3) | ⚠️ |
| Bước 1.5 CAU_HINH_PHAN_CONG case A vs B | ✅ logic-data §1.5 | ⚠️ T1.B1 nhắc PC preset 2 module nhưng KHÔNG split case A/B | ⚠️ |
| Gotcha 6 mục logic-data §8 | ✅ | ⚠️ phần lớn implicit trong T3 workflow, chưa surface checklist | ⚠️ |
| Account convention `_01/02/03` + fallback | ✅ | ✅ §1 + R2 | ✅ |
| MCP primary + gstack fallback | ✅ | ✅ §7 | ✅ |
| 568 TC functional + ~1.000 TC permission tách Round 5 | ✅ | ✅ G4 + plan-round5-permission.md | ✅ |
| Bug-report consolidated per phase + checkpoint file | ✅ enhancement v1.4/v1.5 | ✅ §8 + §3 | ✅ |

### 2.2 Status hiện tại (per todo.md)

- **P0 (T0.1-T0.2):** ✅ done
- **P1 Block A (T1.A1):** [p] partial — M14 HĐ TV pending-verify defer T3.3; Chi trả/TV Nhanh 0 record cascade-block
- **P1 Block B (T1.B1-T1.B3):** ✅ done sign-off C1 (T1.B1 [p] PC Tab 2 missing defer T3.2)
- **P2 Block A (T2.A1-T2.A5):**
  - T2.A1 HOI_DAP ✅ done (BUG-HDCR-500-R4 closed)
  - T2.A2 VUVIEC ✅ done
  - T2.A3 TVCS ✅ done (BUG-TVCS-CR-R4 closed)
  - **T2.A4 HSPL ❌ BLOCKED** — BUG-HSPL-TAB-R4 Critical Open (regression broader BUG-QLDN-UI-001 từ 2026-04-22)
  - T2.A5 Đào tạo (5 sub) ⏸ pending
- **P2 Block B+C (T2.B1-T2.C1):** ⏸ pending
- **P3-P5:** ⏸ pending

**3 cascade-block active:** M6 Chi trả (BE-sync empty), M12 TV Nhanh (BE-sync empty), E07 HSPL (full-stack missing). 3 đã unblock: TVV/HOIDAP/TVCS.

---

## Section 3 — Delta gaps + đề xuất patches

> Rank theo impact × urgency. Mỗi patch có recommend ON/OFF với rationale.

### Patch 1 (HIGH — recommend APPLY) — Surface Bước 1.5 CAU_HINH_PHAN_CONG case A/B

**Gap:** Plan v1.6 T1.B1 chỉ nói "PC có preset 2 module (HD+VV)" nhưng không tách Case A (CB-only, làm ngay) vs Case B (TVV-included, chờ sau P3 SM-TVV duyệt). Hiện T1.B1 [p] vì PC Tab 2 missing — defer T3.2 vẫn dùng Case A gặp chính rủi ro này.

**Patch:** Thêm vào todo.md sub-bullet T1.B1:
```
- [p] T1.B1 ... → seed-checklist-QTHT.md
  - Case A (CB phụ trách only): seed ngay sau Tier 0 — đủ cho smoke FR-II-06 + FR-V.I-09
  - Case B (TVV phụ trách): defer sau P3 T3.1 SM-TVV happy (TVV ACTIVE) → revisit lúc T4.1 functional HOI_DAP
```

Acceptance: T4.1 HOI_DAP P1 TC "ưu tiên gợi ý TVV theo lĩnh vực" có thể chạy sau khi seed Case B.

### Patch 2 (HIGH — recommend APPLY) — Add Gotcha checklist surface vào C-gate

**Gap:** 6 gotcha logic-data §8 chỉ implicit trong T3 workflow, dễ bị bỏ qua khi viết workflow-test-report. Đặc biệt:
- VUVIEC bypass 2 state (T3.3)
- DANH_GIA double-state (T3.X — note: P3 không có T3 cho DANH_GIA, ⚠️ xem patch 3)
- Kho Q&A 2 nguồn (T3.7 hoặc T2.B3)
- KHOA_HOC `DA_CONG_KHAI` SRS contradiction (T3.5)

**Patch:** Thêm vào plan.md §3 Phase Map sau bảng C-gate:
```markdown
**Gotcha bắt buộc check trong workflow-test-report:**
- T3.3 VUVIEC: assert bypass `MỚI TẠO`+`CHỜ TIẾP NHẬN`, entry thẳng `DA_TIEP_NHAN`. Khi DVC integration → re-test full 9 state.
- T3.5 KHOAHOC: confirm với BA về SRS Phụ lục C.2 thiếu transition `DA_DUYET → DA_CONG_KHAI` (xem flow-module §8.1 lưu ý).
- T3.7 TVNHANH/Kho Q&A: tách 2 path test — `THU_CONG` (CB PD duyệt) vs `TU_DONG` (auto từ HD `DA_DUYET`, bỏ qua duyệt).
- T3.6 CHITRA: negative bắt buộc verify SCR-V.II-01 KHÔNG có nút `[+ Thêm mới]` (BUG nếu có).
- (Move to T4.9) DANH_GIA: assert SM=`LAP_KE_HOACH` vs DB=`NHAP` cùng lúc.
```

### Patch 3 (HIGH — recommend APPLY) — Thêm T3.X SM-DANHGIA vào P3

**Gap:** Plan v1.6 P3 list 8 SM: TVV, HOIDAP, VUVIEC, TVCS, KHOAHOC, CHITRA, TVNHANH, CT_HTPLDN. **Thiếu SM-DANHGIA** mặc dù `flow-module.md §11` có flow 7 bước với double-state `LAP_KE_HOACH / NHAP`. Test-strategy §6 cũng list 8 SM nhưng KHÔNG bao gồm DANHGIA — đây là gap cả strategy lẫn plan.

**Patch:** Thêm task T3.9 vào plan.md P3:
```
T3.9 Workflow SM-DANHGIA (happy 7 bước + reject + double-state assert)
- Account: cb_nv_tw_01 → cb_pd_tw_01 → đánh giá viên (1 TVV)
- Prereq: T2.B2 DANH_GIA_HQ seeded + ≥3 VV HOÀN THÀNH trong kỳ (cần T3.3 VV happy xong)
- Acceptance: SM=LAP_KE_HOACH/DB=NHAP cả 2 verified; tự sinh BC TT17 sau bước 5; BR-CALC-04 SUM trọng số = 100%
- Output: workflow-test-report-DANHGIA.md
```

Update G5: "8 SM" → "9 SM" (thêm DANHGIA).

**Tradeoff:** P3 thêm 1 task → có thể overrun T3 1 ngày. Mitigation: T3.9 chỉ cần ~30 phút (CRUD + 7 bước, không đa role lồng).

### Patch 4 (MEDIUM — recommend APPLY) — Re-prioritize T2.A4 HSPL khi BLOCKED kéo dài

**Gap:** T2.A4 BLOCKED từ 2026-04-24, regression broader UI-Round-1 (3 ngày chưa fix). Plan v1.6 chỉ cascade-block và pass tiếp T2.A5. Nhưng E07 HSPL BLOCK Preset P1 Tab #2 → ảnh hưởng P5 T5.4 cross-module DN/VV/HSPL.

**Patch:** Thêm vào plan.md §5 Risk Register row mới:
```
| R11 | E07 HSPL full-stack missing kéo dài >5 ngày → block Preset P1 Tab #2 verify ở P5 T5.4 | Medium | High | (a) Escalate dev BE+FE owner cụ thể, daily check status; (b) Nếu day 7 chưa fix → log Preset P1 Tab #2 part als BLOCKED-CASCADE permanent in Round 4, defer P5 T5.4 phần HSPL sang Round 5 sau khi dev fix |
```

Update todo.md Cascade-block registry: thêm cột "Day count + escalate target".

### Patch 5 (MEDIUM — recommend APPLY) — Bổ sung "Phụ thuộc upstream" annotation cho T4 functional

**Gap:** P4 T4.1-T4.16 list module + TC count nhưng KHÔNG annotate "phụ thuộc upstream nào". Khi cascade-block lan → tester mất thời gian re-derive. Logic-data §3 đã có bảng FR-code → prereq → downstream rất tốt — nên embed.

**Patch:** Re-arrange plan.md §4 P4 mỗi task thêm 1 dòng:
```
T4.1 Functional HOI_DAP 36 TC → functional-test-report-HOIDAP.md
   Upstream prereq: M1 DN entry + M2 TVV ACTIVE + CAU_HINH_PHAN_CONG Case B (T1.B1 follow-up)
   Cascade-skip if: T2.A1 BLOCKED (currently OK ✅) hoặc Case B chưa seed
T4.3 Functional VUVIEC 35 TC → functional-test-report-VUVIEC.md
   Upstream prereq: M1 DN + M2 TVV ACTIVE + CAU_HINH_SLA + (optional T2.A4 HSPL nếu test tab linked)
   Cascade-skip if: T1.B3 BLOCKED hoặc T2.A4 BLOCKED ảnh hưởng phần liên kết HSPL only
T4.12 Functional CHITRA 30 TC → functional-test-report-CHITRA.md
   Upstream prereq: T2.B4 BE-sync record ≥3
   Cascade-skip if: T2.B4 cascade-block (currently ❌ flagged)
... (16 module)
```

Mode quick: chỉ thêm cho 6 module P0 (HD/VV/CG-TVV/DN/TVCS/KHOAHOC) trong patch này, defer 10 module còn lại sang patch 5b nếu user muốn full.

### Patch 6 (LOW — recommend OPTIONAL) — Add T5.7 Final regression + smoke replay

**Gap:** P5 T5.6 summary là task cuối, nhưng KHÔNG có "smoke replay" ở cuối Round 4 để xác nhận không có regression giữa T1 và T5 (5 tuần là khoảng dài, có thể có incident-driven changes).

**Patch:** Thêm task tùy chọn:
```
T5.7 Smoke replay 16 module × 2 role (admin + cb_nv_tw_01) — verify không có regression sau 5 tuần
- Time: 30 phút
- Acceptance: 16/16 module render OK, login/logout OK
- Defer to Round 5 nếu T5.6 đã trễ
```

**Tradeoff:** Thêm 30 phút T5. Recommend OPTIONAL — chỉ làm nếu T5 không slip.

### Patch 7 (LOW — recommend OPTIONAL) — Permission Bước 1.5 Case B early seed in P3

**Gap:** Hiện kế hoạch seed Case B "sau P3 T3.1 SM-TVV". Nhưng T4.1 HOI_DAP cần Case B → nếu không seed sớm trong P3 sẽ block T4.

**Patch:** Thêm note vào T3.1:
```
T3.1 Workflow SM-TVV
... happy path PASS → ngay sau seed CAU_HINH_PHAN_CONG Case B (TVV ACTIVE map vào lĩnh vực) → unblock T4.1 prereq
```

Hoặc tách T3.1.5 task riêng. Recommend OPTIONAL — Patch 1 đã cover điểm này ở mức todo.md sub-bullet.

---

## Section 4 — Recommendation summary

**Top recommend (APPLY 4 patches):** P1 + P2 + P3 + P4 + P5 (limited 6 P0 modules).
- Tổng effort: ~30 phút edit plan.md/todo.md
- Risk: Low (chỉ surface info đã có, không thay đổi timeline)
- Impact: HIGH — tránh 3 gap thật (DANHGIA SM thiếu, gotcha implicit, HSPL BLOCKED kéo dài chưa có escalation policy) + 2 enhancement (CAU_HINH_PHAN_CONG case split, T4 prereq annotation)

**Skip:** P6 (smoke replay) + P7 (Case B early seed task riêng) — duplicated với P1+P2 ở mức nhẹ.

**Quyết định cho user:**

| Option | Action | Time | Risk |
|--------|--------|------|------|
| **A (recommend)** | Apply P1+P2+P3+P4+P5 patches → tôi update plan.md/todo.md theo concrete diff | ~30 phút | Low |
| B | Apply selective subset (chọn patch nào) | ~10-20 phút | Low |
| C | Keep file plan-review này as standalone artifact, không touch plan.md/todo.md | 0 phút | None |
| D | Reject all, plan v1.6 đủ | 0 phút | Medium (gap DANHGIA SM thật sự miss) |

**Tôi recommend Option A** — patches đều là surface gap đã verify từ 3 input file, không phá vỡ work hiện tại, không slip timeline. Đặc biệt P3 (SM-DANHGIA) là gap thật sự bỏ sót cả strategy.

---

## Section 5 — Concrete diff sẵn sàng apply (preview)

> Nếu user chọn Option A, tôi sẽ apply các diff dưới. Preview để user verify.

### Diff 1: plan.md §3 Phase Map — thêm Gotcha checklist (Patch 2)

Sau bảng C-gate, insert block ~10 lines.

### Diff 2: plan.md §4 P3 — thêm T3.9 SM-DANHGIA (Patch 3)

Sau T3.8 CT_HTPLDN, insert task T3.9 ~5 lines.

### Diff 3: plan.md §4 P4 — thêm Upstream prereq annotation 6 module P0 (Patch 5)

Mỗi task T4.1/T4.2/T4.3/T4.4/T4.5/T4.6 thêm 2 dòng prereq + cascade-skip note.

### Diff 4: plan.md §5 Risk — thêm R11 HSPL kéo dài (Patch 4)

Thêm 1 row.

### Diff 5: plan.md §10 Change log — thêm v1.7

```
2026-04-25 v1.7 — Plan review delta sau khi đối chiếu fresh-derive với flow-module/logic-data/test-strategy.
  - Add T3.9 SM-DANHGIA (gap so với strategy §6).
  - Surface Gotcha checklist 5 mục vào §3 Phase Map (avoid implicit-only).
  - Add R11 risk HSPL prolonged BLOCKED escalation policy.
  - Annotate T4.1-T4.6 (6 P0 modules) với Upstream prereq + cascade-skip note.
  - todo.md T1.B1 split CAU_HINH_PHAN_CONG case A/B.
  Nguồn: tasks/plan-review-2026-04-25.md.
```

### Diff 6: todo.md T1.B1 — split case A/B (Patch 1)

Update sub-bullet.

### Diff 7: todo.md P3 — thêm T3.9 (Patch 3)

Thêm 1 dòng giữa T3.8 và C3 review.

### Diff 8: todo.md P4 6 module P0 — annotate prereq (Patch 5)

Mỗi task T4.1/T4.2/T4.3/T4.4/T4.5/T4.6 cần thêm `*(prereq: ...; cascade-skip if: ...)*`.

---

**Quyết định, user?** A (apply tất cả) / B (cherry-pick) / C (keep standalone) / D (reject)?
