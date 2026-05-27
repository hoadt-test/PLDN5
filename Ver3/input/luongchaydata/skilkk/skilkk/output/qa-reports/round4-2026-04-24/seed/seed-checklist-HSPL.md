# Seed Checklist — HO_SO_PHAP_LY_DN Tier 2 (T2.A4)

**Phase:** P2 Block A Ngày 2 • **Plan ref:** [plan.md](../../../../tasks/plan.md) §P2 T2.A4 • **Date:** 2026-04-24 17:04-17:10
**Account:** `cb_nv_tw_01` (CB Nghiệp vụ TW 01)
**Method:** MCP Chrome DevTools — dự kiến `SCR-V.III-02 Tab #2 "Hồ sơ PL doanh nghiệp"` (entity map E07, UC150)
**Entry state:** `HIEU_LUC` (per flow-module Preset P1 bước 2)
**Input:** [seed-fixture.yaml](../../../../input/data/seed-fixture.yaml) — *(không có `ho_so_phap_ly_variants` section; loai_ho_so 5 enum `GIAY_PHEP / HOP_DONG / GIAY_CN / QUYET_DINH / KHAC` per entity-map E07; fixture inferred tại chỗ nếu seed được)*

---

## Verdict: 🚫 **BLOCKED 0/6 — FE tab placeholder + BE endpoint missing**

**Cascade-block reason code:** `BLOCKED-FE-HSPL-TAB-PLACEHOLDER + BE-ENDPOINT-MISSING` (dual block).

**Root cause:** Tab "Hồ sơ" trên `SCR-V.III-02` render placeholder "Chức năng đang phát triển" + không tồn tại BE endpoint HSPL (6 biến thể URL `/api/v1/ho-so-*` test đều 404). Đây là **regression từ BUG-QLDN-UI-001 (UI Round 1 2026-04-22)** — dev **chưa fix** sau 2 ngày + scope rộng hơn (3/4 tab DN detail đều placeholder: "Vụ việc" + "Hồ sơ" + "Lịch sử").

6/6 fixture HSPL không tạo được bằng bất cứ path nào:
- ❌ UI via DN detail tab → placeholder
- ❌ UI via module standalone → route `/ho-so-phap-ly-dn` trả 404
- ❌ BE via API fetch → 6 biến thể endpoint thử đều `ERR-SYS-00-04-01 "Cannot GET"`

Bug logged: **BUG-HSPL-TAB-R4** Critical — ref `bug-report-seed-tier2-4.md`.

---

## Seed matrix planned (chưa execute — BLOCKED 100%)

| # | Variant | DN link | loai_ho_so | Dự kiến so_hieu | Ngày cấp | Hiệu lực | Trạng thái |
|---|---------|---------|------------|-----------------|----------|----------|------------|
| 1 | Giấy ĐKKD Alpha | DN-HNI-0001 Alpha | GIAY_PHEP | 0100100101-HN-01 | 2020-03-15 | Không thời hạn | 🚫 BLOCKED |
| 2 | Giấy CN An toàn VS Alpha | DN-HNI-0001 Alpha | GIAY_CN | HN-VSAT-2024-012 | 2024-06-20 | 2027-06-20 | 🚫 BLOCKED |
| 3 | HĐ thuê văn phòng Beta | DN-HNI-0002 Beta | HOP_DONG | HD-BETA-2025-004 | 2025-01-10 | 2028-01-10 | 🚫 BLOCKED |
| 4 | QĐ bổ nhiệm GĐ Gamma | DN-HPG-0001 Gamma | QUYET_DINH | QD-01/2025-HDQT | 2025-02-05 | Không thời hạn | 🚫 BLOCKED |
| 5 | Giấy phép KD đặc thù Delta | DN-HPG-0002 Delta | GIAY_PHEP | GP-HP-2024-089 | 2024-11-12 | 2029-11-12 | 🚫 BLOCKED |
| 6 | Tài liệu khác (biên bản hợp tác) Zeta | DN-DNG-0002 Zeta | KHAC | BB-2025-07 | 2025-07-01 | Không thời hạn | 🚫 BLOCKED |

*(Fixture đề xuất trên là QA fabricate tại chỗ do seed-fixture.yaml thiếu section `ho_so_phap_ly_variants`. BA cần confirm + bổ sung vào fixture version kế tiếp.)*

---

## Observations (ngoài SRS / workflow)

| # | Observation | Chi tiết |
|---|-------------|----------|
| obs-hspl-001 | Entity `HO_SO_PHAP_LY_DN` **không có UI module standalone** — chỉ expose qua tab #2 trong DN detail. Nếu tab placeholder → zero entry-point | Confirm với BA: có nên add module standalone `/ho-so-phap-ly-dn` trong Nhóm V (Doanh nghiệp) cho QTHT/CB_NV quản lý tập trung? |
| obs-hspl-002 | `seed-fixture.yaml v2.2-2026-04-23` thiếu section `ho_so_phap_ly_variants` | Tương tự các entity BLOCKED trong fixture (chi_tra_variants=null, tv_nhanh_phien_variants=null, ket_qua_*=null). Nên add note explicit + blocked_reason cho HSPL giống pattern Chi trả / TV Nhanh |
| obs-hspl-003 | 3/4 tab DN detail (Vụ việc + Hồ sơ + Lịch sử) đều placeholder "Chức năng đang phát triển", chỉ tab "Thông tin" build | BUG-QLDN-UI-001 từ UI Round 1 2026-04-22 (memory `qa_htpldn_qldn_ui_round1`) vẫn không fix sau 2 ngày → regression broader. Cascade impact rộng: tab Vụ việc chặn verify DN↔VV cross-ref, tab Lịch sử chặn verify KPI 3-count, tab Hồ sơ (HSPL) chặn T2.A4 |
| obs-hspl-004 | BE endpoint HSPL **không tồn tại** — test 6 biến thể URL `/api/v1/ho-so-phap-ly*` + `/api/v1/doanh-nghieps/{id}/ho-so-phap-ly` đều 404 `ERR-SYS-00-04-01 "Cannot GET"` | FE placeholder có thể là "tạm chờ BE", nhưng BE chưa build endpoint → scope bug thực sự = full-stack missing feature, không chỉ FE render |
| obs-hspl-005 | Không có workaround pure-seed cho HSPL round này | Per pure-seed mindset của plan §P2, KHÔNG đẩy request tạo via SQL/raw DB. Seed HSPL phải chờ dev build đầy đủ UI + BE rồi retry. |

---

## Evidence

Tab "Hồ sơ" DN-HNI-0001 — placeholder "Chức năng đang phát triển":

![HSPL tab placeholder DN-HNI-0001](../screenshots/hspl-blocked-viewport-DN-HNI-0001.webp)

Reference full-page: [screenshots/hspl-blocked-tab-placeholder-DN-HNI-0001.png](../screenshots/hspl-blocked-tab-placeholder-DN-HNI-0001.png)

Cross-check DN-HPG-0001 Gamma (tab Vụ việc + tab Lịch sử đồng nhất placeholder) — xác nhận bug universal, không cá biệt DN.

Route alt 404 evidence:
- `GET /ho-so-phap-ly-dn` → FE 404 "Trang bạn tìm kiếm không tồn tại"
- `GET /api/v1/ho-so-phap-ly-dn` → BE 404 `{"success":false,"error":{"code":"ERR-SYS-00-04-01","message":"Cannot GET /api/v1/ho-so-phap-ly-dn",...}}`
- `GET /api/v1/ho-so-phap-lys` → BE 404 (6 biến thể cùng pattern)

---

## T2.A4 Gate Decision

**Status:** 🚫 **BLOCKED 0/6 — log bug + cascade-block**

**Todo status:** `[!]` blocked.

**Cascade impact:**
- **P5 Cross-module DN/VV/HSPL** (`plan.md §P5 T5.4`) — mất 1 trong 6 flow cross-module; pass rate tính trên 5/6 flow còn lại.
- **Preset P1 flow-module** (DN detail Tab #2 verify) — không verify được KPI "Tab #2 hiện 1 hồ sơ PL".
- **T3 Workflow phase** — không có SM-HSPL độc lập trong plan (HSPL không có workflow phê duyệt — chỉ CRUD via tab DN), nên không cascade T3.
- **T4 Functional phase** — plan không có task functional riêng cho HSPL (gộp trong T4.4 Functional DN 18 TC). Cascade T4.4 sẽ bị reduce coverage nếu tab Hồ sơ vẫn placeholder tại P4.

**QA recommendation — Option A/B/C cho user tại C2 review:**
- **(A) Log bug + cascade-block + continue T2.A5 CTDT/KHOAHOC** *(QA default, consistent T2.A1 + T2.A3 pattern; không dừng round)*
- **(B) Pause T2.A4, escalate dev fix BUG-QLDN-UI-001 + build BE endpoint HSPL (có thể mất 2-3 ngày), rồi retry seed**
- **(C) Pause toàn bộ P2, chờ dev fix batch 3 cascade-block (HD + TVCS + HSPL) cùng lúc**

QA đề xuất **(A)** để giữ momentum seed-phase, dev song song fix 3 bug Critical cùng sprint.

---

*Seed attempt: 2026-04-24 17:04-17:10 (0/6 — BLOCKED tab placeholder + BE missing) | QA AI via Claude Code + Chrome DevTools MCP | Phase P2 Block A Tier 2*
*Next: T2.A5 seed CTDT + KHOAHOC (pending user Option A/B/C decision).*
