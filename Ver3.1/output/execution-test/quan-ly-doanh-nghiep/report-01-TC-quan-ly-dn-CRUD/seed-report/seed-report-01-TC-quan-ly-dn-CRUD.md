# Seed Report — 01-TC-quan-ly-dn-CRUD

**Date**: 2026-05-09
**Module**: FR-07 W2.1 Quản lý DN
**TC file**: `01-TC-FR-V.III-01-quan-ly-dn-CRUD.md` (41 TC)

---

## A. Pre-existing data (qtht_01 R toàn cục)

**Total DN trong env**: 27 record (verified qua list `/api/v1/doanh-nghieps?page=1&pageSize=20` — pagination "1-20 / 27 mục")

| Mã DN | Tên | MST | Quy mô | Tỉnh/TP | Số VV | Tổng chi phí |
|------|-----|-----|--------|---------|-------:|--------:|
| DN-TW-001 | Công ty TNHH Hữu Nghị TW | 0400000004 | Nhỏ | Hà Nội | 0 | 13.802.407 |
| DN-BTC-001 | Công ty CP Trường Thịnh BTC | 0200000007 | Vừa | Hà Nội | 0 | 0 |
| DN-BKH-001 | Công ty TNHH Sông Hồng BKH | 0100000003 | Nhỏ | Hà Nội | 0 | 17.950.593 |
| DN-BCT-001 | DNTN Đông Dương BCT | 0300000000 | Siêu nhỏ | Hà Nội | **3** | 0 |
| DN-AG-001 | Công ty TNHH Bình Minh AG | 1600000003 | Siêu nhỏ | An Giang | 1 | 10.617.247 |
| DN-AG-004 | Hộ kinh doanh Đại Việt AG | 1600000035 | Siêu nhỏ | An Giang | 1 | 0 |
| DN-BG-001 | Công ty TNHH Phương Đông BG | 2400000008 | Nhỏ | Bắc Giang | 1 | 24.104.923 |
| DN-BNI-003 | Hộ kinh doanh Phát Đạt BNI | 2300000029 | Siêu nhỏ | Bắc Ninh | 0 | 0 |
| DN-NEW-SN1..VU2 | 7 DN seed batch (An Giang) | 0500000008..0500000054 | mixed | An Giang | 0 | 0 (1 có 2.5M) |
| DN-HNI-0001..0003 | 3 DN test cũ Hà Nội | 1234567893..9999999999 | mixed | mixed | 0 | 0 |
| DN-HCM-0001 | àdsadfsadf (test garbage) | 0242134452 | Siêu nhỏ | — | 0 | 0 |
| DN-BNH-0001 | Công ty TNHH Phú Cường BN | 5700000029 | Vừa | Bắc Ninh | 0 | 0 |
| DN-BGG-0001 | Công ty CP Vạn Lộc BG | 5600000018 | Vừa | Bắc Giang | 0 | 0 |

**Có cross-FR data**: DN-BCT-001 có 3 VV link (DA_PHAN_CONG state) — đủ test Tab Lịch sử + ERR-DN-03.

## B. Data seeded (Phase B 2026-05-09)

KHÔNG seed thêm. Toàn bộ TC dùng data có sẵn.

## C. Data còn thiếu (BLOCK Phase B execution)

| TC ID | Data missing | Có thể seed? |
|-------|-------------|---|
| TC-DN-308 (Race CREATE same MST) | Cần 2 user concurrent submit | ❌ Không seed UI được — BLOCK |
| TC-DN-014/015/015b/015c (LINH_VUC junction multi-select) | UI Lĩnh vực KD là TEXTBOX → không có multi-select picker | ❌ BLOCK by BUG-DN-FUNC-001 |
| TC-DN-016 (File upload) | Form không có field "File đính kèm" | ❌ BLOCK by BUG-DN-FUNC-003 |
| TC-DN-017 (BR-AUTH-EMAIL-01 sync) | Cần dn_01 chuyên trang riêng | ⚠️ Defer cross-FR-VIII |
| TC-DN-105 (Delete VV HOAN_THANH) | Không có DN với VV state HOAN_THANH | ⚠️ Cần FR-05 seed |
| TC-DN-302 (Unicode tên DN multi-script) | KHÔNG cần seed — test khi edit | ✅ Có thể test |
| TC-DN-308 (Concurrent CREATE same MST) | Cần 2 instance + race | ❌ BLOCK |
| TC-DN-309 (Soft-deleted DN restore) | Cần admin tool restore | ❌ BLOCK |

---

**Status**: Data sẵn đủ test ~70% TC. BLOCK 30% do UI gaps (BUG-FUNC-001/003) hoặc cross-module dependency.
