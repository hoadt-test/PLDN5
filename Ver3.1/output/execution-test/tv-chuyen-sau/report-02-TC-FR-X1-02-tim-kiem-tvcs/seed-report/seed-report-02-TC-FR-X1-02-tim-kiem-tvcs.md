# Seed Report — B2 FR-X1-02 Tìm kiếm TVCS

**Ngày:** 2026-05-11

## Inventory env

Sau B1 tests:
- 23 records TVCS total
- Pagination 2 pages (20 + 3)
- 4 records mới TVCS-20260511-0002..0005 (Lao động, TIEP_NHAN, Tân Bình SN1) — tạo qua TC-008 boundary 50KB test

## State breakdown (API verify)

| State | Count |
|---|---:|
| TIEP_NHAN | 11 (sau TC-008 +4) |
| PHAN_CONG | 4 |
| DANG_TU_VAN | 3 |
| HOAN_THANH | 0 ❌ seed gap |
| CHO_PHE_DUYET | 0 ❌ seed gap |
| DA_DUYET | 2 |
| HUY | 3 (sau TC-005 -1) |
| **Total** | 23 |

## Lĩnh vực distribution (API verify)

| LV | Count |
|---|---:|
| LAO_DONG | 6 |
| ... | ... |

## Cleanup needed (low priority)

3 large records 50KB created bởi TC-008 boundary test:
- TVCS-20260511-0003 (50KB-1)
- TVCS-20260511-0004 (50KB exact)
- TVCS-20260511-0005 (50KB+1) — record này illegally inserted vì BUG-TVCS-NEW-002

Can manually delete after dev fix.

## Reuse cho B2

Không cần seed thêm — env có đủ records để cover hầu hết filter combinations đã test.

Cho TK-014 (BR-AUTH-08 cross-unit) cần seed records ở các đơn vị khác (TW + BN + DP-AG + DP-BG) để compare. Hiện env có records mix donViId.
