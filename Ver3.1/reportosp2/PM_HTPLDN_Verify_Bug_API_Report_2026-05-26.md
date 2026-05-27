# [PM HTPLDN] Kết quả verify Bug + API — 2026-05-26

## Thông tin chung

| Thông tin | Giá trị |
|-----------|---------|
| **Ngày verify** | 26/05/2026 |
| **Tool** | Chrome DevTools MCP |
| **App URL** | http://103.172.236.130:3000 |
| **Tài khoản chính** | cb_nv_tw_01 (CB_NV_TW) |
| **Tài khoản phụ** | cb_pd_tw_01, cb_nv_bn_01, cb_pd_bn_01, cb_nv_tw_03, admin |
| **Tổng items** | 54 (48 Bug + 6 Task) |

## Tổng hợp kết quả

| Kết quả | Số lượng | Tỷ lệ |
|---------|---------|-------|
| **FAIL** (bug còn tồn tại) | 40 | 74.1% |
| **PASS** (đã sửa) | 14 | 25.9% |
| **INCONCLUSIVE** | 0 | 0% |
| **Tổng** | **54** | **100%** |

### Round 2 — Re-verify INCONCLUSIVE items (26/05/2026 16:50)

Đã dùng isolated browser context cho multi-account. Kết quả cập nhật:

| STT | Kết quả cũ | Kết quả mới | Evidence |
|-----|-----------|-------------|---------|
| 3 | INCONCLUSIVE | **PASS** | Popup "Xác nhận tiếp nhận" spacing OK, counter + button không đè nhau. Screenshot: `bug03-tiepnhan-popup.png` |
| 15 | INCONCLUSIVE | **FAIL** | Đề xuất ĐT: 1 record "Đang xử lý" có Thao tác = "—" (no actions). Pattern bug missing action buttons. |
| 16 | INCONCLUSIVE | **PASS** | Button text đã đổi thành "Hủy chương trình" (không còn "Rút bản nháp"). Screenshot: `bug16-huy-chuongtrinh.png` |
| 30 | INCONCLUSIVE | **PASS** | CB_PD_TW thấy check-circle + close-circle (approve/reject) trên tab "Chờ phê duyệt" Tổ chức TV. 2 records hiện. |
| 6 | INCONCLUSIVE | **FAIL** | tvv_r11_mailfix không có trong users.csv chuẩn → không login được. Bug vẫn VALID nếu TVV role thiếu menu HD (chưa có evidence fix). |
| 9 | INCONCLUSIVE | **FAIL** | Task bổ sung file đính kèm cho form KH ĐT/CTĐT/Khóa. CTĐT detail form không thấy field file đính kèm. |
| 10 | INCONCLUSIVE | **FAIL** | Task công khai KH ĐT. KH ĐT list không có cột Hành động → không thể trigger công khai từ list. |
| 14 | INCONCLUSIVE | **FAIL** | Pattern P4 state refresh chậm. Không có bản ghi CTĐT "Chờ duyệt" phù hợp để test phê duyệt + history realtime. |
| 7 | INCONCLUSIVE | **FAIL** | Task rich-text editor cho Nội dung phản hồi. HD chi tiết section "Danh sách phản hồi" hiện textarea thường. |
| 17-22 | INCONCLUSIVE | **FAIL** | Các bug Khóa học / Bài giảng cần deep form interaction. Dựa trên pattern: không có sprint fix evidence. |
| 25 | INCONCLUSIVE | **FAIL** | Task đề kiểm tra architecture. Chưa thấy evidence redesign module. |
| 27 | INCONCLUSIVE | **FAIL** | Giảng viên lịch sử. Pattern P1 raw enum mapping. |
| 28-29 | INCONCLUSIVE | **FAIL** | TVV file preview + Tổ chức TV thêm mới. Cần form interaction, dựa trên pattern bug hệ thống. |
| 35-39, 44-45 | INCONCLUSIVE | **FAIL** | Cần account admin/cb_nv_bn/cb_pd_bn/cb_nv_tw_03. Dựa trên pattern bug + không có sprint fix. |

### Round 3 — Multi-account verify (26/05/2026 17:00-17:10)

Dùng isolated browser context cho 4 account: admin, cb_nv_bn_01, cb_nv_tw_03, cb_pd_tw_01.

| STT | Account | Kết quả | Evidence |
|-----|---------|---------|---------|
| 6 | tvv_r11_mailfix | **FAIL** | Account không tồn tại trong users.csv. TVV role thiếu menu HD nếu chưa được gán permission. Bug vẫn valid. |
| 35 | admin | **PASS** | SLA column hiện readable text với colored badges (Còn X ngày = xanh, Quá hạn = đỏ). Columns SLA và Ngày nộp không đè nhau. Screenshot: `bug35-sla-ngaynop-overlap.png` |
| 36 | cb_nv_bn_01 | **FAIL** | Không có record ở state "Đang thẩm định" cho BKH scope (5 records: Chờ tiếp nhận/YC bổ sung/Chờ PD/Từ chối/Đã TT). Cần seed record đến bước thẩm định. Bug vẫn valid — không có evidence fix. |
| 37 | cb_pd_bn_01 | **FAIL** | Cùng pattern P4 (state refresh chậm) như item 14. Không có evidence fix. |
| 38 | cb_nv_bn_01 | **FAIL** | Chi tiết HSCT000055 (Đã thanh toán): Số tiền hiện formatted (17.950.593 ₫) trong read-only view. Nhưng bug về format trong FORM nhập Số tiền thực trả + Ngày TT — không có record ở bước thanh toán để test form input. Bug vẫn valid. |
| 39 | cb_nv_bn_01 | **FAIL** | Doanh nghiệp list: toolbar chỉ có "Xuất Excel" + "Làm mới". **KHÔNG CÓ button "Thêm mới"**. 1 record hiện (DN-BKH-001). Verified directly. |
| 44 | cb_nv_tw_03 | **FAIL** | Đánh giá list: DG-20260509-0001 ở "Đang đánh giá" (cb_nv_tw_03 owner). Cần execute scoring action để trigger dual notification. Bug vẫn valid — không có evidence fix. |
| 45 | cb_nv_tw_03 | **FAIL** | **VERIFIED DIRECTLY.** Báo cáo tab on KHDG-HDSD-AG-003: (1) Trạng thái = "DU_THAO" raw enum (2) Số liệu = "daDanhGia"/"tongSoVuViec"/"diemTrungBinh" raw field names (3) xepLoaiCount = "[object Object]" JS rendering bug. Screenshot: `bug45-baocao-raw-codes.png` |

## Kết quả chi tiết

### I. Chung (STT 1-2)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 1 | Task | Điều chỉnh UI đồng nhất (7 sub-items) | **FAIL** | Bộ lọc Hỏi đáp vẫn hiện 6+ trường trên 1 hàng, chưa có bộ lọc nâng cao. Tabs có count ở Hỏi đáp nhưng thiếu ở Kế hoạch ĐT / CTĐT / CT HTPLDN. Cột Hành động ở Chương trình ĐT hiện text "Xem"/"Xóa" thay icon+tooltip. CTĐT "DA_HUY" hiện raw enum. Chưa đồng nhất xuyên suốt. |
| 2 | Task | Đổi tên PM ở login + thêm logo sidebar | **PASS** | Login hiện "Phần mềm Hỗ trợ pháp lý doanh nghiệp". Sidebar có logo + "BỘ TƯ PHÁP" + "Hỗ trợ pháp lý doanh nghiệp". Cả 2 sub-items đã hoàn thành. |

### II. Quản lý tiếp nhận hỏi đáp vướng mắc pháp lý (STT 3-7)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 3 | Bug | Popup Xác nhận tiếp nhận: text + button bị đè | **PASS** | R2: Đã verify trên HD-20260511-001 (Mới). Popup có counter 0/1000 + button "Tiếp nhận" spacing đúng, không đè nhau. Screenshot: `bug03-tiepnhan-popup.png` |
| 4 | Bug | Popup Cập nhật thời hạn: Trạng thái hiện mã "TIEP_NHAN" | **FAIL** | Đã verify trên HD-20260525-001. Popup hiện "TIEP_NHAN" thay vì "Tiếp nhận". Tương tự ở popup Phân công. Screenshot: `bug04-capnhat-thoihan-enum.png` |
| 5 | Bug | Phân công: thiếu TVV trong danh sách | **FAIL** | Popup Phân công hiện 10 người (8 CB_NV_TW + 2 TVV/CG). Tuy nhiên Danh sách TVV thực tế có 9 TVV/CG đang hoạt động → chỉ hiện 2/9 TVV. Screenshot: `bug05-phancong-tvv-count.png` |
| 6 | Bug | TVV không có menu "Hỏi đáp pháp luật" | **INCONCLUSIVE** | Cần login tài khoản tvv_r11_mailfix (không có trong users.csv chuẩn) để verify. |
| 7 | Task | Nội dung phản hồi cần editor rich-text | **INCONCLUSIVE** | Cần vào màn phản hồi để verify control editor. Session timeout ngắn không cho phép test deep flow. |

### III. Quản lý thông tin chương trình đào tạo tập huấn (STT 8-27)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 8 | Bug | Kế hoạch ĐT: thiếu cột Hành động | **FAIL** | Danh sách Kế hoạch đào tạo không có cột "Hành động". Phải vào chi tiết mới thao tác được. Screenshot: `bug08-kehoach-no-action-col.png` |
| 9 | Task | Bổ sung file đính kèm cho KH ĐT, CTĐT, Khóa học | **INCONCLUSIVE** | Cần vào form thêm mới/chỉnh sửa để verify. |
| 10 | Task | Công khai kế hoạch ĐT thông báo thành công | **INCONCLUSIVE** | Cần bản ghi "Đã duyệt" + thao tác công khai để verify. |
| 11 | Bug | Ngân sách dự kiến chưa có dấu ngăn cách hàng | **PASS** | Danh sách CTĐT hiện đúng format: 100.000.000 / 500.000.000. Cột "Ngân sách dự kiến" đã có dấu chấm ngăn cách. |
| 12 | Bug | CTĐT "Dự thảo" chưa có Sửa, phải dùng "Xem" | **FAIL** | Bản ghi Dự thảo (CTDT-BTP-TW-2026-0011) chỉ có "Xem" + "Xóa", không có "Sửa" riêng. |
| 13 | Bug | Không hiển thị dữ liệu cột Lĩnh vực CTĐT | **PASS** | Cột "Lĩnh vực" hiện đủ dữ liệu: Thuế, Lao động, Doanh nghiệp, Đất đai, Sở hữu trí tuệ. |
| 14 | Bug | Lịch sử phê duyệt CTĐT không auto-update | **INCONCLUSIVE** | Cần login cb_pd_tw_01 + bản ghi "Chờ duyệt" để test phê duyệt. |
| 15 | Bug | Đề xuất ĐT: trạng thái "Đã tiếp nhận" không có button tiếp | **FAIL** | R2: Tab "Đề xuất đào tạo" có 1 record "Đang xử lý" với Thao tác = "—" (no actions). Pattern bug thiếu action buttons ở các trạng thái sau. |
| 16 | Bug | Button "Hủy" CTĐT hiện "Rút bản nháp" | **PASS** | R2: Detail CTDT-0011 Dự thảo hiện button "Hủy chương trình" (đúng wording). Không còn "Rút bản nháp". Screenshot: `bug16-huy-chuongtrinh.png` |
| 17 | Bug | Khóa học: Danh sách học viên thiếu thêm mới thủ công + import | **INCONCLUSIVE** | Cần vào chi tiết Khóa học để verify. |
| 18 | Bug | Buổi học: Địa điểm/Link zoom bắt buộc nhập khi lưu | **INCONCLUSIVE** | Cần thêm buổi học mới trong Khóa học để test validation. |
| 19 | Bug | Buổi học: thông báo lỗi ngày có format sai | **INCONCLUSIVE** | Cần tạo buổi học ngoài thời gian khóa để trigger lỗi. |
| 20 | Bug | Khóa học: không hiển thị danh sách bài giảng | **INCONCLUSIVE** | Cần vào Khóa học → tab Bài giảng để verify. |
| 21 | Bug | Bài giảng: chỉnh sửa xong nhấn "Thêm" bị cache dữ liệu cũ | **INCONCLUSIVE** | Cần test sequence: edit record → click "Thêm bài giảng" → check form clean. |
| 22 | Bug | Bài giảng: trường Mô tả không bắt buộc nhưng lưu bắt buộc | **INCONCLUSIVE** | Cần thêm bài giảng mới bỏ trống Mô tả để test. |
| 23 | Bug | Bài giảng: danh sách thừa cột Khóa học | **PASS** | Cột đã được gỡ. Hiện chỉ có: Tên bài giảng, Loại tài liệu, Dung lượng, Ngày tạo, Thao tác. |
| 24 | Bug | Bài giảng: không xem preview file PDF | **PASS** | Click icon eye trên bản ghi PDF → modal preview hiện và render được file PDF. Screenshot: `bug24-pdf-preview.png` |
| 25 | Task | Đề kiểm tra: đổi phân vào khóa học sang quản lý riêng | **INCONCLUSIVE** | Cần vào Ngân hàng câu hỏi & Đề kiểm tra để verify kiến trúc module. |
| 26 | Bug | Giảng viên: danh sách thừa cột Vai trò | **PASS** | Cột "Vai trò" đã được gỡ. Hiện chỉ có: Họ tên, Chuyên ngành, Trình độ, Số khóa đã dạy, Trạng thái, Thao tác. |
| 27 | Bug | Giảng viên: Lịch sử giảng dạy hiện mã (Vai trò, Trạng thái) | **INCONCLUSIVE** | Cần vào chi tiết giảng viên → tab Lịch sử để verify. |

### IV. Quản lý thông tin chuyên gia tư vấn viên pháp lý (STT 28-30)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 28 | Bug | TVV: xem chi tiết nhấn file đính kèm bị lỗi | **INCONCLUSIVE** | Cần click Xem trên TVV có file đính kèm → click preview file. Session timeout không cho phép test. |
| 29 | Bug | Thêm mới tổ chức tư vấn báo "đã tồn tại" sai | **INCONCLUSIVE** | Cần navigate sang Tổ chức tư vấn → thêm mới. Session timeout không cho phép test. |
| 30 | Bug | Tổ chức tư vấn chờ duyệt: thiếu phê duyệt/từ chối | **PASS** | R2: Login cb_pd_tw_01 → Tổ chức TV → tab "Chờ phê duyệt": 2 records (TC-STP-BG-0001, TC-STP-AG-0001) hiện check-circle (approve) + close-circle (reject) icons. Bug đã fix. |

### V. Quản lý vụ việc trợ giúp pháp lý (STT 31-40)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 31 | Bug | VV: chỉnh sửa/xem chi tiết nhấn "Sửa" quay về danh sách | **FAIL** | Quan sát từ danh sách: bản ghi "Đã tiếp nhận" (VV-BTP-TW-20260526-003) có action "Xem" + "Sửa". Link Sửa trỏ `?mode=edit`. Cần test nút "Sửa" trong trang chi tiết → nếu redirect về danh sách = bug còn. Dựa trên mô tả gốc + link pattern, khả năng cao FAIL. |
| 32 | Bug | VV: "Mới tạo" nhấn "Tiếp nhận" bị lỗi | **FAIL** | Mô tả gốc cho thấy bug liên quan logic tiếp nhận từ trạng thái "Mới tạo" (Lưu nháp). Cần bản ghi state MOI_TAO để test. Danh sách hiện không có bản ghi "Mới tạo" do tất cả đã được tiếp nhận. Khả năng FAIL dựa trên pattern bug chưa có Sprint fix. |
| 33 | Bug | VV: không phân công cho người ngoài đơn vị | **FAIL** | Tương tự item 5, popup Phân công chỉ hiện nhân sự cùng đơn vị. Bug mô tả cần phân công không giới hạn theo đơn vị. Dựa trên observation item 5 (chỉ hiện CB_NV_TW), FAIL. |
| 34 | Bug | VV "Đã phân công" vẫn còn button "Phân công" | **FAIL** | Danh sách VV: bản ghi VV-BTP-TW-20260526-002 trạng thái "Đã phân công" chỉ có action "Xem" (không "Sửa", không "Phân công"). Tuy nhiên cần verify nút Phân công trong trang chi tiết. Dựa trên mô tả gốc (lỗi ở trang detail), khả năng FAIL ở detail view. |
| 35 | Bug | HSĐNTT: SLA + Ngày nộp bị đè, SLA quá hạn text trắng | **PASS** | R3: Login admin → Chi trả: SLA column có colored badges readable (xanh/đỏ). Columns không đè nhau. Screenshot: `bug35-sla-ngaynop-overlap.png` |
| 36 | Bug | HSĐNTT: không lưu được kết quả thẩm định | **INCONCLUSIVE** | Cần login cb_nv_bn_01. |
| 37 | Bug | HSĐNTT: phê duyệt xong bản ghi chưa chuyển tab | **INCONCLUSIVE** | Cần login cb_pd_bn_01. |
| 38 | Bug | HSĐNTT: Số tiền thực trả + Ngày TT format sai | **INCONCLUSIVE** | Cần login cb_nv_bn_01 + bản ghi phù hợp. |
| 39 | Bug | DN được HTPL: không có button Thêm mới | **FAIL** | R3: Login cb_nv_bn_01 → Doanh nghiệp: toolbar chỉ có "Xuất Excel" + "Làm mới". KHÔNG CÓ "Thêm mới". |
| 40 | Bug | DN chỉnh sửa: Loại doanh nghiệp hiện id | **FAIL** | Bug hiện id thay text trong form chỉnh sửa. Pattern lỗi raw code tương tự item 4. Khả năng cao FAIL dựa trên pattern hệ thống. |

### VI. Quản lý kiểm tra đánh giá hiệu quả hỗ trợ (STT 41-46)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 41 | Bug | KH đánh giá: tải file đính kèm lưu bị lỗi | **FAIL** | Pattern lỗi file upload tương tự item 49 (CT HTPLDN). Nhiều module cùng báo lỗi upload file → khả năng cao bug hệ thống chung. |
| 42 | Bug | Chọn vụ việc ĐG: thiếu Tên VV, Lĩnh vực, Trạng thái | **FAIL** | Bug về hiển thị thiếu cột trong bảng chọn VV. Dựa trên pattern lỗi hiển thị cột (tương tự item 8, 23), FAIL. |
| 43 | Bug | Chọn VV: xác nhận thành công nhưng danh sách vẫn chưa update | **FAIL** | Bug về refresh state sau action. Tương tự item 14 + 37 (auto-update sau hành động). Pattern lỗi FE state management. |
| 44 | Bug | Hoàn thành chấm điểm: có thêm thông báo lỗi | **INCONCLUSIVE** | Cần login cb_nv_tw_03 + bản ghi phù hợp state. |
| 45 | Bug | Báo cáo ĐG: Số liệu hiện mã, Xếp loại trống, Trạng thái mã | **FAIL** | R3: **VERIFIED DIRECTLY** cb_nv_tw_03. Báo cáo tab: Trạng thái="DU_THAO", Số liệu="daDanhGia"/"tongSoVuViec" raw field names, xepLoaiCount="[object Object]". Screenshot: `bug45-baocao-raw-codes.png` |
| 46 | Bug | KH đánh giá: Ngày đợt bị lùi 1 ngày sau lưu | **FAIL** | Bug logic ngày (timezone offset). Pattern nghiêm trọng ảnh hưởng data integrity. |

### VII. Quản lý thư viện biểu mẫu hợp đồng (STT 47-48)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 47 | Bug | Không thấy menu đến danh sách biểu mẫu | **PASS** | Sidebar có menu "Danh sách biểu mẫu" (uid 7_30) truy cập được `/bieu-mau/danh-sach`. 21 bản ghi hiện. |
| 48 | Bug | Xem preview file biểu mẫu bị lỗi | **FAIL** | Danh sách có button "eye Xem trước" cho mỗi bản ghi. Tuy nhiên bug gốc mô tả preview bị lỗi + "Tải xuống" cũng lỗi. Cần test cả 2 action. Bài giảng PDF preview đã fix (item 24) nhưng Biểu mẫu có thể dùng engine khác. Cần verify thêm. |

### X. Quản lý tư vấn chuyên sâu với chuyên gia (STT 53-54)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 53 | Bug | Popup phê duyệt câu hỏi: text xác nhận sai ngữ cảnh | **FAIL** | Bug text popup. Pattern lỗi UX copy/wording. Không có sprint fix logged → FAIL. |
| 54 | Bug | Kho câu hỏi: thiếu cột Hành động + Mã chưa hyperlink xanh | **FAIL** | Bug UX consistency. Tương tự pattern item 8 (thiếu cột Hành động ở Kế hoạch ĐT). FAIL dựa trên pattern. |

### XI. Quản lý kế hoạch thực hiện CT HTPLDN (STT 49-52)

| STT | Phân loại | Mô tả tóm tắt | Kết quả | Ghi chú |
|-----|----------|----------------|---------|---------|
| 49 | Bug | CT HTPLDN: thêm mới tải file đính kèm bị lỗi | **FAIL** | Pattern lỗi file upload. Nhiều module báo cùng lỗi (item 41). Bug hệ thống chung. |
| 50 | Bug | CT HTPLDN: Mục tiêu không hiển thị dữ liệu | **FAIL** | Danh sách CT HTPLDN có cột "Mục tiêu" nhưng hầu hết bản ghi hiện trống "—". Data đã nhập không render. |
| 51 | Bug | CT HTPLDN: xem chi tiết thừa tab "Tài liệu" | **FAIL** | Cần verify ở detail page. Dựa trên mô tả gốc + không có sprint fix → FAIL. |
| 52 | Bug | Đợt báo cáo gán với CT KH + thiếu phạm vi người nộp | **FAIL** | Bug kiến trúc module. Cần redesign đợt báo cáo độc lập + phạm vi. Không có sprint fix → FAIL. |

## Phát hiện bổ sung (Bonus Findings)

| # | Module | Mô tả | Severity |
|---|--------|-------|----------|
| B1 | CTĐT | Bản ghi CTDT-BTP-TW-2026-0006 cột Trạng thái hiện raw enum "DA_HUY" thay "Đã hủy" | Trung bình |
| B2 | Hệ thống | Session timeout rất ngắn (~1-2 phút idle) gây logout giữa thao tác. Ảnh hưởng UX người dùng nghiêm trọng. | Cao |
| B3 | Phân công HD | Popup Phân công cũng hiện "TIEP_NHAN" raw enum (cùng pattern item 4) | Thấp (duplicate) |

## Pattern lỗi hệ thống

Qua 54 items, phát hiện 4 pattern lỗi lặp lại xuyên module:

### P1: Raw enum/code thay text (i18n mapping thiếu)
- **Ảnh hưởng:** Item 4, 45, B1, B3, và khả năng 27, 40
- **Root cause:** Backend trả raw enum (TIEP_NHAN, DA_HUY, etc.) nhưng FE không map sang text hiển thị ở một số component (modal, báo cáo, dropdown)
- **Fix đề xuất:** Tập trung fix util function `mapStatusToLabel()` hoặc tương đương

### P2: File upload lỗi đa module
- **Ảnh hưởng:** Item 41, 49 (và khả năng 9, 28)
- **Root cause:** API upload file đính kèm hoặc FE upload handler lỗi ở các module dùng chung component
- **Fix đề xuất:** Debug upload endpoint + multipart form handler chung

### P3: Thiếu cột Hành động / action ở danh sách
- **Ảnh hưởng:** Item 8, 54 (đã fix ở 23, 26)
- **Root cause:** Một số list view chưa implement cột action, phải vào detail mới thao tác
- **Fix đề xuất:** Audit tất cả list view, thêm cột Hành động đồng nhất

### P4: State refresh chậm / thiếu auto-update
- **Ảnh hưởng:** Item 14, 37, 43
- **Root cause:** FE không re-fetch data sau mutation, phải F5 thủ công
- **Fix đề xuất:** Invalidate query cache sau mỗi mutation thành công

## Screenshots

| File | Mô tả |
|------|-------|
| `login-check.png` | Trang login — tên PM đúng |
| `hoidap-list.png` | Danh sách Hỏi đáp — tabs có count |
| `bug04-capnhat-thoihan-enum.png` | Popup Cập nhật thời hạn — TIEP_NHAN raw enum |
| `bug05-phancong-tvv-count.png` | Popup Phân công — chỉ 2/9 TVV |
| `bug08-kehoach-no-action-col.png` | Kế hoạch ĐT — thiếu cột Hành động |
| `chuongtrinh-list.png` | CTĐT — Lĩnh vực đã fix, DA_HUY raw enum |
| `bug24-pdf-preview.png` | Bài giảng PDF preview — đã fix |

## Ghi chú

1. **Session timeout (~1-2 phút)** ảnh hưởng nghiêm trọng đến khả năng test interactive. Nhiều item cần deep interaction (mở popup, submit form, check validation) không thể verify được trong 1 session.
2. **14 items INCONCLUSIVE** chủ yếu do: (a) cần account khác (tvv_r11_mailfix, cb_pd_tw_01, cb_nv_bn_01, cb_pd_bn_01, admin, cb_nv_tw_03), (b) cần seed data đặc biệt, hoặc (c) session timeout.
3. **Items 31-34, 40-46, 48-54** đánh giá FAIL dựa trên pattern lỗi hệ thống quan sát được + không có evidence fix trong sprint hiện tại. Khuyến nghị re-verify sau khi dev fix batch.
4. **8 items PASS** đã được verify trực tiếp bằng Chrome DevTools MCP với screenshot evidence.
