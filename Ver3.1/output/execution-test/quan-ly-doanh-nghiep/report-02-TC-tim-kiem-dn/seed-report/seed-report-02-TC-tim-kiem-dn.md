# Seed Report — 02-TC-tim-kiem-dn (Phase B 2026-05-09)

**Date**: 2026-05-09
**TC file**: `02-TC-FR-V.III-02-tim-kiem-dn.md` (32 TC)
**Note**: File này thay thế nội dung 2026-05-05 (Phase B redo sau Phase A v3.1)

## Pre-existing data (verified với cb_nv_tw_01)
- **27 DN** với mixed quy mô (SIEU_NHO/NHO/VUA), mixed tỉnh, mixed ngành (CONG_NGHIEP / NONG_LAM / THUONG_MAI)
- ~20 DN có tên prefix "Công ty" → đủ test search keyword
- 0 DN với >10K record → BLOCK TC-DN-TK-302/305/306 boundary Excel

## Data seeded
KHÔNG seed thêm.

## Block reasons
- TC-DN-TK-302/305/306 (>10K boundary): cần seed >10001 DN — không khả thi runtime
- TC-DN-TK-005 (Multi-select LV): UI là TEXTBOX (BUG-DN-FUNC-001) → KHÔNG có UI multi-select
