# Smoke Report — FR-II Quản lý Hỏi đáp Pháp lý

**Ngày**: 2026-04-29
**Môi trường**: `http://103.172.236.130:3000`
**SRS**: `input/srs/srs-v3/srs-fr-02-hoi-dap.md` (v3.0, 13 FR, 3 SCR, SM-HOIDAP)
**Người thực hiện**: QA Automation Lead (Chrome DevTools MCP, headless multi-tab)
**Test record E2E**: `HD-20260429-001` (Thuế, kênh Trực tiếp, người gửi QA Smoke Test)

---

## Tổng quan kết quả

| Phase | Vai trò | Kết quả | Số issues |
|---|---|---|---|
| Phase 1 — UI audit SCR-II-01 | cb_nv_tw_01 | ✅ PASS với 6 deviations | 6 DSC |
| Phase 1 — UI audit bulk action | cb_pd_tw_01 | ✅ PASS với 1 limitation | 0 |
| Phase 1 — UI audit cross-role | cb_pd_dp_01 + dn_01 | ⚠ PARTIAL (UI feedback thiếu) | 2 DSC, 1 LIMITATION |
| Phase 2 — Happy-path E2E Thuế | cb_nv_tw_01 + cb_pd_tw_01 | ⚠ PARTIAL — đến DA_DUYET, chặn Công khai | 1 BUG Critical, 2 DSC |
| Phase 3 — 3 nhánh negative | cb_pd_tw_01, cb_pd_dp_01 | ⚠ N1 skipped, N2/N3 PASS | 0 mới |

**Verdict**: SMOKE PARTIAL PASS. Core workflow MOI → CHO_PHE_DUYET → DA_DUYET hoạt động đúng. Chặn ở 2 điểm: (1) BUG Critical chèn mẫu phản hồi → 404; (2) Limitation API Cổng PLQG chưa mock. SLA, BR-FLOW-01 auto-transition, BR-AUTH-05 cùng cấp PASS đúng SRS.

---

## Phase 1 — UI Audit Results

### SCR-II-01 (cb_nv_tw_01) — danh sách hỏi đáp

| SRS check | Yêu cầu | Actual | Status |
|---|---|---|---|
| Breadcrumb | "Trang chủ > Hỏi đáp > Quản lý hỏi đáp" | ✅ Đúng | PASS |
| Toolbar | Thêm mới + Xuất Excel + Làm mới (3 nút) | ✅ 3/3 | PASS |
| Filter-bar | search, lĩnh vực, trạng thái, kênh, từ-đến ngày, tìm kiếm, xóa filter (7 control) | ✅ 7/7 | PASS |
| Tab list | 7 tab (Tất cả/Mới/Đang xử lý/Chờ PD/Đã duyệt/Công khai/Hoàn thành) | **9 tab** (thêm "Đã tiếp nhận" và "Đã hủy") | ⚠ DSC-FR02-001 |
| Cột bảng | 10 cột (gồm Thời hạn + Hạn xử lý tách) | **9 cột** (gộp "Tiêu đề/Nội dung", gộp "SLA/Thời hạn") | ⚠ DSC-FR02-002 |
| Cột "Hành động" | Xem (luôn) / Sửa (≠DA_DUYET, ≠HOAN_THANH) / Xóa (≠DA_DUYET) | ✅ Verified: HD-20260424-007 (Đã duyệt) chỉ "eye"; HD-20260426-002 (Hoàn thành) chỉ "eye" | PASS |
| Action-bar bulk Tab "Tất cả" | "Xóa hàng loạt" + "Bỏ chọn" + label "Đã chọn N mục" | ✅ Hiện đúng khi tick checkbox | PASS |
| Drawer "Thêm mới" | 11 field SRS hàng 37-47 | ✅ 11 + extra (Tiêu đề, Ghi chú) + 5 accordion sections | PASS+EXTRA |
| Phân trang | "Hiển thị 1-20 / total" | "1-10 / 10 mục" (format khác) | PASS minor |
| Trạng thái trống | "Chưa có hỏi đáp nào. [+ Thêm mới]" | Có data — không test được | NOT TESTED |
| Console error | 0 lỗi 4xx/5xx nghiệp vụ | Chỉ 4 deprecation warnings antd | PASS |

### SCR-II-02 (cb_nv_tw_01) — chi tiết & soạn phản hồi

| SRS check | Trạng thái HD | Kết quả |
|---|---|---|
| Breadcrumb + Tiêu đề + Badge trạng thái + Badge SLA | All | ✅ PASS |
| Stepper SM-HOIDAP 6 bước | All | ✅ PASS (Mới → Tiếp nhận → Đang xử lý → Chờ duyệt → Đã duyệt → Công khai/HT) |
| Khối "Thông tin câu hỏi" + "Thông tin xử lý" + "Danh sách phản hồi" + "Lịch sử xử lý" | All | ✅ PASS |
| Action toolbar | TIEP_NHAN | ✅ "Phân công" + "Cập nhật thời hạn" + "Sửa" |
| Action toolbar | DANG_XU_LY | ✅ "Phân công" + "Cập nhật thời hạn" + "Sửa" + form Soạn phản hồi inline |
| Action toolbar | CHO_PHE_DUYET (CB_NV view) | ✅ KHÔNG có nút action (đúng phân quyền) |
| Form "Soạn phản hồi" | DANG_XU_LY | ⚠ DSC-FR02-004: render INLINE thay vì button click→scroll như SRS |
| Field rich-text editor | DANG_XU_LY | ⚠ DSC-FR02-005: dùng plain textarea thay vì WYSIWYG rich-text |
| Checkbox "Đã trả lời" | DANG_XU_LY | ❌ DSC-FR02-006: KHÔNG có; thay bằng "Gửi phản hồi" → confirm → CHO_PHE_DUYET |
| File đính kèm phản hồi | DANG_XU_LY | ❌ Không thấy field upload trong form |
| Mã hỏi đáp tự sinh | Save | ✅ HD-{YYYYMMDD}-{SEQ} đúng format |

### SCR-II-01 / SCR-II-02 (cb_pd_tw_01) — phê duyệt

| SRS check | Trạng thái | Kết quả |
|---|---|---|
| Toolbar không có "Thêm mới" cho CB_PD | All | ✅ PASS phân quyền (CB_PD không tạo HD) |
| Cột Hành động chỉ "eye" cho CB_PD | All | ✅ PASS |
| Tab "Chờ phê duyệt" + "Phê duyệt hàng loạt" + checkbox | CHO_PHE_DUYET | ✅ Hiện đúng khi tick |
| Tab "Đã duyệt" + "Công khai hàng loạt" | DA_DUYET | ✅ Hiện đúng |
| Tab "Công khai" | CONG_KHAI | Tab trống — không test được "Hủy CK hàng loạt" → LIMITATION L3 |
| BR-AUTH-05 phạm vi cùng cấp | CHO_PHE_DUYET | ✅ Tab "Chờ PD" cb_pd_tw_01 thấy 1 record TW (vs 2 ở cb_nv_tw_01) |
| Action toolbar SCR-II-02 | CHO_PHE_DUYET | ✅ "Phê duyệt" + "Từ chối" |
| Action toolbar | DA_DUYET | ⚠ DSC-FR02-010: chỉ "Công khai", thiếu "Đóng hồ sơ" trên DA_DUYET |

### Cross-role (cb_pd_dp_01 cấp ĐP, dn_01 DN portal)

| Check | Kết quả |
|---|---|
| `cb_pd_dp_01` thấy 0 record trên Tab "Tất cả" | ✅ PASS BR-AUTH-08 (đơn vị STP-AG không có HD nào) |
| `cb_pd_dp_01` GET `/hoi-daps/{id}` cấp TW (HD-20260428-001) | ✅ Backend trả 403 (đúng phân quyền) |
| UI feedback khi 403 | ❌ DSC-FR02-008: main panel rỗng, không hiện thông báo lỗi |
| Banner header cấp ĐP | ⚠ DSC-FR02-007: hiển thị "Bộ Tư pháp — Cục Bổ trợ tư pháp" thay vì Sở TP An Giang |
| `dn_01` đăng nhập CMS | ❌ LIMITATION L4: DN không đăng nhập CMS được — toast "Tài khoản DN tương tác qua API chuyên trang, không đăng nhập CMS. Vui lòng sử dụng Cổng PLQG." → DN portal external, không test được trong project |

---

## Phase 2 — Happy-path E2E Thuế

**Test record**: `HD-20260429-001` (id=`b818cc40-a18c-43f3-9593-b72290122501`)

| Bước | Vai trò | Hành động | SRS Reference | Kết quả |
|---|---|---|---|---|
| 1 | cb_nv_tw_01 | Thêm mới HD: Tiêu đề + Nội dung + Lĩnh vực Thuế + Kênh Trực tiếp + người gửi | FR-II-01 | ✅ Toast "Tạo hỏi đáp thành công. Mã: HD-20260429-001"; trạng thái MOI |
| 2 | cb_nv_tw_01 | Click Tiếp nhận → confirm dialog → Xác nhận | FR-II-03 | ✅ Trạng thái MOI → TIEP_NHAN; SLA 15/05/2026 (12 ngày LV); Người tiếp nhận = CB_NV_TW_01; ngày tiếp nhận log |
| 3 | cb_nv_tw_01 | Click Phân công → modal SCR-II-03 → bảng gợi ý → tick radio CB Nghiệp vụ TW 01 → Phân công | FR-II-06 | ✅ TIEP_NHAN → DANG_XU_LY; Người xử lý = CB_NV_TW_01; form Soạn phản hồi xuất hiện inline |
| 4 | cb_nv_tw_01 | Combobox Mẫu phản hồi → click "Mẫu phản hồi HD - Thuế" | FR-II-07 / FR-II-NEW-02 | ❌ **BUG-FR02-002 Critical**: trang redirect 404 thay vì prefill template |
| 4-fallback | cb_nv_tw_01 | Fill manual: Nội dung phản hồi (361 ký tự) + Văn bản pháp luật + Gợi ý DN → Gửi phản hồi → confirm | FR-II-07 | ✅ Confirm dialog: "Sau khi gửi, hồ sơ sẽ chuyển sang trạng thái Chờ phê duyệt. Bạn có chắc?" → Trạng thái DANG_XU_LY → CHO_PHE_DUYET; phản hồi #1 lưu |
| 5 | cb_pd_tw_01 | Open detail → Phê duyệt → confirm "Hành động này không thể hoàn tác" | FR-II-08 | ✅ POST `/phe-duyet` 200; CHO_PHE_DUYET → DA_DUYET; Người duyệt = CB_PD_TW_01; ngày duyệt 29/04/2026 15:30 |
| 6 | cb_pd_tw_01 | Click "Công khai lên Cổng PLQG" → confirm | FR-II-08 / EC-04 | ✅ POST `/cong-khai` 502 (no mock); trạng thái GIỮ DA_DUYET (đúng EC-04). ⚠ DSC-FR02-011: UI không hiện toast lỗi cho user |
| 7 | cb_pd_tw_01 | Đóng hồ sơ trên DA_DUYET | FR-II-08 SCR-II-02 hàng 18 | ❌ DSC-FR02-010: Nút "Đóng hồ sơ" KHÔNG hiện trên DA_DUYET, có thể chỉ hiện sau CONG_KHAI → blocked không test được |

**Verdict Phase 2**: ✅ Vòng đời MOI → TIEP_NHAN → DANG_XU_LY → CHO_PHE_DUYET → DA_DUYET hoạt động đúng. BR-FLOW-01 (auto-transition khi gửi phản hồi) PASS. BR-AUTH-05 (CB_PD cùng cấp) PASS. EC-04 (giữ DA_DUYET khi API fail) PASS. **Chặn 2 điểm**:
- BUG-FR02-002 chèn mẫu → 404 (Critical, ảnh hưởng UX nhưng có workaround manual)
- LIMITATION L1 không có mock API Cổng PLQG → chưa cover CONG_KHAI và HOAN_THANH

---

## Phase 3 — 3 nhánh negative

| Branch | Mục tiêu | Action | Kết quả |
|---|---|---|---|
| N1 | Phân công TVV bị Tạm dừng (TVV-BTP-TW-0001 Lao động) → expect ERR-PC-01 / hàng disabled | Bảng gợi ý SCR-II-03 chỉ chứa CB cùng đơn vị (DSC-FR02-009), không thấy TVV cấp khác. Cần seed HD Lao động riêng + tiếp nhận để test → SKIPPED | ⚠ LIMITATION L5: chưa verify được ERR-PC-01 |
| N2 | cb_pd_dp_01 (cấp ĐP) xem record cấp TW (HD-20260428-001) → expect ERR-PD-01 cross-cấp | Navigate trực tiếp; backend trả GET `/hoi-daps/{id}` 403. Frontend main panel rỗng | ✅ PASS phân quyền backend; ⚠ DSC-FR02-008 UI feedback rỗng |
| N3 | cb_pd_tw_01 từ chối với lý do <10 ký tự → expect ERR-PD-02 | Modal Từ chối → fill "kongdu" (6 ký tự) → click Xác nhận | ✅ PASS — inline error "Lý do phải có ít nhất 10 ký tự." (textbox `aria-invalid="true"` + description) |

---

## Issues tổng hợp

### BUG (cần fix)

| ID | Severity | Mô tả | Reproduce | SRS Reference |
|---|---|---|---|---|
| BUG-FR02-001 | Medium | Cột "SLA / Thời hạn" hiện "—" cho HD trạng thái MOI; chỉ hiện "Còn N ngày LV" sau khi Tiếp nhận | Tạo HD mới → xem cột Thời hạn = "—" thay vì deadline tính từ ngày tạo | FR-II-01 step 9 |
| BUG-FR02-002 | **Critical** | Click "Mẫu phản hồi HD - Thuế" trong combobox Soạn phản hồi → trang redirect 404 thay vì prefill template content | SCR-II-02 (DANG_XU_LY) → click combobox "Chọn mẫu phản hồi" → chọn "Mẫu phản hồi HD - Thuế" → 404 | FR-II-NEW-02, SCR-II-02 hàng 19 |

### Discrepancies (DSC) so với SRS

| ID | Severity | Mô tả | SRS Reference |
|---|---|---|---|
| DSC-FR02-001 | Minor | App có **9 tab** (thêm "Đã tiếp nhận", "Đã hủy") thay vì 7 tab gộp | SCR-II-01 hàng 5-11 |
| DSC-FR02-002 | Minor | Bảng có **9 cột** (gộp "Tiêu đề/Nội dung", gộp "SLA/Thời hạn") thay vì 10 cột tách riêng | SCR-II-01 hàng 20-29 |
| DSC-FR02-003 | Minor | Tab "Chờ phê duyệt" với CB_NV không có checkbox + nút batch (đúng phân quyền — CB_NV không có quyền batch approve) | SCR-II-01 hàng 19, 34 |
| DSC-FR02-004 | Minor | Form "Soạn phản hồi" render INLINE trên DANG_XU_LY thay vì button click→scroll | SCR-II-02 hàng 11 |
| DSC-FR02-005 | Medium | Field "Nội dung phản hồi" dùng plain textarea thay vì WYSIWYG rich-text editor | SCR-II-02 hàng 20 |
| DSC-FR02-006 | Medium | KHÔNG có checkbox "Đã trả lời" → trigger BR-FLOW-01; thay bằng nút "Gửi phản hồi" → confirm dialog → CHO_PHE_DUYET (logic tương đương nhưng UX khác) | SCR-II-02 hàng 24, BR-FLOW-01 |
| DSC-FR02-007 | Minor | cb_pd_dp_01 (Sở TP An Giang) banner header hiển thị "Bộ Tư pháp — Cục Bổ trợ tư pháp" thay vì đơn vị thực | Header layout |
| DSC-FR02-008 | Medium | Khi backend trả 403 (cross-cấp xem record), main panel rỗng — không hiện thông báo "Bạn không có quyền truy cập" | UX general |
| DSC-FR02-009 | Medium | Bảng gợi ý phân công SCR-II-03 chỉ filter theo đơn vị xử lý hỏi đáp, không expand đầy đủ 22 mapping (Tier 2 TVV/CG khác đơn vị không hiện) | FR-II-NEW-01 mapping integration |
| DSC-FR02-010 | Medium | Nút "Đóng hồ sơ" KHÔNG hiện trên DA_DUYET (chỉ hiện sau CONG_KHAI) | SCR-II-02 hàng 18 |
| DSC-FR02-011 | Medium | Khi POST `/cong-khai` trả 502 (API Cổng PLQG fail), UI không hiện toast lỗi "Lỗi kết nối Cổng PLQG. Vui lòng thử công khai lại" | ERR-PD-04, EC-04 |

### Limitations (không test được do môi trường)

| ID | Mô tả | Lý do |
|---|---|---|
| L1 | Không verify được flow CONG_KHAI và HOAN_THANH | Không có mock API Cổng PLQG |
| L3 | Không verify được nút "Hủy công khai hàng loạt" trên tab Công khai | Tab Công khai trống do L1 |
| L4 | Không test được DN portal create question trực tiếp | DN tài khoản tương tác qua API external, không đăng nhập CMS |
| L5 | Không verify được ERR-PC-01 (TVV bị Tạm dừng disabled trong modal phân công) | Bảng gợi ý filter theo đơn vị; cần seed HD Lao động + tiếp nhận để test (DSC-FR02-009) |

### Follow-up cần xác minh

| ID | Mô tả | Action |
|---|---|---|
| FU-01 | Endpoint `GET /hoi-daps/{id}/phan-hois` trả 200 trong khi `GET /hoi-daps/{id}` trả 403 — có thể leak nội dung phản hồi cấp TW cho CB_PD_DP | Cần kiểm tra response body từ backend log/admin DB; nếu trả `[]` rỗng = OK; nếu trả full data = Information Disclosure |

---

## Phụ lục A — Account fixture

| Vai trò | Username | Password | Mô tả |
|---|---|---|---|
| CB_NV_TW | cb_nv_tw_01 | Secret@123 | CB Nghiệp vụ TW 01 (Bộ Tư pháp) |
| CB_PD_TW | cb_pd_tw_01 | Secret@123 | CB Phê duyệt TW 01 (cùng cấp BR-AUTH-05) |
| CB_PD_DP | cb_pd_dp_01 | Secret@123 | CB PD ĐP STP-AG (test cross-cấp) |
| DN | dn_01 | Secret@123 | KHÔNG đăng nhập CMS được (L4) |

OTP cố định: `666666`

## Phụ lục B — Network requests log Phase 2 (E2E)

```
POST /api/v1/auth/refresh                              → 200
POST /api/v1/hoi-daps                                  → 200 (tạo HD-20260429-001)
POST /api/v1/hoi-daps/{id}/tiep-nhan                   → 200 (TIEP_NHAN)
POST /api/v1/hoi-daps/{id}/phan-cong                   → 200 (DANG_XU_LY)
POST /api/v1/hoi-daps/{id}/phan-hois                   → 200 (gửi phản hồi → CHO_PHE_DUYET)
POST /api/v1/hoi-daps/{id}/phe-duyet                   → 200 (DA_DUYET)
POST /api/v1/hoi-daps/{id}/cong-khai                   → 502 (giữ DA_DUYET, EC-04 PASS)
```

## Phụ lục C — Console errors

```
4 deprecation warnings (Ant Design):
- [rc-collapse] `children` deprecated, use `items`
- [antd: Descriptions] `contentStyle` deprecated, use `styles.content`
- [antd: Descriptions] Sum of column `span` not match `column`
- [antd: Drawer] `width` deprecated, use `size`
```

Không có lỗi nghiệp vụ trong console.

---

**File evidence**: `01-scr-ii-01-tab-tat-ca.png`
**Test record cleanup**: HD-20260429-001 vẫn ở DA_DUYET — không xóa để giữ lịch sử audit.
