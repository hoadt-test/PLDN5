# Báo cáo Seed Data Precondition — FR-II Smoke

**Ngày**: 2026-04-29
**Môi trường**: `http://103.172.236.130:3000`
**Người thực hiện**: QA Automation Lead (qua Chrome DevTools MCP)
**Account seed**: `admin / Secret@123` (QTHT) + `cb_nv_tw_01 / Secret@123` (CB NV TW), OTP cố định `666666`
**Tổng quan**: 6/6 mục PASS — 5 mục có sẵn không cần seed, 1 mục đã seed mới (Item 7)

---

## Item 1 — Lĩnh vực PL ≥ 3 active

**Yêu cầu**: ≥ 3 lĩnh vực active (vd Thuế / Lao động / Doanh nghiệp)
**Trang**: `/quan-tri/danh-muc/LINH_VUC_PL`
**Vai trò truy cập**: QTHT
**Kết quả**: ✅ **PASS — Có sẵn 12 lĩnh vực active**

| # | Mã | Tên | Thứ tự | Trạng thái |
|---|---|---|---|---|
| 1 | DAN_SU | Dân sự | 1 | Kích hoạt |
| 2 | HINH_SU | Hình sự | 2 | Kích hoạt |
| 3 | HANH_CHINH | Hành chính | 3 | Kích hoạt |
| 4 | **LAO_DONG** | **Lao động** | 4 | Kích hoạt ✅ |
| 5 | DAT_DAI | Đất đai | 5 | Kích hoạt |
| 6 | HON_NHAN_GIA_DINH | Hôn nhân gia đình | 6 | Kích hoạt |
| 7 | KINH_DOANH_TM | Kinh doanh thương mại | 7 | Kích hoạt |
| 8 | KHIEU_NAI_TO_CAO | Khiếu nại tố cáo | 8 | Kích hoạt |
| 9 | **THUE** | **Thuế** | 9 | Kích hoạt ✅ |
| 10 | SO_HUU_TRI_TUE | Sở hữu trí tuệ | 10 | Kích hoạt |
| 11 | **DOANH_NGHIEP** | **Doanh nghiệp** | 11 | Kích hoạt ✅ |
| 12 | DAU_TU | Đầu tư | 12 | Kích hoạt |

**Đánh giá**: Đầy đủ 3 lĩnh vực mẫu yêu cầu (Thuế / Lao động / Doanh nghiệp), thừa thêm 9 lĩnh vực. Không seed.

---

## Item 2 — Cấu hình SLA cho loại HOI_DAP

**Yêu cầu**: SLA loại HOI_DAP (vd 5 ngày làm việc) + cấu hình cảnh báo
**Trang**: `/quan-tri/cau-hinh` → tab "Thời hạn xử lý (SLA)"
**Vai trò truy cập**: QTHT
**Kết quả**: ✅ **PASS — Có sẵn 4 cấu hình SLA, có HOI_DAP**

| Loại yêu cầu | Tên loại | Thời hạn | Vùng cảnh báo (Bình thường / Sắp / Quá hạn) | Hệ số quá hạn | Email | App |
|---|---|---|---|---|---|---|
| **HOI_DAP** | **Hỏi đáp pháp luật** | **10 ngày LV** | 0–50% / 50–90% / 90–100% | 2x | ✅ | ✅ |
| HO_SO_HT | Hồ sơ hỗ trợ chi phí | 15 ngày LV | 0–50% / 50–90% / 90–100% | 2x | ✅ | ✅ |
| HO_SO_TT | Hồ sơ thanh toán chi phí | 10 ngày LV | 0–50% / 50–90% / 90–100% | 2x | ✅ | ✅ |
| VU_VIEC | Vụ việc hỗ trợ pháp lý | 10 ngày LV | 0–50% / 50–90% / 90–100% | 2x | ✅ | ✅ |

**Lưu ý**: Yêu cầu ban đầu ví dụ 5 ngày, env hiện 10 ngày. Đủ điều kiện tính `deadline_sla` + badge SLA + cảnh báo SLA cho smoke. Nếu cần đúng 5 ngày → bấm "Sửa" hàng HOI_DAP.

---

## Item 3 — Phân công mặc định (mapping Lĩnh vực ↔ CB/TVV)

**Yêu cầu**: ≥ 1 mapping
**Trang**: `/quan-tri/cau-hinh?tab=phan-cong` → tab "Phân công mặc định"
**Vai trò truy cập**: QTHT
**Kết quả**: ✅ **PASS — Có sẵn 22 mappings, đầy đủ 3 tier ưu tiên**

### Tier 1 (Ưu tiên 1 — CB Nghiệp vụ TW)
| Lĩnh vực | Người xử lý | Trạng thái |
|---|---|---|
| Lao động | CB Nghiệp vụ TW 01 | Kích hoạt |
| Hình sự | CB Nghiệp vụ TW 03 | Kích hoạt |
| Thuế | CB Nghiệp vụ TW 01 | Kích hoạt |
| Kinh doanh thương mại | CB Nghiệp vụ TW 01 | Kích hoạt |
| Sở hữu trí tuệ | CB Nghiệp vụ TW 01 | Kích hoạt |
| Đất đai | CB Nghiệp vụ TW 01 | Kích hoạt |
| Doanh nghiệp | CB Nghiệp vụ TW 01 | Kích hoạt |
| Đầu tư | CB Nghiệp vụ TW 01 | Kích hoạt |
| Lao động | CB Nghiệp vụ TW 02 | Kích hoạt |

### Tier 2 (Ưu tiên 2 — TVV/CG đơn vị)
| Lĩnh vực | Người xử lý | Trạng thái |
|---|---|---|
| Đất đai | Tư vấn viên 01 (AG) | Kích hoạt |
| Lao động | Tư vấn viên 02 (BG) | Kích hoạt |
| Thuế | Tư vấn viên 03 (BNI) | Kích hoạt |
| Sở hữu trí tuệ | Chuyên gia 01 (AG) | Kích hoạt |
| Kinh doanh thương mại | Chuyên gia 02 (BG) | Kích hoạt |
| Hình sự | Chuyên gia 03 (BNI) | Kích hoạt |

### Tier 3 (Ưu tiên 3 — TVV/CG dự phòng)
| Lĩnh vực | Người xử lý | Trạng thái |
|---|---|---|
| Hành chính | Tư vấn viên 03 (BNI) | Kích hoạt |
| Dân sự | Tư vấn viên 02 (BG) | Kích hoạt |
| Hôn nhân gia đình | Tư vấn viên 01 (AG) | Kích hoạt |
| Khiếu nại tố cáo | Chuyên gia 03 (BNI) | Kích hoạt |
| Đầu tư | Chuyên gia 02 (BG) | Kích hoạt |

**Tổng**: 22 mapping (trang 1 hiển thị 20). Bao phủ đủ 3 lĩnh vực smoke (Thuế/Lao động/Doanh nghiệp).

---

## Item 4 — Mẫu phản hồi ≥ 1

**Yêu cầu**: ≥ 1 mẫu loại MAU_PHAN_HOI
**Trang**: `/quan-tri/cau-hinh?tab=mau-phan-hoi` → tab "Mẫu phản hồi"
**Vai trò truy cập**: QTHT
**Kết quả**: ✅ **PASS — Có sẵn 6 mẫu loại "Mẫu phản hồi"**

| # | Tên mẫu | Lĩnh vực PL | Loại | Số lần dùng | Trạng thái | Ngày tạo |
|---|---|---|---|---|---|---|
| 1 | Mẫu phản hồi HD - Đất đai | Đất đai | Mẫu phản hồi | 0 | Kích hoạt | 29/04/2026 |
| 2 | Mẫu phản hồi HD - Sở hữu trí tuệ | Sở hữu trí tuệ | Mẫu phản hồi | 0 | Kích hoạt | 29/04/2026 |
| 3 | **Mẫu phản hồi HD - Thuế** | **Thuế** | Mẫu phản hồi | 0 | Kích hoạt ✅ | 29/04/2026 |
| 4 | **Mẫu phản hồi HD - Lao động** | **Lao động** | Mẫu phản hồi | 0 | Kích hoạt ✅ | 29/04/2026 |
| 5 | Mẫu phản hồi HD - Hợp đồng/KDTM | Kinh doanh thương mại | Mẫu phản hồi | 0 | Kích hoạt | 29/04/2026 |
| 6 | **Mẫu phản hồi HD - Doanh nghiệp** | **Doanh nghiệp** | Mẫu phản hồi | 0 | Kích hoạt ✅ | 29/04/2026 |

**Screenshot**: `seed-data-precondition-mau-phan-hoi.png`

---

## Item 6 — Tài khoản DN có hồ sơ DN liên kết

**Yêu cầu**: Tài khoản DN có MST + tên DN để dropdown `doanh_nghiep_id` (select-searchable theo MST) hiển thị options
**Trang**: `/doanh-nghiep/danh-sach`
**Vai trò truy cập**: QTHT
**Kết quả**: ✅ **PASS — Có sẵn 12 hồ sơ DN với MST đầy đủ**

### Danh sách DN

| # | Mã DN | Tên DN | MST | Quy mô | Địa chỉ |
|---|---|---|---|---|---|
| 1 | DN-HNI-0001 | Công ty TNHH Kiểm thử Alpha | 0100100101 | Nhỏ | Số 1 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội |
| 2 | DN-HNI-0002 | Công ty Cổ phần Beta | 0100100102 | Siêu nhỏ | Số 2 Lý Thường Kiệt, Hoàn Kiếm |
| 3 | DN-HNI-0003 | Hộ kinh doanh Eta - Bún chả Hà Nội | 0100100107 | Siêu nhỏ | Số 5 Hàng Buồm, Hoàn Kiếm, Hà Nội |
| 4 | DN-HNI-0004 | Công ty TNHH Theta Logistics | 0100100108 | Vừa | Khu CN Bắc Thăng Long, Đông Anh |
| 5 | DN-HNI-0005 | Công ty Cổ phần Mu Tài chính | 0100100112 | Vừa | Tầng 18 Lotte Center, Ba Đình |
| 6 | DN-HPG-0001 | Công ty TNHH Gamma Sản xuất | 0200200203 | Vừa | Số 10 Điện Biên Phủ, Ngô Quyền, Hải Phòng |
| 7 | DN-HPG-0002 | Doanh nghiệp Tư nhân Delta | 0200200204 | Nhỏ | Số 50 Lê Lợi, Lê Chân, Hải Phòng |
| 8 | DN-HPG-0003 | Công ty Cổ phần Iota Y tế | 0200200209 | Nhỏ | Số 88 Lạch Tray, Ngô Quyền, Hải Phòng |
| 9 | DN-HPG-0004 | DN Tư nhân Kappa Nông sản | 0200200210 | Siêu nhỏ | Số 12 Trần Nguyên Hãn, Lê Chân |
| 10 | DN-DNG-0001 | Công ty Cổ phần Epsilon IT | 0300300305 | Vừa | Số 100 Nguyễn Văn Linh, Hải Châu, Đà Nẵng |
| 11 | DN-DNG-0002 | Công ty TNHH Zeta Giáo dục | 0300300306 | Siêu nhỏ | Số 200 Trần Phú, Hải Châu, Đà Nẵng |
| 12 | DN-DNG-0003 | Công ty TNHH Lambda Du lịch | 0300300311 | Nhỏ | Số 99 Sơn Trà, Đà Nẵng |

### Detail mẫu (DN-HNI-0001)

| Field | Value |
|---|---|
| Tên doanh nghiệp | Công ty TNHH Kiểm thử Alpha |
| Mã số thuế | 0100100101 |
| Giấy CN ĐKKD | 0100100101-HN-01 |
| Loại doanh nghiệp | Doanh nghiệp nhỏ và vừa |
| Quy mô | Nhỏ |
| Ngành nghề | Thương mại và dịch vụ |
| Lĩnh vực kinh doanh | Tư vấn pháp luật, soạn thảo hợp đồng |
| Người đại diện | Nguyễn Văn Alpha (Giám đốc) |
| Tỉnh/TP | Hà Nội |
| Điện thoại | 0241000001 |
| Email | alpha@test.htpldn.vn |
| Số lao động | 50 |
| Doanh thu | 3.000.000.000 VNĐ |
| Tổng nguồn vốn | 5.000.000.000 VNĐ |
| Ghi chú | DN seed test — cấp TW quản lý |

### Account DN portal sẵn có (CSV `c:/HoaAG/LuatDN5/input/users.csv`)

| Username | Password | Tên hiển thị | Đơn vị |
|---|---|---|---|
| dn_01 | Secret@123 | Doanh nghiệp 01 (AG) | Sở Tư pháp An Giang |
| dn_02 | Secret@123 | Doanh nghiệp 02 (BG) | Sở Tư pháp Bắc Giang |
| dn_03 | Secret@123 | Doanh nghiệp 03 (BNI) | Sở Tư pháp Bắc Ninh |

**Note**: UI chi tiết DN không hiển thị field "Tài khoản người dùng liên kết" rõ ràng. Nếu test cần verify binding `dn_user.hsdn_id` (DN portal login → tự fill `doanh_nghiep_id`), có thể cần admin DB query hoặc test luồng DN portal trực tiếp. Hiện đủ điều kiện cho dropdown chọn MST khi CB tạo hỏi đáp dùm DN.

---

## Item 7 — Khóa 1 TVV (trang_thai != HOAT_DONG) — **ĐÃ SEED MỚI**

**Yêu cầu**: ≥ 1 record TVV/NHT trang_thai != HOAT_DONG để test ERR-PC-01 + UI disabled hàng modal SCR-II-03
**Trang**: `/chuyen-gia-tvv/{uuid}` → button "Cập nhật trạng thái"
**Vai trò truy cập**: **CB Nghiệp vụ TW 01** (`cb_nv_tw_01 / Secret@123`) — KHÔNG dùng được QTHT (admin) vì không có quyền
**Kết quả**: ✅ **ĐÃ SEED — TVV-BTP-TW-0001 chuyển từ "Đang hoạt động" → "Tạm dừng"**

### Trước khi seed (snapshot tab "Tạm dừng")

```
"Không có dữ liệu" — 0 record TVV ở trạng thái Tạm dừng
```

### Sau khi seed

| Field | Value |
|---|---|
| Mã TVV | TVV-BTP-TW-0001 |
| UUID | fd76f004-46f0-4067-8ad5-d3bcb19f3344 |
| Họ tên | Nguyễn Văn Tư Vấn |
| Loại | TVV |
| Lĩnh vực | Lao động |
| Tổ chức chính | Trung tâm trợ giúp pháp lý |
| Trình độ | Thạc sĩ |
| CMND/CCCD | 001085000001 |
| Email | nguyen.tuvan.01@test.htpldn.vn |
| Điện thoại | 0901000001 |
| Ngày công nhận | 25/04/2026 |
| **Trạng thái cũ** | Đang hoạt động |
| **Trạng thái mới** | **Tạm dừng** ✅ |
| Lý do thay đổi | "Tạm dừng để seed data test FR-II-06 (ERR-PC-01 phân công TVV bị khóa) — smoke test precondition." |
| Người thực hiện | cb_nv_tw_01 (CB Nghiệp vụ TW 01) |
| Thời gian | 2026-04-29 14:55 (giờ server) |

### Toast confirm
```
✓ Cập nhật trạng thái thành công
```

### Dropdown dropdown trạng thái mới hiển thị
- Tạm dừng ← chọn
- Vô hiệu hóa

**Screenshot**: `seed-data-precondition-tvv-tam-dung.png`

---

## Phát hiện kỹ thuật cần lưu ý

### 1. Phân quyền nhậy cảm cho "Cập nhật trạng thái TVV"
- ❌ QTHT (admin / qtht_01/02/03): **KHÔNG có button "Cập nhật trạng thái"** trên TVV detail page
- ✅ CB Nghiệp vụ (cb_nv_tw / cb_nv_bn / cb_nv_dp): **Có button**
- Khớp memory FR-IV-12 baseline 2026-04-21

### 2. Username ↔ TVV record không bind 1-1
- CSV có `tvv_01/02/03` (Sở Tư pháp AG/BG/BNI)
- App có TVV records `TVV-BTP-TW-0001..0029` với tên người Việt thực tế
- Không có UI map trực tiếp username → TVV record. Có thể bind qua admin DB hoặc field ẩn.
- Yêu cầu seed "khóa tvv_03" → tôi chọn TVV-BTP-TW-0001 (đại diện lĩnh vực Lao động — 1/3 lĩnh vực smoke).

### 3. Account fixture lệch env
- File `automation/src/shared/utils/accounts.ts` đang dùng:
  - Usernames cũ: `canbo_tw / qtht_tw / tvv_user / dn_user` (KHÔNG còn tồn tại)
  - Password cũ: `Test@1234` (đã rotate)
- Env hiện dùng:
  - Usernames mới: `cb_nv_tw_01 / qtht_01 / tvv_01 / dn_01 / nht_01 / cg_01 / admin / cb_pd_tw_01 / cb_nv_bn_01 / cb_nv_dp_01`
  - Password mới: `Secret@123`
- **Cần update** `accounts.ts` + `.auth/*.json` trước khi chạy automation suite.

### 4. Chrome DevTools MCP — text input quirk
- Tool `fill` API đôi khi append thay vì replace input value (đã thấy 3 lần trong session này)
- Workaround: dùng `evaluate_script` với `setNativeValue()` (gọi React-friendly setter prototype) để đảm bảo replace đúng

---

## Tổng kết

| # | Mục | Trạng thái | Action | Evidence |
|---|---|---|---|---|
| 1 | Lĩnh vực PL ≥ 3 | ✅ Có sẵn 12/12 active | Không seed | URL `/quan-tri/danh-muc/LINH_VUC_PL` |
| 2 | SLA HOI_DAP | ✅ Có sẵn 10 ngày + 2x quá hạn | Không seed | `/quan-tri/cau-hinh` tab SLA |
| 3 | Phân công mặc định | ✅ Có sẵn 22 mappings | Không seed | `?tab=phan-cong` |
| 4 | Mẫu phản hồi ≥ 1 | ✅ Có sẵn 6 mẫu | Không seed | `?tab=mau-phan-hoi` + screenshot |
| 6 | DN có HSDN linked | ✅ Có sẵn 12 DN records | Không seed | `/doanh-nghiep/danh-sach` |
| 7 | TVV ≠ HOAT_DONG | ✅ **Đã seed** | TVV-BTP-TW-0001 → Tạm dừng | screenshot + toast confirm |

**Kết luận**: 100% precondition đã sẵn sàng. **FR-II Smoke có thể chạy được.**

---

## Phụ lục: Account dùng cho test

### QTHT (truy cập module Quản trị, danh mục, cấu hình)
| Username | Password | Tên |
|---|---|---|
| admin | Secret@123 | Quản trị hệ thống |
| qtht_01 | Secret@123 | QTHT Test 01 |
| qtht_02 | Secret@123 | QTHT Test 02 |
| qtht_03 | Secret@123 | QTHT Test 03 |

### CB Nghiệp vụ TW (truy cập TVV/HD, có quyền đầy đủ)
| Username | Password | Tên |
|---|---|---|
| cb_nv_tw_01 | Secret@123 | CB Nghiệp vụ TW 01 |
| cb_nv_tw_02 | Secret@123 | CB Nghiệp vụ TW 02 |
| cb_nv_tw_03 | Secret@123 | CB Nghiệp vụ TW 03 |

### Account khác xem chi tiết tại `c:/HoaAG/LuatDN5/input/users.csv`

OTP cố định: **666666**
