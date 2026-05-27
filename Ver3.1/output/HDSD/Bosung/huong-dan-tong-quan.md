# Hướng dẫn sử dụng phần mềm Hỗ trợ Pháp lý Doanh nghiệp — Tổng quan

> Tài liệu này giới thiệu phần mềm Hỗ trợ Pháp lý Doanh nghiệp và hướng dẫn các thao tác chung mà mọi người dùng đều cần biết: đăng nhập, đăng xuất, đổi mật khẩu, làm quen giao diện, xem thông báo. Sau khi đọc xong tài liệu này, mời người dùng chuyển sang tài liệu hướng dẫn riêng theo vai trò của mình.

---

## Mục lục

1. [Phần mềm là gì](#1-phần-mềm-là-gì)
2. [Người dùng phần mềm](#2-người-dùng-phần-mềm)
3. [Yêu cầu để sử dụng phần mềm](#3-yêu-cầu-để-sử-dụng-phần-mềm)
4. [Đăng nhập và đăng xuất](#4-đăng-nhập-và-đăng-xuất)
5. [Quên mật khẩu và kích hoạt tài khoản lần đầu](#5-quên-mật-khẩu-và-kích-hoạt-tài-khoản-lần-đầu)
6. [Làm quen bố cục giao diện chung](#6-làm-quen-bố-cục-giao-diện-chung)
7. [Xem thông báo](#7-xem-thông-báo)
8. [Tài liệu hướng dẫn riêng theo vai trò](#8-tài-liệu-hướng-dẫn-riêng-theo-vai-trò)
9. [Bảng thuật ngữ](#9-bảng-thuật-ngữ)
10. [Liên hệ hỗ trợ](#10-liên-hệ-hỗ-trợ)

---

## 1. Phần mềm là gì

Phần mềm Hỗ trợ Pháp lý Doanh nghiệp là hệ thống do Bộ Tư pháp quản lý, dùng cho cán bộ nhà nước và doanh nghiệp để thực hiện các hoạt động hỗ trợ pháp lý cho doanh nghiệp nhỏ và vừa.

### Phần mềm dùng để làm gì
- Tiếp nhận và trả lời câu hỏi pháp luật do doanh nghiệp gửi.
- Quản lý các khoá đào tạo, tập huấn pháp luật cho doanh nghiệp.
- Quản lý mạng lưới tư vấn viên, chuyên gia tư vấn, người hỗ trợ pháp lý.
- Tiếp nhận và xử lý các vụ việc hỗ trợ pháp lý cụ thể của doanh nghiệp.
- Tiếp nhận hồ sơ doanh nghiệp đề nghị nhà nước hỗ trợ một phần chi phí thuê tư vấn pháp luật.
- Quản lý chương trình hỗ trợ pháp lý dài hạn và báo cáo kết quả thực hiện.
- Đánh giá định kỳ hiệu quả hoạt động hỗ trợ pháp lý.
- Trao đổi dữ liệu hai chiều với Cổng Pháp luật Quốc gia.

### Nguyên tắc làm việc của phần mềm
- Mỗi người dùng có một tài khoản riêng, chỉ thấy được dữ liệu trong phạm vi quyền của mình.
- Cán bộ ở Trung ương thấy dữ liệu toàn quốc; cán bộ Bộ/Ngành chỉ thấy dữ liệu của Bộ/Ngành mình; cán bộ Sở Tư pháp chỉ thấy dữ liệu của Sở mình.
- Doanh nghiệp chỉ thấy hồ sơ của chính doanh nghiệp mình.
- Mọi thao tác Thêm / Sửa / Xoá / Phê duyệt đều được ghi nhật ký để tra cứu khi cần.

---

## 2. Người dùng phần mềm

Phần mềm có 6 nhóm vai trò người dùng:

| Vai trò | Mô tả |
|---|---|
| Quản trị hệ thống (QTHT) | Cán bộ phụ trách kỹ thuật của phần mềm: cấu hình danh mục, tạo và khoá tài khoản, phân quyền |
| Cán bộ nghiệp vụ (CB NV) | Cán bộ trực tiếp xử lý hồ sơ, gồm 3 cấp: Trung ương, Bộ/Ngành, Sở Tư pháp |
| Cán bộ phê duyệt (CB PD) | Cán bộ duyệt các hồ sơ do cán bộ nghiệp vụ trình lên, gồm 3 cấp |
| Người hỗ trợ pháp lý (NHT) | Cán bộ thuộc các Tổ chức hỗ trợ pháp lý doanh nghiệp dưới Sở Tư pháp, làm việc trên các nghiệp vụ được phân công |
| Tư vấn viên (TVV) và Chuyên gia tư vấn (CG) | Cá nhân trong mạng lưới tư vấn của nhà nước, làm việc trên các vụ việc và yêu cầu tư vấn chuyên sâu được phân công |
| Doanh nghiệp (DN) | Người đại diện hoặc người được uỷ quyền của một doanh nghiệp |

### Sơ đồ quan hệ

```
Bộ Tư pháp (Trung ương)
│
├── Bộ / Ngành ngang cấp (nhiều Bộ/Ngành)
│    ├── Cán bộ nghiệp vụ + Cán bộ phê duyệt
│
├── 63 Sở Tư pháp tỉnh / thành phố
│    ├── Cán bộ nghiệp vụ + Cán bộ phê duyệt
│    ├── Tổ chức hỗ trợ pháp lý doanh nghiệp
│    │    ├── Người hỗ trợ pháp lý
│    │    ├── Tư vấn viên
│    │    └── Chuyên gia tư vấn
│    └── Các doanh nghiệp trong địa bàn
│
└── Quản trị hệ thống (hỗ trợ kỹ thuật toàn hệ thống)
```

### Cách đăng nhập theo từng vai trò

| Vai trò | Cách đăng nhập |
|---|---|
| Quản trị hệ thống, Cán bộ nghiệp vụ, Cán bộ phê duyệt | Đăng nhập trong mạng cơ quan bằng tên đăng nhập + mật khẩu + mã xác thực 6 chữ số nhận qua thư điện tử |
| Người hỗ trợ pháp lý | Đăng nhập trong mạng cơ quan bằng tên đăng nhập + mật khẩu, hoặc qua VNeID cá nhân nếu đã liên kết |
| Tư vấn viên, Chuyên gia tư vấn | Đăng nhập qua Internet bằng VNeID cá nhân |
| Doanh nghiệp | Đăng nhập qua Internet bằng VNeID Tổ chức, hoặc bằng mã số thuế + mật khẩu |

---

## 3. Yêu cầu để sử dụng phần mềm

### Thiết bị
- Máy tính cá nhân (máy bàn hoặc xách tay). Phần mềm tối ưu cho máy tính. Trên điện thoại vẫn truy cập được nhưng các bảng và biểu mẫu khó thao tác.
- Trình duyệt: Google Chrome hoặc Microsoft Edge phiên bản mới (cập nhật trong vòng 1 năm gần đây).
- Đường truyền Internet ổn định.

### Tài khoản
- **Cán bộ nội bộ** (quản trị, nghiệp vụ, phê duyệt): tài khoản được tạo bởi quản trị viên trong phạm vi đơn vị.
- **Người hỗ trợ pháp lý**: tài khoản được tạo bởi cán bộ nghiệp vụ Sở Tư pháp.
- **Tư vấn viên, Chuyên gia**: tài khoản được tạo sau khi đăng ký gia nhập mạng lưới và được duyệt.
- **Doanh nghiệp**: tự đăng ký trên trang công khai bằng mã số thuế.

### Thư điện tử
Mỗi tài khoản phải có một địa chỉ thư điện tử còn dùng được — để nhận mã xác thực, liên kết kích hoạt và đặt lại mật khẩu, thông báo công việc.

---

## 4. Đăng nhập và đăng xuất

### 4.1 Đăng nhập dành cho cán bộ nội bộ và người hỗ trợ pháp lý

📷 **[ẢNH-CHUNG-LOGIN-NB]** Màn hình đăng nhập của cán bộ nội bộ.
> 📝 Yêu cầu tester chụp mới: trang đăng nhập của cán bộ nội bộ (vai trò QTHT/CBNV/CBPD/NHT) với 2 ô Tên đăng nhập / Mật khẩu và nút Đăng nhập, KHÔNG có nút VNeID. Lấy ảnh ở độ phân giải 1440, tên tệp `ẢNH-CHUNG-LOGIN-NB.png`.

1. Mở phần mềm trên trình duyệt.
2. Nhập **Tên đăng nhập** và **Mật khẩu**.
3. Bấm **Đăng nhập**.
4. **Đối với quản trị viên, cán bộ nghiệp vụ, cán bộ phê duyệt**: mở hộp thư điện tử, lấy **mã xác thực 6 chữ số** vừa nhận, nhập vào ô **Mã xác thực** rồi bấm **Xác nhận**. Mã có hiệu lực 5 phút.

### 4.2 Đăng nhập dành cho tư vấn viên, chuyên gia, doanh nghiệp

📷 **[ẢNH-CHUNG-LOGIN-VNEID]** Trang đăng nhập với hai nút VNeID Cá nhân và VNeID Tổ chức.
> 📝 Yêu cầu tester chụp mới: trang đăng nhập có HAI nút riêng "Đăng nhập bằng VNeID Cá nhân" và "Đăng nhập bằng VNeID Tổ chức" hiển thị đồng thời, không cần ô Tên đăng nhập / Mật khẩu. Tên tệp `ẢNH-CHUNG-LOGIN-VNEID.png`. Tham chiếu mục 7.7 báo cáo (BA cần chốt 1 nút chung hay 2 nút).

Tại trang đăng nhập, bấm một trong hai nút:
- **Đăng nhập bằng VNeID Cá nhân** — dành cho tư vấn viên, chuyên gia, người hỗ trợ.
- **Đăng nhập bằng VNeID Tổ chức** — dành cho doanh nghiệp.

Trang VNeID hiện ra. Đăng nhập bằng tài khoản VNeID. Sau khi xác thực xong, phần mềm tự đưa về trang tổng quan.

Doanh nghiệp cũng có thể bấm **Đăng nhập bằng mã số thuế** ở phía dưới để dùng mã số thuế + mật khẩu thay cho VNeID.

### 4.3 Đăng xuất

📷 **[ẢNH-CHUNG-LOGOUT]** Menu cá nhân ở góc trên bên phải.
> 📝 Yêu cầu tester chụp mới: menu cá nhân ở góc trên bên phải đang mở dropdown hiển thị mục Đăng xuất, vai trò trung lập (ưu tiên CBNV) và không hiển thị tên người dùng cụ thể. Tên tệp `ẢNH-CHUNG-LOGOUT.png`.

Bấm tên ở góc trên bên phải → chọn **Đăng xuất**.

> Phiên đăng nhập tự kết thúc nếu không thao tác trong 30 phút. Sau khi rời máy tính, nhất là máy chung, nên đăng xuất ngay.

### 4.4 Lỗi đăng nhập thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Đăng nhập không thành công. Vui lòng kiểm tra lại thông tin | Sai tên đăng nhập hoặc mật khẩu | Nhập lại; nếu quên mật khẩu, bấm **Quên mật khẩu** (xem mục 5) |
| Tài khoản đã bị tạm khoá. Vui lòng liên hệ quản trị viên | Sai mật khẩu 5 lần liên tiếp | Liên hệ quản trị viên hệ thống |
| Tài khoản đã bị vô hiệu hoá | Tài khoản bị quản trị viên khoá | Liên hệ quản trị viên |
| Mã xác thực không đúng hoặc đã hết hạn | Mã sai hoặc đã quá 5 phút | Bấm **Gửi lại mã** để nhận mã mới |
| Đăng nhập VNeID thất bại. Vui lòng thử lại | Kết nối VNeID đang trục trặc | Thử lại sau ít phút, hoặc đăng nhập bằng cách khác (nếu có) |
| Tài khoản chưa được tạo hoặc chưa liên kết VNeID | Tài khoản chưa được tạo, hoặc chưa liên kết VNeID | Cán bộ liên hệ Sở Tư pháp; doanh nghiệp đăng ký tài khoản; xem tài liệu hướng dẫn của vai trò |
| Phiên làm việc hết hạn | Không thao tác trong 30 phút | Đăng nhập lại |

---

## 5. Quên mật khẩu và kích hoạt tài khoản lần đầu

<!-- Truy vết SRS: FR-VIII-26 · srs-fr-10-quan-tri.md -->

### Trường hợp áp dụng
- Quên mật khẩu cũ và muốn đặt lại.
- Tài khoản vừa được tạo, nhận được thư mời và cần đặt mật khẩu lần đầu để kích hoạt.

### Các bước

📷 **[ẢNH-CHUNG-VIII26]** Trang đặt lại mật khẩu.
> 📝 Yêu cầu tester chụp mới: trang "Đặt lại mật khẩu" sau khi bấm liên kết trong thư điện tử, có 2 ô Mật khẩu mới / Xác nhận mật khẩu và nút Lưu. Có thể dùng chung 1 ảnh cho cả `ẢNH-CHUNG-VIII26` và `ẢNH-QTHT-VIII26`. Tên tệp `ẢNH-CHUNG-VIII26.png`.

1. Ở trang đăng nhập, bấm **Quên mật khẩu**.
2. Nhập **Thư điện tử** đã đăng ký với tài khoản. Bấm **Gửi**.
3. Mở hộp thư điện tử (kể cả thư mục Thư rác), tìm thư có chủ đề "Đặt lại mật khẩu" hoặc "Kích hoạt tài khoản". Bấm vào liên kết trong thư.
4. Nhập **Mật khẩu mới** (tối thiểu 8 ký tự, gồm chữ hoa, chữ thường, số và ký tự đặc biệt) và **Xác nhận lại mật khẩu**.
5. Bấm **Lưu**.

### Hiệu lực liên kết

| Trường hợp | Thời gian hiệu lực |
|---|---|
| Kích hoạt lần đầu (tư vấn viên, người hỗ trợ pháp lý) | Không hết hạn |
| Đặt lại mật khẩu (tài khoản đang hoạt động) | 30 phút kể từ khi gửi |

Liên kết chỉ dùng được 1 lần.

### Sau khi đặt lại mật khẩu
- Đăng nhập bằng tên đăng nhập + mật khẩu mới.
- Nếu là kích hoạt lần đầu của tư vấn viên hoặc người hỗ trợ pháp lý, tài khoản và hồ sơ liên quan chuyển sang **Đang hoạt động** ngay lập tức.

### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Nếu thư điện tử đã đăng ký, liên kết sẽ được gửi đến hộp thư | Thông báo trung tính (dù email có tồn tại hay không, để tránh dò email) | Kiểm tra hộp thư + thư mục Thư rác |
| Liên kết đặt mật khẩu đã hết hạn | Quá 30 phút (trường hợp đặt lại) | Bấm **Quên mật khẩu** lại để nhận liên kết mới |
| Liên kết đã được sử dụng | Liên kết chỉ dùng 1 lần | Yêu cầu liên kết mới |
| Mật khẩu chưa đủ mạnh | Mật khẩu chưa đủ 8 ký tự hoặc thiếu loại ký tự bắt buộc | Đặt lại mật khẩu cho đủ chữ hoa + chữ thường + số + ký tự đặc biệt |
| Mật khẩu xác nhận không khớp | Hai lần nhập khác nhau | Nhập lại cho khớp |

---

## 6. Làm quen bố cục giao diện chung

📷 **[ẢNH-CHUNG-LAYOUT]** Bố cục chung của phần mềm: thanh menu bên trái, vùng nội dung, menu cá nhân góc trên bên phải.
> 📝 Yêu cầu tester chụp mới: toàn màn hình trang Tổng quan để thấy đầy đủ 6 vùng (Logo, Menu trái, Vùng nội dung, Breadcrumb, Chuông thông báo, Menu cá nhân). Tên tệp `ẢNH-CHUNG-LAYOUT.png`.

Phần mềm chia màn hình thành các vùng:

| Vùng | Vị trí | Chức năng |
|---|---|---|
| Logo phần mềm | Góc trên bên trái | Bấm để quay về trang tổng quan |
| Thanh menu bên trái | Bên trái màn hình | Liệt kê các nhóm chức năng tuỳ theo vai trò người dùng |
| Vùng nội dung | Phần lớn màn hình | Hiển thị danh sách, chi tiết, biểu mẫu của chức năng đang chọn |
| Thanh trên cùng | Phía trên vùng nội dung | Đường dẫn đến vị trí hiện tại (ví dụ: Hỏi đáp → Đã tiếp nhận) |
| Chuông thông báo | Góc trên bên phải | Số thông báo mới chưa đọc |
| Menu cá nhân | Góc trên bên phải | Tên người dùng, vai trò, các tuỳ chọn cá nhân + đăng xuất |

### Các quy ước chung khi thao tác

| Yếu tố | Quy ước |
|---|---|
| Nút màu xanh (chính) | Hành động chính: Lưu, Gửi, Xác nhận, Duyệt |
| Nút màu xám (phụ) | Hành động phụ: Huỷ, Đóng |
| Nút màu đỏ | Hành động cần cẩn trọng: Xoá, Từ chối |
| Trường có dấu sao đỏ | Bắt buộc nhập |
| Tô đỏ một trường sau khi điền | Dữ liệu trong trường đó không hợp lệ — phần mềm sẽ giải thích phía dưới |
| Hộp thoại xác nhận trước khi xoá | Phần mềm luôn hỏi lại trước khi xoá vĩnh viễn |
| Mức cảnh báo thời hạn | Xanh = bình thường, Vàng = sắp hết hạn, Đỏ = quá hạn |

### Các phím tắt thường dùng

| Phím | Tác dụng |
|---|---|
| `Esc` | Đóng hộp thoại đang mở |
| `Ctrl + S` (hoặc `Cmd + S` trên Mac) | Lưu biểu mẫu đang mở |
| `Ctrl + F` (hoặc `Cmd + F`) | Mở thanh tìm trong trang của trình duyệt |

---

## 7. Xem thông báo

📷 **[ẢNH-CHUNG-THONGBAO]** Hộp thông báo với số chưa đọc và danh sách thông báo.
> 📝 Yêu cầu tester chụp mới: chuông thông báo ở góc trên bên phải đang mở dropdown danh sách thông báo, có số đỏ chưa đọc. Tên tệp `ẢNH-CHUNG-THONGBAO.png`.

### Mục đích
Khi có việc mới cần xử lý (ví dụ: hồ sơ chờ duyệt, kết quả phê duyệt, vụ việc được phân công), phần mềm gửi thông báo đến bạn qua hai kênh:
- **Thông báo trong phần mềm**: hiện ở chuông góc trên bên phải.
- **Thư điện tử**: gửi đến địa chỉ đã đăng ký với tài khoản.

### Cách xem thông báo trong phần mềm

1. Bấm chuông thông báo ở góc trên bên phải. Số đỏ trên chuông là số thông báo chưa đọc.
2. Danh sách thông báo mới nhất hiện ra.
3. Bấm vào một thông báo để mở thẳng vào hồ sơ liên quan.
4. Bấm **Đánh dấu đã đọc** để xoá dấu đỏ.

### Cách xem nhật ký thông báo đầy đủ

- Menu cá nhân (góc trên bên phải) → **Hộp thông báo của tôi**.
- Trang này hiển thị tất cả thông báo cũ và mới, có thể lọc theo loại (vụ việc / hỏi đáp / đào tạo …) và theo trạng thái (đã đọc / chưa đọc).

### Thay đổi cách nhận thông báo

- Menu cá nhân → **Cài đặt thông báo**.
- Bật / tắt nhận thông báo qua thư điện tử cho từng loại sự kiện.

---

## 8. Tài liệu hướng dẫn riêng theo vai trò

Sau khi đã nắm các thao tác chung, mời người dùng đọc tiếp tài liệu riêng theo vai trò của mình. Mỗi tài liệu nằm trong cùng thư mục `docs/huong-dan-su-dung/`:

| Vai trò của bạn | Tài liệu nên đọc |
|---|---|
| Quản trị hệ thống | `huong-dan-qtht.md` |
| Cán bộ nghiệp vụ (3 cấp) hoặc Người hỗ trợ pháp lý | `huong-dan-can-bo-nghiep-vu-va-nguoi-ho-tro.md` |
| Cán bộ phê duyệt (3 cấp) | `huong-dan-can-bo-phe-duyet.md` |
| Tư vấn viên hoặc Chuyên gia tư vấn | `huong-dan-mang-luoi-tu-van.md` |
| Doanh nghiệp | `huong-dan-doanh-nghiep.md` |

> Nếu một người dùng có nhiều vai trò (ví dụ vừa là cán bộ nghiệp vụ vừa là người hỗ trợ pháp lý), đọc tài liệu của vai trò chính, các phần áp dụng cho vai trò khác đã được nhắc rõ trong cùng tài liệu.

---

## 9. Bảng thuật ngữ

| Từ ngữ | Ý nghĩa |
|---|---|
| Hỗ trợ pháp lý cho doanh nghiệp | Hoạt động tư vấn, giải đáp pháp luật, hỗ trợ chi phí thuê tư vấn cho doanh nghiệp nhỏ và vừa |
| Hỏi đáp pháp luật | Câu hỏi pháp luật do doanh nghiệp gửi, có người trả lời chính thức |
| Vụ việc hỗ trợ pháp lý | Một yêu cầu hỗ trợ pháp lý cụ thể của doanh nghiệp (ngoài câu hỏi đơn giản) |
| Hồ sơ đề nghị hỗ trợ chi phí | Hồ sơ doanh nghiệp gửi để được nhà nước hỗ trợ một phần chi phí đã thuê tư vấn pháp luật |
| Tư vấn chuyên sâu | Yêu cầu tư vấn pháp luật phức tạp, do chuyên gia thực hiện qua nhiều phiên với doanh nghiệp |
| Tư vấn nhanh | Câu hỏi tư vấn ngắn, trả lời nhanh từ kho câu hỏi đã có sẵn |
| Hợp đồng tư vấn | Văn bản thoả thuận giữa người cần tư vấn và người tư vấn |
| Chương trình HTPLDN | Kế hoạch dài hạn về hỗ trợ pháp lý cho doanh nghiệp do cơ quan nhà nước xây dựng |
| Đợt báo cáo | Một kỳ báo cáo định kỳ về kết quả thực hiện chương trình (6 tháng / năm) |
| Mạng lưới tư vấn viên | Hệ thống cá nhân, tổ chức được đăng ký và quản lý để hỗ trợ pháp lý cho doanh nghiệp |
| Tư vấn viên (TVV) | Cá nhân trong mạng lưới tư vấn |
| Chuyên gia tư vấn (CG) | Người có chuyên môn cao, đảm nhận tư vấn chuyên sâu |
| Người hỗ trợ pháp lý (NHT) | Cán bộ thuộc Tổ chức hỗ trợ pháp lý doanh nghiệp dưới Sở Tư pháp |
| Cán bộ nghiệp vụ (CB NV) | Cán bộ trực tiếp xử lý hồ sơ trên phần mềm |
| Cán bộ phê duyệt (CB PD) | Cán bộ duyệt các hồ sơ do cán bộ nghiệp vụ trình lên |
| Quản trị hệ thống (QTHT) | Người chịu trách nhiệm cấu hình phần mềm, tài khoản, danh mục |
| Trung ương (TW) | Cấp quản lý cao nhất, là Cục thuộc Bộ Tư pháp |
| Bộ / Ngành (BN) | Bộ, Ngành ngoài Bộ Tư pháp có hoạt động hỗ trợ pháp lý cho doanh nghiệp |
| Sở Tư pháp (ĐP) | Sở Tư pháp tỉnh / thành phố |
| Tổ chức hỗ trợ pháp lý doanh nghiệp | Đơn vị trực thuộc Sở Tư pháp, quản lý người hỗ trợ pháp lý và mạng lưới tư vấn tại địa phương |
| Cổng Pháp luật Quốc gia | Cổng thông tin pháp luật chung của Nhà nước, nơi phần mềm gửi các phản hồi và hồ sơ được phép công khai |
| Cổng Dịch vụ công | Cổng tiếp nhận thủ tục hành chính của Bộ Tư pháp |
| VNeID Cá nhân | Tài khoản định danh điện tử dành cho công dân |
| VNeID Tổ chức | Tài khoản định danh điện tử dành cho doanh nghiệp / tổ chức |
| Mã xác thực 6 chữ số | Mã ngẫu nhiên gửi qua thư điện tử để xác nhận đăng nhập, có hiệu lực 5 phút |
| Phạm vi dữ liệu | Tập hợp các dữ liệu một người dùng được nhìn thấy theo vai trò và đơn vị |
| Tình trạng | Bước hiện tại của hồ sơ trong quy trình xử lý (Mới / Đang xử lý / Chờ phê duyệt / Đã duyệt / Hoàn thành) |
| Thời hạn xử lý | Số ngày làm việc tối đa được phép xử lý một loại hồ sơ |
| Thư mục biểu mẫu | Cây thư mục trong phần mềm chứa các biểu mẫu chuẩn để cán bộ và doanh nghiệp tải về sử dụng |

---

## 10. Liên hệ hỗ trợ

| Vấn đề | Liên hệ |
|---|---|
| Quên mật khẩu, tài khoản bị khoá | Quản trị viên đơn vị (TW, Bộ/Ngành, Sở Tư pháp tương ứng) |
| Lỗi kỹ thuật khi sử dụng phần mềm | Bộ phận kỹ thuật của Bộ Tư pháp — số điện thoại và thư điện tử cụ thể được hiển thị ở chân trang phần mềm |
| Tư vấn viên / chuyên gia: thay đổi lĩnh vực chuyên môn, tạm dừng nhận việc | Cán bộ phụ trách mạng lưới tại Sở Tư pháp |
| Doanh nghiệp: hỗ trợ tạo tài khoản, đổi địa chỉ thư điện tử | Sở Tư pháp tỉnh / thành phố nơi doanh nghiệp có trụ sở |
| Vấn đề về nội dung tư vấn pháp luật | Cán bộ phụ trách trực tiếp hồ sơ — xem thông tin liên hệ trong chi tiết hồ sơ |

---

> **Lưu ý cho người soạn:** mỗi mục `📷 [ẢNH-CHUNG-…]` là chỗ trống chờ ảnh chụp. Mỗi ID = 1 ảnh chung của màn hình.
