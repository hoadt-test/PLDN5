# Seed Checklist — KHO_CAU_HOI Tier 3 (T2.B3)

**Phase:** P2 Block B Ngày 4 • **Plan ref:** [plan.md](../../../../tasks/plan.md) §P2 T2.B3 • **Date:** 2026-04-27 02:10–02:25
**Account:** `cb_nv_tw_01` (CB Nghiệp vụ TW 01) — login PASS
**Method:** MCP Chrome DevTools — SCR-X2-01 `[+ Thêm câu hỏi]` modal (per spec NotebookLM SRS FR-X.2-01)
**Entry state expected:** `CHO_DUYET`, `nguon=THU_CONG` (per SM-Kho-Cau-Hoi flow-module §12B BƯỚC 1)
**Input expected:** 6 variants câu hỏi đa lĩnh vực (Lao động/Thuế/Đất đai/DN/HĐ/SHTT)

---

## Verdict: 🚫 **BLOCKED 0/6** — `BUG-KHOCH-MISSING-R4` (FE + BE full-stack missing)

**Root cause:** FR-X.2-01 / SCR-X2-01 (Quản lý Kho câu hỏi) **chưa được dev implement** — toàn bộ stack (UI route + page component + API endpoint) đều miss. Sau 5-step fallback chain + inspect React Router source code, xác định không có path vào module này.

Chi tiết bug: [bug-report-seed-tier2-4.md §BUG-KHOCH-MISSING-R4](../bug-reports/bug-report-seed-tier2-4.md).

---

## Diagnostic — 6-step fallback chain (per memory `feedback_no_premature_skip`)

| # | Action | Expected (per spec) | Actual | Verdict |
|---|--------|---------------------|--------|:------:|
| 1 | Query NotebookLM SRS FR-X.2-01 | Spec đầy đủ | 9 mục đầy đủ: sidebar `Trang chủ > Tư vấn > Kho câu hỏi`, SCR-X2-01, `[+ Thêm câu hỏi]` → modal lớn → form 4 trường (cau_hoi/cau_tra_loi/linh_vuc_id bắt buộc, tu_khoa optional) → `[Gửi duyệt]` → `nguon=THU_CONG`, `trang_thai=CHO_DUYET`, ERR-KHO-01..03, BR-AUTH-01/DATA-08/DATA-05 | ✅ Spec confirmed |
| 2 | Login `cb_nv_tw_01` + sidebar `Quản lý tư vấn` → submenu | Submenu phải có "Kho câu hỏi" hoặc "Tư vấn nhanh" có 2 tab | Submenu chỉ có 2 mục: `Tư vấn chuyên sâu` + `Tư vấn nhanh` — KHÔNG có "Kho câu hỏi" item | ❌ Sidebar missing |
| 3 | Click "Tư vấn nhanh" → `/tv-nhanh/danh-sach` | Page có 2 tab "Kho câu hỏi" / "Phiên tư vấn" (per UX-Spec MH-13.1 "1 trang, 2 tabs") | Page chỉ render Phiên TV với 4 tab state (Tất cả / Chờ xử lý / Đã gợi ý / Hoàn thành) — KHÔNG có tab "Kho câu hỏi" | ❌ UI tab missing |
| 4 | Direct URL probe (5 paths) | ≥1 path render module Kho câu hỏi | `/kho-cau-hoi` → 404 page; `/tv-nhanh/kho-cau-hoi` + `/tv-nhanh/kho` → fallback `Validation failed (uuid is expected)` (treat path segment như UUID); `/tu-van/kho-cau-hoi` + `/quan-tri/kho-cau-hoi` → SPA catch-all không match route, render 404 | ❌ No URL renders module |
| 5 | API endpoint probe (6 paths) | ≥1 endpoint trả 200 hoặc auth-error | `/api/v1/kho-cau-hoi`, `/api/v1/cms/kho-cau-hoi`, `/api/v1/kho-q-a`, `/api/v1/cau-hoi`, `/api/v1/tu-van-nhanh/kho`, `/api/v1/tv-nhanh/kho-cau-hoi`, `/api/v1/tv-nhanh/cau-hoi`, `/api/v1/q-a` → tất cả trả `404 ERR-SYS-00-04-01 "Cannot GET ..."` | ❌ No API endpoint exists |
| 6 | Inspect React Router source `/src/routes/router.tsx` + `/src/pages/tv-nhanh/index.tsx` | Phải có route `kho-cau-hoi` đăng ký | Router top-level chỉ có `tv-nhanh/*` lazy-load `TvNhanhPage`. `TvNhanhPage` Routes config chỉ định nghĩa 2 sub-route: `path: "danh-sach"` + `path: ":id"` + catch-all `path: "*"` redirect về `danh-sach`. **KHÔNG có route nào cho Kho câu hỏi** | ❌ Route NOT registered in source |

**Conclusion:** Confirmed bằng source code reading — không phải bug "Chức năng đang phát triển" placeholder mà là **missing entire feature** (route + page + API). Không có cách work-around pure-seed (không UI form + không HTTP endpoint).

---

## Seed matrix — 6 variants (planned, NOT seeded)

| # | Variant | Lĩnh vực | Câu hỏi (preview) | Status |
|---|---------|----------|-------------------|:------:|
| 1 | Câu hỏi thời gian thử việc tối đa | Lao động (LAO_DONG) | "Thời gian thử việc tối đa cho lao động phổ thông là bao lâu?" | 🚫 Not seeded |
| 2 | Khấu trừ thuế GTGT khi mua xe ô tô dưới 9 chỗ | Thuế (THUE) | "DN có được khấu trừ thuế GTGT đầu vào khi mua xe ô tô dưới 9 chỗ không?" | 🚫 Not seeded |
| 3 | Thủ tục chuyển nhượng đất KCN | Đất đai (DAT_DAI) | "Quy trình chuyển nhượng quyền sử dụng đất khu công nghiệp giữa 2 doanh nghiệp?" | 🚫 Not seeded |
| 4 | Vốn điều lệ tối thiểu công ty cổ phần | Doanh nghiệp (DN) | "Vốn điều lệ tối thiểu khi thành lập công ty cổ phần niêm yết là bao nhiêu?" | 🚫 Not seeded |
| 5 | Hủy hợp đồng kinh tế đơn phương | Kinh doanh thương mại (HOP_DONG) | "Doanh nghiệp đơn phương hủy hợp đồng kinh tế thì phải bồi thường thế nào?" | 🚫 Not seeded |
| 6 | Đăng ký bảo hộ kiểu dáng công nghiệp | Sở hữu trí tuệ (SHTT) | "Thời hạn bảo hộ kiểu dáng công nghiệp tối đa là bao lâu?" | 🚫 Not seeded |

**Total:** **0 seeded / 6 BLOCKED** — không thực hiện được CREATE.

Evidence:
- [screenshots/khoch-blocked-tvnhanh-page.png](../screenshots/khoch-blocked-tvnhanh-page.png) — Trang `/tv-nhanh/danh-sach` chỉ render Phiên TV, không có tab Kho câu hỏi
- Source inspect: `GET /src/routes/router.tsx` line 205 `{ path: "tv-nhanh/*", element: wrap(TvNhanhPage) }` — single lazy import
- Source inspect: `GET /src/pages/tv-nhanh/index.tsx` line 51-115 — Routes config 2 sub-route + catch-all redirect, **no `kho-cau-hoi` path**
- API probe responses: `404 ERR-SYS-00-04-01 "Cannot GET /api/v1/kho-cau-hoi"` (requestId `80cec6af-...`, `4474cae3-...`)

---

## Linkage verify (cascade impact downstream)

| # | Downstream task | Impact | Status |
|---|-----------------|--------|:------:|
| L1 | T3.7 Workflow SM-TVNHANH (path A `nguon=THU_CONG` qua CB PD duyệt — gotcha v1.7) | Không có Q&A `CHO_DUYET` để CB PD duyệt → path A không test được | 🚫 Cascade-block |
| L2 | T3.7 Workflow SM-TVNHANH (path B `nguon=TU_DONG` auto từ HOI_DAP DA_DUYET) | Path B độc lập với T2.B3 (auto trigger từ T3.2 SM-HOIDAP), nhưng cũng phụ thuộc cùng module Kho câu hỏi → nếu BUG-KHOCH-MISSING-R4 do entire module missing thì path B cũng broken | 🚫 Cascade-block (worst case) hoặc ⏸️ pending verify |
| L3 | T4.11 Functional TV Nhanh 39 TC (subset Kho Q&A CRUD) | Subset TC liên quan Kho câu hỏi (CREATE/READ/UPDATE/DELETE/Approve/Reject/Toggle hieu_luc) đều unrunnable | 🚫 Cascade-block subset |
| L4 | T5.4 Cross-module flow `HD auto → KHO_CAU_HOI` (when HD `DA_DUYET`, BR-FLOW-10 #1) | Cross-flow auto-import từ HOI_DAP DA_DUYET sang Kho Q&A nguồn `TU_DONG` không có entity đích → broken | 🚫 Cascade-block |

Cascade-block registry update needed in [todo.md](../../../../tasks/todo.md) (R-T2B3 entry). Plan §5 Risk Register chưa cover risk này — đề nghị thêm R12 "FR-X.2-01 Kho câu hỏi entire module missing" tương tự R11 HSPL.

---

## Observations ngoài SRS (note, không log bug riêng)

| # | Observation | Workaround | Memory ref |
|---|-------------|-----------|------------|
| O1 | Trang `/tv-nhanh/{anything}` SPA route fallback render generic message `"Không tìm thấy phiên tư vấn." + "Validation failed (uuid is expected)"` thay vì 404 page chuẩn — UX confusing nhưng không phải bug riêng (sub-symptom của module missing) | — | Roll-up cùng BUG-KHOCH-MISSING-R4 |
| O2 | Route `/kho-cau-hoi` không có entry → SPA fallback render 404 page chuẩn ("Trang bạn tìm kiếm không tồn tại") — đúng behavior cho route không tồn tại | — | — |
| O3 | Sidebar item "Quản lý tư vấn" có 2 sub-item "Tư vấn chuyên sâu" + "Tư vấn nhanh" nhưng KHÔNG có "Kho câu hỏi" — có thể sau khi dev implement sẽ thêm sub-item thứ 3 hoặc gộp vào tab trong "Tư vấn nhanh" page (theo UX-Spec MH-13.1) | Đợi dev fix | Theo dõi với BUG-KHOCH-MISSING-R4 |

---

## T2.B3 Gate Decision

**Status:** 🚫 **BLOCKED 0/6** — full-stack missing feature, không workaround pure-seed.

**Todo status:** `[!]` BLOCKED-FEATURE-MISSING — log [bug-report-seed-tier2-4.md §BUG-KHOCH-MISSING-R4](../bug-reports/bug-report-seed-tier2-4.md), cascade-block registry add row `M10B KHO_CAU_HOI / FE+BE missing / T3.7 path A + T4.11 subset + T5.4 HD→KHO auto`.

**Options for user (C-gate context):**

| Option | Action | Time impact | Rủi ro | QA recommend |
|--------|--------|------------|-------|--------------|
| **A** | Escalate dev fix BE+FE; daily check status từ 2026-04-27. Nếu day 7 (~2026-05-04) chưa fix → BLOCKED-CASCADE permanent Round 4, defer T3.7 path A + T4.11 Kho Q&A subset + T5.4 HD→KHO sang Round 5 | +0 ngày Round 4 (block-and-move-on); fix lead time TBD | Round 5 phình thêm scope; nếu dev không fix kịp Round 5 thì block release | ⭐ **Recommend**: pattern same as R11 HSPL (logged 2026-04-24) |
| **B** | Escalate ngay + đợi fix trong P2; nếu không fix trong 24-48h → cascade-block; tiếp tục P2 còn lại (T2.B4, T2.B5, T2.C1) | +2 ngày nếu chờ; +0 ngày nếu skip ngay | Trade-off: nếu đợi mà không có fix trong 48h thì waste budget P2 | ❌ Không recommend (giống pattern T2.A4 HSPL đã chờ 3 ngày waste budget) |
| **C** | Skip toàn bộ T2.B3 + downstream Kho Q&A; đánh dấu module 12B `OUT_OF_SCOPE_R4` chính thức + chuyển sang Round 5/Round 6 (cùng nhóm với HSPL pattern) | +0 ngày | Có thể dev sẽ phản đối nếu họ đang implement; cần CĐT/PO confirm scope reduction | Cân nhắc nếu A không khả thi |

**Next action:** Log bug formal vào `bug-report-seed-tier2-4.md` (đã chuẩn bị nội dung), notify dev BE + FE owner FR-X.2-01, đợi user decision A/B/C tại C2 gate review.

---

*Run: 2026-04-27 02:10–02:25 (5-step fallback chain + source inspect)*
*BLOCKED at step 2 (sidebar missing); confirmed 6/6 fallback steps before declaring full-stack missing*
*QA AI via Claude Code + Chrome DevTools MCP | Phase P2 Block B*
