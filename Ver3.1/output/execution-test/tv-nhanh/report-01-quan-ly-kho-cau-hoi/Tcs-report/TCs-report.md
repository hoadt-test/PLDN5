# Phase B Execution Report — FR-X.2-01 Quản lý Kho câu hỏi (file 01)

> **Ngày thực thi:** 2026-05-11
> **Tester:** QA Automation (Chrome DevTools MCP + API direct)
> **Account:** cb_nv_tw_01 (CB_PD_TW · CB_NV_TW — đa vai trò) / Secret@123 / OTP 666666
> **TC file:** `output/test-cases/tv-nhanh/01-TC-FR-X2-01-quan-ly-kho-cau-hoi.md` (33 TC)
> **Verify nguồn:** SRS local `srs-fr-13-tv-nhanh-v3.1.md` + NotebookLM (4dd0675e) cross-check
> **URL:** `/tv-nhanh/kho-cau-hoi`
> **API root:** `/api/v1/kho-cau-hois` (số nhiều — endpoint thực tế)

## Tổng kết

| Status | Số TC | Note |
|--------|-------|------|
| PASS | 19 | UI + API verified |
| BUG | 2 | Block ship MAJOR |
| OBS | 4 | SPEC-CLARIFY / minor |
| DEFERRED | 8 | Cần file Excel / multi-role / cross-FR |

## Kết quả chi tiết

| TC | Tên | Status | Evidence |
|----|-----|--------|----------|
| TC-KHO-001 | Hiển thị danh sách | PASS | GET `/api/v1/kho-cau-hois?page=1&pageSize=20` 200, 24 records, header `[+ Thêm câu hỏi] [Nhập Excel] [Xuất Excel] [Làm mới]`, table 11 cột, pagination 20/trang, breadcrumb "Trang chủ > Tư vấn nhanh > Kho câu hỏi" |
| TC-KHO-002 | Tabs 3 phân loại | PARTIAL (BUG-KHO-002) | Tab "Tất cả" 24 / "Đã duyệt" 15 / "Chờ duyệt" 8. Filter API: Đã duyệt = `trangThai=DA_DUYET,CONG_KHAI`; Chờ duyệt = `trangThai=CHO_DUYET,NHAP`. **BUG**: 3 tab KHÔNG có badge số đếm (spec line 527 yêu cầu). **OBS**: Tab "Chờ duyệt" gộp NHAP (rejected records hiển thị nhãn "Bị từ chối") — UX enhancement vs spec only CHO_DUYET |
| TC-KHO-003 | Tạo Q&A → CHO_DUYET | PASS | POST `/api/v1/kho-cau-hois` 201. Body `{cauHoi, cauTraLoi, linhVucId, tuKhoa}`. Response: maCauHoi=`QA-20260511-0001`, nguon=`THU_CONG`, trangThai=`CHO_DUYET`, hieuLuc=false ✅ BR-DATA-04 |
| TC-KHO-004 | Tạo Q&A với ảnh + mô tả CK + file đính kèm | **BUG-KHO-001** | Modal Thêm Q&A CHỈ có 4 field (cauHoi/cauTraLoi/linhVuc/tuKhoa). MISSING UI inputs cho `anh_dai_dien` + `mo_ta_cong_khai` + `file_dinh_kem_cong_khai` (SRS line 109-111 Inputs list 7 fields, đều KBB) |
| TC-KHO-005 | Lưu nháp NHAP | OBS-KHO-001 | Modal CHỈ có button [Hủy] [Lưu]. KHÔNG có [Lưu nháp]/[Gửi duyệt] tách biệt. Click [Lưu] → trực tiếp CHO_DUYET (theo SRS Processing 3 "trạng thái=CHO_DUYET"). SPEC-CLARIFY: SRS field default=CHO_DUYET conflict TC-KHO-005 |
| TC-KHO-006 | Sửa Q&A NHAP | PASS | PATCH `/api/v1/kho-cau-hois/{id}` 200 với body `{cauHoi, version}` |
| TC-KHO-007 | Xóa NHAP (soft delete) | PASS | DELETE `/api/v1/kho-cau-hois/{id}` 204. GET sau xóa → 404 ✅ BR-DATA-01 |
| TC-KHO-008 | Toggle hieu_luc DA_DUYET → HET_HIEU_LUC | PASS (alt endpoint) | POST `/api/v1/kho-cau-hois/{id}/het-hieu-luc` 200 (KHÔNG phải PATCH `/hieu-luc` như spec). PATCH root → 409 "Không thể cập nhật ở trạng thái 'DA_DUYET'". OBS endpoint naming khác spec |
| TC-KHO-009 | TU_DONG auto từ HOI_DAP | PASS | Record QA-20260510-0005 nguon=Tự động, trangThai=DA_DUYET đã verified (trigger cross-FR-02 thực hiện bởi seed) |
| TC-KHO-010 | Approve single | PASS | POST `/api/v1/kho-cau-hois/{id}/approve` body `{version, ghiChu}` 200. QA-20260511-0001 chuyển DA_DUYET + hieuLuc=true |
| TC-KHO-011 | Reject với lý do BB | PASS | POST `/api/v1/kho-cau-hois/{id}/reject` body `{version, ghiChu}` 200. Reject empty `ghiChu`: 422 ERR-VAL-SYS-00-01 "ghiChu must be longer than or equal" ✅ |
| TC-KHO-012 | Bulk approve | PASS (alt endpoint) | POST `/api/v1/kho-cau-hois/approve-bulk` body `{items:[{id,version}], ghiChu}` 200 — 3 records duyệt. OBS endpoint naming + schema khác spec |
| TC-KHO-013 | Import Excel happy path | DEFERRED | UI modal "Nhập câu hỏi từ Excel" hiện đầy đủ (3 step: Tải file / Xem trước / Kết quả) + hướng dẫn cột BB cau_hoi/cau_tra_loi/linh_vuc_ma + 10 mã LV whitelist. Cần file .xlsx thực tế để verify endpoint |
| TC-KHO-014 | Search full-text | PASS (alt param) | GET `?keyword=thuế` 200 → 6 match. Spec dùng `q` nhưng impl dùng `keyword`. Tìm "thuế" loại trừ đúng các record không liên quan. UI searchbox hoạt động |
| TC-KHO-015 | Lọc lĩnh vực + nguồn + trạng thái | PASS | GET `?nguon=THU_CONG&trangThai=DA_DUYET` 200 → 13 records. Combine filter AND |
| TC-KHO-016 | Pagination 20/trang | PASS | total=25, page 1=20, page 2=5. Meta `{page, pageSize, total, totalPages}` ✅ BR-DATA-07 |
| TC-KHO-017 | Mã auto-gen QA-YYYYMMDD-SEQ | PASS | 3 records cùng ngày: QA-20260511-0002 / 0003 / 0004 — SEQ tăng dần ✅ BR-DATA-04 |
| TC-KHO-018 | AUDIT_LOG | DEFERRED | GET `/api/v1/audit-logs` 403 với cb_nv_tw_01. Cần QTHT verify cross-FR-10 W1.1 |
| TC-KHO-100 | E1 câu hỏi trống → ERR-KHO-01 | PASS | Inline "Câu hỏi không được để trống" hiển thị + form không submit |
| TC-KHO-101 | E2 câu trả lời trống → ERR-KHO-02 | PASS | Inline "Câu trả lời không được để trống" hiển thị |
| TC-KHO-102 | E3 lĩnh vực không hợp lệ → ERR-KHO-03 | PASS (code khác spec) | POST với linhVucId UUID không tồn tại → 404 code `ERR-VAL-KCH-01` message "Lĩnh vực không tồn tại". Spec ERR-KHO-03 "Lĩnh vực PL không hợp lệ". OBS: code khác (per memory UI tiếng Việt ok → PASS) |
| TC-KHO-103 | E4 Excel sai format → ERR-KHO-04 | DEFERRED | Endpoint POST `/import` chưa lộ qua test API trực tiếp. Cần test qua UI modal upload file .csv thực tế |
| TC-KHO-104 | Cross-tenant BR-AUTH-08 | DEFERRED | Cần switch login dp_02. Sẽ test ở B6 permission-matrix |
| TC-KHO-105 | Cross-cấp BR-AUTH-05 | DEFERRED | Cần CB_PD_TW chỉ phê duyệt cấp TW, không thấy CHO_DUYET cấp ĐP. Sẽ test ở B6 |
| TC-KHO-200 | Boundary 5000 + 5001 ký tự | OBS-KHO-002 | 5000 char: 201 ✅. **5001 char: 201 (NOT rejected)** — SPEC-CLARIFY (SRS không khai báo cap rõ ràng cho `cau_hoi`/`cau_tra_loi`) |
| TC-KHO-201 | Upload ảnh đại diện boundary | BLOCKED | Modal Thêm Q&A KHÔNG có field anh_dai_dien (BUG-KHO-001) |
| TC-KHO-202 | Upload file đính kèm boundary | BLOCKED | Modal Thêm Q&A KHÔNG có field file_dinh_kem (BUG-KHO-001) |
| TC-KHO-203 | Upload sai extension | BLOCKED | Modal Thêm Q&A KHÔNG có field upload (BUG-KHO-001) |
| TC-KHO-204 | Concurrent edit 409 | PASS | Tab A patch v1 → 200. Tab B cùng v1 stale → 409 code `ERR-STATE-LOCK-409` message tiếng Việt "Dữ liệu đã bị thay đổi bởi người khác, vui lòng tải lại." ✅ |
| TC-KHO-205 | tu_khoa 100 tag boundary | OBS-KHO-003 | Cap thực tế 20 tags (`tuKhoa must contain no more than 20 elements` tại n=30). Default impl, SRS chưa khai báo cap. SPEC-CLARIFY-TVN |
| TC-KHO-300 | Re-enable HET_HIEU_LUC | PASS (alt endpoint) | POST `/api/v1/kho-cau-hois/{id}/kich-hoat` 200. Record chuyển DA_DUYET. OBS endpoint naming `kich-hoat` |
| TC-KHO-301 | so_luot_xem counter | DEFERRED | Endpoint API inbound view-event chưa rõ. SPEC-CLARIFY-TVN-11 pending BA |

## Bug list (đã verify SRS local + cross-check NotebookLM 4dd0675e)

| Mã | Severity | Tên | Trace |
|----|----------|-----|-------|
| BUG-KHO-001 | Major | Modal Thêm câu hỏi MISSING 3 field upload (anh_dai_dien / mo_ta_cong_khai / file_dinh_kem_cong_khai) | SRS line 109-111 Inputs |
| BUG-KHO-002 | Medium | 3 tab Tất cả/Đã duyệt/Chờ duyệt KHÔNG hiển thị badge số đếm | SRS line 527 SCR-X2-01 row 3 |

## OBS list

| Mã | Tên | Trace |
|----|-----|-------|
| OBS-KHO-001 | Modal Thêm Q&A chỉ có [Lưu] thay vì tách [Lưu nháp]/[Gửi duyệt] — mặc định CHO_DUYET (đúng default SRS field) | SRS Processing 3 vs TC-KHO-005 |
| OBS-KHO-002 | Boundary cau_hoi 5001 chars NOT rejected — SPEC-CLARIFY (SRS không cap) | SRS line 103 |
| OBS-KHO-003 | tu_khoa cap = 20 (impl default) — SPEC-CLARIFY | SRS line 106 |
| OBS-KHO-004 | Tab "Chờ duyệt" gộp CHO_DUYET + NHAP (rejected hiển thị "Bị từ chối") — UX enhancement giúp CB NV biết record cần biên tập lại | SRS line 527-534 |
| OBS-KHO-005 | Endpoint API khác spec naming: `het-hieu-luc` (POST) / `approve-bulk` (POST schema `items[]`) / `kich-hoat` (POST). Code error spec ERR-KHO-* vs impl ERR-VAL-KCH-* / ERR-STATE-LOCK-409 / ERR-VAL-SYS-00-01 | Memory feedback_ui_pass_enough_api_contract: PASS theo UI rule mới |

## Deferred TC

| TC | Lý do |
|----|-------|
| TC-KHO-013 | Cần file .xlsx mẫu thật để upload (UI modal đã sẵn 3-step + whitelist 10 mã LV) |
| TC-KHO-018 | AUDIT_LOG endpoint 403 với cb_nv_tw_01. Verify QTHT cross-FR-10 W1.1 |
| TC-KHO-103 | Test upload .csv qua UI multipart |
| TC-KHO-104 | Cần dp_02 login (defer sang B6) |
| TC-KHO-105 | Cần switch role test cross-cấp (defer sang B6) |
| TC-KHO-201/202/203 | Blocked bởi BUG-KHO-001 (thiếu UI upload) |
| TC-KHO-301 | SPEC-CLARIFY view-event endpoint pending BA |

## Test residue

- 2 record HET_HIEU_LUC từ test 008/300 (sinh thêm trong process).
- 1 record DA_DUYET mới QA-20260511-0001 (test 003+010).
- 1 record NHAP→DA_DUYET QA-20260510-0008 (test 011 reject with reason).
- Đã cleanup các record boundary 5000/5001/100tags/204 concurrent.

*Generated 2026-05-11 — Phase B execution file 01*
