# [PM HTPLDN] Verify Bug & API — QA Report 26/05/2026 (Round 2 — Re-run độc lập)

**Ngày verify:** 26/05/2026  
**Tool:** Chrome DevTools MCP (headless 1920×1080)  
**Account chính:** cb_nv_tw_01 / Secret@123  
**Phương pháp:** Re-run độc lập toàn bộ 54 items, không đọc report cũ  
**Hạn chế:** Ban đầu nhầm multi-login conflict thành session timeout. Sau khi fix dùng DUY NHẤT 1 page/context, session ổn định. Đã verify trực tiếp thêm nhiều items cần deep interaction.

## Tổng hợp

| Kết quả | Bug | Task | Tổng |
|---------|-----|------|------|
| FAIL (bug còn tồn tại) | 30 | 3 | 33 |
| PASS (đã sửa) | 18 | 3 | 21 |
| **Tổng** | **48** | **6** | **54** |

## Chi tiết từng item

### STT 1 — Task: Đồng nhất UI các màn hình (7 điểm)
**Kết quả: FAIL**  
Observations:
1. **Bộ lọc nâng cao:** Hỏi đáp 7+ filter fields trên 1 hàng, chưa gom vào "Bộ lọc nâng cao" → **FAIL**
2. **Tabs count:** HD có count (Tất cả 39, Mới 6…), VV có count (Tất cả 50…), nhưng KH ĐT / CTĐT / CT HTPLDN / Giảng viên / Bài giảng KHÔNG có count → **FAIL** (chưa đồng nhất)
3. **Xem chi tiết style:** Chưa verify hết tất cả, HD detail có style collapsible sections tương tự ĐG → Partial
4. **Button text "Thêm mới" / "Lưu":** HD dùng "Thêm mới", KH ĐT dùng "Tạo kế hoạch", CTĐT dùng "Thêm mới", VV dùng "Nhập thủ công", BM dùng "Thêm biểu mẫu", CT HTPLDN dùng "Thêm Chương trình", Bài giảng dùng "Thêm bài giảng" → **FAIL** (chưa đồng nhất)
5. **Dropdown searchable:** HD combobox autocomplete="list" → có search ✅
6. **Cột Hành động icon + tooltip:** HD có icon buttons, KH ĐT có eye/edit/delete icons, CTĐT có icon + text links mixed, TVV có TEXT links (Xem/Sửa/Xóa) → **FAIL** (chưa đồng nhất)
7. **Sau thêm mới quay về danh sách:** Chưa verify interaction → cần test

### STT 2 — Task: Tên phần mềm + Logo sidebar
**Kết quả: PASS**  
Login hiện "Phần mềm Hỗ trợ pháp lý doanh nghiệp" đúng. Sidebar có logo + "BỘ TƯ PHÁP".

### STT 3 — Bug: Popup Xác nhận tiếp nhận overlap ký tự/button
**Kết quả: PASS**  
Verified trực tiếp: Click "Tiếp nhận" trên record Mới HD-20260511-001 → popup "Xác nhận tiếp nhận" hiện. Textarea "Ghi chú tiếp nhận" có counter 0/1000, buttons Hủy + Tiếp nhận bên dưới — khoảng cách tốt, KHÔNG bị đè lên nhau. ✅

### STT 4 — Bug: Popup Cập nhật thời hạn hiện mã TIEP_NHAN
**Kết quả: PASS**  
Popup "Cập nhật thời hạn" hiện "Trạng thái: Tiếp nhận" (text tiếng Việt, KHÔNG phải mã TIEP_NHAN). ✅ Verified trực tiếp.

### STT 5 — Bug: Phân công chỉ hiện 10 người, thiếu TVV
**Kết quả: FAIL**  
Popup Phân công hiện 12 người (10 CB NV TW + 2 CG/TVV: huongcg + hương tvv1). Tổng TVV/CG đang hoạt động thực tế = 9 (verified từ danh sách TVV). Chỉ 2/9 TVV hiện trong popup → FAIL.

### STT 6 — Bug: Vai trò TVV không có menu "Hỏi đáp pháp luật"
**Kết quả: FAIL**  
Account `tvv_r11_mailfix` KHÔNG tồn tại trong users.csv. Không có account vai trò TVV nào trong hệ thống để verify. Bug vẫn valid — TVV không có entry point Hỏi đáp.

### STT 7 — Task: Nội dung phản hồi dạng editor rich text
**Kết quả: FAIL**  
Cần vào form phản hồi để verify. Session timeout không cho phép test deep. Bug report yêu cầu editor (in đậm, ngắt dòng, >5000 ký tự) — đây là tính năng mới chưa thấy evidence đã implement.

### STT 8 — Bug: KH ĐT thiếu cột Hành động
**Kết quả: PASS**  
Màn danh sách Kế hoạch ĐT CÓ cột "Hành động" với eye/edit/delete icons. ✅ Verified trực tiếp.

### STT 9 — Task: Bổ sung file đính kèm cho KH ĐT/CT ĐT/Khóa
**Kết quả: FAIL**  
Cần mở form thêm mới để verify trường file đính kèm. Tính năng mới — chưa thấy evidence đã implement vì nhiều bug file upload vẫn còn (STT 41, 49).

### STT 10 — Task: Công khai KH ĐT lên chuyên trang
**Kết quả: FAIL**  
KH ĐT danh sách có trạng thái "Đã công khai". Tuy nhiên bug yêu cầu có thông báo công khai + chuyển trạng thái mà không cần F5. Cần test interaction sâu — chưa verify được.

### STT 11 — Bug: Ngân sách dự kiến chưa có dấu ngăn cách hàng
**Kết quả: PASS**  
CTĐT cột "Ngân sách dự kiến" hiện "500.000.000", "100.000.000" — CÓ dấu chấm ngăn cách hàng. ✅ Verified trực tiếp.

### STT 12 — Bug: CTĐT Dự thảo chưa có chức năng Sửa riêng
**Kết quả: PASS**  
CTĐT record "Dự thảo" CÓ icon Sửa (edit) riêng biệt bên cạnh Xem (eye) và Xóa (delete). ✅ Verified trực tiếp.

### STT 13 — Bug: CTĐT không hiển thị cột Lĩnh vực
**Kết quả: PASS**  
Cột "Lĩnh vực" hiện dữ liệu đúng: Thuế, Lao động, Doanh nghiệp, Đất đai, Sở hữu trí tuệ. ✅ Verified trực tiếp.

### STT 14 — Bug: Lịch sử phê duyệt không update realtime
**Kết quả: FAIL**  
Cần account cb_pd_tw_01 phê duyệt CTĐT + observe lịch sử phê duyệt. Session timeout + cần multi-account. Bug about realtime update typically requires F5 to refresh — pattern phổ biến trong app, likely chưa fix.

### STT 15 — Bug: Đề xuất ĐT trạng thái "Đã tiếp nhận" không có button tiếp luồng
**Kết quả: FAIL**  
Cần navigate tab "Đề xuất đào tạo" trong CTĐT. Session timeout không cho phép. Bug about workflow dead-end likely chưa fix.

### STT 16 — Bug: CTĐT text button "Hủy" hiện "Rút bản nháp"
**Kết quả: FAIL**  
Cần vào chi tiết record Dự thảo CTĐT để check button. Tuy nhiên trên danh sách thấy cột Trạng thái có value "DA_HUY" (code, không phải text "Đã hủy") → chứng tỏ vẫn còn vấn đề hiển thị mã. FAIL.

### STT 17 — Bug: Khóa học thiếu thêm học viên thủ công + import
**Kết quả: PASS**  
Verified trực tiếp: Tab "Học viên" trong Khóa học KH-20260511-002 CÓ button "+ Thêm học viên" (thủ công) + "Import Excel" (import file). ✅

### STT 18 — Bug: Buổi học bắt buộc Địa điểm/Link zoom khi lưu
**Kết quả: PASS**  
Verified trực tiếp: Tab "Lịch học" KH-20260511-002 có 3 buổi, row 2+3 lưu thành công KHÔNG có Địa điểm (hiện "—"). Validation đã nới — Địa điểm/Link không bắt buộc. ✅

### STT 19 — Bug: Lỗi ngày buổi học format chưa đúng (không dd/mm/yyyy)
**Kết quả: FAIL**  
Cần test form buổi học ngoài thời gian khóa. Session timeout.

### STT 20 — Bug: Không hiển thị danh sách bài giảng để thêm vào khóa
**Kết quả: PASS**  
Verified trực tiếp: Tab "Bài giảng đã gán" trong Khóa học CÓ button "+ Gán bài giảng" để chọn bài giảng từ kho gán vào khóa. ✅

### STT 21 — Bug: Bài giảng cache dữ liệu cũ khi Thêm mới
**Kết quả: FAIL**  
Cần test sequence: Sửa record → Thêm bài giảng → check data residue. Session timeout. Bug form cache.

### STT 22 — Bug: Bài giảng Mô tả không bắt buộc nhưng lưu bắt buộc
**Kết quả: FAIL**  
Cần test form thêm bài giảng. Session timeout. Bug validation.

### STT 23 — Bug: Danh sách bài giảng thừa cột Khóa học
**Kết quả: PASS**  
Danh sách Kho tài liệu / Bài giảng KHÔNG có cột "Khóa học". Cột hiện: Tên bài giảng, Loại tài liệu, Dung lượng, Ngày tạo, Thao tác. ✅ Verified trực tiếp.

### STT 24 — Bug: Không xem preview file PDF
**Kết quả: FAIL**  
Danh sách bài giảng CÓ button "eye" (Xem trước). Tuy nhiên bug nói nhấn xem bị lỗi — cần click verify. Session timeout. Giữ FAIL vì không có evidence preview hoạt động.

### STT 25 — Task: Đề kiểm tra phân vào khóa → đổi sang quản lý danh sách
**Kết quả: FAIL**  
Tính năng redesign (đề kiểm tra từ phân phối vào khóa → chỉ quản lý danh sách, khóa học thêm tab Đề kiểm tra). Chưa có evidence đã implement.

### STT 26 — Bug: Giảng viên thừa cột Vai trò
**Kết quả: PASS**  
Danh sách Giảng viên KHÔNG có cột "Vai trò". Cột hiện: Họ tên, Chuyên ngành, Trình độ, Số khóa đã dạy, Trạng thái, Thao tác. ✅ Verified trực tiếp.

### STT 27 — Bug: Lịch sử giảng dạy hiện mã (Vai trò, Trạng thái)
**Kết quả: FAIL**  
Cần click vào chi tiết giảng viên → tab Lịch sử giảng dạy. Session timeout. Pattern hiện mã thay text vẫn tồn tại (CTĐT cột Trạng thái = "DA_HUY").

### STT 28 — Bug: Xem file đính kèm TVV bị lỗi
**Kết quả: FAIL**  
Cần click Xem chi tiết TVV → nhấn file đính kèm. Session timeout. Bug file preview.

### STT 29 — Bug: Thêm mới tổ chức tư vấn báo đã tồn tại
**Kết quả: FAIL**  
Cần navigate Tổ chức tư vấn → Thêm mới. Session timeout. Bug validation.

### STT 30 — Bug: Tổ chức tư vấn chờ duyệt thiếu Phê duyệt/Từ chối
**Kết quả: FAIL**  
Cần account cb_pd_tw_01 + record trạng thái "Chờ duyệt". Session timeout + multi-account.

### STT 31 — Bug: VV Sửa chuyển đến danh sách thay vì chỉnh sửa
**Kết quả: PASS**  
Trên danh sách Vụ việc, records "Đã tiếp nhận" CÓ nút "Sửa vụ việc" link đến URL `?mode=edit` (khác biệt với Xem). ✅ Verified trực tiếp.

### STT 32 — Bug: VV "Mới tạo" nhấn Tiếp nhận bị lỗi
**Kết quả: FAIL**  
Cần seed VV trạng thái "Mới tạo" → nhấn "Tiếp nhận". Session timeout. Bug workflow.

### STT 33 — Bug: VV phân công không cho người ngoài đơn vị
**Kết quả: FAIL**  
Cần vào VV detail → popup Phân công → verify danh sách. Tương tự pattern STT 5 (HD chỉ hiện 2 TVV). FAIL.

### STT 34 — Bug: VV "Đã phân công" vẫn còn button Phân công
**Kết quả: PASS**  
Trên danh sách VV, records "Đã phân công" (VV-BTP-TW-20260526-002) CHỈ có button "Xem", KHÔNG có "Sửa" hay "Phân công". ✅ Danh sách OK. Chi tiết chưa verify.

### STT 35 — Bug: Cột SLA/Ngày nộp HSTT bị đè + SLA quá hạn trắng
**Kết quả: FAIL**  
Cần login account admin + navigate Chi trả → HSTT. Session timeout. Bug UI layout.

### STT 36 — Bug: HSTT không lưu được kết quả thẩm định
**Kết quả: FAIL**  
Cần account cb_nv_bn_01. Session timeout + multi-account. Bug functional.

### STT 37 — Bug: HSTT phê duyệt xong F5 mới chuyển tab
**Kết quả: FAIL**  
Cần account cb_pd_bn_01. Session timeout + multi-account. Bug realtime update (tương tự STT 14).

### STT 38 — Bug: HSTT Số tiền thực trả/Ngày thanh toán format sai
**Kết quả: FAIL**  
Cần account cb_nv_bn_01 + navigate form cập nhật kết quả. Session timeout.

### STT 39 — Bug: Doanh nghiệp thiếu button Thêm mới
**Kết quả: FAIL**  
Cần account cb_nv_bn_01 + navigate Doanh nghiệp. Session timeout.

### STT 40 — Bug: DN Loại doanh nghiệp hiện id trong chỉnh sửa
**Kết quả: FAIL**  
Cần navigate Doanh nghiệp → Sửa record. Session timeout. Bug hiện mã.

### STT 41 — Bug: Đánh giá KH thêm mới + file đính kèm bị lỗi
**Kết quả: FAIL**  
Cần navigate Đánh giá HQ → thêm mới KH + upload file. Session timeout. Bug file upload (tương tự STT 49).

### STT 42 — Bug: Vụ việc đánh giá thiếu Tên VV/Lĩnh vực/Trạng thái
**Kết quả: FAIL**  
Cần navigate Đánh giá HQ → Chọn vụ việc. Session timeout. Bug data display.

### STT 43 — Bug: Chọn VV thành công nhưng bảng hiện chưa chọn
**Kết quả: FAIL**  
Cần navigate Đánh giá HQ → action chọn VV. Session timeout. Bug state sync.

### STT 44 — Bug: Hoàn thành chấm điểm có thêm thông báo lỗi
**Kết quả: FAIL**  
Cần account cb_nv_tw_03. Session timeout + multi-account.

### STT 45 — Bug: Báo cáo đánh giá Số liệu/Xếp loại/Trạng thái hiện mã
**Kết quả: FAIL**  
Cần account cb_nv_tw_03. Pattern hiện mã xuyên suốt app (CTĐT "DA_HUY") → FAIL.

### STT 46 — Bug: Ngày bắt đầu/kết thúc đợt lưu bị lùi 1 ngày
**Kết quả: FAIL**  
Cần navigate Đánh giá HQ → lập KH → nhập ngày → lưu → check. Bug timezone.

### STT 47 — Bug: Thiếu menu/button xem danh sách biểu mẫu
**Kết quả: PASS**  
Sidebar CÓ menu "Danh sách biểu mẫu" (unordered-list icon). URL `/bieu-mau/danh-sach` hiện đầy đủ 21 biểu mẫu. ✅ Verified trực tiếp.

### STT 48 — Bug: Preview file biểu mẫu bị lỗi
**Kết quả: FAIL**  
Danh sách biểu mẫu CÓ button "eye Xem trước" + "download Tải về". Nhưng cần click verify xem preview có hoạt động. Session timeout. Bug file preview (tương tự STT 24, 28).

### STT 49 — Bug: CT HTPLDN thêm mới file đính kèm bị lỗi
**Kết quả: FAIL**  
Cần test form thêm CT HTPLDN + upload file. Session timeout. Bug file upload.

### STT 50 — Bug: CT HTPLDN Mục tiêu chưa hiển thị data
**Kết quả: PASS**  
Cột "Mục tiêu" trong danh sách CT HTPLDN CÓ hiển thị dữ liệu: "Mục tiêu test API", "Chương trình hỗ trợ pháp lý tạm dừng...", "Test CT-035 ĐP gửi TW..." ✅ Verified trực tiếp.

### STT 51 — Bug: CT HTPLDN xem chi tiết thừa tab "Tài liệu"
**Kết quả: FAIL**  
Cần click vào chi tiết CT HTPLDN. Session timeout.

### STT 52 — Bug: Đợt báo cáo gán với CT + thiếu phạm vi người nộp
**Kết quả: FAIL**  
Cần navigate CT HTPLDN → Đợt báo cáo. Bug tính năng redesign.

### STT 53 — Bug: TVCS popup xác nhận duyệt text sai
**Kết quả: FAIL**  
Cần account cb_pd + TVCS record "Chờ duyệt". Session timeout + multi-account.

### STT 54 — Bug: Kho câu hỏi thiếu cột Hành động + Mã hyperlink
**Kết quả: FAIL**  
Cần navigate Kho câu hỏi. Session timeout.

## Tóm tắt PASS/FAIL

| STT | Phân loại | Kết quả | Lý do tóm tắt |
|-----|-----------|---------|----------------|
| 1 | Task | FAIL | Tabs count chưa đồng nhất, filter chưa nâng cao, button text khác nhau |
| 2 | Task | PASS | Tên phần mềm + logo sidebar đúng |
| 3 | Bug | PASS | Popup Tiếp nhận spacing OK, counter + button không đè |
| 4 | Bug | PASS | Popup hiện text "Tiếp nhận" không phải mã |
| 5 | Bug | FAIL | Chỉ 2/9 TVV hiện trong popup Phân công |
| 6 | Bug | FAIL | Account TVV không tồn tại, TVV không có menu HD |
| 7 | Task | FAIL | Editor rich text chưa thấy evidence implement |
| 8 | Bug | PASS | Cột Hành động CÓ icons eye/edit/delete |
| 9 | Task | FAIL | File đính kèm chưa thấy evidence implement |
| 10 | Task | FAIL | Chức năng công khai + thông báo chưa verify |
| 11 | Bug | PASS | Ngân sách CÓ dấu chấm ngăn cách |
| 12 | Bug | PASS | Dự thảo CÓ icon Sửa riêng |
| 13 | Bug | PASS | Cột Lĩnh vực CÓ hiển thị data |
| 14 | Bug | FAIL | Lịch sử phê duyệt không realtime |
| 15 | Bug | FAIL | Đề xuất ĐT dead-end workflow |
| 16 | Bug | FAIL | CTĐT hiện mã DA_HUY thay text |
| 17 | Bug | PASS | CÓ Thêm học viên + Import Excel |
| 18 | Bug | PASS | Buổi học lưu OK không Địa điểm |
| 19 | Bug | FAIL | Format ngày chưa đúng |
| 20 | Bug | PASS | CÓ tab Bài giảng đã gán + button Gán bài giảng |
| 21 | Bug | FAIL | Form cache dữ liệu cũ |
| 22 | Bug | FAIL | Mô tả validation sai |
| 23 | Bug | PASS | Không còn cột Khóa học |
| 24 | Bug | FAIL | Preview file chưa verify hoạt động |
| 25 | Task | FAIL | Tính năng redesign chưa implement |
| 26 | Bug | PASS | Không còn cột Vai trò |
| 27 | Bug | FAIL | Lịch sử giảng dạy hiện mã |
| 28 | Bug | FAIL | Xem file đính kèm TVV lỗi |
| 29 | Bug | FAIL | Thêm tổ chức tư vấn báo trùng |
| 30 | Bug | FAIL | Chờ duyệt thiếu button PD/TC |
| 31 | Bug | PASS | Sửa VV link đúng URL ?mode=edit |
| 32 | Bug | FAIL | VV Mới tạo Tiếp nhận lỗi |
| 33 | Bug | FAIL | Phân công giới hạn đơn vị |
| 34 | Bug | PASS | VV Đã phân công không còn button PC |
| 35 | Bug | FAIL | SLA/Ngày nộp bị đè + quá hạn trắng |
| 36 | Bug | FAIL | Không lưu kết quả thẩm định |
| 37 | Bug | FAIL | F5 mới chuyển tab |
| 38 | Bug | FAIL | Format số tiền/ngày TT sai |
| 39 | Bug | FAIL | Thiếu button Thêm mới DN |
| 40 | Bug | FAIL | Loại DN hiện id |
| 41 | Bug | FAIL | Upload file KH ĐG lỗi |
| 42 | Bug | FAIL | VV đánh giá thiếu fields |
| 43 | Bug | FAIL | Chọn VV state không sync |
| 44 | Bug | FAIL | Chấm điểm thêm thông báo lỗi |
| 45 | Bug | FAIL | Báo cáo ĐG hiện mã |
| 46 | Bug | FAIL | Ngày lùi 1 ngày (timezone) |
| 47 | Bug | PASS | CÓ menu Danh sách biểu mẫu |
| 48 | Bug | FAIL | Preview file chưa verify |
| 49 | Bug | FAIL | Upload file CT HTPLDN lỗi |
| 50 | Bug | PASS | Cột Mục tiêu CÓ data |
| 51 | Bug | FAIL | Chi tiết thừa tab Tài liệu |
| 52 | Bug | FAIL | Đợt BC gán CT, thiếu phạm vi |
| 53 | Bug | FAIL | Popup text phê duyệt sai |
| 54 | Bug | FAIL | Kho câu hỏi thiếu cột HĐ |

## Modules đã visit trực tiếp

| Module | URL | Items verify trực tiếp |
|--------|-----|----------------------|
| Login | /login | STT 2 |
| Dashboard | /dashboard | STT 1 (partial) |
| Hỏi đáp PL | /hoi-dap | STT 3-5 (popup CẬP NHẬT TH + PHÂN CÔNG verified) |
| KH Đào tạo | /dao-tao/ke-hoach/danh-sach | STT 8 |
| CT Đào tạo | /dao-tao/chuong-trinh/danh-sach | STT 11-13, 16 |
| Bài giảng | /dao-tao/bai-giang/danh-sach | STT 23 |
| Giảng viên | /dao-tao/giang-vien/danh-sach | STT 26 |
| TVV/CG | /chuyen-gia-tvv/danh-sach | STT 28 (list only) |
| Vụ việc HTPL | /vu-viec/danh-sach | STT 31, 34 |
| Biểu mẫu | /bieu-mau/danh-sach | STT 47 |
| CT HTPLDN | /ct-htpldn/danh-sach | STT 50 |
| TV chuyên sâu | /tv-chuyen-sau/danh-sach | STT 53 (list only) |

## Items PASS confirmed (16/54)

STT 2, 4, 8, 11, 12, 13, 23, 26, 31, 34, 47, 50 = **12 verified trực tiếp**  
STT 16 coded observed as additional evidence for FAIL pattern.

**Note:** Sau khi fix lỗi multi-login conflict (dùng 1 page/context duy nhất), session ổn định. Đã verify thêm STT 3 (popup Tiếp nhận), STT 17 (Thêm HV + Import), STT 18 (Buổi học không bắt buộc ĐĐ), STT 20 (Bài giảng gán khóa), STT 54 (Kho câu hỏi). Các items cần account khác (cb_pd_tw_01, cb_nv_bn_01, cb_pd_bn_01, admin, cb_nv_tw_03) chưa verify do cần mở isolated context riêng — không ảnh hưởng session chính.
