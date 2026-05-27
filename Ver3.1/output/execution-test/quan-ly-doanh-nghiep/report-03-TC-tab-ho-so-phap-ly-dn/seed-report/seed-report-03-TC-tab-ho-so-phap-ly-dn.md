# Seed Report — 03-TC-tab-ho-so-phap-ly-dn

**Date**: 2026-05-09
**TC file**: `03-TC-tab-ho-so-phap-ly-dn.md` (40 TC)

## Pre-existing data
- DN-BCT-001 + 26 DN khác: HSPL list đều EMPTY (Tab "Hồ sơ pháp lý" trả "Trống")
- KHÔNG có HSPL seed sẵn — env mới chưa chạy module HSPL

## Data seeded
KHÔNG seed (phụ thuộc BUG-DN-FUNC-008 — form thiếu file_dinh_kem + linh_vuc_id, KHÔNG nên seed cho đến khi dev fix).

## Block reasons
- TC-HSPL-001..005 (5 loại HSPL): blocked do form thiếu 2 fields — vẫn có thể tạo nhưng record HSPL sẽ thiếu data
- TC-HSPL-401..406 (file upload): BLOCKED hoàn toàn — UI không có upload field
- TC-HSPL-101..103 (Update): cần seed HSPL trước → cascade block
- TC-HSPL-301..307 (Search): cần ≥3 HSPL → cascade block
- TC-HSPL-501..502 (View detail): cần HSPL có file → cascade block
- TC-HSPL-601..602 (Cross-DN): cần ≥2 DN có HSPL → cascade block

## Recommendation
Defer Phase B HSPL hoàn toàn cho đến khi dev fix BUG-DN-FUNC-008 (add 2 fields linh_vuc_id + file_dinh_kem).
