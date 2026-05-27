# Seed Checklist — DANH_GIA_HQ Tier 3 (T2.B2)

**Phase:** P2 Block B Ngày 4-5 • **Plan ref:** [plan.md](../../../../tasks/plan.md) §P2 T2.B2 • **Date:** 2026-04-25 18:03 → 19:42
**Account:** `cb_nv_tw_01` (CB Nghiệp vụ TW 01)
**Method:** MCP Chrome DevTools — SCR-VI-01 `[+ Tạo kế hoạch]`
**Entry state target:** SM `LẬP KẾ HOẠCH` / DB `NHAP` (per `flow-module.md §11` + double-state per Gotcha §3.9)
**Input:** [seed-fixture.yaml > danh_gia_hq_variants[1]](../../../../input/data/seed-fixture.yaml#L1239) — variant 1 only (plan T2.B2 yêu cầu **1 kỳ + tiêu chí SUM=100%**)
**NotebookLM ref:** Pre-seed query (FR-VI-01 + FR-VI-02 SCR-VI-01) — flow đối chiếu trước khi chạy.

---

## Verdict: ⚠️ **PARTIAL PASS 1/2 sub-task** — đợt KH seed PASS, tiêu chí BLOCKED (UI miss feature)

**Sub-task break:**
| # | Sub-task | Status | Note |
|---|----------|:------:|------|
| 1 | Seed 1 đợt KH (entry state `LẬP KẾ HOẠCH`/`NHAP`) | ✅ PASS | DG-20260425-0001 created OK |
| 2 | Thêm tiêu chí với SUM=100% (BR-CALC-04) | 🚫 **BLOCKED** | UI Tab "Tiêu chí" thiếu nút `[+ Thêm tiêu chí]` + `[Nhập từ danh mục]` + action-bar `[Lưu]` (vi phạm SRS FR-VI-02 SCR-VI-01 row #29/#33/#34) |

**Root cause sub-task #2:** FE chưa build phần CRUD tiêu chí trên Tab 1 — table render header + empty placeholder "Chưa có tiêu chí đánh giá" + "Tổng trọng số: 0%" nhưng **0 button action** trong toàn page detail (verify `evaluate_script` toàn DOM: 18 visible buttons, tất cả là sidebar nav + "Quay lại danh sách"). Verified 2 lần: lần 1 sau seed đợt + lần 2 sau **re-login fresh** (loại trừ session/permission cache).

Bug log formal: [bug-report-seed-tier2-4.md §BUG-DANHGIA-TC-MISSING-R4](../bug-reports/bug-report-seed-tier2-4.md).

---

## Seed matrix — variant 1

| # | Variant | Tần suất | Đối tượng | Từ ngày fixture | Đến ngày fixture | Seeded | Mã đợt | UUID | Timestamp | Trạng thái |
|---|---------|----------|-----------|-----------------|------------------|:------:|--------|------|-----------|------------|
| 1 | Đợt sơ bộ 6 tháng đầu 2026 | SO_BO_6_THANG (UI: "Sơ bộ 6 tháng") | VU_VIEC (UI: "Vụ việc") | 01/01/2026 | 30/06/2026 | ✅ | `DG-20260425-0001` | `4a4df06c-9409-48f0-99d6-671fb35e4bd2` | 25/04/2026 19:30 | Lập kế hoạch (SM) |

**Total:** **1 đợt seeded / 0 BLOCKED tại bước "Lưu & Chuyển tiêu chí"**. POST 200 (modal tự đóng + list refresh + auto navigate `/danh-gia/ke-hoach/{uuid}`).

**Field input matrix:**

| # | Field SRS | Fixture value | UI submitted | UI persisted (display) | Status |
|---|-----------|---------------|--------------|-----------------------|:------:|
| 1 | `ten_dot` | "Đợt sơ bộ 6 tháng đầu 2026" | "Đợt sơ bộ 6 tháng đầu 2026" | "Đợt sơ bộ 6 tháng đầu 2026" | ✅ |
| 2 | `muc_tieu` | (full TT17/2025/TT-BTP context) | 154/2000 chars | "Đánh giá hiệu quả HTPLDN 6 tháng đầu 2026 theo TT17/2025/TT-BTP. Tổng hợp số Vụ việc hoàn thành, chất lượng tư vấn, thời gian xử lý và mức độ hài lòng DN." | ✅ |
| 3 | `tan_suat` | SO_BO_6_THANG | "Sơ bộ 6 tháng" (option 1/2) | "Sơ bộ 6 tháng" | ✅ |
| 4 | `tu_ngay` | 2026-01-01 | "01/01/2026" (DD/MM/YYYY) | **"31/12/2025"** | ⚠️ Timezone -1 day (Observation O2) |
| 5 | `den_ngay` | 2026-06-30 | "30/06/2026" | **"29/06/2026"** | ⚠️ Timezone -1 day (Observation O2) |
| 6 | `doi_tuong` | VU_VIEC | "Vụ việc" (option 1/3) | "Vụ việc" | ✅ |
| 7 | `ghi_chu` | "Đợt sơ bộ, số liệu sẽ gộp vào báo cáo tròn năm" | 46/2000 chars | "Đợt sơ bộ, số liệu sẽ gộp vào báo cáo tròn năm" | ✅ |

Evidence:
- [screenshots/danhgia-list-empty-before-seed.png](../screenshots/danhgia-list-empty-before-seed.png) — pre-seed empty state
- [screenshots/danhgia-form-filled-before-submit.png](../screenshots/danhgia-form-filled-before-submit.png) — form đầy đủ trước submit (run #1)
- [screenshots/danhgia-list-after-seed-1record.png](../screenshots/danhgia-list-after-seed-1record.png) — post-seed list 1 record DG-20260425-0001
- [screenshots/danhgia-detail-tab-tieuchi-empty.png](../screenshots/danhgia-detail-tab-tieuchi-empty.png) — Tab Tiêu chí thiếu button (run #1, post auth-refresh 401)
- [screenshots/danhgia-detail-no-criteria-buttons-CONFIRMED-FRESH.png](../screenshots/danhgia-detail-no-criteria-buttons-CONFIRMED-FRESH.png) — Tab Tiêu chí thiếu button **fresh login retry** (loại trừ session expire)

---

## Observations ngoài SRS

| # | Observation | Severity inferred | Workaround | Memory ref |
|---|-------------|-------------------|-----------|------------|
| O1 | Dropdown Tần suất option 2 hiển thị **"Trọn năm"** thay vì SRS spec **"Tròn năm"** (FR-VI-01 Inputs #3 enum `TRON_NAM` + bảng SCR-VI-01 form row #23 mapping label "Tròn năm"). Lỗi typo / UI copy issue, không chặn flow. | Trivial UI copy bug | Chấp nhận label hiện tại, log observation cho R5 design-review | — |
| O2 | **Timezone offset -1 day:** ngày nhập "01/01/2026" → UI display "31/12/2025" (lệch 1 ngày). Tương tự "30/06/2026" → "29/06/2026". Pattern giống `BUG-KHOAHOC-TIMEZONE` (R2) ghi chú trong plan.md `qa_htpldn_khoahoc_flow_round2 BE 502 publish + timezone -1`. | Major (data integrity, ảnh hưởng kỳ đánh giá: VV trong khoảng 01/01 → 30/06 có thể bị lệch nguồn) | Note observation, log formal Round 4 functional T4.9 (BE/FE timezone serialization) | regression cross-module timezone bug |
| O3 | Mục tiêu trên SRS spec quy định `C16 Rich Text` (FR-VI-01 SCR-VI-01 row #22), thực tế UI là `multiline textarea` (no rich text toolbar). | Minor (deviate UI spec, không chặn) | Note for R5 design-review | — |
| O4 | Mục tiêu **không hiển thị dấu `*` required** trên form UI (so với SRS Inputs #2 ràng buộc bắt buộc Y), tuy nhiên submit "Lưu & Chuyển tiêu chí" thành công khi có giá trị. Test edge negative để xác minh có required validation hay không (chưa test trong T2.B2 vì pure-seed mindset). | Minor (label observation) | Defer test required validation sang T4.9 functional | — |
| O5 | UI submit button label = **"Lưu & Chuyển tiêu chí"** đúng SRS row #27. Sau click, hệ thống KHÔNG auto-mở Tab 1 chi tiết — chỉ đóng modal + list refresh. Click lại mã đợt mới mở chi tiết. So với SRS hành vi expected = "Lưu + tự navigate Tab 1" → **deviate**. | Minor (UX deviate) | Click row mã đợt → vào detail; flow vẫn hoàn thành | — |
| O6 | `/api/v1/auth/refresh` trả 401 sau ~10 phút idle giữa các bước (xảy ra trong run #1 — đã re-login fresh để confirm bug Tab Tiêu chí không phải session issue). Pattern chung của BE refresh token hot, không chỉ riêng module DANH_GIA. | Minor (BE infra) | Re-login khi gặp; observe pattern frequency | — |
| O7 | Login bị kick lần đầu sau khi `take_screenshot` (run #1 step "list-empty"). Có thể là MCP devtools issue hoặc app-side reload trigger. Không repro lần 2 với sequence steps khác. | Trivial (transient) | Ignore — single-instance | — |

Observations log dạng note (không cấu thành bug formal trừ O2 timezone đã có precedent regression cần log Round 4) per memory `feedback_bug_must_have_srs_ref.md`.

---

## SRS deviation tracking (Tab Tiêu chí — bug evidence)

So sánh SRS FR-VI-02 SCR-VI-01 Tab 1 vs implementation thực tế trên `DG-20260425-0001`:

| # | SRS row | SRS spec | Implementation thực tế | Status |
|---|---------|----------|-----------------------|:------:|
| 28 | header Info card | Mã đợt + Tên đợt + Tần suất + Kỳ + Đối tượng read-only | ✅ Render đúng + bonus "Số VV đánh giá" + "Điểm trung bình" + "Mục tiêu" + "Ghi chú" | ✅ |
| 29 | Bảng tiêu chí Editable inline table | Cột STT/Tên TC/Mô tả/Trọng số/Điểm tối đa/Thứ tự/Hành động (Sửa/Xóa) | Render header table với cột "STT/Tên tiêu chí/**Nhóm tiêu chí**/Trọng số/Điểm tối đa/**Trạng thái**" — **deviate** ("Mô tả" → "Nhóm tiêu chí", "Thứ tự" missing, "Hành động" missing). Empty body. | ❌ |
| 30 | Tổng trọng số label realtime | "Tổng trọng số: {X}%" + 🟢 xanh / 🔴 đỏ | ✅ Render "Tổng trọng số: 0%" + text "(Tổng trọng số phải bằng 100%)" — không thấy color highlighting (test với SUM=0%, có thể chỉ trigger khi !=100% sau khi có rows) | ⏸️ Pending |
| 31 | WRN-TC-01 banner | Cảnh báo SUM != 100% | Không repro được vì chưa add tiêu chí | ⏸️ Pending |
| 32 | Link "Tham chiếu DM" UC109 | Popup chọn từ Danh mục tiêu chí | **Missing** | ❌ |
| 33 | Action `[+ Thêm tiêu chí]` / `[Nhập từ danh mục]` | C08 trigger thêm dòng / open multi-select popup | **Missing** | ❌ |
| 34 | Action-bar `[Hủy] [Lưu] [Lưu & Quay lại KH]` | C22 click → save | **Missing** | ❌ |

**Kết luận deviation:** 4/7 row Tab Tiêu chí thiếu/sai (29, 32, 33, 34). Đặc biệt #33 + #34 là **blocker hoàn toàn cho luồng nghiệp vụ FR-VI-02** — không thể CRUD tiêu chí, kéo theo SUM trọng số không thể đạt 100%, đợt KH không thể chuyển trạng thái lên `CHO_DUYET_PC` (BR-CALC-04 hard guard `ERR-DG-TC-01` per FR-VI-01 §Error Handling).

---

## Linkage verify (for downstream T3.9 SM-DANHGIA workflow)

| # | Link | Status |
|---|------|:------:|
| L1 | 1 đợt KH entry state `LẬP KẾ HOẠCH` (SM-DANHGIA Bước 1, plan v1.7) | ✅ DG-20260425-0001 trạng thái UI "Lập kế hoạch" |
| L2 | Double-state assert SM=`LẬP KẾ HOẠCH` vs DB field=`NHAP` (Gotcha §3.9 + plan v1.7 ref `logic-data §8 mục 2`) | ⏸️ DB không inspect được từ UI; defer T3.9 workflow phase verify qua API GET `/api/v1/dot-danh-gia/{uuid}` |
| L3 | Tiêu chí SUM=100% (BR-CALC-04) | 🚫 BLOCKED do bug UI miss CRUD tiêu chí — chặn cascade T3.9 SM-DANHGIA workflow (cần SUM=100% mới chuyển CHO_DUYET_PC) + T4.9 Functional 40 TC trở xuống |
| L4 | ≥3 VV `HOÀN THÀNH` trong kỳ đánh giá 01/01-30/06/2026 (T2.A2 prereq cho T3.9 happy) | ⏸️ Tier 2 VV seed entry `DA_TIEP_NHAN`, chưa lên `HOAN_THANH` → defer cho T3.3 SM-VUVIEC happy. Note: 7 VV current trong DB từ T2.A2 (count UI dashboard "Vụ việc tiếp nhận: 7"), chưa rõ rơi vào kỳ KH 01/01-30/06/2026 hay không (cần T4.9 / T3.9 verify). |

**Cascade impact downstream:**
- T3.9 SM-DANHGIA workflow happy 7 bước → **BLOCKED** at Bước 1→2 transition (`LẬP_KE_HOACH → PHAN_CONG`) do BR-CALC-04 SUM=100% guard. Mark `BLOCKED-CASCADE-DANHGIA-TC-MISSING` cho T3.9 cho đến khi dev fix BUG-DANHGIA-TC-MISSING-R4.
- T4.9 Functional 40 TC DANHGIA → 40 TC xoay quanh negative + alternative + edge — phần nào liên quan tiêu chí cũng cascade-skip.

---

## T2.B2 Gate Decision

**Status:** ⚠️ **PARTIAL** — Sub-task #1 PASS, Sub-task #2 BLOCKED do bug UI miss feature.

**Acceptance per plan.md §P2 T2.B2:**
> "1 kỳ + tiêu chí SUM=100% → seed-checklist-DANHGIA.md"

| Acceptance criterion | Status | Note |
|----------------------|:------:|------|
| 1 kỳ entry state | ✅ PASS | DG-20260425-0001 |
| Tiêu chí SUM=100% | 🚫 BLOCKED | UI miss feature (BUG-DANHGIA-TC-MISSING-R4 — FE chưa build) |

**Todo status:** `[~]` partial — đợt KH OK + cascade-block tiêu chí pending dev fix (legend plan §3 v1.5 PARTIAL = `BLOCKED-CASCADE`).

**Next action:**
- ✅ T2.B2 Sub-task #1 closed → 1 đợt KH ready cho linkage downstream metadata-only.
- 🚫 T2.B2 Sub-task #2 BLOCKED → escalate dev FR-VI-02 (FE Tab Tiêu chí CRUD) + log BUG-DANHGIA-TC-MISSING-R4 trong `bug-report-seed-tier2-4.md`.
- 🚫 Cascade-block T3.9 SM-DANHGIA workflow (cần SUM=100% trước khi chuyển PHAN_CONG) → mark `BLOCKED-CASCADE-DANHGIA-TC-MISSING` chờ dev fix.
- ⏸️ Defer test BR-CALC-04 SUM=100% (realtime tính + banner WRN-TC-01 + guard ERR-DG-TC-01) sang T3.9/T4.9 sau khi dev fix.
- ⏸️ Re-test variant 2 (Đợt tròn năm 2025) + variant 3 (Đợt sơ bộ 6 tháng cuối 2025) khi nâng scope plan từ "1 kỳ" → "3 kỳ" (post fix UI Tab Tiêu chí).
- ⚠️ Observation O2 timezone -1 day candidate cho log formal cùng pattern KHOAHOC R2 — defer T4.9 functional triage cross-module timezone bug.

**P2 Block B status update:** T2.B2 PARTIAL (1 đợt seed OK, tiêu chí blocked). Tổng P2 Block B: T2.B1 HDTV (chưa thực hiện) / T2.B2 ⚠️ PARTIAL / T2.B3 KHOCH (chưa) / T2.B4 CHITRA (chưa) / T2.B5 TVNHANH (chưa).

---

*Run #1: 2026-04-25 17:54-18:09 — đợt KH PASS DG-20260425-0001 + Tab Tiêu chí no-button (auth-refresh 401)*
*Run #2 (verify fresh): 2026-04-25 19:40-19:45 — re-login + click row → confirm Tab Tiêu chí 0 button = bug, không phải session*
*QA AI via Claude Code + Chrome DevTools MCP | Phase P2 Block B*
