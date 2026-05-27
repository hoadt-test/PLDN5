# Seed Report — 02-TC-moc-tien-do

**Run date**: 2026-05-11  
**Module**: FR-14 / Mốc tiến độ (Accordion #3 trên form HĐ)

## Pre-conditions

- HĐ HDTV-20260511-0001 (DANG_THUC_HIEN, gia_tri 50tr, 0 VV link) đã seed sẵn từ file 01 — dùng làm base cho TC-MTD-001..023.
- Mốc tiến độ ban đầu: 0 record (accordion Detail page hiện "Chưa có mốc tiến độ").

## Records seed kế hoạch

| Mốc # | Tên mốc | ngay_du_kien | ngay_thuc_te | trang_thai_moc | Purpose |
|-------|---------|--------------|--------------|----------------|---------|
| M1 | Khảo sát hiện trạng | 2026-06-15 | — | CHUA_BAT_DAU | TC-MTD-001 happy + TC-MTD-020 default state |
| M2 | Đề xuất giải pháp | 2026-07-15 | — | DANG_THUC_HIEN | TC-MTD-002 cập nhật trạng thái |
| M3 | Bàn giao | 2026-12-15 | — | CHUA_BAT_DAU | TC-MTD-003 xóa |

## Block thực thi seed

Khi click `[+ Thêm mốc tiến độ]` trên modal Edit HĐ (button uid=32_46 trong snapshot), session token bị revoke ngay lập tức → redirect login. Không hoàn thành thêm Mốc qua UI.  

Backend `POST /api/v1/hop-dong-tu-vans/{id}/moc-tien-do` chưa probe (chưa biết shape payload) — risk token revoke thêm. DEFERRED.

## Status

🚫 BLOCKED toàn bộ B-Seed cho file 02. Cần fix bug token revoke (BUG-ENV-001 cross-cut) trước khi rerun.

*Generated 2026-05-11*
