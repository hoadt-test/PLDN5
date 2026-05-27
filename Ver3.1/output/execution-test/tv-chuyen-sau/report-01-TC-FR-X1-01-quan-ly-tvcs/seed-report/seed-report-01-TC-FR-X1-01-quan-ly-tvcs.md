# Seed Report — B1 FR-X1-01 Quản lý TVCS

**Ngày seed:** 2026-05-11
**Tester:** cb_nv_tw_01

## Inventory env quan sát (qua SCR-X1-01 + API direct)

### TVCS records: 20 total (sau session)

| State | Count |
|---|---:|
| TIEP_NHAN | 7 |
| PHAN_CONG | 4 |
| DANG_TU_VAN | 3 |
| HOAN_THANH | 0 ❌ |
| CHO_PHE_DUYET | 0 ❌ |
| DA_DUYET | 2 |
| HUY | 4 (+1 sau TC-018) |

### Records seed/walked trong session

| Action | Record | State |
|---|---|---|
| CREATE (TC-002) | TVCS-20260511-0001 | TIEP_NHAN (mới tạo) |
| T9 HUY (TC-018) | TVCS-20260511-0001 | TIEP_NHAN → HUY (lý do "DN báo hoãn yêu cầu tư vấn...") |

### CG inventory (qua API `/api/v1/tu-van-viens`)

| ID | Họ tên | lvIds |
|---|---|---|
| 23afb884-... | huongcg | `[]` ❌ |
| 03a199b0-... | Hồ Văn Mười Tám | `[]` ❌ |
| 5775298e-... | Trương Văn Mười Sáu | `[]` ❌ |
| 5e0377d4-... | Đinh Văn Mười Bốn | `[]` ❌ |

**4/4 CG có lvIds rỗng** — modal Phân công luôn empty → chặn T2.

### Lĩnh vực PL inventory (10 mã)

THUE / LAO_DONG / DAT_DAI / DAN_SU / THUONG_MAI / HINH_SU / HANH_CHINH / SHTT / DOANH_NGHIEP / DAU_TU

### DN inventory

Sample: Sông Hồng BKH / Hoàng Gia AG / QA Test DN-004 / Sao Mai NH1 / Hưng Thịnh VU2 / Tân Bình SN1 / Hoa Sen SN2 / Đại Phúc NH2 / Vạn Phúc VU1 / Test R778b / Hộ kinh doanh Gạo Doe bơ / DN-NEW-SN2 ...

## API base path discovery

| Resource | Path API thực tế | Path SRS quote |
|---|---|---|
| TVCS list/CRUD | `/api/v1/noi-dung-tu-van-cs` | `/api/v1/tu-van-chuyen-sau` |
| TVCS detail | `/api/v1/noi-dung-tu-van-cs/{id}` | same |
| CG list | `/api/v1/tu-van-viens?loaiTvv=CG` | (not quoted) |
| DN list | `/api/v1/doanh-nghieps` | (not quoted) |
| Lĩnh vực PL tree | `/api/v1/danh-muc/tree?loaiDanhMuc=LINH_VUC_PL` | (not quoted) |
| Auth | `/api/v1/auth/{login,verify-otp,me}` | (not quoted) |

## SEED GAP recommendations

1. **CG lvIds**: vào FR-04 Mạng lưới TVV → edit each of 4 CG → gán ≥1 Lĩnh vực PL phù hợp chuyên môn. Ưu tiên DAN_SU + LAO_DONG + DAT_DAI để cover test record có sẵn.
2. **HOAN_THANH state**: cg_01 login → mở TVCS-20260507-0013 (DANG_TU_VAN huongcg) → click [Hoàn thành] (cần ket_qua VB TVPL không rỗng).
3. **CHO_PHE_DUYET state**: auto-tạo sau T5 HOAN_THANH (BR-FLOW-01).
4. **DA_DUYET owner cb_nv_tw_01**: cần walk full T1→T7 với owner cb_nv_tw_01.
5. **101 records** (TC-029): skip — low priority edge case.
6. **HD-TV record** (TC-043): seed qua FR-14 module nếu cần test cross-FR.

## Workaround navigation pattern (đã verify)

Per memory `feedback_no_url_no_row_click.md`:
- Login → dashboard (default)
- Sidebar click "Quản lý tư vấn" (parent) → "Tư vấn chuyên sâu" (child) → URL `/tv-chuyen-sau/danh-sach` (giữ session ✅)
- Row icon "edit" (uid button) → URL `/tv-chuyen-sau/{uuid}` (detail, giữ session ✅)
- Detail "Quay lại danh sách" button → list (giữ session ✅)
- KHÔNG dùng `navigate_page` URL direct, KHÔNG click vào StaticText `MÃ TƯ VẤN` text.

Pattern này áp dụng cho B2-B6 cùng module.
