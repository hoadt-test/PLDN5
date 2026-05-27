# Seed Report — 01-TC-FR-IV-01 Quản lý TVV (CRUD)

**Date:** 2026-05-09
**Tester:** cb_nv_tw_01 (Cục Bổ trợ tư pháp - Bộ Tư pháp)
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/danh-sach
**Source TC file:** `output/test-cases/CG-TVV/01-TC-FR-IV-01-quan-ly-tvv-CRUD.md` (34 TC)

---

## A. Reconnaissance — data có sẵn (qua API `/api/v1/tu-van-viens`)

| Trạng thái | Đếm | Ghi chú |
|---|---:|---|
| HOAT_DONG | 14 | Thuộc TW. TVV-BTP-TW-0035 (`999513090019`), TVV-BTP-TW-0034, ... 0001 |
| MOI_DANG_KY | 10 | TVV-BTP-TW-0019..0028 |
| YEU_CAU_BO_SUNG | 2 | TVV-BTP-TW-0017, 0010 |
| CHO_KICH_HOAT | 5 | TVV-BTP-TW-0030, 0031, ... |
| TU_CHOI | 4 | TVV-BTP-TW-0018, 0015, 0012 |
| TAM_DUNG | 0 | — |
| CHO_THAM_DINH | 0 | — |
| DANG_THAM_DINH | 0 | — |
| CHO_PHE_DUYET | 0 | — |
| VO_HIEU_HOA | 0 | — |
| **Tổng** | **35** | — |

**Đơn vị phân bố:** 100% thuộc TW (BTP-TW). 0 record thuộc BN (BKH/BTC/BCT) hoặc DP (Sở TP AG/BG/BNI).

---

## B. Mapping TC → Data

| TC | Data needed | Trạng thái Seed |
|---|---|---|
| TC-TVV-UI-01/UI-02 | qtht_01 hoặc cb_nv_tw_01 đã đăng nhập | ✅ Sẵn sàng |
| TC-TVV-UI-03 | ≥3 MOI_DANG_KY + ≥2 CHO_THAM_DINH + ≥1 DANG_THAM_DINH + ≥1 YEU_CAU_BO_SUNG + ≥5 HOAT_DONG + ≥1 TAM_DUNG | ⚠️ Partial — chỉ MOI_DANG_KY/HOAT_DONG/YEU_CAU_BO_SUNG có data; CHO_THAM_DINH/DANG_THAM_DINH/TAM_DUNG = 0 → verify badge =0 thay vì >0 |
| TC-TVV-001 | ≥5 TVV TW + ≥3 BN + ≥3 DP | ⚠️ Partial — 35 TW, 0 BN, 0 DP |
| TC-TVV-002 | cb_nv_dp_01 + TVV thuộc HN/HP | ⚠️ Login DP có thể nhưng không có TVV thuộc DP → empty list (vẫn verify được multi-tenant guard qua direct URL) |
| TC-TVV-003 | Mixed state TVV | ✅ |
| TC-TVV-004 | ≥25 TVV trong tab Đang hoạt động | ❌ Chỉ 14 → SKIP test pagination ≥25 / verify với 14 record + pagination control |
| TC-TVV-005 | TVV HOAT_DONG | ✅ TVV-BTP-TW-0035 |
| TC-TVV-101 | ≥1 Tổ chức + ≥1 Lĩnh vực HOAT_DONG | ✅ Đã có Công ty Luật TNHH Alpha + Lĩnh vực Doanh nghiệp/Lao động/... |
| TC-TVV-102/104/107/108/109 | Negative input — không cần seed | ✅ |
| TC-TVV-103 | Existing CCCD | ✅ Sử dụng `999513090019` của TVV-BTP-TW-0035 |
| TC-TVV-105 | DevTools tamper FK | ✅ |
| TC-TVV-106 | 6 file PDF × 9MB | ⚠️ Mock thử với 6 file nhỏ + tamper Content-Length nếu cần |
| TC-TVV-107 | 11 file PDF × 1MB | ⚠️ Generate 11 file dummy 1KB |
| TC-TVV-108 | EICAR test file | ⚠️ Tạo `eicar.pdf` từ test string |
| TC-TVV-201 | TVV MOI_DANG_KY | ✅ TVV-BTP-TW-0028 |
| TC-TVV-202 | TVV HOAT_DONG | ✅ TVV-BTP-TW-0035 |
| TC-TVV-203 | cb_nv_dp_01 + TVV khác đơn vị | ⚠️ Switch login |
| TC-TVV-301 | TVV MOI_DANG_KY chưa có VV | ✅ TVV-BTP-TW-0019 (soVuViecDaXuLy=0) |
| TC-TVV-302 | TVV HOAT_DONG có VU_VIEC DANG_XU_LY | ❌ Tất cả TVV HOAT_DONG đều `soVuViecDaXuLy=0` → SKIP với reason: không có TVV nào đang có VV. Có thể dùng UI thử + log behavior |
| TC-TVV-401 | TVV per state | ⚠️ Verify 5/7 states (MOI_DANG_KY, YEU_CAU_BO_SUNG, CHO_KICH_HOAT, HOAT_DONG, TU_CHOI). 3 state thiếu (TAM_DUNG, DANG_THAM_DINH, CHO_PHE_DUYET, CHO_THAM_DINH, VO_HIEU_HOA) — SKIP/N/A |
| TC-TVV-402 | tvv_01 | ✅ Switch login |
| TC-TVV-501 | 2 user race CCCD | ❌ SKIP — single browser limitation (race condition cần 2 session đồng thời) |
| TC-TVV-502 | Unicode + emoji | ✅ |
| TC-TVV-503/504 | Whitespace | ✅ |
| TC-TVV-505/506 | Soft-deleted TVV | ⚠️ Tạo từ TC-TVV-301 trước, sau đó test 505/506 |
| TC-TVV-507 | Leap year 29/02/2024 | ✅ |
| TC-TVV-601 | Vừa tạo TVV | ✅ Tied with 101 |
| TC-TVV-602 | ≥2 TC TV | ✅ Có Alpha + Beta + Gamma + Epsilon + Đoàn LS |

**Total:** 34 TC → ~28 chạy được full / ~3 partial / ~3 SKIP

---

## C. Records test sẽ tạo (B-Run sẽ insert)

Sẽ ghi log sau khi B-Run hoàn thành các TC happy path.
