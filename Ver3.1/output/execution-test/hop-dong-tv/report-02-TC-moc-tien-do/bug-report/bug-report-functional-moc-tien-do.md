# Bug Report — FR-14 / Mốc tiến độ (file 02)

**Run date**: 2026-05-11  
**Verification**: NotebookLM 4dd0675e + SRS local `srs-fr-14-hop-dong-tv-v3.1.md`.

## VALID

**(không có bug VALID cho file này — 8/9 TC BLOCKED trước khi quan sát được behavior)**

UI surface đã verify hợp lệ:
- Edit modal có button `[+ Thêm mốc tiến độ]` (uid=32_46) đúng SRS:280 row#8.
- Detail page có accordion "Mốc tiến độ" với 6 cột header (TT / Tên mốc / Ngày dự kiến / Ngày thực tế / Trạng thái / Ghi chú).

## GAP

**(không có bug GAP cho file này — chưa đủ data quan sát)**

## ENV BLOCKER (cross-cut, không vô bug-report module FR-14)

**BUG-ENV-001 [Critical, cross-cut]** — Token revoke lặp lại  
- **Trigger**: Click `[+ Thêm mốc tiến độ]` trên modal Edit HĐ; cũng xảy ra sau khi gọi nhiều API `fetch` qua DevTools console.
- **Evidence**: `GET /api/v1/auth/me` 401 `ERR-AUTH-SYS-00-03 "Token đã bị thu hồi"`.
- **Impact**: Block toàn bộ phase B sweep 9 TC file này + ảnh hưởng file 03/04/05/06.
- **Action**: escalate Dev/Ops re session token policy. Không log riêng cho FR-14 vì là vấn đề chung HT.

*Generated 2026-05-11*
