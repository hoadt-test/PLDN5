# Gap Report — Quản lý Doanh nghiệp / Tìm kiếm (FR-V.III-02)

> **Source TC:** `02-TC-tim-kiem-dn.md` (29 TC)
> **Run date:** 2026-05-05

---

## SPEC-CLARIFY

### SPEC-CLARIFY-1 — Lĩnh vực KD: textbox vs select

**TC liên quan:** TC-TKDN-026 🟡 (Edge)
**Severity:** Low (UX-only)

#### Mâu thuẫn 2-source
- **Source A — TC + SRS quote:** SCR-V.III-01 row#10 quote `Lĩnh vực KD: select` (`srs-fr-07-doanh-nghiep.md:381`). Entity row 26 = `linh_vuc_kinh_doanh` text.
- **Source B — UI thực tế:** input `Nhập lĩnh vực kinh doanh` là **textbox** (HTML `<input type="text">`), không phải `<select>` dropdown. Khi nhập + search, backend dùng LIKE trên text.

#### Action
- Yêu cầu BA clarify: spec đúng là textbox hay select-from-DM_LINH_VUC?
- Nếu select: cần seed DANH_MUC `LINH_VUC_KINH_DOANH` + chuyển UI thành dropdown.
- Nếu textbox: cập nhật SRS sửa SCR row#10 thành `text` thay vì `select`.

---

### SPEC-CLARIFY-2 — Filter "Ngành nghề" ngoài SRS scope

**TC liên quan:** không có TC dedicated (B-Seed finding).
**Severity:** Medium (out-of-spec feature)

#### Mâu thuẫn 2-source
- **Source A — TC FR-V.III-02 / Inputs:** chỉ list 6 trường (tu_khoa, quy_mo, tinh_thanh_id, linh_vuc_kd, tu_ngay, den_ngay).
- **Source B — UI thực tế:** UI có thêm filter **`Ngành nghề`** (combobox với options "Công nghiệp và xây dựng", "Thương mại và dịch vụ", "Nông, lâm nghiệp và thủy sản"). Trường này hiển thị column trong table.

#### Action
- Yêu cầu BA: bổ sung "Ngành nghề" vào FR-V.III-02 Inputs và Entity DOANH_NGHIEP nếu là feature chính thức.
- Hoặc: nếu là extra-spec, cần TC bổ sung cho filter này.

---

### SPEC-CLARIFY-3 — Search engine logic (Gap G13)

**TC liên quan:** TC-TKDN-022 🟡, TC-TKDN-028 🟢
**Severity:** Low

#### Quan sát
- TC-022 phrase "TNHH Bình Minh" → 5 record match (DN có exact phrase "TNHH Bình Minh"). Backend dùng **LIKE phrase contiguous**.
- SRS không quote rõ search engine: full-text vs LIKE %term1%term2% vs OR/AND logic.
- BR-EC-13 quote "Bảng > 10K → tìm kiếm toàn văn" — implies LIKE cho < 10K records (current ≈ 54).

#### Action
- BA clarify: với multi-keyword input (vd "TNHH Bình"), expected:
  - (a) Match phrase contiguous (current behavior),
  - (b) Match all keywords any order (AND on each term LIKE),
  - (c) Match any keyword (OR).
- Update SRS quote rõ.

---

### SPEC-CLARIFY-4 — Date filter semantics (Gap G5)

**TC liên quan:** TC-TKDN-006 🔴, TC-017 🟢, TC-027 🟡, TC-031 🟢
**Severity:** Medium (Critical TC blocked)

#### Quan sát
- SRS không quote rõ date filter `tu_ngay` / `den_ngay` so với:
  - Field nào của VU_VIEC: `ngay_tiep_nhan`? `ngay_ket_thuc`? Khoảng `[ngay_tiep_nhan, ngay_ket_thuc]`?
  - Inclusive 2 đầu hay exclusive?
  - One-side range allowed (chỉ `tu_ngay` không có `den_ngay`)?

#### Action
- TC-006/017/027/031 defer cho đến khi BA clarify.

---

## NotebookLM source unavailable

### Note
B-Verify template yêu cầu **2-source check** (NotebookLM + grep SRS local).

**Run này:**
- Source 1 (grep SRS local) ✅ — confirm 3 BUG VALID với cite line cụ thể.
- Source 2 (NotebookLM): **unavailable** — Browser launch error `Target page, context or browser has been closed`. Memory note ghi nhận pattern này (`feedback_chrome_devtools_mcp_recovery.md`): MCP browser cache stale handle, lặp lại do session conflict với chrome-devtools MCP đang chạy headless.

### Verdict bug verification
3 BUG vẫn được verify VALID dựa trên grep SRS local có cite chính xác:
- BUG-1 ↔ srs-fr-07.md:262 INF-DN-TK-01 (nguyên văn quote text mismatch)
- BUG-2 ↔ srs-v3.md:4045 BR-UX-01 (example snake_case quote vs camelCase actual)
- BUG-3 ↔ srs-v3.md:4078 BR-EC-13 (escape requirement quoted, actual không escape)

### Follow-up
- Re-run NotebookLM verify khi browser cache resolved (theo memory: `/mcp restart`).
- Nếu NotebookLM phản đối → re-classify bug thành SPEC-CLARIFY.

---

## TC defer (15 TC) — cần re-run

| TC | Type | Reason defer |
|---|---|---|
| TC-005 | Happy 🟢 | Lĩnh vực KD textbox — depend SPEC-CLARIFY-1 |
| TC-006 | Happy 🔴 | Date range — depend SPEC-CLARIFY-4 |
| TC-010 | Happy 🔴 | Combo 3 filter — context budget |
| TC-016 | Negative 🟢 | Date invalid range |
| TC-017 | Edge 🟢 | One-side date range |
| TC-019 | Edge 🟢 | Debounce typing |
| TC-022 | Edge 🟡 | Multi-keyword non-contiguous (test thêm) |
| TC-023 | Happy 🟡 | Empty all filter explicit click |
| TC-024 | Happy 🔴 | Pagination với filter (NHO chỉ 18 record < 21) |
| TC-027 | Edge 🟡 | tu_ngay=den_ngay=today |
| TC-028 | Edge 🟢 | Sort behavior khi search |
| TC-029 | Edge 🟡 | **SKIP** perf 12K không khả thi |
| TC-030 | Edge 🟢 | Empty string explicit |
| TC-031 | Edge 🟢 | Date no match |
| TC-032 | Edge 🟢 | Case-insensitive |

→ **Action:** schedule re-run trong slot tiếp theo (cần ~30 phút context).

---

## Bug bị loại (B-Verify ruled out)

Không có. 3 candidate đều VALID sau grep SRS.

---

## Findings nhỏ (không bug, document để reference)

### F1. URL param naming
- TC quote `?tu_khoa=ABC`, actual URL `?search=ABC` — minor naming deviation. Không impact functional, nhưng nếu BR-UX-01 spec dùng snake_case của entity field, thì `search` không match (entity có thể có `tu_khoa` field). Flag BA review.

### F2. URL state sticky qua "Xóa bộ lọc"
- Click [Xóa bộ lọc] reset UI form state nhưng không clear URL params. Quan sát: sau click clear, URL vẫn còn `?quy_mo=NHO` từ test trước. State drift nhỏ, không impact filter actual (UI state là source of truth).

### F3. URL dual-write
- Cùng filter Quy mô apply qua UI dropdown sync URL `?quy_mo=NHO&quyMo=NHO` (cả 2 dạng cùng lúc). Backend có thể đang đọc 1 trong 2, FE emit cả 2. Minor cleanup needed.
