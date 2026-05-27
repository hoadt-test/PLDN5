# Seed Report — File 13 NHT CRUD

**Ngày:** 2026-05-09 · **Tester:** Claude (qtht_01)
**URL:** http://103.172.236.130:3000/nguoi-ho-tro

## Data có sẵn (KHÔNG cần seed thêm)

12 NHT đa cấp/đa state đủ data cho B-Run NHT:
| Mã | Họ tên | Đơn vị | Lĩnh vực | Trạng thái |
|---|---|---|---|---|
| NHT-BTP-TW-0005 | NHT TC001 Test BTP TW | Cục Bổ trợ tư pháp | Hành chính, Lao động | Đang hoạt động |
| NHT-STP-BNI-0001 | NHT R8 STP BNI DP 05 | Sở TP Bắc Ninh | Sở hữu trí tuệ | Chờ kích hoạt |
| NHT-STP-BG-0001 | NHT R8 STP BG DP 05 | Sở TP Bắc Giang | Lao động | Chờ kích hoạt |
| NHT-BTC-0001 | NHT R8 BTC BN 05 | Bộ Tài chính | Thuế | Chờ kích hoạt |
| NHT-BKH-0001 | NHT R8 BKH BN 05 | Bộ KHĐT | Doanh nghiệp | Chờ kích hoạt |
| NHT-BTP-TW-0004 | hương 2 | Cục BTP | Đầu tư + 3 lĩnh vực | Chờ kích hoạt |
| NHT-BTP-TW-0003 | hương 1 | Cục BTP | Dân sự + 5 lĩnh vực | Chờ kích hoạt |
| NHT-BTP-TW-0002 | NHT R8 BTP TW 05 | Cục BTP | Doanh nghiệp + Hành chính | Chờ kích hoạt |
| NHT-BTP-TW-0001 | NHT UI Test 04 | Cục BTP | Doanh nghiệp | Tạm dừng |
| NHT-STP-HP-0001 | Đào Thị NHT Hải Phòng | Sở TP Hải Phòng | Đất đai + SHTT | Đang hoạt động |
| NHT-STP-DN-0001 | Lương Văn NHT Đà Nẵng | Sở TP Đà Nẵng | Thuế | Đang hoạt động |
| NHT-STP-AG-0001 | Phùng Thị NHT An Giang | Sở TP An Giang | Doanh nghiệp + Lao động | Đang hoạt động |

**Trạng thái coverage:**
- Đang hoạt động: 4 ✅
- Chờ kích hoạt: 7 ✅
- Tạm dừng: 1 ✅
- Vô hiệu hóa: 0 (chưa có)

**Conclusion B-Seed:**
- Đủ data cho TC list/search/UI verification + SM transition HOAT_DONG ↔ TAM_DUNG.
- Chưa có NHT VO_HIEU_HOA → 1-2 TC SM cần seed (BLOCKED bởi BUG-CGTVV-002 NHT thiếu nút Cập nhật trạng thái → Vô hiệu hóa).
- KHÔNG test được TC Create NHT mới (BUG-CGTVV-002 thiếu nút "+ Thêm Người hỗ trợ").
