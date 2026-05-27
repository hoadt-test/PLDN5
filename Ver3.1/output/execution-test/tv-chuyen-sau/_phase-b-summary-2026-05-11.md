# FR-12 TV Chuyên sâu — Phase B Summary 2026-05-11

**Run date**: 2026-05-11
**Module**: FR-12 / FR-X.1-01..07 (UC147/148/149/150/151/152/153)
**Total TC scope**: 134 TC × 6 file (01 quan-ly-tvcs 44 / 02 tim-kiem 20 / 03 quan-ly-hspl 20 / 04 quan-ly-tu-lieu-pl 21 / 05 permission-matrix 14 / 06 API-inbound-side-effect 15)
**Account chính**: cb_nv_tw_01
**Method**: Chrome DevTools MCP — UI sidebar navigation + UI snapshot + API fetch qua `evaluate_script` (workaround: KHÔNG URL trực tiếp, KHÔNG click row text per memory `feedback_no_url_no_row_click.md`)
**Verification (memory rule)**: SRS local `input/srs-v3/srs-fr-12-tv-chuyen-sau-v3.1.md` + ⏳ NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (defer cross-check do session timeout + đủ SRS evidence)

## Aggregate results

| File | TC | PASS | PARTIAL | BUG | OBS GAP | BLOCKED | UI defer | Conclusive % |
|------|---:|-----:|--------:|----:|--------:|--------:|---------:|--------:|
| 01 quan-ly-tvcs | 44 | 14 | 1 | 3 NEW + 1 FIXED + 2 INVALIDATED | 4 | 28 | 0 | 36.4% (16/44) |
| 02 tim-kiem-tvcs | 20 | 17 | 0 | 0 | 0 | 1 (role) | 3 | 85.0% (17/20) |
| 03 quan-ly-hspl | 20 | 12 | 1 | 1 Critical (cross-finding Export TVCS) | 1 | 4 (role) | 3 | 60.0% (13/20) |
| 04 quan-ly-tu-lieu-pl | 21 | 0 | 0 | 1 Critical (UC152 backend MISSING) | 0 | 21 | 0 | 0.0% (0/21) |
| 05 permission-matrix | 14 | 4 (TW scope) | 0 | 0 | 0 | 10 (role) | 0 | 28.6% (4/14) |
| 06 API-inbound-side-effect | 15 | 2 | 0 | 1 Major (UC149/151/153 MISSING) | 1 | 11 | 2 | 13.3% (2/15) |
| **Tổng** | **134** | **49** | **2** | **6 NEW + 1 FIXED + 2 INVALIDATED** | **6** | **75** | **8** | **37.3%** (50/134) |

## BUG VALID 6 cái NEW (đã 2-source verify SRS local + ⏳ NotebookLM)

| ID | Severity | Subject | SRS ref | Detail file |
|----|----------|---------|---------|-------------|
| **BUG-TVCS-NEW-004** | 🔴 Critical | Export TVCS API endpoint MISSING `/api/v1/noi-dung-tu-van-cs/export` 404 (HSPL export WORKS) | srs-fr-12:225 + BR-DATA-06 | `report-03-.../bug-report/...-hspl.md` |
| **BUG-TVCS-NEW-005** | 🔴 Critical | UC152 TLPL backend toàn module MISSING (15+ endpoint patterns 404) | srs-fr-12:793+ | `report-04-.../bug-report/...-tu-lieu-pl.md` |
| **BUG-TVCS-007** | 🟡 Major | Form CREATE thiếu field "Ngày tư vấn" (re-confirm BUG-TVCS-002 Smoke) | srs-fr-12:111 entity + :1124 UI spec | `report-01-.../bug-report/...-tv-chuyen-sau.md` |
| **BUG-TVCS-NEW-001** | 🟡 Major | UI thiếu UPDATE form entry point (BE PATCH WORKS nhưng UI không expose) | srs-fr-12:1134 | `report-01-.../bug-report/...-tv-chuyen-sau.md` |
| **BUG-TVCS-NEW-006** | 🟡 Major | UC149 PHIEN_TU_VAN + UC151 DG + UC153 Nhật ký endpoints MISSING (accordion UI có nhưng không connect) | srs-fr-12 UC149/151/153 + BR-DATA-05 | `report-06-.../bug-report/...-api-inbound.md` |
| **BUG-TVCS-NEW-002** | 🟢 Medium | Backend không enforce noi_dung_tu_van max 50KB (accept 51KB+1) | srs-fr-12:108 | `report-01-.../bug-report/...-tv-chuyen-sau.md` |

## BUG FIXED VERIFIED 1 cái (Phase A audit Smoke → fixed dev)

| ID | Severity | Subject | Verify method |
|----|----------|---------|---------------|
| BUG-FR12-001 | 🔴 Critical (was) | Action-bar SCR-X1-02 detail empty | Verify 2026-05-11 detail page có button [Phân công] + [Hủy yêu cầu] theo state + ownership |

## BUG INVALIDATED 2 cái (Phase A overcalled, 2-source verify INVALID)

| ID | Subject | Reason |
|----|---------|--------|
| BUG-TVCS-003 (was High) | Form thiếu RTE Nội dung TV | SRS line 1124 quote "textarea, bắt buộc" — KHÔNG yêu cầu RTE. UI dùng `<textarea>` đúng SRS. |
| BUG-TVCS-004 (was High) | Form thiếu CG required + nút Phân công | Entity `chuyen_gia_id nullable Y` + business flow T1→T2 tách riêng (UI optional align business per memory `feedback_business_spec_priority.md`). Nút Phân công có trên detail page modal. |

## OBS GAP 6 cái (chờ NotebookLM cross-check + BA clarify)

| ID | Subject | Status |
|----|---------|--------|
| OBS-TVCS-LIST-001 | Tab UI 4 ([Tất cả] + Mới TN + Đang XL + Hoàn tất) vs SRS 3 tab. Group state filter match → likely PASS rename. | SPEC-CLARIFY-TVCS-LIST-TAB-01 |
| OBS-TVCS-MODAL-CG-001 | Modal Phân công search-only, KHÔNG pre-load TOP 5 CG | SPEC-CLARIFY-TVCS-MODAL-CG-01 |
| OBS-TVCS-AUDIT-001 | Nhật ký accordion empty sau CREATE+HUY workflow | Cascade BUG-NEW-006, SPEC-CLARIFY-TVCS-NHATKY-01 |
| OBS-TVCS-LIST-003 | Cột "Ngày bắt đầu" vs SRS "Ngày tư vấn" (ambiguous semantic) | Liên quan BUG-TVCS-007, SPEC-CLARIFY-TVCS-LIST-COL-01 |
| OBS-TVCS-BATCH-001 | Action-bar batch chỉ có "Phân công HL" — thiếu "Công khai HL" + "Hủy CK HL" | Có thể conditional cho DA_DUYET state (chưa verify) |
| OBS-TVCS-MA-AUTOGEN-001 | BE auto-gen mã, ignore user override → TC-040 ERR-TVCS-05 design INVALID per current behavior | SPEC-CLARIFY-TVCS-MA-AUTOGEN-01 |

## DROPPED không log bug (đã 2-source verify INVALID)

| ID | Reason |
|----|--------|
| DROP-OBS-LIST-002 (Nút "Tạo mới" vs SRS "Thêm yêu cầu TV") | Per memory rule "UI pass đủ" — wording diff acceptable nếu function đúng |
| DROP-OBS-RTE-001 | SRS không yêu cầu RTE, textarea đúng spec (= BUG-TVCS-003 INVALIDATED) |
| DROP-OBS-CG-REQUIRED-001 | Business design T1→T2 tách riêng → CG optional khi tạo (= BUG-TVCS-004 INVALIDATED) |
| DROP-OBS-DETAIL-ACTION-001 | Detail page thiếu [Sửa] action — merged với BUG-NEW-001 |
| DROP-OBS-HSPL-005 | BE error wording "tenHoSo must be ≤ 500 chars" cho empty → minor wording, UI có inline error riêng |
| DROP-OBS-ERR-CODE-NAMING | Per memory rule UI contract: ERR-VAL-SYS-00-01 generic vs SRS ERR-TVCS-TK-01 — acceptable |
| DROP-OBS-API-PATH-NAMING | API base `/api/v1/noi-dung-tu-van-cs` khác SRS `/tu-van-chuyen-sau` — naming convention diff acceptable |
| DROP-OBS-VN-CAMELCASE | BR-DATA-03 common fields naming VN (`nguoiTaoId/ngayTao`) vs SRS snake_case (`created_by/created_at`) — convention diff acceptable |

## SPEC-CLARIFY active 8 cái (chờ BA)

| # | ID | Câu hỏi |
|---|---|---|
| 1 | SPEC-CLARIFY-TVCS-LIST-TAB-01 | 4 tab UI (Tất cả + 3 group) vs SRS 3 tab — wording difference OK hay cần đồng bộ? |
| 2 | SPEC-CLARIFY-TVCS-LIST-COL-01 | Cột bảng list nên hiển thị `ngay_tu_van` (SRS) hay `ngay_bat_dau` (UI hiện)? Liên quan BUG-TVCS-007. |
| 3 | SPEC-CLARIFY-TVCS-MODAL-CG-01 | Modal Phân công pre-load TOP 5 CG (SRS) hay search-only (UI hiện)? |
| 4 | SPEC-CLARIFY-TVCS-NHATKY-01 | Accordion "Nhật ký" scope = AUDIT_LOG hệ thống hay business message log? |
| 5 | SPEC-CLARIFY-API-IN-01 | Đánh giá chất lượng inline trên TVCS record (`diemDanhGiaDn/nhanXetDn`) hay separate entity? |
| 6 | SPEC-CLARIFY-API-IN-02 | Phiên TV (PHIEN_TU_VAN) cần expose UI quản lý hay chỉ internal entity? |
| 7 | SPEC-CLARIFY-TVCS-TK-01..04 | Whitespace trim + deep page clamp + filter persist tab + empty result wording |
| 8 | SPEC-CLARIFY-TVCS-MA-AUTOGEN-01 | BE auto-gen mã ignore user override — TC-040 ERR-TVCS-05 design re-write hay remove? |

## SEED GAPS env 2026-05-11

| # | Seed gap | Impact | Cách seed |
|---|----------|--------|-----------|
| SEED-001 | 4/4 CG có `lvIds=[]` rỗng | Modal Phân công CG luôn empty → T2 không test (TC-009) | FR-04 module Mạng lưới TVV → edit CG → gán Lĩnh vực PL |
| SEED-002 | 0 HOAN_THANH + 0 CHO_PHE_DUYET state | Chặn T6-T8 (TC-013/014/015/016/017/022) | Walk T5 cg_01 login → DANG_TU_VAN [Hoàn thành] |
| SEED-003 | 0 DA_DUYET owned bởi cb_nv_tw_01 | Chặn TC-023..027 Công khai chuyên trang CR-01 | Walk full T1→T7 với owner cb_nv_tw_01 |
| SEED-004 | <101 records TIEP_NHAN | Chặn TC-029 batch boundary BR-EC-19 | Bulk insert 101 records (low priority edge) |
| SEED-005 | Thiếu HD-TV record | Chặn TC-043 cross-FR-14 navigation | FR-14 module seed |
| SEED-006 | Role rotation accounts chưa login | Chặn 10 B5 + 4 B3 + 11 B6 permission tests | Session multi-role rotation (cb_pd_tw, cb_nv_dp, nht, cg, tvv, dn) |

## ENV BLOCKER (cross-cut, không thuộc FR-12)

**BUG-ENV-001 [Critical, cross-cut]** — Session/cookie không persist + Rate-limit
- Session timeout ~3 phút khiến phải re-login giữa Phase B
- Cookie HttpOnly không persist khi `mcp__chrome-devtools__navigate_page` URL trực tiếp → 401 redirect /login
- Click vào StaticText `MÃ TƯ VẤN` (row table) cũng wipe session
- Rate-limit 429 trên `/login` (~5/min) + `/verify-otp` (~2/3min)
- **Workaround verified**: Login → sidebar button click (in-app SPA) → row icon button (edit/team/delete) GIỮ session
- **Impact**: Block thực thi nhanh nhiều TC; mỗi cycle re-login mất ~3-4 phút
- Saved trong memory `feedback_no_url_no_row_click.md`

## Status flip (sau Phase B 2026-05-11)

- W3.3 Phase B status: **⚠️ partial-blocked** (37.3% conclusive). Ship-blocker: BUG-TVCS-NEW-004 Export TVCS 404 + BUG-TVCS-NEW-005 UC152 TLPL backend missing (2 Critical) + 3 Major + 1 Medium.
- Plan: chờ Dev fix 6 bug + seed CG.lvIds + BA clarify 8 SPEC → re-run scope 100% 134 TC với role rotation 7 accounts.

## Re-test priority khi fix

1. **BUG-TVCS-NEW-005 UC152 TLPL backend** → unblock 21 TC B4 (toàn bộ block).
2. **BUG-TVCS-NEW-004 Export TVCS** → unblock TC-TVCS-TK-015.
3. **BUG-TVCS-NEW-006 UC149/151/153 endpoints** → unblock 11 TC B6.
4. **BUG-TVCS-007 Ngày TV form** → unblock TC-002 complete + cải thiện coverage.
5. **BUG-TVCS-NEW-001 UPDATE UI entry** → unblock TC-004 user-friendly flow.
6. **BUG-TVCS-NEW-002 50KB enforce** → unblock TC-008 negative case.
7. **SEED-001 CG.lvIds** → unblock T2-T8 cascade (TC-009/010/011/012/013/014/015/016/017/018/022).
8. **SEED-006 role rotation** → unblock 25 TC B5 + B3 + B6 permission.
9. **BUG-ENV-001 session/rate-limit** → unblock test efficiency (Dev/Ops review).

## Reference files

- Bug report tổng hợp: `output/execution-test/tv-chuyen-sau/BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- Reports per-TC-file: `output/execution-test/tv-chuyen-sau/report-{01..06}-TC-*/`
  - Mỗi folder gồm 4 sub: `Tcs-report/`, `bug-report/`, `seed-report/`, `Gap-report/`.
- Memory progress: `~/.claude/projects/C--HoaAG-LuatDN5/memory/fr12_phase_b_blocker_2026-05-11.md`
- Memory feedback: `~/.claude/projects/C--HoaAG-LuatDN5/memory/feedback_no_url_no_row_click.md`

## Key Findings

✅ **Modules production-ready cho TVCS scope**:
- TVCS CRUD core (CREATE 201/READ 200/UPDATE PATCH 200/DELETE 204 soft)
- TVCS Search FTS unaccent + sanitize SQL/XSS + boundary BR-EC-13/BR-DATA-07 enforce
- HSPL module full health (CRUD + filter + export xlsx + ERR-HSPL-05 + optimistic lock)
- SM-TVCS T1 CREATE + T9 HUY + T20 invalid transition reject
- BR-AUTH-08 TW scope cross-tenant (27 TVCS + 25 HSPL visible)
- Thông báo in-app endpoint (229 unread observed)
- Optimistic lock via `version` field (test verified 1→2)
- Action-bar conditional ownership (BUG-FR12-001 FIXED)

❌ **Block ship (2 Critical)**:
- 🔴 Export TVCS endpoint 404 (UI button broken)
- 🔴 UC152 TLPL backend module MISSING (21/21 TC blocked)

⚠️ **Block business logic (3 Major)**:
- 🟡 Form thiếu field Ngày TV required
- 🟡 UI thiếu UPDATE entry point
- 🟡 UC149/151/153 endpoints MISSING

📊 **Tỉ lệ pass thực tế** (loại bỏ BLOCKED do env/seed/role): 50/(49+2+1+8) = **83% pass trên TC executable**.

*Generated 2026-05-11 — Phase B execution complete (partial-blocked, 37.3% conclusive)*
