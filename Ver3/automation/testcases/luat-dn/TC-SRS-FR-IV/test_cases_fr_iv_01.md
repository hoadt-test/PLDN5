# TEST CASES — FR-IV-01: Quản lý Tư vấn viên / Chuyên gia (UC39)

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-IV-01 — Quản lý TVV / Chuyên gia (UC39) |
| **Màn hình chính** | SCR-IV-01 (Danh sách TVV) · SCR-IV-02 (Form Thêm/Sửa) · SCR-IV-03 (Hồ sơ chi tiết) |
| **URL prototype** | `input/prototype/tu-van-vien/danh-sach.html` · `input/prototype/tu-van-vien/chi-tiet.html` |
| **Actor** | Cán bộ Nghiệp vụ (TW/BN/ĐP) — CRU*D · CB Phê duyệt (R* + duyệt) · NHT (tự quản lý hồ sơ UC41/49) · DN (R read-only khi công khai) · QTHT |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-20 |
| **Tổng số TC** | 78 |
| **Nguồn yêu cầu** | SRS v3 `srs-fr-04-chuyen-gia-tvv/` (fr-iv-01, entities, screens, state-machine, business-rules) + prototype `tu-van-vien/danh-sach.html` & `chi-tiet.html` |

> ⚠️ **Scope FR-IV-01 (CRUD + danh sách):** Bộ TC dưới đây tập trung vào các năng lực thuộc **FR-IV-01** được hiện trên SCR-IV-01 (danh sách + tabs + filter + Thêm mới + Xuất Excel) và SCR-IV-02 (Form) + những phần SCR-IV-03 gộp với FR-IV-01 (cập nhật trạng thái MH-04.7, công khai MH-04.8 — gộp theo consolidation v2.1).
> Các luồng **Thẩm định chi tiết 4 nhóm tiêu chí (FR-IV-06)**, **Phê duyệt/Từ chối (FR-IV-07)**, **Đánh giá (FR-IV-09)**, **Cập nhật năng lực (FR-IV-04)**, **Đăng ký NHT (FR-IV-03)**, **Lịch sử hỗ trợ (FR-IV-10)** chỉ được cover ở mức điều hướng & hiển thị. Khi cần kỹ hơn, xin gọi RBT riêng.

> ℹ️ **Nguồn SRS:** NotebookLM auth hết hạn tại thời điểm chạy → fallback sang bản SRS local `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/*.md` (source of truth tương đương). Assumption ghi rõ tại Bước 2.

> 🖥️ **UI-only scope:** Bộ TC đã được rà soát để tester thực thi **chỉ qua UI**, không cần truy vấn DB hay gọi API trực tiếp. Các trạng thái/dữ liệu xác thực qua: toast/inline message, badge/tab/count, nội dung hiển thị trên SCR-IV-01/02/03, file Excel xuất ra, Cổng PLQG công khai (mở tab mới). 3 TC (TC_004, TC_039, TC_078) đã bị đánh dấu BỎ vì bản chất yêu cầu công cụ API/DB — cần kỹ sư backend/QA có quyền thực thi riêng.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống quản lý mạng lưới tư vấn pháp lý (MLTV) — nền tảng nghiệp vụ công hỗ trợ DNNVV.
- **Bối cảnh:** FR-IV-01 là nền của Nhóm IV (UC39). Toàn bộ lifecycle TVV (Mới đăng ký → Chờ thẩm định → Đang thẩm định → (YCBS) → Chờ phê duyệt → Đang hoạt động → Tạm dừng/Vô hiệu hoá) đều xuất phát/ghi nhận ở SCR-IV-01. Data phân quyền theo đơn vị (`BR-AUTH-08`), soft delete (`BR-DATA-01`), audit log bất biến (`BR-DATA-05`). Tham chiếu NĐ77/2008 và NĐ55/2019 (`BR-LEGAL-04`).
- **Mục tiêu MVP:**
  1. CRUD TVV tại SCR-IV-01/02 hoạt động đúng: xem, thêm mới, sửa, xoá mềm, xuất Excel.
  2. Phân quyền dữ liệu theo đơn vị: ngang cấp tuyệt đối không nhìn thấy nhau, TW thấy toàn quốc.
  3. `ma_tvv` auto-gen theo pattern `TVV-{DON_VI_CODE}-{SEQ}`, `cccd` UNIQUE toàn hệ thống.
  4. Khoá Sửa khi TVV `VO_HIEU_HOA` (read-only). Khoá Xoá khi TVV đang có VU_VIEC/HOI_DAP chưa đóng (`ERR-TVV-05`/`ERR-TVV-VH-01`).
  5. Upload file: ảnh chân dung max 5MB (jpg/png); bằng cấp/chứng chỉ PDF, 10MB/file, tổng 50MB. Quét virus ClamAV trước khi lưu.
  6. 5 Tabs trạng thái map đúng SM-TVV. Batch "Công khai lên Cổng PLQG" chỉ áp dụng TVV `DANG_HOAT_DONG`.
  7. Audit trail bất biến cho mọi CUD + đổi trạng thái + công khai.
- **Scope test:** Đăng nhập & phân quyền dữ liệu → 5 tabs → filter/search 7 điều kiện → bảng + pagination → Thêm mới 19 fields (accordion 5 mục) → Sửa → Xoá mềm → Xuất Excel → Xem chi tiết SCR-IV-03 (header + 5 tabs + action buttons) → Cập nhật trạng thái (MH-04.7 gộp) → Công khai Cổng PLQG (MH-04.8 gộp, single + batch) → Upload/Security → State Machine SM-TVV → Audit Log.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV ĐP đăng nhập → "Quản lý chuyên gia / tư vấn viên" → hiện danh sách TVV của đơn vị, tab "Đang hoạt động" mặc định, paging 20/trang |
| **Happy Path 2** | CB NV nhấn `[+ Thêm TVV]` → SCR-IV-02 (Accordion 5 mục) → nhập đủ trường bắt buộc → Lưu → tạo TVV mới với `ma_tvv=TVV-{CODE}-{SEQ}`, `trang_thai=MOI_DANG_KY` |
| **Happy Path 3** | CB NV click "Sửa" trên 1 dòng → SCR-IV-02 prefill → cập nhật → Lưu → audit cũ/mới (chỉ khi `trang_thai != VO_HIEU_HOA`) |
| **Happy Path 4** | CB NV click "Xoá" trên 1 dòng chưa có vụ việc đang xử lý → confirm → soft delete (`is_deleted=1`) → biến mất khỏi bảng |
| **Happy Path 5** | CB NV nhấn "Xuất Excel" với filter hiện tại → tải file `.xlsx` đúng tập dữ liệu lọc |
| **Happy Path 6** | CB NV click Họ tên → SCR-IV-03 (Hồ sơ chi tiết) → 5 tab: Hồ sơ / Thẩm định / Năng lực / Lịch sử / Đánh giá + header actions |
| **Happy Path 7** | CB NV trên SCR-IV-03 nhấn "Cập nhật trạng thái" (MH-04.7 gộp) → modal chọn TT mới + lý do ≥10 ký tự → SM-TVV transition hợp lệ |
| **Happy Path 8** | CB NV trên SCR-IV-03 nhấn "Công khai lên Cổng PLQG" (MH-04.8 gộp) → gọi API → `la_cong_khai=true`, TVV xuất hiện trên Cổng PLQG công khai (chỉ khi `DANG_HOAT_DONG`) |
| **Happy Path 9** | CB NV tick checkbox nhiều TVV `DANG_HOAT_DONG` ở tab "Đang hoạt động" → "Công khai hàng loạt" → API per-record |
| **Alternate Path 1** | Tìm kiếm theo tên / mã TVV / CMND-CCCD (LIKE) |
| **Alternate Path 2** | Lọc multi: Lĩnh vực (multi) + Địa bàn + Tổ chức + Trạng thái + Khoảng ngày công nhận |
| **Alternate Path 3** | Click 5 tab trạng thái (Đang hoạt động / Tạm dừng / Mới đăng ký / Chờ thẩm định / Chờ phê duyệt) → bảng filter theo SM-TVV |
| **Alternate Path 4** | Tab "Mới đăng ký" hiển thị badge đỏ khi có TVV mới (`MOI_DANG_KY` hoặc `YEU_CAU_BO_SUNG`) |
| **Alternate Path 5** | Cột Lĩnh vực hiển thị max 3 tag + "+N" nếu nhiều hơn |
| **Alternate Path 6** | Chọn nhiều dòng checkbox → action bar batch (Công khai / Huỷ công khai) hiện, áp điều kiện |
| **Alternate Path 7** | Cập nhật TT `DANG_HOAT_DONG → VO_HIEU_HOA` khi không có VV/HOI_DAP đang xử lý → auto gỡ khỏi Cổng PLQG |
| **Alternate Path 8** | Upload ảnh chân dung + nhiều file bằng cấp (PDF) trong Drawer Thêm/Sửa — ClamAV scan |
| **Exception Path 1** | Bỏ trống `ho_ten` → ERR-TVV-01 "Họ tên là bắt buộc" |
| **Exception Path 2** | `cmnd_cccd` trùng với TVV khác (UNIQUE toàn hệ thống) → ERR-TVV-02 "Số CMND/CCCD đã tồn tại" |
| **Exception Path 3** | `email` sai format → ERR-TVV-03 "Email không hợp lệ" |
| **Exception Path 4** | `to_chuc_chinh_id` trỏ DANH_MUC đã xoá → ERR-TVV-04 "Tổ chức tư vấn không tồn tại" |
| **Exception Path 5** | Xoá TVV đang có VU_VIEC chưa hoàn thành → ERR-TVV-05 "TVV đang có vụ việc chưa hoàn thành" |
| **Exception Path 6** | Cố Sửa TVV `VO_HIEU_HOA` qua UI/API → 422 + "Không thể sửa TVV đã vô hiệu hoá" |
| **Exception Path 7** | Vô hiệu hoá TVV đang có VV/HOI_DAP active → ERR-TVV-VH-01 "TVV đang có vụ việc/hỏi đáp — không thể vô hiệu hoá" |
| **Exception Path 8** | Công khai TVV `!= DANG_HOAT_DONG` → ERR-CK-01 "Chỉ công khai TVV đang hoạt động" |
| **Exception Path 9** | API Cổng PLQG lỗi → WRN-CK-01 "Gọi API thất bại, đang retry (1/3)" — retry 3 lần |
| **Exception Path 10** | CB NV ĐP A truy cập (URL/API) TVV của ĐP B → 403 Forbidden |
| **Exception Path 11** | Upload ảnh chân dung > 5MB / sai định dạng (`.gif`, `.svg`) → reject |
| **Exception Path 12** | Upload file bằng cấp > 10MB / tổng > 50MB / không phải PDF → reject |
| **Exception Path 13** | File chứa virus → ClamAV reject + xoá file tạm + audit `UPLOAD_REJECTED_VIRUS` |
| **Exception Path 14** | Filter `Từ ngày công nhận` > `Đến ngày` → cảnh báo inline, không query |
| **Exception Path 15** | Xuất Excel > 10.000 dòng → WRN-TVV-01 "Hệ thống sẽ xuất 10.000 dòng đầu tiên" + tự cắt |
| **Exception Path 16** | Transition trái SM-TVV (vd `MOI_DANG_KY → DANG_HOAT_DONG` trực tiếp) → reject |
| **Exception Path 17** | Sửa concurrent (2 user cùng 1 bản ghi) → HTTP 409 optimistic lock theo `updated_at` |
| **Exception Path 18** | Modal cập nhật trạng thái: lý do < 10 ký tự → validation error |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa quy định rõ — tự giả định để chạy 1 mạch 6 bước)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|--------------------|
| Q1 | Format cụ thể của `ma_tvv` SEQ là gì (3 hay 4 chữ số)? | **Giả định:** `TVV-{DON_VI_CODE}-{SEQ}` với SEQ tối thiểu 3 chữ số, không reset theo ngày — ví dụ `TVV-HNI-001`, `TVV-HCM-012`. Prototype gợi ý 3 chữ số. |
| Q2 | CMND/CCCD có phân biệt 9 vs 12 chữ số không? | **Giả định:** Max 12, không rỗng (Y), UNIQUE toàn hệ thống. Cho phép cả 9 và 12 ký tự; chỉ số. |
| Q3 | Ảnh chân dung hỗ trợ định dạng nào? | **Giả định:** `.jpg`, `.jpeg`, `.png` (không cho `.gif`, `.svg`, `.bmp`, `.webp`). Max 5MB/file. |
| Q4 | File đính kèm "Bằng cấp" chỉ chấp nhận PDF hay cho DOCX? | **Giả định:** Chỉ PDF, max 10MB/file, tổng bộ file đính kèm ≤ 50MB/TVV. |
| Q5 | Lĩnh vực PL bắt buộc tối thiểu bao nhiêu? | **Giả định:** `≥ 1` (theo SRS). Max không giới hạn nhưng UI khuyến cáo ≤ 10. |
| Q6 | Khi TVV đang `VO_HIEU_HOA` có cho Xoá không? | **Giả định:** CÓ xoá mềm được (vì đã vô hiệu hoá). Chỉ chặn Sửa. Khi xoá vẫn kiểm tra ERR-TVV-05 (không có VV open — về lý thuyết không có vì đã vô hiệu trước). |
| Q7 | Sửa khi TVV `DANG_HOAT_DONG` có cần phê duyệt lại không? | **Giả định:** KHÔNG — CB NV sửa thông tin cá nhân/nghề nghiệp trực tiếp, ghi audit. Thẩm định lại chỉ khi thay đổi dữ liệu nhạy cảm (bằng cấp, chứng chỉ) → ngoài scope FR-IV-01. |
| Q8 | Modal Xoá hiển thị ra sao? | **Giả định:** Modal C12 "Bạn có chắc muốn xoá TVV '{ma_tvv} — {ho_ten}'? Hành động này không thể hoàn tác." với Huỷ/Đồng ý xoá. |
| Q9 | Khi xoá mềm, ảnh + file đính kèm có bị xoá vật lý? | **Giả định:** KHÔNG — giữ nguyên trong storage, chỉ set `is_deleted=1` ở TU_VAN_VIEN. Physical purge sau 1 năm theo policy data retention. |
| Q10 | Xuất Excel chứa cột gì? | **Giả định:** Toàn bộ cột UI + `cmnd_cccd`, `email`, `so_dien_thoai`, `dia_chi`, `trinh_do`, `chung_chi`, `kinh_nghiem` đầy đủ. Không export ảnh chân dung (link dẫn storage). |
| Q11 | SLA thẩm định TVV có không? | **Giả định:** Nằm ngoài FR-IV-01 (thuộc FR-IV-06). Không test tại đây. |
| Q12 | Batch Công khai số lượng max? | **Giả định:** Max 50 TVV/lần gọi API Cổng PLQG; vượt → chia batch. Retry 3 lần với exponential backoff (1s → 2s → 4s). |
| Q13 | Lý do Cập nhật trạng thái bắt buộc bao nhiêu ký tự? | **Giả định:** ≥ 10 ký tự (ERR-PD-03 reuse). |
| Q14 | Khi Vô hiệu hoá có gỡ khỏi Cổng PLQG? | **Giả định:** CÓ — auto call API gỡ khỏi Cổng PLQG, set `la_cong_khai=false`. |
| Q15 | Role NHT có được vào SCR-IV-01 không? | **Giả định:** KHÔNG — NHT chỉ tự xem/sửa hồ sơ mình (FR-IV-04/11). SCR-IV-01 dành cho CB NV/CB PD/QTHT. |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

Phân rã **kết hợp UI + luồng nghiệp vụ**:

| Module | Tên Module | Mô tả | Dependencies |
|--------|-----------|-------|--------------|
| M01 | **Truy cập & Phân quyền** | Đăng nhập, vào SCR-IV-01, áp `BR-AUTH-01`, `BR-AUTH-08` (lọc theo `don_vi_id`) | UC115 (quyền), DON_VI |
| M02 | **Toolbar & Tabs 5 trạng thái** | Breadcrumb, nút `+ Thêm TVV`, `Xuất Excel`; 5 tab map SM-TVV + badge đỏ tab "Mới đăng ký" | M01 |
| M03 | **Filter Bar & Search** | Từ khoá (tên/ma_tvv/cccd) + Lĩnh vực (multi) + Địa bàn + Tổ chức + Trạng thái + Date picker công nhận | M01, DANH_MUC |
| M04 | **Data Table & Pagination** | Bảng 11 cột (checkbox, ảnh, mã, họ tên, loại, lĩnh vực, tổ chức, điểm, trạng thái, ngày CN, action) + paging 20/trang | M01, M03 |
| M05 | **Thêm mới TVV (SCR-IV-02)** | Form Accordion 5 mục, validate 19 fields, auto-gen `ma_tvv`, set `MOI_DANG_KY`, upload ảnh + file, lưu TVV + TVV_TO_CHUC + HO_SO_TU_VAN_VIEN | M01, M12, BR-DATA-03, SM-TVV |
| M06 | **Chỉnh sửa TVV** | Prefill form, validate, cập nhật chỉ khi `NOT VO_HIEU_HOA`, readonly `ma_tvv`, optimistic lock | M01, M05 |
| M07 | **Xoá mềm** | Soft delete `is_deleted=1`, kiểm tra VV đang xử lý (ERR-TVV-05), ghi audit | M01, BR-DATA-01 |
| M08 | **Xuất Excel** | Truy vấn theo filter, max 10.000 rows, WRN-TVV-01 | M03 |
| M09 | **Xem chi tiết (SCR-IV-03)** | Header info + 5 tab (Hồ sơ/Thẩm định/Năng lực/Lịch sử/Đánh giá) + action buttons (Sửa/Cập nhật TT/Phê duyệt/Từ chối/Công khai) | M01, FR-IV-05 |
| M10 | **Cập nhật trạng thái (MH-04.7 gộp)** | Modal chọn TT mới + lý do ≥10 ký, validate theo SM-TVV, check VV đang xử lý khi vô hiệu hoá, auto gỡ Cổng PLQG | M01, SM-TVV, FR-IV-12 |
| M11 | **Công khai Cổng PLQG (MH-04.8 gộp)** | Single trên SCR-IV-03 + Batch trên SCR-IV-01; chỉ áp dụng `DANG_HOAT_DONG`; retry 3 lần; set `la_cong_khai` | M01, FR-IV-08 |
| M12 | **Upload File & Security (ClamAV)** | Ảnh chân dung (5MB/jpg-png) + bằng cấp/chứng chỉ (10MB/PDF, tổng 50MB); scan virus trước khi lưu | NFR Bảo mật |
| M13 | **Audit Log (CUD + TT + Công khai)** | Ghi AUDIT_LOG immutable cho mọi thao tác CUD, đổi trạng thái, công khai, reject virus | BR-DATA-05 |

---

## BƯỚC 4 — TRACEABILITY MATRIX

### Mapping Module ↔ Requirement / Business Rule

| Module | REQ (SRS) | Business Rule | Error/Warning Code | Risk Level |
|--------|-----------|---------------|--------------------|------------|
| M01 | UC115, `BR-AUTH-08` | BR-AUTH-01, BR-AUTH-08, BR-LEGAL-04 | — | **High** |
| M02 | SCR-IV-01 §MH-04.1 (row 1-7) | SM-TVV | — | Medium |
| M03 | SCR-IV-01 §MH-04.1 (row 8-14) | — | — | Medium |
| M04 | SCR-IV-01 §MH-04.1 (row 15-26), BR-DATA-07 | BR-DATA-07 | — | Medium |
| M05 | UC39 Inputs + Processing Thêm mới, SCR-IV-02 | BR-DATA-03 | ERR-TVV-01..04 | **High** |
| M06 | UC39 Processing Chỉnh sửa, SCR-IV-02 | BR-FLOW-03 (TVV VO_HIEU_HOA) | ERR-TVV-06 (assumed) | **High** |
| M07 | UC39 Processing Xoá | BR-DATA-01 | ERR-TVV-05 | **High** |
| M08 | UC39 Processing Xuất Excel | — | WRN-TVV-01 | Medium |
| M09 | UC43 (FR-IV-05), SCR-IV-03 | — | — | Medium |
| M10 | FR-IV-12 (gộp MH-04.7), SM-TVV | BR-FLOW-04 | ERR-TVV-VH-01 | **High** |
| M11 | FR-IV-08 (gộp MH-04.8) | BR-AUTH-08 | ERR-CK-01, WRN-CK-01 | **High** |
| M12 | NFR Bảo mật | (NFR ClamAV) | — | **High** |
| M13 | BR-DATA-05 | BR-DATA-05 | — | **High** |

### High-Level Test Scenarios theo Module

| Module | Risk | High-Level Scenario |
|--------|------|---------------------|
| M01 | High | (S01) Login CB NV ĐP → thấy TVV đơn vị; (S02) Cross-unit 403; (S03) TW toàn quốc; (S04) DN không vào CMS; (S05) Chưa login redirect |
| M02 | Medium | (S06) 5 tab filter đúng SM-TVV; (S07) Badge đỏ "Mới đăng ký"; (S08) Nút `+ Thêm TVV`/Xuất Excel hiển thị theo quyền |
| M03 | Medium | (S09) Search tên/ma_tvv/cccd; (S10) Multi-select lĩnh vực; (S11) Lọc đa điều kiện AND; (S12) Validation date range; (S13) Reset filter |
| M04 | Medium | (S14) Sort; (S15) Badges loại + trạng thái; (S16) Pagination 20/trang; (S17) Empty state; (S18) Điểm đánh giá "—" khi null |
| M05 | High | (S19) Happy path 19 fields; (S20) Auto-gen `ma_tvv`; (S21) CCCD UNIQUE; (S22) Validate email/SĐT/ngày sinh; (S23) FK tổ chức; (S24) Upload ảnh + file; (S25) Set MOI_DANG_KY; (S26) Audit log |
| M06 | High | (S27) Sửa MOI_DANG_KY; (S28) Chặn sửa VO_HIEU_HOA; (S29) readonly ma_tvv; (S30) Concurrent edit 409 |
| M07 | High | (S31) Xoá happy; (S32) Confirm dialog; (S33) ERR-TVV-05 VV đang xử lý; (S34) Không xuất hiện sau xoá |
| M08 | Medium | (S35) Excel theo filter; (S36) WRN-TVV-01 >10k; (S37) Empty result |
| M09 | Medium | (S38) Header + 5 tab hiển thị; (S39) Action buttons theo role/trạng thái; (S40) Nút Sửa ẩn khi VO_HIEU_HOA |
| M10 | High | (S41) DANG_HOAT_DONG→TAM_DUNG; (S42) Khôi phục; (S43) ERR-TVV-VH-01 khi còn VV; (S44) Vô hiệu hoá + gỡ Cổng PLQG; (S45) Lý do <10 ký tự reject |
| M11 | High | (S46) Công khai single DANG_HOAT_DONG; (S47) Batch; (S48) ERR-CK-01 sai TT; (S49) WRN-CK-01 retry; (S50) Huỷ công khai |
| M12 | High | (S51) Ảnh 5MB boundary; (S52) Ảnh sai format; (S53) Bằng cấp 10MB; (S54) Tổng 50MB vượt; (S55) ClamAV EICAR |
| M13 | High | (S56) Audit Create; (S57) Audit Update cũ→mới; (S58) Audit immutable |

---

## BƯỚC 5 — RBT & TC GENERATION (Sinh test cases chi tiết)

### Quy ước
- **TC ID:** `LDN_FRIV01_TC_<NNN>`
- **Risk Level:** High / Medium / Low (kế thừa từ Module)
- **Priority:** Critical / High / Medium / Low
- **Test Data:** Cụ thể, không placeholder
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table, State Transition

### Áp dụng kỹ thuật thiết kế

**1. Decision Table — Quyền theo role × trạng thái (CUD/action):**

| Trạng thái | CB NV cùng ĐV | CB NV khác ĐV | CB PD cùng ĐV | NHT sở hữu | DN | QTHT |
|-----------|---------------|---------------|---------------|-----------|----|----|
| `MOI_DANG_KY` | ✅ Sửa/Xoá | ❌ 403 | 👁 Xem | ✅ Sửa hồ sơ (UC11/49) | ❌ | ✅ Read |
| `CHO_THAM_DINH` | ✅ Sửa/Xoá | ❌ 403 | 👁 Xem | 👁 Xem | ❌ | ✅ Read |
| `DANG_THAM_DINH` | ✅ Sửa/Thẩm định | ❌ 403 | 👁 Xem | 👁 Xem | ❌ | ✅ Read |
| `YEU_CAU_BO_SUNG` | 👁 Xem | ❌ 403 | 👁 Xem | ✅ Bổ sung | ❌ | ✅ Read |
| `CHO_PHE_DUYET` | 👁 Xem | ❌ 403 | ✅ Duyệt/Từ chối | 👁 Xem | ❌ | ✅ Read |
| `DANG_HOAT_DONG` | ✅ Sửa/Cập nhật TT/Công khai | ❌ 403 | 👁 Xem | ✅ Sửa hồ sơ | 👁 (nếu công khai) | ✅ Read |
| `TAM_DUNG` | ✅ Khôi phục/Vô hiệu hoá | ❌ 403 | 👁 Xem | 👁 Xem | ❌ | ✅ Read |
| `VO_HIEU_HOA` | ❌ Không sửa, chỉ Khôi phục | ❌ 403 | 👁 Xem | ❌ | ❌ | ✅ Force-edit |
| `TU_CHOI` | 👁 Xem | ❌ 403 | 👁 Xem | ✅ Nộp lại hồ sơ | ❌ | ✅ Read |

**2. BVA cho `ho_ten` (max 200 ký tự):**

| Giá trị | Kết quả |
|---------|---------|
| 0 ký tự | ❌ ERR-TVV-01 |
| 1 ký tự | ✅ Hợp lệ |
| 200 ký tự | ✅ Hợp lệ (boundary) |
| 201 ký tự | ❌ "Họ tên tối đa 200 ký tự" |

**3. BVA cho `cmnd_cccd` (max 12):**

| Giá trị | Kết quả |
|---------|---------|
| "" | ❌ "CMND/CCCD là bắt buộc" |
| 8 ký tự | ❌ "CMND/CCCD phải 9 hoặc 12 chữ số" |
| 9 ký tự số | ✅ Hợp lệ (CMND cũ) |
| 12 ký tự số | ✅ Hợp lệ (CCCD) |
| 13 ký tự | ❌ "CMND/CCCD tối đa 12 ký tự" |
| Chứa chữ | ❌ "CMND/CCCD chỉ được chứa chữ số" |
| Đã tồn tại | ❌ ERR-TVV-02 |

**4. BVA cho Upload ảnh chân dung (max 5MB):**

| Dung lượng | Format | Kết quả |
|-----------|--------|---------|
| 4.99 MB | .jpg | ✅ |
| 5 MB chẵn | .png | ✅ (boundary) |
| 5.01 MB | .jpg | ❌ "Ảnh tối đa 5MB" |
| 1 MB | .gif | ❌ "Định dạng ảnh không hỗ trợ" |
| 1 MB | .svg | ❌ Reject |

**5. BVA cho Upload bằng cấp (PDF, max 10MB/file, tổng ≤ 50MB):**

| Kịch bản | Kết quả |
|---------|---------|
| 1 file 9.99MB PDF | ✅ |
| 1 file 10MB chẵn PDF | ✅ (boundary) |
| 1 file 10.01MB PDF | ❌ "File tối đa 10MB" |
| 5 file × 10MB = 50MB | ✅ (boundary tổng) |
| 5 file × 10MB + 1 file 1MB = 51MB | ❌ "Tổng file đính kèm vượt 50MB" |
| 1 file 5MB DOCX | ❌ "Chỉ hỗ trợ PDF" |

**6. EP cho `loai_tvv`:** {`TVV`, `CG`, `NHT`} hợp lệ; khác → reject (CHECK constraint).

**7. EP cho `trang_thai` (SM-TVV):** {`MOI_DANG_KY`, `CHO_THAM_DINH`, `DANG_THAM_DINH`, `YEU_CAU_BO_SUNG`, `CHO_PHE_DUYET`, `TU_CHOI`, `DANG_HOAT_DONG`, `TAM_DUNG`, `VO_HIEU_HOA`} hợp lệ; khác → reject.

**8. State Transition cho SM-TVV:**
- Hợp lệ: `MOI_DANG_KY → CHO_THAM_DINH → DANG_THAM_DINH → (YEU_CAU_BO_SUNG ↔ DANG_THAM_DINH) → CHO_PHE_DUYET → DANG_HOAT_DONG ↔ TAM_DUNG`; `DANG_HOAT_DONG / TAM_DUNG → VO_HIEU_HOA → DANG_HOAT_DONG`; `CHO_PHE_DUYET → TU_CHOI → CHO_THAM_DINH`.
- Vi phạm mẫu: `MOI_DANG_KY → DANG_HOAT_DONG` (bỏ qua thẩm định) → reject; `VO_HIEU_HOA → TAM_DUNG` (không có guard) → reject.

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Test Cases chuẩn)

### Phần 1 — M01 + M02 (Truy cập, Phân quyền, Toolbar/Tabs) — TC 001-011

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_001 | M01 | High | CB NV ĐP đăng nhập và truy cập SCR-IV-01 — chỉ thấy TVV đơn vị mình | User `cbnv.hanoi@btp.gov.vn` / `Test@123` thuộc Sở TP Hà Nội; DB có 30 TVV HN + 20 TVV HCM | 1. Đăng nhập `cbnv.hanoi@btp.gov.vn`<br>2. Menu "Chuyên gia / Tư vấn viên" > "Quản lý chuyên gia / tư vấn viên"<br>3. Quan sát danh sách | 1. Login thành công, redirect dashboard<br>2. URL `/tu-van-vien/danh-sach`, tiêu đề "Quản lý chuyên gia / tư vấn viên"<br>3. Bảng chỉ hiển thị 30 TVV của Sở TP Hà Nội, KHÔNG có TVV HCM. Tab mặc định "Đang hoạt động" active | Critical | User HN; DB seed 30 HN + 20 HCM |
| LDN_FRIV01_TC_002 | M01 | High | CB NV TW thấy TVV toàn quốc | User `cbnv.tw@btp.gov.vn` cấp TW; DB có TVV HN + HCM + ĐN | 1. Đăng nhập TW<br>2. Vào SCR-IV-01<br>3. Xem tổng count trên tabs | Hiển thị TVV tất cả đơn vị. Count = tổng TVV của HN + HCM + ĐN. Filter "Địa bàn" dropdown có thể chọn từng ĐV | Critical | User TW; DB multi-đơn vị |
| LDN_FRIV01_TC_003 | M01 | High | Cross-unit access — CB NV HN paste URL chi tiết TVV HCM → 403 | Login user HN; TVV `TVV-HCM-005` thuộc HCM | 1. Login user HN<br>2. Paste URL `/tu-van-vien/chi-tiet/TVV-HCM-005`<br>3. Quan sát phản hồi | Trang 403 "Bạn không có quyền truy cập tài nguyên này". Không lộ bất kỳ thông tin nào về TVV HCM | Critical | User HN; TVV HCM |
| ~~LDN_FRIV01_TC_004~~ | ~~M01~~ | ~~High~~ | ~~Cross-unit qua API — PUT trực tiếp TVV khác đơn vị~~ **(BỎ — yêu cầu gọi API trực tiếp, ngoài scope UI testing)** | — | — | — | — | — |
| LDN_FRIV01_TC_005 | M01 | High | DN không truy cập được SCR-IV-01 | User DN `dn001@congty.vn` | Login DN → truy cập `/tu-van-vien/danh-sach` | Redirect về cổng DN, hiển thị "Tài khoản này không được phép truy cập trang quản trị" | High | User DN |
| LDN_FRIV01_TC_006 | M01 | High | Chưa login → redirect /login returnUrl | Browser logout | Mở incognito → truy cập `/tu-van-vien/danh-sach` | Redirect `/login?returnUrl=/tu-van-vien/danh-sach`. Sau login đúng → quay về URL ban đầu | Critical | — |
| LDN_FRIV01_TC_007 | M02 | Medium | 5 tab trạng thái map đúng SM-TVV | DB HN có TVV đủ 5 trạng thái: `DANG_HOAT_DONG` (86), `TAM_DUNG` (12), `MOI_DANG_KY` (8), `DANG_THAM_DINH` (5), `CHO_PHE_DUYET` (3) | 1. Mở SCR-IV-01<br>2. Click lần lượt: Đang hoạt động → Tạm dừng → Mới đăng ký → Chờ thẩm định → Chờ phê duyệt<br>3. Kiểm tra count từng tab | Tab "Đang hoạt động" mặc định active (86). Tab "Tạm dừng" (12). Tab "Mới đăng ký" (8, badge đỏ). Tab "Chờ thẩm định" (5 — `DANG_THAM_DINH`). Tab "Chờ phê duyệt" (3 — `CHO_PHE_DUYET`). Tổng tab "Mới đăng ký" bao gồm `MOI_DANG_KY + YEU_CAU_BO_SUNG` | High | DB seed 5 TT |
| LDN_FRIV01_TC_008 | M02 | Medium | Badge đỏ tab "Mới đăng ký" hiển thị khi count > 0 | DB có 8 TVV `MOI_DANG_KY` | Mở SCR-IV-01, quan sát tab "Mới đăng ký" | Badge count "8" với style `background:var(--color-danger); color:#fff; padding:1px 6px; border-radius:10px` theo prototype | Medium | 8 TVV mới |
| LDN_FRIV01_TC_009 | M02 | Medium | Badge đỏ ẩn khi không có TVV `MOI_DANG_KY`/`YEU_CAU_BO_SUNG` | DB chỉ có TVV `DANG_HOAT_DONG` | Mở SCR-IV-01 | Tab "Mới đăng ký" hiển thị count "0" hoặc không hiển thị count, KHÔNG có badge đỏ | Medium | — |
| LDN_FRIV01_TC_010 | M02 | Medium | Nút `[+ Thêm mới]` và `[Xuất Excel]` hiện khi CB NV có quyền Create | User CB NV HN có permission `CREATE_TVV`, `EXPORT_TVV` | Mở SCR-IV-01 | Toolbar hiển thị `[Xuất Excel]` (secondary) + `[+ Thêm mới]` (primary) bên phải. Breadcrumb "Trang chủ › Quản lý chuyên gia / tư vấn viên" | High | — |
| LDN_FRIV01_TC_011 | M02 | Medium | Role CB PD — ẩn nút `+ Thêm mới`, giữ Xuất Excel | User `cbpd.hanoi@btp.gov.vn` (CB Phê duyệt) | Mở SCR-IV-01 | Nút `[+ Thêm mới]` KHÔNG hiển thị. Nút `[Xuất Excel]` hiển thị. Các dòng KHÔNG có nút "Sửa" (chỉ có "Xem") | High | User CB PD HN |

### Phần 2 — M03 (Filter Bar & Search) — TC 012-019

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_012 | M03 | Medium | Search theo họ tên — LIKE `Phạm Ngọc Bích` | DB có 3 TVV chứa "Phạm Ngọc" trong `ho_ten` | Nhập ô tìm kiếm `Phạm Ngọc Bích` → click Tìm kiếm | Bảng hiển thị 1 TVV khớp chính xác. URL append `?q=Ph%E1%BA%A1m+Ng%E1%BB%8Dc+B%C3%ADch`. Ký tự tiếng Việt có dấu được xử lý đúng | High | Keyword họ tên |
| LDN_FRIV01_TC_013 | M03 | Medium | Search theo mã TVV chính xác | DB có `TVV-HNI-001` | Nhập `TVV-HNI-001` → Tìm kiếm | Hiển thị đúng 1 bản ghi `TVV-HNI-001`. Highlight khớp từ | High | Mã TVV |
| LDN_FRIV01_TC_014 | M03 | Medium | Search theo CMND/CCCD 12 chữ số | DB có TVV với `cccd='001085012345'` | Nhập `001085012345` → Tìm kiếm | Hiển thị TVV có cccd khớp | High | CCCD |
| LDN_FRIV01_TC_015 | M03 | Medium | Multi-select lĩnh vực — Thuế + Doanh nghiệp | DB có 50 TVV lĩnh vực đa dạng | Mở dropdown "Lĩnh vực pháp lý" → tick `Thuế` + `Doanh nghiệp` → Tìm kiếm | Bảng chỉ chứa TVV có ít nhất 1 lĩnh vực thuộc {Thuế, DN} (OR trong multi-select). Cột "Lĩnh vực" trên bảng đều chứa ít nhất 1 trong 2 tag này. Prototype: dropdown checkbox | High | Lĩnh vực multi |
| LDN_FRIV01_TC_016 | M03 | Medium | Lọc đa điều kiện AND — Lĩnh vực=Lao động + Địa bàn=Hà Nội + Tổ chức=Trung tâm TVPL HN + Trạng thái=Đang hoạt động | DB seed 100 TVV | Chọn 4 filter trên → Tìm kiếm | Bảng chỉ chứa TVV thoả tất cả 4 điều kiện (AND giữa các filter, OR trong multi-select lĩnh vực) | High | Filter tổ hợp |
| LDN_FRIV01_TC_017 | M03 | Medium | Lọc theo khoảng ngày công nhận `01/01/2024 → 31/12/2024` | DB có TVV công nhận 2022-2026 | Chọn Từ ngày = `01/01/2024`, Đến ngày = `31/12/2024` → Tìm kiếm | Bảng chỉ hiển thị các TVV có cột "Ngày công nhận" nằm trong khoảng 01/01/2024 → 31/12/2024 (bao gồm 2 đầu mút) | High | Date range |
| LDN_FRIV01_TC_018 | M03 | Medium | Validation Từ ngày > Đến ngày | — | Chọn Từ ngày = `01/12/2024`, Đến ngày = `01/01/2024` → Tìm kiếm | Inline error đỏ dưới date picker: "Từ ngày phải nhỏ hơn hoặc bằng Đến ngày". Không gửi request, bảng giữ data cũ | Medium | Date sai thứ tự |
| LDN_FRIV01_TC_019 | M03 | Medium | Nút "↻ Xoá bộ lọc" reset toàn bộ | Đang có filter Lĩnh vực + Date active | Click "↻ Xoá bộ lọc" | Tất cả input filter reset default ("Tất cả", date trống, search trống). URL hết query params. Bảng reload toàn bộ data theo tab active | Medium | — |

### Phần 3 — M04 (Data Table & Pagination) — TC 020-025

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_020 | M04 | Medium | Sort theo cột "Ngày công nhận" — toggle ASC/DESC | DB có 10 TVV nhiều ngày công nhận | 1. Mở SCR-IV-01<br>2. Quan sát mặc định<br>3. Click header "Ngày công nhận" lần 1 → 2 | 2. Mặc định sort `ngay_cong_nhan DESC` (mới nhất đầu)<br>3. Click lần 1: ASC (cũ nhất đầu, icon `↑`). Lần 2: DESC (icon `↓`) | Medium | — |
| LDN_FRIV01_TC_021 | M04 | Medium | Badge "Loại" hiển thị đúng màu theo enum `loai_tvv` | DB có TVV (loai_tvv=TVV), CG, NHT | Quan sát cột "Loại" | TVV = badge xanh dương `background:#DBEAFE; color:#1D4ED8` "Tư vấn viên". CG = badge tím `#F3E8FF/#7C3AED` "Chuyên gia". NHT = badge xanh lá `#DCFCE7/#166534` "Người hỗ trợ" | High | Prototype style |
| LDN_FRIV01_TC_022 | M04 | Medium | Cột Lĩnh vực hiển thị max 3 tag + "+N" | TVV có 5 lĩnh vực | Quan sát dòng tương ứng | Hiển thị 3 tag lĩnh vực đầu + tag "+2" màu xám. Hover "+2" → tooltip 2 lĩnh vực còn lại | Medium | TVV 5 lĩnh vực |
| LDN_FRIV01_TC_023 | M04 | Medium | Cột điểm đánh giá hiển thị "—" khi `diem_danh_gia_tb` null | TVV mới, chưa có đánh giá | Quan sát | Cột Điểm đánh giá = `—` (dash em), không hiển thị 0 hay stars | Medium | TVV chưa đánh giá |
| LDN_FRIV01_TC_024 | M04 | High | Pagination 20/trang — tổng 86 TVV → 5 trang | DB HN có 86 TVV `DANG_HOAT_DONG` | 1. Mở SCR-IV-01 tab "Đang hoạt động"<br>2. Quan sát phân trang<br>3. Click trang 2, trang 5 | "Hiển thị 1-20 / 86 kết quả". Có 5 trang. Page 2: "Hiển thị 21-40". Page 5: "Hiển thị 81-86 / 86" | High | DB 86 TVV |
| LDN_FRIV01_TC_025 | M04 | Low | Empty state khi không có TVV | User mới, đơn vị mới chưa có TVV | Mở SCR-IV-01 | Hiển thị empty state: icon + label "Chưa có tư vấn viên nào trong đơn vị." + nút `[+ Thêm mới]` ngay dưới | Low | DB rỗng |

### Phần 4 — M05 (Thêm mới TVV — SCR-IV-02) — TC 026-043

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_026 | M05 | High | Happy path — nhập đủ 19 trường bắt buộc, Lưu thành công | Login CB NV HN; DB seed DANH_MUC (lĩnh vực/tổ chức) | 1. Click `[+ Thêm mới]` → SCR-IV-02<br>2. Accordion 1 (Cá nhân): ảnh `avatar.jpg` 200KB, Họ tên `Trần Văn Nam`, Ngày sinh `15/05/1980`, Giới tính `NAM`, CCCD `001080012345`, Email `nam.tran@conglylawfirm.vn`, SĐT `0912345678`, Địa chỉ `12 Trần Hưng Đạo, Hoàn Kiếm, HN`<br>3. Accordion 2 (Nghề nghiệp): Trình độ `Thạc sĩ`, Chứng chỉ `Luật sư — 1300/LS-BTP`, Số thẻ `LS-HN-001300`, Kinh nghiệm `10 năm tư vấn DN`<br>4. Accordion 3 (Tổ chức): Tổ chức chính `VP Luật sư Công Lý`, Lĩnh vực `Lao động + DN`, Địa bàn `Hà Nội`<br>5. Accordion 4 (File): Upload `bang_ths_luat.pdf` 2MB<br>6. Accordion 5 (Ghi chú): rỗng<br>7. Click "Lưu" | 7. Toast "Tạo TVV thành công (TVV-HNI-087)". Điều hướng SCR-IV-01. Trong bảng xuất hiện dòng mới với Mã `TVV-HNI-087`, Họ tên "Trần Văn Nam", badge trạng thái "Mới đăng ký". Click vào chi tiết SCR-IV-03 thấy đầy đủ 19 trường đã nhập + ảnh chân dung + file bằng cấp | Critical | Form đầy đủ |
| LDN_FRIV01_TC_027 | M05 | High | Auto-gen `ma_tvv` theo `TVV-{DON_VI_CODE}-{SEQ}` | DB HN có TVV-HNI-001 → 086; user HN | Thêm TVV mới, Lưu | Mã hiển thị trên danh sách/chi tiết = `TVV-HNI-087` đúng pattern `TVV-{DON_VI_CODE}-{SEQ}` với SEQ ≥ 3 chữ số. Tạo thêm các TVV kế tiếp thấy SEQ tăng liên tục, không reset theo ngày. Với user HCM → mã dạng `TVV-HCM-XXX` | Critical | DB seed SEQ |
| LDN_FRIV01_TC_028 | M05 | High | ERR-TVV-01 — bỏ trống `ho_ten` | SCR-IV-02 mở | 1. Bỏ trống Họ tên<br>2. Nhập các field khác hợp lệ<br>3. Lưu | Inline error đỏ dưới Họ tên: "Họ tên là bắt buộc" (mã `ERR-TVV-01`). Accordion 1 auto-expand nếu đang collapsed. Form KHÔNG submit | Critical | — |
| LDN_FRIV01_TC_029 | M05 | High | BVA `ho_ten` — 200 ký tự (boundary max) | SCR-IV-02 mở | Họ tên: chuỗi chính xác 200 ký tự + các field khác hợp lệ, Lưu | Lưu thành công. `ho_ten` = 200 chars | High | 200 chars |
| LDN_FRIV01_TC_030 | M05 | High | BVA `ho_ten` — 201 ký tự (vượt max) | SCR-IV-02 mở | Họ tên 201 ký tự, Lưu | Error: "Họ tên tối đa 200 ký tự". Counter "201/200" đỏ. Form không submit | High | 201 chars |
| LDN_FRIV01_TC_031 | M05 | High | ERR-TVV-02 — CCCD trùng | DB đã có TVV với `cccd='001085012345'` | 1. Thêm TVV mới<br>2. CCCD nhập trùng `001085012345`<br>3. Lưu | Inline error hiển thị dưới ô CCCD: "Số CMND/CCCD đã tồn tại" (mã `ERR-TVV-02`). Form không submit, vẫn ở lại SCR-IV-02. Sau khi huỷ form, quay về SCR-IV-01 không thấy TVV mới được tạo | Critical | CCCD trùng |
| LDN_FRIV01_TC_032 | M05 | High | BVA CCCD — 9 chữ số (CMND cũ hợp lệ) | SCR-IV-02 mở | CCCD = `001085099` (9 chữ số) + các field khác hợp lệ, Lưu | Lưu thành công | High | CCCD 9 số |
| LDN_FRIV01_TC_033 | M05 | High | BVA CCCD — 12 chữ số chứa chữ cái | SCR-IV-02 mở | CCCD = `001085ABC123` (có chữ) | Inline error: "CMND/CCCD chỉ được chứa chữ số". Form không submit | High | CCCD có chữ |
| LDN_FRIV01_TC_034 | M05 | High | BVA CCCD — 13 chữ số (vượt max 12) | SCR-IV-02 mở | CCCD = `0010850123456` (13 số) | Inline error: "CMND/CCCD tối đa 12 ký tự". Input clamp 12 char | High | CCCD 13 số |
| LDN_FRIV01_TC_035 | M05 | High | ERR-TVV-03 — Email sai RFC 5322 | SCR-IV-02 mở | Email = `bich.pham@@conglylawfirm..vn` | Inline error: "Email không hợp lệ" (mã `ERR-TVV-03`). Form không submit | High | Email sai |
| LDN_FRIV01_TC_036 | M05 | Medium | BVA SĐT — 9 ký tự (dưới min 10) | SCR-IV-02 mở | SĐT = `091234567` (9 chữ số) | Error: "Số điện thoại phải 10-11 chữ số" | Medium | SĐT 9 số |
| LDN_FRIV01_TC_037 | M05 | Medium | BVA SĐT — 11 ký tự (boundary max) | SCR-IV-02 mở | SĐT = `09123456789` (11 chữ số), các field khác hợp lệ, Lưu | Lưu thành công | Medium | SĐT 11 số |
| LDN_FRIV01_TC_038 | M05 | Medium | Ngày sinh > hôm nay → reject | SCR-IV-02 mở | Ngày sinh = `01/01/2030` (tương lai) | Inline error: "Ngày sinh phải nhỏ hơn hoặc bằng hôm nay". Date picker không cho chọn ngày >hôm nay | Medium | Ngày tương lai |
| ~~LDN_FRIV01_TC_039~~ | ~~M05~~ | ~~High~~ | ~~ERR-TVV-04 — Tổ chức chính không tồn tại (FK gãy)~~ **(BỎ — yêu cầu gọi API trực tiếp, ngoài scope UI testing)** | — | — | — | — | — |
| LDN_FRIV01_TC_040 | M05 | High | Lĩnh vực PL bắt buộc ≥ 1 | SCR-IV-02 mở | Accordion 3: không chọn lĩnh vực nào, các field khác hợp lệ, Lưu | Error: "Phải chọn ít nhất 1 lĩnh vực pháp lý". Form không submit | High | Lĩnh vực = [] |
| LDN_FRIV01_TC_041 | M05 | Medium | Tổ chức đối tác multi-select — N:N | SCR-IV-02 mở | Chọn Tổ chức chính `VP A`, Đối tác `[Trung tâm TVPL HN, Hội Luật gia VN]` → Lưu | Sau khi lưu, vào SCR-IV-03 (chi tiết TVV mới) → tab "Hồ sơ" → accordion "Tổ chức & Mạng lưới" hiển thị: Tổ chức chính "VP A" + 2 tổ chức đối tác "Trung tâm TVPL HN", "Hội Luật gia VN" đều ở trạng thái "Kích hoạt" | Medium | N:N |
| LDN_FRIV01_TC_042 | M05 | High | Tạo mới → set trạng thái "Mới đăng ký" và gửi thông báo CB NV cùng đơn vị | Happy path TC_026 | Sau Lưu thành công, kiểm tra SCR-IV-01 + icon notification + login bằng CB NV khác cùng đơn vị | Trong bảng SCR-IV-01 dòng TVV mới: badge trạng thái "Mới đăng ký", cột "Ngày công nhận" = "—" (chưa có). Trên SCR-IV-03 header không có nút "Công khai lên Cổng PLQG". Icon chuông thông báo của CB NV cùng đơn vị có badge đỏ, mở ra thấy nội dung "Hồ sơ TVV mới đăng ký: Trần Văn Nam" | Critical | — |
| LDN_FRIV01_TC_043 | M05 | Medium | Huỷ form — confirm khi có thay đổi | SCR-IV-02 mở, nhập Họ tên | Click "Huỷ" | Modal confirm "Bạn có thay đổi chưa lưu. Bạn có chắc muốn huỷ?" — nút "Tiếp tục chỉnh sửa" / "Huỷ bỏ thay đổi". Chọn "Huỷ bỏ" → quay về SCR-IV-01, không lưu | Medium | — |

### Phần 5 — M06 + M07 (Sửa, Xoá) — TC 044-051

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_044 | M06 | High | Sửa TVV `MOI_DANG_KY` thành công — audit cũ/mới | TVV `TVV-HNI-010` `MOI_DANG_KY` thuộc HN | 1. Click "Sửa" trên dòng TVV-HNI-010<br>2. SCR-IV-02 prefill<br>3. Đổi Địa chỉ thành `25 Lý Thường Kiệt, HK, HN`<br>4. Lưu | 2. Tất cả field prefill đúng. `Mã TVV` readonly (background xám, disabled)<br>4. Toast "Cập nhật thành công". Quay về SCR-IV-01: cột Địa chỉ của dòng TVV-HNI-010 hiển thị giá trị mới "25 Lý Thường Kiệt, HK, HN". Vào SCR-IV-03 → tab "Hồ sơ" thấy địa chỉ đã cập nhật | Critical | TVV `MOI_DANG_KY` |
| LDN_FRIV01_TC_045 | M06 | High | `ma_tvv` readonly — không đổi được qua UI | TVV `TVV-HNI-010` | Mở form Sửa → thử nhấp vào ô Mã TVV | Input Mã TVV có attribute `readonly` + `disabled` (background xám). Không thể focus hay gõ. Prototype yêu cầu "auto-gen chỉ hiện khi edit" | Critical | — |
| LDN_FRIV01_TC_046 | M06 | High | Chặn Sửa khi TVV `VO_HIEU_HOA` qua UI | TVV `TVV-HNI-020` `trang_thai=VO_HIEU_HOA` | Mở SCR-IV-01, tìm TVV-HNI-020 ở tab phù hợp | Trên dòng: nút "Sửa" KHÔNG hiển thị (ẩn) — chỉ có "Xem". Theo rule "Chỉ sửa khi NOT VO_HIEU_HOA" | Critical | TVV `VO_HIEU_HOA` |
| LDN_FRIV01_TC_047 | M06 | High | Concurrent edit — optimistic lock theo `updated_at` → HTTP 409 | User A & B cùng mở Sửa TVV-HNI-010 | 1. User A mở form, đổi Địa chỉ<br>2. User B mở form, đổi SĐT<br>3. User A Lưu (thành công, `updated_at` tăng)<br>4. User B Lưu | 4. Modal cảnh báo hiển thị: "Bản ghi đã được người khác cập nhật. Vui lòng tải lại để xem thay đổi mới nhất." có 2 nút "Tải lại" + "Huỷ". Form không lưu, đóng modal → quay lại SCR-IV-01 thấy chỉ địa chỉ (update của User A) đã lưu, SĐT không bị user B ghi đè | High | 2 tab concurrent |
| LDN_FRIV01_TC_048 | M07 | High | Xoá mềm TVV `MOI_DANG_KY` không có VV — happy path | TVV `TVV-HNI-015` `MOI_DANG_KY`, DB LICH_SU_HO_TRO_TVV và VU_VIEC không có `tu_van_vien_id=TVV-HNI-015` đang open | 1. Click "Xoá" trên dòng<br>2. Modal confirm<br>3. Click "Đồng ý xoá"<br>4. Kiểm tra UI + DB | 2. Modal "Bạn có chắc muốn xoá TVV 'TVV-HNI-015 — {ho_ten}'? Hành động này không thể hoàn tác."<br>4. Toast "Xoá thành công". TVV biến mất khỏi bảng ở tab hiện tại và mọi tab trạng thái khác. Search theo mã TVV-HNI-015 → không có kết quả. Xuất Excel → không có dòng TVV-HNI-015 | Critical | TVV không VV |
| LDN_FRIV01_TC_049 | M07 | High | Huỷ confirm xoá — không xoá | TVV `MOI_DANG_KY` | 1. Click "Xoá"<br>2. Click "Huỷ" trên modal | Modal đóng. TVV vẫn xuất hiện trong bảng với đầy đủ dữ liệu, không có thay đổi | High | — |
| LDN_FRIV01_TC_050 | M07 | High | ERR-TVV-05 — chặn xoá TVV có VV đang xử lý | TVV `TVV-HNI-001` `DANG_HOAT_DONG`; có VU_VIEC `VV-HNI-20260328-012` đang xử lý gắn với TVV này (xem trên màn VV) | 1. Click "Xoá"<br>2. Confirm "Đồng ý xoá" | Modal lỗi hiển thị: "TVV đang có vụ việc chưa hoàn thành" (mã `ERR-TVV-05`), có link "VV-HNI-20260328-012" dẫn đến màn chi tiết vụ việc. Đóng modal → TVV vẫn còn trong bảng | Critical | TVV có VV đang xử lý |
| LDN_FRIV01_TC_051 | M07 | Medium | TVV đã xoá không xuất hiện ở mọi tab/filter/search | TVV `TVV-HNI-016` đã được xoá mềm qua UI (TC_048) | 1. Vào SCR-IV-01 tab "Đang hoạt động"<br>2. Vào tab "Tạm dừng", "Mới đăng ký" etc.<br>3. Search `TVV-HNI-016`<br>4. Xuất Excel | TVV không xuất hiện ở bất kỳ đâu trong UI và file Excel xuất ra | High | TVV đã xoá |

### Phần 6 — M08 (Xuất Excel) — TC 052-054

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_052 | M08 | Medium | Xuất Excel theo filter đang áp — 20 TVV lĩnh vực Thuế | User HN; filter Lĩnh vực=Thuế (20 TVV) | 1. Áp filter<br>2. Click "Xuất Excel" | Browser tải `tu-van-vien_20260420_HHmmss.xlsx`. Mở file: 20 dòng, header 15 cột: Mã TVV, Họ tên, Loại, CCCD, Email, SĐT, Địa chỉ, Trình độ, Tổ chức chính, Tổ chức đối tác, Lĩnh vực, Địa bàn, Điểm đánh giá, Trạng thái, Ngày công nhận. Sheet name "Danh sach tu van vien" | High | 20 TVV Thuế |
| LDN_FRIV01_TC_053 | M08 | High | WRN-TVV-01 — vượt 10.000 dòng → tự cắt + cảnh báo | DB có 11.500 TVV thoả filter (user TW không filter) | 1. User TW, không filter<br>2. Click "Xuất Excel" | Modal cảnh báo trước khi tải: "Hệ thống sẽ xuất 10.000 dòng đầu tiên (tổng: 11.500)" (mã `WRN-TVV-01`) — nút "Tiếp tục" / "Huỷ". Click "Tiếp tục" → file chỉ 10.000 dòng (sort `ngay_cong_nhan DESC`) | Critical | DB 11.500 |
| LDN_FRIV01_TC_054 | M08 | Medium | Excel empty result set | Filter Lĩnh vực=Hình sự (TVV không có) → 0 kết quả | Click "Xuất Excel" | Toast info "Không có dữ liệu để xuất" HOẶC file Excel chỉ header, 0 dòng data | Medium | Filter rỗng |

### Phần 7 — M09 (Xem chi tiết SCR-IV-03) — TC 055-060

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_055 | M09 | Medium | Click họ tên → điều hướng SCR-IV-03 và hiển thị header info | TVV `TVV-HNI-001 — Phạm Ngọc Bích` `DANG_HOAT_DONG`, điểm `8.5`, 32 đánh giá | 1. Click link "TS. Phạm Ngọc Bích" trên dòng<br>2. Kiểm tra URL + header | URL `/tu-van-vien/chi-tiet/TVV-HNI-001`. Breadcrumb "Trang chủ › Chuyên gia/Tư vấn viên › Phạm Ngọc Bích". Nút "← Quay lại danh sách". Header card: ảnh chân dung 80x100, tên `Phạm Ngọc Bích` (20px bold), badge "● Đang hoạt động" xanh lá + badge "Tư vấn viên". Info row: Mã `TVV-HNI-001`, Công nhận `15/06/2024`, Đánh giá `8.5/10 (32 đánh giá)`, Tổ chức `VP Luật sư Công Lý`. Tags lĩnh vực | Medium | TVV đầy đủ data |
| LDN_FRIV01_TC_056 | M09 | Medium | 5 Tabs hiển thị đúng thứ tự và nội dung | Đang ở SCR-IV-03 của TVV-HNI-001 | 1. Click lần lượt: Hồ sơ → Thẩm định → Năng lực → Lịch sử → Đánh giá<br>2. Quan sát nội dung mỗi tab | Tab Hồ sơ (active mặc định): 4 accordion Thông tin cá nhân / Nghề nghiệp / Tổ chức & Mạng lưới / File đính kèm. Tab Thẩm định: 4 card Pháp lý/Năng lực/Hiệu quả/Mạng lưới (read-only). Tab Năng lực: bảng bằng cấp + chứng chỉ + tóm tắt. Tab Lịch sử: KPI 3 card + bảng VV (count 15). Tab Đánh giá: score summary + review list (count 32) | Medium | — |
| LDN_FRIV01_TC_057 | M09 | Medium | Action header `Sửa hồ sơ` mở SCR-IV-02 prefill | TVV `DANG_HOAT_DONG` | Click "Sửa hồ sơ" trên header | Điều hướng `/tu-van-vien/chi-tiet/{id}/sua` hoặc mở SCR-IV-02 với prefill đầy đủ. Breadcrumb "... › Chỉnh sửa [Phạm Ngọc Bích]" | Medium | — |
| LDN_FRIV01_TC_058 | M09 | Medium | Nút "Sửa hồ sơ" ẩn khi TVV `VO_HIEU_HOA` | TVV `VO_HIEU_HOA` | Vào SCR-IV-03 | Header chỉ hiển thị nút "Cập nhật trạng thái" (để khôi phục). Nút "Sửa hồ sơ" ẩn. Nút "Công khai lên Cổng PLQG" ẩn | Medium | TVV vô hiệu hoá |
| LDN_FRIV01_TC_059 | M09 | Medium | Nút "Công khai lên Cổng PLQG" chỉ hiện khi `DANG_HOAT_DONG AND la_cong_khai=false` | TVV `DANG_HOAT_DONG, la_cong_khai=false` | Vào SCR-IV-03 | Nút "Công khai lên Cổng PLQG" (primary) hiển thị ở header. Khi `la_cong_khai=true` → nút đổi thành "Huỷ công khai" | Medium | — |
| LDN_FRIV01_TC_060 | M09 | Medium | Nút "Phê duyệt"/"Từ chối" chỉ hiện khi `CHO_PHE_DUYET` với CB PD cùng cấp | TVV `CHO_PHE_DUYET` thuộc HN; user `cbpd.hanoi@btp.gov.vn` | Vào SCR-IV-03 | Nút "Phê duyệt" (primary) + "Từ chối" (danger) hiển thị. Với user `cbpd.tw@btp.gov.vn` (khác cấp) → KHÔNG hiển thị (BR-AUTH-05, BR-FLOW-03) | High | CB PD cùng cấp |

### Phần 8 — M10 (Cập nhật trạng thái — MH-04.7 gộp) — TC 061-066

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_061 | M10 | High | Modal cập nhật trạng thái hiển thị đúng danh sách TT khả dụng theo SM-TVV | TVV `DANG_HOAT_DONG`, user CB NV HN | 1. SCR-IV-03 → click "Cập nhật trạng thái"<br>2. Quan sát modal | Modal C-TT: Dropdown "Trạng thái mới" chỉ hiện các transition hợp lệ từ DANG_HOAT_DONG: `TAM_DUNG`, `VO_HIEU_HOA`. KHÔNG có MOI_DANG_KY/CHO_THAM_DINH. Textarea "Lý do" (bắt buộc, min 10 ký tự). Nút "Huỷ" / "Xác nhận" | Critical | TVV `DANG_HOAT_DONG` |
| LDN_FRIV01_TC_062 | M10 | High | Happy: DANG_HOAT_DONG → TAM_DUNG với lý do hợp lệ | TVV `DANG_HOAT_DONG` | 1. Modal mở<br>2. Chọn TT mới = TAM_DUNG<br>3. Lý do = `Tạm dừng theo yêu cầu NHT do bận công tác cá nhân` (46 ký tự)<br>4. Xác nhận | Toast success "Đã cập nhật trạng thái sang Tạm dừng". SCR-IV-03 reload: badge đổi sang "Tạm dừng" (vàng đậm). Quay về SCR-IV-01 → tab "Tạm dừng" count tăng 1 và TVV này xuất hiện tại tab đó, KHÔNG còn ở tab "Đang hoạt động" | Critical | — |
| LDN_FRIV01_TC_063 | M10 | High | Lý do < 10 ký tự → validation | Modal mở | Chọn TT=TAM_DUNG, lý do = `Bận` (3 ký tự), Xác nhận | Inline error dưới textarea: "Lý do phải tối thiểu 10 ký tự". Counter `3/10`. Form không submit | High | Lý do ngắn |
| LDN_FRIV01_TC_064 | M10 | High | ERR-TVV-VH-01 — chặn vô hiệu hoá khi TVV có VV đang xử lý | TVV `DANG_HOAT_DONG` + có 1 VU_VIEC đang xử lý gắn với TVV (xem trên màn VV) | 1. Modal → TT=VO_HIEU_HOA<br>2. Lý do hợp lệ<br>3. Xác nhận | Error message hiển thị trong modal: "TVV đang có 1 vụ việc chưa hoàn thành — không thể vô hiệu hoá" (mã `ERR-TVV-VH-01`). Modal hiển thị link đến danh sách VV. Đóng modal → badge trạng thái TVV vẫn là "Đang hoạt động", TVV vẫn ở tab "Đang hoạt động" | Critical | TVV có VV open |
| LDN_FRIV01_TC_065 | M10 | High | Happy: Vô hiệu hoá → auto gỡ khỏi Cổng PLQG | TVV `DANG_HOAT_DONG` đã công khai Cổng PLQG, không có VV đang xử lý | 1. Modal → TT=VO_HIEU_HOA<br>2. Lý do hợp lệ<br>3. Xác nhận | SCR-IV-03: badge đổi sang "Vô hiệu hoá" (đen), nút "Công khai lên Cổng PLQG" và "Sửa hồ sơ" ẩn. Mở Cổng PLQG công khai (tab mới, giao diện public) → TVV này không còn xuất hiện trên danh sách công khai | Critical | TVV công khai |
| LDN_FRIV01_TC_066 | M10 | High | Happy: VO_HIEU_HOA → DANG_HOAT_DONG (khôi phục) | TVV `VO_HIEU_HOA` | 1. Modal → TT=DANG_HOAT_DONG<br>2. Lý do = `Khôi phục theo quyết định bộ phận nhân sự tháng 04/2026` (59 ký tự)<br>3. Xác nhận | Badge trên SCR-IV-03 đổi sang "Đang hoạt động" (xanh lá). Quay về SCR-IV-01 → TVV xuất hiện trở lại ở tab "Đang hoạt động". Mở Cổng PLQG công khai → vẫn chưa thấy TVV, cần thao tác công khai riêng | High | Khôi phục |

### Phần 9 — M11 (Công khai Cổng PLQG — MH-04.8 gộp) — TC 067-072

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_067 | M11 | High | Công khai single TVV `DANG_HOAT_DONG` từ SCR-IV-03 | TVV-HNI-001 `DANG_HOAT_DONG`, chưa công khai | 1. SCR-IV-03 → click "Công khai lên Cổng PLQG"<br>2. Modal confirm → "Xác nhận" | Toast "Đã công khai thành công". Nút header đổi thành "Huỷ công khai". Trên SCR-IV-03 xuất hiện badge/label "Đã công khai Cổng PLQG" kèm ngày công khai = hôm nay. Mở Cổng PLQG công khai (tab mới) → thấy TVV-HNI-001 xuất hiện trên danh sách công khai | Critical | — |
| LDN_FRIV01_TC_068 | M11 | High | ERR-CK-01 — UI ẩn nút "Công khai" khi TVV không ở `DANG_HOAT_DONG` | TVV `TAM_DUNG`, `MOI_DANG_KY`, `VO_HIEU_HOA` | Vào SCR-IV-03 của từng TVV trạng thái trên | Header SCR-IV-03 không hiển thị nút "Công khai lên Cổng PLQG" cho bất kỳ trạng thái nào khác `DANG_HOAT_DONG`. Ở SCR-IV-01 tick checkbox TVV `TAM_DUNG` → action bar batch "Công khai hàng loạt" disabled hoặc không áp dụng cho các record này (nếu mix thì skip, xem TC_070) | Critical | TVV `TAM_DUNG` |
| LDN_FRIV01_TC_069 | M11 | High | Batch công khai từ SCR-IV-01 — 5 TVV `DANG_HOAT_DONG` | Tab "Đang hoạt động"; tick 5 TVV `DANG_HOAT_DONG` chưa công khai | 1. Tick checkbox 5 dòng<br>2. Action bar hiện "Đã chọn 5 TVV"<br>3. Click "Công khai lên Cổng PLQG"<br>4. Confirm | Modal confirm "5 TVV sẽ được công khai lên Cổng PLQG". Toast tổng kết "Công khai 5/5 TVV thành công". Mở Cổng PLQG công khai → cả 5 TVV đều xuất hiện. Vào từng SCR-IV-03 của 5 TVV đều thấy nút "Huỷ công khai" | High | 5 TVV `DANG_HOAT_DONG` |
| LDN_FRIV01_TC_070 | M11 | High | Batch mix — có TVV không đủ điều kiện → bỏ qua, tiếp tục các TVV khác | Chọn 5 TVV: 3 `DANG_HOAT_DONG`, 1 `TAM_DUNG`, 1 `DANG_HOAT_DONG, la_cong_khai=true` | 1. Tick 5<br>2. Click "Công khai"<br>3. Confirm | Modal cảnh báo: "3 TVV sẽ được công khai. 2 TVV không đủ điều kiện (1 Tạm dừng, 1 đã công khai) sẽ bị bỏ qua." Sau xác nhận: 3 records thành công, 2 records skip. Toast "Công khai 3/5 TVV thành công. 2 bỏ qua." | High | 5 mixed |
| LDN_FRIV01_TC_071 | M11 | High | WRN-CK-01 — UI hiển thị thông báo retry khi Cổng PLQG lỗi | Môi trường test cấu hình Cổng PLQG fail 2 lần đầu, OK lần 3 (QA env setup sẵn) | Công khai 1 TVV `DANG_HOAT_DONG` | Trong khi xử lý, UI hiện toast/thông báo cảnh báo tuần tự: "WRN-CK-01: Gọi API thất bại, đang retry (1/3)" → "(2/3)" → "(3/3)" (khoảng cách 1s → 2s → 4s). Cuối cùng hiện toast success "Công khai thành công (sau 3 lần thử)". Nút header đổi thành "Huỷ công khai" | High | QA env mock fail 2 lần |
| LDN_FRIV01_TC_072 | M11 | Medium | Huỷ công khai — TVV đã công khai trước đó | TVV `DANG_HOAT_DONG` đã công khai Cổng PLQG | SCR-IV-03 → nút "Huỷ công khai" → confirm | Toast "Huỷ công khai thành công". Nút đổi về "Công khai lên Cổng PLQG". Label/badge "Đã công khai Cổng PLQG" biến mất. Mở Cổng PLQG công khai → TVV không còn xuất hiện | Medium | — |

### Phần 10 — M12 + M13 (Upload/Security, Audit Log) — TC 073-078

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|------------|-----------------|----------|-----------|
| LDN_FRIV01_TC_073 | M12 | High | BVA — ảnh chân dung 5MB chẵn JPG (boundary max) | SCR-IV-02 mở | Upload `avatar_5mb.jpg` (5.242.880 bytes) | Upload thành công, preview 120x160 hiển thị. Không cảnh báo | High | Ảnh 5MB chẵn |
| LDN_FRIV01_TC_074 | M12 | High | Ảnh chân dung 5.01MB → reject | SCR-IV-02 mở | Upload `avatar_5_01mb.jpg` | Client-side reject trước upload. Toast "Ảnh chân dung tối đa 5MB". File không thêm vào form | Critical | Ảnh 5.01MB |
| LDN_FRIV01_TC_075 | M12 | High | Ảnh sai định dạng `.gif`/`.svg` → reject | SCR-IV-02 mở | Upload `logo.gif` 1MB | Reject ngay (kiểm tra MIME + extension). Toast "Định dạng ảnh không hỗ trợ. Chỉ cho phép .jpg, .jpeg, .png" | Critical | .gif/.svg |
| LDN_FRIV01_TC_076 | M12 | High | Upload file bằng cấp — tổng 50MB boundary OK | SCR-IV-02 mở | Upload 5 file PDF, mỗi file 10MB → tổng 50MB chẵn | Cả 5 files xuất hiện. Upload thành công, ClamAV pass. Counter tổng `50 / 50 MB` | High | 5×10MB PDF |
| LDN_FRIV01_TC_077 | M12 | High | ClamAV phát hiện EICAR virus → reject trên UI | SCR-IV-02 mở; ClamAV service running; file `bang_cap_eicar.pdf` chứa EICAR signature | 1. Upload file EICAR<br>2. Đợi scan | UI hiện trạng thái upload "Đang quét virus..." rồi chuyển sang reject. Toast đỏ "File chứa mã độc, đã bị từ chối". File KHÔNG xuất hiện trong danh sách file đính kèm của form. Lưu form → SCR-IV-03 tab "File đính kèm" không có file EICAR | Critical | EICAR |
| ~~LDN_FRIV01_TC_078~~ | ~~M13~~ | ~~High~~ | ~~AUDIT_LOG immutable — thử UPDATE/DELETE log → reject~~ **(BỎ — yêu cầu DB client truy vấn trực tiếp bảng audit_log, ngoài scope UI testing)** | — | — | — | — | — |

---

## Tổng kết

- **Tổng TC:** 78 — trong đó **3 TC đã bỏ** (TC_004, TC_039, TC_078 — ngoài scope UI testing vì yêu cầu gọi API/query DB trực tiếp). **Thực thi UI:** 75 TC.
- **Phân bố mức độ (75 TC thực thi):** Critical: 26, High: 32, Medium: 16, Low: 1
- **Phân bổ theo Module:**

| Module | Số TC | Risk |
|--------|-------|------|
| M01 — Truy cập & Phân quyền | 6 | High |
| M02 — Toolbar & Tabs | 5 | Medium |
| M03 — Filter Bar & Search | 8 | Medium |
| M04 — Data Table & Pagination | 6 | Medium |
| M05 — Thêm mới TVV | 18 | High |
| M06 — Chỉnh sửa TVV | 4 | High |
| M07 — Xoá mềm | 4 | High |
| M08 — Xuất Excel | 3 | Medium |
| M09 — Xem chi tiết SCR-IV-03 | 6 | Medium |
| M10 — Cập nhật trạng thái (MH-04.7) | 6 | High |
| M11 — Công khai Cổng PLQG (MH-04.8) | 6 | High |
| M12 — Upload File & Security | 5 | High |
| M13 — Audit Log | 1 | High |

- **Traceability coverage:** 100% BR (BR-AUTH-01, BR-AUTH-05, BR-AUTH-08, BR-DATA-01, BR-DATA-03, BR-DATA-05, BR-DATA-07, BR-FLOW-03, BR-FLOW-04, BR-LEGAL-04) + Error codes (ERR-TVV-01..05, ERR-TVV-VH-01, ERR-CK-01, WRN-TVV-01, WRN-CK-01) + SM-TVV transitions.

- **Ambiguities đã giải quyết tại Bước 2:** 15 Q/A với assumption cụ thể (Q1–Q15). Các câu hỏi Q3/Q4/Q6/Q13 cần xác nhận lại với BA/PO trước khi vào UAT.

- **Khuyến nghị mở rộng:** Các TC tập trung FR-IV-01 CRUD + liên kết SM-TVV/Cổng PLQG. Để phủ toàn bộ lifecycle TVV, cần chạy RBT riêng cho: **FR-IV-05** (chi tiết TVV), **FR-IV-06** (thẩm định 4 tiêu chí), **FR-IV-07** (phê duyệt), **FR-IV-09** (đánh giá + BR-CALC-06), **FR-IV-03** (NHT đăng ký), **FR-IV-04** (cập nhật năng lực).
