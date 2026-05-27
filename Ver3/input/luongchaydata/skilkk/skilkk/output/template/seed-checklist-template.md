# Seed Checklist — {{MODULE_NAME}} ({{MODULE_CODE}})

> **Phase:** GĐ 1 Pure Seed (per test-strategy.md §7.0 v3.0)
> **Ngày:** YYYY-MM-DD
> **Tester:** {{name}}
> **Round:** round{{N}}
> **Account dùng seed:** {{cb_nv_tw_01 / cb_pd_tw_01 / qtht_01}} (CB NV — KHÔNG cần switch khi seed)

## Nguyên tắc (pure seed mindset)

- Chỉ tạo record ở **entry state** (state đầu sau thêm mới).
- KHÔNG advance workflow, KHÔNG switch account, KHÔNG test transition.
- Bug phát hiện khi seed → ghi cột **Note**, KHÔNG log bug ngay (log ở GĐ 3 Functional).
- Idempotent: Trước khi tạo — check unique key (MST/username/mã) đã tồn tại trên UI chưa. Tồn tại → skip, copy Sample ID hiện tại.

## Input fixture

- **Giá trị nhập:** [`input/data/seed-fixture.yaml > {{entity_key}}_variants`](../../../input/data/seed-fixture.yaml)
- **Click flow:** [`input/flow-module.md §{{module_section}}` Bước 1 (thủ công)](../../../input/flow-module.md)
- **Màn hình:** {{SCR-XX}}

## Tier dependencies (check trước khi seed)

| Dependency | Entity | Đã seed? | Note |
|-----------|--------|:--------:|------|
| Tier 0 prereq | DANH_MUC `{{linh_vuc_phap_ly / loai_dn}}` | ☐ | Có trong `seed-fixture.yaml > tier_0_prerequisite` |
| Tier 0 prereq | DON_VI `{{TW-CUC / DP-HN}}` | ☐ | |
| Tier 0 prereq | TAI_KHOAN `{{cb_nv_tw_01 / cb_pd_tw_01}}` | ☐ | |
| Upstream Tier | `{{DOANH_NGHIEP / TU_VAN_VIEN / VU_VIEC}}` | ☐ | Ref: [entity-map.md](../../../input/data/entity-map.md) |

---

## Seed checklist — 6 variants

| # | Variant | Entry state | Seeded | Sample ID | Note |
|---|---------|-------------|:------:|-----------|------|
| 1 | `{{entity}}_variants[1]` | `{{ENTRY_STATE}}` | ☐ Y / ☐ N / ☐ BLOCKED | {{ID}} | |
| 2 | `{{entity}}_variants[2]` | `{{ENTRY_STATE}}` | ☐ Y / ☐ N / ☐ BLOCKED | {{ID}} | |
| 3 | `{{entity}}_variants[3]` | `{{ENTRY_STATE}}` | ☐ Y / ☐ N / ☐ BLOCKED | {{ID}} | |
| 4 | `{{entity}}_variants[4]` | `{{ENTRY_STATE}}` | ☐ Y / ☐ N / ☐ BLOCKED | {{ID}} | |
| 5 | `{{entity}}_variants[5]` | `{{ENTRY_STATE}}` | ☐ Y / ☐ N / ☐ BLOCKED | {{ID}} | |
| 6 | `{{entity}}_variants[6]` | `{{ENTRY_STATE}}` | ☐ Y / ☐ N / ☐ BLOCKED | {{ID}} | |

**Legend "Seeded":**
- `Y` — Record tạo thành công, hiển thị đúng entry state trên UI
- `N` — Skip (variant đã tồn tại — ghi Sample ID cũ vào cột)
- `BLOCKED` — Không tạo được; ghi reason code vào Note

**Reason codes (§7.0c test-strategy.md):** `EXTERNAL_API` / `AUTO_TRANSITION` / `TIME_TRAVEL` / `CRON_DEPENDENT` / `UI_BUG` / `ENDPOINT_404` / `FORM_VALIDATION` / `WORKFLOW_STUCK`

---

## Kết quả tổng

| Metric | Giá trị |
|--------|---------|
| Total variants | 6 |
| Seeded OK (Y) | {{N}} |
| Skipped (đã tồn tại) | {{N}} |
| BLOCKED | {{N}} (ghi reason codes) |
| Bug notes (để log ở GĐ 3) | {{N}} |

## Gate cho GĐ 2 Workflow

- ☐ Ít nhất 1 variant seeded OK → đủ điều kiện chạy L3 workflow test (happy path cần 1 record)
- ☐ Đủ ≥2 variants để test reject branches riêng record (không nhiễu happy)
- ☐ Tier dependencies đều seeded — downstream module sẵn sàng

## Tham chiếu

- [test-strategy.md §7.0 Seed Fixture Protocol](../../test-strategy.md)
- [seed-fixture.yaml](../../../input/data/seed-fixture.yaml)
- [flow-module.md](../../../input/flow-module.md)
- [entity-map.md](../../../input/data/entity-map.md)
- Phụ lục 3 Troubleshooting: [flow-module.md](../../../input/flow-module.md)
