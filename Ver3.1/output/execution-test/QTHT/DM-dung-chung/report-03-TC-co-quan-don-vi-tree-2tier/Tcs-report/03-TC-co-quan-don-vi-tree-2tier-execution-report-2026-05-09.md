# Execution Report — B3 `03-TC-co-quan-don-vi-tree-2tier.md`

**Ngày:** 2026-05-09
**Tester:** qtht_01
**URL:** `/quan-tri/danh-muc/CO_QUAN_DON_VI`
**Scope:** 38 TC (UC103 đặc thù tree 2-tầng BR-AUTH-02 + ERR-DV + edge tree + R2 fill)

## Tổng hợp

| Metric | Count |
|---|---:|
| PASS | 1 (LIST renders empty state) |
| FAIL | 4 (modal missing fields + endpoint 422 + Xuất Excel disabled khác behavior + Empty state vs spec ~100 records) |
| BLOCKED | 33 (UC103 implementation gap — không có tree UI, không có cap enum, không có loai_don_vi enum, không có seed) |
| **Tổng** | **38** |

## Findings critical

UI render generic 6-field modal cho CO_QUAN_DON_VI sub-tab nhưng **toàn bộ UC103 specific implementation thiếu**:

1. **Empty list** — Spec line 355: ~100 record (Cục BLDS&KT TW + 63 Sở Tư pháp ĐP + ~20 Bộ/Ngành BN). Reality: 0 record.
2. **POST /api/v1/danh-muc với loai='CO_QUAN_DON_VI' → 422** — Backend reject; có thể vì DON_VI là entity riêng (§3.4.3 — table khác DANH_MUC).
3. **GET /api/v1/danh-muc?loaiDanhMuc=CO_QUAN_DON_VI&page=1&pageSize=20 → 422** — list endpoint cũng reject.
4. **GET /api/v1/danh-muc/tree?loaiDanhMuc=CO_QUAN_DON_VI → 304** (cached, returns empty array, không reject) — endpoint duy nhất hoạt động.
5. **Modal 6 generic fields** — Spec line 326-355 cần:
   - `cap` enum (TW, BN, ĐP)
   - `loai_don_vi` enum (CUC, SO, BO_NGANH)
   - `don_vi_cha_id` FK self-ref BR-AUTH-02
   - Tree UI để render cây 2-tầng
6. **Xuất Excel button disabled** trên CO_QUAN_DON_VI tab (chỉ DM này) — khác behavior với 12 DM khác (enabled). Có thể tied with empty list.

**Kết luận:** UC103 hiện trên DM screen chỉ có **vỏ UI** (sub-tab + modal generic), thực thi thực tế chưa có. Cần dev:
- Build UC103 specialized modal (tree picker + cap + loai_don_vi)
- Wire endpoint /api/v1/don-vi (hoặc /danh-muc với extension cho CO_QUAN_DON_VI)
- Seed ~100 record TW + 63 ĐP + 20 BN
- Implement BR-AUTH-02 hierarchy logic

## Chi tiết

### TC PASS

| TC | Result | Note |
|---|---|---|
| TC-DV-001 (LIST render) | PASS | Empty state "Trống / Không có dữ liệu" hiển thị OK |

### TC FAIL

| TC | Result | Note |
|---|---|---|
| TC-DV-002 Modal có cap enum | FAIL | Modal không có cap enum field |
| TC-DV-003 Modal có loai_don_vi enum | FAIL | Modal không có loai_don_vi field |
| TC-DV-004 Tree UI hierarchy | FAIL | Không có tree control |
| TC-DV-005 Seed data | FAIL | Empty list, spec yêu cầu ~100 record |

### TC BLOCKED (UC103 implementation gap chặn 33 TC)

- TC-DV-006..015 ERR-DV-* (5 ERR codes) — không test được vì modal không có fields
- TC-DV-016..025 Edge tree (cap với children, parent guard, depth >2) — không test được
- TC-DV-026..035 R2 fill (cap enum required, parent FK guard) — không test được
- TC-DV-036..038 Permission cross-FR — chờ B10

## Bugs phát hiện

- **BUG-DM-009** mới — UC103 CO_QUAN_DON_VI implementation gap (Critical) — cần dev xây toàn bộ UC103 (tree UI + cap enum + loai_don_vi + seed + endpoint wiring)

Cùng pattern với BUG-DM-006/007/008: UC-specific modal layout chưa build cho UC101/102/103/105/106/107/110.
