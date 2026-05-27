# Seed Report — B3

**Ngày:** 2026-05-09
**TK:** qtht_01

## Env state

CO_QUAN_DON_VI tab: 0 record.

## Seed cần thiết (per SRS line 355)

- 1 record TW: Cục BLDS&KT (Bộ Tư pháp)
- 63 record ĐP: 63 Sở Tư pháp tỉnh thành
- ~20 record BN: Bộ/Ngành (Bộ Y tế, Bộ Lao động, Bộ Tài chính, ...)

**Total expected:** ~84 record.

## Seed thực tế tạo

KHÔNG TẠO ĐƯỢC — POST /api/v1/danh-muc trả 422 (UC103 endpoint chưa wire). BUG-DM-009.

## Cleanup

KHÔNG CẦN — không tạo record nào.
