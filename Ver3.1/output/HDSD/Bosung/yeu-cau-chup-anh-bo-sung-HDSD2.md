# Yêu cầu chụp ảnh bổ sung cho Tài liệu Hướng dẫn sử dụng

**Ngày phát hành:** 2026-05-13
**Người gửi:** Ban phân tích nghiệp vụ (BA) — Dự án Phần mềm Hỗ trợ pháp lý cho doanh nghiệp.
**Người nhận:** Đội kiểm thử (tester).
**Mục đích:** Sau lần đối soát giữa bộ ảnh đã chụp trước đó với bản Hướng dẫn sử dụng (HDSD) chính thức, đã xác định 44 ảnh cần bổ sung. Tài liệu này liệt kê đầy đủ từng ảnh, vai trò đăng nhập, đường truy cập màn hình, nội dung cần thấy trong ảnh và tên tệp kỳ vọng.

> **Cập nhật 2026-05-13 — UC16 bỏ khỏi danh sách chụp:** Sau khi BA deep review SRS FR-II-07, đã xác định ảnh `ẢNH-CBNV-UC16` ở bộ tester cũ thực ra **đã đúng đặc tả** (nút "Gửi phản hồi" + dropdown "Chọn mẫu phản hồi" khớp SRS). Lỗi nằm ở bản HDSD final — đã sửa text trực tiếp khớp SRS, không cần tester chụp lại. Tổng số ảnh giảm từ 45 xuống 44.

---

## 1. Tóm tắt khối lượng

| Nhóm | Số ảnh | Mô tả |
|---|---|---|
| **A. Chụp lại** | 10 | Ảnh đã có trong bộ trước nhưng nội dung/UI không khớp Hướng dẫn sử dụng. Một số phụ thuộc đội phát triển sửa giao diện trước khi chụp được. |
| **B. Chụp mới** | 34 | Hướng dẫn sử dụng đã có chỗ chờ ảnh nhưng bộ trước chưa chụp. |
| **Tổng** | **44** | |

Sau khi nhận đủ 44 ảnh, bản Hướng dẫn sử dụng đạt 121/121 vị trí ảnh (đầy đủ — gồm 77 ảnh tái sử dụng + 44 ảnh tester sẽ bổ sung).

---

## 2. Quy ước chung khi chụp

### 2.1 Định dạng tệp
- Đuôi: `.png` (ưu tiên) hoặc `.jpg` chất lượng cao.
- Dung lượng: tối đa **2 MB** mỗi tệp.
- Kích thước trình duyệt khi chụp: **1440 × 900 pixel** trở lên (mở rộng cửa sổ trình duyệt hết cỡ, không zoom).
- Tỷ lệ: chụp **toàn bộ vùng nội dung** liên quan; không cắt phần header/menu nếu nội dung cần thấy ở đó.

### 2.2 Tên tệp
- Đặt tên đúng mã định danh ảnh ghi trong tài liệu này, đuôi `.png`.
- Ví dụ: ảnh có mã `ẢNH-CBNV-UC81` → tên tệp `ẢNH-CBNV-UC81.png`.
- Không thêm hậu tố `_v2`, `_final`, `_chinhsua`. Nếu chụp lại nhiều lần, ghi đè tệp cũ.

### 2.3 Nội dung trong ảnh
- **Phải có dữ liệu thật, không để rỗng**: bảng phải có ít nhất 2-3 dòng; biểu mẫu phải điền sẵn dữ liệu mẫu; biểu đồ phải có số liệu.
- **Không hiển thị thông tin nhạy cảm thật**: dùng tài khoản test (`...@htpldn.test` hoặc `...demo`). Không dùng dữ liệu sản xuất.
- **Không có popup không liên quan**: tắt thông báo trình duyệt, banner cookie, panel debug DevTools.
- **Không che cursor**: di chuột ra ngoài vùng chụp trước khi chụp (trừ trường hợp cần minh hoạ tooltip).

### 2.4 Vai trò và tài khoản test
Sử dụng tài khoản test tương ứng (đề nghị xin danh sách tài khoản test từ đội phát triển nếu chưa có):

| Vai trò | Tài khoản gợi ý | Ghi chú |
|---|---|---|
| Cán bộ Nghiệp vụ | `CB_NV_DP_01` | Cấp đơn vị Sở Tư pháp |
| Cán bộ Phê duyệt | `CB_PD_DP_01` | Cùng đơn vị với CB NV để duyệt được |
| Quản trị Hệ thống | `QTHT_01` | Cấp Trung ương |
| Người hỗ trợ pháp lý | `NHT_DP_01` | Trực thuộc đơn vị |
| Tư vấn viên | `TVV_AG_01` | Đăng nhập VNeID Cá nhân |
| Chuyên gia tư vấn | `CG_AG_01` | Đăng nhập VNeID Cá nhân |
| Doanh nghiệp | `DN_TEST_01` | Đăng nhập VNeID Tổ chức hoặc mã số thuế |

### 2.5 Bàn giao
- Đặt tất cả ảnh vào **1 thư mục** trên ổ đĩa chia sẻ hoặc nén `.zip`.
- Trong thư mục có file `README.txt` liệt kê tệp đã chụp + tệp còn thiếu (nếu có).
- Trường hợp một số ảnh không chụp được (chức năng chưa triển khai, lỗi truy cập…) phải báo lại để BA biết.

---

## 3. Phần A — Chụp lại 10 ảnh

Một số ảnh trong nhóm này **phụ thuộc đội phát triển sửa giao diện trước**. Đã đánh dấu rõ ở từng mục. Tester chờ thông báo "đã sửa" rồi mới chụp các ảnh này.

### 3.1 `ẢNH-DN-UC81` — Hồ sơ doanh nghiệp (xem chi tiết)

- **Vai trò đăng nhập:** Doanh nghiệp.
- **Đường truy cập:** Đăng nhập → menu trái → **Hồ sơ doanh nghiệp**.
- **Màn hình cần thấy:** **Trang xem chi tiết** với **4 thẻ (tab)**: Thông tin cơ bản / Hồ sơ pháp lý / Lịch sử hỗ trợ / Hồ sơ chi trả. Mở mặc định thẻ Thông tin cơ bản.
- **Lý do chụp lại:** Ảnh cũ chụp nhầm sang **form chỉnh sửa** (4 khối: Thông tin liên hệ / Người đại diện / Lao động & tài chính / Lĩnh vực kinh doanh) — không phải trang xem 4 thẻ.
- **Phụ thuộc dev:** Không, có thể chụp ngay.

### 3.2 `ẢNH-DN-UC52` — Doanh nghiệp gửi yêu cầu hỗ trợ pháp lý

- **Vai trò đăng nhập:** Doanh nghiệp.
- **Đường truy cập:** Menu trái → **Quản lý vụ việc hỗ trợ pháp lý** → nút **Gửi yêu cầu hỗ trợ pháp lý**.
- **Màn hình cần thấy:** Biểu mẫu DN tự gửi yêu cầu, chỉ có: Tiêu đề / Nội dung / Lĩnh vực pháp luật / Loại hình hỗ trợ / Vướng mắc / Khu vực tải tệp + nút **Gửi**. **KHÔNG có khối Thông tin tiếp nhận** (đó là form của cán bộ).
- **Lý do chụp lại:** Ảnh cũ chụp nhầm form "Thêm mới Hồ sơ Vụ việc" của cán bộ nghiệp vụ (có khối tìm doanh nghiệp + thông tin tiếp nhận + nút "Lưu & Tiếp nhận").
- **Phụ thuộc dev:** Không.

### 3.3 `ẢNH-CBNV-UC81` — Chi tiết hồ sơ doanh nghiệp (góc nhìn cán bộ)

- **Vai trò đăng nhập:** Cán bộ Nghiệp vụ.
- **Đường truy cập:** Menu trái → **Quản lý doanh nghiệp được hỗ trợ** → bảng danh sách → bấm vào **một dòng** để mở chi tiết.
- **Màn hình cần thấy:** Trang **chi tiết** một doanh nghiệp với **4 thẻ**: Thông tin cơ bản / Hồ sơ pháp lý / Lịch sử hỗ trợ / **Hồ sơ chi trả**. Theo SRS FR-V.III-01 (srs-fr-07 mục §FR-V.III-01), Cán bộ Nghiệp vụ xem đủ 4 thẻ này; góc nhìn doanh nghiệp có thêm thẻ thứ 5 "Đăng ký đào tạo của tôi".
- **Lý do chụp lại:** Ảnh cũ là **bảng danh sách** doanh nghiệp, không phải trang chi tiết. Đồng thời ghi chú trước đây ghi "3 thẻ (không có Hồ sơ chi trả)" — đã sửa theo SRS (4 thẻ).
- **Phụ thuộc dev:** Không.

### 3.4 `ẢNH-CBNV-UC166` — Lập báo cáo kết quả thực hiện chương trình

- **Vai trò đăng nhập:** Cán bộ Nghiệp vụ.
- **Đường truy cập:** Menu trái → **Quản lý chương trình hỗ trợ pháp lý doanh nghiệp** → mở 1 chương trình → thẻ **Đợt báo cáo** → bấm vào một đợt báo cáo → nút **Lập báo cáo**.
- **Màn hình cần thấy:** Biểu mẫu **điền số liệu kết quả** với các trường: số doanh nghiệp được hỗ trợ / số vụ việc xử lý / tổng chi phí / kết quả đạt được / khó khăn / khuyến nghị.
- **Lý do chụp lại:** Ảnh cũ chụp nhầm modal "Tạo đợt báo cáo mới" (đó là chức năng quản lý đợt báo cáo, không phải lập báo cáo kết quả).
- **Phụ thuộc dev:** Không.

### 3.5 `ẢNH-CBNV-UC160` — Chi tiết Chương trình HTPLDN (cán bộ nghiệp vụ)

- **Vai trò đăng nhập:** Cán bộ Nghiệp vụ.
- **Đường truy cập:** Menu trái → **Quản lý chương trình hỗ trợ pháp lý doanh nghiệp** → bấm vào một chương trình (ví dụ CT-{ngày}-{số}).
- **Màn hình cần thấy:** Trang chi tiết với **đúng 2 thẻ (tab)**: Thông tin + Đợt báo cáo. Thẻ Thông tin chứa form chương trình + biểu mẫu + nút Phê duyệt/Công bố/Kích hoạt. Thẻ Đợt báo cáo chứa bảng đợt báo cáo + nút Tạo đợt mới.
- **Lý do chụp lại:** Ảnh cũ chụp UI có **3 tab** (thêm tab "Tài liệu"). Đội phát triển sẽ xoá tab "Tài liệu" để khớp đặc tả phần mềm.
- **Phụ thuộc dev:** **Có** — đợi đội phát triển xoá tab "Tài liệu" khỏi giao diện. BA sẽ thông báo khi dev xong.

### 3.6 `ẢNH-CBPD-UC163` — Chi tiết Chương trình HTPLDN (cán bộ phê duyệt)

- **Vai trò đăng nhập:** Cán bộ Phê duyệt.
- **Đường truy cập:** Menu trái → **Quản lý chương trình hỗ trợ pháp lý doanh nghiệp** → tab Chờ phê duyệt → bấm vào một chương trình.
- **Màn hình cần thấy:** Trang chi tiết với **2 thẻ** (Thông tin + Đợt báo cáo) + nút **Phê duyệt** (xanh) + **Từ chối** (đỏ) ở header.
- **Lý do chụp lại:** Cùng lý do với mục 3.6 — UI sẽ xoá tab "Tài liệu".
- **Phụ thuộc dev:** **Có** — đợi xác nhận từ BA.

### 3.7 `ẢNH-TVCG-UC121` — Trang đăng nhập (tư vấn viên / chuyên gia)

- **Vai trò đăng nhập:** chưa đăng nhập (chỉ chụp trang đăng nhập).
- **Đường truy cập:** Mở trang đăng nhập của phần mềm.
- **Màn hình cần thấy:** Trang đăng nhập có **nút "Đăng nhập bằng VNeID"** (1 nút chung, không tách Cá nhân/Tổ chức). Khi bấm sẽ chuyển sang trang VNeID để chọn loại tài khoản.
- **Lý do chụp lại:** Ảnh cũ chụp nhầm trang đăng nhập doanh nghiệp (có ô Tên đăng nhập/Mật khẩu). Cần chụp đúng trang đăng nhập chung cho tư vấn viên/chuyên gia.
- **Phụ thuộc dev:** Không.

### 3.8 `ẢNH-TVCG-UC48-TVV` — Lịch sử hỗ trợ của tư vấn viên

- **Vai trò đăng nhập:** Tư vấn viên (đăng nhập bằng VNeID Cá nhân).
- **Đường truy cập:** Menu trái → **Hồ sơ của tôi** → thẻ **Lịch sử hỗ trợ**.
- **Màn hình cần thấy:** Bảng có cột: Mã vụ việc / Doanh nghiệp / Lĩnh vực / Tình trạng / **Điểm đánh giá** (sao). Có ít nhất 2-3 dòng dữ liệu mẫu.
- **Lý do chụp lại:** Ảnh cũ chụp trang Quản lý vụ việc HTPL rỗng (chia sẻ chung với ảnh UC60-TVV) — không phải thẻ Lịch sử hỗ trợ.
- **Phụ thuộc dev:** Không.

### 3.9 `ẢNH-TVCG-UC60-TVV` — Vụ việc chờ tư vấn viên xác nhận

- **Vai trò đăng nhập:** Tư vấn viên.
- **Đường truy cập:** Đăng nhập → có thông báo "Vụ việc mới được phân công" → bấm vào → mở chi tiết vụ việc đang ở trạng thái Chờ xác nhận.
- **Màn hình cần thấy:** Trang chi tiết vụ việc với header có **2 nút**: **Chấp nhận** (xanh) + **Từ chối** (đỏ).
- **Lý do chụp lại:** Ảnh cũ trùng ảnh UC48-TVV (cùng trang danh sách rỗng).
- **Phụ thuộc dev:** Không.

### 3.10 `ẢNH-TVCG-UC65-TVV` — Cập nhật kết quả vụ việc

- **Vai trò đăng nhập:** Tư vấn viên.
- **Đường truy cập:** Mở chi tiết một vụ việc đang xử lý → mục **Kết quả Hỗ trợ** → bấm **Cập nhật kết quả**.
- **Màn hình cần thấy:** Hộp thoại "Cập nhật kết quả" có **3 trường**: Nội dung kết quả (bắt buộc) + **Vùng tải tệp tài liệu** (đính kèm văn bản tư vấn, báo cáo) + Ghi chú (tuỳ chọn). Có 2 nút: **Lưu nháp** + **Gửi cán bộ**.
- **Lý do chụp lại:** Ảnh cũ thiếu vùng tải tệp và có trường "Kết luận" (trường này thuộc màn cán bộ nghiệp vụ, không thuộc màn của tư vấn viên). Đội phát triển sẽ sửa giao diện.
- **Phụ thuộc dev:** **Có** — đợi đội phát triển bổ sung vùng tải tệp + đổi tên nút thành "Gửi cán bộ".

---

## 4. Phần B — Chụp mới 34 ảnh

### 4.1 Hướng dẫn tổng quan (6 ảnh — tiền tố `ẢNH-CHUNG-`)

Đây là các ảnh dùng chung cho tất cả người dùng, không phụ thuộc vai trò.

#### `ẢNH-CHUNG-LOGIN-NB` — Đăng nhập cán bộ nội bộ
- **Vai trò:** Chưa đăng nhập.
- **Đường truy cập:** Mở phần mềm trên trình duyệt.
- **Màn hình:** Trang đăng nhập có **2 ô Tên đăng nhập / Mật khẩu** + nút **Đăng nhập** (không hiển thị nút VNeID).
- **Ghi chú:** Đây là trang dành cho cán bộ nội bộ (Quản trị Hệ thống / Cán bộ Nghiệp vụ / Cán bộ Phê duyệt / Người hỗ trợ pháp lý). Nếu phần mềm dùng cùng 1 trang đăng nhập chung, chụp chế độ ẩn nút VNeID.

#### `ẢNH-CHUNG-LOGIN-VNEID` — Đăng nhập VNeID
- **Vai trò:** Chưa đăng nhập.
- **Đường truy cập:** Mở trang đăng nhập (dành cho tư vấn viên / chuyên gia / doanh nghiệp).
- **Màn hình:** Trang có **nút "Đăng nhập bằng VNeID"** (1 nút chung); khi bấm chuyển sang trang VNeID chính thức để chọn loại tài khoản Cá nhân/Tổ chức.

#### `ẢNH-CHUNG-LOGOUT` — Đăng xuất
- **Vai trò:** Đã đăng nhập (vai trò bất kỳ).
- **Đường truy cập:** Bấm vào tên/avatar ở **góc trên bên phải**.
- **Màn hình:** Dropdown menu cá nhân đang mở, có mục **Đăng xuất**.

#### `ẢNH-CHUNG-VIII26` — Đặt lại mật khẩu
- **Vai trò:** Chưa đăng nhập.
- **Đường truy cập:** Trang đăng nhập → bấm **Quên mật khẩu** → nhập email → mở liên kết trong email → trang đặt lại mật khẩu.
- **Màn hình:** Trang "Đặt lại mật khẩu" có 2 ô **Mật khẩu mới** / **Xác nhận mật khẩu** + nút **Lưu**.

#### `ẢNH-CHUNG-LAYOUT` — Bố cục chung phần mềm
- **Vai trò:** Đã đăng nhập (ưu tiên Cán bộ Nghiệp vụ).
- **Đường truy cập:** Vào trang **Tổng quan** sau khi đăng nhập.
- **Màn hình:** Chụp **toàn màn hình** sao cho thấy đủ **6 vùng** đồng thời: Logo (góc trên trái) / Thanh menu trái / Vùng nội dung / Thanh đường dẫn (breadcrumb) / Chuông thông báo (góc trên phải) / Menu cá nhân (góc trên phải).

#### `ẢNH-CHUNG-THONGBAO` — Hộp thông báo
- **Vai trò:** Đã đăng nhập, có ít nhất 3-5 thông báo chưa đọc.
- **Đường truy cập:** Bấm vào **chuông thông báo** ở góc trên bên phải.
- **Màn hình:** Dropdown danh sách thông báo đang mở, có **số đỏ chưa đọc** trên chuông và **3-5 thông báo mẫu** trong dropdown.

---

### 4.2 Doanh nghiệp (9 ảnh — tiền tố `ẢNH-DN-`)

Đăng nhập bằng tài khoản doanh nghiệp test.

#### `ẢNH-DN-X203` — Tư vấn nhanh (gửi câu hỏi)
- **Đường truy cập:** Menu trái → **Tư vấn nhanh** → thẻ gửi câu hỏi.
- **Màn hình:** Ô nhập câu hỏi (đã gõ vài chữ mẫu) + radio chọn kênh **Tư vấn nhanh** / **Tư vấn thủ công** + nút **Gửi**.

#### `ẢNH-DN-X204` — Tra cứu câu hỏi đã có
- **Đường truy cập:** Menu trái → **Tư vấn nhanh** → thẻ **Tra cứu câu hỏi**.
- **Màn hình:** Ô tìm kiếm (đã nhập từ khoá mẫu) + danh sách kết quả có ít nhất 3 câu hỏi đã trả lời.

#### `ẢNH-DN-UC23` — Đăng ký tham dự khoá học
- **Đường truy cập:** Menu **Đào tạo, tập huấn** → mở chi tiết một khoá học → bấm **Đăng ký tham dự**.
- **Màn hình:** Hộp thoại đăng ký có biểu mẫu nhập thông tin người học (họ tên, đơn vị, email, điện thoại, ghi chú) + nút **Thêm người** + nút **Gửi**.

#### `ẢNH-DN-UC22` — Danh sách đăng ký đào tạo của tôi
- **Đường truy cập:** Menu **Đào tạo, tập huấn** → thẻ **Đăng ký của tôi**.
- **Màn hình:** Bảng có cột Họ tên người đăng ký / Khoá học / Ngày đăng ký / **Tình trạng** (mỗi trạng thái Chờ duyệt / Đã duyệt / Từ chối phải có ít nhất 1 dòng để minh hoạ đủ 3 trạng thái).

#### `ẢNH-DN-VINEW02` — Vụ việc ở trạng thái Yêu cầu bổ sung
- **Đường truy cập:** Mở danh sách vụ việc → mở 1 vụ việc đang ở trạng thái **Yêu cầu bổ sung** (cán bộ đã yêu cầu doanh nghiệp bổ sung).
- **Màn hình:** Trang chi tiết vụ việc, header có nút **Bổ sung hồ sơ**; vùng nội dung hiển thị yêu cầu bổ sung của cán bộ.

#### `ẢNH-DN-UC67` — Hộp đánh giá vụ việc
- **Đường truy cập:** Mở vụ việc đã hoàn thành → bấm nút **Đánh giá**.
- **Màn hình:** Hộp thoại với **3 thanh điểm sao** (Chất lượng tư vấn / Thái độ / Thời gian xử lý) + ô nhận xét + nút **Gửi**.

#### `ẢNH-DN-UC74` — Gửi đề nghị hỗ trợ chi phí (Cổng Dịch vụ công)
- **Vai trò:** Doanh nghiệp đăng nhập **Cổng Dịch vụ công Quốc gia**.
- **Màn hình:** Biểu mẫu gửi đề nghị có **ô nội dung** + **vùng tải tệp** + nút **Gửi**.
- **Lưu ý:** Đây là màn của Cổng DVCQG, không phải phần mềm nội bộ. Nếu chưa truy cập được, đề nghị báo lại BA.

#### `ẢNH-DN-VII14` — Hồ sơ chi phí ở trạng thái Yêu cầu bổ sung
- **Đường truy cập:** Menu **Chi trả chi phí** → mở 1 hồ sơ ở trạng thái **Yêu cầu bổ sung**.
- **Màn hình:** Trang chi tiết hồ sơ chi phí, header có nút **Bổ sung hồ sơ**.

#### `ẢNH-DN-UC47` — Đánh giá tư vấn viên
- **Đường truy cập:** Mở hồ sơ một tư vấn viên đã hỗ trợ doanh nghiệp → thẻ **Đánh giá** → bấm **Thêm đánh giá**.
- **Màn hình:** Hộp **Thêm đánh giá** có **3 hàng sao** + ô nhận xét + nút **Gửi**.

---

### 4.3 Cán bộ Nghiệp vụ (9 ảnh — tiền tố `ẢNH-CBNV-`)

Đăng nhập bằng tài khoản cán bộ nghiệp vụ test.

#### `ẢNH-CBNV-UC42` — Cập nhật năng lực tư vấn viên
- **Đường truy cập:** Mạng lưới Tư vấn viên → mở chi tiết một tư vấn viên đang hoạt động → thẻ **Năng lực** → bấm **Sửa năng lực**.
- **Màn hình:** Hộp thoại cập nhật **Lĩnh vực chuyên môn** (đa lựa chọn) + **Chứng chỉ** (danh sách) + **Mô tả năng lực** + nút **Lưu**.

#### `ẢNH-CBNV-UC47` — Hộp đánh giá tư vấn viên
- **Đường truy cập:** Mở chi tiết một tư vấn viên → thẻ **Đánh giá** → bấm **Thêm đánh giá**.
- **Màn hình:** Modal có **3 hàng sao** (Chuyên môn / Thái độ / Đúng hạn) + ô nhận xét (tối đa 5000 ký tự) + nút **Lưu**.

#### `ẢNH-CBNV-TCTV` — Quản lý tổ chức tư vấn
- **Đường truy cập:** Mạng lưới Tư vấn viên → thẻ **Tổ chức tư vấn**.
- **Màn hình:** Bảng danh sách tổ chức tư vấn có cột Tên / Địa chỉ / Loại (công ty luật / văn phòng luật sư / trung tâm) / Lĩnh vực / Trạng thái + nút **Thêm tổ chức**. Có ít nhất 3-5 dòng dữ liệu mẫu.

#### `ẢNH-CBNV-UC65` — Cập nhật kết quả vụ việc (vai trò người được phân công)
- **Vai trò:** Người được phân công xử lý vụ việc — **Tư vấn viên / Chuyên gia / Người hỗ trợ pháp lý** (không phải Cán bộ Nghiệp vụ chính). Theo SRS FR-V.I-15 (srs-fr-05).
- **Đường truy cập:** Menu Vụ việc → mở 1 vụ việc đang xử lý mà tài khoản hiện tại được phân công → mục **Kết quả Hỗ trợ** → bấm **Cập nhật kết quả**.
- **Màn hình:** Modal "Cập nhật kết quả" có 3 trường: **Nội dung kết quả** (bắt buộc) / **Tệp đính kèm** (tùy chọn — văn bản tư vấn, báo cáo) / **Ghi chú** (tùy chọn). 2 nút: **Hủy** + **Xác nhận** (hoặc "Lưu" / "Gửi cán bộ" tùy terminology nội bộ).
- **Lưu ý:** Nút **Trình phê duyệt** ở header trang vụ việc thuộc UC61 (chức năng Cán bộ Nghiệp vụ), KHÔNG nằm trong ảnh UC65. Không có nút "Đề xuất hoàn thành" hay "Yêu cầu DN bổ sung" — 2 chức năng này không thuộc UC65 theo SRS.
- **Mã ảnh:** Giữ nguyên `ẢNH-CBNV-UC65` theo placeholder ở HDSD final (dù vai trò là người được phân công); BA cân nhắc đổi prefix sang `ẢNH-TVV-UC65` ở đợt rà soát tiếp.

#### `ẢNH-CBNV-UC73` — Trang Hồ sơ Đề nghị Hỗ trợ Chi phí (view lọc trạng thái thanh toán)
- **Vai trò:** Cán bộ Nghiệp vụ.
- **Đường truy cập:** Menu **Chi trả chi phí** → trang **Hồ sơ Đề nghị Hỗ trợ Chi phí** (cùng trang với UC69, không phải tab riêng) → áp filter trạng thái từ **Đang thẩm định** trở đi.
- **Màn hình:** Bảng danh sách hồ sơ chi phí với các trạng thái thuộc SM-CHITRA: **Đang thẩm định / Chờ phê duyệt / Phê duyệt / Đã thanh toán / Yêu cầu bổ sung / Từ chối**. Có ít nhất 3-5 dòng dữ liệu, ưu tiên có dòng ở nhiều trạng thái khác nhau.
- **Lưu ý:** Theo SRS FR-V.II-06 (srs-fr-06), UC73 là VIEW LỌC của trang chung "Hồ sơ Đề nghị Hỗ trợ Chi phí" (cùng SCR-V.II-01, cùng entity HO_SO_CHI_TRA), filter trạng thái ≥ DANG_THAM_DINH. KHÔNG phải tab riêng "Hồ sơ thanh toán". Trạng thái "Chờ thanh toán / Đã chuyển / Hoàn thành" KHÔNG có trong SRS.

#### `ẢNH-CBNV-UC76` — Trang thẩm định hồ sơ chi phí
- **Đường truy cập:** Menu Chi trả chi phí → mở 1 hồ sơ ở trạng thái **Chờ thẩm định**.
- **Màn hình:** Trang có 3 vùng: **Tóm tắt hồ sơ** / **Ý kiến thẩm định** (ô nhập) / **Đề xuất mức hỗ trợ** (số tiền).

#### `ẢNH-CBNV-UC98` — Tải lên biểu mẫu hàng loạt
- **Đường truy cập:** Menu **Thư viện biểu mẫu** → nút **Tải lên hàng loạt**.
- **Màn hình:** Hộp thoại có **dropdown chọn thư mục đích** + **vùng kéo thả tệp** + dòng cảnh báo "Tối đa 50 tệp mỗi lần" + nút **Bắt đầu**.

#### `ẢNH-CBNV-UC152` — Tư liệu pháp lý của vụ việc **(phụ thuộc dev impl)**
- **Trạng thái:** Tester báo route 404 với tài khoản CB NV ĐP (kiểm tra 2026-05-14) — chức năng UC152 chưa được triển khai trên giao diện dù SRS FR-X.1-06 (srs-fr-12) yêu cầu **Must** (entity TU_LIEU_PHAP_LY_VV đã có trong ERD 3.4.3.56). **Dev cần impl trước khi tester chụp.**
- **Đường truy cập (sau khi impl):** Mở 1 vụ việc **tư vấn chuyên sâu** → thẻ **Tư liệu pháp lý**.
- **Màn hình (sau khi impl):** Bảng danh sách tư liệu có cột Loại (văn bản / án lệ / tham khảo) / Tên / Nguồn / Ngày bổ sung + nút **Thêm tư liệu**. Có ít nhất 3-5 dòng dữ liệu mẫu.
- **Phụ thuộc dev:** **Có** — đợi dev impl CRUD UC152 + BA thông báo.

#### `ẢNH-CBNV-UC159` — Quản lý hợp đồng tư vấn từ chi tiết vụ việc
- **Đường truy cập:** Mở 1 vụ việc đã phân công tư vấn viên → thẻ **Hợp đồng tư vấn**.
- **Màn hình:** Danh sách hợp đồng có cột Mã / Giá trị / Thời hạn / Trạng thái + nút **Thêm hợp đồng**.

---

### 4.4 Quản trị Hệ thống (3 ảnh — tiền tố `ẢNH-QTHT-`)

Đăng nhập bằng tài khoản Quản trị Hệ thống test.

#### `ẢNH-QTHT-VIII26` — Đặt lại mật khẩu
- **Lưu ý:** Có thể dùng chung ảnh `ẢNH-CHUNG-VIII26` ở mục 4.1 nếu giao diện giống nhau. Nếu giống, gửi 1 ảnh đặt tên cho cả 2 chỗ là `ẢNH-CHUNG-VIII26.png` và `ẢNH-QTHT-VIII26.png`.

#### `ẢNH-QTHT-UC114` — Gán phạm vi dữ liệu cho vai trò
- **Đường truy cập:** Menu **Quản trị hệ thống** → **Phân quyền** → **Gán phạm vi dữ liệu**.
- **Màn hình:** Trang có **hộp chọn vai trò** ở trên + **cây đơn vị có ô đánh dấu (checkbox tree)** ở dưới.

#### `ẢNH-QTHT-UC115` — Cây quyền chức năng theo nhóm
- **Đường truy cập:** Mở chi tiết một vai trò → thẻ **Quyền chức năng**.
- **Màn hình:** Cây quyền theo nhóm chức năng: Hỏi đáp / Đào tạo / Vụ việc / Chi phí / Đánh giá / Biểu mẫu / Tư vấn / Chương trình HTPLDN / Hệ thống.

---

### 4.5 Tư vấn viên và Chuyên gia (7 ảnh — tiền tố `ẢNH-TVCG-`)

#### `ẢNH-TVCG-UC123` — Liên kết VNeID Cá nhân
- **Vai trò:** Tư vấn viên hoặc Chuyên gia (đăng nhập bằng tên đăng nhập + mật khẩu).
- **Đường truy cập:** Menu cá nhân (góc trên phải) → **Tài khoản của tôi**.
- **Màn hình:** Trang "Tài khoản của tôi" có khối **Liên kết VNeID** + nút **Đồng bộ với VNeID Cá nhân**.

#### `ẢNH-TVCG-UC43-TVV` — Hồ sơ tư vấn viên
- **Vai trò:** Tư vấn viên.
- **Đường truy cập:** Menu trái → **Hồ sơ của tôi**.
- **Màn hình:** Trang có **4 thẻ**: Thông tin / Năng lực / Lịch sử hỗ trợ / Đánh giá. **Không có nút Sửa** (tư vấn viên chỉ xem).

#### `ẢNH-TVCG-UC159-TVV` — Danh sách hợp đồng tư vấn (TVV)
- **Vai trò:** Tư vấn viên.
- **Đường truy cập:** Menu trái → **Hợp đồng tư vấn của tôi**.
- **Màn hình:** Bảng có cột Mã hợp đồng / Vụ việc / Doanh nghiệp / Giá trị / Thời hạn / Trạng thái. Tư vấn viên chỉ thấy các hợp đồng mình là một bên (ít nhất 2-3 dòng dữ liệu).

#### `ẢNH-TVCG-UC43-CG` — Hồ sơ chuyên gia
- **Vai trò:** Chuyên gia tư vấn.
- **Đường truy cập:** Menu trái → **Hồ sơ của tôi**.
- **Màn hình:** Trang có **4 thẻ** tương tự tư vấn viên (Thông tin / Năng lực / Lịch sử hỗ trợ / Đánh giá).

#### `ẢNH-TVCG-UC48-CG` — Lịch sử tư vấn chuyên sâu của chuyên gia
- **Vai trò:** Chuyên gia.
- **Đường truy cập:** Hồ sơ của tôi → thẻ **Lịch sử hỗ trợ**.
- **Màn hình:** Bảng có cột Mã yêu cầu / Tiêu đề / Doanh nghiệp / Lĩnh vực / Tình trạng / Điểm đánh giá. Có ít nhất 2-3 dòng dữ liệu.

#### `ẢNH-TVCG-UC147-XACNHAN-CG` — Yêu cầu tư vấn chuyên sâu chờ chuyên gia xác nhận
- **Vai trò:** Chuyên gia.
- **Đường truy cập:** Mở thông báo "Yêu cầu tư vấn mới được phân công" → mở chi tiết yêu cầu ở trạng thái **Chờ xác nhận**.
- **Màn hình:** Trang chi tiết yêu cầu, header có **2 nút Chấp nhận + Từ chối**.

#### `ẢNH-TVCG-UC147-HOANTHANH-CG` — Yêu cầu tư vấn chuyên sâu có nút Hoàn thành
- **Vai trò:** Chuyên gia.
- **Đường truy cập:** Mở 1 yêu cầu tư vấn chuyên sâu đang xử lý.
- **Màn hình:** Trang chi tiết với form điền nội dung tư vấn chuyên sâu + nút **Hoàn thành tư vấn** ở header.

---

## 5. Thứ tự thực hiện đề nghị

Để tester không phải chờ đội phát triển ở các ảnh không phụ thuộc, đề nghị thực hiện theo 3 đợt:

### Đợt 1 — Chụp ngay (không phụ thuộc dev) — 7 ảnh phần A + 33 ảnh phần B = 40 ảnh
- Phần A: mục 3.1, 3.2, 3.3, 3.4, 3.7, 3.8, 3.9 (7 ảnh).
- Phần B: 33 ảnh ở mục 4 (loại trừ `ẢNH-CBNV-UC152` — đợt 4).

### Đợt 2 — Sau khi dev xoá tab "Tài liệu" trong chi tiết Chương trình HTPLDN — 2 ảnh
- Mục 3.5 (`ẢNH-CBNV-UC160`) + mục 3.6 (`ẢNH-CBPD-UC163`).

### Đợt 3 — Sau khi dev bổ sung vùng tải tệp + đổi tên nút cho màn Cập nhật kết quả — 1 ảnh
- Mục 3.10 (`ẢNH-TVCG-UC65-TVV`).

### Đợt 4 — Sau khi dev impl chức năng Tư liệu pháp lý vụ việc (UC152, FR-X.1-06) — 1 ảnh
- `ẢNH-CBNV-UC152` (phần B, mục 4.3).

**Tổng 4 đợt: 40 + 2 + 1 + 1 = 44 ảnh.**

BA sẽ thông báo qua kênh liên lạc khi đợt 2 và đợt 3 sẵn sàng.

---

## 6. Liên hệ khi có thắc mắc

- **Vướng tài khoản test:** liên hệ Quản trị Hệ thống dự án.
- **Vướng quy trình nghiệp vụ / không hiểu màn cần chụp:** liên hệ BA gửi tài liệu này.
- **Vướng giao diện không khớp đặc tả:** ghi lại + báo BA, không chụp ép (chờ dev sửa).

---

## Phụ lục — Bảng tổng hợp tên tệp kỳ vọng

Sau khi hoàn tất, thư mục gửi cho BA phải có đầy đủ 44 tệp sau (tên đúng định dạng):

**Phần A (10 tệp):**
```
ẢNH-DN-UC81.png
ẢNH-DN-UC52.png
ẢNH-CBNV-UC81.png
ẢNH-CBNV-UC166.png
ẢNH-CBNV-UC160.png
ẢNH-CBPD-UC163.png
ẢNH-TVCG-UC121.png
ẢNH-TVCG-UC48-TVV.png
ẢNH-TVCG-UC60-TVV.png
ẢNH-TVCG-UC65-TVV.png
```

**Phần B (34 tệp):**
```
# Hướng dẫn chung (6 tệp)
ẢNH-CHUNG-LOGIN-NB.png
ẢNH-CHUNG-LOGIN-VNEID.png
ẢNH-CHUNG-LOGOUT.png
ẢNH-CHUNG-VIII26.png
ẢNH-CHUNG-LAYOUT.png
ẢNH-CHUNG-THONGBAO.png

# Doanh nghiệp (9 tệp)
ẢNH-DN-X203.png
ẢNH-DN-X204.png
ẢNH-DN-UC23.png
ẢNH-DN-UC22.png
ẢNH-DN-VINEW02.png
ẢNH-DN-UC67.png
ẢNH-DN-UC74.png
ẢNH-DN-VII14.png
ẢNH-DN-UC47.png

# Cán bộ Nghiệp vụ (9 tệp)
ẢNH-CBNV-UC42.png
ẢNH-CBNV-UC47.png
ẢNH-CBNV-TCTV.png
ẢNH-CBNV-UC65.png
ẢNH-CBNV-UC73.png
ẢNH-CBNV-UC76.png
ẢNH-CBNV-UC98.png
ẢNH-CBNV-UC152.png
ẢNH-CBNV-UC159.png

# Quản trị Hệ thống (3 tệp)
ẢNH-QTHT-VIII26.png
ẢNH-QTHT-UC114.png
ẢNH-QTHT-UC115.png

# Tư vấn viên và Chuyên gia (7 tệp)
ẢNH-TVCG-UC123.png
ẢNH-TVCG-UC43-TVV.png
ẢNH-TVCG-UC159-TVV.png
ẢNH-TVCG-UC43-CG.png
ẢNH-TVCG-UC48-CG.png
ẢNH-TVCG-UC147-XACNHAN-CG.png
ẢNH-TVCG-UC147-HOANTHANH-CG.png
```

**Tổng:** 44 tệp.
