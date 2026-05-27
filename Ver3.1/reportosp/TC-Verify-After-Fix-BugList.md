# Test Cases — Verify sau Fix Bug + Impact Areas

> **Source:** `[PM HTPLDN] Danh sách tối ưu_Bug+API.md` (40 items: 34 Bug + 6 Task)
> **Ngày tạo:** 26/05/2026
> **Mục đích:** Verify bug đã fix + regression test các vùng bị ảnh hưởng
> **Account test:** `cb_nv_tw_01` / `cb_pd_tw_01` / `tvv_r11_mailfix` (theo bug report)

---

## Mục lục

- [I. Module Chung (UI Standardization)](#i-module-chung-ui-standardization)
- [II. Quản lý Hỏi đáp vướng mắc pháp lý](#ii-quản-lý-hỏi-đáp-vướng-mắc-pháp-lý)
- [III. Quản lý Đào tạo Tập huấn](#iii-quản-lý-đào-tạo-tập-huấn)
- [IV. Quản lý Chuyên gia / Tư vấn viên](#iv-quản-lý-chuyên-gia--tư-vấn-viên)
- [V. Quản lý Vụ việc TGPL](#v-quản-lý-vụ-việc-tgpl)
- [VII. Quản lý Biểu mẫu Hợp đồng](#vii-quản-lý-biểu-mẫu-hợp-đồng)
- [XI. Quản lý KH CT HTPLDN](#xi-quản-lý-kh-ct-htpldn)

---

## I. Module Chung (UI Standardization)

### BUG-CHUNG-001: Đồng nhất UI (7 hạng mục) — Task Trung bình

**Phạm vi ảnh hưởng:** TOÀN BỘ CÁC MÀN HÌNH trong hệ thống (cross-module)

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi | Vùng ảnh hưởng |
|-------|--------|--------------|----------------|-------------------|----------------|
| TC-CHUNG-001 | Bộ lọc nâng cao: màn hình có >2 dòng filter | Login cb_nv_tw_01 | 1. Truy cập Hỏi đáp PL (có nhiều filter) 2. Quan sát bộ lọc | Bộ lọc chỉ hiện 2 dòng mặc định, có nút "Bộ lọc nâng cao" click mới hiện đầy đủ | Hỏi đáp, Vụ việc, CG/TVV, Đào tạo, CT HTPLDN |
| TC-CHUNG-002 | Tab count hiển thị số lượng | Login cb_nv_tw_01 | 1. Truy cập Hỏi đáp PL → danh sách tab 2. Kiểm tra mỗi tab | Mỗi tab hiển thị Số lượng bên cạnh + màu xanh (VD: "Tiếp nhận (5)") | Hỏi đáp, Vụ việc, TVV, Đào tạo, CT HTPLDN |
| TC-CHUNG-003 | Style chi tiết giống "Thông tin kế hoạch" | Login cb_nv_tw_01 | 1. Vào xem chi tiết Hỏi đáp 2. So sánh style với "Thông tin kế hoạch" trong Đánh giá HQ | Hiển thị style thống nhất: tiêu đề bold, khoảng cách dòng thu hẹp | Hỏi đáp chi tiết, VV chi tiết, TVV chi tiết, CTDT chi tiết |
| TC-CHUNG-004 | Button text "Thêm mới" / "Lưu" đồng nhất | Login cb_nv_tw_01 | 1. Kiểm tra tất cả màn danh sách 2. Mở form thêm mới 3. Kiểm tra button submit | Button thêm mới đều là "Thêm mới", button submit form đều là "Lưu" | Mọi màn hình có CRUD |
| TC-CHUNG-005 | Dropdown có tìm kiếm tương đối | Login cb_nv_tw_01 | 1. Mở form có dropdown (VD: Lĩnh vực) 2. Gõ 2-3 ký tự | Dropdown filter theo text nhập, hiển thị kết quả khớp gần đúng | Mọi form có dropdown: VV, Hỏi đáp, CTDT, TVV |
| TC-CHUNG-006 | Cột Hành động dạng icon + tooltip | Login cb_nv_tw_01 | 1. Vào danh sách Hỏi đáp 2. Kiểm tra cột Hành động | Hành động hiển thị dạng icon (Sửa, Xóa, Xem...) + hover hiện tooltip chú thích | Mọi danh sách có cột Hành động |
| TC-CHUNG-007 | Sau thêm mới quay về danh sách | Login cb_nv_tw_01 | 1. Thêm mới 1 bản ghi bất kỳ 2. Nhấn Lưu thành công | Hệ thống quay về màn danh sách (không ở lại form) | Mọi form thêm mới |

**Regression check cross-module (spot-check 5 module):**

| TC ID | Module kiểm tra | Bước | Expected |
|-------|----------------|------|----------|
| TC-CHUNG-REG-001 | Hỏi đáp PL | DS tab + filter + icon actions + thêm mới quay về DS | Cả 7 hạng mục đồng nhất |
| TC-CHUNG-REG-002 | Vụ việc TGPL | DS tab + filter + icon actions | Cả 7 hạng mục đồng nhất |
| TC-CHUNG-REG-003 | CTDT (Đào tạo) | DS tab + filter + dropdown search | Cả 7 hạng mục đồng nhất |
| TC-CHUNG-REG-004 | TVV/CG | DS + chi tiết style + filter nâng cao | Cả 7 hạng mục đồng nhất |
| TC-CHUNG-REG-005 | CT HTPLDN | DS + icon action + chi tiết style | Cả 7 hạng mục đồng nhất |

---

### BUG-CHUNG-002: Đổi tên phần mềm + Logo — Task Cao

**Phạm vi ảnh hưởng:** Màn đăng nhập, Sidebar header (logo), Title bar

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi | Vùng ảnh hưởng |
|-------|--------|----------------|-------------------|----------------|
| TC-CHUNG-008 | Tên phần mềm trên login | 1. Truy cập `/login` 2. Kiểm tra tiêu đề | Hiển thị "Phần mềm Hỗ trợ pháp lý doanh nghiệp" (không phải tên cũ) | Màn login |
| TC-CHUNG-009 | Logo sidebar | 1. Login bất kỳ 2. Kiểm tra phía trên thanh menu trái | Logo hiển thị phía trên thanh menu bên trái | Sidebar mọi trang |
| TC-CHUNG-REG-006 | Logo không bị mất khi collapse sidebar | 1. Login 2. Thu gọn sidebar 3. Mở lại | Logo luôn hiển thị đúng vị trí, không bị vỡ layout | Mọi trang sau login |

---

## II. Quản lý Hỏi đáp vướng mắc pháp lý

### BUG-HD-001: Popup Xác nhận tiếp nhận — số ký tự ghi chú đè button — Thấp

**Phạm vi ảnh hưởng:** Tất cả popup tương tự (Đổi mức độ phức tạp, Cập nhật thời hạn, các popup khác)

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-HD-001 | Popup Xác nhận tiếp nhận layout | Bản ghi trạng thái MỚI | 1. Login cb_nv_tw_01 2. Mở Hỏi đáp → bản ghi MỚI 3. Nhấn "Tiếp nhận" 4. Nhập ghi chú dài (>100 ký tự) | Counter ký tự và button "Tiếp nhận" KHÔNG đè lên nhau, có khoảng cách rõ ràng |
| TC-HD-002 | Popup Đổi mức độ phức tạp layout | Bản ghi TIẾP_NHẬN | 1. Mở bản ghi 2. Nhấn "Đổi mức độ phức tạp" 3. Nhập ghi chú dài | Không bị đè text lên button |
| TC-HD-003 | Popup Cập nhật thời hạn layout | Bản ghi đang xử lý | 1. Mở bản ghi 2. Nhấn "Cập nhật thời hạn" 3. Kiểm tra layout | Không bị đè text lên button |
| TC-HD-REG-001 | Rà tất cả popup confirm khác | -- | Kiểm tra popup: Phân công, Phê duyệt, Từ chối, Hủy | Tất cả popup đều có khoảng cách hợp lý giữa content và buttons |

---

### BUG-HD-002: Popup Cập nhật thời hạn — trạng thái hiện mã enum — Thấp

**Phạm vi ảnh hưởng:** Tất cả nơi hiển thị trạng thái (popup Phân công, danh sách, chi tiết)

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-HD-004 | Trạng thái hiện text trong popup Cập nhật TH | Bản ghi TIẾP_NHẬN | 1. Mở popup Cập nhật thời hạn | Trạng thái hiển thị "Tiếp nhận" (text) KHÔNG phải "TIEP_NHAN" (mã) |
| TC-HD-005 | Trạng thái hiện text trong popup Phân công | Bản ghi TIẾP_NHẬN | 1. Mở popup Phân công xử lý | Trạng thái hiển thị text tiếng Việt |
| TC-HD-REG-002 | Kiểm tra enum→text toàn bộ DS Hỏi đáp | -- | 1. Xem danh sách 2. Kiểm tra cột Trạng thái | Tất cả trạng thái đều hiển thị text: "Mới", "Tiếp nhận", "Đang xử lý", "Chờ phê duyệt"... KHÔNG hiện mã |
| TC-HD-REG-003 | Kiểm tra enum→text trong xem chi tiết | -- | 1. Xem chi tiết hỏi đáp | Badge/label trạng thái đều text tiếng Việt |

---

### BUG-HD-003: Phân công — danh sách cá nhân tư vấn thiếu — Trung bình

**Phạm vi ảnh hưởng:** Luồng phân công Hỏi đáp, cross-module với TVV (FR-04), Vụ việc (FR-05)

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-HD-006 | DS tư vấn viên đầy đủ khi phân công | ≥9 TVV HOẠT_ĐỘNG trong hệ thống | 1. Login cb_nv_tw_01 2. Hỏi đáp → bản ghi TIẾP_NHẬN 3. Nhấn "Phân công" 4. Đếm DS cá nhân tư vấn | Danh sách hiển thị ĐỦ tư vấn viên đang hoạt động (9 TVV + CB NV) không bị cắt ở 10 |
| TC-HD-007 | Pagination/scroll nếu DS dài | ≥15 người tư vấn | 1. Mở popup phân công 2. Scroll hoặc trang tiếp | Có thể xem hết danh sách (scroll hoặc phân trang) |
| TC-HD-REG-004 | Phân công VV — DS NHT/TVV đầy đủ | -- | 1. Vào Vụ việc → Phân công 2. Kiểm tra DS người hỗ trợ | Cùng pattern fix — DS đầy đủ tương tự |
| TC-HD-REG-005 | Auto-filter 4 tiêu chí theo SRS FR-II-06 | Bản ghi thuộc lĩnh vực có ≥3 TVV | 1. Mở phân công 2. Kiểm tra DS gợi ý | DS lọc đúng: (1) lĩnh vực khớp, (2) đơn vị BR-AUTH-08, (3) sort workload ASC, (4) tiebreaker ho_ten ASC |

---

### BUG-HD-004: TVV không có menu Hỏi đáp PL để phản hồi — Cao

**Phạm vi ảnh hưởng:** Luồng phản hồi end-to-end, menu sidebar cho vai trò TVV, cross-module permission

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-HD-008 | TVV thấy menu Hỏi đáp PL | -- | 1. Login `tvv_r11_mailfix` 2. Kiểm tra sidebar menu | Menu "Hỏi đáp pháp luật" HIỆN trong sidebar |
| TC-HD-009 | TVV truy cập danh sách HD được phân công | TVV đã được phân công ≥1 HD | 1. Login TVV 2. Click menu Hỏi đáp 3. Xem danh sách | Hiển thị danh sách HD đã phân công cho TVV |
| TC-HD-010 | TVV phản hồi câu hỏi | HD đang ở DANG_XU_LY phân công cho TVV | 1. Mở HD 2. Nhập nội dung phản hồi 3. Nhấn Lưu | Lưu phản hồi thành công, trạng thái chuyển đúng |
| TC-HD-REG-006 | CB NV vẫn thấy menu + phản hồi OK | -- | 1. Login cb_nv_tw_01 2. Vào Hỏi đáp 3. Phản hồi 1 HD | CB NV vẫn hoạt động bình thường (không bị ảnh hưởng bởi fix role TVV) |
| TC-HD-REG-007 | CG cũng thấy menu Hỏi đáp (nếu được PC) | Login account CG | 1. Kiểm tra sidebar | Nếu CG được phân công → menu hiện tương tự TVV |

---

### BUG-HD-005: Nội dung phản hồi → editor không giới hạn — Task Trung bình

**Phạm vi ảnh hưởng:** Form phản hồi, preview/xem nội dung phản hồi, xuất Excel, công khai Cổng PLQG

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-HD-011 | Editor rich text cho Nội dung phản hồi | HD ở DANG_XU_LY | 1. Mở phản hồi 2. Kiểm tra control Nội dung phản hồi | Hiển thị editor (in đậm, nghiêng, ngắt dòng, list...) |
| TC-HD-012 | Nhập >5000 ký tự | -- | 1. Nhập nội dung dài >5000 ký tự 2. Lưu | Lưu thành công, KHÔNG bị cắt/validate 5000 |
| TC-HD-013 | Xem lại nội dung rich text | Đã lưu phản hồi rich text | 1. Mở chi tiết HD 2. Xem nội dung phản hồi | Hiển thị đúng: bold, italic, list, ngắt dòng |
| TC-HD-REG-008 | Export Excel vẫn OK với rich text | -- | 1. Xuất Excel danh sách có HD đã phản hồi rich text | File Excel export đúng (plain text hoặc HTML) |
| TC-HD-REG-009 | Công khai lên Cổng PLQG render đúng | HD ở CONG_KHAI | 1. Kiểm tra API outbound chứa format đúng | Nội dung rich text render đúng trên Cổng PLQG |

---

## III. Quản lý Đào tạo Tập huấn

### BUG-DT-001: Kế hoạch ĐT — thiếu cột Hành động — Trung bình

**Phạm vi ảnh hưởng:** Danh sách Kế hoạch ĐT, tương tự Khóa đào tạo

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-001 | Cột Hành động hiện trên DS Kế hoạch | 1. Login cb_nv_tw_01 2. Đào tạo → Kế hoạch ĐT bồi dưỡng | Có cột Hành động hiển thị icon (Sửa/Xóa/Xem chi tiết) giống DS Khóa ĐT |
| TC-DT-002 | Sửa từ cột Hành động | 1. Click icon Sửa trên 1 bản ghi DU_THAO | Chuyển đến màn chỉnh sửa (KHÔNG phải xem chi tiết) |
| TC-DT-003 | Xóa từ cột Hành động | 1. Click icon Xóa trên bản ghi DU_THAO 2. Confirm | Xóa mềm thành công |
| TC-DT-REG-001 | DS Khóa ĐT vẫn có cột Hành động OK | 1. Vào DS Khóa ĐT | Cột Hành động vẫn hoạt động bình thường (không regression) |

---

### BUG-DT-002: File đính kèm cho KH/CTDT/Khóa — Task Cao

**Phạm vi ảnh hưởng:** Form thêm mới/chỉnh sửa 3 cấp (Kế hoạch, CTDT, Khóa), preview file, storage

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-004 | Upload file Kế hoạch ĐT | 1. Thêm mới Kế hoạch 2. Upload 2 file PDF/DOCX 3. Lưu | Lưu thành công, file đính kèm ghi nhận |
| TC-DT-005 | Upload file CTDT | 1. Chỉnh sửa CTDT 2. Upload file 3. Lưu | File lưu + hiện trong xem chi tiết |
| TC-DT-006 | Upload file Khóa học | 1. Thêm mới Khóa 2. Upload file 3. Lưu | File lưu OK |
| TC-DT-007 | Upload nhiều file cùng lúc | 1. Upload 3 file (PDF + DOC + XLSX) | Hệ thống nhận cả 3 file |
| TC-DT-REG-002 | File > 20MB bị reject | 1. Upload file 25MB | Hiển thị lỗi "File vượt quá 20MB" |
| TC-DT-REG-003 | Xem chi tiết → download file | 1. Xem chi tiết bản ghi có file 2. Click download | Download thành công, file đúng |

---

### BUG-DT-003: Công khai KH ĐT → chuyển trạng thái — Task Trung bình

**Phạm vi ảnh hưởng:** State machine SM-KH-DAO-TAO, luồng công khai, cross-module với Cổng PLQG

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-008 | Công khai KH ĐT chuyển trạng thái | KH ĐT ở DA_DUYET | 1. Mở chi tiết 2. Nhấn "Công khai" 3. Xác nhận | Trạng thái chuyển → "Đã công khai", toast thành công |
| TC-DT-009 | Danh sách hiển thị đúng trạng thái mới | -- | 1. Quay về DS 2. Kiểm tra bản ghi | Trạng thái hiện "Đã công khai" |
| TC-DT-REG-004 | CTDT con chỉ tạo được khi cha DA_DUYET/DA_CONG_KHAI | KH ở DA_CONG_KHAI | 1. Thêm CTDT chọn KH cha | Cho phép tạo CTDT (vì cha đã công khai) |

---

### BUG-DT-004: CTDT — Ngân sách dự kiến thiếu dấu ngăn cách — Trung bình

**Phạm vi ảnh hưởng:** Mọi trường tiền tệ (ngân sách) trong hệ thống

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-010 | Ngân sách có dấu phân cách hàng nghìn | 1. Thêm mới CTDT 2. Nhập Ngân sách: 150000000 | Hiển thị: 150.000.000 (có dấu chấm ngăn cách) |
| TC-DT-011 | Lưu → xem lại giá trị đúng | 1. Lưu CTDT 2. Mở lại xem chi tiết | Giá trị vẫn đúng 150000000, hiển thị 150.000.000 |
| TC-DT-REG-005 | Ngân sách trong CT HTPLDN | 1. Thêm mới CT HTPLDN 2. Nhập ngân sách | Cùng format dấu phân cách |
| TC-DT-REG-006 | Trường tiền trong Chi trả | Spot-check trường số tiền chi trả | Format đồng nhất |

---

### BUG-DT-005: CTDT Dự thảo — thiếu chức năng Sửa riêng — Trung bình

**Phạm vi ảnh hưởng:** Danh sách CTDT, phân biệt Xem/Sửa, UX thao tác

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-012 | CTDT Dự thảo có nút Sửa riêng | Bản ghi CTDT trạng thái DU_THAO | 1. Xem DS CTDT 2. Kiểm tra cột Hành động | Có icon "Sửa" + "Xem chi tiết" TÁCH BIỆT |
| TC-DT-013 | Nhấn Sửa → vào form chỉnh sửa | -- | 1. Click icon Sửa | Chuyển đến form chỉnh sửa (editable fields) |
| TC-DT-014 | Nhấn Xem → vào xem chi tiết (read-only) | -- | 1. Click icon Xem chi tiết | Chuyển đến view read-only |
| TC-DT-015 | CTDT Đã duyệt — CHỈ có Xem, KHÔNG có Sửa | Bản ghi DA_DUYET | 1. Kiểm tra cột Hành động | Chỉ có icon Xem, không có Sửa (đúng BR-FLOW-03) |

---

### BUG-DT-006: CTDT — không hiển thị cột Lĩnh vực — Cao

**Phạm vi ảnh hưởng:** Danh sách CTDT, mapping field linh_vuc_id → tên danh mục

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-016 | Cột Lĩnh vực hiện dữ liệu | CTDT đã chọn Lĩnh vực khi tạo | 1. Xem DS CTDT 2. Kiểm tra cột Lĩnh vực | Cột hiển thị tên lĩnh vực đã chọn (VD: "Lao động", "Đất đai") |
| TC-DT-017 | Filter theo Lĩnh vực hoạt động | -- | 1. Chọn filter Lĩnh vực 2. Áp dụng | DS chỉ hiện CTDT thuộc lĩnh vực đã chọn |
| TC-DT-REG-007 | Kế hoạch ĐT cũng hiển thị cột LV (nếu có) | -- | Kiểm tra tương tự | Đồng nhất cross-entity |

---

### BUG-DT-007: CTDT — lịch sử phê duyệt không auto-refresh — Thấp

**Phạm vi ảnh hưởng:** Tab Lịch sử phê duyệt, real-time UI update, mọi entity có phê duyệt

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-018 | Phê duyệt → Lịch sử update ngay | CTDT ở CHO_DUYET, login cb_pd_tw_01 | 1. Nhấn "Phê duyệt" 2. Xác nhận 3. KHÔNG F5, xem tab Lịch sử phê duyệt | Lịch sử cập nhật ngay: hiện entry mới (ngày, người duyệt, trạng thái) |
| TC-DT-019 | Từ chối → Lịch sử update ngay | CTDT ở CHO_DUYET | 1. Nhấn "Từ chối" + nhập lý do 2. Xem Lịch sử | Lịch sử hiện entry "Từ chối" ngay |
| TC-DT-REG-008 | KH ĐT phê duyệt → lịch sử auto-refresh | KH ĐT CHO_DUYET | Tương tự | Auto-refresh |
| TC-DT-REG-009 | Khóa học phê duyệt → lịch sử auto-refresh | -- | Tương tự | Auto-refresh |

---

### BUG-DT-008: Đề xuất ĐT "Đã tiếp nhận" — không có button tiếp luồng — Cao

**Phạm vi ảnh hưởng:** State machine Đề xuất ĐT, luồng end-to-end từ Đề xuất → CTDT/Khóa

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-020 | Đề xuất "Đã tiếp nhận" có button thao tác | Đề xuất ĐT ở "Đã tiếp nhận" | 1. Login cb_nv_tw_01 2. Vào DS Đề xuất 3. Mở bản ghi "Đã tiếp nhận" | Có button để thực hiện tiếp luồng (VD: "Chuyển CTDT", "Lên kế hoạch", hoặc nút transition tiếp) |
| TC-DT-021 | cb_pd cũng thấy action tương ứng | Login cb_pd_tw_01 | 1. Vào DS Đề xuất 2. Mở bản ghi "Đã tiếp nhận" | Hiển thị button phù hợp role CB PD |
| TC-DT-REG-010 | Trạng thái trước "Đã tiếp nhận" vẫn OK | Đề xuất ở trạng thái "Chờ xử lý" | 1. Mở 2. Kiểm tra actions | Button "Tiếp nhận" vẫn hiện đúng |

---

### BUG-DT-009: CTDT — text button "Hủy" hiện "Rút bản nháp" — Thấp

**Phạm vi ảnh hưởng:** UI label button, popup confirm, đồng nhất naming trạng thái "Đã hủy"

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-022 | Button "Hủy" hiện đúng text | CTDT DU_THAO | 1. Mở chi tiết 2. Kiểm tra button | Button hiện text "Hủy" (KHÔNG phải "Rút bản nháp") |
| TC-DT-023 | Popup xác nhận hiện "Hủy" | -- | 1. Nhấn button Hủy 2. Kiểm tra popup | Popup: "Bạn có chắc muốn hủy?" (đồng nhất với trạng thái "Đã hủy") |
| TC-DT-024 | Hủy thành công → trạng thái "Đã hủy" | -- | 1. Xác nhận Hủy 2. Kiểm tra danh sách | Bản ghi chuyển "Đã hủy" |

---

### BUG-DT-010: Khóa — thiếu thêm học viên thủ công + import — Cao

**Phạm vi ảnh hưởng:** Tab Học viên trong Khóa học, import Excel, DS điểm danh

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-025 | Thêm học viên thủ công | Khóa học đã tạo | 1. Vào chi tiết Khóa 2. Tab Học viên 3. Nhấn "Thêm mới" | Form thêm học viên: họ tên, đơn vị, SĐT... |
| TC-DT-026 | Tải file mẫu import | -- | 1. Nhấn "Tải file mẫu" | Download được file Excel template import học viên |
| TC-DT-027 | Import danh sách học viên từ file | Có file Excel mẫu đã điền | 1. Nhấn "Import" 2. Chọn file 3. Xác nhận | Import thành công, DS học viên hiện đúng |
| TC-DT-REG-011 | DS học viên khớp số lượng sau import | Import 10 HV | 1. Kiểm tra DS | Hiện 10 học viên |
| TC-DT-REG-012 | Điểm danh liên kết đúng học viên | Import xong | 1. Vào Lịch học 2. Điểm danh | DS điểm danh hiện đúng HV đã import |

---

### BUG-DT-011: Buổi học — Địa điểm/Link zoom bắt buộc sai — Cao

**Phạm vi ảnh hưởng:** Form buổi học (LICH_HOC), validation rules

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-028 | Lưu buổi học KHÔNG nhập Địa điểm/Link | Khóa học đang soạn | 1. Thêm buổi học 2. Bỏ trống Địa điểm + Link zoom 3. Nhấn Lưu | Lưu THÀNH CÔNG (không bắt buộc) |
| TC-DT-029 | Nhập Địa điểm → lưu OK | -- | 1. Nhập Địa điểm "Phòng A301" 2. Lưu | Lưu OK, xem lại hiện "Phòng A301" |
| TC-DT-REG-013 | Các trường BẮT BUỘC thật (tên buổi, ngày) vẫn validate | -- | 1. Bỏ trống tên buổi 2. Lưu | Hiện lỗi validate cho trường bắt buộc |

---

### BUG-DT-012: Buổi học — format ngày lỗi trong thông báo — Trung bình

**Phạm vi ảnh hưởng:** Toàn bộ message lỗi có ngày tháng, format date hệ thống

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-030 | Thông báo lỗi ngoài thời gian format dd/mm/yyyy | 1. Khóa: 01/06/2026 - 30/06/2026 2. Thêm buổi ngày 15/07/2026 3. Lưu | Thông báo lỗi: "Buổi học phải nằm trong khoảng 01/06/2026 - 30/06/2026" (dd/mm/yyyy) |
| TC-DT-REG-014 | Format ngày trong DS buổi học | 1. Xem DS buổi học | Cột ngày hiển thị dd/mm/yyyy |
| TC-DT-REG-015 | Format ngày cross-module (VV, HD...) | Spot-check 2-3 module | Ngày hiển thị dd/mm/yyyy đồng nhất |

---

### BUG-DT-013: Khóa — không hiển thị DS bài giảng để thêm — Cao

**Phạm vi ảnh hưởng:** Tab Bài giảng trong Khóa, cross-module Kho bài giảng

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-031 | DS bài giảng hiện để chọn thêm vào khóa | Kho bài giảng có ≥3 bài | 1. Mở Khóa học 2. Tab Bài giảng 3. Nhấn "Thêm bài giảng" | Hiển thị popup/modal DS bài giảng từ Kho để chọn |
| TC-DT-032 | Chọn + thêm bài giảng vào khóa | -- | 1. Tick chọn 2 bài 2. Xác nhận | 2 bài giảng được thêm vào khóa, hiện trong tab |
| TC-DT-REG-016 | Xóa bài giảng khỏi khóa | Đã thêm bài | 1. Bỏ chọn/xóa 1 bài | Bài bị xóa khỏi khóa, vẫn còn trong Kho |

---

### BUG-DT-014: Kho bài giảng — cache bản ghi cũ khi thêm mới — Trung bình

**Phạm vi ảnh hưởng:** Form thêm mới bài giảng, state management cache, cross-form

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-033 | Thêm mới sau chỉnh sửa — form rỗng | 1. Mở chỉnh sửa bài giảng A 2. Quay về DS 3. Nhấn "Thêm bài giảng" | Form RỖNG hoàn toàn (không cache data bài A) |
| TC-DT-034 | Thêm mới nhiều lần liên tiếp | 1. Thêm bài giảng B → Lưu 2. Nhấn "Thêm bài giảng" lần 2 | Form lần 2 RỖNG (không giữ data bài B) |
| TC-DT-REG-017 | Cross-form: CTDT thêm mới sau edit | 1. Sửa CTDT A 2. Quay DS 3. Thêm mới | Form rỗng |

---

### BUG-DT-015: Kho bài giảng — Mô tả bắt buộc sai — Cao

**Phạm vi ảnh hưởng:** Validation form Bài giảng, SRS field spec

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-035 | Thêm bài giảng KHÔNG nhập Mô tả → lưu OK | 1. Thêm mới bài giảng 2. Nhập tên + file 3. Bỏ trống Mô tả 4. Lưu | Lưu THÀNH CÔNG (Mô tả không bắt buộc per SRS) |
| TC-DT-036 | Nhập Mô tả → lưu OK | 1. Nhập đầy đủ + Mô tả 2. Lưu | Lưu OK, mô tả hiện khi xem lại |
| TC-DT-REG-018 | Các trường THỰC SỰ bắt buộc validate đúng | 1. Bỏ trống tên bài giảng 2. Lưu | Hiện lỗi validate tên bắt buộc |

---

### BUG-DT-016: Kho bài giảng — thừa cột Khóa học — Cao

**Phạm vi ảnh hưởng:** DS bài giảng, cấu trúc bảng columns

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-037 | DS bài giảng KHÔNG có cột "Khóa học" | 1. Vào Kho tài liệu, bài giảng 2. Kiểm tra columns | Bảng KHÔNG có cột "Khóa học" (bài giảng quản lý độc lập, liên kết khóa qua N-N) |
| TC-DT-REG-019 | Các cột cần có vẫn hiện | -- | Cột: Tên, Mô tả, Lĩnh vực, File, Trạng thái, Hành động |

---

### BUG-DT-017: Kho bài giảng — không preview PDF — Trung bình

**Phạm vi ảnh hưởng:** Preview file toàn hệ thống (TVV file, Biểu mẫu, CT HTPLDN)

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-DT-038 | Preview file PDF bài giảng | Bài giảng có file PDF | 1. Click xem file/preview | Hiển thị preview PDF inline (hoặc viewer) |
| TC-DT-039 | Preview file DOCX | Bài giảng có file DOCX | 1. Click preview | Preview hiện được (hoặc download fallback) |
| TC-DT-REG-020 | Preview PDF ở TVV file đính kèm | Xem chi tiết TVV có PDF | Click preview | Preview OK |
| TC-DT-REG-021 | Preview PDF ở Biểu mẫu | Biểu mẫu có file PDF | Click preview | Preview OK (liên quan BUG-BM-002) |

---

### BUG-DT-018: Đề kiểm tra — chuyển quản lý độc lập + tab Khóa — Task Cao

**Phạm vi ảnh hưởng:** DS Đề kiểm tra, Tab Khóa học, luồng gán đề, UI cấu trúc

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-040 | DS Đề kiểm tra quản lý độc lập | 1. Vào menu Đề kiểm tra | DS hiển thị thông tin đề (KHÔNG phân phối vào khóa ngay tại đây) |
| TC-DT-041 | Khóa học có tab "Đề kiểm tra" | 1. Mở chi tiết Khóa 2. Kiểm tra tabs | Có tab "Đề kiểm tra" (giống pattern tab Bài giảng) |
| TC-DT-042 | Chọn đề kiểm tra vào khóa | 1. Tab Đề kiểm tra 2. Nhấn "Thêm đề" 3. Chọn từ DS đề | Đề được gán vào khóa |
| TC-DT-REG-022 | Tab Bài giảng vẫn OK song song | 1. Kiểm tra tab Bài giảng | Vẫn hoạt động đúng, không ảnh hưởng |

---

### BUG-DT-019: Giảng viên — thừa thông tin vai trò — Cao

**Phạm vi ảnh hưởng:** DS Giảng viên, Tab Lịch học (buổi dạy), phân công GV

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-043 | DS Giảng viên KHÔNG có cột vai trò | 1. Vào Quản lý Giảng viên/Trợ giảng 2. Kiểm tra | DS chỉ hiện thông tin cá nhân GV (không có vai trò — vì vai trò theo từng lịch học) |
| TC-DT-044 | Vai trò GV/TG hiện trong Lịch học | 1. Mở Khóa → Lịch học → 1 buổi 2. Kiểm tra DS GV/TG | Vai trò hiển thị per-buổi: "Giảng viên" hoặc "Trợ giảng" |
| TC-DT-REG-023 | Thêm GV vào buổi học → chọn vai trò | 1. Thêm GV vào buổi 2. Chọn vai trò | Lưu đúng vai trò per buổi |

---

### BUG-DT-020: Giảng viên — lịch sử giảng dạy hiện mã — Cao

**Phạm vi ảnh hưởng:** Xem lịch sử GV, enum mapping → label hiển thị

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-DT-045 | Cột Thời gian hiện theo khóa học | 1. Mở GV → Lịch sử giảng dạy | Cột "Thời gian" hiện ngày bắt đầu - kết thúc khóa (dd/mm/yyyy - dd/mm/yyyy) |
| TC-DT-046 | Cột Vai trò hiện text | -- | Cột "Vai trò" hiện "Giảng viên" / "Trợ giảng" (KHÔNG phải mã enum) |
| TC-DT-047 | Cột Trạng thái hiện text | -- | Cột "Trạng thái" hiện "Đã kết thúc" (KHÔNG phải mã DA_KET_THUC) |
| TC-DT-REG-024 | Các trạng thái khác hiện text | GV có nhiều khóa | Kiểm tra "Đang diễn ra", "Chưa bắt đầu"... đều text tiếng Việt |

---

## IV. Quản lý Chuyên gia / Tư vấn viên

### BUG-TVV-001: Xem file đính kèm TVV bị lỗi — Cao

**Phạm vi ảnh hưởng:** Preview/download file cross-module (TVV, Biểu mẫu, Bài giảng, CT HTPLDN)

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-TVV-001 | Xem file đính kèm TVV | TVV có file đính kèm | 1. Login cb_nv_tw_01 2. TVV → chi tiết 3. Click xem file | Preview file hiển thị hoặc download OK (không lỗi) |
| TC-TVV-002 | Download file TVV | -- | 1. Click "Tải xuống" file đính kèm | File download đúng tên + nội dung |
| TC-TVV-REG-001 | Preview file VV (Hồ sơ yêu cầu) | VV có file | 1. Vào chi tiết VV 2. Click preview file | OK (cùng service file) |

---

### BUG-TVV-002: Thêm mới Tổ chức tư vấn báo "đã tồn tại" sai — Cao

**Phạm vi ảnh hưởng:** CRUD Tổ chức tư vấn, logic kiểm tra trùng, luồng thêm mới

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-TVV-003 | Thêm mới TC TV chưa tồn tại → OK | Tên TC mới unique | 1. Login cb_nv_tw_01 2. Tổ chức tư vấn → Thêm mới 3. Nhập tên unique 4. Lưu | Lưu thành công, KHÔNG báo "đã tồn tại" |
| TC-TVV-004 | Thêm mới TC TV trùng tên → báo lỗi hợp lệ | Đã có TC tên "ABC" | 1. Thêm mới TC tên "ABC" 2. Lưu | Báo lỗi trùng tên (hợp lệ) |
| TC-TVV-REG-002 | Sửa TC TV → lưu OK | TC đã tồn tại | 1. Sửa thông tin (không đổi tên) 2. Lưu | Lưu thành công |

---

### BUG-TVV-003: TC TV chờ duyệt — không hiện phê duyệt/từ chối — Cao

**Phạm vi ảnh hưởng:** SM-TCTV luồng phê duyệt, role CB PD, cross với phê duyệt TVV

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-TVV-005 | CB PD thấy button Phê duyệt/Từ chối | TC TV ở CHO_PHE_DUYET | 1. Login cb_pd_tw_01 2. Mở TC TV chờ duyệt | Hiển thị button "Phê duyệt" + "Từ chối" |
| TC-TVV-006 | Phê duyệt TC TV → chuyển HOAT_DONG | -- | 1. Nhấn "Phê duyệt" 2. Xác nhận | TC → HOAT_DONG |
| TC-TVV-007 | Từ chối TC TV + lý do | -- | 1. Nhấn "Từ chối" 2. Nhập lý do ≥10 ký tự 3. Xác nhận | TC → TU_CHOI + lý do lưu |
| TC-TVV-REG-003 | Phê duyệt TVV cá nhân vẫn OK | TVV CHO_PHE_DUYET | 1. Login cb_pd 2. Phê duyệt TVV | Hoạt động đúng (không regression) |

---

## V. Quản lý Vụ việc TGPL

### BUG-VV-001: Màn chỉnh sửa/xem chi tiết — nhấn "Sửa" về danh sách — Trung bình

**Phạm vi ảnh hưởng:** Navigation button Sửa, phân biệt Xem/Sửa, UX form

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-VV-001 | Màn chỉnh sửa KHÔNG có button "Sửa" | VV đang ở form chỉnh sửa | 1. Mở chỉnh sửa VV 2. Kiểm tra buttons | Form chỉnh sửa chỉ có: Lưu, Hủy (KHÔNG có button Sửa thừa) |
| TC-VV-002 | Màn xem chi tiết → nhấn Sửa → form chỉnh sửa | VV ở trạng thái cho phép sửa | 1. Xem chi tiết VV 2. Nhấn "Sửa" | Chuyển đến form chỉnh sửa (KHÔNG phải quay DS) |
| TC-VV-003 | Lưu form chỉnh sửa → quay DS | -- | 1. Sửa thông tin 2. Nhấn "Lưu" | Lưu OK + quay về DS (đồng nhất BUG-CHUNG-001 item 7) |
| TC-VV-REG-001 | Xem chi tiết → quay DS bằng breadcrumb | -- | 1. Xem chi tiết 2. Click breadcrumb DS | Quay DS đúng |

---

### BUG-VV-002: VV "Mới tạo" → Tiếp nhận bị lỗi — Cao

**Phạm vi ảnh hưởng:** Transition MOI_TAO → DA_TIEP_NHAN (SM-VUVIEC), luồng Lưu nháp → Tiếp nhận

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-VV-004 | VV "Mới tạo" (Lưu nháp) → Tiếp nhận | VV đã Lưu nháp (MOI_TAO) | 1. Login cb_nv_tw_01 2. Mở VV ở "Mới tạo" 3. Nhấn "Tiếp nhận" | Tiếp nhận thành công, trạng thái → DA_TIEP_NHAN |
| TC-VV-005 | Chỉnh sửa VV "Mới tạo" rồi Tiếp nhận | -- | 1. Mở chỉnh sửa VV 2. Sửa thông tin 3. Lưu 4. Nhấn "Tiếp nhận" | Cả sửa + tiếp nhận đều OK |
| TC-VV-REG-002 | Tiếp nhận từ trạng thái khác (nếu có) | VV CHO_TIEP_NHAN | 1. Nhấn Tiếp nhận | Chuyển trạng thái đúng SM-VUVIEC |
| TC-VV-REG-003 | Luồng tiếp: Tiếp nhận → Kiểm tra → Phân công | VV vừa tiếp nhận | 1. Tiếp tục thao tác kiểm tra HS 2. Phân công | Luồng end-to-end thông suốt |

---

### BUG-VV-003: Phân công — chỉ người trong đơn vị — Cao

**Phạm vi ảnh hưởng:** Logic filter phân công VV, cross-module TVV/TC TV, SRS FR-V.I-09

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-VV-006 | Phân công cho TVV ngoài đơn vị | VV ở DANG_KIEM_TRA, TVV đơn vị khác đang HOAT_DONG | 1. Nhấn Phân công 2. Tìm TVV ngoài đơn vị | TVV ngoài đơn vị HIỆN trong danh sách gợi ý |
| TC-VV-007 | Phân công cho TC TV ngoài đơn vị | TC TV đơn vị khác HOAT_DONG | 1. Chuyển thẻ "Tổ chức" 2. Tìm TC ngoài đơn vị | TC TV ngoài đơn vị HIỆN trong DS (không giới hạn đơn vị) |
| TC-VV-008 | Xác nhận phân công → thành công | -- | 1. Chọn TVV/TC 2. Xác nhận | Phân công OK, VV → DA_PHAN_CONG |
| TC-VV-REG-004 | BR-AUTH-08 DATA scope vẫn áp dụng cho VIEW | Login cb_nv_dp_01 | 1. Xem DS VV | Chỉ thấy VV đơn vị mình (scope dữ liệu giữ nguyên) |
| TC-VV-REG-005 | Phân công Hỏi đáp cũng không giới hạn đơn vị | HD ở TIẾP_NHẬN | 1. Phân công 2. Tìm TVV ngoài đơn vị | TVV ngoài đơn vị hiện (cross-check BUG-HD-003) |

---

### BUG-VV-004: VV "Đã phân công" vẫn hiện button Phân công — Thấp

**Phạm vi ảnh hưởng:** Button ẩn/hiện theo trạng thái, UI state-driven

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-VV-009 | VV "Đã phân công" — ẨN button Phân công | VV ở DA_PHAN_CONG | 1. Mở chi tiết/DS 2. Kiểm tra buttons | KHÔNG hiện button "Phân công" |
| TC-VV-010 | VV "Đang kiểm tra" — HIỆN button Phân công | VV ở DANG_KIEM_TRA | 1. Kiểm tra buttons | CÓ button "Phân công" |
| TC-VV-REG-006 | VV "Đang xử lý" — actions phù hợp trạng thái | VV DANG_XU_LY | Kiểm tra buttons | Chỉ hiện actions phù hợp (Cập nhật KQ, Trình PD...) |
| TC-VV-REG-007 | VV "Hoàn thành" — KHÔNG có actions chỉnh sửa | VV HOAN_THANH | Kiểm tra | Read-only, chỉ có "Xem" + "Đánh giá" |

---

## VII. Quản lý Biểu mẫu Hợp đồng

### BUG-BM-001: Không có menu DS tất cả biểu mẫu — Cao

**Phạm vi ảnh hưởng:** Sidebar navigation, menu entry point, UX access

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-BM-001 | Menu DS biểu mẫu hiện trong sidebar | 1. Login cb_nv_tw_01 2. Kiểm tra sidebar | Có menu "Biểu mẫu" hoặc "Thư viện biểu mẫu" dẫn đến `/bieu-mau/danh-sach` |
| TC-BM-002 | Click menu → hiện DS tất cả biểu mẫu | 1. Click menu Biểu mẫu | Hiển thị danh sách biểu mẫu (KHÔNG phải form thêm mới) |
| TC-BM-003 | Thêm mới từ DS | 1. Trên DS, nhấn "Thêm mới" | Chuyển đến form thêm mới biểu mẫu |
| TC-BM-REG-001 | Các submenu khác vẫn OK | -- | Kiểm tra menu Hỏi đáp, VV, TVV, ĐT | Không bị ảnh hưởng bởi thêm menu mới |

---

### BUG-BM-002: Preview file biểu mẫu + Tải xuống bị lỗi — Trung bình

**Phạm vi ảnh hưởng:** File preview toàn hệ thống, download file, cross-module

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-BM-004 | Preview file biểu mẫu (PDF) | Biểu mẫu có file PDF | 1. Click "Xem" file 2. Kiểm tra | Preview hiển thị nội dung PDF |
| TC-BM-005 | Preview file biểu mẫu (DOCX) | Biểu mẫu có file DOCX | 1. Click "Xem" file | Preview hoặc tải về để xem |
| TC-BM-006 | Tải xuống file biểu mẫu | -- | 1. Nhấn "Tải xuống" | Download file thành công, nội dung đúng |
| TC-BM-REG-002 | Download file CT HTPLDN | CT có file | 1. Download file đính kèm CT | OK |
| TC-BM-REG-003 | Download file Bài giảng | Bài giảng có file | 1. Download | OK (cross-check BUG-DT-017) |

---

## XI. Quản lý KH CT HTPLDN

### BUG-CT-001: Thêm mới — file đính kèm bị lỗi — Cao

**Phạm vi ảnh hưởng:** Upload file trong CT HTPLDN, cross-module file upload service

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-CT-001 | Upload file khi thêm mới CT | 1. Login cb_nv_tw_01 2. CT HTPLDN → Thêm mới 3. Nhập đủ thông tin + Upload file PDF 4. Lưu | Lưu THÀNH CÔNG, file đính kèm được ghi nhận |
| TC-CT-002 | Upload nhiều file | 1. Upload 3 file (PDF + DOC + XLSX) 2. Lưu | Tất cả file lưu OK |
| TC-CT-003 | Xem lại file đã upload | 1. Mở chi tiết CT 2. Kiểm tra file | Hiển thị DS file, click xem/download được |
| TC-CT-REG-001 | Chỉnh sửa CT → upload file bổ sung | CT đã tạo | 1. Sửa CT (DU_THAO) 2. Upload thêm file 3. Lưu | File mới lưu + file cũ vẫn giữ |
| TC-CT-REG-002 | File upload CTDT (đào tạo) vẫn OK | -- | 1. CTDT → upload file | OK (cross-module BUG-DT-002) |

---

### BUG-CT-002: Mục tiêu — danh sách chưa hiển thị dữ liệu — Trung bình

**Phạm vi ảnh hưởng:** Field Mục tiêu hiển thị, mapping data store → UI

| TC ID | Mô tả | Precondition | Bước thực hiện | Kết quả mong đợi |
|-------|--------|--------------|----------------|-------------------|
| TC-CT-004 | Cột Mục tiêu hiện dữ liệu trên DS | CT đã nhập Mục tiêu | 1. Xem DS CT HTPLDN 2. Kiểm tra cột Mục tiêu | Hiển thị giá trị Mục tiêu đã nhập (có thể truncate nếu dài) |
| TC-CT-005 | Xem chi tiết → Mục tiêu đầy đủ | -- | 1. Mở chi tiết CT | Trường Mục tiêu hiện text đầy đủ |
| TC-CT-REG-003 | Thêm mới CT → nhập Mục tiêu → lưu | -- | 1. Thêm mới 2. Nhập Mục tiêu dài 3. Lưu 4. Xem lại | Data round-trip đúng |

---

### BUG-CT-003: Chi tiết — thừa tab "Tài liệu" — Trung bình

**Phạm vi ảnh hưởng:** Tab layout xem chi tiết CT, UX tab count

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-CT-006 | Xem chi tiết CT — KHÔNG có tab "Tài liệu" | 1. Mở chi tiết CT HTPLDN 2. Kiểm tra các tab | KHÔNG hiện tab "Tài liệu" (đã ẩn) |
| TC-CT-007 | Các tab khác vẫn đúng | -- | Kiểm tra tab: Thông tin chung, Mục tiêu, Đợt báo cáo (nếu có) | Các tab còn lại hoạt động đúng |
| TC-CT-REG-004 | File đính kèm hiện ở đâu? | CT có file | 1. Xem chi tiết | File đính kèm hiện trong tab Thông tin chung hoặc section riêng (KHÔNG cần tab Tài liệu riêng) |

---

### BUG-CT-004: Đợt báo cáo — gán với CT + thiếu phạm vi người nộp — Cao

**Phạm vi ảnh hưởng:** Entity ĐỢT_BÁO_CÁO tách độc lập, SM-DOT-BC, quản lý phạm vi, tiến độ nộp

| TC ID | Mô tả | Bước thực hiện | Kết quả mong đợi |
|-------|--------|----------------|-------------------|
| TC-CT-008 | Đợt BC quản lý ĐỘC LẬP (không gắn CT cụ thể) | 1. Vào menu Đợt báo cáo 2. Thêm mới | Form thêm mới KHÔNG bắt buộc chọn CT kế hoạch (quản lý độc lập) |
| TC-CT-009 | Đợt BC có chọn phạm vi người nộp | 1. Thêm mới/chỉnh sửa đợt BC 2. Kiểm tra form | Có trường/section "Phạm vi người nộp báo cáo" (chọn đơn vị/cấp) |
| TC-CT-010 | Xem tiến độ nộp BC | Đợt BC đã tạo + phạm vi | 1. Mở chi tiết đợt 2. Xem tiến độ | Hiển thị DS đơn vị trong phạm vi + trạng thái nộp (đã nộp/chưa nộp) |
| TC-CT-011 | Tạo đợt BC → chọn loại kỳ | -- | 1. Thêm đợt 2. Chọn loại: Sơ bộ 6 tháng / Sơ bộ năm / Tròn năm | Lưu đúng loại kỳ |
| TC-CT-REG-005 | SM-DOT-BC vẫn hoạt động đúng | Đợt BC ở TAO_DOT | 1. Lập BC 2. Trình duyệt 3. PD duyệt | Luồng state chuyển đúng: TAO_DOT → DANG_LAP_BC → CHO_DUYET_KQ → DA_DUYET_KQ |

---

## Tổng hợp — Regression Matrix theo loại fix

Khi dev fix các bug trên, CẦN regression test theo nhóm ảnh hưởng chéo:

| Loại fix | Bug liên quan | Vùng regression cần check |
|----------|---------------|---------------------------|
| **File preview/download** | BUG-DT-017, BUG-TVV-001, BUG-BM-002, BUG-CT-001 | Toàn bộ module có file: TVV, Bài giảng, Biểu mẫu, CT HTPLDN, VV (hồ sơ) |
| **Enum → text label** | BUG-HD-002, BUG-DT-020 | Mọi nơi hiển thị trạng thái: DS + chi tiết + popup + lịch sử (toàn HT) |
| **Validation bắt buộc/không bắt buộc** | BUG-DT-011, BUG-DT-015 | Mọi form CRUD: kiểm tra field required match SRS |
| **Button ẩn/hiện theo state** | BUG-DT-008, BUG-VV-004, BUG-TVV-003 | Mọi entity có SM: HD, VV, CTDT, KH ĐT, CT HTPLDN, TVV, TC TV |
| **Popup layout overlap** | BUG-HD-001 | Mọi popup confirm: HD, VV, CTDT, Khóa, CT HTPLDN |
| **DS filter/phân công đầy đủ** | BUG-HD-003, BUG-VV-003 | Auto-filter phân công: HD (FR-II-06), VV (FR-V.I-09), TVCS (FR-XII) |
| **Menu/navigation** | BUG-HD-004, BUG-BM-001 | Sidebar per role: TVV menu, BM menu, verify role khác không mất |
| **Cache/form state** | BUG-DT-014 | Mọi form Thêm mới sau Edit: CTDT, Khóa, Bài giảng, VV |
| **UI đồng nhất** | BUG-CHUNG-001 | Spot-check 5 module: icon actions, tab count, filter nâng cao, button text |

---

## Tổng TC Count

| Module | Verify trực tiếp | Regression | Tổng |
|--------|-----------------|------------|------|
| 0. Chung | 9 | 6 | 15 |
| II. Hỏi đáp | 13 | 9 | 22 |
| III. Đào tạo | 47 | 24 | 71 |
| IV. TVV/CG | 7 | 3 | 10 |
| V. Vụ việc | 10 | 7 | 17 |
| VII. Biểu mẫu | 6 | 3 | 9 |
| XI. CT HTPLDN | 11 | 5 | 16 |
| **Tổng** | **103** | **57** | **160** |

---

## Hướng dẫn thực hiện

1. **Ưu tiên verify trực tiếp trước** (103 TC) — confirm bug đã fix
2. **Chạy regression theo nhóm loại fix** — nếu fix file preview → test cross-module file
3. **Priority order:** Cao → Trung bình → Thấp
4. **Account:** Dùng đúng account trong bug report
5. **2-source verify:** Bug functional cần verify cả API (Network tab) + UI hiển thị
6. **Rerun safe:** Nếu rerun lần 2+, thêm timestamp vào tên bản ghi seed (VD: `"HD Test 20260527-1030"`) để tránh collide dữ liệu cũ

---

## Environment & Execution Setup

| Hạng mục | Giá trị |
|----------|---------|
| **App URL** | http://103.172.236.130:3000/ |
| **Browser** | Chrome (latest) / Edge — resolution 1920×1080 |
| **OTP bypass** | Mọi account nhập `666666` |
| **Password chung** | `Secret@123` cho tất cả account |
| **Clear trước test** | Clear browser cache + cookies trước mỗi session mới |
| **Network tab** | Mở DevTools > Network trước mỗi TC functional |
| **Test file assets** | Chuẩn bị sẵn: 1 file PDF (~2MB), 1 file DOCX (~1MB), 1 file XLSX (~500KB), 1 file PDF >20MB (reject test), 1 file tên tiếng Việt dấu `"Báo cáo năm 2026.pdf"` |

### Account Matrix (đầy đủ — từ users.csv)

| Account | Vai trò | Đơn vị | Dùng cho TC |
|---------|---------|--------|-------------|
| `cb_nv_tw_01` | CB Nghiệp vụ TW | Cục BTTP - BTP | Tạo/sửa/xóa, seed data chính |
| `cb_nv_tw_02` | CB Nghiệp vụ TW | Cục BTTP - BTP | Fallback nếu `_01` lock |
| `cb_pd_tw_01` | CB Phê duyệt TW | Cục BTTP - BTP | Phê duyệt/từ chối CTDT, TC TV, CT HTPLDN |
| `cb_nv_dp_01` | CB Nghiệp vụ ĐP | Sở TP An Giang | Verify BR-AUTH-08 data scope ĐP, VV-REG-004 |
| `cb_pd_dp_01` | CB Phê duyệt ĐP | Sở TP An Giang | Phê duyệt cấp ĐP |
| `cb_nv_bn_01` | CB Nghiệp vụ BN | Bộ KH&ĐT | Verify data scope BN |
| `tvv_r11_mailfix` | Tư vấn viên | — | Verify menu TVV + phản hồi HD |
| `huongcg` | Chuyên gia (CG) | Đoàn LS Hà Nội | Verify CG menu + phân công |
| `nht_01` | Người hỗ trợ (NHT) ĐP | Sở TP An Giang | Verify NHT xử lý VV |
| `nht_02` | NHT ĐP | Sở TP Đà Nẵng | Verify NHT ngoài đơn vị |
| `nht_btp_tw_audit_r30` | NHT TW | Cục BTTP - BTP | Verify NHT cấp TW |
| `9999999990` | Doanh nghiệp | — | Verify role DN (nếu cần) |
| `qtht_01` | QTHT | — | Admin config, DM |

### Execution Order (theo Priority + Dependency)

```
Phase 0: Chuẩn bị test file assets (PDF, DOCX, XLSX, >20MB, tên VN)
Phase 1: Seed data (xem SEED-01→09, ~75 phút, hoặc nhờ dev script)
Phase 2: Verify bug Cao (21 bug) → chạy trước
Phase 3: Verify bug Trung bình (14 bug)
Phase 4: Verify bug Thấp (5 bug)
Phase 5: Regression matrix cross-module
Phase 6: E2E integration (6 TC, ~87 phút) — chạy SAU Phase 2-4 PASS
Phase 7: Audit log spot-check (5 TC)
```

### Exit Criteria

| Level | Điều kiện |
|-------|----------|
| **Ship UAT** | 100% TC Verify (Cao) PASS + ≥90% TC Verify (TB+Thấp) PASS + 0 Critical/Major mới + E2E 6/6 PASS |
| **Ship Production** | 100% TC Verify PASS + 100% TC Regression PASS + E2E 6/6 + Audit 5/5 |
| **Block ship** | Bất kỳ TC Verify (Cao) FAIL = block. Regression Critical FAIL = block |
| **Allowed fail** | Regression severity Thấp/Trung bình: tối đa 3 FAIL được phép (log bug + plan fix sprint sau) |
| **Escalation** | Bug mới khi verify → log ngay theo bug-report template + notify PM + tag "post-fix-regression" |

### Cleanup/Reset cho Rerun

Nếu cần chạy lại toàn bộ (regression round 2+):
1. Thêm timestamp vào tên bản ghi seed: `"CTDT Test-R2-20260528"`
2. Hoặc nhờ dev truncate bảng test data + re-seed
3. Account không cần reset (persistent)

---

## End-to-End Integration Test (1 TC full-flow per module)

> **Mục đích:** Sau dev fix ALL bugs → chạy 1 TC xuyên suốt toàn bộ state machine mỗi module. Cover cả happy path + 1 rejection/resubmit path.

---

### TC-E2E-001: Hỏi đáp — Full flow + Rejection path

**Happy path:** Tạo → Tiếp nhận → Phân công `tvv_r11_mailfix` → TVV phản hồi rich text → Gửi PD → PD duyệt → Công khai → Hoàn thành
**Rejection path:** Tạo HD#2 → ... → Gửi PD → PD TỪ CHỐI (lý do >10 ký tự) → quay ĐANG_XỬ_LÝ → sửa phản hồi → Gửi PD lại → Duyệt

| Bước | Account | Thao tác | Verify bug fix |
|------|---------|----------|----------------|
| 1 | cb_nv_tw_01 | Thêm mới HD: LV "Lao động", kênh "Trực tiếp" | Quay DS sau lưu (CHUNG-001#7) |
| 2 | cb_nv_tw_01 | "Tiếp nhận" HD | Popup layout OK (HD-001). Trạng thái text (HD-002) |
| 3 | cb_nv_tw_01 | "Phân công" → chọn **`tvv_r11_mailfix`** (phải chỉ định account này) | DS ≥9 TVV (HD-003) |
| 4 | tvv_r11_mailfix | Login → Sidebar có "Hỏi đáp pháp luật" | Menu hiện (HD-004) |
| 5 | tvv_r11_mailfix | Mở HD → Nhập phản hồi rich text bold+list, >5000 ký tự → Lưu | Editor OK (HD-005). XSS sanitize: nhập `<script>alert(1)</script>` → stripped |
| 6 | tvv_r11_mailfix | "Gửi phê duyệt" | HD → CHỜ PHÊ DUYỆT |
| 7 | cb_pd_tw_01 | "Phê duyệt" | HD → ĐÃ DUYỆT. Tab count cập nhật (CHUNG-001#2) |
| 8 | cb_nv_tw_01 | "Công khai" | HD → CÔNG KHAI |
| 9 | cb_nv_tw_01 | "Hoàn thành" | HD → HOÀN THÀNH |
| 10 | cb_nv_tw_01 | Xem chi tiết → style + icon actions | Style (CHUNG-001#3), icon (CHUNG-001#6) |
| **Rejection** | | | |
| 11 | cb_nv_tw_01 | Tạo HD#2 → Tiếp nhận → Phân công → Phản hồi → Gửi PD | Repeat bước 1-6 với HD#2 |
| 12 | cb_pd_tw_01 | "Từ chối" + lý do ≥10 ký tự | HD#2 → ĐANG_XỬ_LÝ (bounce-back) |
| 13 | tvv_r11_mailfix | Sửa phản hồi → "Gửi PD lại" | HD#2 → CHỜ PHÊ DUYỆT (re-submit OK) |
| 14 | cb_pd_tw_01 | "Phê duyệt" | HD#2 → ĐÃ DUYỆT. Lịch sử PD ghi 2 entry |

**PASS criteria:** 14 bước thông suốt, rejection path quay đúng state + re-submit OK.

---

### TC-E2E-002: Đào tạo — Full flow 3 cấp + Rejection CTDT

**Happy path:** KH(duyệt) → CTDT(duyệt) → Khóa + Buổi học + Bài giảng + HV + Đề KT → Duyệt Khóa → Công khai → Diễn ra → Kết thúc
**Rejection path:** CTDT#2 gửi PD → TỪ CHỐI → sửa → gửi lại → Duyệt (refinement Cách 2: TU_CHOI → CHO_DUYET trực tiếp)

| Bước | Account | Thao tác | Verify bug fix |
|------|---------|----------|----------------|
| 1 | cb_nv_tw_01 | Tạo KH ĐT + upload file PDF | Upload OK (DT-002). Cột Hành động hiện (DT-001) |
| 2 | cb_nv_tw_01 | "Gửi PD" KH | KH → CHO_DUYET |
| 3 | cb_pd_tw_01 | Phê duyệt KH | KH → DA_DUYET. Lịch sử auto-refresh (DT-007) |
| 4 | cb_nv_tw_01 | "Công khai" KH | KH → DA_CONG_KHAI |
| 5 | cb_nv_tw_01 | Tạo CTDT: KH cha=DA_CONG_KHAI, LV "Lao động", ngân sách 150000000 | LV hiện cột (DT-006). Ngân sách format 150.000.000 (DT-004). Sửa≠Xem (DT-005) |
| 6 | cb_nv_tw_01 | Gửi PD CTDT → cb_pd duyệt | CTDT → DA_DUYET |
| 7 | cb_nv_tw_01 | Tạo Khóa: ngày 01-15/07/2026, GV chọn | Bỏ trống Địa điểm → lưu OK (note: DT-011 là ở **Buổi học** bước 9) |
| 8 | cb_nv_tw_01 | Tab Bài giảng → "Thêm" → chọn từ Kho | DS bài giảng hiện (DT-013) |
| 9 | cb_nv_tw_01 | Thêm Buổi học: ngày 05/07, bỏ trống Địa điểm/Zoom → Lưu | Lưu OK không bắt buộc (DT-011). Thử ngày 20/07 → lỗi format dd/mm/yyyy (DT-012) |
| 10 | cb_nv_tw_01 | Tab Học viên → "Thêm thủ công" + "Import file mẫu" | Import OK (DT-010) |
| 11 | cb_nv_tw_01 | Tab Đề kiểm tra → "Thêm đề" → chọn từ DS | Đề KT gán OK (DT-018 structure mới) |
| 12 | cb_nv_tw_01 | Gửi PD Khóa → duyệt → Công khai → Diễn ra → Kết thúc | Full SM-KHOAHOC |
| **Rejection** | | | |
| 13 | cb_nv_tw_01 | Tạo CTDT#2 → Gửi PD | CTDT#2 → CHO_DUYET |
| 14 | cb_pd_tw_01 | "Từ chối" + lý do ≥10 ký tự | CTDT#2 → TU_CHOI |
| 15 | cb_nv_tw_01 | Sửa CTDT#2 → "Gửi PD lại" | CTDT#2 → CHO_DUYET trực tiếp (Cách 2, KHÔNG qua DU_THAO) |
| 16 | cb_pd_tw_01 | Duyệt CTDT#2 | CTDT#2 → DA_DUYET |

**PASS criteria:** 16 bước cover 3 cấp + buổi học validation + rejection Cách 2.

---

### TC-E2E-003: Vụ việc — Full flow + Từ chối PD

**Happy path:** Lưu nháp → Tiếp nhận → Kiểm tra → Phân công NHT ngoài đơn vị → Xử lý → Trình PD → Duyệt → Hoàn thành
**Rejection path:** VV#2 → ... → Trình PD → PD từ chối → quay DANG_XU_LY → sửa → Trình lại → Duyệt

| Bước | Account | Thao tác | Verify bug fix |
|------|---------|----------|----------------|
| 1 | cb_nv_tw_01 | Thêm VV → "Lưu nháp" | Form không có button "Sửa" thừa (VV-001) |
| 2 | cb_nv_tw_01 | "Tiếp nhận" từ MỚI_TẠO | OK không lỗi (VV-002) |
| 3 | cb_nv_tw_01 | "Kiểm tra HS" → Đạt | VV → DANG_KIEM_TRA |
| 4 | cb_nv_tw_01 | "Phân công" → thẻ Cá nhân → chọn `nht_02` (NHT Đà Nẵng — **ngoài đơn vị** TW) | Hiện trong DS (VV-003). Phân công OK |
| 5 | cb_nv_tw_01 | Check VV ĐÃ PHÂN CÔNG | Button "Phân công" ẨN (VV-004) |
| 6 | nht_02 | Login NHT → xử lý VV → cập nhật KQ → "Trình PD" | VV → CHO_PHE_DUYET |
| 7 | cb_pd_tw_01 | "Phê duyệt" | VV → DA_DUYET |
| 8 | cb_nv_tw_01 | "Hoàn thành" | VV → HOAN_THANH. Chỉ Xem + Đánh giá |
| **Rejection** | | | |
| 9 | cb_nv_tw_01 | Tạo VV#2 full advance → Trình PD | VV#2 → CHO_PHE_DUYET |
| 10 | cb_pd_tw_01 | "Từ chối" + lý do | VV#2 → DANG_XU_LY |
| 11 | nht_02 | Sửa KQ → "Trình PD lại" | VV#2 → CHO_PHE_DUYET |
| 12 | cb_pd_tw_01 | Duyệt | VV#2 → DA_DUYET |

**PASS criteria:** 12 bước, phân công ngoài ĐV + rejection path OK.

---

### TC-E2E-004: TVV/Tổ chức TV — Full flow + Từ chối TVV

**Happy path:** Tạo TVV → Thẩm định → PD → HOẠT_ĐỘNG → Phân công HD + VV. Tạo TC TV → PD.
**Rejection path:** TVV#2 → Trình PD → TỪ CHỐI → quay CHO_THAM_DINH → thẩm định lại → Trình → Duyệt

| Bước | Account | Thao tác | Verify bug fix |
|------|---------|----------|----------------|
| 1 | cb_nv_tw_01 | Tạo TVV: upload file PDF đính kèm | Lưu OK |
| 2 | cb_nv_tw_01 | "Gửi thẩm định" → Thẩm định 4 tiêu chí → "Trình PD" | TVV → CHO_PHE_DUYET |
| 3 | cb_pd_tw_01 | Phê duyệt TVV | TVV → HOAT_DONG |
| 4 | cb_nv_tw_01 | Xem chi tiết TVV → click file | Preview OK (TVV-001) |
| 5 | cb_nv_tw_01 | Tạo TC TV tên unique → "Gửi PD" | Lưu OK (TVV-002). TC → CHO_PHE_DUYET |
| 6 | cb_pd_tw_01 | Thấy button PD/TC → "Phê duyệt" TC TV | Buttons hiện (TVV-003). TC → HOAT_DONG |
| 7 | cb_nv_tw_01 | Hỏi đáp → Phân công HD cho TVV vừa duyệt | TVV mới hiện DS (HD-003 cross) |
| 8 | cb_nv_tw_01 | Vụ việc → Phân công VV cho TVV vừa duyệt | TVV hiện DS (VV-003 cross) |
| **Rejection** | | | |
| 9 | cb_nv_tw_01 | Tạo TVV#2 → Thẩm định → "Trình PD" | TVV#2 → CHO_PHE_DUYET |
| 10 | cb_pd_tw_01 | "Từ chối" + lý do | TVV#2 → TU_CHOI |
| 11 | cb_nv_tw_01 | TVV#2 → "Gửi thẩm định lại" | TVV#2 → CHO_THAM_DINH (re-submit) |
| 12 | cb_nv_tw_01 | Thẩm định lại → "Trình PD" → cb_pd duyệt | TVV#2 → HOAT_DONG |

**PASS criteria:** 12 bước, file preview + rejection re-submit + cross-module phân công.

---

### TC-E2E-005: CT HTPLDN — Full flow bao gồm DA_CONG_BO + Đợt BC full SM

**Happy path:** Tạo CT → Duyệt → Công bố → Kích hoạt → Tạm dừng → Tiếp tục → Tạo Đợt BC → Lập BC → Trình duyệt KQ → Duyệt KQ → Hoàn thành CT
**Rejection path:** CT#2 trình PD → Từ chối → quay DU_THAO → sửa → Trình lại → Duyệt

| Bước | Account | Thao tác | Verify bug fix |
|------|---------|----------|----------------|
| 1 | cb_nv_tw_01 | Thêm CT: upload file PDF + Mục tiêu dài | Upload OK (CT-001). Mục tiêu lưu |
| 2 | cb_nv_tw_01 | Xem DS → cột Mục tiêu | Hiện dữ liệu (CT-002) |
| 3 | cb_nv_tw_01 | "Trình PD" | CT → CHO_PHE_DUYET |
| 4 | cb_pd_tw_01 | "Phê duyệt" | CT → DA_DUYET |
| 5 | cb_nv_tw_01 | "Công bố" (đẩy Cổng PLQG) | CT → **DA_CONG_BO** (P0-4 fix) |
| 6 | cb_nv_tw_01 | "Kích hoạt" | CT → DANG_THUC_HIEN |
| 7 | cb_nv_tw_01 | "Tạm dừng" + nhập lý do | CT → TAM_DUNG |
| 8 | cb_nv_tw_01 | "Tiếp tục" | CT → DANG_THUC_HIEN |
| 9 | cb_nv_tw_01 | Xem chi tiết → kiểm tra tabs | KHÔNG có tab "Tài liệu" (CT-003) |
| 10 | cb_nv_tw_01 | Menu "Đợt báo cáo" → Thêm mới (ĐỘC LẬP) | Không bắt buộc chọn CT (CT-004) |
| 11 | cb_nv_tw_01 | Chọn phạm vi người nộp + loại kỳ "Sơ bộ 6 tháng" | Phạm vi OK (CT-004) |
| 12 | cb_nv_tw_01 | "Lập báo cáo" | Đợt → DANG_LAP_BC |
| 13 | cb_nv_tw_01 | "Trình duyệt KQ" | Đợt → CHO_DUYET_KQ (P0-5 fix: test full SM-DOT-BC) |
| 14 | cb_pd_tw_01 | "Duyệt KQ" | Đợt → DA_DUYET_KQ |
| 15 | cb_pd_tw_01 | "Hoàn thành CT" (tất cả đợt BC xong) | CT → HOAN_THANH |
| **Rejection** | | | |
| 16 | cb_nv_tw_01 | Tạo CT#2 → "Trình PD" | CT#2 → CHO_PHE_DUYET |
| 17 | cb_pd_tw_01 | "Từ chối" + lý do | CT#2 → DU_THAO |
| 18 | cb_nv_tw_01 | Sửa CT#2 → "Trình PD lại" | CT#2 → CHO_PHE_DUYET |
| 19 | cb_pd_tw_01 | Duyệt CT#2 | CT#2 → DA_DUYET |

**PASS criteria:** 19 bước cover full SM-KH-CTHTPL + SM-DOT-BC + rejection + Tạm dừng/Tiếp tục.

---

### TC-E2E-006: Biểu mẫu — Full flow Menu → CRUD → Preview → Download + File edge cases

| Bước | Account | Thao tác | Verify bug fix |
|------|---------|----------|----------------|
| 1 | cb_nv_tw_01 | Sidebar → menu "Biểu mẫu" | Menu hiện (BM-001) |
| 2 | cb_nv_tw_01 | Click → DS biểu mẫu | DS hiện |
| 3 | cb_nv_tw_01 | Tạo Thư mục: "HĐ Lao động", LV "Lao động" | Lưu OK |
| 4 | cb_nv_tw_01 | Thêm BM: upload PDF 2MB → Lưu | Upload OK, quay DS (CHUNG-001#7) |
| 5 | cb_nv_tw_01 | Click "Xem" file PDF | Preview OK (BM-002) |
| 6 | cb_nv_tw_01 | "Tải xuống" | Download OK |
| 7 | cb_nv_tw_01 | Thêm BM#2: upload file tên VN `"Mẫu hợp đồng 2026.docx"` | Upload OK |
| 8 | cb_nv_tw_01 | Thêm BM#3: upload file >20MB | Reject với thông báo lỗi rõ ràng |
| 9 | cb_nv_tw_01 | Sửa BM#1 → thay file mới → Lưu | File mới thay thế, file cũ không còn |
| 10 | cb_nv_tw_01 | Xóa BM#2 → xác nhận | Soft delete OK |
| 11 | cb_nv_tw_01 | Cột Hành động: icons + tooltip | Format đúng (CHUNG-001#6) |

**PASS criteria:** 11 bước cover menu + CRUD + file edge cases + preview/download.

---

### Tổng hợp E2E

| TC ID | Module | Số bước | Bug cover | Rejection path | Est. time |
|-------|--------|---------|-----------|----------------|-----------|
| TC-E2E-001 | Hỏi đáp | 14 | 7 bug | PD từ chối → re-submit | ~18 phút |
| TC-E2E-002 | Đào tạo | 16 | 11 bug | CTDT từ chối → re-submit Cách 2 | ~30 phút |
| TC-E2E-003 | Vụ việc | 12 | 5 bug | PD từ chối VV → re-submit | ~15 phút |
| TC-E2E-004 | TVV/TC TV | 12 | 5 bug | TVV từ chối → re-thẩm định | ~18 phút |
| TC-E2E-005 | CT HTPLDN | 19 | 5 bug | CT từ chối + full Đợt BC SM | ~22 phút |
| TC-E2E-006 | Biểu mẫu | 11 | 3 bug | File edge cases | ~10 phút |
| **Tổng** | **6 module** | **84 bước** | **36/40** | **6 rejection paths** | **~113 phút** |

---

## Audit Log Spot-Check (5 TC — counted in total)

| TC ID | Priority | Transition | Account | Bước | Expected |
|-------|----------|-----------|---------|------|----------|
| TC-AUDIT-001 | Trung bình | HD: MOI → TIEP_NHAN | cb_nv_tw_01 | 1. Tiếp nhận HD 2. Menu QTHT → Nhật ký HT 3. Search mã HD | Entry: action "Tiếp nhận", user, timestamp, old→new state |
| TC-AUDIT-002 | Trung bình | VV: DANG_KIEM_TRA → DA_PHAN_CONG | cb_nv_tw_01 | 1. Phân công VV 2. Nhật ký | Entry: "Phân công", NHT/TVV assigned |
| TC-AUDIT-003 | Trung bình | CTDT: DU_THAO → CHO_DUYET | cb_nv_tw_01 | 1. Gửi PD 2. Nhật ký | Entry: "Gửi phê duyệt" |
| TC-AUDIT-004 | Trung bình | TC TV: CHO_PHE_DUYET → HOAT_DONG | cb_pd_tw_01 | 1. Phê duyệt 2. Nhật ký | Entry: "Phê duyệt", nguoi_duyet |
| TC-AUDIT-005 | Trung bình | CT: DA_DUYET → DANG_THUC_HIEN | cb_nv_tw_01 | 1. Kích hoạt 2. Nhật ký | Entry: "Kích hoạt" |

**Seed dependency:** TC-AUDIT chạy SAU SEED advance + TC verify tương ứng (bản ghi phải ở đúng state trước transition).

---

## Hướng dẫn Seed Data — Tạo dữ liệu test từng bước

> **Nguyên tắc QUAN TRỌNG (fix P0-1):**
> - Seed **NHIỀU bản ghi riêng** per state cần test. KHÔNG advance 1 bản ghi duy nhất qua hết state.
> - VD Module HD: tạo HD-A giữ ở MỚI, HD-B advance đến TIẾP_NHẬN, HD-C đến ĐANG_XỬ_LÝ...
> - Mỗi bản ghi seed thêm suffix để phân biệt: `"HD Test MỚI"`, `"HD Test TIẾP_NHẬN"`, `"HD Test ĐANG_XỬ_LÝ"`

> **App URL:** http://103.172.236.130:3000/
> **Account seed chính:** `cb_nv_tw_01` (tạo) + `cb_pd_tw_01` (phê duyệt)
> **OTP:** `666666` | **Password:** `Secret@123`

---

### SEED-01: Hỏi đáp Pháp luật (Module II) — Tạo 5 bản ghi ở 5 state

**SM:** MOI → TIEP_NHAN → DANG_XU_LY → CHO_PHE_DUYET → DA_DUYET → CONG_KHAI → HOAN_THANH

| Bản ghi | State mục tiêu | Dùng cho TC | Cách tạo |
|---------|---------------|-------------|----------|
| HD-A | MỚI | TC-HD-001 (popup) | Bước 1 chỉ Lưu |
| HD-B | TIẾP_NHẬN | TC-HD-004 (text state), TC-HD-006 (phân công) | Bước 1 + Bước 2 |
| HD-C | ĐANG_XỬ_LÝ (phân công cho `tvv_r11_mailfix`) | TC-HD-009/010/011 (TVV phản hồi) | Bước 1→3, chỉ định tvv_r11_mailfix |
| HD-D | CHỜ_PHÊ_DUYỆT | TC regression | Bước 1→4 |
| HD-E | CÔNG_KHAI | TC-HD-REG-009 (Cổng PLQG render) | Bước 1→5→ Công khai |

#### Bước 1: Tạo bản ghi MỚI

| # | Account | Thao tác | Field values |
|---|---------|----------|--------------|
| 1 | cb_nv_tw_01 | Menu "Hỏi đáp pháp luật" → "Thêm mới" | |
| 2 | | Điền form | Lĩnh vực: `Lao động` / Nội dung: `"DN 50 LĐ hỏi phép năm tối thiểu"` / Kênh: `Trực tiếp` / Tên: `Nguyễn Văn Test` / Mức độ: `Thường` |
| 3 | | "Lưu" | → State MỚI. Repeat 5 lần cho HD-A→E (đổi tên suffix) |

#### Bước 2: Advance → TIẾP_NHẬN (cho HD-B,C,D,E)

| # | Thao tác |
|---|----------|
| 1 | Mở HD-B/C/D/E → "Tiếp nhận" → popup → Ghi chú optional → "Xác nhận" |

#### Bước 3: Advance → ĐANG_XỬ_LÝ (cho HD-C,D,E) — CHỈ ĐỊNH tvv_r11_mailfix

| # | Thao tác |
|---|----------|
| 1 | Mở HD-C → "Phân công" → tìm và chọn **`tvv_r11_mailfix`** → Xác nhận |
| 2 | Mở HD-D,E → "Phân công" → chọn TVV bất kỳ |

#### Bước 4: Advance → CHỜ PHÊ DUYỆT (cho HD-D,E)

| # | Account | Thao tác |
|---|---------|----------|
| 1 | (TVV được phân công) hoặc cb_nv_tw_01 | Mở HD-D → nhập phản hồi >10 ký tự → "Gửi phê duyệt" |
| 2 | Tương tự cho HD-E | |

#### Bước 5: Advance → CÔNG KHAI (cho HD-E)

| # | Account | Thao tác |
|---|---------|----------|
| 1 | cb_pd_tw_01 | Mở HD-E → "Phê duyệt" → DA_DUYET |
| 2 | cb_nv_tw_01 | Mở HD-E → "Công khai" → CONG_KHAI |

> **Note TC-HD-REG-009 (Cổng PLQG):** Hiện chưa có mock endpoint Cổng PLQG trong env test. Verify bằng cách: check Network tab khi nhấn Công khai → nếu API call outbound thành công (2xx) = PASS. Nếu env không có Cổng PLQG → mark DEFERRED + ghi note.

---

### SEED-02: Vụ việc TGPL (Module V) — Tạo 4 bản ghi ở 4 state

**SM:** MOI_TAO → (CHO_TIEP_NHAN →) DA_TIEP_NHAN → DANG_KIEM_TRA → DA_PHAN_CONG → DANG_XU_LY

| Bản ghi | State mục tiêu | Dùng cho TC |
|---------|---------------|-------------|
| VV-A | MOI_TAO | TC-VV-004 (tiếp nhận) |
| VV-B | DA_TIEP_NHAN | TC-VV-002 (Sửa → form) |
| VV-C | DANG_KIEM_TRA | TC-VV-006/007 (phân công ngoài ĐV) |
| VV-D | DA_PHAN_CONG | TC-VV-009 (ẩn button Phân công) |

#### Bước 1: Tạo VV (4 lần)

| # | Account | Field values |
|---|---------|--------------|
| 1 | cb_nv_tw_01 | DN: `Công ty Test VV` / LV: `Lao động` / Kênh: `Trực tiếp` / Nội dung: `"Tranh chấp lao động tập thể"` |
| 2 | | "Lưu nháp" → MOI_TAO. Lặp 4 lần (suffix A/B/C/D) |

#### Bước 2: Advance (tuần tự)

| Bản ghi | Thao tác | Note |
|---------|----------|------|
| VV-B | "Tiếp nhận" | → DA_TIEP_NHAN (NOTE: SM có thể qua CHO_TIEP_NHAN tùy config — nếu auto-skip thì OK) |
| VV-C | "Tiếp nhận" → "Kiểm tra HS" → Đạt | → DANG_KIEM_TRA |
| VV-D | Tiếp nhận → Kiểm tra → "Phân công" chọn `nht_02` (Đà Nẵng, ngoài ĐV TW) | → DA_PHAN_CONG |

---

### SEED-03: Chương trình Đào tạo (Module III) — Cấu trúc 3 cấp

| Bản ghi | State mục tiêu | Dùng cho TC |
|---------|---------------|-------------|
| KH-A | DU_THAO | TC-DT-001 (cột Hành động) |
| KH-B | DA_DUYET | Prerequisite CTDT |
| KH-C | DA_CONG_KHAI | TC-DT-REG-004 (tạo CTDT khi cha Công khai) |
| CTDT-A | DU_THAO | TC-DT-012→015 (Sửa/Xem/Hủy), TC-DT-022→024 |
| CTDT-B | CHO_DUYET | TC-DT-018 (auto-refresh lịch sử PD) |
| CTDT-C | DA_DUYET | TC-DT-016 (cột LV), prerequisite Khóa |
| Khóa-A | DU_THAO | TC-DT-028→032 (buổi, bài giảng, HV) |

#### Bước tạo:

1. **KH-A:** Tạo KH ĐT → chỉ Lưu (DU_THAO)
2. **KH-B:** Tạo KH ĐT → Gửi PD → cb_pd duyệt (DA_DUYET)
3. **KH-C:** Tạo KH ĐT → Gửi PD → duyệt → "Công khai" (DA_CONG_KHAI)
4. **CTDT-A:** Tạo CTDT chọn KH-B làm cha → chỉ Lưu (DU_THAO)
5. **CTDT-B:** Tạo CTDT chọn KH-B → "Gửi PD" (CHO_DUYET) — KHÔNG duyệt
6. **CTDT-C:** Tạo CTDT chọn KH-B → Gửi PD → duyệt (DA_DUYET)
7. **Khóa-A:** Tạo Khóa con CTDT-C: ngày 01-15/07/2026, GV chọn (DU_THAO)

---

### SEED-04: Tư vấn viên — Nhờ dev tạo ≥9 TVV HOẠT_ĐỘNG vào DB

> **⚠️ P0-2 fix:** Cần ≥9 TVV HOẠT_ĐỘNG (đa lĩnh vực) + ≥2 TVV ngoài đơn vị TW.
> Tạo thủ công qua UI tốn ~45 phút (mỗi TVV phải advance 5 state). **Nhờ dev INSERT trực tiếp DB.**

**Yêu cầu dev seed vào DB:**

```sql
-- Nhờ dev tạo 9 TVV ở trạng thái HOAT_DONG, cover 6 lĩnh vực:
-- TVV-001: Lao động (don_vi = BTP-TW)
-- TVV-002: Thuế (don_vi = BTP-TW)  
-- TVV-003: Hợp đồng (don_vi = BTP-TW)
-- TVV-004: Doanh nghiệp (don_vi = BTP-TW)
-- TVV-005: SHTT (don_vi = BTP-TW)
-- TVV-006: Đất đai (don_vi = BTP-TW)
-- TVV-007: Lao động (don_vi = STP-AG ← NGOÀI đơn vị TW)
-- TVV-008: Hợp đồng (don_vi = STP-BG ← NGOÀI đơn vị TW)
-- TVV-009: Thuế (don_vi = STP-DN ← NGOÀI đơn vị TW)
-- Tất cả: trang_thai = 'HOAT_DONG', la_cong_khai = true
```

**Tạo thủ công 2 bản ghi (cho TC phê duyệt):**

| Bản ghi | State | Dùng cho |
|---------|-------|----------|
| TVV-NEW-A | MỚI_ĐĂNG_KÝ → advance đến CHO_PHE_DUYET | TC-TVV-005/006/007 |
| TC-TV-A | DU_THAO → CHO_PHE_DUYET | TC-TVV-005 (button PD hiện) |

Bước tạo TVV-NEW-A: Login cb_nv_tw_01 → TVV → Thêm mới (upload file PDF) → Gửi thẩm định → Thẩm định 4 tiêu chí → "Trình PD" → DỪNG ở CHO_PHE_DUYET.

Bước tạo TC-TV-A: Login cb_nv_tw_01 → Tổ chức TV → Thêm mới tên `"Công ty Luật Verify Test"` → "Gửi PD" → DỪNG ở CHO_PHE_DUYET.

---

### SEED-05: CT HTPLDN (Module XI) — Tạo 3 bản ghi + 1 Đợt BC

| Bản ghi | State mục tiêu | Dùng cho TC |
|---------|---------------|-------------|
| CT-A | DU_THAO | TC-CT-001 (file upload) |
| CT-B | DA_DUYET | TC-CT-006 (tabs) |
| CT-C | DANG_THUC_HIEN | TC-CT-008→011 (Đợt BC) |
| DOT-BC-A | TAO_DOT | TC-CT-REG-005 (SM Đợt BC) |

#### Bước tạo:

1. **CT-A:** Thêm CT + upload file PDF → chỉ Lưu (DU_THAO)
2. **CT-B:** Thêm CT → Trình PD → cb_pd duyệt (DA_DUYET)
3. **CT-C:** Thêm CT → Trình PD → duyệt → **"Công bố"** (DA_CONG_BO) → **"Kích hoạt"** (DANG_THUC_HIEN)
4. **DOT-BC-A:** Menu "Đợt báo cáo" → Thêm mới (độc lập) → chọn phạm vi + loại kỳ → Lưu (TAO_DOT)

---

### SEED-06: Kho Bài giảng + Biểu mẫu

#### Bài giảng — Tạo 3 bản ghi (dùng cho TC-DT-031→039)

| # | Account | Thao tác |
|---|---------|----------|
| 1 | cb_nv_tw_01 | "Kho tài liệu, bài giảng" → Thêm 3 lần: |
| | | BG-1: `"Bài giảng BLLĐ 2019"`, LV Lao động, upload PDF 2MB |
| | | BG-2: `"Bài giảng Luật Đất đai 2024"`, LV Đất đai, upload DOCX 1MB |
| | | BG-3: `"Bài giảng Thuế GTGT"`, LV Thuế, upload PDF 500KB |
| | | **Mô tả bỏ trống** (test BUG-DT-015 lưu OK) |

#### Biểu mẫu — Tạo 2 bản ghi (dùng cho TC-BM-004→006)

| # | Account | Thao tác |
|---|---------|----------|
| 1 | cb_nv_tw_01 | Menu "Biểu mẫu" → Tạo Thư mục `"HĐ Lao động"` |
| 2 | | Thêm BM-1: `"Mẫu HĐLĐ xác định thời hạn"`, upload PDF |
| 3 | | Thêm BM-2: `"Mẫu HĐLĐ không xác định thời hạn"`, upload DOCX |

---

### SEED-07: Giảng viên — Tạo 2 GV + gán vào Khóa (tạo lịch sử)

| # | Account | Thao tác |
|---|---------|----------|
| 1 | cb_nv_tw_01 | "Giảng viên, trợ giảng" → Thêm GV-1: `ThS. Nguyễn Văn GV1`, Luật LĐ, Thạc sĩ |
| 2 | | Thêm GV-2: `TS. Trần Thị GV2`, Luật Đất đai, Tiến sĩ |
| 3 | | **Gán GV-1 + GV-2 vào Khóa-A** (SEED-03 bước 7) → chọn vai trò GV/TG per buổi |
| 4 | | **Tạo ≥1 Buổi học** trong Khóa-A → gán GV-1 vai trò "Giảng viên", GV-2 vai trò "Trợ giảng" |

**Dùng cho:** TC-DT-043 (DS GV không có vai trò), TC-DT-044 (vai trò per buổi), TC-DT-045→047 (lịch sử GV hiện text)

---

### SEED-08: Đề xuất Đào tạo (P0-6 fix — entity hoàn toàn thiếu)

| Bản ghi | State | Dùng cho TC |
|---------|-------|-------------|
| DX-A | CHỜ XỬ LÝ (entry) | TC-DT-REG-010 |
| DX-B | ĐÃ TIẾP NHẬN | TC-DT-020/021 (button tiếp luồng) |

| # | Account | Thao tác |
|---|---------|----------|
| 1 | cb_nv_tw_01 | Menu "Đề xuất ĐT" → Thêm mới |
| 2 | | Nội dung: `"Đề xuất mở khóa ĐT Luật Lao động cho DN quận Cầu Giấy"` |
| 3 | | Người đề xuất: `Công ty TNHH Alpha` / LV: Lao động |
| 4 | | "Lưu" → DX-A ở state CHỜ XỬ LÝ |
| 5 | | Tạo DX-B tương tự → nhấn "Tiếp nhận" → state ĐÃ TIẾP NHẬN |

> Nếu UI chưa có menu "Đề xuất ĐT" (do bug BUG-DT-008) → mark TC BLOCKED + ghi note "Chờ dev fix trước khi seed"

---

### SEED-09: Đề kiểm tra (P0-7 fix — entity hoàn toàn thiếu)

| Bản ghi | Dùng cho TC |
|---------|-------------|
| DKT-1 | TC-DT-040 (DS quản lý độc lập) |
| DKT-2 | TC-DT-041/042 (gán vào Khóa) |

| # | Account | Thao tác |
|---|---------|----------|
| 1 | cb_nv_tw_01 | Menu "Đề kiểm tra" → Thêm mới |
| 2 | | Tên: `"Đề KT BLLĐ 2019 - Đợt 1"` / Loại: Trắc nghiệm / Số câu: 20 / Thời gian: 30 phút |
| 3 | | "Lưu" → DKT-1 |
| 4 | | Tạo DKT-2: `"Đề KT Luật Đất đai - Cuối khóa"` / Tự luận / 5 câu / 60 phút |
| 5 | | "Lưu" → DKT-2 |

> Nếu module Đề kiểm tra chưa tách độc lập (do bug BUG-DT-018 chưa fix) → nhờ dev seed trực tiếp DB hoặc mark BLOCKED.

---

### Bảng tổng hợp Seed

| Seed | Bản ghi | Estimate | Có thể nhờ dev DB? |
|------|---------|----------|-------------------|
| SEED-01 (Hỏi đáp) | 5 record × 5 state | ~15 phút | Có (advance state qua API) |
| SEED-02 (Vụ việc) | 4 record × 4 state | ~12 phút | Có |
| SEED-03 (Đào tạo) | 3 KH + 3 CTDT + 1 Khóa | ~18 phút | Có |
| SEED-04 (TVV) | **9 TVV nhờ dev DB** + 2 tạo tay | ~8 phút (tay) | **BẮT BUỘC dev DB cho 9 TVV** |
| SEED-05 (CT HTPLDN) | 3 CT + 1 Đợt BC | ~12 phút | Có |
| SEED-06 (Bài giảng + BM) | 3 BG + 2 BM | ~5 phút | Không cần |
| SEED-07 (Giảng viên) | 2 GV + gán buổi | ~5 phút | Không cần |
| SEED-08 (Đề xuất ĐT) | 2 record | ~3 phút | Nếu UI blocked → dev DB |
| SEED-09 (Đề kiểm tra) | 2 record | ~3 phút | Nếu UI blocked → dev DB |
| **Tổng** | **~34 bản ghi** | **~81 phút** (tay) | |

### Thứ tự chạy Seed (dependency chain):

```
1. SEED-04 (TVV ≥9 active) ← dev INSERT DB trước tiên
2. SEED-07 (Giảng viên 2 GV) ← cần trước Khóa
3. SEED-06 (Bài giảng 3 + BM 2) ← cần trước Khóa
4. SEED-09 (Đề kiểm tra) ← cần trước gán vào Khóa
5. SEED-03 (KH → CTDT → Khóa) ← cần GV + BG + ĐKT
6. SEED-08 (Đề xuất ĐT) ← độc lập
7. SEED-01 (Hỏi đáp 5 record) ← cần TVV active cho phân công
8. SEED-02 (Vụ việc 4 record) ← cần TVV/NHT cho phân công
9. SEED-05 (CT HTPLDN) ← độc lập
```

---

## Bổ sung TC từ Codex Review (P1 findings)

### TC bổ sung — File upload edge cases

| TC ID | Mô tả | Bước | Expected | Priority |
|-------|--------|------|----------|----------|
| TC-FILE-001 | Upload file >20MB | Upload file 25MB vào bất kỳ form | Reject + thông báo "File vượt quá 20MB" | Trung bình |
| TC-FILE-002 | Upload file tên tiếng Việt có dấu | Upload `"Báo cáo năm 2026.pdf"` | Lưu OK, tên giữ nguyên dấu | Trung bình |
| TC-FILE-003 | Upload file trùng tên | Upload cùng tên file 2 lần | Auto-rename `{name}_1.{ext}` hoặc thông báo | Thấp |
| TC-FILE-004 | Xóa/thay thế file đính kèm | Sửa bản ghi → xóa file cũ → upload file mới → Lưu | File mới thay thế, file cũ không còn download được | Trung bình |
| TC-FILE-005 | File 0 byte | Upload file rỗng 0KB | Reject | Thấp |

### TC bổ sung — Money format edge cases (BUG-DT-004)

| TC ID | Mô tả | Input | Expected |
|-------|--------|-------|----------|
| TC-MONEY-001 | Ngân sách = 0 | Nhập `0` | Hiển thị `0` (không lỗi) |
| TC-MONEY-002 | Ngân sách rỗng (bỏ trống) | Để trống | Lưu OK (field optional) |
| TC-MONEY-003 | Ngân sách max | Nhập `9999999999999` | Hiển thị `9.999.999.999.999` hoặc reject nếu vượt DB limit |
| TC-MONEY-004 | Paste giá trị có dấu chấm | Paste `"150.000.000"` vào input | Xử lý đúng: lưu 150000000 |
| TC-MONEY-005 | Sort/filter theo ngân sách | DS CTDT → sort cột Ngân sách | Sort numeric đúng (không sort string) |

### TC bổ sung — Enum→text mở rộng context (BUG-HD-002, BUG-DT-020)

| TC ID | Mô tả | Context | Expected |
|-------|--------|---------|----------|
| TC-ENUM-001 | Trạng thái trong Export Excel | Export DS Hỏi đáp → mở file .xlsx | Cột trạng thái hiện text tiếng Việt (không mã) |
| TC-ENUM-002 | Trạng thái trong Audit log | Xem Nhật ký → cột giá trị cũ/mới | Text tiếng Việt |
| TC-ENUM-003 | Vai trò GV trong Export | Export DS GV lịch sử → mở file | Cột vai trò hiện "Giảng viên"/"Trợ giảng" |

### TC bổ sung — Logo/Name mở rộng impact (BUG-CHUNG-002)

| TC ID | Mô tả | Expected |
|-------|--------|----------|
| TC-LOGO-001 | Browser tab title | Title tab hiện "PM Hỗ trợ pháp lý DN" (không phải tên cũ) |
| TC-LOGO-002 | Print/PDF header | Ctrl+P → header trang in hiện tên + logo đúng |
| TC-LOGO-003 | Sidebar collapse → logo | Thu gọn sidebar → logo vẫn hiện (icon nhỏ hoặc ẩn hợp lý) |

### TC bổ sung — BUG-HD-005 mở rộng (rich text boundary)

| TC ID | Mô tả | Expected |
|-------|--------|----------|
| TC-RICH-001 | XSS trong phản hồi | Nhập `<script>alert('XSS')</script>` → Lưu → Xem lại | Script bị stripped, không execute |
| TC-RICH-002 | HTML injection | Nhập `<iframe src="http://evil.com">` → Lưu → Xem | iframe bị loại bỏ |
| TC-RICH-003 | Nội dung >50000 ký tự | Nhập nội dung rất dài (50K+ chars) | Lưu OK hoặc hiện giới hạn DB rõ ràng |

### TC bổ sung — UI đồng nhất mở rộng module (BUG-CHUNG-001)

| TC ID | Module bổ sung | Check items |
|-------|----------------|-------------|
| TC-CHUNG-REG-006 | Biểu mẫu | Icon actions + tab count + dropdown search |
| TC-CHUNG-REG-007 | Kho bài giảng | Icon actions + filter nâng cao + quay DS |
| TC-CHUNG-REG-008 | Giảng viên/Trợ giảng | Icon actions + style chi tiết |
| TC-CHUNG-REG-009 | Đợt báo cáo | Tab count + icon actions |
| TC-CHUNG-REG-010 | Đề xuất ĐT | Filter + icon actions |
| TC-CHUNG-REG-011 | Đề kiểm tra | Icon actions + quay DS sau thêm mới |

---

## Tổng TC Count (Updated sau Codex Review)

| Module / Section | Verify trực tiếp | Regression | Bổ sung Codex | Tổng |
|-----------------|-----------------|------------|---------------|------|
| 0. Chung | 9 | 6 | 9 (REG-006→011 + LOGO) | 24 |
| II. Hỏi đáp | 13 | 9 | 3 (RICH-001→003) | 25 |
| III. Đào tạo | 47 | 24 | 3 (ENUM-001→003) | 74 |
| IV. TVV/CG | 7 | 3 | 0 | 10 |
| V. Vụ việc | 10 | 7 | 0 | 17 |
| VII. Biểu mẫu | 6 | 3 | 0 | 9 |
| XI. CT HTPLDN | 11 | 5 | 0 | 16 |
| File edge cases | — | — | 5 | 5 |
| Money edge cases | — | — | 5 | 5 |
| Audit Log | — | — | 5 | 5 |
| E2E Integration | — | — | 84 bước (6 TC) | 6 |
| **Tổng** | **103** | **57** | **36** | **196** |
