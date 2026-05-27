# Seed Report — File 11 TC TV CRUD

**Ngày:** 2026-05-09 · **Tester:** Claude (qtht_01)
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/to-chuc

## Data có sẵn (KHÔNG cần seed thêm)

8 Tổ chức TV cấp TW HOAT_DONG đủ data cho B-Run TC TV CRUD:
| Mã | Tên TC | Loại hình | Người đại diện | Trạng thái | Công khai |
|---|---|---|---|---|---|
| TC-BTP-TW-0008 | Trung tam TVPL Kappa Da Nang R8 | Trung tâm TVPL | Le Van Kappa | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0007 | Van phong Luat su Iota R8 | VP Luật sư | Tran Thi Iota | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0006 | Cong ty Luat TNHH Theta R8 | Công ty Luật | Nguyen Van Theta | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0005 | Công ty Luật TW Epsilon | Công ty Luật | Vũ Thị F | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0004 | Đoàn Luật sư Hà Nội | VP Luật sư | Phạm Thị D | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0003 | Trung tâm TVPL Gamma Đà Nẵng | Trung tâm TVPL | Lê Văn C | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0002 | Văn phòng Luật sư Beta Hải Phòng | VP Luật sư | Trần Thị B | Đang hoạt động | Riêng tư |
| TC-BTP-TW-0001 | Công ty Luật TNHH Alpha Hà Nội | Công ty Luật | Nguyễn Văn A | Đang hoạt động | Riêng tư |

**Tab Mới đăng ký / Chờ phê duyệt / Đã từ chối / Tạm dừng / Vô hiệu hóa**: 0 record (cần seed nếu test transition).

**Conclusion B-Seed:**
- Đủ data cho TC test list/search/UI verification (B section + UI verification của file 11).
- Chưa đủ data cho TC Create / Update / Delete / SM transition (vì BUG-CGTVV-002 nút "+ Thêm tổ chức tư vấn" missing → KHÔNG seed được qua UI).
- Không seed được TC Mới đăng ký để test SM-TCTV → block 8/22 TC.
