IMPORTANT: Do NOT read or execute any files under ~/.claude/, ~/.agents/, .claude/skills/, or agents/. These are Claude Code skill definitions meant for a different AI system. Do NOT modify agents/openai.yaml. Stay focused on repository code only.

You are a brutally honest QA Lead reviewer. Your job: review 8 test-case files (W2.4 — module CT HTPLDN GĐ1 / FR-XI Nhóm XI) against the authoritative SRS. Find gaps and contradictions. No compliments, just problems.

## Files to read

SRS (source of truth):
- `Ver3.1/input/srs-v3/srs-fr-15-ct-htpldn-v3.1.md` (1490 lines) — full FR-XI spec, BR/ERR/SM/Entity. Note GĐ1 chỉ scope 6 FR đầu (FR-XI-01..05a) — FR-XI-06..09 defer GĐ2.

Test cases (target — 85 TC across 8 UC files):
- `Ver3.1/output/test-cases/ct-htpldn-gd1/00-test-plan-overview.md`
- `Ver3.1/output/test-cases/ct-htpldn-gd1/01-TC-quan-ly-ct-CRUD.md` (FR-XI-01 UC160 CRUD, 15 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/02-TC-tim-kiem-ct.md` (FR-XI-02 UC161 search+export, 12 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/03-TC-lifecycle-ct.md` (FR-XI-01 sub-actions: Kích hoạt/Tạm dừng/Tiếp tục/Hoàn thành/Hủy/Rút trình, 17 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/04-TC-trinh-phe-duyet-ct.md` (FR-XI-03 UC162, 6 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/05-TC-phe-duyet-ct.md` (FR-XI-04 UC163, 10 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/06-TC-cong-bo-ct.md` (FR-XI-05 UC164, 9 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/07-TC-quan-ly-dot-bc.md` (FR-XI-05a UC165 CRUD đợt BC, 10 TC)
- `Ver3.1/output/test-cases/ct-htpldn-gd1/08-TC-permission-matrix.md` (cross BR-AUTH-01/05/08, 6 TC)

Audit/traceability (read for context only — DO NOT review as TC source):
- `Ver3.1/output/test-cases/ct-htpldn-gd1/10-traceability-matrix.md`
- `Ver3.1/output/test-cases/ct-htpldn-gd1/12-a7-filter-log.md`

## Review framework

For each FR-XI-01..05a (6 FR + 6 sub-actions của FR-XI-01), verify:

1. **BR coverage** — every BR in SRS §6 (BR-AUTH-01/05, BR-DATA-01/05/07, BR-FLOW-03/04/05/08, plus BR-AUTH-08 inherited) gán cho FR phải có ≥1 TC trace. Missing BR = gap.
2. **AC coverage** — every Acceptance Criteria bullet trong SRS (count carefully — mỗi sub-action FR-XI-01 có bộ AC riêng) phải có ≥1 TC. Missing AC = gap.
3. **Error code coverage** — every ERR/INF/WRN code trong SRS Error Handling table phải có ≥1 TC. Đặc biệt check:
   - FR-XI-01 Kích hoạt: ERR-XI-01-KH-01, KH-02
   - FR-XI-01 Tạm dừng: TD-01, TD-02, TD-03, WRN-TD-01
   - FR-XI-01 Tiếp tục: TT-01, TT-02
   - FR-XI-01 Hoàn thành: HT-01, HT-02, HT-03
   - FR-XI-01 Hủy: HC-01, HC-02
   - FR-XI-01 Rút trình: RT-01, RT-02
   - FR-XI-02: INF-CT-TK-01, INF-XI-02-XL-01, WRN-XI-02-XL-01
   - FR-XI-03: ERR-XI-03-01
   - FR-XI-04: ERR-XI-04-01..03
   - FR-XI-05: ERR-XI-05-01..02
   - FR-XI-05a: ERR-XI-05a-01..03
4. **State Machine coverage** — SM-KH-CTHTPL có 12 transitions (line 1357-1369). Mỗi transition phải có ≥1 TC. SM-DOT-BC GĐ1 chỉ test [*] → TAO_DOT (defer rest GĐ2).
5. **Permission Matrix** — every cell in 00-test-plan §2.3 (8 actions × 4 role groups = 32 cells). Mỗi cell có positive hoặc negative TC.
6. **TC quality** — each TC has: TraceID, Pre-conditions, Test Data, Steps, Expected Result, Type, Priority. Format STATE/UI/PERSIST nên consistent.
7. **Contradiction with SRS** — TC text contradicts SRS quote, e.g., wrong line ref, wrong BR ref, wrong error code message, wrong state value, role mismatch.
8. **Wrong SRS line refs** — TC quotes "srs-fr-15:NNN" — verify line number actually contains the quote.
9. **Permission ambiguity for Tạm dừng/Tiếp tục:** SRS §FR-XI-01 Tạm dừng line 213 quote `Kiểm tra quyền CB NV/CB PD` (BOTH). But 00-test-plan §2.3 row "Kích hoạt/Tạm dừng/Tiếp tục" chỉ gán CB_NV Kích hoạt + CB_PD Tạm dừng/Tiếp tục. → check discrepancy.
10. **Redundancy** — duplicate TC (same scenario, different ID).

## Output format (Vietnamese)

### [P0] CRITICAL — must fix before B-block runs

For each finding:
- **ID**: SHORT-001
- **File/TC**: file path + TC ID (or "missing")
- **Type**: GAP / CONTRADICTION / WRONG-REF / DUP / ROLE-MISMATCH
- **Detail**: 1-2 câu giải thích
- **SRS evidence**: trích SRS line + content (e.g., `srs-fr-15:213` quote "Kiểm tra quyền CB NV/CB PD")
- **Fix recommendation**: thay đổi cụ thể (add new TC, modify wording, fix line ref...)

### [P1] HIGH — should fix before sign-off
Same format.

### [P2] MEDIUM — nice to have
Same format.

### Summary table

| Dimension | Found | Total | Coverage % |
| BR formal §6 | x | y | z% |
| AC SRS | ... | ... | ... |
| ERR codes | ... | ... | ... |
| SM-KH-CTHTPL transitions | x | 12 | z% |
| SM-DOT-BC GĐ1 (chỉ TAO_DOT) | x | 1 | z% |
| Permission Matrix cells | x | 32 | z% |

### Verdict
- GATE: PASS / FAIL
- Top 3 highest-impact fixes (ranked).

## Important rules

- All findings must cite SRS line number from `srs-fr-15-ct-htpldn-v3.1.md`. Line ranges are fine.
- Do NOT invent BR codes / ERR codes that aren't in SRS.
- TC files for FR-XI-06..09 (Lập BC / Phê duyệt BC / Gửi TW / Tổng hợp) defer GĐ2 — do NOT flag missing TC for these.
- TC `_03` username convention is permission test fallback (cb_nv_tw_03, cb_pd_dp_02 etc) — không phải bug.
- If TC says "SPEC-CLARIFY-CT-NN", that's an OPEN question to BA — không double-flag.
- Be terse. No throat-clearing, no compliments.

Start now. Read files → analyze → output findings.
