# Hướng dẫn sử dụng phần mềm — dành cho Quản trị hệ thống

> Tài liệu này hướng dẫn quản trị viên hệ thống vận hành phần mềm Hỗ trợ Pháp lý Doanh nghiệp: cấu hình danh mục dùng chung, quản lý tài khoản, phân quyền, cấu hình thời hạn xử lý, quản lý ngày lễ, theo dõi hoạt động chung.

---

## Mục lục

1. [Đối tượng và phạm vi](#1-đối-tượng-và-phạm-vi)
2. [Đăng nhập, đăng xuất, đổi mật khẩu](#2-đăng-nhập-đăng-xuất-đổi-mật-khẩu)
3. [Trang tổng quan dành cho quản trị](#3-trang-tổng-quan-dành-cho-quản-trị)
4. [Quản lý các danh mục dùng chung](#4-quản-lý-các-danh-mục-dùng-chung)
5. [Quản lý ngày lễ](#5-quản-lý-ngày-lễ)
6. [Cấu hình thời hạn xử lý hồ sơ](#6-cấu-hình-thời-hạn-xử-lý-hồ-sơ)
7. [Quản lý mẫu phản hồi](#7-quản-lý-mẫu-phản-hồi)
8. [Quản lý tài khoản, vai trò, phân quyền](#8-quản-lý-tài-khoản-vai-trò-phân-quyền)
9. [Quản lý người hỗ trợ pháp lý cấp toàn hệ thống](#9-quản-lý-người-hỗ-trợ-pháp-lý-cấp-toàn-hệ-thống)
10. [Câu hỏi thường gặp](#10-câu-hỏi-thường-gặp)

---

## 1. Đối tượng và phạm vi

### Tài liệu này dành cho ai
Cán bộ phụ trách quản trị phần mềm: cấu hình hệ thống, tạo và khoá tài khoản, phân quyền, theo dõi nhật ký, xử lý sự cố vận hành. Đây là cấp có quyền cao nhất trong phần mềm.

### Quản trị hệ thống có thể làm gì
- Quản lý 16 danh mục dùng chung (lĩnh vực pháp luật, loại hỗ trợ, tổ chức, tỉnh/thành, lĩnh vực kinh doanh, v.v.).
- Quản lý ngày lễ — để phần mềm tính đúng thời hạn xử lý theo ngày làm việc.
- Cấu hình thời hạn xử lý cho 4 loại hồ sơ (hỏi đáp, vụ việc, hỗ trợ chi phí, thanh toán).
- Quản lý mẫu phản hồi dùng chung trên toàn quốc.
- Quản lý loại tài khoản, vai trò, phân quyền truy cập dữ liệu, phân quyền chức năng.
- Tạo tài khoản cho cán bộ nội bộ, tư vấn viên, chuyên gia, người hỗ trợ; khoá/mở khoá tài khoản; đặt lại mật khẩu.
- Theo dõi nhật ký hệ thống và các cảnh báo vận hành.

### Phạm vi dữ liệu quản trị viên thấy
Quản trị viên thấy mọi dữ liệu trên hệ thống, không bị giới hạn theo đơn vị. Riêng chức năng thực hiện tác nghiệp (gửi yêu cầu, duyệt hồ sơ) thì quản trị viên không làm — đó là việc của cán bộ nghiệp vụ và cán bộ phê duyệt.

---

## 2. Đăng nhập, đăng xuất, đổi mật khẩu

### 2.1 Đăng nhập

<!-- Truy vết SRS: UC118 · FR-VIII-20 · SCR-VIII-07 · srs-fr-10-quan-tri.md -->

#### Cần chuẩn bị gì trước
- Tên đăng nhập và mật khẩu đã được cấp.
- Hộp thư điện tử còn dùng được — để nhận mã xác thực 6 chữ số.
- Máy tính nội bộ trong mạng cơ quan.

#### Các bước thực hiện

📷 **[ẢNH-QTHT-UC118]** Màn hình đăng nhập của cán bộ nội bộ.

1. Mở phần mềm trên trình duyệt.
2. Nhập **Tên đăng nhập** và **Mật khẩu**.
3. Bấm **Đăng nhập**.
4. Mở hộp thư điện tử, lấy **mã xác thực 6 chữ số** vừa nhận.
5. Nhập mã vào ô **Mã xác thực** rồi bấm **Xác nhận**.

#### Sau khi hoàn tất
- Vào trang tổng quan dành cho quản trị viên.
- Phiên đăng nhập kéo dài 30 phút không thao tác sẽ tự đăng xuất.

#### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Đăng nhập không thành công. Vui lòng kiểm tra lại thông tin | Sai tên đăng nhập hoặc mật khẩu | Nhập lại; nếu quên mật khẩu, bấm **Quên mật khẩu** |
| Tài khoản đã bị tạm khoá. Vui lòng liên hệ quản trị viên | Sai mật khẩu 5 lần liên tiếp | Đợi quản trị viên khác mở khoá, hoặc liên hệ bộ phận kỹ thuật |
| Mã xác thực không đúng hoặc đã hết hạn | Mã sai hoặc đã quá 5 phút | Bấm **Gửi lại mã** để nhận mã mới |
| Phiên làm việc hết hạn | Không thao tác trong 30 phút | Đăng nhập lại |

---

### 2.2 Đăng xuất

<!-- Truy vết SRS: UC119 · FR-VIII-21 · srs-fr-10-quan-tri.md -->

#### Các bước thực hiện

📷 **[ẢNH-QTHT-UC119]** Menu cá nhân ở góc trên bên phải có nút **Đăng xuất**.

1. Bấm tên đăng nhập ở góc trên bên phải.
2. Chọn **Đăng xuất**.
3. Phần mềm trở về màn hình đăng nhập.

> Nên đăng xuất khi rời máy tính, kể cả trong vài phút, vì tài khoản quản trị có quyền cao nhất.

---

### 2.3 Quên mật khẩu hoặc kích hoạt tài khoản lần đầu

<!-- Truy vết SRS: FR-VIII-26 · srs-fr-10-quan-tri.md -->

#### Việc này để làm gì
- Quên mật khẩu cũ và muốn đặt lại.
- Tài khoản mới được tạo, vừa nhận thư mời và cần đặt mật khẩu lần đầu.

#### Các bước thực hiện

📷 **[ẢNH-QTHT-VIII26]** Màn hình **Đặt lại mật khẩu** sau khi bấm liên kết trong thư.

1. Tại trang đăng nhập, bấm **Quên mật khẩu**.
2. Nhập địa chỉ thư điện tử đã đăng ký, bấm **Gửi**.
3. Mở hộp thư, tìm thư có liên kết đặt mật khẩu, bấm vào liên kết.
4. Nhập **Mật khẩu mới** (tối thiểu 8 ký tự, có chữ hoa, chữ thường, số, ký tự đặc biệt) và **Xác nhận lại**.
5. Bấm **Lưu**.

#### Sau khi hoàn tất
- Tài khoản dùng được mật khẩu mới. Mọi liên kết đặt mật khẩu đã gửi trước đó đều mất hiệu lực.
- Nếu là tài khoản mới kích hoạt lần đầu, tài khoản chuyển sang **Đang hoạt động** và đăng nhập được ngay.

#### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Nếu thư điện tử đã đăng ký, liên kết sẽ được gửi đến hộp thư | Thông báo trung tính (dù email có tồn tại hay không) | Kiểm tra hộp thư, kể cả thư mục Spam |
| Liên kết đặt mật khẩu đã hết hạn | Quá 30 phút kể từ khi gửi (chỉ áp dụng cho trường hợp đặt lại) | Bấm **Quên mật khẩu** lại để nhận liên kết mới |
| Liên kết đặt mật khẩu đã được sử dụng | Liên kết chỉ dùng được 1 lần | Yêu cầu liên kết mới |
| Tài khoản đã bị khoá. Liên hệ quản trị viên | Tài khoản đang ở **Tạm khoá** hoặc **Vô hiệu hoá** | Liên hệ quản trị viên khác để mở khoá trước |

---

## 3. Trang tổng quan dành cho quản trị

<!-- Truy vết SRS: UC1-9 · srs-fr-01-dashboard.md -->

### Việc này để làm gì
Theo dõi tình hình hoạt động toàn hệ thống: số tài khoản, số hồ sơ, hồ sơ sắp quá hạn, mạng lưới tư vấn, cảnh báo vận hành.

### Vào màn hình bằng cách nào
- Tự động hiển thị ngay khi đăng nhập.
- Hoặc bấm logo phần mềm ở góc trên bên trái.

### Các bước thực hiện

📷 **[ẢNH-QTHT-DASHBOARD]** Trang tổng quan có 4 khối thẻ số liệu và 2 biểu đồ.

Trang tổng quan có các phần chính:

| Phần | Nội dung quan trọng cho quản trị |
|---|---|
| Số liệu tài khoản | Tổng tài khoản đang hoạt động, mới tạo trong tuần/tháng, đang tạm khoá |
| Số liệu hồ sơ | Tổng hồ sơ (hỏi đáp, vụ việc, hỗ trợ chi phí), đang xử lý, sắp quá hạn, quá hạn |
| Mạng lưới tư vấn | Tổng tư vấn viên, chuyên gia, người hỗ trợ đang hoạt động |
| Biểu đồ | Số hồ sơ theo tháng; phân bổ trạng thái vụ việc |
| Danh sách nóng | 5 hồ sơ sắp quá hạn nhất |
| Cảnh báo hệ thống | Lỗi tác vụ nền, cảnh báo dung lượng lưu trữ, lịch bảo trì |

> Trang tự cập nhật số liệu mỗi 5 phút một lần. Bấm biểu tượng **làm mới** nếu muốn xem ngay.

---

## 4. Quản lý các danh mục dùng chung

<!-- Truy vết SRS: UC99-117 + FR-VIII-30 + FR-VIII-31 · srs-fr-10-quan-tri.md -->

### Việc này để làm gì
Danh mục dùng chung là các bảng tham chiếu mà toàn hệ thống dùng đến: lĩnh vực pháp luật, loại doanh nghiệp, tỉnh/thành, v.v. Quản trị viên đảm bảo các danh mục này đầy đủ và đúng để cán bộ và doanh nghiệp chọn được khi nhập liệu.

### Vào màn hình bằng cách nào
1. Vào thanh menu bên trái → **Quản trị hệ thống** → **Danh mục dùng chung**.
2. Phần mềm hiển thị danh sách các nhóm danh mục, mỗi nhóm là một thẻ.

### Cách thao tác chung — áp dụng cho mọi danh mục

Tất cả 16 danh mục đều dùng chung 4 thao tác: **Thêm**, **Sửa**, **Tạm dừng/Bật lại**, **Xoá**.

📷 **[ẢNH-QTHT-DANHMUC]** Màn hình **Quản lý danh mục** dạng bảng, có 4 nút **Thêm mới**, **Sửa**, **Tạm dừng**, **Xoá**.

#### Thêm một mục mới
1. Mở thẻ danh mục cần làm việc.
2. Bấm **Thêm mới**.
3. Điền các trường (xem bảng bên dưới — mỗi danh mục có trường riêng).
4. Bấm **Lưu**.

#### Sửa một mục
1. Trong danh sách, bấm vào hàng cần sửa hoặc bấm biểu tượng **Sửa**.
2. Cập nhật thông tin. Mã không sửa được vì đã được nhiều nơi tham chiếu.
3. Bấm **Lưu**.

#### Tạm dừng sử dụng (không xoá)
- Bấm công tắc **Trạng thái** trên hàng → chuyển sang **Tạm dừng**.
- Mục bị tạm dừng KHÔNG hiển thị trong các hộp chọn xổ xuống cho người dùng mới, nhưng các bản ghi cũ đang dùng mục đó vẫn giữ nguyên.

#### Xoá một mục
1. Bấm biểu tượng **Xoá** trên hàng.
2. Phần mềm kiểm tra: nếu mục đó đang được hồ sơ/bản ghi khác tham chiếu, sẽ chặn lại và báo "Không thể xoá. Đang được dùng ở N bản ghi". Trong trường hợp đó dùng **Tạm dừng** thay vì xoá.
3. Nếu không có tham chiếu, phần mềm hỏi xác nhận → bấm **Đồng ý** để xoá.

### Bảng 16 danh mục dùng chung

| # | Tên danh mục | Trường nhập | Hệ thống dùng ở đâu |
|---|---|---|---|
| 1 | Lĩnh vực pháp luật | Mã, Tên, Mô tả | Hỏi đáp, vụ việc, hồ sơ tư vấn viên |
| 2 | Loại hình hỗ trợ | Mã, Tên | Chương trình hỗ trợ |
| 3 | Chương trình hỗ trợ | Mã, Tên, Ngày bắt đầu, Ngày kết thúc, Đơn vị chủ trì | Chương trình HTPLDN |
| 4 | Tình trạng vụ việc | Mã, Tên, Thứ tự, Mã màu | Vụ việc |
| 5 | Cơ quan/Đơn vị quản lý | Mã, Tên, Cấp (Trung ương/Bộ-Ngành/Sở Tư pháp), Đơn vị cha, Địa chỉ, Điện thoại, Thư điện tử | Tài khoản, phân quyền dữ liệu |
| 6 | Tổ chức tư vấn | Mã, Tên, Địa chỉ, Lĩnh vực hoạt động | Tư vấn viên |
| 7 | Loại doanh nghiệp | Mã, Tên, Tiêu chí doanh thu, Tiêu chí lao động | Doanh nghiệp |
| 8 | Hồ sơ đề nghị hỗ trợ | Mã, Tên, Thành phần bắt buộc, Thành phần tuỳ chọn | Hồ sơ HTPL |
| 9 | Hồ sơ đề nghị thanh toán | Mã, Tên, Thành phần hồ sơ | Hồ sơ thanh toán |
| 10 | Tiêu chí đánh giá hiệu quả | Mã, Tên, Trọng số (%), Điểm tối thiểu, Điểm tối đa | Đánh giá hiệu quả. **Tổng trọng số tất cả tiêu chí phải bằng 100%.** |
| 11 | Tiêu chí đánh giá chi phí | Mã (theo quy mô doanh nghiệp), Tên, Mức hỗ trợ (%), Trần hỗ trợ (đồng/năm) | Hỗ trợ chi phí |
| 12 | Loại tài khoản | Mã, Tên | Tài khoản — gắn vào quyết định vai trò |
| 13 | Loại hình tiếp nhận | Mã, Tên | Hỏi đáp, vụ việc — ví dụ: Trực tuyến/Trực tiếp/Bưu chính |
| 14 | Kênh tiếp nhận | Mã, Tên | Hỏi đáp, vụ việc — ví dụ: Cổng Dịch vụ công, Cổng Pháp luật |
| 15 | Tỉnh/Thành phố | Mã (1–63), Tên, Mô tả | Hồ sơ doanh nghiệp, đơn vị quản lý. **Đã được nạp sẵn 63 tỉnh khi cài đặt.** |
| 16 | Lĩnh vực kinh doanh | Mã, Tên, Mô tả, Lĩnh vực cha | Hồ sơ doanh nghiệp. **Đã nạp sẵn khoảng 517 lĩnh vực** (22 lĩnh vực cấp 1 + 495 lĩnh vực chi tiết cấp 4). Mỗi lĩnh vực cấp 4 thuộc một lĩnh vực cấp 1. |

### Lỗi thường gặp khi quản lý danh mục

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Mã danh mục đã tồn tại | Mã trùng với mục đã có | Đổi sang mã khác hoặc kiểm tra mục cũ |
| Tên danh mục không được để trống | Bỏ trống tên | Nhập tên |
| Không thể xoá. Danh mục đang được sử dụng ở N bản ghi | Đang có dữ liệu tham chiếu | Dùng **Tạm dừng** thay vì xoá |
| Tổng trọng số phải bằng 100% | Riêng danh mục **Tiêu chí đánh giá hiệu quả** | Điều chỉnh các trọng số cho tổng = 100% |
| Không thể xoá lĩnh vực cấp 1 còn lĩnh vực cấp 4 con | Riêng danh mục **Lĩnh vực kinh doanh** | Tạm dừng/xoá các lĩnh vực con trước |

---

## 5. Quản lý ngày lễ

<!-- Truy vết SRS: FR-VIII-29 · srs-fr-10-quan-tri.md -->

### Việc này để làm gì
Phần mềm tính thời hạn xử lý hồ sơ theo ngày làm việc — tự động trừ ngày lễ và ngày nghỉ. Quản trị viên cần cập nhật danh sách ngày lễ mỗi đầu năm hoặc khi có quyết định nghỉ bù.

> **Lưu ý quyền:** ngoài Quản trị hệ thống, **Cán bộ nghiệp vụ Trung ương** cũng có quyền quản lý ngày lễ. Cán bộ Bộ-Ngành, Sở Tư pháp và các vai trò khác chỉ có quyền xem.

### Vào màn hình bằng cách nào
1. Vào thanh menu bên trái → **Quản trị hệ thống** → **Cấu hình hệ thống** → **Ngày lễ**.

### Các bước thực hiện

📷 **[ẢNH-QTHT-VIII29]** Màn hình **Quản lý ngày lễ** dạng lịch theo năm.

#### Thêm một ngày lễ
1. Bấm **Thêm mới**.
2. Nhập:
   - **Ngày**: chọn từ lịch (bắt buộc).
   - **Tên ngày lễ**: ví dụ "Tết Nguyên đán mùng 1" (bắt buộc).
   - **Loại**: chọn **Ngày lễ** / **Ngày nghỉ bù** / **Ngày nghỉ khác** (bắt buộc).
   - **Ghi chú**: tuỳ chọn.
3. Bấm **Lưu**.

> Nếu Tết Nguyên đán nghỉ 5 ngày liên tục, tạo 5 dòng riêng — mỗi ngày một dòng.

#### Nhập hàng loạt bằng tệp Excel
1. Bấm **Nhập từ tệp Excel**.
2. Tải xuống mẫu, điền các cột: Ngày (dạng dd/mm/yyyy), Tên ngày lễ, Loại, Ghi chú.
3. Tải tệp đã điền lên bằng nút **Chọn tệp**.
4. Bấm **Nhập**.

#### Sau khi hoàn tất
- Phần mềm tự dùng danh sách ngày lễ để tính thời hạn xử lý hồ sơ.
- Mọi vai trò khác đều thấy danh sách ngày lễ (chỉ xem).
- Nhật ký thao tác ghi rõ vai trò (Quản trị hệ thống hay Cán bộ nghiệp vụ Trung ương) đã làm.

### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Bạn không có quyền quản lý ngày lễ | Vai trò không phải Quản trị hệ thống hoặc Cán bộ nghiệp vụ Trung ương | Liên hệ quản trị viên |
| Ngày … năm … đã tồn tại trong danh sách | Trùng ngày | Sửa bản ghi cũ thay vì tạo mới |
| Loại ngày nghỉ không hợp lệ | Loại không thuộc 3 loại quy định | Chọn lại từ hộp chọn |

---

## 6. Cấu hình thời hạn xử lý hồ sơ

<!-- Truy vết SRS: UC108 · FR-VIII-10 · srs-fr-10-quan-tri.md -->

### Việc này để làm gì
Đặt số ngày làm việc tối đa mà cán bộ phải xử lý xong từng loại hồ sơ. Đồng thời đặt ngưỡng cảnh báo "sắp đến hạn" và "quá hạn".

### Vào màn hình bằng cách nào
1. **Quản trị hệ thống** → **Cấu hình hệ thống** → **Thời hạn xử lý hồ sơ**.

### Các bước thực hiện

📷 **[ẢNH-QTHT-UC108]** Bảng cấu hình thời hạn xử lý cho 4 loại hồ sơ.

1. Phần mềm hiển thị 4 dòng cấu hình tương ứng 4 loại hồ sơ:
   - Hỏi đáp pháp luật
   - Vụ việc hỗ trợ pháp lý
   - Hồ sơ đề nghị hỗ trợ chi phí
   - Hồ sơ đề nghị thanh toán
2. Bấm nút **Sửa** trên dòng cần điều chỉnh.
3. Nhập:
   - **Thời hạn (ngày làm việc)** — số nguyên dương.
   - **Mức cảnh báo 1 (%)** — khi dùng hết bao nhiêu phần trăm thời hạn thì cảnh báo lần đầu. Mặc định 50%.
   - **Mức cảnh báo 2 (%)** — cảnh báo lần hai. Phải lớn hơn mức 1 và nhỏ hơn 100%. Mặc định 90%.
   - **Gửi thư điện tử khi đến mức cảnh báo**: bật/tắt.
   - **Gửi thông báo trong phần mềm khi đến mức cảnh báo**: bật/tắt.
4. Bấm **Lưu**.

### Sau khi hoàn tất
- Hồ sơ mới tiếp nhận sau lúc này sẽ áp dụng cấu hình mới.
- Hồ sơ đang xử lý dở giữ nguyên hạn cũ — không thay đổi giữa chừng.
- Phần mềm tự rà soát mỗi 30 phút, gửi thông báo cảnh báo khi cần.

### Giá trị mặc định (khi mới cài đặt)

| Loại hồ sơ | Thời hạn | Cảnh báo 1 | Cảnh báo 2 |
|---|---|---|---|
| Vụ việc | 10 ngày | 50% | 90% |
| Hồ sơ hỗ trợ chi phí | 15 ngày | 50% | 90% |
| Hồ sơ thanh toán | 10 ngày | 50% | 90% |
| Hỏi đáp pháp luật | 5 ngày | 50% | 90% |

### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Thời hạn xử lý phải là số nguyên dương | Nhập 0 hoặc số âm | Nhập số dương |
| Mức cảnh báo 1 phải nhỏ hơn mức cảnh báo 2 | Đảo ngược | Điều chỉnh lại |

> Ngoài cấu hình chung này, **vụ việc hỗ trợ pháp lý** còn có một tác vụ tự rà soát riêng (phần mềm chạy 30 phút một lần) để gắn các mức trạng thái thời hạn: Bình thường (xanh), Sắp hết hạn (vàng), Quá hạn (đỏ), Quá hạn nghiêm trọng (đen). Tác vụ này chạy nền, quản trị viên không phải kích hoạt thủ công.

---

## 7. Quản lý mẫu phản hồi

<!-- Truy vết SRS: FR-II-NEW-02 · srs-fr-02-hoi-dap.md -->

### Việc này để làm gì
Tạo các đoạn văn mẫu để cán bộ trả lời hỏi đáp nhanh hơn. Mẫu được phân theo phạm vi: dùng chung toàn quốc, riêng cho một Bộ/Ngành, hoặc riêng cho một Sở Tư pháp.

### Vào màn hình bằng cách nào
1. **Quản trị hệ thống** → **Cấu hình hệ thống** → **Mẫu phản hồi**.

### Các bước thực hiện

📷 **[ẢNH-QTHT-IINEW02]** Danh sách mẫu phản hồi, mỗi mẫu có nhãn màu thể hiện phạm vi.

#### Thêm mẫu mới
1. Bấm **Thêm mẫu**.
2. Điền:
   - **Tên mẫu** (bắt buộc).
   - **Lĩnh vực pháp luật** (bắt buộc, chọn từ hộp chọn).
   - **Nội dung** (bắt buộc, tối đa 5000 ký tự).
   - **Mô tả** (tuỳ chọn).
   - **Từ khoá** (tuỳ chọn, giúp tìm nhanh).
3. **Phạm vi áp dụng** được phần mềm tự đặt theo cấp của người tạo:
   - Quản trị viên hoặc cán bộ Trung ương tạo → mẫu dùng chung toàn quốc.
   - Cán bộ Bộ/Ngành tạo → mẫu chỉ Bộ/Ngành đó dùng.
   - Cán bộ Sở Tư pháp tạo → mẫu chỉ Sở đó dùng.
4. Bấm **Lưu**.

#### Sửa mẫu
- Bấm **Sửa**, chỉnh nội dung. Riêng **Phạm vi áp dụng** không sửa được sau khi đã tạo.

#### Xoá mẫu
- Bấm **Xoá**, xác nhận.

### Sau khi hoàn tất
- Mẫu mới xuất hiện trong hộp chọn xổ xuống của cán bộ khi soạn phản hồi cho doanh nghiệp.
- Mỗi cán bộ chỉ thấy các mẫu thuộc phạm vi của họ: dùng chung toàn quốc + mẫu riêng của đơn vị mình.

### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Tên mẫu là bắt buộc | Bỏ trống tên | Nhập tên |
| Nội dung mẫu là bắt buộc | Bỏ trống nội dung | Nhập nội dung |
| Phạm vi áp dụng không thể thay đổi sau khi tạo | Cố sửa phạm vi | Tạo mẫu mới với phạm vi đúng, xoá mẫu cũ |
| Bạn chỉ được sửa mẫu thuộc đơn vị mình | Sửa mẫu của đơn vị khác | Liên hệ đơn vị chủ mẫu |

---

## 8. Quản lý tài khoản, vai trò, phân quyền

<!-- Truy vết SRS: UC111 (Loại TK), UC112 (Vai trò), UC113 (Tài khoản), UC114 (Phân quyền dữ liệu), UC115 (Phân quyền chức năng) · srs-fr-10-quan-tri.md -->

Phần này gồm 5 chức năng liên quan đến tài khoản — làm theo thứ tự dưới đây khi cấu hình lần đầu.

### 8.1 Loại tài khoản (UC111)

#### Việc này để làm gì
Loại tài khoản là phân nhóm cao nhất, ví dụ: Cán bộ nghiệp vụ, Cán bộ phê duyệt, Tư vấn viên, Doanh nghiệp, Người hỗ trợ, Quản trị hệ thống. Đã có sẵn khi cài đặt, ít khi cần thêm.

#### Vào màn hình
**Quản trị hệ thống** → **Tài khoản và phân quyền** → **Loại tài khoản**.

📷 **[ẢNH-QTHT-UC111]** Danh sách các loại tài khoản trong hệ thống.

Thao tác Thêm/Sửa/Xoá như mục 4 (danh mục dùng chung).

---

### 8.2 Vai trò (UC112)

<!-- Truy vết SRS: UC112 · FR-VIII-14 · SCR-VIII-02 -->

#### Việc này để làm gì
Vai trò là tập hợp các quyền chức năng. Một tài khoản có thể được gán một hoặc nhiều vai trò. Ví dụ: vai trò "Cán bộ nghiệp vụ hỏi đáp" có quyền tạo, sửa, gửi duyệt hỏi đáp.

#### Vào màn hình
**Quản trị hệ thống** → **Tài khoản và phân quyền** → **Vai trò**.

📷 **[ẢNH-QTHT-UC112]** Trang quản lý vai trò có danh sách bên trái và chi tiết quyền bên phải.

#### Thêm vai trò mới
1. Bấm **Thêm vai trò**.
2. Nhập **Tên vai trò** và **Mô tả**.
3. Bấm **Lưu**.

#### Gán quyền cho vai trò
1. Chọn vai trò trong danh sách.
2. Chuyển sang thẻ **Quyền chức năng** ở khung bên phải.
3. Tích các ô tương ứng với chức năng được phép (ví dụ: "Xem hỏi đáp", "Tạo hỏi đáp", "Gửi duyệt", "Công khai").
4. Bấm **Lưu**.

> Có thể sao chép vai trò có sẵn rồi điều chỉnh, thay vì tạo lại từ đầu.

#### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Tên vai trò đã tồn tại | Trùng tên | Đổi tên hoặc sửa vai trò cũ |
| Không thể xoá vai trò đang gán cho N tài khoản | Vai trò có tài khoản đang sử dụng | Gỡ vai trò khỏi các tài khoản trước, rồi xoá |

---

### 8.3 Tài khoản người dùng (UC113)

<!-- Truy vết SRS: UC113 · FR-VIII-15 · SCR-VIII-03 -->

#### Việc này để làm gì
Tạo, sửa, khoá, mở khoá, đặt lại mật khẩu tài khoản cho cán bộ nội bộ.

> **Lưu ý:** doanh nghiệp tự đăng ký tài khoản qua trang đăng ký công khai, quản trị viên không phải tạo tay. Tài khoản tư vấn viên, chuyên gia, người hỗ trợ thì được tạo qua mục 9.

#### Vào màn hình
**Quản trị hệ thống** → **Tài khoản và phân quyền** → **Tài khoản người dùng**.

📷 **[ẢNH-QTHT-UC113]** Danh sách tài khoản với bộ lọc theo đơn vị và vai trò.

#### Tạo tài khoản mới
1. Bấm **Thêm tài khoản**.
2. Nhập:
   - **Họ và tên** (bắt buộc).
   - **Tên đăng nhập** (bắt buộc, 4–50 ký tự, duy nhất trên toàn hệ thống).
   - **Thư điện tử** (bắt buộc, duy nhất).
   - **Số điện thoại** (tuỳ chọn).
   - **Đơn vị** (bắt buộc — chọn từ cây đơn vị).
   - **Loại tài khoản** (bắt buộc).
   - **Vai trò** (bắt buộc — chọn một hoặc nhiều).
3. Bấm **Lưu**.

Tài khoản tạo ra ở tình trạng **Chờ kích hoạt**. Phần mềm tự gửi thư đến địa chỉ thư điện tử kèm liên kết đặt mật khẩu. Sau khi người dùng đặt mật khẩu, tài khoản chuyển sang **Đang hoạt động**.

#### Khoá / Mở khoá tài khoản
- Trong danh sách, bấm công tắc **Trạng thái** trên hàng tài khoản → chuyển **Tạm khoá** ↔ **Đang hoạt động**.
- Tài khoản bị tạm khoá không đăng nhập được nhưng dữ liệu liên quan vẫn giữ nguyên.

#### Đặt lại mật khẩu cho người khác
- Mở chi tiết tài khoản → bấm **Gửi liên kết đặt lại mật khẩu**.
- Phần mềm gửi thư đến địa chỉ thư của người dùng, họ tự đặt mật khẩu mới.

#### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Tên đăng nhập đã tồn tại | Trùng | Đổi tên đăng nhập |
| Thư điện tử đã được sử dụng | Trùng | Dùng thư khác |
| Bạn không có quyền tạo tài khoản cho đơn vị này | Đơn vị nằm ngoài phạm vi quyền | Liên hệ quản trị viên cấp cao hơn |

---

### 8.4 Phân quyền truy cập dữ liệu theo đơn vị (UC114)

<!-- Truy vết SRS: UC114 · FR-VIII-16 · SCR-VIII-05 -->

#### Việc này để làm gì
Quy định một tài khoản được nhìn thấy dữ liệu của đơn vị nào. Mặc định:
- Cán bộ Trung ương: thấy toàn quốc.
- Cán bộ Bộ/Ngành: thấy dữ liệu của chính Bộ/Ngành mình.
- Cán bộ Sở Tư pháp: thấy dữ liệu của chính Sở mình.
- Ngang cấp không thấy nhau (ví dụ Sở Hà Nội không thấy dữ liệu Sở Hồ Chí Minh).

Trong trường hợp đặc biệt (luân chuyển, tăng cường tạm thời), quản trị viên có thể mở thêm phạm vi cho một tài khoản.

#### Vào màn hình
**Quản trị hệ thống** → **Tài khoản và phân quyền** → **Phạm vi dữ liệu**.

📷 **[ẢNH-QTHT-UC114]** Trang gán phạm vi dữ liệu cho tài khoản.

#### Các bước
1. Tìm tài khoản theo tên/đơn vị.
2. Mở chi tiết tài khoản.
3. Chuyển sang thẻ **Phạm vi dữ liệu**.
4. Bấm **Thêm phạm vi**, chọn đơn vị (có thể chọn nhiều cấp con).
5. Đặt thời hạn áp dụng (tuỳ chọn — để trống là vĩnh viễn).
6. Bấm **Lưu**.

### 8.5 Phân quyền chức năng (UC115)

<!-- Truy vết SRS: UC115 · FR-VIII-17 · SCR-VIII-04 -->

#### Việc này để làm gì
Quản lý chi tiết các quyền chức năng có trong hệ thống và gán chúng cho từng vai trò. Thông thường đã được cài sẵn, quản trị viên ít phải đụng đến.

#### Vào màn hình
**Quản trị hệ thống** → **Tài khoản và phân quyền** → **Quyền chức năng**.

📷 **[ẢNH-QTHT-UC115]** Cây quyền chức năng theo nhóm chức năng (Hỏi đáp, Đào tạo, Vụ việc, …).

Quyền được tổ chức theo cây: mỗi nhóm chức năng có một số quyền con (xem, tạo, sửa, xoá, gửi duyệt, công khai…). Sau khi điều chỉnh, vào lại mục 8.2 để tích các quyền tương ứng cho từng vai trò.

> Hầu hết các quyền đã được nạp sẵn khi cài đặt. Quản trị viên thường chỉ cần thao tác ở mục 8.2 (gán quyền cho vai trò).

---

## 9. Quản lý người hỗ trợ pháp lý cấp toàn hệ thống

<!-- Truy vết SRS: FR-IV-NHT-01 · srs-fr-04-chuyen-gia-tvv.md -->

### Việc này để làm gì
Tạo tài khoản cho Người hỗ trợ pháp lý (NHT) — là cán bộ thuộc các Tổ chức hỗ trợ pháp lý doanh nghiệp dưới Sở Tư pháp, được giao hỗ trợ doanh nghiệp xử lý hỏi đáp, vụ việc.

Quản trị viên có thể tạo NHT cho bất kỳ đơn vị nào. Cán bộ nghiệp vụ thì chỉ tạo được NHT trong đơn vị mình.

### Vào màn hình
**Quản trị hệ thống** → **Mạng lưới tư vấn** → **Người hỗ trợ pháp lý**.

### Các bước thực hiện

📷 **[ẢNH-QTHT-NHT]** Trang quản lý người hỗ trợ pháp lý.

#### Tạo người hỗ trợ mới
1. Bấm **Thêm người hỗ trợ**.
2. Nhập:
   - **Họ và tên** (bắt buộc, tối đa 200 ký tự).
   - **Thư điện tử** (bắt buộc, duy nhất).
   - **Tên đăng nhập** (bắt buộc, 4–50 ký tự, duy nhất).
   - **Đơn vị công tác** (bắt buộc — Quản trị viên chọn tự do; Cán bộ nghiệp vụ thì mặc định là đơn vị mình).
   - **Lĩnh vực chuyên môn** (bắt buộc — chọn ít nhất 1).
3. Bấm **Lưu**.

#### Sau khi hoàn tất
- Người hỗ trợ được tạo ở tình trạng **Chờ kích hoạt**.
- Phần mềm gửi thư mời kèm liên kết đặt mật khẩu lần đầu (liên kết này không hết hạn — phù hợp với người không phải lúc nào cũng kiểm tra thư ngay).
- Sau khi người dùng đặt mật khẩu, tài khoản và hồ sơ NHT đều chuyển sang **Đang hoạt động**. Lúc này, NHT bắt đầu xuất hiện trong danh sách phân công hỗ trợ vụ việc cho cán bộ nghiệp vụ.

#### Sửa hồ sơ NHT
- Mở chi tiết NHT → cập nhật họ tên, lĩnh vực chuyên môn → bấm **Lưu**.
- Không sửa được tên đăng nhập, thư điện tử, đơn vị sau khi đã tạo.

#### Tạm dừng / vô hiệu hoá
- Bấm **Tạm dừng** trên hàng NHT.
- Nếu NHT đang còn vụ việc chưa hoàn thành, phần mềm chặn: phải phân công lại các vụ đó cho NHT khác trước.

### Lỗi thường gặp

| Hiển thị trên màn hình | Nguyên nhân | Cách xử lý |
|---|---|---|
| Thư điện tử hoặc tên đăng nhập đã được sử dụng | Trùng | Đổi giá trị khác |
| Vui lòng chọn ít nhất 1 lĩnh vực chuyên môn | Bỏ trống | Tích chọn ít nhất 1 lĩnh vực |
| Người hỗ trợ đang được phân công N vụ việc, vui lòng phân công lại trước khi vô hiệu hoá | Còn việc đang xử lý | Phân công lại các vụ việc đó cho người khác |

---

## 10. Câu hỏi thường gặp

**Hỏi: Tôi muốn tạo một danh mục mới chưa có sẵn (ngoài 16 danh mục liệt kê) thì sao?**
Trả lời: Phần mềm chỉ có 16 nhóm danh mục cố định. Nếu cần thêm danh mục mới (ví dụ "loại giấy tờ đặc biệt"), liên hệ bộ phận kỹ thuật.

**Hỏi: Khoá tài khoản và Vô hiệu hoá tài khoản khác gì nhau?**
Trả lời:
- **Tạm khoá**: tài khoản không đăng nhập được nhưng vẫn còn trong hệ thống. Có thể mở khoá lại sau.
- **Vô hiệu hoá**: tài khoản bị đánh dấu xoá, không hiện trong danh sách thông thường. Dữ liệu vẫn lưu để tra cứu.

**Hỏi: Tôi quên mật khẩu tài khoản quản trị của mình thì làm sao?**
Trả lời: Dùng chức năng **Quên mật khẩu** ở trang đăng nhập. Nếu cả thư điện tử cũng mất quyền truy cập, liên hệ một quản trị viên khác (nên có ít nhất 2 tài khoản quản trị) để họ đặt lại giúp.

**Hỏi: Tôi sửa cấu hình thời hạn xử lý giữa lúc đang có nhiều hồ sơ dở dang, có ảnh hưởng các hồ sơ đó không?**
Trả lời: Không. Hồ sơ đang xử lý giữ nguyên hạn tính theo cấu hình lúc nó được tiếp nhận. Chỉ hồ sơ mới sau lúc sửa mới áp dụng cấu hình mới.

**Hỏi: Tôi xoá nhầm một mục danh mục thì có khôi phục được không?**
Trả lời: Phần mềm chỉ đánh dấu xoá chứ không xoá thật. Liên hệ bộ phận kỹ thuật để khôi phục nếu cần.

**Hỏi: Hệ thống có ghi nhật ký các thao tác quản trị không?**
Trả lời: Có. Mọi thao tác Thêm/Sửa/Xoá/Khoá/Mở khoá đều được lưu trong **Nhật ký hệ thống** với người làm, thời gian, hành động, giá trị cũ và giá trị mới.

**Hỏi: Tôi có thể đăng nhập bằng VNeID không?**
Trả lời: Không. Cán bộ nội bộ (bao gồm quản trị viên) bắt buộc dùng tên đăng nhập + mật khẩu + mã xác thực qua thư điện tử. VNeID chỉ áp dụng cho doanh nghiệp, tư vấn viên, chuyên gia và người hỗ trợ.

---

> **Lưu ý cho người soạn:** mỗi mục `📷 [ẢNH-QTHT-…]` là chỗ trống chờ ảnh chụp màn hình thật. Mỗi ID = 1 ảnh chung của màn hình tương ứng.
