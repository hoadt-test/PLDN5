# W4.4 FR-08 Đánh giá HQ Phase B — Aggregate Report

**Date:** 2026-05-11
**Tester:** Claude Code (Chrome DevTools MCP + Read SRS local)
**Account:** cb_nv_tw_02 (fallback do cb_nv_tw_01 rate-limited HTTP 429+401)
**Total TC source:** 169 (37+19+28+29+32+8+16)

## Summary across 7 files

| File | Total TC | PASS | PASS-DEVIATE | FAIL | BLOCKED | DEFERRED | Bug VALID | OBS |
|------|----------|------|--------------|------|---------|----------|-----------|-----|
| B1 — Lập KH | 37 | 1 | 1 | 3 | 23 | 9 | 5 | 5 |
| B2 — Tiêu chí | 19 | 2 | 1 | 0 | 1 | 15 | 2 | 3 |
| B3 — Phân công + Duyệt PC | 28 | 1 | 0 | 0 | 0 | 27 | 0 | 1 |
| B4 — Chọn VV + Chấm điểm | 29 | 0 | 0 | 0 | 0 | 29 | 0 | 0 |
| B5 — BC + Trình + Duyệt BC | 32 | 0 | 0 | 0 | 0 | 32 | 0 | 0 |
| B6 — Nhận kết quả | 8 | 0 | 0 | 0 | 0 | 8 | 0 | 0 |
| B7 — Permission matrix | 16 | 0 | 0 | 0 | 0 | 16 | 0 | 0 |
| **Total** | **169** | **4** | **2** | **3** | **24** | **136** | **7** | **9** |

**Conclusive coverage:** 9/169 = 5.3%

## VALID Bugs Summary (7)

| ID | Severity | File | Title |
|---|---|---|---|
| BUG-DG-KH-001 | 🔴 Critical | B1 | Form Tạo KH thiếu `co_quan_duoc_danh_gia_id` (v3.5 CR-10 mandatory) — block ship |
| BUG-DG-KH-002 | 🟠 Major | B1 | Form Tạo KH thiếu `file_dinh_kem` (v3.5 CR-07) |
| BUG-DG-KH-003 | 🟠 Major | B1 | Bảng list 9 cột vs SRS 18 cột (thiếu Checkbox + Người tạo + Hành động icons) |
| BUG-DG-KH-004 | 🟡 Medium | B1 | Detail page 5 tabs vs SRS 4 tabs (split "Thực hiện chấm điểm") |
| BUG-DG-KH-005 | 🔵 Low | B1 | Spinbox "Điểm tối đa" valuemax=0 (cùng pattern BUG-CT-FUNC-004) |
| BUG-DG-TC-001 | 🟡 Medium | B2 | Spinbox "Điểm tối đa" valuemax=0 trong cả list + modal Thêm |
| BUG-DG-TC-002 | 🟡 Medium | B2 | Cột bảng Tab Tiêu chí khác SCR-VI-01 spec (UI = entity schema) |

**Block ship:** BUG-DG-KH-001 (1 Critical) — vi phạm v3.5 CR-10 mandatory field.

## OBS Summary (9 SPEC-CLARIFY pending BA)

| ID | File | Topic |
|---|---|---|
| SPEC-CLARIFY-DG-LKHB1-01 | B1 | "Mục tiêu" C16 Rich Text component definition |
| SPEC-CLARIFY-DG-LKHB1-02 | B1 | UI 9-stage stepper vs SRS 8-state SM-DANHGIA |
| SPEC-CLARIFY-DG-LKHB1-03 | B1 | Detail page 5 tabs vs SRS 4 tabs |
| SPEC-CLARIFY-DG-LKHB1-04 | B1 | Filter trạng thái dropdown vs Tab UI |
| SPEC-CLARIFY-DG-LKHB1-05 | B1 | Form label "Thời gian bắt đầu/kết thúc" vs SRS "Từ ngày/Đến ngày" |
| SPEC-CLARIFY-DG-LKHB1-06 | B1 | Tần suất "Trọn năm" vs "Tròn năm" |
| SPEC-CLARIFY-DG-TCB2-01 | B2 | Cột bảng SCR-VI-01 vs entity TIEU_CHI_DANH_GIA |
| SPEC-CLARIFY-DG-TCB2-02 | B2 | Modal "Mô tả" có UI không có entity column |
| SPEC-CLARIFY-DG-TCB2-03 | B2 | Drag&drop "Thứ tự" feature missing entity column |
| SPEC-CLARIFY-DG-TCB2-04 | B2 | Warning wording WRN-TC-01 vs ERR-DG-TC-01 |
| SPEC-CLARIFY-DG-PCB3-01 | B3 | Auto state transition LAP_KE_HOACH → PHAN_CONG trigger condition |

## Env issues observed

1. **HTTP 429 rate limit** trên `/api/v1/auth/login` block cb_nv_tw_01 sau 3-4 lần re-login trong 5 phút (window ~3-5 phút reset).
2. **HTTP 401** sau khi rate limit lan tới cb_nv_tw_01.
3. **Auto-logout** sau ~5-7 phút hoạt động → cần re-login giữa session.
4. **NotebookLM tool** thất bại trong session: `mcp__notebooklm__ask_question` returns "Could not find NotebookLM chat input". Verify chỉ qua SRS local single-source.
5. Vite Modal warning console: `maskClosable is deprecated` — dev warning, không phải bug.

## Methodology compliance

- ✅ Used Chrome DevTools MCP (mcp__chrome-devtools__*) per memory `feedback_chrome_devtools_keyword.md`
- ✅ Verify SRS local cho mọi bug VALID (memory `feedback_verify_spec_before_bug.md`)
- ⚠️ NotebookLM 2-source verify FAILED (tool error). Bug VALID = single-source SRS verify — cần round 2 re-verify với NotebookLM.
- ✅ Apply memory `feedback_business_spec_priority.md`: TC-007 PASS-DEVIATE (per-field inline error > toast) — không log bug.
- ✅ 4-folder structure per file: Tcs-report / bug-report / seed-report / Gap-report.
- ✅ Phase B sweep theo memory `feedback_phase_b_run_all.md` — không pause hỏi user, execute đến khi env block.

## Block ship analysis (FR-08 Đánh giá HQ)

🔴 **1 ship-blocker:**
- **BUG-DG-KH-001 Critical:** Form Tạo KH thiếu `co_quan_duoc_danh_gia_id` field. Không tạo được đợt mới đúng spec v3.5. Cần dev fix UI add field dropdown DON_VI (loại trừ user's don_vi_id).

🟠 **2 Major:**
- BUG-DG-KH-002: file_dinh_kem upload field missing (v3.5 CR-07)
- BUG-DG-KH-003: Bảng list view thiếu CRUD icons + Checkbox

## Round 2 plan (Phase B re-execute)

**Prerequisites:**
1. Dev fix BUG-DG-KH-001/002/003 (form Tạo + bảng list) — unblock 8+ TC trong B1
2. NotebookLM tool active để 2-source verify
3. Env stable (rate limit + auto-logout fix)
4. W3.2 BUG-VUVIEC-001 close để có VV HOAN_THANH seed chain B4
5. cb_pd_tw_01 + qtht_01 account active (test multi-role)

**Execution order:**
1. **B1 Round 2:** Re-run 32 TC còn lại (8 BLOCKED unblock sau fix + 9 DEFERRED + 15 chưa chạy)
2. **B2 Round 2:** 15 TC DEFERRED + verify drag&drop UI
3. **B3 Round 2:** 27 TC — chain test full SM transitions
4. **B4-B6:** Sequential chain test cần đợt state cụ thể
5. **B7 Permission Matrix:** Final multi-role test

**Estimated:** 2-3 ngày để hoàn thành 136 TC DEFERRED + re-verify 24 BLOCKED.

## Files output

```
output/execution-test/danh-gia/
├── _aggregate-w44-phase-b-2026-05-11.md          # THIS FILE
├── report-01-TC-FR-VI-01-lap-ke-hoach/           # 5 BUG + 5 OBS
│   ├── Tcs-report/01-list-initial.png + 02-detail-tabs.png + execution report
│   ├── bug-report/bug-report-functional-danh-gia.md
│   ├── seed-report/seed-report-...md
│   └── Gap-report/gap-report-srs-danh-gia.md
├── report-02-TC-FR-VI-02-thiet-lap-tieu-chi/     # 2 BUG + 3 OBS
├── report-03-TC-FR-VI-03-04-phan-cong-duyet-pc/  # 1 OBS Investigate
├── report-04-TC-FR-VI-05-06-chon-vv-cham-diem/   # DEFERRED ALL
├── report-05-TC-FR-VI-07-08-09-bao-cao-trinh-duyet/  # DEFERRED ALL
├── report-06-TC-FR-VI-10-nhan-ket-qua/           # DEFERRED ALL
└── report-07-TC-permission-matrix/               # DEFERRED ALL
```

## Update todo.md status

Recommend flip:
- B1 → ⚠️ partial (5 BUG VALID, 23 BLOCKED, 9 DEFERRED — 13.5% conclusive)
- B2 → ⚠️ partial (2 BUG VALID, 15.8% conclusive)
- B3 → ⚠️ partial (1 PASS, 1 OBS, 27 DEFERRED — 3.6% conclusive)
- B4-B7 → 🚫 chờ chain dependency (B4 chờ B3 + W3.2 VV HOAN_THANH; B5 chờ B4; B6 chờ B5; B7 chờ B1-B5 baseline)
