Chào bạn, để bạn dễ dàng thực hiện test hoặc chạy full luồng thực tế trên phần mềm, mình đã cập nhật lại **Sơ đồ Trình tự tạo dữ liệu (Chronological Data Creation Flow)** và gắn trực tiếp thông tin **Account (Vai trò)** cần sử dụng tại mỗi bước dựa trên Ma trận phân quyền 1 và các quy trình nghiệp vụ 2, 3\.  
Lưu ý quan trọng: **Doanh nghiệp (DN)** không đăng nhập vào hệ thống quản trị (CMS) mà tương tác qua Cổng PLQG / DVC 4, 5\. Do đó, dữ liệu của DN trong CMS sẽ do Cán bộ hoặc Hệ thống tự tạo.

### SƠ ĐỒ TRÌNH TỰ TẠO DỮ LIỆU (CÓ GẮN ACCOUNT)

\[BƯỚC 1: DỮ LIỆU NỀN TẢNG\]   
  1\. Danh mục dùng chung ─────── (Dùng Account: QTHT)  
  2\. Tài khoản & Vai trò ─────── (Dùng Account: QTHT)  
  3\. Cấu hình hệ thống (SLA) ─── (Dùng Account: QTHT)  
           │  
           ▼  
\[BƯỚC 2: DỮ LIỆU CHỦ \- MASTER DATA\]  
  4\. Tạo profile Doanh nghiệp ── (Dùng Account: CB NV tạo trên CMS, hoặc hệ thống tự tạo khi DN gửi từ Cổng)  
  5\. Mạng lưới Tư vấn viên ───── (Dùng Account: NHT/TVV tự đăng ký ngoài Cổng \-\> CB NV Thẩm định \-\> CB PD Phê duyệt)  
           │  
           ▼  
\[BƯỚC 3: DỮ LIỆU GIAO DỊCH CỐT LÕI\]  
  6a. Vụ việc HTPL ───────────── (Dùng Account: DN nộp từ Cổng/DVC \-\> CB NV Tiếp nhận & Phân công \-\> NHT Xử lý \-\> CB NV Trình \-\> CB PD Duyệt)  
  6b. Hỏi đáp Pháp lý ────────── (Dùng Account: DN nộp từ Cổng \-\> CB NV Trả lời & Trình \-\> CB PD Duyệt)  
  6c. Đào tạo, Tập huấn ──────── (Dùng Account: CB NV Tạo khóa học \-\> CB PD Duyệt \-\> DN/NHT Đăng ký học \-\> CB NV Nhập điểm)  
           │  
           ▼  
\[BƯỚC 4: DỮ LIỆU HẬU KỲ & LIÊN KẾT\]  
  7a. Hợp đồng tư vấn ────────── (Dùng Account: CB NV tạo & liên kết với Vụ việc)  
  7b. Chi trả chi phí ────────── (Dùng Account: DN nộp từ DVC \-\> CB NV Đánh giá & Thẩm định \-\> CB PD Phê duyệt)  
  7c. Đánh giá hiệu quả ──────── (Dùng Account: CB NV Tạo đợt & Chấm điểm \-\> CB PD Phê duyệt)  
  7d. Kho Tư vấn nhanh ───────── (Dùng Account: Hệ thống tự động đẩy từ Hỏi đáp (6b) sang, hoặc CB NV nhập tay & CB PD duyệt)  
           │  
           ▼  
\[BƯỚC 5: DỮ LIỆU ĐẦU RA\]  
  8\. Báo cáo CT HTPLDN ───────── (Dùng Account: CB NV lập báo cáo \-\> CB PD duyệt \-\> CB NV ĐP/BN gửi \-\> CB NV TW tổng hợp)  
  9\. Xem Dashboard & Báo cáo ─── (Dùng Account: CB NV, CB PD xem số liệu)

### CHI TIẾT CÁC BƯỚC VÀ ACCOUNT CẦN DÙNG ĐỂ TEST FULL LUỒNG:

**Bước 1: Khởi tạo Nền tảng**

* **Account sử dụng:** Quản trị hệ thống (QTHT)  
* **Thao tác:**  
* Vào menu Danh mục: Tạo Cơ quan/Đơn vị (TW, BN, ĐP), Lĩnh vực pháp lý, Loại hình doanh nghiệp, Tổ chức tư vấn 6-9.  
* Vào menu Tài khoản: Tạo các account test cho Cán bộ nghiệp vụ (CB NV), Cán bộ phê duyệt (CB PD) ở các cấp 10\.  
* Vào menu Cấu hình: Thiết lập SLA ngày xử lý 11\.

**Bước 2: Khởi tạo Đối tượng tham gia**

* **Account sử dụng:** Cán bộ nghiệp vụ (CB NV) và Tư vấn viên (TVV) / Người hỗ trợ (NHT)  
* **Thao tác:**  
* **CB NV** vào menu Doanh nghiệp: Bấm "Thêm mới" một vài DN có MST hợp lệ để làm data 12\.  
* **NHT/TVV** (đứng ở trang ngoài): Đăng ký tham gia mạng lưới 13\.  
* **CB NV**: Đăng nhập CMS \-\> Thẩm định hồ sơ TVV \-\> Bấm "Trình duyệt" 14\.  
* **CB PD**: Đăng nhập CMS \-\> Phê duyệt hồ sơ TVV (lúc này TVV mới có trạng thái "Đang hoạt động" để làm việc) 15\.

**Bước 3: Chạy luồng Giao dịch (Test Case: Vụ việc HTPL)**

* **Account sử dụng:** Đổi qua lại giữa Hệ thống ngoài/DN, CB NV, NHT/TVV, CB PD.  
* **Thao tác:**  
* **DN / DVC (Hệ thống):** Bắn API hoặc nộp hồ sơ yêu cầu vụ việc vào hệ thống 16, 17\.  
* **CB NV:** Tiếp nhận hồ sơ \-\> Kiểm tra đạt \-\> Phân công cho TVV đã duyệt ở Bước 2 18-20.  
* **TVV (được phân công):** Đăng nhập \-\> Xác nhận làm \-\> Nhập kết quả tư vấn \-\> Hoàn thành 21, 22\.  
* **CB NV:** Ghi nhận kết quả cuối cùng \-\> Bấm "Trình phê duyệt" 23\.  
* **CB PD:** Bấm "Phê duyệt" để Vụ việc chuyển sang trạng thái **Hoàn thành** 24\. *(Bắt buộc phải xong luồng này mới đi tiếp được Bước 4\)*.

**Bước 4: Chạy luồng Hậu kỳ**

* **Account sử dụng:** CB NV và CB PD  
* **Thao tác:**  
* **CB NV** tạo **Hợp đồng tư vấn**: Chọn Bên B là TVV ở Bước 2, bấm "Liên kết vụ việc" để kéo cái Vụ việc vừa hoàn thành ở Bước 3 vào 25, 26\. *(Luồng này không cần CB PD duyệt)*.  
* **DN / DVC (Hệ thống):** Đẩy hồ sơ đề nghị thanh toán chi phí vào phần mềm 27\.  
* **CB NV:** Tiếp nhận hồ sơ chi trả \-\> Chấm điểm bộ tiêu chí \-\> Thẩm định số tiền \-\> Bấm "Trình phê duyệt" 28-30.  
* **CB PD:** Phê duyệt hồ sơ chi trả 31\.  
* **CB NV:** Vào chức năng Đánh giá hiệu quả \-\> Chọn cái Vụ việc đã hoàn thành ở Bước 3 ra để chấm điểm 32-34.

**Bước 5: Thống kê & Báo cáo**

* **Account sử dụng:** CB NV và CB PD  
* **Thao tác:**  
* Đăng nhập bằng account CB NV ĐP (Địa phương): Tạo đợt báo cáo \-\> Lập báo cáo 21a/21b \-\> Trình CB PD ĐP duyệt \-\> Bấm "Gửi lên TW" 35-37.  
* Đăng nhập bằng account CB NV TW (Trung ương): Vào menu tổng hợp \-\> Chọn các báo cáo từ ĐP gửi lên \-\> Bấm "Tổng hợp" ra báo cáo toàn quốc 38\.  
* Cuối cùng, dùng tài khoản CB NV hoặc CB PD mở Dashboard để xem biểu đồ tự động vẽ từ các số liệu vừa tạo 39, 40\.

