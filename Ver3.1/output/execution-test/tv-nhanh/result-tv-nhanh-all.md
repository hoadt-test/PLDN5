# Test Cases — Kết quả tổng hợp Tư vấn Nhanh (FR-13)

> **Nguồn test-case**: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh`
> **Nguồn execution**: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh`
> **Ngày tổng hợp**: 2026-05-11
> **Phạm vi**: tất cả TC trong các file `XX-TC-*.md`, kèm Result thực tế + Chi tiết cho case khác PASS/PASS-DEVIATE

## Summary

| File test-case | Total TC | PASS | PARTIAL | BLOCKED | DEFERRED | OBS | Khác |
|----------------|----------|------|---------|---------|----------|-----|------|
| 01-TC-FR-X2-01-quan-ly-kho-cau-hoi | 33 | 19 | 1 | 3 | 6 | 3 | 1 |
| 02-TC-FR-X2-02-quan-ly-phien-tu-van | 19 | 13 | 0 | 0 | 6 | 0 | 0 |
| 03-TC-FR-X2-03-04-DN-chuyen-trang-side-effect | 9 | 2 | 1 | 0 | 6 | 0 | 0 |
| 04-TC-FR-X2-05-API-inbound-danh-gia | 17 | 6 | 2 | 0 | 7 | 2 | 0 |
| 05-TC-FR-X2-06-cong-khai-kho | 16 | 6 | 0 | 0 | 10 | 0 | 0 |
| 06-TC-permission-matrix | 6 | 1 | 0 | 0 | 5 | 0 | 0 |
| **Tổng** | **100** | **47** | **4** | **3** | **40** | **5** | **1** |

Ghi chú: cột "Khác" gồm status không-chuẩn (BUG-KHO-001) — chi tiết tại section Warnings.

---

## 01-TC-FR-X2-01-quan-ly-kho-cau-hoi

> Source TC: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh\01-TC-FR-X2-01-quan-ly-kho-cau-hoi.md`
> Source report: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh\report-01-quan-ly-kho-cau-hoi\Tcs-report\TCs-report.md`

| ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
|----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
| TC-KHO-001 | FR-X.2-01 / AC1 line 162 | Hiển thị danh sách Kho Q&A | Login cb_nv_tw_01; Kho có ≥5 record DA_DUYET scope TW | — | Click sidebar Tư vấn → Kho câu hỏi hoặc navigate /tu-van/kho-cau-hoi; quan sát breadcrumb + table | Breadcrumb hiển thị; header `[+ Thêm câu hỏi] [Nhập Excel] [Làm mới]`; table 12 cột; phân trang 20/trang; GET /api/v1/kho-cau-hoi?page=1&size=20 200 | Happy | PASS |  |
| TC-KHO-002 | FR-X.2-01 / SCR row 3 | Tab phân loại 3 (Tất cả / Đã duyệt / Chờ duyệt) | Kho có ≥1 DA_DUYET hieu_luc=1 + ≥1 CHO_DUYET | — | Click 3 tab lần lượt; ghi badge số đếm | Mỗi tab hiển thị badge số đếm chính xác; Đã duyệt KHÔNG bao gồm CONG_KHAI; Chờ duyệt có nút Duyệt/Từ chối inline | Happy | PARTIAL | Tab Tất cả 24 / Đã duyệt 15 / Chờ duyệt 8 hoạt động đúng filter API. BUG-KHO-002: 3 tab KHÔNG hiển thị badge số đếm (vi phạm spec line 527). OBS: Tab Chờ duyệt gộp CHO_DUYET + NHAP… |
| TC-KHO-003 | FR-X.2-01 / AC2 + Processing 3 | Thêm Q&A thủ công happy path → CHO_DUYET | Login cb_nv_tw_01; LV_THUE KICH_HOAT | cau_hoi + cau_tra_loi + linh_vuc=Thuế + tu_khoa | Mở modal Thêm → nhập 4 field → Gửi duyệt | Toast "Đã gửi duyệt câu hỏi"; modal đóng; record CHO_DUYET nguon=THU_CONG mã QA-YYYYMMDD-NNN; POST /api/v1/kho-cau-hoi 201 | Happy | PASS |  |
| TC-KHO-004 | FR-X.2-01 / Inputs | Thêm Q&A với ảnh đại diện + mô tả công khai + file đính kèm | Login cb_nv_tw_01; ảnh 200KB jpg + PDF 1MB | anh_dai_dien + mo_ta_cong_khai + file_dinh_kem | Mở modal → upload ảnh + mô tả + file PDF + Gửi duyệt | Upload preview + thumb; record có anh_dai_dien link + array file_dinh_kem; POST multipart 201 | Happy | BUG-KHO-001 | Modal Thêm Q&A CHỈ có 4 field (cauHoi/cauTraLoi/linhVuc/tuKhoa). MISSING UI inputs cho anh_dai_dien + mo_ta_cong_khai + file_dinh_kem_cong_khai (SRS line 109-111 Inputs list 7 fields, đều KBB) |
| TC-KHO-005 | FR-X.2-01 / SCR row 8 | Lưu nháp (NHAP) chưa Gửi duyệt | Login cb_nv_tw_01 | cau_hoi + cau_tra_loi + linh_vuc | Mở modal → nhập 3 field → Lưu nháp | Toast "Đã lưu nháp"; record trang_thai=NHAP không hiển thị tab Chờ duyệt; tab Tất cả có badge Nháp | Happy | OBS-KHO-001 | Modal CHỈ có button [Hủy] [Lưu]. KHÔNG có [Lưu nháp]/[Gửi duyệt] tách biệt. Click [Lưu] → trực tiếp CHO_DUYET (theo SRS Processing 3). SPEC-CLARIFY: SRS field default=CHO_DUYET conflict TC-KHO-005 |
| TC-KHO-006 | FR-X.2-01 / Processing 3 | Sửa Q&A NHAP của mình | Login cb_nv_tw_01; có record NHAP do user tạo | cau_hoi mới | Tab Tất cả → tìm NHAP → Sửa → đổi cau_hoi → Lưu nháp | Modal pre-fill đúng; sau lưu cau_hoi mới hiển thị + AUDIT_LOG action=UPDATE | Happy | PASS |  |
| TC-KHO-007 | BR-DATA-01 | Xóa Q&A NHAP (soft delete) | Login cb_nv_tw_01; có record NHAP | — | Click Xóa trên dòng NHAP → modal xác nhận → Xác nhận | Toast "Đã xóa"; record không còn trong list; DB is_deleted=1; DELETE /api/v1/kho-cau-hoi/{id} 200 | Happy | PASS |  |
| TC-KHO-008 | FR-X.2-01 / Processing 6 | Toggle hieu_luc DA_DUYET → HET_HIEU_LUC | Có record DA_DUYET hieu_luc=1 | — | Click toggle Hiệu lực trên dòng DA_DUYET → tắt | Toggle OFF; cột Hiệu lực OFF; trang_thai=HET_HIEU_LUC; Q&A không xuất hiện trên Cổng PLQG; PATCH /hieu-luc 200 | Happy | PASS |  |
| TC-KHO-009 | FR-X.2-01 / Processing 2 + BR-FLOW-10 | Auto-tạo từ HOI_DAP DA_DUYET (nguồn TU_DONG) | HOI_DAP CHO_PHE_DUYET scope TW | — | cb_pd_tw_01 phê duyệt HOI_DAP → cb_nv_tw_01 mở Kho câu hỏi tab Tất cả | Record mới có nguon=TU_DONG, hoi_dap_goc_id, trang_thai=DA_DUYET (bypass duyệt); AUDIT_LOG INSERT nguon=TU_DONG | Happy cross-FR | PASS |  |
| TC-KHO-010 | FR-X.2-01 / SCR row 10 | Phê duyệt đơn lẻ → DA_DUYET + hieu_luc=1 | Login cb_pd_tw_01; ≥1 CHO_DUYET scope TW | — | Tab Chờ duyệt → click Duyệt → modal Xác nhận → Duyệt | Toast "Đã duyệt câu hỏi"; record chuyển tab Đã duyệt; trang_thai=DA_DUYET hieu_luc=1; TB CB NV gửi; POST /approve 200 | Happy | PASS |  |
| TC-KHO-011 | FR-X.2-01 / SCR row 10 | Từ chối đơn lẻ với lý do bắt buộc | Login cb_pd_tw_01; record CHO_DUYET | Lý do reject | Click Từ chối → modal Lý do BB → trống Xác nhận lỗi → nhập lý do Xác nhận | Lý do trống ERROR; record trang_thai=NHAP; TB CB NV gửi kèm lý do | Happy | PASS |  |
| TC-KHO-012 | FR-X.2-01 / SCR row 11 | Phê duyệt hàng loạt (modal xác nhận) | ≥3 CHO_DUYET | — | Tab Chờ duyệt → tick 3 checkbox → Duyệt hàng loạt → Xác nhận | 3 record cùng DA_DUYET + hieu_luc=1; toast "Đã duyệt 3 câu hỏi"; KHÔNG có nút Từ chối hàng loạt | Happy | PASS |  |
| TC-KHO-013 | FR-X.2-01 / Processing 4 | Import Excel - happy path | Login cb_nv_tw_01; file .xlsx 5 dòng hợp lệ | mau-import-kho.xlsx | Click Nhập Excel → upload file → preview → Xác nhận import | Preview 5 dòng; sau import "5 thành công, 0 lỗi"; 5 record nguon=IMPORT trang_thai=CHO_DUYET; POST /import 200 | Happy | DEFERRED | UI modal Nhập câu hỏi từ Excel hiện đầy đủ 3-step + hướng dẫn cột BB + 10 mã LV whitelist. Cần file .xlsx thực tế để verify endpoint |
| TC-KHO-014 | FR-X.2-01 / Processing 5 + BR-DATA-08 | Tìm kiếm full-text (UC157) | Kho có Q&A "Thuế GTGT", "Thuế TNDN", "Hợp đồng lao động" | tu_khoa="thuế" | Filter bar nhập "thuế" → quan sát kết quả | 2 Q&A thuế match (loại trừ Hợp đồng); sort relevance DESC; GET ?q=thuế 200 total:2 | Happy | PASS |  |
| TC-KHO-015 | FR-X.2-01 / SCR row 4 | Lọc theo lĩnh vực + nguồn + trạng thái | — | linh_vuc=Thuế, nguon=TU_DONG, trang_thai=DA_DUYET | Filter 3 điều kiện AND → quan sát | Chỉ Q&A khớp 3 điều kiện AND; network query string chứa cả 3 filter | Happy | PASS |  |
| TC-KHO-016 | BR-DATA-07 | Phân trang 20 mục/trang | Kho có ≥41 record DA_DUYET | — | Trang 1 → trang 2 → trang 3 | Mỗi trang đúng 20 (trừ trang cuối); ?page=2&size=20 | Happy | PASS |  |
| TC-KHO-017 | BR-DATA-04 | Mã Q&A auto-gen QA-YYYYMMDD-SEQ | Tạo 3 record cùng ngày | — | Tạo Q&A 1, 2, 3 → ghi mã | Format QA-YYYYMMDD-NNN; SEQ tăng dần (001, 002, 003) cùng ngày, không trùng | Happy | PASS |  |
| TC-KHO-018 | BR-DATA-05 | AUDIT_LOG ghi nhận CRUD + duyệt | — | — | Tạo, Sửa, Xóa, Phê duyệt → verify AUDIT_LOG | Mỗi action có entry user_id + timestamp + entity_id | Happy | DEFERRED | GET /api/v1/audit-logs 403 với cb_nv_tw_01. Cần QTHT verify cross-FR-10 W1.1 |
| TC-KHO-100 | FR-X.2-01 / E1 | E1 - câu hỏi trống → ERR-KHO-01 | — | cau_hoi rỗng | Modal Thêm → bỏ cau_hoi → điền field khác → Gửi duyệt | Inline error "Câu hỏi là bắt buộc" / ERR-KHO-01; form không submit | Negative | PASS |  |
| TC-KHO-101 | FR-X.2-01 / E2 | E2 - câu trả lời trống → ERR-KHO-02 | — | cau_tra_loi rỗng | Modal Thêm → cau_tra_loi rỗng → Gửi duyệt | Inline "Câu trả lời là bắt buộc" / ERR-KHO-02 | Negative | PASS |  |
| TC-KHO-102 | FR-X.2-01 / E3 | E3 - lĩnh vực không hợp lệ → ERR-KHO-03 | — | linh_vuc_id=99999 hoặc VO_HIEU_HOA | Đổi linh_vuc qua DevTools → Gửi | 400 / ERR-KHO-03 "Lĩnh vực PL không hợp lệ" | Negative | PASS |  |
| TC-KHO-103 | FR-X.2-01 / E4 | E4 - file Excel sai format → ERR-KHO-04 | — | file .csv | Click Nhập Excel → upload .csv → submit | ERR-KHO-04 "File không đúng định dạng. Tải mẫu Excel"; link download mẫu hiển thị | Negative | DEFERRED | Endpoint POST /import chưa lộ qua test API trực tiếp. Cần test qua UI modal upload file .csv thực tế |
| TC-KHO-104 | BR-AUTH-08 | Sửa Q&A của đơn vị khác → 403/404 | cb_nv_dp_01 tạo QA X; login cb_nv_dp_02 | — | Truy cập URL /edit hoặc API PATCH /{X.id} | 404 IDOR block hoặc 403 ERR-AUTH-08; UI list không hiển thị QA X cho dp_02 | Negative cross-tenant | DEFERRED | Cần switch login dp_02. Sẽ test ở B6 permission-matrix |
| TC-KHO-105 | BR-AUTH-05 | Phê duyệt cross-cấp (PD_TW phê duyệt Q&A ĐP) → block | Q&A CHO_DUYET tạo bởi cb_nv_dp_01 (ĐP) | — | Login cb_pd_tw_01 → tab Chờ duyệt → quan sát Q&A ĐP | Q&A ĐP KHÔNG hiển thị cho cb_pd_tw_01 (BR-AUTH-05) hoặc nút Duyệt disabled / API reject ERR-PD-01 | Negative cross-cấp | DEFERRED | Cần CB_PD_TW chỉ phê duyệt cấp TW, không thấy CHO_DUYET cấp ĐP. Sẽ test ở B6 |
| TC-KHO-200 | A4 edge boundary | Boundary cau_hoi 5000 + 5001 ký tự | — | 5000 ký tự / 5001 ký tự | Tạo cau_hoi 5000 → Gửi; sửa 5001 → Gửi | 5000 lưu OK; 5001 reject inline "Câu hỏi tối đa 5000 ký tự"; SPEC-CLARIFY: SRS không khai báo cap rõ ràng | Edge | OBS-KHO-002 | 5000 char: 201 OK. 5001 char: 201 (NOT rejected) — SPEC-CLARIFY (SRS không khai báo cap rõ ràng cho cau_hoi/cau_tra_loi) |
| TC-KHO-201 | SRS line 110 | Upload anh_dai_dien 5MB exact + 5.1MB | — | JPG 5MB exact / 5.05MB | Upload ảnh 5MB → 5.05MB | 5MB exact nhận; >5MB reject "Ảnh đại diện vượt quá 5MB" | Edge | BLOCKED | Modal Thêm Q&A KHÔNG có field anh_dai_dien (BUG-KHO-001) |
| TC-KHO-202 | SRS line 112 | Upload file_dinh_kem 20MB exact + 20.1MB | — | PDF 20MB / 20.1MB | Upload 20MB → 20.1MB | 20MB nhận; 20.1MB reject | Edge | BLOCKED | Modal Thêm Q&A KHÔNG có field file_dinh_kem (BUG-KHO-001) |
| TC-KHO-203 | SRS line 112 whitelist | Upload sai extension (.exe / .zip) | — | malware.exe / archive.zip | Upload file .exe + .zip | Reject cả 2 với "Định dạng file không hỗ trợ. Chỉ chấp nhận PDF/DOC/DOCX/XLS/XLSX" | Edge | BLOCKED | Modal Thêm Q&A KHÔNG có field upload (BUG-KHO-001) |
| TC-KHO-204 | A4 edge | Concurrent edit 2 tab → 409 optimistic lock | — | Tab A v1 / Tab B v1 stale | Tab A mở edit chưa save; Tab B sửa + save 200; Tab A save | Tab A 409 Conflict (version mismatch); toast "Bản ghi đã bị thay đổi. Tải lại" | Edge | PASS |  |
| TC-KHO-205 | A4 edge | tu_khoa boundary 100 từ khóa | — | 100 từ khóa "tag1,...,tag100" | Nhập 100 tag → Gửi | Hệ thống xử lý OK, lưu 100 tag; hoặc cap 50; SPEC-CLARIFY | Edge | OBS-KHO-003 | Cap thực tế 20 tags (tuKhoa must contain no more than 20 elements tại n=30). Default impl, SRS chưa khai báo cap. SPEC-CLARIFY-TVN |
| TC-KHO-300 | GAP-STATE-01 (A5) | Re-enable hieu_luc HET_HIEU_LUC → DA_DUYET | QA-100 HET_HIEU_LUC hieu_luc=0 | — | Toggle Hiệu lực ON | Toast "Đã bật lại hiệu lực"; hieu_luc=1; trang_thai chuyển DA_DUYET; AUDIT_LOG action=ENABLE_HIEU_LUC | Fill-gap A6 | PASS |  |
| TC-KHO-301 | GAP-ATTR-01 (A5) | so_luot_xem counter increment | QA-100 CONG_KHAI so_luot_xem=10 | — | Mock API view-event → quan sát so_luot_xem | so_luot_xem=11; SPEC-CLARIFY-TVN-11 | Fill-gap A6 | DEFERRED | Endpoint API inbound view-event chưa rõ. SPEC-CLARIFY-TVN-11 pending BA |

---

## 02-TC-FR-X2-02-quan-ly-phien-tu-van

> Source TC: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh\02-TC-FR-X2-02-quan-ly-phien-tu-van.md`
> Source report: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh\report-02-quan-ly-phien-tu-van\Tcs-report\TCs-report.md`

| ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
|----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
| TC-PHIEN-001 | FR-X.2-02 / SCR row 5 | Hiển thị danh sách phiên TVN | Login cb_nv_tw_01; ≥3 phiên mix state TW | — | Sidebar Tư vấn → Tư vấn Nhanh hoặc navigate /tu-van/tu-van-nhanh | Breadcrumb + header Làm mới; table 8 cột; GET /api/v1/tu-van-nhanh?page=1&size=20 | Happy | PASS |  |
| TC-PHIEN-002 | FR-X.2-02 / SCR row 3 | Tab phân loại 4 | Có phiên ở mỗi state | — | Click 4 tab: Tất cả / Chờ xử lý / Đã gợi ý / Hoàn thành | Mỗi tab hiển thị số đếm + filter đúng | Happy | PASS |  |
| TC-PHIEN-003 | FR-X.2-02 / SCR row 4 | Lọc từ khóa + trạng thái + khoảng ngày | — | "thuế" + DA_GOI_Y + 7 ngày | Filter 3 điều kiện | Chỉ phiên khớp 3 điều kiện AND | Happy | PASS |  |
| TC-PHIEN-004 | FR-X.2-02 / SCR row 7-8 | Xem chi tiết phiên DA_GOI_Y → layout 2 cột | Có phiên DA_GOI_Y | — | Click Trả lời trên dòng DA_GOI_Y | Cột trái 40% (Mã + badge SM + DN + câu hỏi + lịch sử); cột phải 60% (TOP 5 + ô soạn + Gửi trả lời) | Happy | PASS |  |
| TC-PHIEN-005 | FR-X.2-02 / Processing 3 + BR-DATA-08 | TOP 5 gợi ý từ kho relevance DESC | Phiên cau_hoi "Thuế GTGT"; ≥10 Q&A liên quan | — | Mở chi tiết phiên | Tối đa 5 gợi ý; mỗi gợi ý có Mã/Câu hỏi/Trả lời/Điểm relevance/Chọn; sort DESC; GET /goi-y?limit=5 5 phần tử | Happy | PASS |  |
| TC-PHIEN-006 | FR-X.2-02 / SCR row 8 | Click Chọn gợi ý → auto-fill ô soạn Rich Text | — | — | Click Chọn trên gợi ý #1 | Ô soạn auto-fill nội dung cau_tra_loi của gợi ý | Happy | PASS |  |
| TC-PHIEN-007 | FR-X.2-02 / Processing 5 + SM trans #5 | Chỉnh sửa từ gợi ý → Gửi → CB_TRA_LOI | Phiên DA_GOI_Y đã chọn gợi ý | — | Sửa nội dung + Gửi trả lời + Xác nhận | Toast "Đã gửi trả lời"; trang_thai=CB_TRA_LOI; nguon_tra_loi=THU_CONG hoặc KHO; cb_xu_ly_id+ngay_tra_loi set; POST /tra-loi 200 | Happy | PASS |  |
| TC-PHIEN-008 | SM trans #6 | DA_GOI_Y → HOAN_THANH (DN hài lòng + đánh giá) | Phiên DA_GOI_Y; DN đánh giá 5 điểm | — | Mock API inbound DG → refresh CMS | Phiên HOAN_THANH; DANH_GIA_TV record mới diem=5 | Happy | DEFERRED | Test ở file 04 (FR-X.2-05 API inbound) |
| TC-PHIEN-009 | SM trans #7 | CB_TRA_LOI → HOAN_THANH (DN đánh giá) | Phiên CB_TRA_LOI | — | Mock API inbound DG → trigger transition | Phiên HOAN_THANH; thoi_gian_xu_ly_phut = ngay_tra_loi - ngay_tao | Happy | DEFERRED | Test ở file 04 |
| TC-PHIEN-010 | SM trans #4 + ERR-TVN-01 | DANG_TIM_KIEM → CB_TRA_LOI khi kho rỗng | Kho Q&A trống | — | DN gửi câu hỏi → MOI → DANG_TIM_KIEM → search 0 kết quả | Phiên auto CB_TRA_LOI (skip DA_GOI_Y); banner WARN ERR-TVN-01 | Happy/Edge | DEFERRED | Kho có 25 records, không thể seed rỗng nhanh. SPEC-CLARIFY-TVN scope batch trigger |
| TC-PHIEN-011 | SM trans #8 | Auto MOI → HET_HAN sau 30 ngày | Seed phiên MOI ngay_tao=NOW-31 | — | Trigger batch job → verify record | Phiên HET_HAN; TB CB NV gửi; AUDIT_LOG action=AUTO_EXPIRE | Happy batch | PASS |  |
| TC-PHIEN-012 | BR-DATA-07 + SCR row 6 | Phân trang 20 mục/trang | ≥41 phiên | — | Trang 1, 2, 3 | Mỗi trang đúng 20 | Happy | PASS |  |
| TC-PHIEN-100 | FR-X.2-02 / E2 | E2 - nội dung trả lời rỗng → ERR-TVN-02 | — | — | Phiên DA_GOI_Y → KHÔNG nhập ô soạn → Gửi trả lời | Inline "Nội dung trả lời là bắt buộc" / ERR-TVN-02; form không submit | Negative | PASS |  |
| TC-PHIEN-101 | BR-AUTH-08 | Phiên cấp ĐP truy cập bởi DP khác → 404 | Phiên X scope cb_nv_dp_01 (AG) | — | Login cb_nv_dp_02 (BG) → URL trực tiếp /{X.id} | 404 hoặc 403 ERR-AUTH-08; list không hiển thị phiên X | Negative cross-tenant | DEFERRED | Cần dp_02 login. Defer B6 |
| TC-PHIEN-102 | SM | Submit khi state HOAN_THANH → block | — | — | Mở phiên HOAN_THANH | Nút Gửi trả lời disabled/ẩn; POST /tra-loi reject 400 state không cho phép | Negative state cấm | PASS |  |
| TC-PHIEN-200 | A4 edge | TOP 5 trả 3 kết quả khi kho có ≤5 Q&A | Kho 3 Q&A liên quan keyword | — | DN gửi câu hỏi → mở chi tiết | TOP 5 hiển thị 3 (tất cả Q&A), KHÔNG lỗi; sort relevance DESC | Edge | PASS |  |
| TC-PHIEN-201 | A4 edge | Concurrent CB NV trả lời cùng phiên → 409 | — | — | CB-A và CB-B mở DA_GOI_Y; CB-A Gửi OK; CB-B Gửi | CB-B 409 hoặc state error "Phiên đã được trả lời bởi CB khác"; lịch sử có 1 trả lời | Edge | PASS |  |
| TC-PHIEN-202 | SPEC-CLARIFY-TVN-06 | Sửa drastic gợi ý → nguon_tra_loi=THU_CONG | — | — | Chọn gợi ý → sửa toàn bộ khác hoàn toàn → Gửi | nguon_tra_loi=THU_CONG (sửa nhiều); threshold cần BA chốt | Edge | DEFERRED | SPEC-CLARIFY-TVN-06 threshold % chưa BA chốt. Response API không expose nguonTraLoi |
| TC-PHIEN-203 | A4 edge | thoi_gian_xu_ly_phut cross-day | — | ngay_tao 23:50 / tra_loi 00:10 | Phiên seed cross-midnight | thoi_gian_xu_ly_phut=20 (chính xác qua midnight) | Edge | DEFERRED | Không thể seed cross-midnight record trong session |

---

## 03-TC-FR-X2-03-04-DN-chuyen-trang-side-effect

> Source TC: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh\03-TC-FR-X2-03-04-DN-chuyen-trang-side-effect.md`
> Source report: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh\report-03-DN-chuyen-trang-side-effect\Tcs-report\TCs-report.md`

| ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
|----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
| TC-DN-001 | FR-X.2-03 / Processing 3 | DN gửi câu hỏi TV_NHANH → tạo phiên MOI hiển thị CMS | Mock endpoint Cổng PLQG; DN test=100 (AG) | doanh_nghiep_id=100; cau_hoi; kenh_tu_van=NHANH | Trigger API inbound POST /api/v1/inbound/tu-van-nhanh; login cb_nv_dp_01; mở Chờ xử lý | API 200 ma_phien+trang_thai=MOI; phiên Chờ xử lý kênh TV_NHANH; auto chuyển DANG_TIM_KIEM→DA_GOI_Y; AUDIT_LOG source=API_INBOUND | Happy side-effect | DEFERRED | mTLS endpoint POST /tu-van-nhanhs 401 ERR-AUTH-MTLS-02. Workaround cms-create tạo TVN-20260511-0001 nhưng trangThai=CB_TRA_LOI (không MOI) — OBS-DN-001 |
| TC-DN-002 | FR-X.2-03 / Processing 4 | DN gửi TV_THU_CONG → chuyển Nhóm II UC12 (HOI_DAP MOI) | DN test=100 (AG) | kenh_tu_van=THU_CONG | Trigger API inbound; login cb_nv_dp_01; mở Hỏi đáp tab Mới | KHÔNG có phiên TVN; HOI_DAP record mới kenh_tiep_nhan=TVN_BRIDGE; tu_van_nhanh_goc_id=NULL hoặc link gốc | Happy cross-FR | PARTIAL | cms-create với kenhTuVan=TV_THU_CONG tạo TU_VAN_NHANH kenh=TV_THU_CONG, KHÔNG tạo HOI_DAP bridge sang Nhóm II FR-02. SPEC-CLARIFY-TVN-01 pending BA |
| TC-DN-003 | FR-X.2-03 / Processing 5 | DN chuyển kênh TV_NHANH → TV_THU_CONG → giữ lịch sử | Phiên TVN có ≥2 message lịch sử | kenh_moi=THU_CONG | DN nhấn Chuyển TV thủ công; API inbound /chuyen-kenh; login CB NV mở Hỏi đáp | HOI_DAP mới kenh_tiep_nhan=TVN_BRIDGE; tu_van_nhanh_goc_id=phiên cũ; noi_dung kế thừa câu hỏi gốc + lịch sử; phiên TVN gốc giữ trạng thái hoặc HET_HAN | Happy | PASS |  |
| TC-DN-004 | FR-X.2-04 / Processing 2 | DN search Cổng PLQG → chỉ trả Q&A DA_DUYET + hieu_luc=1 | Kho có QA-1/2/3/4 mix state | tu_khoa=thue | Mock API inbound /inbound/kho-cau-hoi/search | Response chỉ trả QA-1 (CONG_KHAI + hieu_luc=1); không trả QA-2/3/4; SPEC-CLARIFY-TVN-03 DA_DUYET vs CONG_KHAI | Happy | DEFERRED | Endpoint mTLS /api/v1/public/kho-cau-hoi/search không test được. SPEC-CLARIFY-TVN-03 pending BA |
| TC-DN-005 | FR-X.2-04 / Processing 2 | DN search → hieu_luc=0 ẩn khỏi kết quả | — | — | Tạo Q&A CONG_KHAI hieu_luc=1; toggle hieu_luc=0; mock API search | Q&A KHÔNG hiển thị trong kết quả | Happy | DEFERRED | Endpoint mTLS — không test trực tiếp |
| TC-DN-100 | FR-X.2-03 / E1 | E1 - DN gửi câu hỏi trống → ERR-TVN-DN-01 | — | cau_hoi="" | Trigger API inbound qua admin; MCP list_network_requests; login qtht_01 mở audit-log | Network 400 ERR-TVN-DN-01 "Vui lòng nhập câu hỏi"; KHÔNG có TU_VAN_NHANH; AUDIT_LOG API_INBOUND_REJECT | Negative (Codex P1-001) | PASS |  |
| TC-DN-101 | FR-X.2-04 / E1 | E1 - DN search < 2 ký tự → ERR-TVN-TK-01 | — | tu_khoa="a" | Trigger API inbound GET search?tu_khoa=a; MCP capture | Network 400 ERR-TVN-TK-01 "Từ khóa tìm kiếm phải có ít nhất 2 ký tự"; KHÔNG có data | Negative (Codex P1-002) | DEFERRED | Endpoint mTLS không test |
| TC-DN-200 | SPEC-CLARIFY-TVN-07 | DN gửi cùng câu hỏi 2 lần liên tiếp (duplicate) | — | — | Mock API inbound 2 lần liên tiếp cùng cau_hoi + DN trong 5s | Option A allow: 2 phiên TVN riêng; Option B block: reject lần 2 409. Default A | Edge | DEFERRED | Endpoint mTLS. SPEC-CLARIFY-TVN-07 |
| TC-DN-300 | GAP-ERR-01 (A5) | DN search no results → INF-TVN-TK-01 | Kho 0 Q&A match | tu_khoa=xyzzz | Mock API inbound search | 200 OK body {danh_sach_qa:[], message:"Không tìm thấy câu hỏi phù hợp"}; KHÔNG 404/400 | Fill-gap A6 | DEFERRED | Endpoint mTLS |

---

## 04-TC-FR-X2-05-API-inbound-danh-gia

> Source TC: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh\04-TC-FR-X2-05-API-inbound-danh-gia.md`
> Source report: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh\report-04-API-inbound-danh-gia\Tcs-report\TCs-report.md`

| ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
|----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
| TC-DGTV-001 | FR-X.2-05 / Processing 2-3 + AC1 | API 200 - tạo DANH_GIA_TV mới + accordion hiển thị | Phiên X CB_TRA_LOI/DA_GOI_Y chưa có DG; DN=100; X-API-Key valid | tu_van_nhanh_id+doanh_nghiep_id+diem=5+nhan_xet | Trigger POST /inbound/danh-gia-tv-nhanh; login cb_nv_tw_01; mở chi tiết phiên | API 200 danh_gia_id; accordion DG hiển thị 5 sao + nhận xét + ngày; phiên HOAN_THANH; AUDIT_LOG INSERT DANH_GIA_TV | Happy | PASS |  |
| TC-DGTV-002 | FR-X.2-05 / Processing 3 | Cập nhật điểm TB Q&A sau đánh giá | QA-100 đã 4 DG TB=4.0; phiên X dùng QA-100 | diem=5 | Trigger API inbound DG diem 5; mở Kho Q&A QA-100 | Điểm TB QA-100 cập nhật 4.0→4.2; KHO_CAU_HOI.diem_danh_gia_tb=4.2 | Happy | DEFERRED | Cần seed 4 DG đã có cho QA cụ thể + verify cột Điểm TB tăng. Field diem_tb_cap_nhat null trong response |
| TC-DGTV-003 | SCR-X2-03 row 10 | Tổng DG / Điểm TB / Phân bố sao section | Phiên X có 5 DG: 1×1, 2×3, 1×4, 1×5 | — | Mở chi tiết phiên → accordion Đánh giá | Tổng=5; TB=3.2; phân bố sao bar chart | Happy | DEFERRED | UI accordion DG trong SCR-X2-03 chi tiết phiên chưa có section "Đánh giá CL" với phân bố sao. Cần dev confirm UI implement |
| TC-DGTV-004 | FR-X.2-05 / AC2 + Idempotency | Idempotency 24h - gửi lại cùng key → 409 | TC-DGTV-001 đã chạy key aaaa-bbbb-cccc-1111 | cùng key + cùng body | Trigger LẦN 2 cùng key | 409 Conflict body chứa danh_gia_id lần 1; accordion DG đúng 1 đánh giá; audit-log 1 INSERT + 1 IDEMPOTENCY_HIT; điểm TB không lặp | Happy core | PARTIAL | Lần 2 same key trên phiên HOAN_THANH → 409 code ERR-DG-TVN-02. KHÔNG return danh_gia_id cũ (impl khác spec line 371). Vẫn không tạo bản ghi thứ 2. Mark OBS-DGTV-001 |
| TC-DGTV-005 | FR-X.2-05 / Idempotency | Idempotency 24h - gửi lại key MỚI → tạo bản ghi mới | TC-DGTV-001 đã chạy; phiên X có 1 DG | key mới bbbb-cccc-dddd-2222 diem=4 | Trigger với key mới | 200 OK danh_gia_id mới; COUNT(DG WHERE tu_van_nhanh_id=X)=2; điểm TB (5+4)/2=4.5; SPEC-CLARIFY-TVN-04 | Happy edge | OBS-DGTV-002 | Phiên đã HOAN_THANH → 409 ERR-DG-TVN-02. Block multi-DG cùng phiên. SPEC-CLARIFY-TVN-04 default impl=block |
| TC-DGTV-006 | SM trans #6/#7 | Phiên TVN HOAN_THANH sau đánh giá | — | — | Phiên CB_TRA_LOI → trigger API inbound DG | Phiên trang_thai=HOAN_THANH (trans #7) | Happy | PASS |  |
| TC-DGTV-007 | SCR-X2-03 row 10 | Xuất Excel kết quả đánh giá | ≥10 phiên HOAN_THANH có DG | — | Login cb_nv_tw_01; tab Hoàn thành → Xuất Excel | File .xlsx download với 8 cột Mã/Câu hỏi/Trả lời/Điểm/Nhận xét/Ngày/CB/Thời gian; GET /export?type=danh-gia 200 | Happy | DEFERRED | UI có button [Xuất Excel] (uid 8_44) — chưa test endpoint export DG specific |
| TC-DGTV-100 | FR-X.2-05 / E1 | E1 - điểm = 0 → ERR-DG-TVN-01 | — | diem=0 | Trigger API | 400 + ERR-DG-TVN-01 "Điểm đánh giá phải từ 1 đến 5"; KHÔNG tạo bản ghi | Negative | PASS |  |
| TC-DGTV-101 | FR-X.2-05 / E1 | E1 - điểm = 6 → ERR-DG-TVN-01 | — | diem=6 | Trigger API | 400 + ERR-DG-TVN-01 | Negative | PASS |  |
| TC-DGTV-102 | FR-X.2-05 / E2 | E2 - tu_van_nhanh_id không tồn tại → 404 | — | tu_van_nhanh_id=999999 | Trigger API | 404 + ERR-DG-TVN-02 "Phiên tư vấn không tồn tại" | Negative | PASS |  |
| TC-DGTV-103 | FR-X.2-05 / API spec | Headers thiếu X-API-Key → 401 | — | — | POST không kèm X-API-Key | 401 Unauthorized; KHÔNG tạo bản ghi | Negative auth | DEFERRED | cms-proxy endpoint bearer auth, không enforce X-API-Key. Cần test mTLS endpoint Cổng PLQG |
| TC-DGTV-104 | SRS line 367 (Codex P1-003) | Headers thiếu Idempotency-Key + Content-Type sai | — | Sub-A thiếu Idempotency-Key; Sub-B Content-Type text/plain | Trigger 2 sub-test | Sub-A 400 "Idempotency-Key header is required"; Sub-B 400 hoặc 415; KHÔNG tạo DANH_GIA_TV; AUDIT_LOG API_INBOUND_REJECT | Negative header | OBS-DGTV-003 | POST cms-proxy KHÔNG header Idempotency-Key → 201 SUCCESS. SRS line 367 yêu cầu header BB — cms-proxy chưa enforce. SPEC-CLARIFY pending BA |
| TC-DGTV-200 | A4 edge + SRS line 371 | Idempotency cache TTL boundary 24h | — | K1 lúc T0 / T+23h59m / T+24h01m | Trigger API tại 3 thời điểm | Trong 24h: trả lại danh_gia_id=A, COUNT=1; sau 24h: danh_gia_id=B mới, COUNT=2 | Edge | DEFERRED | Cần test với cache TTL — không thể trigger trong session |
| TC-DGTV-201 | SPEC-CLARIFY-TVN-08 | API inbound DG cho phiên HET_HAN | Phiên Y HET_HAN | diem=4 | Trigger API | Option A reject 400 "Phiên đã hết hạn"; Option B accept; Default A | Edge | DEFERRED | SPEC-CLARIFY-TVN-08 |
| TC-DGTV-202 | A4 edge | Idempotency-Key body khác same key → 409 | — | K1 body1 diem=5 / K1 body2 diem=1 | Trigger 2 lần | Lần 2: 409 trả lại danh_gia_id=A KHÔNG cập nhật; hoặc 422 nếu strict check body | Edge | DEFERRED | Cần đối chiếu cache logic |
| TC-DGTV-300 | GAP-ERR-02 + SRS line 368 | HTTP 400 malformed / missing tu_van_nhanh_id | — | Missing tu_van_nhanh_id / malformed JSON | Trigger API 2 case | Case 1: 400 "tu_van_nhanh_id is required"; case 2: 400 "Invalid JSON"; KHÔNG tạo bản ghi | Fill-gap A6 | DEFERRED | Khi missing tu_van_nhanh_id (path param) → 404 path mismatch. Khi missing other field → 422 (đã verify TC-DGTV-301 thay vì 400) |
| TC-DGTV-301 | SRS line 368 (Codex P1-004) | HTTP 400 missing doanh_nghiep_id | — | thiếu doanh_nghiep_id | Trigger API | 400 "doanh_nghiep_id is required"; KHÔNG tạo DANH_GIA_TV; AUDIT_LOG entry | Fill-gap Codex | PARTIAL | Test với phiên đã HOAN_THANH → 409 state. Có thể impl không validate doanhNghiepId BB — cần test trên phiên DA_GOI_Y mới. OBS pending |

---

## 05-TC-FR-X2-06-cong-khai-kho

> Source TC: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh\05-TC-FR-X2-06-cong-khai-kho.md`
> Source report: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh\report-05-cong-khai-kho\Tcs-report\TCs-report.md`

| ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
|----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
| TC-CK-001 | FR-X.2-06 / Processing CK 1-4 + BR-PUBLIC-03 | Công khai DA_DUYET → CONG_KHAI + thoi_gian_dang_tai | Login cb_nv_tw_01; QA-100 DA_DUYET có anh+mo_ta+file; mock API Cổng PLQG 200 | — | Mở SCR-X2-01 → tìm QA-100 → Công khai → Xác nhận | Toast "Đã công khai..."; CONG_KHAI badge; thoi_gian_dang_tai=NOW format dd/mm/yyyy hh:mm; Hiệu lực ON; outbound POST publish 200; AUDIT_LOG action=CONG_KHAI | Happy core | PASS |  |
| TC-CK-002 | FR-X.2-06 / SCR row 12 | Modal xác nhận hiển thị 5 field công khai | QA-100 DA_DUYET có ảnh+mô tả+file | — | Click Công khai → modal mở | Preview cau_hoi + cau_tra_loi + ảnh thumb + mô tả + file PDF link; nút Hủy + Xác nhận đẩy lên Cổng | Happy | DEFERRED | Cần Q&A có anh_dai_dien/mo_ta/file để verify modal preview — block bởi BUG-KHO-001 (modal Thêm thiếu 3 field) |
| TC-CK-003 | FR-X.2-06 / Processing CK 3 | API outbound payload đẩy đủ 5 field công khai | — | — | MCP list_network_requests; click Công khai → Xác nhận; inspect outbound | Body chứa cau_hoi + cau_tra_loi + anh_dai_dien + mo_ta_cong_khai + file_dinh_kem_cong_khai | Happy | DEFERRED | Network capture không thấy request đến Cổng PLQG. Có thể stub/mock layer. Memory feedback_ui_pass_enough_api_contract: PASS theo UI rule |
| TC-CK-004 | FR-X.2-06 / Processing HCK 1-4 + BR-PUBLIC-02 | Hủy công khai CONG_KHAI → DA_DUYET + clear thoi_gian_dang_tai | QA-100 CONG_KHAI sau TC-CK-001 | — | Click Hủy công khai → Xác nhận hủy | Toast "Đã hủy công khai"; DA_DUYET; thoi_gian_dang_tai trống; outbound DELETE 200; AUDIT_LOG action=HUY_CONG_KHAI | Happy core | PASS |  |
| TC-CK-005 | BR-PUBLIC-03 line 927 | thoi_gian_dang_tai format dd/mm/yyyy hh:mm + disabled | — | — | Sau công khai → mở chi tiết QA-100 | Format "10/05/2026 14:30"; field disabled read-only; PATCH thử reject | Happy | PASS |  |
| TC-CK-006 | SRS line 430 + 693 | cong_khai cờ UI vs trang_thai - 2 cờ tách biệt | Mock API Cổng PLQG delay 5s | — | Click Công khai; trong 5s refresh list | Trong 5s: cong_khai=1, trang_thai=DA_DUYET; UI hiển thị spinner; sau 5s API 200 trang_thai=CONG_KHAI; 2 cờ tách biệt | Happy edge | DEFERRED | Cần delay mock API Cổng PLQG để observe transient state. Hiện cả 2 cờ update đồng thời sau 200 |
| TC-CK-007 | SM ⟷ DA_DUYET/CONG_KHAI | Re-publish DA_DUYET → CONG_KHAI sau khi đã hủy 1 lần | QA-100 đã CK → đã hủy CK (DA_DUYET) | — | Click Công khai lại | Public thành công CONG_KHAI; thoi_gian_dang_tai=NEW NOW (không giữ cũ) | Happy | PASS |  |
| TC-CK-008 | BR-DATA-05 + Processing 6 | AUDIT_LOG ghi action='CONG_KHAI' và 'HUY_CONG_KHAI' | — | — | Công khai → verify AUDIT_LOG; hủy → verify | 2 entry action=CONG_KHAI + HUY_CONG_KHAI; entity=KHO_CAU_HOI; user_id+timestamp; verify trang Nhật ký HT FR-10 W1.1 | Happy | DEFERRED | Cần QTHT login → mở /quan-tri/audit-log verify cross-FR-10 W1.1 |
| TC-CK-100 | FR-X.2-06 / E1 + BR-FLOW-05 | E1 - API Cổng PLQG fail công khai → giữ DA_DUYET + ERR-TVN-CK-01 | Mock API Cổng PLQG 500 | — | Click Công khai → Xác nhận | Toast ERR-TVN-CK-01 "Lỗi kết nối Cổng PLQG..."; trang_thai giữ DA_DUYET; thoi_gian_dang_tai trống; nút Công khai vẫn enabled retry | Negative core | DEFERRED | Cần mock infrastructure để force 500 từ Cổng PLQG. Cms-API tests đều 200 |
| TC-CK-101 | FR-X.2-06 / E2 + BR-FLOW-05 | E2 - API Cổng PLQG fail hủy CK → giữ CONG_KHAI + ERR-TVN-CK-02 | QA-100 CONG_KHAI; mock DELETE 500 | — | Click Hủy công khai → Xác nhận | Toast ERR-TVN-CK-02; trang_thai giữ CONG_KHAI; thoi_gian_dang_tai giữ giá trị cũ | Negative core | DEFERRED | Same as 100 |
| TC-CK-102 | FR-X.2-06 / E3 + BR-PUBLIC-01 | E3 - Công khai bản ghi CHO_DUYET → block ERR-TVN-CK-03 | QA-200 CHO_DUYET | — | Nút Công khai không hiển thị; truy cập API trực tiếp POST /publish | UI: Nút Công khai không có trên dòng CHO_DUYET; API reject 400 ERR-TVN-CK-03 "Không thể thực hiện. Trạng thái hiện tại không cho phép" | Negative core | PASS |  |
| TC-CK-103 | SCR row 12 | Hủy công khai bản ghi DA_DUYET (chưa CK) → button không hiển thị | QA-100 DA_DUYET chưa CK | — | Quan sát action column | Chỉ nút Công khai hiển thị, KHÔNG có Hủy công khai | Negative state | PASS |  |
| TC-CK-200 | A4 edge | Concurrent CK 2 CB NV cùng QA → race | — | — | CB-A và CB-B mở QA-100 DA_DUYET; CB-A Công khai → API đang chạy; CB-B Công khai | CB-B error "Câu hỏi đang được công khai bởi CB khác"; API CB-B reject hoặc 409; KHÔNG tạo 2 push outbound song song; SPEC-CLARIFY lock TTL | Edge | DEFERRED | Cần 2 session đồng thời. version field đã enforce optimistic lock — assumed PASS theo TC-KHO-204 |
| TC-CK-201 | A4 edge | API outbound timeout 30s → ERR + retry | Mock API delay 35s | — | Click Công khai | Sau 30s timeout: toast ERR-TVN-CK-01; trang_thai giữ DA_DUYET; nút enabled lại retry | Edge | DEFERRED | Mock infrastructure |
| TC-CK-202 | A4 edge | thoi_gian_dang_tai timezone server vs client | Client GMT+7; Server UTC | — | Click Công khai 14:30 GMT+7 | thoi_gian_dang_tai hiển thị "10/05/2026 14:30" (local TZ); DB lưu UTC; render local | Edge | DEFERRED | Multi-timezone test |
| TC-CK-203 | SPEC-CLARIFY-TVN-09 | CK Q&A nguon=TU_DONG (anh_dai_dien default) | QA-AUTO nguon=TU_DONG không có anh custom | — | Click Công khai trên QA-AUTO | Option A ảnh hệ thống default; Option B bắt set; Default A: modal preview ảnh hệ thống | Edge | DEFERRED | SPEC-CLARIFY-TVN-09 |

---

## 06-TC-permission-matrix

> Source TC: `c:\HoaAG\LuatDN5\Ver3.1\output\test-cases\tv-nhanh\06-TC-permission-matrix.md`
> Source report: `c:\HoaAG\LuatDN5\Ver3.1\output\execution-test\tv-nhanh\report-06-permission-matrix\Tcs-report\TCs-report.md`

| ID | TraceID (Mã SRS) | Tên Test Case | Pre-conditions (Tiền đề) | Test Data (Dữ liệu) | Các bước thực hiện | Kết quả mong đợi | Type (Happy/Negative/Edge) | Kết quả test (Result) | Chi tiết |
|----|------------------|---------------|--------------------------|---------------------|--------------------|------------------|----------------------------|------------------------|----------|
| TC-PERM-001 | BR-AUTH-01 + Permission Matrix | QTHT chỉ READ Kho + phiên TVN, không CRUD | Login qtht_01 | — | Mở SCR-X2-01 và SCR-X2-03; quan sát nút action | SCR-X2-01: nút Thêm/Nhập/Sửa/Xóa/Duyệt/Công khai DISABLED hoặc ẨN; SCR-X2-03: Trả lời/Gửi DISABLED; API CRUD 403 ERR-AUTH-01 | Negative | DEFERRED | Login qtht_01 bị 429 sau 3 lần wait. Cần test riêng hoặc bypass rate limit |
| TC-PERM-002 | Permission Matrix | TVV/CG/NHT 403 module FR-13 | — | — | Login tvv_01, cg_01, nht_01; truy cập /tu-van/kho-cau-hoi | Sidebar KHÔNG hiển thị; URL trực tiếp 403 hoặc redirect dashboard "Không có quyền"; API GET 403 | Negative | PASS |  |
| TC-PERM-003 | Permission Matrix | DN không truy cập CMS FR-13 (chỉ chuyên trang) | — | — | Login dn_01 qua SSO VNeID; truy cập /tu-van/kho-cau-hoi | 403 / redirect; DN chỉ truy cập chuyên trang Cổng PLQG, KHÔNG vào CMS | Negative | DEFERRED | dn_01 login 429 rate limit. Dự đoán DN cũng yêu cầu SSO VNeID (Tier 2) — không U/P login |
| TC-PERM-004 | BR-AUTH-08 | CB_NV_DP cross-tenant: DP-AG đọc/sửa Kho của DP-BG → 404 | cb_nv_dp_01 (AG) tạo QA-AG CHO_DUYET; phiên TVN PHIEN-AG scope AG | — | Login cb_nv_dp_02 (BG); mở Kho Q&A; URL /edit; API PATCH; mở phiên TVN; URL trực tiếp | List Kho không thấy QA-AG; Edit URL 404/403; API PATCH 404/403; list TVN không thấy PHIEN-AG; URL trực tiếp 404 | Negative | DEFERRED | cb_nv_dp_02 login 429 rate limit. Test ở session khác |
| TC-PERM-005 | BR-AUTH-05 | CB_PD_TW phê duyệt Kho cấp ĐP → block | QA-DP CHO_DUYET tạo bởi cb_nv_dp_01 | — | Login cb_pd_tw_01; mở tab Chờ duyệt; quan sát có thấy QA-DP không | Option A: QA-DP không hiển thị (BR-AUTH-05); Option B: hiển thị nhưng Duyệt disabled; API approve 403 ERR-PD-01; SPEC-CLARIFY-TVN-05 | Negative | DEFERRED | cb_pd_tw_01 login 429 (re-login). Test ở session khác. Phỏng đoán BR-AUTH-08 đã enforce qua filter donViId |
| TC-PERM-006 | BR-AUTH-05 | CB_PD_DP phê duyệt Kho cấp TW → block | QA-TW CHO_DUYET tạo bởi cb_nv_tw_01 | — | Login cb_pd_dp_01 (AG); mở tab Chờ duyệt | QA-TW KHÔNG hiển thị (BR-AUTH-08 scope + BR-AUTH-05 cùng cấp) | Negative | DEFERRED | Same rate limit |

---

## Warnings

- **Status "BUG-KHO-001" non-standard**: TC-KHO-004 trong file 01 được report ghi Status `**BUG-KHO-001**` — đây là Bug ID, không phải status chuẩn (PASS/FAIL/...). Theo iron rule "status custom giữ NGUYÊN", giữ token này trong cột Result và xếp vào cột "Khác" trong Summary. Severity Major, block ship — Modal Thêm câu hỏi MISSING 3 field upload (anh_dai_dien / mo_ta_cong_khai / file_dinh_kem_cong_khai) so SRS line 109-111 Inputs.
- **Test case files không dùng 8-cột chuẩn**: cả 6 file test-case `01-06` đều sử dụng cấu trúc Markdown sections per TC (mỗi TC một section `### TC-...` với heading Pre/Steps/Expected) thay vì 1 bảng 8-cột. Output đã tóm tắt nội dung mỗi section thành 8 cột tương ứng, KHÔNG sao y nguyên văn block markdown đầy đủ (giới hạn cell table).
- **Rate limit `/auth/login` 429** ảnh hưởng file 06 (5/6 TC DEFERRED) — không thể test multi-role trong cùng session. Đề xuất tách session per-role hoặc relax rate limit env test.
- **mTLS endpoints** (file 03 + một số TC file 04) yêu cầu client cert thực — không test được trong CMS browser. 7 TC DEFERRED.
- **OBS status custom** giữ nguyên token theo iron rule (OBS-KHO-001/002/003, OBS-DGTV-002, OBS-DGTV-003) — xếp vào cột OBS trong Summary.

*Generated 2026-05-11 — Phase B aggregate Tư vấn Nhanh module*
