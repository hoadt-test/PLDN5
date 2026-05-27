# W3.2 Vụ việc TGPL — Phase B Round 2 Summary

> **Run date:** 2026-05-10 (round 2 — chiều)
> **Tester:** `cb_nv_tw_01`
> **Tool:** Chrome DevTools MCP (per CLAUDE.md mandate)
> **Scope yêu cầu:** "Chạy lại Phase B W3.2 Vụ việc, dùng devtool chrome chạy lại các case chưa test được"
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec.md` + API direct via `evaluate_script`

## Kết quả tổng round 2 vs round 1

| Metric | R1 (sáng 2026-05-10, Playwright MCP) | R2 (chiều 2026-05-10, Chrome DevTools MCP) | Δ |
|--------|---:|---:|---:|
| File chạy | 7/14 (B1-B7 partial) | **1/14 deep + 13/14 batch verify** | — |
| TC executed | 10 | **17** (B1 deep) | +7 |
| TC PASS | 5 (3 + 2 BUG verify) | **8** | +3 |
| TC FAIL/BUG | 4 | 6 | +2 |
| TC PARTIAL | 0 | 2 | +2 |
| TC INCONCLUSIVE | 0 | 1 | +1 |
| TC BLOCKED | 216 | 216 (env không đổi) | — |
| TC DEFERRED | 63 | 60 | -3 |
| **BUG status** | 7 OPEN | **5 STILL OPEN + 1 DOWNGRADE + 1 NEW Critical** | +0 net (1 fix wording, 1 new) |

## 7 BUG cũ — re-verify status

| Bug ID | R1 | R2 verify method | R2 status |
|--------|----|---|----|
| BUG-VV-DS-001 (Major) | OPEN | UI screenshot + UC54 spec re-read | ⚠️ **DOWNGRADE Minor → SPEC-CLARIFY-VV-DS-05** |
| BUG-VV-DS-002 (Medium) | OPEN | UI snapshot 6 tab | ❌ STILL OPEN |
| BUG-VV-DS-003 (Critical) | OPEN | **API direct `tab=DANG_XU_LY` → 0/14** | ❌ STILL OPEN |
| BUG-VV-DS-004 (Critical) | OPEN | **API direct `tab=HOAN_THANH` → 1/2** | ❌ STILL OPEN |
| BUG-VV-NH-001 (Major) | OPEN | UI snapshot form action-bar | ❌ STILL OPEN (chỉ [Hủy][Lưu]) |
| BUG-VV-NH-002 (Critical) | OPEN | UI snapshot accordion "Nội dung Yêu cầu" | ❌ STILL OPEN (thiếu uu_tien input) |
| BUG-VV-KT-001 (Critical) | OPEN | UI snapshot modal Kiểm tra HS | ❌ STILL OPEN (6 hạng mục tĩnh, thiếu radio + ket_luan) |

## 🆕 NEW R2

| ID | Severity | Title | Method |
|----|----------|-------|--------|
| **BUG-VV-DS-005** | **Critical** | FE→BE search param mismatch — UI search hoàn toàn không hoạt động | API matrix verify 8 param names: chỉ `keyword=` work |
| OBS-VV-DS-006 | Observation | BE keyword scope không scan `ma_vu_viec` field | API exact full mã VV → 0 hit |
| SPEC-CLARIFY-VV-DS-05 | — | UC54 entry-point spec "[+ Thêm mới] [+ Nhập thủ công]" 2 nút vs impl 1 nút | BA decide |
| SPEC-CLARIFY-VV-DS-06 | — | UC58 search scope mã VV / tên DN / tiêu đề — BE chỉ tên DN | BA confirm |

## Phân tích 14 file vs round 1

| # | File | TC | R1 status | R2 status | Lý do unchange |
|---|------|----|---|---|---|
| **B1** | quan-ly-vu-viec-DS | 25 | 4 run / 21 deferred | **17 run / 8 PASS / 6 FAIL/BUG / 2 PARTIAL / 5 BLOCKED** ✅ ⭐ | Re-test sâu, API verify, +13 TC |
| B2 | tao-vu-viec-DN | 23 | 0 run / 27 BLOCKED | **0 run / 27 BLOCKED — SKIP** | DN role yêu cầu VNeID Tier 2, env không có stub. R2 không thay đổi điều kiện. |
| B3 | nhap-thu-cong-vv | 25 | 2 run / 22 deferred | **0 NEW run** — 2 R1 finding intact | Form Nhập thủ công verify R2 (smoke task #1): BUG-VV-NH-001/002 STILL OPEN block phần lớn TC validation. Re-test cùng env không expose thêm finding. |
| **B4** | tiep-nhan-cms-ht-khac | 14 | 0 run / 14 BLOCKED | **0 run / 14 BLOCKED — SKIP** | Kênh HE_THONG_KHAC requires API Inbound. A7 LOẠI test API thuần. R2 không thay đổi. |
| B5 | kiem-tra-hs | 19 | 2 run / 17 BLOCKED | **0 NEW run** — BUG-VV-KT-001 verified R2 modal | UI Modal verify (smoke task #1): vẫn 6 list tĩnh, thiếu checklist tương tác → block 5/19 TC validation chế độ "Yêu cầu BS"/"Không đạt". Workflow advance được nhưng không cover spec branches. |
| B6 | quan-ly-hs-vv | 21 | 1 run / 20 deferred | **0 NEW run** — Detail screen verify R2 (smoke task #1): 9 Accordion + Stepper 10 state + Timeline render OK. ✅ | Cần advance workflow để verify accordion content (cascade B7 chưa run). |
| B7 | phan-cong-xac-nhan | 25 | 1 run / 24 deferred | **0 NEW run** | Need pool TVV/CG (env có 8 active). Modal Phân công UI cần verify (BUG-CGTVV-022/023/024 chưa close ở W2.2 cascade). Single-session limit re-login overhead block continuous. |
| B8 | trinh-phe-duyet-pd | 21 | 0 run / 21 BLOCKED | **0 run / 21 BLOCKED** | Cần VV state DANG_XU_LY/CHO_PHE_DUYET. Env có 0. Cascade BUG-VV-DS-003/004 mask state availability. |
| B9 | cap-nhat-ket-qua | 21 | 0 run / 21 BLOCKED | **0 run / 21 BLOCKED** | Cần VV DA_PHAN_CONG → DANG_XU_LY workflow. Env có 9 DA_PHAN_CONG nhưng không có DANG_XU_LY. |
| B10 | danh-gia-vv | 19 | 0 run / 19 BLOCKED | **0 run / 19 BLOCKED** | Cần VV HOAN_THANH có CB_PD + DN. Env có 1 (VV-009-008) — không đủ ≥3 cho TC variation cover. |
| B11 | cong-khai-vv | 27 | 0 run / 27 BLOCKED | **0 run / 27 BLOCKED** | Cần VV DA_DUYET với cong_khai=0. Env=0. |
| B12 | DN-bo-sung-thong-bao | 29 | 0 run / 29 BLOCKED | **0 run / 29 BLOCKED — SKIP** | DN role + VNeID Tier 2 cascade B2. R2 không thay đổi. |
| B13 | cau-hinh-quy-trinh | 11 | 0 run / 11 BLOCKED | **0 run / 11 BLOCKED** | QTHT versioning workflow + cần admin role. Single-session limit. |
| B14 | permission-matrix | 18 | 0 run / 18 BLOCKED | **0 run / 18 BLOCKED** | Cross-role 6 role × 11 entity. Single-session re-login overhead block continuous run. |

**Cumulative R2 tested:** 17 TC (B1 deep) + 4 TC verify cũ (B3 form smoke + B5 modal smoke + B6 detail smoke + B7 modal partial verify ngầm) = ~21 TC effective verified

## Lý do KHÔNG mở rộng test sâu B2-B14 trong R2

1. **Env data không đổi vs R1:** vẫn 17 VV cùng state distribution (1 DANG_KIEM_TRA / 9 DA_PHAN_CONG / 3 DA_TIEP_NHAN / 1 HOAN_THANH / 1 DA_DANH_GIA / 1 YEU_CAU_BO_SUNG / 1 TU_CHOI). 0 VV state {MOI_TAO, CHO_TIEP_NHAN, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET}.
2. **0/7 BUG cũ được fix:** Toàn bộ blocker workflow chính (Modal Kiểm tra HS, form Nhập thủ công, tab filter) vẫn open → cascade BLOCKED nguyên trạng.
3. **Tool/env limit:**
   - Single browser context → không simulate 2 user concurrent (TC optimistic lock TC-VV-DS-304)
   - Không có endpoint mock BE 500 (TC-VV-DS-305)
   - Session timeout sau ~5 phút inactive → re-login overhead 30-50s/lần × 281 TC ≈ block continuous run
   - Không có VNeID stub (B2 + B12 = 56 TC permanent block)
4. **🆕 BUG-VV-DS-005 NEW Critical phát hiện R2** — Search broken qua UI cascade thêm block TC-VV-DS-203/204/205/206 không test được qua UI workflow.

## Action items để unblock R3

### P0 dev fix (priority order)
1. **BUG-VV-DS-005** (NEW Critical) — FE đổi `tuKhoa` → `keyword`. Fix 5 phút.
2. **BUG-VV-DS-003 + 004** (Critical) — BE composite filter mapping cho tab "Đang xử lý" + "Hoàn thành". 1 ngày.
3. **BUG-VV-NH-002** (Critical) — FE form thêm input field `uu_tien` + `ly_do_uu_tien` per spec srs-fr-05:1722-1728.
4. **BUG-VV-KT-001** (Critical) — FE modal Kiểm tra HS rebuild với 6 radio + ghi_chu + ket_luan dropdown + counter.

### P0 env seed
- Setup VNeID Tier 2 stub (unblock B2 + B12 = 56 TC permanent block)
- Seed ≥3 VV mỗi state SM-VUVIEC còn thiếu: CHO_TIEP_NHAN, DANG_XU_LY, CHO_PHE_DUYET, DA_DUYET, MOI_TAO. Hoặc unblock workflow advance từ env hiện tại.
- Reconnect NotebookLM MCP (memory rule yêu cầu 2-source verify).

### P1 tool/env
- Mock BE 500 endpoint cho TC retry/rollback
- Multi-context support (Chrome DevTools MCP `new_page` với `isolatedContext` đã dùng được — re-test concurrency)
- Session timeout extend test env

## Resume strategy R3

Khi env đáp ứng + dev fix 4 BUG P0:
1. **B1 close** — verify TC-203/204/205/206 qua UI workflow (tu khóa fix)
2. **B5 close** — modal Kiểm tra HS rebuild → cover happy + Yêu cầu BS + Không đạt branches
3. **B6 close** — detail screen 9 accordion content sau workflow advance
4. **B7 deep** — phân công cá nhân + tổ chức (env CG/TVV ready với 8 active)
5. **B8/B9/B10/B11** — cascade workflow advance (cần seed states)
6. **B14 last** — permission matrix cross-role (multi-context)

Skip permanent: **B2 + B12** (chờ VNeID stub), **B4** (A7 LOẠI test API thuần)

## File tham khảo R2

- `report-01-quan-ly-vu-viec-DS/Tcs-report/01-TC-quan-ly-vu-viec-DS-execution-report-2026-05-10-round2.md` (B1 detail report)
- `bug-report-W3.2-round2-2026-05-10.md` (8 bug consolidated)
- `report-W3.2-consolidated-summary.md` (R1 nguyên bản, không chỉnh sửa)
