# MA TRẬN PHÂN QUYỀN — PM HỖ TRỢ PHÁP LÝ DOANH NGHIỆP

**Mã dự án:** PM-HTPLDN
**Phiên bản:** 2.1
**Ngày cập nhật:** 2026-04-03
**Nguồn dữ liệu:** Đặc tả yêu cầu phần mềm v2.1 (2026-04-02) — 202 ca sử dụng, 15 tác nhân
**Chuẩn phân quyền:** Phân quyền theo vai trò (RBAC) + Bảo mật cấp dòng dữ liệu (VPD Oracle)

---

## 0. BẢNG DIỄN GIẢI TỪ VIẾT TẮT

| Viết tắt | Diễn giải |
|----------|-----------|
| PM HTPLDN | Phần mềm Hỗ trợ Pháp lý Doanh nghiệp |
| DM | Danh mục |
| QL | Quản lý |
| BC | Báo cáo |
| TH | Tổng hợp |
| ĐT | Đào tạo |
| ĐG | Đánh giá |
| TV | Tư vấn |
| VV | Vụ việc |
| HS | Hồ sơ |
| KQ | Kết quả |
| PD | Phê duyệt |
| TT | Thanh toán |
| TB | Thông báo |
| DS | Danh sách |
| BM | Biểu mẫu |
| CL | Chất lượng |
| CT | Chương trình |
| NV | Nghiệp vụ |
| TN | Tiếp nhận |
| CQ | Câu hỏi |
| NSD | Người sử dụng |
| TW | Trung ương (Cục BLDS&KT, Bộ Tư pháp) |
| BN | Bộ/Ngành (đơn vị cấp 2) |
| ĐP | Địa phương (Sở Tư pháp cấp tỉnh/thành phố) |
| QTHT | Quản trị hệ thống |
| CB NV | Cán bộ Nghiệp vụ |
| CB PD | Cán bộ Phê duyệt |
| NHT | Người hỗ trợ |
| TVV | Tư vấn viên |
| CG | Chuyên gia tư vấn |
| DN | Doanh nghiệp |
| DNNVV | Doanh nghiệp nhỏ và vừa |
| MLTV | Mạng lưới tư vấn viên |
| HT TTHC | Hệ thống Thủ tục Hành chính |
| HT PLDN | Hỗ trợ Pháp lý Doanh nghiệp |
| DVC | Dịch vụ Công trực tuyến |
| BTP | Bộ Tư pháp |
| Cổng PLQG | Cổng Pháp luật Quốc gia |
| RBAC | Phân quyền theo vai trò |
| VPD | Bảo mật cấp dòng dữ liệu (Oracle Virtual Private Database) |
| SLA | Cam kết thời gian xử lý hồ sơ |
| API | Giao diện lập trình ứng dụng |
| LGSP | Trục chia sẻ tích hợp dữ liệu Bộ Tư pháp |
| NDXP | Nền tảng tích hợp chia sẻ dữ liệu Quốc gia |
| JWT | Mã xác thực truy cập |
| mTLS | Xác thực chứng chỉ số hai chiều |
| CRUD | Tạo / Xem / Sửa / Xóa |
| NĐ55 | Nghị định 55/2019/NĐ-CP về hỗ trợ pháp lý cho DNNVV |
| NĐ77 | Nghị định 77/2008/NĐ-CP về tổ chức tư vấn pháp luật |

---

## 1. DANH SÁCH VAI TRÒ

| # | Vai trò | Viết tắt | Cấp | Phạm vi dữ liệu | Mô tả |
|---|---------|----------|-----|------------------|-------|
| R1 | Quản trị hệ thống | QTHT | TW | Toàn hệ thống (bỏ qua VPD) | Cấu hình, danh mục, phân quyền, tài khoản |
| R2 | Cán bộ Nghiệp vụ TW | CB NV TW | TW | Toàn quốc (TW + BN + ĐP) | Cục BLDS&KT — xử lý nghiệp vụ cấp trung ương |
| R3 | Cán bộ Nghiệp vụ BN | CB NV BN | BN | Chỉ dữ liệu BN mình | Bộ/Ngành — xử lý nghiệp vụ cấp bộ ngành |
| R4 | Cán bộ Nghiệp vụ ĐP | CB NV ĐP | ĐP | Chỉ dữ liệu ĐP mình | Sở TP — xử lý nghiệp vụ cấp địa phương |
| R5 | Cán bộ Phê duyệt TW | CB PD TW | TW | Toàn quốc | Phê duyệt cấp Cục |
| R6 | Cán bộ Phê duyệt BN | CB PD BN | BN | Chỉ dữ liệu BN mình | Phê duyệt cấp Bộ/Ngành |
| R7 | Cán bộ Phê duyệt ĐP | CB PD ĐP | ĐP | Chỉ dữ liệu ĐP mình | Phê duyệt cấp Sở TP |
| R8 | Người hỗ trợ | NHT | ĐP | Vụ việc được phân công | Tư vấn, hỗ trợ PL cho DN (NĐ77/2008) |
| R9 | Tư vấn viên | TVV | ĐP | Vụ việc được phân công | Cá nhân trong MLTV |
| R10 | Chuyên gia tư vấn | CG | ĐP | Dữ liệu ĐP mình + chỉ yêu cầu được phân công | Thuộc Tổ chức HT PLDN dưới Sở TP (NĐ77/2008) |
| R11 | Doanh nghiệp | DN | ĐP | Dữ liệu ĐP mình + chỉ hồ sơ của mình | Thuộc Sở TP quản lý, tương tác qua Cổng PLQG |
| R12 | Cổng PLQG | Cổng PLQG | — | API gửi đi (chỉ đọc) | Hệ thống — gọi 18 API |
| R13 | HT TTHC BTP | HT TTHC | — | API tiếp nhận | Hệ thống — gửi hồ sơ TTHC qua LGSP |
| R14 | Hệ thống khác | HT khác | — | API (theo phạm vi) | Hệ thống tiêu thụ API |

---

## 2. QUY TẮC PHÂN QUYỀN DỮ LIỆU (BẢO MẬT CẤP DÒNG)

```
BTP (Cục BLDS&KT) = TW
  ├── Bộ/Ngành 1 = BN                ← chỉ CB NV BN + CB PD BN, KHÔNG có Tổ chức HT PLDN
  ├── Bộ/Ngành 2 = BN
  ├── Sở TP Hà Nội = ĐP              ← ngang cấp KHÔNG thấy nhau
  │   ├── CB NV ĐP, CB PD ĐP        ← thấy toàn bộ dữ liệu ĐP
  │   ├── Tổ chức HT PLDN              ← chỉ tồn tại ở cấp ĐP (NĐ77/2008)
  │   │   ├── NHT                     ← lọc kép: VPD đơn vị + vụ việc phân công (BR-AUTH-10)
  │   │   ├── TVV                     ← lọc kép: VPD đơn vị + vụ việc phân công (BR-AUTH-10)
  │   │   └── CG                      ← lọc kép: VPD đơn vị + yêu cầu TV phân công (BR-AUTH-10)
  │   └── DN                          ← lọc API: Sở TP + hồ sơ của mình (BR-AUTH-11)
  ├── Sở TP HCM = ĐP
  └── ... (63 Sở TP)
```

| Quy tắc | Mô tả |
|---------|-------|
| **VPD-01** | TW thấy TẤT CẢ dữ liệu (TW + BN + ĐP) |
| **VPD-02** | BN chỉ thấy dữ liệu của BN mình |
| **VPD-03** | ĐP chỉ thấy dữ liệu của ĐP mình |
| **VPD-04** | Ngang cấp KHÔNG thấy nhau (BN1 ≠ BN2, ĐP1 ≠ ĐP2) |
| **VPD-05** | Phê duyệt: CB NV → CB PD cùng cấp (KHÔNG xuyên cấp) |
| **VPD-06** | QTHT bỏ qua VPD để xem toàn bộ (quản trị) |
| **VPD-07** | NHT/TVV/CG thuộc Sở TP cụ thể (ĐP) → lọc kép (BR-AUTH-10): Lớp 1 VPD theo đơn vị → Lớp 2 application filter chỉ thấy vụ việc/yêu cầu TV chuyên sâu được phân công. Lớp 2 chỉ áp dụng cho entity vụ việc/yêu cầu, không áp dụng cho dữ liệu chung |
| **VPD-08** | DN thuộc Sở TP quản lý (ĐP) → lọc tầng API (BR-AUTH-11): DN không đăng nhập CMS. API chuyên trang lọc theo Sở TP + chỉ hồ sơ của DN đó |

---

## 3. MA TRẬN PHÂN QUYỀN CHI TIẾT THEO NHÓM CHỨC NĂNG

### Ký hiệu

| Ký hiệu | Ý nghĩa |
|----------|---------|
| **C** | Tạo mới |
| **R** | Xem / Tìm kiếm |
| **U** | Cập nhật / Sửa |
| **D** | Xóa (xóa mềm) |
| **A** | Phê duyệt |
| **P** | Công khai / Công bố |
| **X** | Thực hiện (gửi, nhập hàng loạt, phân công...) |
| **—** | Không có quyền |
| **(VPD)** | Dữ liệu bị giới hạn theo đơn vị |

---

### 3.1 Nhóm VIII — Quản trị Hệ thống (UC 99–119, UC191–194)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC99 | DM Lĩnh vực pháp lý | QTHT: CRUD |
| UC100 | DM Loại hình hỗ trợ | QTHT: CRUD |
| UC101 | DM Chương trình hỗ trợ | QTHT: CRUD |
| UC102 | DM Tình trạng vụ việc | QTHT: CRUD |
| UC103 | DM Cơ quan đơn vị | QTHT: CRUD |
| UC104 | DM Tổ chức tư vấn | QTHT: CRUD |
| UC105 | DM Loại doanh nghiệp | QTHT: CRUD |
| UC106 | DM Hồ sơ đề nghị HT | QTHT: CRUD |
| UC107 | DM Hồ sơ đề nghị TT | QTHT: CRUD |
| UC108 | Cấu hình SLA | QTHT: CRUD |
| UC109 | DM Tiêu chí ĐG hiệu quả | QTHT: CRUD |
| UC110 | DM Tiêu chí ĐG chi phí | QTHT: CRUD |
| UC111 | DM Loại tài khoản | QTHT: CRUD |
| UC112 | Quản lý vai trò | QTHT: CRUD |
| UC113 | Quản lý tài khoản NSD | QTHT: CRUD |
| UC114 | Phân quyền dữ liệu | QTHT: CRU |
| UC115 | Phân quyền chức năng | QTHT: CRU |
| UC116 | DM Loại hình tiếp nhận | QTHT: CRUD |
| UC117 | DM Kênh tiếp nhận | QTHT: CRUD |
| UC118 | Đăng nhập | Tất cả người dùng nội bộ: X |
| UC119 | Đăng xuất | Tất cả người dùng nội bộ: X |
| UC191 | Đăng ký tài khoản | DN: C (self-register)<br>QTHT: CRUD (quản trị) |
| UC192 | Đăng nhập VNeID | TVV: X<br>CG: X<br>NHT: X |
| UC193 | Đăng xuất VNeID | TVV: X<br>CG: X<br>NHT: X |
| UC194 | Đồng bộ tài khoản VNeID | QTHT: CRUD<br>Tất cả người dùng đã đăng nhập: R |

---

### 3.2 Nhóm VII — Thư viện Biểu mẫu, Hợp đồng (UC 92–98, UC163, UC163e)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC92 | QL thư mục biểu mẫu | CB NV (TW/BN/ĐP): CRUD |
| UC93 | Tìm kiếm thư mục BM | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC94 | Công khai thư mục BM | CB NV (TW/BN/ĐP): P |
| UC95 | QL biểu mẫu, hợp đồng | CB NV (TW/BN/ĐP): CRUD |
| UC96 | Tìm kiếm biểu mẫu | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC97 | Nhập biểu mẫu hàng loạt | CB NV (TW/BN/ĐP): X |
| UC98 | Chia sẻ BM qua API | Cổng PLQG: R |
| UC163 | QL Hợp đồng tư vấn | CB NV (TW/BN/ĐP): CRUD |
| UC163e | Tìm kiếm HĐ tư vấn | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |

> **Ghi chú:** Dữ liệu biểu mẫu áp dụng phân quyền dòng VPD (TW thấy tất cả, BN/ĐP chỉ thấy đơn vị mình).

---

### 3.3 Nhóm I — Bảng điều khiển (UC 1–9)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC1 | TH Hỏi đáp, vướng mắc | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC2 | TH Vụ việc đã tiếp nhận | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC3 | TH Vụ việc đang hỗ trợ | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC4 | TH Vụ việc đã hoàn thành | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC5 | TH Khóa ĐT đang diễn ra | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC6 | TH Khóa ĐT đã diễn ra | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC7 | TH Số CG/TVV | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC8 | Biểu đồ ĐG hiệu quả | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC9 | Biểu đồ CL đào tạo | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |

> **Ghi chú:** Bảng điều khiển chỉ đọc. Dữ liệu chỉ số tự động lọc theo VPD.

---

### 3.4 Nhóm II — Quản lý Hỏi đáp, Vướng mắc Pháp lý (UC 10–19)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC10 | QL thông tin hỏi đáp | CB NV (TW/BN/ĐP): CRUD |
| UC11 | Tìm kiếm hỏi đáp TH | CB NV (TW/BN/ĐP): R |
| UC12 | Tiếp nhận xử lý | CB NV (TW/BN/ĐP): CU |
| UC13 | QL thông tin tiếp nhận | CB NV (TW/BN/ĐP): CRUD |
| UC14 | Tìm kiếm hỏi đáp đã TN | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC15 | Phân công xử lý | CB NV (TW/BN/ĐP): X |
| UC16 | Phản hồi câu hỏi | CB NV (TW/BN/ĐP): CU |
| UC17 | Công khai phản hồi | CB PD (TW/BN/ĐP): A+P |
| UC18 | QL câu hỏi đã xử lý | CB PD (TW/BN/ĐP): R |
| UC19 | Tìm kiếm CQ đã xử lý | CB PD (TW/BN/ĐP): R |

---

### 3.5 Nhóm III — Quản lý Đào tạo, Tập huấn (UC 20–38)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC20 | QL chương trình ĐT | CB NV (TW/BN/ĐP): CRUD |
| UC21 | Tìm kiếm CTĐT | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R<br>NHT: R<br>DN: R |
| UC22 | QL đăng ký ĐT | CB NV (TW/BN/ĐP): RU<br>CB PD (TW/BN/ĐP): R |
| UC23 | Đăng ký tham gia học tập | DN: C |
| UC24 | QL kiểm tra, ĐG KQ | CB NV (TW/BN/ĐP): CRUD |
| UC25 | Tìm kiếm kết quả | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC26 | QL kho tài liệu | CB NV (TW/BN/ĐP): CRUD |
| UC27 | Tìm kiếm tài liệu | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R<br>NHT: R<br>TVV: R<br>CG: R<br>DN: R |
| UC28 | QL ngân hàng câu hỏi | CB NV (TW/BN/ĐP): CRUD |
| UC29 | Tìm kiếm NH câu hỏi | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC30 | QL giảng viên | CB NV (TW/BN/ĐP): CRUD |
| UC31 | Tìm kiếm giảng viên | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC32 | QL đề xuất ĐT | CB NV (TW/BN/ĐP): CRUD |
| UC33 | Lập kế hoạch ĐT | CB NV (TW/BN/ĐP): CRU |
| UC34 | Phê duyệt kế hoạch ĐT | CB PD (TW/BN/ĐP): A |
| UC35 | Công khai kế hoạch | CB NV (TW/BN/ĐP): P |
| UC36 | Ghi nhận kết quả | CB NV (TW/BN/ĐP): CU |
| UC37 | Phê duyệt kết quả ĐT | CB PD (TW/BN/ĐP): A |
| UC38 | Công bố kết quả ĐT | CB NV (TW/BN/ĐP): P |
| FR-III-20 | Xuất docx/PDF ký số | CB NV (TW/BN/ĐP): R (export) |

---

### 3.6 Nhóm IV — Quản lý Chuyên gia, Tư vấn viên (UC 39–50)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC39 | QL tư vấn viên | CB NV (TW/BN/ĐP): CRUD |
| UC40 | Tìm kiếm TVV | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC41 | QL đăng ký tham gia MLTV | NHT: C |
| UC42 | Cập nhật hồ sơ năng lực | NHT: U |
| UC43 | QL hồ sơ TVV | CB NV (TW/BN/ĐP): RU |
| UC44 | Thẩm định hồ sơ TVV | CB NV (TW/BN/ĐP): X |
| UC45 | Phê duyệt hồ sơ TVV | CB PD (TW/BN/ĐP): A |
| UC46 | Cập nhật DS MLTV công khai | CB NV (TW/BN/ĐP): P |
| UC47 | Đánh giá TVV | CB NV (TW/BN/ĐP): CU |
| UC48 | QL lịch sử hỗ trợ TVV | CB NV (TW/BN/ĐP): R |
| UC49 | Cập nhật thông tin TVV | CB NV (TW/BN/ĐP): U |
| UC50 | Cập nhật TT hoạt động TVV | CB NV (TW/BN/ĐP): U |

---

### 3.7 Nhóm V.III — Quản lý DN được Hỗ trợ (UC 81–82)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC81 | QL hồ sơ DN | CB NV (TW/BN/ĐP): CRUD<br>CB PD (TW/BN/ĐP): R<br>NHT: R<br>DN: R |
| UC82 | Tìm kiếm DN | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |

---

### 3.8 Nhóm V.I — Quản lý Vụ việc Trợ giúp Pháp lý (UC 51–67)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC51 | QL hồ sơ yêu cầu HTPL | CB NV (TW/BN/ĐP): CRUD |
| UC52 | Gửi hồ sơ yêu cầu (DN) | DN: C |
| UC53 | Tiếp nhận HS qua DVC | HT TTHC: X |
| UC54 | Nhập HS yêu cầu thủ công | CB NV (TW/BN/ĐP): C |
| UC55 | Tiếp nhận HS từ HT khác | HT khác: X |
| UC56 | Kiểm tra hồ sơ yêu cầu | CB NV (TW/BN/ĐP): RU |
| UC57 | QL hồ sơ vụ việc | CB NV (TW/BN/ĐP): CRUD |
| UC58 | Tìm kiếm hồ sơ VV | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC59 | Lựa chọn người hỗ trợ | CB NV (TW/BN/ĐP): X |
| UC60 | Xác nhận tham gia HT | NHT: X<br>TVV: X |
| UC61 | Trình phê duyệt VV | CB NV (TW/BN/ĐP): X |
| UC62 | Thông báo KQ tiếp nhận | Hệ thống tự động |
| UC63 | Phê duyệt hồ sơ VV | CB PD (TW/BN/ĐP): A |
| UC64 | DN nhận thông báo | DN: R |
| UC65 | NHT cập nhật KQ VV | NHT: CU |
| UC66 | CB NV cập nhật KQ VV | CB NV (TW/BN/ĐP): U |
| UC67 | Đánh giá KQ vụ việc | CB PD (TW/BN/ĐP): R<br>DN: CU |

---

### 3.9 Nhóm V.II — Chi trả Chi phí Tư vấn (UC 68–80)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC68 | Tiếp nhận HS từ DVC | HT TTHC: X |
| UC69 | QL HS đề nghị HT chi phí | CB NV (TW/BN/ĐP): CRUD |
| UC70 | Kiểm tra HS đề nghị | CB NV (TW/BN/ĐP): RU |
| UC71 | Thông báo KQ kiểm tra | Hệ thống tự động |
| UC72 | Đánh giá HS theo tiêu chí | CB NV (TW/BN/ĐP): CU |
| UC73 | QL HS đề nghị thanh toán | CB NV (TW/BN/ĐP): CRUD |
| UC74 | Gửi HS đề nghị thanh toán | CB NV (TW/BN/ĐP): X |
| UC75 | Nhận TB KQ thanh toán | TVV: R |
| UC76 | Thẩm định HS thanh toán | CB NV (TW/BN/ĐP): X |
| UC77 | Thông báo KQ thẩm định | Hệ thống tự động |
| UC78 | Trình PD hồ sơ TT | CB NV (TW/BN/ĐP): X |
| UC79 | Phê duyệt HS thanh toán | CB PD (TW/BN/ĐP): A |
| UC80 | Cập nhật KQ xử lý HS | CB NV (TW/BN/ĐP): U |

---

### 3.10 Nhóm VI — Quản lý, đánh giá hoạt động HTPL cho DNNVV của bộ, cơ quan ngang bộ, UBND cấp tỉnh (UC 83–91)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC83 | Lập kế hoạch đánh giá | CB NV (TW/BN/ĐP): CRU |
| UC84 | Thiết lập tiêu chí ĐG | CB NV (TW/BN/ĐP): CRU |
| UC85 | Phân công người ĐG | CB NV (TW/BN/ĐP): X |
| UC86 | Phê duyệt phân công | CB PD (TW/BN/ĐP): A |
| UC87 | Chọn vụ việc đánh giá | CB NV (TW/BN/ĐP): RU |
| UC88 | Thực hiện đánh giá | CB NV (TW/BN/ĐP): CU |
| UC89 | Lập báo cáo đánh giá | CB NV (TW/BN/ĐP): CRU |
| UC90 | Trình PD báo cáo ĐG | CB NV (TW/BN/ĐP): X |
| UC91 | Phê duyệt báo cáo ĐG | CB PD (TW/BN/ĐP): A |

---

### 3.11 Nhóm XI — Quản lý chương trình HTPL liên ngành cho DNNVV (UC 164–172, UC195–196)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC164 | QL chương trình HTPL | CB NV (TW/BN/ĐP): CRUD |
| UC165 | Tìm kiếm CT HTPL | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC166 | Trình PD chương trình | CB NV (TW/BN/ĐP): X |
| UC167 | Phê duyệt CT HTPL | CB PD (TW/BN/ĐP): A |
| UC168 | Công bố kế hoạch CT | CB NV (TW/BN/ĐP): P |
| UC195 | QL đợt báo cáo CT HTPLDN | CB NV (TW/BN/ĐP): CRUD | **(mới v2.1)** |
| UC169 | Lập BC kết quả CT | CB NV (TW/BN/ĐP): CRU |
| UC170 | Trình PD báo cáo CT | CB NV (TW/BN/ĐP): X |
| UC196 | PD BC kết quả thực hiện CT | CB PD (TW/BN/ĐP): A | **(mới v2.1)** |
| UC171 | Gửi KQ lên TW | CB NV BN: X<br>CB NV ĐP: X |
| UC172 | TW tổng hợp BC | CB NV TW: RU |

> **Ghi chú:** UC195/196 mới (v2.1). UC171 chỉ dành cho BN/ĐP gửi lên TW. UC172 chỉ TW tổng hợp.

---

### 3.12 Nhóm IX — Báo cáo Thống kê (UC 120–142)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC120 | BC Hỏi đáp/vướng mắc | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC121 | BC VV đã tiếp nhận | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC122 | BC VV đang hỗ trợ | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC123 | BC VV đã hoàn thành | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC124 | BC VV theo thời gian | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC125 | BC VV theo lĩnh vực | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC126 | BC VV theo đơn vị | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC127 | BC VV theo loại hình | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC128 | BC Kết quả ĐT | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC129 | BC CG/TVV | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC130 | BC Chi trả | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC131 | BC Đánh giá hiệu quả | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |
| UC132–142 | Các BC khác | CB NV (TW/BN/ĐP): R<br>CB PD (TW/BN/ĐP): R |

> **Ghi chú:** Toàn bộ nhóm IX chỉ có quyền xem. Dữ liệu báo cáo lọc theo VPD (TW thấy toàn quốc, BN/ĐP chỉ thấy đơn vị mình).

---

### 3.13 Nhóm X.2 — Tư vấn Nhanh (UC 158–162)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC158 | QL kho câu hỏi/tư vấn | CB NV (TW/BN/ĐP): CRUD |
| UC159 | QL tư vấn nhanh | CB NV (TW/BN/ĐP): CRU |
| UC160 | DN gửi câu hỏi | DN: C |
| UC161 | DN tìm kiếm phản hồi | DN: R |
| UC162 | DN đánh giá nội dung | DN: CU |

---

### 3.14 Nhóm X.1 — Quản lý Nội dung Tư vấn Chuyên sâu (UC 147–153)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC147 | QL nội dung tư vấn với CG | CB NV (TW/BN/ĐP): CRUD<br>NHT: R |
| UC148 | Tìm kiếm nội dung TV với CG | CB NV (TW/BN/ĐP): R<br>NHT: R |
| UC149 | Tiếp nhận nội dung TV với CG | Cổng PLQG: W (API inbound) |
| UC150 | QL hồ sơ PL doanh nghiệp | CB NV (TW/BN/ĐP): CRUD<br>NHT: CRUD |
| UC151 | Tiếp nhận hồ sơ PL DN | Cổng PLQG: W (API inbound) |
| UC152 | QL tư liệu PL của vụ việc | CB NV (TW/BN/ĐP): CRUD |
| UC153 | Tiếp nhận ĐG chất lượng TV với CG | Cổng PLQG: W (API inbound) |

> **v2.1:** Nhóm X.1 tái cấu trúc hoàn toàn — 7 UC mới (UC147-153). 4 UC loại B (CMS) + 3 UC loại M (API inbound từ Cổng PLQG). VPD áp dụng cho tất cả UC loại B.

---

### 3.15 Nhóm XII — API Kết nối, Chia sẻ Dữ liệu (UC 173–188)

| UC | Chức năng | Phân quyền |
|----|-----------|-----------|
| UC173 | API Chia sẻ hỏi đáp | Cổng PLQG: R<br>HT khác: R |
| UC174 | API Tìm kiếm hỏi đáp | Cổng PLQG: R<br>HT khác: R |
| UC175 | API Chia sẻ đào tạo | Cổng PLQG: R<br>HT khác: R |
| UC176 | API Tìm kiếm đào tạo | Cổng PLQG: R<br>HT khác: R |
| UC177 | API Chia sẻ CG/TVV | Cổng PLQG: R<br>HT khác: R |
| UC178 | API Tìm kiếm CG/TVV | Cổng PLQG: R<br>HT khác: R |
| UC179 | API Chia sẻ vụ việc TGPL | Cổng PLQG: R<br>HT khác: R |
| UC180 | API Tìm kiếm vụ việc | Cổng PLQG: R<br>HT khác: R |
| UC181 | API Chia sẻ đánh giá | Cổng PLQG: R<br>HT khác: R |
| UC182 | API Tìm kiếm đánh giá | Cổng PLQG: R<br>HT khác: R |
| UC183 | API Chia sẻ thư viện BM | Cổng PLQG: R<br>HT khác: R |
| UC184 | API Tìm kiếm biểu mẫu | Cổng PLQG: R<br>HT khác: R |
| UC185 | API Chia sẻ TV chuyên sâu | Cổng PLQG: R<br>HT khác: R |
| UC186 | API Tìm kiếm TV CS | Cổng PLQG: R<br>HT khác: R |
| UC187 | API Chia sẻ CT HTPLDN | Cổng PLQG: R<br>HT khác: R |
| UC188 | API Tìm kiếm CT HTPLDN | Cổng PLQG: R<br>HT khác: R |

> **Ghi chú:** Toàn bộ API gửi đi chỉ có quyền đọc. Xác thực: JWT (Cổng PLQG), API Key + danh sách IP cho phép (HT khác).

---

## 4. BẢNG TỔNG HỢP QUYỀN THEO VAI TRÒ

| Vai trò | Tổng UC | Loại quyền | Nhóm chức năng chính |
|---------|---------|-----------|----------------------|
| **QTHT** | ~25 | C: ~17<br>R: ~17<br>U: ~17<br>D: ~17<br>X: 2 | VIII (Quản trị HT, UC191 admin, UC194) |
| **CB NV TW** | ~133 | C: ~47<br>R: ~133<br>U: ~47<br>D: ~32<br>P: ~8<br>X: ~15 | Tất cả nhóm NV (I–XI), thấy toàn quốc |
| **CB NV BN** | ~131 | C: ~47<br>R: ~131<br>U: ~47<br>D: ~32<br>P: ~7<br>X: ~14 | Tất cả nhóm NV, chỉ thấy BN mình |
| **CB NV ĐP** | ~131 | C: ~47<br>R: ~131<br>U: ~47<br>D: ~32<br>P: ~7<br>X: ~14 | Tất cả nhóm NV, chỉ thấy ĐP mình |
| **CB PD TW** | ~56 | R: ~56<br>A: ~12 | Phê duyệt + Bảng ĐK + BC + Tìm kiếm + UC163e |
| **CB PD BN** | ~56 | R: ~56<br>A: ~12 | Phê duyệt + Bảng ĐK + BC + Tìm kiếm + UC163e |
| **CB PD ĐP** | ~56 | R: ~56<br>A: ~12 | Phê duyệt + Bảng ĐK + BC + Tìm kiếm + UC163e |
| **NHT** | ~14 | C: ~5<br>R: ~9<br>U: ~5<br>X: ~3 | IV (đăng ký MLTV), V.I (vụ việc), X.1 (UC148, UC150), VIII (VNeID) |
| **TVV** | ~8 | R: ~4<br>U: ~2<br>X: ~4 | V.I (xác nhận), V.II (nhận TB), VIII (VNeID) |
| **CG** | ~10 | C: ~1<br>R: ~5<br>U: ~2<br>X: ~3 | V.I, VIII (VNeID) |
| **DN** | ~10 | C: ~5<br>R: ~6<br>U: ~3 | V.I (gửi HS), X.2 (câu hỏi), VIII (UC191 đăng ký) |
| **Cổng PLQG** | 19 | R: 16<br>W: 3 | XII (API gửi đi, chỉ đọc) + X.1 (UC149, UC151, UC153 — API inbound) |
| **HT TTHC** | 2 | X: 2 | V.I (UC53), V.II (UC68) — gửi HS qua LGSP |
| **HT khác** | 17 | R: 16<br>X: 1 | XII (API), V.I (UC55) |

---

## 5. QUY TẮC NGHIỆP VỤ PHÂN QUYỀN

| Mã | Quy tắc | Mô tả |
|----|---------|-------|
| BR-AUTH-01 | Xác thực bắt buộc | Mọi yêu cầu phải có phiên làm việc hợp lệ (trừ UC118 đăng nhập) |
| BR-AUTH-02 | Kiểm tra vai trò | Mỗi UC kiểm tra vai trò trước khi thực hiện |
| BR-AUTH-03 | VPD bắt buộc | Oracle VPD tự động lọc dữ liệu theo đơn vị của người dùng |
| BR-AUTH-04 | Phê duyệt cùng cấp | CB NV → CB PD cùng cấp (TW→TW, BN→BN, ĐP→ĐP) |
| BR-AUTH-05 | Ngang cấp cách ly | BN1 ≠ BN2, ĐP1 ≠ ĐP2 — không thấy dữ liệu nhau |
| BR-AUTH-06 | Hết phiên làm việc | Phiên hết hạn → buộc đăng nhập lại |
| BR-AUTH-07 | Nhật ký kiểm toán | Mọi thao tác tạo/sửa/xóa + phê duyệt + đăng nhập/xuất → ghi nhật ký (không thể sửa đổi, lưu 5 năm) |
| BR-AUTH-08 | Đa đơn vị | `don_vi_id` trên mọi thực thể chính, VPD tự động lọc |
| BR-AUTH-09 | Xác thực kênh LGSP | Mọi yêu cầu từ HT TTHC BTP qua LGSP phải có JWT + mTLS |
| BR-AUTH-10 | Lọc kép NHT/TVV/CG | Lớp 1: VPD theo đơn vị (Sở TP). Lớp 2: application filter theo phân công (NHT/TVV → VU_VIEC, CG → YEU_CAU_TU_VAN). Chỉ áp dụng cho entity vụ việc/yêu cầu TV, không áp dụng dữ liệu chung |
| BR-AUTH-11 | Lọc API cho DN | DN không đăng nhập CMS → lọc tầng API chuyên trang (NestJS guard): theo Sở TP + `doanh_nghiep_id` |
| BR-AUTH-12 | QTHT bỏ qua VPD | QTHT xem toàn bộ dữ liệu để quản trị |
| BR-AUTH-13 | API xác thực bên ngoài | Cổng PLQG: JWT RS256; HT khác: API Key + danh sách IP cho phép |

---

## 6. SƠ ĐỒ LUỒNG PHÊ DUYỆT

```
┌─────────────┐     ┌─────────────────┐     ┌──────────────────┐
│  CB NV TW   │────>│  CB PD TW       │────>│  Hoàn thành      │
│  Tạo/Sửa    │     │  Phê duyệt      │     │  (Công khai)     │
└─────────────┘     └─────────────────┘     └──────────────────┘

┌─────────────┐     ┌─────────────────┐     ┌──────────────────┐
│  CB NV BN   │────>│  CB PD BN       │────>│  Hoàn thành      │
│  Tạo/Sửa    │     │  Phê duyệt      │     │  (Công khai)     │
└─────────────┘     └─────────────────┘     └──────────────────┘

┌─────────────┐     ┌─────────────────┐     ┌──────────────────┐
│  CB NV ĐP   │────>│  CB PD ĐP       │────>│  Hoàn thành      │
│  Tạo/Sửa    │     │  Phê duyệt      │     │  (Công khai)     │
└─────────────┘     └─────────────────┘     └──────────────────┘

Quy tắc: CB NV → CB PD CÙNG CẤP (không xuyên cấp)
Luồng rút gọn: CB NV tích "Đã trả lời/Hoàn thành" → tự động chuyển CB PD
```

---

## 7. Nội dung yêu cầu bổ sung đối với bộ ngành/đơn vị cấp tỉnh (S2-1)

> Đang liên quan đến các quy trình trong Thiết kế cơ sở. Chi tiết sẽ được bổ sung khi có tài liệu Thiết kế cơ sở chính thức.

---

*Mọi thay đổi phân quyền cần cập nhật đồng thời tại UC114 (Phân quyền dữ liệu) và UC115 (Phân quyền chức năng).*
