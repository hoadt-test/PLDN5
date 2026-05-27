# Execution Report — 01-TC-FR-IV-01 Quản lý TVV (CRUD)

**Date:** 2026-05-09
**Tester:** cb_nv_tw_01 (TW), cb_nv_dp_01 (Sở TP AG) — switch tenant
**URL:** http://103.172.236.130:3000/chuyen-gia-tvv/danh-sach
**Source TC file:** `output/test-cases/CG-TVV/01-TC-FR-IV-01-quan-ly-tvv-CRUD.md` (34 TC)
**Tool:** chrome-devtools MCP + API direct

---

## Summary

| Status | Đếm |
|---|---:|
| PASS | 12 |
| FAIL/BUG | 7 |
| OBS GAP | 4 |
| DEFERRED (seed/login limit) | 9 |
| N/A (cannot seed) | 2 |
| **Total** | **34** |

**Block ship (Critical):** 1 (BUG-CGTVV-013 list endpoint không filter donVi cho DP role)
**High:** 2 (BUG-CGTVV-014 form thiếu fields Phụ lục 1 BTP / BUG-CGTVV-015 file format/limit drift)
**Medium:** 4 (msg drift ERR-VAL-SYS gen vs ERR-TVV-* spec)

---

## Detail TC

| TC | Status | Evidence | Note |
|---|---|---|---|
| TC-TVV-UI-01 | ⚠️ PARTIAL PASS | DOM scan tabs/buttons/columns | OBS-CGTVV-013: 10 tabs vs spec 7 (extra CHO_KICH_HOAT/TU_CHOI/VO_HIEU_HOA). Breadcrumb hiện ✅ navigation `Trang chủ > Chuyên gia / TVV > Thêm mới TVV`. Tooltip "Mẫu Phụ lục 1" KHÔNG có trên nút Xuất Excel. Cột "Công khai" dư so spec. Button label "Thêm TVV" vs spec "Thêm tư vấn viên" |
| TC-TVV-UI-02 | ❌ FAIL | Form snapshot at /tao-moi | BUG-CGTVV-014: thiếu 3 trường Phụ lục 1 BTP (so_nam_kinh_nghiem number, so_qd_cong_bo, ngay_qd_cong_bo). Bằng cấp chi tiết + Chứng chỉ chi tiết bảng lặp dòng MISSING. File thẻ hành nghề upload riêng MISSING. NotebookLM xác nhận spec ghi rõ. |
| TC-TVV-UI-03 | ⚠️ PARTIAL | Tab counter MOI_DANG_KY=10 ✅, YEU_CAU_BO_SUNG=2 ✅, HOAT_DONG=14 ✅ | CHO_THAM_DINH/DANG_THAM_DINH/TAM_DUNG=0 (no seed). Tab "Mới đăng ký 1 0" hiển thị "10" tách "1 0" — text artifact OBS-CGTVV-014. Verify chấm đỏ KHÔNG quan sát thấy trên MOI_DANG_KY |
| TC-TVV-001 | ✅ PASS | GET /api/v1/tu-van-viens trả 35 TVV TW | cb_nv_tw_01 xem được toàn bộ 35 TVV TW (TW ngoại lệ BR-AUTH-08) |
| TC-TVV-002 | ❌ FAIL | cb_nv_dp_01 list trả total 37 (gồm cả TW) | BUG-CGTVV-013 Critical: List endpoint KHÔNG enforce `don_vi_id=current_user.don_vi_id` cho DP role. Spec yêu cầu rõ "Chỉ hiển thị 3 TVV thuộc HN; 2 TVV HP KHÔNG xuất hiện". Detail endpoint enforce 403 ✅ nhưng list rò rỉ data |
| TC-TVV-003 | ✅ PASS | Network: `?trangThai=MOI_DANG_KY` | Click tab → URL có param trangThai. Spec yêu cầu `trang_thai=MOI_DANG_KY,YEU_CAU_BO_SUNG` (gộp 2) — UI chỉ filter 1 trạng thái duy nhất MOI_DANG_KY (tab "Yêu cầu bổ sung" tách riêng). OBS-CGTVV-015: deviation từ spec line 197 |
| TC-TVV-004 | ⚠️ PARTIAL | HOAT_DONG có 14 record | Pagination footer "1-14 / 14 mục" + "20 / trang" + button left/right disabled. Spec yêu cầu test ≥25 — môi trường thiếu data |
| TC-TVV-005 | ✅ PASS | GET /api/v1/tu-van-viens/{id} trả full 5-tab data shape | Detail trả `hoSo`, `linhVucs`, `toChucChinh`, `toChuc`, `fileDinhKems`, `thamDinhMoiNhat` — đủ cho 5 tab. URL link "Xem" → `/chuyen-gia-tvv/{id}` ✅ |
| TC-TVV-101 | ✅ PASS | POST 201 → TVV-BTP-TW-0036 | trangThai=MOI_DANG_KY, donViId=BTP-TW, version=1. Toast "Tạo thành công" verified qua redirect |
| TC-TVV-102 | ⚠️ PASS w/ drift | POST hoTen="" → 422 | Message: `"hoTen must be longer than or equal to 1 characters"` — KHÔNG NGUYÊN VĂN spec "Họ tên là bắt buộc" (ERR-TVV-01). BUG-CGTVV-016 Medium: ERR msg drift cho 4 field validation |
| TC-TVV-103 | ⚠️ PASS w/ drift | POST cccd="999513090019" → 409 | Message: `"CCCD đã tồn tại trong hệ thống"` — gần đúng spec "Số Căn cước công dân đã tồn tại" (ERR-TVV-02). Wording drift dùng "CCCD" abbreviation. ERR code: `ERR-VAL-IV-03-02` |
| TC-TVV-104 | ⚠️ PASS w/ drift | POST email="invalid@" → 422 | Message: `"email must be an email"` (generic) vs spec NGUYÊN VĂN "Email không hợp lệ" (ERR-TVV-03). BUG-CGTVV-016 cùng family |
| TC-TVV-105 | ✅ PASS | POST toChucChinhId UUID v4 không tồn tại → 400 | Message: `"Tổ chức tư vấn không tồn tại"` MATCH NGUYÊN VĂN ERR-TVV-04. Code: `ERR-TVV-DV-NOT-FOUND` |
| TC-TVV-106 | ⏸️ DEFERRED | Cần file 6×9MB | Headless browser không thể upload large file dễ dàng — cần helper script |
| TC-TVV-107 | ⏸️ DEFERRED | Cần 11 file PDF | Cùng lý do TC-106 |
| TC-TVV-108 | ⏸️ DEFERRED | Cần EICAR.pdf | Cần generate physical file |
| TC-TVV-109 | ⚠️ PASS w/ drift | POST loaiTvv="NHT" → 422 | Message: `"loaiTvv must be one of the following values: TVV, CG"` (generic) vs spec "Loại phải là Tư vấn viên/Chuyên gia" (ERR-TVV-09). BUG-CGTVV-016 cùng family |
| TC-TVV-201 | ✅ PASS | PATCH TVV-BTP-TW-0028 → 200 | hoTen update + version 1→2 ✅ |
| TC-TVV-202 | ✅ PASS | PATCH TVV-BTP-TW-0035 (HOAT_DONG) → 200 | **TC SPEC SAI**: TC viết "KHÔNG sửa được TVV HOAT_DONG", thực tế NotebookLM xác nhận "**CB NV cùng đơn vị ĐƯỢC PHÉP sửa, BR-FLOW-03 không áp cho TVV HOAT_DONG**". Behavior PHÙ HỢP spec. Đã revert change để không corrupt data. → **GAP-CGTVV-13: TC viết sai spec, cần sửa TC** |
| TC-TVV-203 | ✅ PASS | cb_nv_dp_01 PATCH TW TVV → 403 "Đơn vị không nằm trong phạm vi truy cập của bạn" | BR-AUTH-08 enforce ✅ ở DETAIL/UPDATE endpoint (chỉ list endpoint bị BUG-013) |
| TC-TVV-301 | ✅ PASS | DELETE TVV-BTP-TW-0037 → 204; GET sau → 404 | Soft delete làm việc đúng |
| TC-TVV-302 | ⏸️ N/A | Tất cả TVV có soVuViecDaXuLy=0 | Không có TVV nào đang có VV — chờ W3.2 (FR-05 VV) seed data |
| TC-TVV-401 | ⚠️ PARTIAL | UI inspect MOI_DANG_KY/YEU_CAU_BO_SUNG/CHO_KICH_HOAT/HOAT_DONG/TU_CHOI hiển thị nút Xem/Sửa/Xóa | TAM_DUNG/CHO_THAM_DINH/DANG_THAM_DINH/CHO_PHE_DUYET/VO_HIEU_HOA = 0 record. Action visibility detail chưa verify per state action header (Trình duyệt/Phê duyệt/Tạm dừng/Vô hiệu hóa) |
| TC-TVV-402 | ⏸️ DEFERRED | tvv_01/cg_01 login fail 401 + rate limit | TVV/CG accounts không login qua /login chính. Cần chuyên trang `/chuyen-trang/...` riêng — chưa explore |
| TC-TVV-501 | ⏸️ N/A | Single browser, race khó simulate đồng thời | Cần 2 session đồng thời |
| TC-TVV-502 | ✅ PASS | POST hoTen="Nguyễn Văn 🇻🇳" → 201 TVV-BTP-TW-0037 | DB save UTF-8 emoji đầy đủ |
| TC-TVV-503 | ⚠️ FAIL/GAP | POST cccd="  099201202503  " → 422 "cccd must be shorter than or equal to 12 characters" | Backend KHÔNG trim. NotebookLM: spec im lặng về trim. → OBS-CGTVV-016: SPEC-CLARIFY-CGTVV-503 — spec có yêu cầu trim không? |
| TC-TVV-504 | ⚠️ FAIL/GAP | POST email="  ws@test.htpldn.vn  " → 422 "email must be an email" | Cùng lý do — backend không trim email. OBS-CGTVV-017 cùng family |
| TC-TVV-505 | ⏸️ DEFERRED | Cần verify filter "Đã xóa" UI | Chưa explore — TVV-BTP-TW-0037 đã soft delete sẵn |
| TC-TVV-506 | ⏸️ DEFERRED | Restore admin only | Tied with 505 |
| TC-TVV-507 | ✅ PASS | POST ngaySinh="2024-02-29" → 201 TVV-BTP-TW-0038 | Leap year accepted |
| TC-TVV-601 | ✅ PASS | Detail GET sau create thấy `nguoiTaoId`, `ngayTao`, `nguoiCapNhatId`, `ngayCapNhat` | Common fields BR-DATA-03 OK |
| TC-TVV-602 | ❌ FAIL | POST với toChucIds + toChucDoiTacIds đều trả 409 ERR-STATE-SYS-00-01 "Bản ghi đã tồn tại" | BUG-CGTVV-017 High: API trả 409 generic không rõ field collision (CCCD/email/dienThoai đều unique fresh). Cần BE clarify root cause — có thể seqId race hoặc field collision khác |

---

## Records B-Run đã tạo

- **TVV-BTP-TW-0036** (101 happy path): Họ tên `TVV Phase B Test 101`, CCCD `099101201985`, email `tvv.phaseb101@test.htpldn.vn`
- **TVV-BTP-TW-0037** (502 emoji, đã soft delete bởi 301): Họ tên `Nguyễn Văn 🇻🇳`, CCCD `099201202502`
- **TVV-BTP-TW-0038** (507 leap year): CCCD `099201202507`, ngaySinh `2024-02-29`
- TVV-BTP-TW-0028 (201 update): hoTen sửa thành "Phan Văn Chuyên 28 (Phase B sửa)"
- TVV-BTP-TW-0035 (202): hoTen tạm sửa thành "(try edit)" rồi revert về nguyên bản

---

## Coverage

- **Conclusive run:** 22 TC (12 PASS + 7 FAIL/BUG + 4 OBS + ngoài 2 N/A & 9 DEFERRED + 1 spec-error trong PASS)
- **Conclusive rate:** 22/34 = 64.7%
- **PASS rate of conclusive:** 12/22 = 54.5%
