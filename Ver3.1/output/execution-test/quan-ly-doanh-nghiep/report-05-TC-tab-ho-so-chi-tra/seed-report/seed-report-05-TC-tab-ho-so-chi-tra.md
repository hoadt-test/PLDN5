# Seed Report — 05-TC-tab-ho-so-chi-tra

**Date**: 2026-05-09
**TC file**: `05-TC-tab-ho-so-chi-tra.md` (18 TC)

## Pre-existing data
- DN-BCT-001 Tab Hồ sơ chi trả: empty state ("Trống"). 2 KPI hiển thị: Tổng HSCT=0, Tổng chi phí=0 đ
- DN-BKH-001 (Tổng chi phí 17.950.593 trong list), DN-AG-001 (10.617.247), DN-TW-001 (13.802.407), DN-BG-001 (24.104.923) — có thể có HSCT, cần verify

## Data seeded
KHÔNG seed thêm. Cross-FR-06 cần Phase B Chi trả tạo HSCT trước.

## Block reasons
- TC-CT-001..004 (DS HSCT actual): BLOCKED — chưa verify env có DN với HSCT
- TC-CT-301/302 (Cross-FR-06 sync): cross-module dependency
- TC-CT-203 (TVV access): cần dn_01 chuyên trang riêng — defer
