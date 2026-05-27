# NEED_BA — Tổng hợp các issue cần BA confirm (toàn bộ execution-test)

**Generated:** 2026-05-11
**Scope:** `C:\HoaAG\LuatDN5\Ver3.1\output\execution-test\` (recursive — 16 module + 1 multi-FR root)
**Phương pháp:** Trích đúng các item đang được đánh dấu hoặc mô tả là "cần BA confirm" trong tài liệu (keywords: `SPEC-CLARIFY`, `NEED_BA`, `cần BA`, `chờ BA`, `BA xác nhận`, `BA chốt`, `pending BA`, `BA quyết`, `SPEC_PENDING`, …). Đã loại các item `RESOLVED` / `CLOSED-BY-BA` / `BA chốt giữ`. Không suy diễn.

---

## Tóm tắt theo module

| Module | FR | Số item cần BA |
|---|---|---|
| [QTHT — Quản trị HT](#qtht) | FR-VIII | 7 |
| [Quản lý Doanh nghiệp](#fr-07) | FR-07 / FR-V.III | 16 |
| [Chuyên gia / Tư vấn viên](#fr-04) | FR-04 / FR-IV | 26 |
| [Vụ việc](#fr-05) | FR-05 / FR-V.I | 9 |
| [Hỏi đáp](#fr-02) | FR-02 / FR-II | 7 |
| [Chi trả](#fr-06) | FR-06 / FR-V.II | 4 |
| [Biểu mẫu](#fr-09) | FR-09 / FR-VII | 9 |
| [Đào tạo, Tập huấn](#fr-03) | FR-03 / FR-III | 15 |
| [Đánh giá hiệu quả](#fr-08) | FR-08 / FR-VI | 12 |
| [Dashboard](#fr-01) | FR-01 / FR-I | 2 |
| [Báo cáo thống kê](#fr-11) | FR-11 / FR-IX | 2 |
| [Tư vấn chuyên sâu (TVCS)](#fr-12) | FR-12 / FR-X.1 | 8 |
| [Tư vấn nhanh (TV Nhanh)](#fr-13) | FR-13 / FR-X.2 | 11 |
| [Hợp đồng tư vấn](#fr-14) | FR-14 / FR-X.3 | 11 |
| [Chương trình HTPLDN GĐ1 (W2.4)](#fr-15-gd1) | FR-15 / FR-XI GĐ1 | 9 |
| [Chương trình HTPLDN GĐ2 (W5.1)](#fr-15-gd2) | FR-15 / FR-XI GĐ2 | 12 |
| [Multi-FR root (BUG-REPORT-TONG-HOP-MULTI-FR)](#multi-fr) | cross | 1 unique (rest = duplicate) |
| **TỔNG CỘNG** | | **~161 item unique** |

> **Lưu ý:** Một số item xuất hiện ở cả file tổng hợp đa-FR và module gốc — section "Multi-FR root" chỉ list item KHÔNG có ở section module riêng.

---

<a id="qtht"></a>
## QTHT — Quản trị Hệ thống (7 items)

### OBS-CH-003
- **Source file:** `QTHT/Cau-hinh-he-thong/bug-report-09-05-2026-QTHT-Cau-hinh-he-thong.md` (line 271-279)
- **Mô tả issue:** Cột "Hệ số quá hạn" xuất hiện trong UI table + modal Edit nhưng không có trong SRS spec line 457-466. Có thể là BR-CALC-03 late penalty multiplier hoặc field thừa.
- **Cần BA confirm:** (a) Update SRS thêm `he_so_qua_han` + spec range/default, hoặc (b) Remove field thừa khỏi UI/BE.
- **Note Dev/Tester:** Field xuất hiện với default=2, range 1.1-N. Cross-ref BUG-CH-004.

### OBS-CH-004
- **Source file:** `QTHT/Cau-hinh-he-thong/bug-report-09-05-2026-QTHT-Cau-hinh-he-thong.md` (line 283-290)
- **Mô tả issue:** Toggle Email/Thông báo app disabled trên list view; spec quy định "inline OFF/ON" nhưng UI chỉ cho phép toggle thông qua modal Edit.
- **Cần BA confirm:** (a) Enable inline toggle (fix BUG-CH-007), hoặc (b) Update SRS clarify "read-only toggle trong list, click Sửa để toggle".
- **Note Dev/Tester:** SCR-VIII-06 #11/#12 nguyên văn nói "inline OFF/ON". Cross-ref BUG-CH-007.

### OBS-DM-010
- **Source file:** `QTHT/DM-dung-chung/bug-report-09-05-2026-QTHT-DM-dung-chung.md` (line 272-293)
- **Mô tả issue:** BR-CALC-04 enforcement: BE cho phép tổng trọng số vượt 100% với warning, không hard-reject. SRS line 508 ngắn gọn "= 100%" — chưa rõ mode enforcement (advisory hay hard-reject).
- **Cần BA confirm:** Hard-reject khi vượt 100%, hay cho phép cảnh báo advisory?
- **Note Dev/Tester:** POST trọng số 25 đẩy total 100→125%, response trả `warning="Tổng trọ..."` (advisory only). Nếu hard-reject: BE cần đổi từ 201 sang 422.

### BUG-CH-004 (cần BA xác nhận scope)
- **Source file:** `QTHT/Cau-hinh-he-thong/bug-report-09-05-2026-QTHT-Cau-hinh-he-thong.md` (line 104-127)
- **Mô tả issue:** UI có cột "Hệ số quá hạn" trong SLA table + modal Edit, nhưng KHÔNG có trong SRS FR-VIII-10 spec (line 457-466).
- **Cần BA confirm:** (a) Cần thêm `he_so_qua_han` vào SRS (BR-CALC-03 late penalty multiplier), hoặc (b) Remove field thừa khỏi FE/BE.
- **Note Dev/Tester:** Field có spinbutton (required, valuemin=1.1, default 2). Cross-ref OBS-CH-003.

### OBS-TK-001
- **Source file:** `QTHT/tai-khoan-phan-quyen/bug-report-09-05-2026-QTHT-Tai-khoan-Vai-tro.md` (line 197-203)
- **Mô tả issue:** Form CREATE Tài khoản hiển thị "Hệ thống sẽ tự sinh mật khẩu tạm + gửi email". Test CREATE actual trên prod env risky — TK sẽ được tạo thực + cần cleanup.
- **Cần BA confirm:** Có dedicated STAGING env để test CREATE TK + verify email flow không?
- **Note Dev/Tester:** Cần STAGING để test thực mà không ảnh hưởng prod.

### BUG-VT-001 (cần BA xác nhận scope)
- **Source file:** `QTHT/tai-khoan-phan-quyen/bug-report-09-05-2026-QTHT-Tai-khoan-Vai-tro.md` (line 41-64)
- **Mô tả issue:** UI Vai trò vẫn có button "database" link tới SCR-VIII-05 (Phân quyền Dữ liệu) sau khi user xác nhận bỏ scope 2026-05-09. Tương tự button "swap" tới Phân quyền Chức năng (SCR-VIII-04) — cũng đã bỏ.
- **Cần BA confirm:** Dev phải ẩn button "database" + "swap" khỏi custom roles, hoặc redirect URL về 404/dashboard?
- **Note Dev/Tester:** Mỗi row Vai trò có 4 buttons: edit / database / swap / delete. Buttons này link tới feature đã out-of-scope.

### OBS-DM-012
- **Source file:** `QTHT/DM-dung-chung/bug-report-09-05-2026-QTHT-DM-dung-chung.md` (line 382-392)
- **Mô tả issue:** Env LOAI_DOANH_NGHIEP seed có TNHH/CP/DNTN/HKD (legal entity types theo luật) nhưng SRS line 399 nói "SIEU_NHO/NHO/VUA" (size theo NĐ39/2018). Đây là 2 chiều phân loại khác nhau.
- **Cần BA confirm:** (a) Tách 2 DM riêng (LOAI_HINH_PHAP_LY_DN + QUY_MO_DN), hoặc (b) Update SRS để LOAI_DOANH_NGHIEP semantic = legal entity (match reality), hoặc (c) Re-seed env theo NĐ39/2018.
- **Note Dev/Tester:** Plus cleanup: CTHD_TEST residue test data từ phase trước cần xóa.

---

<a id="fr-07"></a>
## FR-07 — Quản lý Doanh nghiệp (16 items)

### SPEC-CLARIFY-DN-PB-01
- **Source file:** `quan-ly-doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** User `cb_nv_tw_01` (vai trò CB_NV_TW per users.csv) header UI hiển thị badge "CB_PD_TW" thay vì "CB_NV_TW".
- **Cần BA confirm:** Đây là role mapping bug ở seed data, hay display label drift, hay user thực sự bị grant nhầm vai trò CB_PD?
- **Note Dev/Tester:** OBS-DN-001 từ Phase B re-run 2026-05-10. Priority 4.

### SPEC-CLARIFY-DN-PB-02
- **Source file:** `quan-ly-doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** Hiển thị tiền VND không nhất quán: Tab Lịch sử dùng "₫", Tab Chi trả dùng "đ" (lowercase).
- **Cần BA confirm:** Hiển thị tiền VND nên dùng "₫" hay "VND" hay "đ"?
- **Note Dev/Tester:** OBS-DN-002. Priority 4 — UI consistency.

### SPEC-CLARIFY-DN-PB-03
- **Source file:** `quan-ly-doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** UI thêm filter "Ngành nghề" ngoài 6 filter SRS quy định (tu_khoa, quy_mo, tinh_thanh_id, linh_vuc_kd, tu_ngay, den_ngay). Filter này cũng hiển thị dưới dạng cột trong table.
- **Cần BA confirm:** Giữ filter "Ngành nghề" hay bỏ? Nếu giữ, cần bổ sung vào FR-V.III-02 Inputs.
- **Note Dev/Tester:** OBS-DN-003. STILL VISIBLE ở _re-run. Applied memory rule "UI vs business → theo business".

### SPEC-CLARIFY-DN-PB-04
- **Source file:** `quan-ly-doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** Modal form "Thêm hồ sơ pháp lý" có field "Số/Ký hiệu" extra (không trong SRS 11 fields).
- **Cần BA confirm:** Giữ hay bỏ field "Số/Ký hiệu" trong HSPL form?
- **Note Dev/Tester:** OBS-DN-004. Priority 4.

### SPEC-CLARIFY-DN-PB-05
- **Source file:** `quan-ly-doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** Save flow trigger modal "Xác nhận thay đổi" với diff cũ/mới. SRS không quy định nhưng UX rất tốt + aligns BR-DATA-05 audit.
- **Cần BA confirm:** Modal "Xác nhận thay đổi" với diff cũ/mới — feature TỐT có nên formalize trong SRS?
- **Note Dev/Tester:** OBS-DN-005. Priority 4 — UX feature.

### SPEC-CLARIFY-DN-PB-06
- **Source file:** `quan-ly-doanh-nghiep/report-01-TC-quan-ly-dn-CRUD/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** UI fire `POST /api/v1/doanh-nghieps/export` thay vì GET. SRS không quy định method. POST có nhược điểm: không cache, browser không xử lý download as file.
- **Cần BA confirm:** DN gateway export endpoint nên dùng POST hay GET?
- **Note Dev/Tester:** Convention drift. Priority 4.

### SPEC-CLARIFY-DN-PB-07
- **Source file:** `quan-ly-doanh-nghiep/report-05-TC-tab-ho-so-chi-tra/Tcs-report/05-TC-tab-ho-so-chi-tra-execution-report-2026-05-09.md`
- **Mô tả issue:** Tab 4 "Hồ sơ chi trả" có 2 KPI bonus cards: "Tổng hồ sơ chi trả" + "Tổng chi phí đã hỗ trợ (đã thanh toán)". SRS không quy định KPI cho Tab 4 (khác Tab 3 quy định 3 KPI).
- **Cần BA confirm:** Tab 4 KPI cards có nên formalize trong SRS hay coi là extra feature OK?
- **Note Dev/Tester:** Priority 4.

### SPEC-CLARIFY-DN-PB-08
- **Source file:** `quan-ly-doanh-nghiep/report-06-TC-permission-matrix/Gap-report/gap-report-srs-doanh-nghiep.md`
- **Mô tả issue:** Banner header "Bộ Tư pháp — Cục Bổ trợ tư pháp" hardcoded ở sidebar bottom. Không reflect đúng đơn vị user khi user là DP role.
- **Cần BA confirm:** Banner header nên dynamic reflect đơn vị user hay giữ hardcoded?
- **Note Dev/Tester:** OBS-DN-PB-08. Priority 4.

### SPEC-CLARIFY-TK-1
- **Source file:** `quan-ly-doanh-nghiep/report-02-TC-tim-kiem-dn/Gap-report/gap-report-srs-quan-ly-doanh-nghiep.md`
- **Mô tả issue:** UI filter "Lĩnh vực KD" là textbox (HTML `<input type="text">`), không phải dropdown select từ DANH_MUC. SRS quote SCR-V.III-01 row#10 = `Lĩnh vực KD: select`, nhưng entity row 26 = `linh_vuc_kinh_doanh text`.
- **Cần BA confirm:** Spec đúng là textbox (free input + LIKE search) hay select-from-DM_LINH_VUC?
- **Note Dev/Tester:** TC-TKDN-026 depend. Priority 2. Nếu select: cần seed DANH_MUC + chuyển UI thành dropdown.

### SPEC-CLARIFY-TK-2
- **Source file:** `quan-ly-doanh-nghiep/report-02-TC-tim-kiem-dn/Gap-report/gap-report-srs-quan-ly-doanh-nghiep.md`
- **Mô tả issue:** UI có filter "Ngành nghề" (combobox với 3 options) ngoài SRS FR-V.III-02 scope.
- **Cần BA confirm:** Bổ sung "Ngành nghề" vào FR-V.III-02 Inputs hay bỏ khỏi UI?
- **Note Dev/Tester:** Priority 3 — out-of-spec feature. Cùng pattern OBS-DN-003.

### SPEC-CLARIFY-TK-3
- **Source file:** `quan-ly-doanh-nghiep/report-02-TC-tim-kiem-dn/Gap-report/gap-report-srs-quan-ly-doanh-nghiep.md`
- **Mô tả issue:** SRS không quote rõ search engine logic. TC-022 "TNHH Bình Minh" match 5 record (LIKE phrase contiguous). BR-EC-13 quote "Bảng > 10K → tìm kiếm toàn văn".
- **Cần BA confirm:** Multi-keyword search expected behavior: (a) phrase contiguous, (b) all keywords any order (AND), hay (c) any keyword (OR)?
- **Note Dev/Tester:** TC-TKDN-022 🟡, TC-TKDN-028 🟢 depend. Priority 2.

### SPEC-CLARIFY-TK-4
- **Source file:** `quan-ly-doanh-nghiep/report-02-TC-tim-kiem-dn/Gap-report/gap-report-srs-quan-ly-doanh-nghiep.md`
- **Mô tả issue:** SRS không quote rõ date filter `tu_ngay` / `den_ngay` semantics: match field nào của DN, inclusive/exclusive, one-side range allowed?
- **Cần BA confirm:** Date filter semantics: match field nào, inclusive/exclusive, one-side range policy?
- **Note Dev/Tester:** TC-TKDN-006 🔴, TC-017/027/031 depend. Priority 2 — Critical TC blocked. 15 TC defer.

### OBS-DN-PB-09
- **Source file:** `quan-ly-doanh-nghiep/_re-run-phase-b-2026-05-10.md` (section L.Observation)
- **Mô tả issue:** Form tab Thông tin có field "Tên viết tắt" (extra, không trong SRS Inputs FR-V.III-01 28 fields). Entity DOANH_NGHIEP có `ten_viet_tat text N`.
- **Cần BA confirm:** Field "Tên viết tắt" có nên giữ hay bỏ? Nếu giữ, cần bổ sung vào SRS.
- **Note Dev/Tester:** NEW OBS từ re-run. Applied memory rule "UI vs business → theo business". Priority 4.

### BUG-DN-FUNC-NEW-011
- **Source file:** `quan-ly-doanh-nghiep/_re-run-phase-b-2026-05-10.md` (section L.5)
- **Mô tả issue:** cb_pd_tw_01 chỉnh sửa form → click Lưu → backend PATCH `/api/v1/doanh-nghieps/{id}` returns **403** (enforce đúng). Nhưng UI **silent fail** — KHÔNG hiển thị toast/alert; form giữ nguyên giá trị edit → user không biết submission đã fail.
- **Cần BA confirm:** UI nên hiển thị toast/alert gì khi backend trả 403 (không có quyền cập nhật)?
- **Note Dev/Tester:** Major — silent fail UX. Escalate combined với BUG-DN-FUNC-006 thành Critical UX combo.

---

<a id="fr-04"></a>
## FR-04 — Chuyên gia / Tư vấn viên (26 items)

### SPEC-CLARIFY-CGTVV-501
- **Source file:** `chuyen-gia-tu-van-vien/report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/Gap-report/gap-report-srs-cgtvv.md`
- **Mô tả issue:** UI hiển thị 10 tab (extra CHO_KICH_HOAT/TU_CHOI/VO_HIEU_HOA) vs spec dùng 7 tab + dropdown filter.
- **Cần BA confirm:** Giữ UI 10 tab hay revert spec 7 tab. Nếu giữ UI → update SCR-IV-01 spec.
- **Note Dev/Tester:** Spec UI table SCR-IV-01 row 3-9 chỉ list 7 tab.

### SPEC-CLARIFY-CGTVV-502
- **Source file:** `chuyen-gia-tu-van-vien/report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/Gap-report/gap-report-srs-cgtvv.md`
- **Mô tả issue:** Cột "Công khai" trong table list không có trong spec.
- **Cần BA confirm:** Confirm có giữ cột "Công khai" → update spec.
- **Note Dev/Tester:** UI design enhancement, spec list 10 cột không có "Công khai".

### SPEC-CLARIFY-CGTVV-503
- **Source file:** `chuyen-gia-tu-van-vien/report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/Gap-report/gap-report-srs-cgtvv.md`
- **Mô tả issue:** Spec UI table ghi 7 tab tách rời, nhưng body note bảo gộp — mâu thuẫn nội bộ.
- **Cần BA confirm:** BA chốt 1 nguồn — gộp hay tách?
- **Note Dev/Tester:** Mâu thuẫn nội bộ SRS.

### SPEC-CLARIFY-CGTVV-504
- **Source file:** `chuyen-gia-tu-van-vien/report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/Gap-report/gap-report-srs-cgtvv.md`
- **Mô tả issue:** Backend yêu cầu trim whitespace cho cccd/email trước validate hay reject leading/trailing whitespace.
- **Cần BA confirm:** Trim trước validate hay reject?
- **Note Dev/Tester:** SRS im lặng — thường ở Technical Design.

### SPEC-CLARIFY-CGTVV-505
- **Source file:** `chuyen-gia-tu-van-vien/report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/Gap-report/gap-report-srs-cgtvv.md`
- **Mô tả issue:** Form spec có "Đơn vị quản lý" readonly nhưng UI form thiếu field này.
- **Cần BA confirm:** Hide field nếu auto-derive từ user, hay show readonly?
- **Note Dev/Tester:** NotebookLM SCR-IV-02 row 2.11 ghi rõ field này.

### SPEC-CLARIFY-CGTVV-506
- **Source file:** `chuyen-gia-tu-van-vien/report-01-TC-FR-IV-01-quan-ly-tvv-CRUD/Gap-report/gap-report-srs-cgtvv.md`
- **Mô tả issue:** ERR message backend trả generic class-validator vs spec yêu cầu NGUYÊN VĂN.
- **Cần BA confirm:** Yêu cầu BE override message theo spec hay accept generic?
- **Note Dev/Tester:** Spec list NGUYÊN VĂN (vd "Họ tên là bắt buộc").

### SPEC-CLARIFY-CGTVV-507
- **Source file:** `chuyen-gia-tu-van-vien/report-04-TC-FR-IV-04-cap-nhat-nang-luc/Gap-report/gap-report-srs-cgtvv-nl.md`
- **Mô tả issue:** Endpoint `/nang-luc` chỉ NHT hay cả CB NV được truy cập?
- **Cần BA confirm:** CB NV có được dùng tab Năng lực update `/nang-luc` không? Nếu không → spec SCR-IV-02 cần ghi rõ "tab Năng lực CHỈ NHT".
- **Note Dev/Tester:** SCR-IV-02 liệt kê cả NHT + CB NV được sửa hồ sơ.

### SPEC-CLARIFY-CGTVV-508
- **Source file:** `chuyen-gia-tu-van-vien/report-04-TC-FR-IV-04-cap-nhat-nang-luc/Gap-report/gap-report-srs-cgtvv-nl.md`
- **Mô tả issue:** Form Năng lực thiếu nhiều fields (trinh_do, so_nam_kinh_nghiem, bang_cap_chi_tiet, v.v.).
- **Cần BA confirm:** Implement đầy đủ fields hay tách giữa form chính và tab Năng lực?
- **Note Dev/Tester:** Inputs §2 FR-IV-04 ghi rõ 10+ field, tab chỉ có 2-3 field.

### SPEC-CLARIFY-CGTVV-509
- **Source file:** `chuyen-gia-tu-van-vien/report-04-TC-FR-IV-04-cap-nhat-nang-luc/Gap-report/gap-report-srs-cgtvv-nl.md`
- **Mô tả issue:** ERR message inconsistent giữa role check và tenant check (spec NGUYÊN VĂN vs UI generic "Forbidden").
- **Cần BA confirm:** Backend phải override với NGUYÊN VĂN spec.
- **Note Dev/Tester:** Spec ERR-NL-01: "Bạn không có quyền cập nhật hồ sơ tư vấn viên này".

### SPEC-CLARIFY-CGTVV-510
- **Source file:** `chuyen-gia-tu-van-vien/report-04-TC-FR-IV-04-cap-nhat-nang-luc/Gap-report/gap-report-srs-cgtvv-nl.md`
- **Mô tả issue:** NHT POST /tu-van-viens → 403 Forbidden (FR-IV-03 NHT submit hồ sơ là core function).
- **Cần BA confirm:** Có endpoint riêng cho FR-IV-03 không? Nếu không, fix permission.
- **Note Dev/Tester:** Endpoint không cho phép NHT.

### SPEC-CLARIFY-CGTVV-511
- **Source file:** `chuyen-gia-tu-van-vien/report-06-TC-FR-IV-06-tham-dinh/Gap-report/gap-report-srs-cgtvv-tham-dinh.md`
- **Mô tả issue:** Tab Thẩm định visible cho MOI_DANG_KY (permissive) vs spec restrict DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET.
- **Cần BA confirm:** D.2.1 design intent gộp 2 thao tác → mở rộng tab visibility OK? Cập nhật spec?
- **Note Dev/Tester:** UI cho phép tab + submit từ MOI_DANG_KY → DANG_THAM_DINH (gộp Tiếp nhận + Bắt đầu).

### SPEC-CLARIFY-CGTVV-512
- **Source file:** `chuyen-gia-tu-van-vien/report-06-TC-FR-IV-06-tham-dinh/Gap-report/gap-report-srs-cgtvv-tham-dinh.md`
- **Mô tả issue:** UI input controls drift (slider/checkbox/radio thay star-rating/radio/dropdown theo spec).
- **Cần BA confirm:** Giữ design hay sync spec.
- **Note Dev/Tester:** Spec UI rõ kiểu, UI design choice khác.

### SPEC-CLARIFY-CGTVV-513
- **Source file:** `chuyen-gia-tu-van-vien/report-06-TC-FR-IV-06-tham-dinh/Gap-report/gap-report-srs-cgtvv-tham-dinh.md`
- **Mô tả issue:** Action button labels "Gửi KQ" gộp YCBS/Trình duyệt/Từ chối vs spec 4 nút riêng.
- **Cần BA confirm:** UX phù hợp.
- **Note Dev/Tester:** UI có 2 nút (Gửi KQ + Trình duyệt).

### SPEC-CLARIFY-CGTVV-514
- **Source file:** `chuyen-gia-tu-van-vien/report-06-TC-FR-IV-06-tham-dinh/Gap-report/gap-report-srs-cgtvv-tham-dinh.md`
- **Mô tả issue:** Tab Thẩm định thiếu field Lĩnh vực (spec yêu cầu CB NV được sửa LV).
- **Cần BA confirm:** Implement field hay xóa khỏi spec.
- **Note Dev/Tester:** Form không có field này.

### SPEC-CLARIFY-CGTVV-515
- **Source file:** `chuyen-gia-tu-van-vien/report-06-TC-FR-IV-06-tham-dinh/Gap-report/gap-report-srs-cgtvv-tham-dinh.md`
- **Mô tả issue:** Response không expose `diemTongThamDinh` (AVG computed field).
- **Cần BA confirm:** Add field vào response payload để verify rounding.
- **Note Dev/Tester:** Spec yêu cầu compute AVG round-half-up.

### SPEC-CLARIFY-CGTVV-04
- **Source file:** `chuyen-gia-tu-van-vien/report-06-TC-FR-IV-06-tham-dinh/Gap-report/gap-report-srs-cgtvv-tham-dinh.md`
- **Mô tả issue:** Lưu nháp endpoint behavior chưa rõ (partial fill).
- **Cần BA confirm:** Define partial fill behavior.
- **Note Dev/Tester:** TC source cite, spec im lặng.

### SPEC-CLARIFY-PB-03
- **Source file:** `chuyen-gia-tu-van-vien/report-11-TC-NEW-01-quan-ly-TC-TV/Gap-report/gap-report-srs-cg-tvv.md`
- **Mô tả issue:** SCR-IV-NHT-01 hiển thị "Email" vs SRS NGUYÊN VĂN "Tên đăng nhập".
- **Cần BA confirm:** Giữ Email hay đổi?
- **Note Dev/Tester:** Lấy từ TAI_KHOAN.username.

### SPEC-CLARIFY-PB-04
- **Source file:** `chuyen-gia-tu-van-vien/report-11-TC-NEW-01-quan-ly-TC-TV/Gap-report/gap-report-srs-cg-tvv.md`
- **Mô tả issue:** SCR-IV-NEW-01 hiển thị "Riêng tư" vs NGUYÊN VĂN "Đã công khai"/"Chưa công khai".
- **Cần BA confirm:** Text design system "Riêng tư" có chính thức không?
- **Note Dev/Tester:** Cột Công khai drift wording.

### SPEC-CLARIFY-PB-05
- **Source file:** `chuyen-gia-tu-van-vien/report-11-TC-NEW-01-quan-ly-TC-TV/Gap-report/gap-report-srs-cg-tvv.md`
- **Mô tả issue:** Drift label nút header ("Thêm TVV" vs "+ Thêm tư vấn viên", "Thêm mới" vs "+ Thêm Người hỗ trợ").
- **Cần BA confirm:** Có yêu cầu NGUYÊN VĂN không? Hay chấp nhận shortcut UX?
- **Note Dev/Tester:** Design system shortcut.

### SPEC-CLARIFY-PB-06
- **Source file:** `chuyen-gia-tu-van-vien/report-11-TC-NEW-01-quan-ly-TC-TV/Gap-report/gap-report-srs-cg-tvv.md`
- **Mô tả issue:** URL drift: SRS spec `/chuyen-gia-tvv/nguoi-ho-tro` nhưng app implement ở `/nguoi-ho-tro`.
- **Cần BA confirm:** Có cần move route về under `/chuyen-gia-tvv/`?
- **Note Dev/Tester:** Routing không align spec.

### SPEC-CLARIFY-PB-07
- **Source file:** `chuyen-gia-tu-van-vien/report-11-TC-NEW-01-quan-ly-TC-TV/Gap-report/gap-report-srs-cg-tvv.md`
- **Mô tả issue:** Banner top hiển thị "CB_PD_TW" cho user cb_nv_tw_01 (vai trò user: CB_NV_TW).
- **Cần BA confirm:** Display vai trò sai không? User thực có 2 vai trò assigned?
- **Note Dev/Tester:** Cần check DB xem user có 2 vai trò hay không.

### OBS-CGTVV-029
- **Source file:** `chuyen-gia-tu-van-vien/Tcs-report-03-05-07-08-09-10-14/BUG-REPORT-2026-05-10.md`
- **Mô tả issue:** Tab "HĐ tư vấn" extra (UI 6 tabs vs spec 5).
- **Cần BA confirm:** BA confirm scope tab + Dev xóa hoặc update spec.
- **Note Dev/Tester:** Spec 5 tab (Hồ sơ + Năng lực + Thẩm định + Lịch sử + Đánh giá).

### OBS-CGTVV-032
- **Source file:** `chuyen-gia-tu-van-vien/Tcs-report-03-05-07-08-09-10-14/BUG-REPORT-2026-05-10.md`
- **Mô tả issue:** Tab Lịch sử — cột table drift ("Tên VV/Vai trò/Kết quả" vs spec).
- **Cần BA confirm:** Dev align cột theo spec, BA confirm cột mới.
- **Note Dev/Tester:** 2 cột extra "Tên VV" + "Vai trò".

### OBS-CGTVV-033
- **Source file:** `chuyen-gia-tu-van-vien/Tcs-report-03-05-07-08-09-10-14/BUG-REPORT-2026-05-10.md`
- **Mô tả issue:** Header MOI_DANG_KY thiếu nút Tiếp nhận.
- **Cần BA confirm:** Quyết Option A (CHANGELOG) hoặc B (SRS body).
- **Note Dev/Tester:** SPEC-CLARIFY-CGTVV-27 active — chờ BA confirm trước khi update TC.

---

<a id="fr-05"></a>
## FR-05 — Vụ việc (9 items)

### SPEC-CLARIFY-VV-DS-05
- **Source file:** `vu-viec/bug-report-W3.2-round2-2026-05-10.md` / `vu-viec/report-W3.2-round2-summary-2026-05-10.md`
- **Mô tả issue:** BUG-VV-DS-001 downgrade từ Major thành SPEC-CLARIFY. Spec UC54 liệt kê "[+ Thêm mới]" + "[+ Nhập thủ công]" 2 entry-point riêng. UI chỉ hiển thị "[Nhập thủ công]" + "[Xuất Excel]" + "[Làm mới]".
- **Cần BA confirm:** "UC54 entry-point: spec liệt kê '[+ Thêm mới]' + '[+ Nhập thủ công]' 2 nút, impl chỉ '[Nhập thủ công]'. Là 2 luồng khác nhau hay 1 đủ? BA clarify."
- **Note Dev/Tester:** Wording mismatch, không phải missing feature — đã verify SRS local srs-fr-05:1663.

### SPEC-CLARIFY-VV-DS-06
- **Source file:** `vu-viec/bug-report-W3.2-round2-2026-05-10.md` / `vu-viec/report-W3.2-round2-summary-2026-05-10.md`
- **Mô tả issue:** OBS-VV-DS-006. UC58 search scope per SRS srs-fr-05:651-680 yêu cầu "mã vụ việc + tên DN + tiêu đề". Backend chỉ scan `ten_doanh_nghiep`, không scan `ma_vu_viec`.
- **Cần BA confirm:** "BA confirm scope search hoạt động đầy đủ chưa (mã VV + tên DN + tiêu đề)."
- **Note Dev/Tester:** API test: `keyword=VV-BTP-TW-20260510-001` → 0 hits; `keyword=Hoàng Gia` → 4 hits.

### SPEC-CLARIFY-VV-DS-07
- **Source file:** `vu-viec/seed-blocker-2026-05-10.md`
- **Mô tả issue:** UI Quản lý tài khoản (SCR-VIII-04) thiếu chức năng "Reset mật khẩu" cho QTHT. Chỉ có Khóa/VHH. FR-VIII-26 Quên MK chỉ self-service email. Khi account custom-seeded mất password không recovery được.
- **Cần BA confirm:** "BA confirm: thêm UI reset bằng QTHT? Hay self-service email luôn đủ?"
- **Note Dev/Tester:** Nảy sinh từ seed task — khi custom-seed NHT account không biết password reset thế nào.

### SPEC-CLARIFY-VV-NH-04
- **Source file:** `vu-viec/report-03-nhap-thu-cong-vv/Tcs-report/test-case-execution-report.md`
- **Mô tả issue:** Form Nhập thủ công accept `.gif` file. SRS UC54 line 317 chỉ PDF/DOC/DOCX/JPG/PNG, không đề cập .gif.
- **Cần BA confirm:** File accept .gif policy — có thêm vào spec chưa hay là app bug?
- **Note Dev/Tester:** OBS-VV-NH-01. Per memory rule "UI vs business → theo business" ưu tiên UC54 spec.

### SPEC-CLARIFY-VV-NH-05 (File accept conflict)
- **Source file:** `vu-viec/report-03-nhap-thu-cong-vv/Tcs-report/test-case-execution-report.md`
- **Mô tả issue:** SRS conflict về file accept format: UC54 line 317 (PDF/DOC/DOCX/JPG/PNG, không XLS) vs SCR-V.I-02:1730 (doc/docx/xls/xlsx/pdf, không JPG/PNG) vs UC52 line 177 (PDF/DOC/DOCX/XLS/XLSX, không JPG/PNG).
- **Cần BA confirm:** Spec không nhất quán across UC52/UC54/SCR — BA align file type list chính thức.
- **Note Dev/Tester:** OBS-VV-NH-02. 3 UC/SCR khác nhau → cần BA quyết định finalize spec.

### SPEC-CLARIFY-VV-PC-01
- **Source file:** `vu-viec/report-07-phan-cong-xac-nhan/Tcs-report/07-TC-phan-cong-execution-report-2026-05-10-round2.md`
- **Mô tả issue:** Modal Phân công hiển thị list 8 NHT/TVV không group/filter theo lĩnh vực "Lao động" rõ ràng. Logic gợi ý NĐ55 Điều 4 chưa rõ áp dụng FE hay BE.
- **Cần BA confirm:** "Modal Phân công list 8 NHT/TVV không group/filter theo LV chuyên môn — chưa rõ logic gợi ý NĐ55 Điều 4 áp dụng FE hay BE. BA clarify."
- **Note Dev/Tester:** TC-VV-PC-202 OBS — list có 4 NHT BTP TW + 1 NHT AG + 1 NHT BKH + 1 TVV BTP.

### OBS-VV-FRONTLOAD-004
- **Source file:** `vu-viec/seed-walking-progress-2026-05-10.md`
- **Mô tả issue:** DANG_KIEM_TRA state: Click [Phân công] button advance sang DA_PHAN_CONG mà không yêu cầu fill 6 hạng mục checklist (Đạt/Không đạt). Spec srs-fr-05:516-522 yêu cầu CB NV input checklist trước khi chuyển state.
- **Cần BA confirm:** "Bypass form Kiểm tra HS có hợp lệ? Spec yêu cầu input checklist trước chuyển state — BA xác nhận."
- **Note Dev/Tester:** Major. Observed during workflow advance.

### OBS-VV-DXL-002
- **Source file:** `vu-viec/seed-walking-progress-2026-05-10.md`
- **Mô tả issue:** NHT role trên DANG_XU_LY state KHÔNG có button [Cập nhật Kết quả]. Spec srs-fr-05 bảng action quy định "DANG_XU_LY → [Cập nhật Kết quả] (NHT/CB NV)". Thực tế chỉ CB NV mới có button toolbar.
- **Cần BA confirm:** "NHT không có UI [Cập nhật KQ] trên DANG_XU_LY — spec đòi hỏi NHT là tác nhân. BA xác nhận requirement?"
- **Note Dev/Tester:** Major — block compliance UC65.

### (đã include 8 — counting closer to 9 with OBS-VV-DS-006 separate)

---

<a id="fr-02"></a>
## FR-02 — Hỏi đáp (7 items)

### SPEC-CLARIFY-HD-12 / OBS-HD-001 (File upload format)
- **Source file:** `hoi-dap/report-01-TC-quan-ly-hoi-dap/Gap-report/gap-report-srs-hoi-dap.md`
- **Mô tả issue:** UI form upload hiển thị accept formats `.jpg, .png, .gif` nhưng SRS line 106 chỉ quy định `doc/docx/xls/xlsx/pdf`.
- **Cần BA confirm:** Confirm jpg/png/gif allowed?
- **Note Dev/Tester:** OBS-HD-001 — gap observation, không block ship.

### SPEC-CLARIFY-HD-14
- **Source file:** `hoi-dap/BUG-REPORT-TONG-HOP-FR02-2026-05-10.md` + `hoi-dap/_phase-b-status/status-2026-05-10-session4-FINAL.md`
- **Mô tả issue:** Backend reject `noiDung` < 20 ký với msg "Nội dung câu hỏi phải có ít nhất 20 ký tự". SRS Inputs FR-II-01 #2 KHÔNG có constraint min length, chỉ max 5000.
- **Cần BA confirm:** BA xác nhận min 20 ký + update SRS.
- **Note Dev/Tester:** SPEC-CLARIFY mới phát sinh, TC-HD-100 đã test được validation.

### TC-HD-104b — Xóa HUY state
- **Source file:** `hoi-dap/_phase-b-status/status-2026-05-10-session4-FINAL.md`
- **Mô tả issue:** Backend cấm xóa record ở state HUY với code 409. Spec BR-FLOW-03 không rõ ràng về xóa HUY.
- **Cần BA confirm:** Xóa HUY có cấm hay không? (BR-FLOW-03 spec ambiguous về HUY)
- **Note Dev/Tester:** TC-HD-104b PASS-BY-DESIGN nhưng spec cần clarify.

### OBS-HD-001 (Form drawer Ghi chú)
- **Source file:** `hoi-dap/report-01-TC-quan-ly-hoi-dap/Gap-report/gap-report-srs-hoi-dap.md`
- **Mô tả issue:** Form drawer Thêm mới có field "Ghi chú" (textarea 0/2000) không có trong SRS Inputs FR-II-01. Unclear thuộc field nào trong entity HOI_DAP.
- **Cần BA confirm:** SPEC-CLARIFY-HD-13 — Field "Ghi chú" có phải là `ghi_chu_tiep_nhan` hay field khác?
- **Note Dev/Tester:** Gap report file 01 — UI vs SRS gap.

### OBS-FR03-001 — Modal Tiếp nhận missing textarea
- **Source file:** `hoi-dap/BUG-REPORT-TONG-HOP-FR02-2026-05-10.md` + status files
- **Mô tả issue:** Modal "Xác nhận tiếp nhận" MISSING textarea `ghi_chu_tiep_nhan` (max 1000 ký, counter {n}/1000). SRS line 1130 yêu cầu.
- **Cần BA confirm:** SRS line 1130 SCR-II-02 dòng 9 quy định: textarea không bắt buộc 'Ghi chú tiếp nhận' — confirm cần implement?
- **Note Dev/Tester:** Major UX gap, không block transition nhưng missing feature theo SRS.

### BUG-HD-PUT-001 — PUT endpoint missing
- **Source file:** `hoi-dap/_phase-b-status/status-2026-05-10-session4-FINAL.md`
- **Mô tả issue:** PUT `/api/v1/hoi-daps/{id}` returns 404. Unclear: FE nút "Sửa" dùng method gì?
- **Cần BA confirm:** FE dispatch method là gì? PATCH hay PUT? Cần verify spec logic khi sửa detail.
- **Note Dev/Tester:** Investigate status — depends on FE method.

---

<a id="fr-06"></a>
## FR-06 — Chi trả (4 items)

### SPEC-CLARIFY-CT-12
- **Source file:** `chi-tra/CHI-TRA-BUG-REPORT-TONG-HOP-FR06-2026-05-11.md` + `chi-tra/_re-run-phase-b-2026-05-11.md` + `chi-tra/report-06-TC-FR-V.II-13-cap-nhat-thanh-toan/TCs-result.md`
- **Mô tả issue:** Backend không enforce `ngay_thanh_toan ≤ today`. Tham số trong cập nhật thanh toán chỉ có FE DatePicker validation nhưng API direct cho phép ngày tương lai (tested 2099-12-31 → saved).
- **Cần BA confirm:** "Backend có nên enforce `ngay_thanh_toan ≤ today` không? SRS v3.1 line 998 chỉ có FE rule 'Validate: ≤ hôm nay'; NotebookLM v3.5 confirm KHÔNG có spec backend. Đề xuất ERR-CT-TT-04 nếu enforce."
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-13
- **Source file:** `chi-tra/CHI-TRA-BUG-REPORT-TONG-HOP-FR06-2026-05-11.md` + `chi-tra/_aggregate-phase-b-2026-05-10.md` + `chi-tra/report-04-TC-FR-V.II-09-tham-dinh/TCs-result.md`
- **Mô tả issue:** Endpoint `/tham-dinh` API accept enum `CAN_BO_SUNG` nhưng State Machine (SM-CHITRA) SRS không có transition từ DANG_THAM_DINH → trạng thái liên quan "Cần bổ sung".
- **Cần BA confirm:** "enum `CAN_BO_SUNG` trong tham-dinh API có dùng không? SM-CHITRA chỉ có DANG_THAM_DINH→{CHO_PHE_DUYET, TU_CHOI}. Nếu dùng, transition đích là gì?"
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-14
- **Source file:** `chi-tra/CHI-TRA-BUG-REPORT-TONG-HOP-FR06-2026-05-11.md` + `chi-tra/_aggregate-phase-b-2026-05-10.md`
- **Mô tả issue:** Thông báo (TB) sinh ra sau UC79 (phê duyệt) có `nguoiNhanId` trỏ tới CB NV người thực hiện, nhưng SRS yêu cầu phải gửi TB cho CB NV + TVV + DN hoặc DN + TVV. Env HSCT thiếu TVV/DN account → fallback gửi CB NV thực hiện.
- **Cần BA confirm:** "TB recipient logic khi HSCT thiếu TVV/DN account: fallback gửi CB NV người trình là quy tắc hợp lệ không?"
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-15
- **Source file:** `chi-tra/CHI-TRA-BUG-REPORT-TONG-HOP-FR06-2026-05-11.md` + `chi-tra/_re-run-phase-b-2026-05-11.md`
- **Mô tả issue:** Backend endpoint `/phe-duyet` reject `soTienDuyet=0` với lỗi "must be positive number", nhưng entity `PHE_DUYET_CHI_TRA` schema (srs-fr-06:1237) có `CHECK >= 0` cho phép giá trị 0. Inconsistency handler vs schema.
- **Cần BA confirm:** "`soTienDuyet=0`: backend reject 'must be positive number' — nhưng entity PHE_DUYET_CHI_TRA CHECK ≥ 0 cho phép. Inconsistency entity-vs-handler cần clarify?"
- **Note Dev/Tester:** —

---

<a id="fr-09"></a>
## FR-09 — Biểu mẫu (9 items)

### SPEC-CLARIFY-BM-11
- **Source file:** `bieu-mau/report-01-quan-ly-thu-muc/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** Whitespace trim rule — BE hiện không trim, cho phép "  Base  " và "Base" như 2 record khác nhau. SRS không quy định rule.
- **Cần BA confirm:** Whitespace trim rule. NotebookLM verify SRS không có rule → BA decision required.
- **Note Dev/Tester:** TC-TM-023 verified behavior đúng spec nhưng cần BA policy decision.

### SPEC-CLARIFY-BM-15
- **Source file:** `bieu-mau/PHASE-B-FINAL-SUMMARY-2026-05-10.md`
- **Mô tả issue:** ERR-CK-02 rollback policy không rõ — transactional vs eventual consistency khi Cổng PLQG sync fail.
- **Cần BA confirm:** ERR-CK-02 rollback policy (transactional vs eventual). Cannot test without mock.
- **Note Dev/Tester:** Không test được trên staging. TC-BM-305 defer.

### SPEC-CLARIFY-BM-16
- **Source file:** `bieu-mau/report-04-quan-ly-bieu-mau/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** `.DOCX` uppercase extension case-sensitivity — magic-byte check confounded test.
- **Cần BA confirm:** `.DOCX` uppercase case-sensitivity. Magic-byte check confounded test.
- **Note Dev/Tester:** TC-BM-416 needs real DOCX file với extension uppercase.

### SPEC-CLARIFY-BM-20
- **Source file:** `bieu-mau/PHASE-B-FINAL-SUMMARY-2026-05-10.md` + `bieu-mau/report-06-import-hang-loat/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** Bulk import auto-derive `tenBieuMau` từ filename (capitalize first letter, drop ext). SRS không quote rule.
- **Cần BA confirm:** Bulk import auto-name từ filename. SRS chưa quote — defer BA confirm intentional behavior.
- **Note Dev/Tester:** TC-BM-601 verified behavior; sample filename "sample-valid.docx" → "Sample-valid".

### SPEC-CLARIFY-BM-07
- **Source file:** `bieu-mau/report-05-tim-kiem-bieu-mau/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** Pagination boundary code drift — BE trả `ERR-VAL-SYS-00-01` thay vì `ERR-PARAM-01`. Chưa có error code chuẩn từ BA.
- **Cần BA confirm:** Pagination boundary code drift (ERR-VAL-SYS-00-01 vs ERR-PARAM-01). SPEC-CLARIFY-BM-07 pending BA định nghĩa code chuẩn.
- **Note Dev/Tester:** TC-BM-506 verified (Low priority — code drift only).

### SPEC-CLARIFY-BM-13
- **Source file:** `bieu-mau/report-03-cong-khai-thu-muc/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** Network timeout policy khi BE call Cổng PLQG outbound — không thể test với client-side throttle.
- **Cần BA confirm:** Network timeout không thể test với client throttle (BE call outbound). SPEC-CLARIFY-BM-13.
- **Note Dev/Tester:** TC-BM-309 defer. Cần environment support để mock Cổng PLQG timeout.

### SPEC-CLARIFY-BM-12
- **Source file:** `bieu-mau/report-06-import-hang-loat/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** Duplicate filename behavior trong bulk import — test cần file content thực để upload 2 file cùng tên.
- **Cần BA confirm:** Cần file content thực để upload 2 file cùng tên. SPEC-CLARIFY-BM-12 pending policy.
- **Note Dev/Tester:** TC-BM-609 defer — need real file duplicates to test.

### SPEC-CLARIFY-BM-19 (đã verify behavior, vẫn cần BA sign-off intent)
- **Source file:** `bieu-mau/report-04-quan-ly-bieu-mau/Tcs-report/TC-EXECUTION-2026-05-10.md`
- **Mô tả issue:** Switch OFF behavior — liệu có set `trang_thai=AN` hay chỉ set `cong_khai=false` độc lập.
- **Cần BA confirm:** Switch OFF KHÔNG set trang_thai=AN (cong_khai field độc lập với trang_thai per CR-01). RESOLVED via TC-BM-405 verify, nhưng issue lưu lại vì originally pending BA.
- **Note Dev/Tester:** TC-BM-424 / TC-BM-405 verified behavior nhưng cần BA sign-off intent.

---

<a id="fr-03"></a>
## FR-03 — Đào tạo, Tập huấn (15 items)

### SPEC-CLARIFY-DT-NAM-01
- **Source file:** `dao-tao/report-01-TC-KH-nam-dao-tao/Gap-report/gap-report-srs-dao-tao.md`
- **Mô tả issue:** UI list KH năm không có cột `so_ctdt` (COUNT CTDT con). SRS line 1075 yêu cầu Output này.
- **Cần BA confirm:** UI list KH năm có cần cột `so_ctdt` (COUNT CTDT) per SRS Outputs số 6 line 1075 không? Hay chỉ hiển thị trên detail?
- **Note Dev/Tester:** OBS-KH-NAM-001 — recommend BA xác nhận có cần hay không trước khi code.

### SPEC-CLARIFY-DT-NAM-02
- **Source file:** `dao-tao/report-01-TC-KH-nam-dao-tao/Gap-report/gap-report-srs-dao-tao.md`
- **Mô tả issue:** Spinbutton "Ngân sách dự kiến" form Tạo KH năm có `valuemax=0 valuemin=0` (invalid HTML attributes).
- **Cần BA confirm:** Có nên fallback `valuemax=Number.MAX_SAFE_INTEGER` không?
- **Note Dev/Tester:** Form issue — FE developer cần UI spec rõ ràng.

### SPEC-CLARIFY-DT-NAM-03
- **Source file:** `dao-tao/report-01-TC-KH-nam-dao-tao/Gap-report/gap-report-srs-dao-tao.md`
- **Mô tả issue:** TC file viết toast "Lập kế hoạch thành công" khi CREATE KH, nhưng SRS không có nguyên văn message này.
- **Cần BA confirm:** Nguyên văn message thành công CRUD KH năm là gì? SRS không định nghĩa.
- **Note Dev/Tester:** UI text — BA/PM cần confirm copy text chuẩn.

### SPEC-CLARIFY-DT-CTDT-01
- **Source file:** `dao-tao/report-02-TC-CTDT-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** ERR-CTDT-03 "Không thể xóa chương trình đã có khóa học" — chưa rõ là check chỉ active KH hay tất cả.
- **Cần BA confirm:** TC-CTDT-N-019 ERR-CTDT-03: BE check state-first (chỉ DU_THAO allow delete). Khi CTĐT DU_THAO + có KH children, ERR-CTDT-03 fires hay state guard chặn trước?
- **Note Dev/Tester:** Workflow — BE design pattern cần BA clarify.

### SPEC-CLARIFY-DT-CTDT-02
- **Source file:** `dao-tao/report-02-TC-CTDT-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** Backend có state DA_HUY nhưng TC file chỉ liệt kê 4 states (DU_THAO/CHO_DUYET/DA_DUYET/TU_CHOI). SM spec chưa rõ.
- **Cần BA confirm:** DA_HUY state là 1 final state mới (not in TC scope). SM mới 8 states không phải 4?
- **Note Dev/Tester:** State machine — SM diagram cần update theo backend thực tế.

### SPEC-CLARIFY-DT-CTDT-03
- **Source file:** `dao-tao/report-02-TC-CTDT-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** Backend lưu XSS payload literal (không sanitize). SRS không quy định FE hay BE sanitize.
- **Cần BA confirm:** XSS payload tên CTĐT — BE sanitize hay FE escape only? SRS không quote.
- **Note Dev/Tester:** Security — BA/SEC cần define ownership.

### SPEC-CLARIFY-DT-CTDT-04
- **Source file:** `dao-tao/report-02-TC-CTDT-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** TC file ref ERR-CTDT-01/02/03/04, nhưng backend dùng prefix ERR-VAL-SYS-/ERR-STATE-/ERR-BIZ-/ERR-AUTH-/ERR-PERM-.
- **Cần BA confirm:** Backend ERR codes scheme khác TC ref — thống nhất 1 code system không?
- **Note Dev/Tester:** Error code naming — BE/QA cần align naming convention.

### SPEC-CLARIFY-DT-KH-01
- **Source file:** `dao-tao/report-05-TC-khoa-hoc-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** DA_CONG_KHAI không rõ là state hay flag `congKhai` derived. Backend dùng flag, UI hiểu state.
- **Cần BA confirm:** DA_CONG_KHAI là state hay flag congKhai derived? BE dùng flag, UI có thể dùng combined view.
- **Note Dev/Tester:** Data model — BA/Arch cần define semantic.

### SPEC-CLARIFY-DT-KH-02
- **Source file:** `dao-tao/report-05-TC-khoa-hoc-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** BR-AUTH-05 enforcement asymmetric — BE enforce SoD trên `/approve` nhưng KHÔNG enforce trên `/reject`.
- **Cần BA confirm:** BR-AUTH-05 SoD: BE enforce trên `/approve` nhưng KHÔNG enforce trên `/reject`. Đúng spec không? Cần BA quote nguyên văn.
- **Note Dev/Tester:** Bug BUG-KH-003 — security/workflow.

### SPEC-CLARIFY-DT-KH-03
- **Source file:** `dao-tao/report-05-TC-khoa-hoc-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** Cancel transitions scope không match — BE cho DU_THAO/CHO_DUYET KHÔNG allow cancel, nhưng Plan §2.2 line 105 yêu cầu.
- **Cần BA confirm:** Cancel transitions: BE chỉ allow DA_DUYET/DA_CONG_KHAI. Spec Plan §2.2 line 105 cho DU_THAO/CHO_DUYET/DA_DUYET. Cập nhật which?
- **Note Dev/Tester:** Bug BUG-KH-004 — workflow spec mismatch.

### SPEC-CLARIFY-DT-KH-04
- **Source file:** `dao-tao/report-05-TC-khoa-hoc-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** Tab Lịch học endpoint GET `/khoa-hocs/{id}/lich-hocs` trả empty cho tất cả KH. Chưa rõ lịch được tạo automatic hay manual.
- **Cần BA confirm:** Lịch học manual create hay auto từ ngày BĐ/KT KH?
- **Note Dev/Tester:** Feature design — BA/Product cần confirm feature intent.

### SPEC-CLARIFY-DT-DX-01
- **Source file:** `dao-tao/report-03-TC-de-xuat-dao-tao/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** TC file spec DN/NHT submit qua Cổng PLQG, nhưng backend cho phép CB NV tạo trực tiếp. Role guard chưa rõ.
- **Cần BA confirm:** CB NV tạo đề xuất trực tiếp có intentional không (TC viết DN/NHT only)? Hay BE thiếu role guard?
- **Note Dev/Tester:** Workflow/Role — BA/PM cần confirm multi-channel intent.

### BUG-CTDT-001 (GAP — chờ BA clarify)
- **Source file:** `dao-tao/report-02-TC-CTDT-quan-ly/Gap-report/gap-report-srs-dao-tao.md`
- **Mô tả issue:** SRS BR-AUTH-05 chỉ nói "cùng cấp", KHÔNG quote SoD strict (submitter ≠ approver). Inconsistency giữa CTĐT + KH năm.
- **Cần BA confirm:** BR-AUTH-05 có yêu cầu submitter ≠ approver không? (chờ BA clarify — log vào aggregate BUG-FR03-AUTH-001)
- **Note Dev/Tester:** Gap — interpretation cần BA confirm before dev fix.

### OBS-CTDT-003 (GAP — chờ BA confirm flow)
- **Source file:** `dao-tao/report-02-TC-CTDT-quan-ly/bug-report/bug-report-functional-dao-tao.md`
- **Mô tả issue:** DELETE TU_CHOI CTĐT blocked (409), nhưng SRS EC-04 cho phép resubmit từ TU_CHOI. Exit path chưa rõ (delete vs huy).
- **Cần BA confirm:** BA confirm flow — DELETE TU_CHOI vs HUY TU_CHOI. SRS EC-04 vs DELETE rule inconsistent.
- **Note Dev/Tester:** Workflow — BA/Arch cần define cleanup path.

---

<a id="fr-08"></a>
## FR-08 — Đánh giá hiệu quả (12 items)

### SPEC-CLARIFY-DG-LKHB1-01
- **Source file:** `danh-gia/report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** Form "Tạo kế hoạch đánh giá" — field "Mục tiêu" (C16) dùng multiline textbox plain text thay vì Rich Text Editor (TinyMCE/Quill).
- **Cần BA confirm:** C16 = Rich Text Editor hay multiline plain text?
- **Note Dev/Tester:** OBS-DG-KH-001. Tương ứng TC-DG-KH-006.

### SPEC-CLARIFY-DG-LKHB1-02
- **Source file:** `danh-gia/report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** UI hiển thị 9-stage stepper vs SRS 8-state SM-DANHGIA.
- **Cần BA confirm:** UI thêm "Đang đánh giá" + "Đã đánh giá" — sub-state mới hay chỉ presentation breakdown?
- **Note Dev/Tester:** OBS-DG-KH-002.

### SPEC-CLARIFY-DG-LKHB1-03
- **Source file:** `danh-gia/report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md`
- **Mô tả issue:** Chi tiết đợt mở 5 tabs (Tiêu chí / Phân công / Thực hiện / Chấm điểm / Báo cáo) vs SRS spec 4 tabs.
- **Cần BA confirm:** Detail page 5 tabs vs SRS 4 tabs — design intentional split (UC87 + UC88 riêng) hay miss-impl?
- **Note Dev/Tester:** BUG-DG-KH-004 Medium. Tương ứng TC-DG-KH-016.

### SPEC-CLARIFY-DG-LKHB1-04
- **Source file:** `danh-gia/report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** SRS spec dropdown filter trạng thái (C10) nhưng UI dùng 11 tabs (Tất cả + 10 stage enum).
- **Cần BA confirm:** Tab pattern có persist filter state vào URL không? (TC-002 spec yêu cầu ?trang_thai=LAP_KE_HOACH)
- **Note Dev/Tester:** OBS-DG-KH-003. Per memory: UI tab nhanh hơn dropdown OK.

### SPEC-CLARIFY-DG-LKHB1-05
- **Source file:** `danh-gia/report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** Form Tạo dùng label "Thời gian bắt đầu/kết thúc" nhưng list view + filter bar dùng "Từ ngày/Đến ngày" — inconsistent wording.
- **Cần BA confirm:** Chốt 1 wording duy nhất consistent.
- **Note Dev/Tester:** OBS-DG-KH-004 Cosmetic.

### SPEC-CLARIFY-DG-LKHB1-06
- **Source file:** `danh-gia/report-01-TC-FR-VI-01-lap-ke-hoach/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** SRS line 807 spec "Tròn năm" nhưng UI dropdown hiển thị "Trọn năm" (chữ Ọ) — semantic khác.
- **Cần BA confirm:** Chính tả chuẩn: "Trọn năm" (toàn năm) hay "Tròn năm" (đủ 12 tháng)?
- **Note Dev/Tester:** OBS-DG-KH-005 Cosmetic.

### SPEC-CLARIFY-DG-TCB2-01
- **Source file:** `danh-gia/report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** Cột bảng Tab Tiêu chí UI = entity TIEU_CHI_DANH_GIA schema khác SCR-VI-01 spec.
- **Cần BA confirm:** Cột bảng: SCR-VI-01 (Mô tả/Thứ tự) vs entity (Nhóm/Trạng thái) — source of truth nào?
- **Note Dev/Tester:** BUG-DG-TC-002 Medium. Block TC-008 drag&drop.

### SPEC-CLARIFY-DG-TCB2-02
- **Source file:** `danh-gia/report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** Modal "Thêm tiêu chí" có UI textbox "Mô tả" nhưng entity TIEU_CHI_DANH_GIA KHÔNG có column `mo_ta` — data sẽ bị silently dropped khi save.
- **Cần BA confirm:** Thêm column `mo_ta TEXT` vào entity hay bỏ field khỏi modal?
- **Note Dev/Tester:** OBS-DG-TC-001 Investigate. Risk data loss.

### SPEC-CLARIFY-DG-TCB2-03
- **Source file:** `danh-gia/report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** SRS spec "Thứ tự (drag&drop)" cột bảng Tab Tiêu chí nhưng UI + entity đều miss — không có cột `thu_tu`, không có drag handle.
- **Cần BA confirm:** Implement feature (entity column `thu_tu` + UI drag handle) hay bỏ spec feature?
- **Note Dev/Tester:** OBS-DG-TC-002 Investigate. Block TC-008 drag&drop reorder.

### SPEC-CLARIFY-DG-TCB2-04
- **Source file:** `danh-gia/report-02-TC-FR-VI-02-thiet-lap-tieu-chi/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** Warning hiển thị "Tổng trọng số: 60% (Tổng trọng số phải bằng 100%)" lai trộn 2 wording: SRS WRN-TC-01 + ERR-DG-TC-01.
- **Cần BA confirm:** Chốt WRN-TC-01 vs ERR-DG-TC-01 wording — khi nào dùng nào?
- **Note Dev/Tester:** OBS-DG-TC-003 Cosmetic.

### SPEC-CLARIFY-DG-PCB3-01
- **Source file:** `danh-gia/report-03-TC-FR-VI-03-04-phan-cong-duyet-pc/bug-report/bug-report-functional-danh-gia.md` + `Gap-report/gap-report-srs-danh-gia.md`
- **Mô tả issue:** Đợt DG-20260510-0001 có state "Lập kế hoạch" nhưng Tab Phân công đã có 2 row — spec TC-002 định nghĩa auto-transition LAP_KE_HOACH → PHAN_CONG khi thêm phân công đầu tiên, nhưng không xảy ra.
- **Cần BA confirm:** Auto state transition fires khi nào? Sau lưu PC đầu tiên hay khi đủ 100% tiêu chí + ≥1 PC?
- **Note Dev/Tester:** OBS-DG-PC-001 Investigate. Possible data seed bypass state machine / UI auto-transition logic fail.

### SPEC-CLARIFY-DG-Phase B (cumulative gap matrix)
- **Source file:** `danh-gia/_aggregate-w44-phase-b-2026-05-11.md` + `danh-gia/BUG-REPORT-TONG-HOP-FR08-2026-05-11.md`
- **Mô tả issue:** 11 SPEC-CLARIFY (cumulative across W4.4 Phase B 7 file 169 TC) — cụ thể chi tiết cần xem từng file. BA cần handle batch.
- **Cần BA confirm:** Toàn bộ 11 SPEC-CLARIFY của W4.4 cần BA review batch trước khi tiếp tục Phase B chains.
- **Note Dev/Tester:** Phase B 9 conclusive (5.3%) chỉ — phần lớn DEFERRED chain dependency + env issues.

---

<a id="fr-01"></a>
## FR-01 — Dashboard (2 items)

### SPEC-CLARIFY-DASH-06
- **Source file:** `dashboard/BUG-REPORT-TONG-HOP-FR01-2026-05-11.md` (Section 6, row 1)
- **Mô tả issue:** Khi `is_qua_khu_dong = TRUE`, có cho phép kỳ trước thiếu audit log render xu hướng "—" không? Hiện tại trả `phanTram=100` luôn.
- **Cần BA confirm:** Khi `is_qua_khu_dong = TRUE`, có cho phép kỳ trước thiếu audit log render xu hướng "—" không? Đang trả `phanTram=100` luôn.
- **Note Dev/Tester:** Liên kết BUG-DASH-XUHUONG-002 (High); TPL-DASH-KPI Output #11; SRS line 787.

### SPEC-CLARIFY-DASH-07
- **Source file:** `dashboard/BUG-REPORT-TONG-HOP-FR01-2026-05-11.md` (Section 6, row 2)
- **Mô tả issue:** Drill-down `KPI-01` đúng path là `/hoi-dap/danh-sach` hay `/hoi-dap`? SRS có 2 vị trí khác nhau.
- **Cần BA confirm:** Drill-down `KPI-01` đúng path là `/hoi-dap/danh-sach` hay `/hoi-dap`? SRS có 2 vị trí khác nhau.
- **Note Dev/Tester:** FR-I-01 Drill-down URL; liên kết BUG-DASH-DRILL-001 (Major); chặn test bộ lọc & drill-down specs.

> **Note:** Section 6 còn có chú thích `(SPEC-CLARIFY-DASH-01/03/04/05 đã pending từ Phase A — chưa thay đổi)` — 4 SPEC-CLARIFY cũ pending từ Phase A, chi tiết đã có ở memory `fr01_dashboard_phase_a_done.md`.

---

<a id="fr-11"></a>
## FR-11 — Báo cáo thống kê (2 items)

### SPEC-CLARIFY-BC-01 (RE-OPEN)
- **Source file:** `bao-cao/report-04-TC-export-xlsx-pdf-tt17/bug-report/BUG-BC-EXP-001-maxrows-50k-vs-br-10k.md`
- **Mô tả issue:** BR-DATA-06 formal §6 quy định export max 10,000 rows, nhưng BE config `maxRows: 50000` cho 23/23 BC. TPL inline nói 50K (mâu thuẫn).
- **Cần BA confirm:** "BA chốt: (a) sửa BE config về 10K, hoặc (b) update BR-DATA-06 formal về 50K + cập nhật SRS." Pending BA escalation.
- **Note Dev/Tester:** Per memory rule "BR formal authoritative" — mặc định test theo BR 10K. Codex F-01 đã review.

### SPEC-CLARIFY-BC-03
- **Source file:** `bao-cao/report-03-TC-permission-2tier-bc/bug-report/BUG-BC-PERM-003-dp-scope-bypass.md`
- **Mô tả issue:** BR-AUTH-08 có ngoại lệ "QTHT (không scoped)". Chưa test với qtht_01 để verify hành vi: QTHT có bypass scope (thấy toàn quốc) hay vẫn 403?
- **Cần BA confirm:** "Verify với `qtht_01` bypass exception (per BR-AUTH-08 ngoại lệ + SPEC-CLARIFY-BC-03 — pending BA)."
- **Note Dev/Tester:** TC-BC-PERM-040 deferred chờ role switch. Cross-ref BUG-CT-PERM-001 (FR-06) có pattern ngược.

---

<a id="fr-12"></a>
## FR-12 — Tư vấn chuyên sâu (TVCS) (8 items)

### SPEC-CLARIFY-TVCS-LIST-TAB-01
- **Source file:** `tv-chuyen-sau/_phase-b-summary-2026-05-11.md` + `tv-chuyen-sau/BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- **Mô tả issue:** Tab UI 4 (Tất cả + Mới tiếp nhận + Đang xử lý + Hoàn tất) trong khi SRS spec 3 tab. Group state filter match nhưng label khác.
- **Cần BA confirm:** 4 tab UI vs SRS 3 tab — wording difference OK hay cần đồng bộ?
- **Note Dev/Tester:** Group state filter đúng SRS, chỉ rename label + thêm "Tất cả" tab.

### SPEC-CLARIFY-TVCS-LIST-COL-01
- **Source file:** `tv-chuyen-sau/report-01-TC-FR-X1-01-quan-ly-tvcs/Gap-report/gap-report-srs-tv-chuyen-sau.md`
- **Mô tả issue:** Cột bảng list hiển thị "Ngày bắt đầu" (UI hiện) nhưng SRS quote "Ngày tư vấn". Liên quan BUG-TVCS-007.
- **Cần BA confirm:** Cột bảng list nên hiển thị `ngay_tu_van` (SRS) hay `ngay_bat_dau` (UI hiện)?
- **Note Dev/Tester:** Semantic ambiguous.

### SPEC-CLARIFY-TVCS-MODAL-CG-01
- **Source file:** `tv-chuyen-sau/report-01-TC-FR-X1-01-quan-ly-tvcs/Gap-report/gap-report-srs-tv-chuyen-sau.md`
- **Mô tả issue:** Modal Phân công chuyên gia combobox "Chuyên gia*" search-only (UI hiện) KHÔNG pre-load TOP 5 CG như SRS spec.
- **Cần BA confirm:** Modal Phân công pre-load TOP 5 CG (SRS) hay search-only (UI hiện)?
- **Note Dev/Tester:** Search-only design khác SRS.

### SPEC-CLARIFY-TVCS-NHATKY-01
- **Source file:** `tv-chuyen-sau/report-01-TC-FR-X1-01-quan-ly-tvcs/Gap-report/gap-report-srs-tv-chuyen-sau.md` + `BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- **Mô tả issue:** Accordion "Nhật ký" scope không rõ. SRS BR-DATA-05 nói AUDIT_LOG, nhưng accordion rỗng sau workflow CREATE+HUY. BE endpoint `/noi-dung-tu-van-cs/{id}/nhat-ky` 404.
- **Cần BA confirm:** Accordion "Nhật ký" scope = AUDIT_LOG hệ thống hay business message log?
- **Note Dev/Tester:** Cascade với BUG-TVCS-NEW-006.

### SPEC-CLARIFY-API-IN-01
- **Source file:** `tv-chuyen-sau/report-06-TC-FR-X1-03-05-07-API-inbound-side-effect/Gap-report/gap-report-srs-tv-chuyen-sau-api-inbound.md` + `BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- **Mô tả issue:** UC151 Đánh giá chất lượng scope không rõ. Có thể inline trên TVCS record (`diemDanhGiaDn/nhanXetDn`) hay separate entity (`/api/v1/danh-gia/*`). API probe pattern 404.
- **Cần BA confirm:** Đánh giá chất lượng inline trên TVCS record hay separate entity?
- **Note Dev/Tester:** Dev cần clarify để decide implement location.

### SPEC-CLARIFY-API-IN-02
- **Source file:** `tv-chuyen-sau/report-06-TC-FR-X1-03-05-07-API-inbound-side-effect/Gap-report/gap-report-srs-tv-chuyen-sau-api-inbound.md` + `BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- **Mô tả issue:** UC149 Phiên TV (PHIEN_TU_VAN entity) scope không rõ. API probe `/api/v1/phien-tu-van*` 404.
- **Cần BA confirm:** Phiên TV (PHIEN_TU_VAN) cần expose UI quản lý hay chỉ internal entity?
- **Note Dev/Tester:** Decide quy mô implement.

### SPEC-CLARIFY-TVCS-TK-01..04
- **Source file:** `tv-chuyen-sau/report-02-TC-FR-X1-02-tim-kiem-tvcs/Gap-report/gap-report-srs-tv-chuyen-sau-tim-kiem.md` + `BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- **Mô tả issue:** 4 minor search behavior chưa spec. TK-01: whitespace handling. TK-02: deep page clamp. TK-03: filter persist across tab. TK-04: empty result message wording.
- **Cần BA confirm:** Whitespace trim policy + deep page clamp + filter persist tab + empty result wording.
- **Note Dev/Tester:** SRS không quote explicit behavior.

### SPEC-CLARIFY-TVCS-MA-AUTOGEN-01
- **Source file:** `tv-chuyen-sau/report-01-TC-FR-X1-01-quan-ly-tvcs/Tcs-report/01-TC-FR-X1-01-quan-ly-tvcs-execution-report-2026-05-11.md` + `BUG-REPORT-TONG-HOP-FR12-2026-05-11.md`
- **Mô tả issue:** BE auto-gen mã ignore user override. POST `maTuVan='TVCS-20260511-0001'` (mã đã tồn tại) → 201 với mã mới auto-gen `TVCS-20260511-0002`. TC-040 ERR-TVCS-05 test mã trùng design INVALID per current behavior.
- **Cần BA confirm:** BE auto-gen mã ignore user input — TC-040 ERR-TVCS-05 design re-write hay remove?
- **Note Dev/Tester:** Behavior match current BE implement (enforce auto-gen).

---

<a id="fr-13"></a>
## FR-13 — Tư vấn nhanh (TV Nhanh) (11 items)

### SPEC-CLARIFY-TVN-01-BRIDGE
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 257) + `tv-nhanh/report-03-DN-chuyen-trang-side-effect/Tcs-report/TCs-report.md` (line 48)
- **Mô tả issue:** TV_THU_CONG cms-create không tạo HOI_DAP record bridge sang Nhóm II FR-02. Spec Processing 4 yêu cầu nhưng chưa implement.
- **Cần BA confirm:** TV_THU_CONG qua cms-create có cần tạo HOI_DAP record bridge sang Nhóm II không?
- **Note Dev/Tester:** OBS-DN-002 pending BA chốt luồng TV_THU_CONG.

### SPEC-CLARIFY-TVN-01-NHAP
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 172)
- **Mô tả issue:** Modal Thêm Q&A chỉ có [Lưu], không tách [Lưu nháp]/[Gửi duyệt] riêng. SRS default=CHO_DUYET conflict TC-KHO-005 spec.
- **Cần BA confirm:** Có cần button [Lưu nháp] tách biệt trên modal Thêm Q&A không?
- **Note Dev/Tester:** OBS-KHO-001, TC-KHO-005 reference.

### SPEC-CLARIFY-TVN-02-CAP
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 180)
- **Mô tả issue:** POST cau_hoi=5001 ký tự → 201 SUCCESS. SRS không khai báo cap rõ ràng.
- **Cần BA confirm:** Cap chars cho cau_hoi/cau_tra_loi (5000 hay khác)?
- **Note Dev/Tester:** OBS-KHO-002, TC-KHO-200 boundary test.

### SPEC-CLARIFY-TVN-03-TAGS
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 188)
- **Mô tả issue:** POST tu_khoa 30/50/100 tag → 422 "must contain no more than 20 elements". SRS line 106 không cap.
- **Cần BA confirm:** Cap số tu_khoa tags (20 hay khác)?
- **Note Dev/Tester:** OBS-KHO-003, TC-KHO-205 reference.

### SPEC-CLARIFY-TVN-04
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 275)
- **Mô tả issue:** Phiên đã HOAN_THANH, gửi DG lần 2 (key mới) → 409 ERR-DG-TVN-02. Block multi DG.
- **Cần BA confirm:** 1 phiên 1 DG vs multi cho phép sửa DG?
- **Note Dev/Tester:** OBS-DGTV-002, TC-DGTV-005 pending BA chốt.

### SPEC-CLARIFY-TVN-04-TAB
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 198)
- **Mô tả issue:** Tab "Chờ duyệt" gộp NHAP rejected records (hiển thị nhãn "Bị từ chối") vs spec chỉ CHO_DUYET.
- **Cần BA confirm:** Tab "Chờ duyệt" gộp NHAP-rejected hay tách tab "Bị từ chối" riêng?
- **Note Dev/Tester:** OBS-KHO-004, TC-KHO-002 UX enhancement.

### SPEC-CLARIFY-TVN-06
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 235)
- **Mô tả issue:** Response `tra-loi` không expose `nguonTraLoi` field. Có `khoCauHoiDaChonId` (null khi CB NV soạn tay).
- **Cần BA confirm:** Phân biệt `nguonTraLoi` THU_CONG vs KHO threshold? Hay dùng `khoCauHoiDaChonId` (null/not null)?
- **Note Dev/Tester:** OBS-PHIEN-003, TC-PHIEN-202 DEFERRED.

### SPEC-CLARIFY-TVN-07
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 247)
- **Mô tả issue:** POST `/cms-create` body → 201 với `trangThai=CB_TRA_LOI` (KHÔNG đi qua MOI→DANG_TIM_KIEM→DA_GOI_Y theo SM trans #1-3).
- **Cần BA confirm:** cms-create skip MOI intentional hay BUG?
- **Note Dev/Tester:** OBS-DN-001, TC-DN-001 likely intentional (CB NV manual).

### SPEC-CLARIFY-TVN-08-IDEMP
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 267)
- **Mô tả issue:** Lần 2 same Idempotency-Key trên phiên HOAN_THANH → 409 ERR-DG-TVN-02 state error. Spec yêu cầu trả `danh_gia_id` cũ.
- **Cần BA confirm:** Response format khi same key + state đã HOAN_THANH (return danh_gia_id cũ vs 409 state)?
- **Note Dev/Tester:** OBS-DGTV-001, TC-DGTV-004 functional OK (không ghi đè).

### SPEC-CLARIFY-TVN-09-IDEMP-HEADER
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 285)
- **Mô tả issue:** POST cms-proxy KHÔNG header `Idempotency-Key` → 201 SUCCESS. SRS line 367 yêu cầu header BB.
- **Cần BA confirm:** cms-proxy nội bộ relax vs Cổng PLQG strict Idempotency-Key enforcement?
- **Note Dev/Tester:** OBS-DGTV-003, TC-DGTV-104 suspect cms-proxy là CMS-side (relax).

### SPEC-CLARIFY-TVN-10-RE-ENABLE
- **Source file:** `tv-nhanh/BUG-REPORT-TONG-HOP-FR13-2026-05-11.md` (line 303)
- **Mô tả issue:** Toggle hieu_luc ON khi state=HET_HIEU_LUC chuyển về DA_DUYET hay CONG_KHAI?
- **Cần BA confirm:** Re-enable state transition khi HET_HIEU_LUC (TC-KHO-300)?
- **Note Dev/Tester:** TC-KHO-300 PASS endpoint `/kich-hoat`, chuyển DA_DUYET — confirm spec intent.

---

<a id="fr-14"></a>
## FR-14 — Hợp đồng tư vấn (11 items)

### SPEC-CLARIFY-HDTV-03
- **Source file:** `hop-dong-tv/report-01-TC-quan-ly-hd-tv-CRUD/Gap-report/gap-report-srs-hop-dong-tv.md`
- **Mô tả issue:** Excel template column chính thức cho xuất Excel HĐ là gì? TC-HDTV-006 cần xác nhận.
- **Cần BA confirm:** pending BA (đã đề trong TC-HDTV-006).
- **Note Dev/Tester:** Phase A carry-over.

### SPEC-CLARIFY-HDTV-04
- **Source file:** `hop-dong-tv/report-01-TC-quan-ly-hd-tv-CRUD/Gap-report/gap-report-srs-hop-dong-tv.md`
- **Mô tả issue:** Lọc khoảng ngày theo field nào: `thoi_han_bat_dau` / `ngay_ky` / `created_at`? Quote `[GAP-X.3-03]` SRS line 246.
- **Cần BA confirm:** pending BA (test trong file 05).
- **Note Dev/Tester:** TC-HDTK-003 BLOCKED chờ xác nhận.

### SPEC-CLARIFY-HDTV-05
- **Source file:** `hop-dong-tv/report-01-TC-quan-ly-hd-tv-CRUD/Gap-report/gap-report-srs-hop-dong-tv.md`
- **Mô tả issue:** `file_dinh_kem` format/size allowed (jpg/png/PDF, max bao nhiêu MB)?
- **Cần BA confirm:** pending BA (BLOCKED bởi BUG-FUNC-004).
- **Note Dev/Tester:** TC-HDTV-026 — form thiếu upload field.

### SPEC-CLARIFY-HDTV-07
- **Source file:** `hop-dong-tv/report-04-TC-lien-ket-vu-viec/Gap-report/gap-report-srs-lien-ket-vu-viec.md`
- **Mô tả issue:** Unlink VV có audit entry riêng không trên timeline?
- **Cần BA confirm:** pending BA — depending vào BUG-AUDIT-001 nếu fix thì câu hỏi này có thể quan sát được.
- **Note Dev/Tester:** TC-LVV-021 BLOCKED.

### SPEC-CLARIFY-HDTV-08
- **Source file:** `hop-dong-tv/report-01-TC-quan-ly-hd-tv-CRUD/Gap-report/gap-report-srs-hop-dong-tv.md`
- **Mô tả issue:** Countdown realtime vs snapshot daily cho highlight đỏ ≤30d?
- **Cần BA confirm:** pending BA.
- **Note Dev/Tester:** TC-HDTV-021 BLOCKED.

### SPEC-CLARIFY-HDTV-10
- **Source file:** `hop-dong-tv/report-04-TC-lien-ket-vu-viec/Gap-report/gap-report-srs-lien-ket-vu-viec.md`
- **Mô tả issue:** TC-LVV-025: cb_nv_tw_01 vào detail VV scope HĐ — list theo VV owner (5 HĐ) hay theo scope user (3 HĐ TW)?
- **Cần BA confirm:** pending BA.
- **Note Dev/Tester:** Permission scope clarify needed.

### SPEC-CLARIFY-HDTV-15
- **Source file:** `hop-dong-tv/report-01-TC-quan-ly-hd-tv-CRUD/Gap-report/gap-report-srs-hop-dong-tv.md` + `BUG-REPORT-TONG-HOP-FR14-2026-05-11.md`
- **Mô tả issue:** Mã HĐ digit count: 3 (NNN bắt buộc) hay 4 (NNNN chấp nhận)? SRS chỉ là VD, BE dùng 4 digit.
- **Cần BA confirm:** Chốt — (a) 3 chữ số bắt buộc → BE bug → re-format mã đã sinh; hoặc (b) chỉ là VD → 4 chữ số chấp nhận (uncap up to 9999/ngày).
- **Note Dev/Tester:** OBS-HDTV-001 GAP — TC-HDTV-027.

### SPEC-CLARIFY-HDTV-16
- **Source file:** `hop-dong-tv/report-01-TC-quan-ly-hd-tv-CRUD/Gap-report/gap-report-srs-hop-dong-tv.md`
- **Mô tả issue:** PATCH `/api/v1/hop-dong-tu-vans/{id}` partial update vs full replace? Khi chỉ PATCH `tenHopDong` không gửi `tuVanVienId` → 400 ERR.
- **Cần BA confirm:** pending BA — PATCH có nên là partial update không (chỉ gửi field thay đổi) hay full replace?
- **Note Dev/Tester:** TC-HDTV-002 — Medium UX gap.

### SPEC-CLARIFY-HDTV-collation
- **Source file:** `hop-dong-tv/BUG-REPORT-TONG-HOP-FR14-2026-05-11.md` SECTION 6
- **Mô tả issue:** Keyword Unicode (tiếng Việt dấu) — full-text strict vs collation tiếng Việt?
- **Cần BA confirm:** pending BA.
- **Note Dev/Tester:** TC-HDTK-025 — search specification cần rõ ràng.

### SPEC-CLARIFY-HDTV-QTHT
- **Source file:** `hop-dong-tv/report-06-TC-permission-matrix/Gap-report/gap-report-srs-permission-matrix.md`
- **Mô tả issue:** QTHT có thấy menu HĐ trên sidebar không + có Read được không?
- **Cần BA confirm:** pending BA.
- **Note Dev/Tester:** TC-PERM-003 — permission boundary cần chốt.

### SPEC-CLARIFY-HDTV-GV-ROLE
- **Source file:** `hop-dong-tv/report-06-TC-permission-matrix/Gap-report/gap-report-srs-permission-matrix.md`
- **Mô tả issue:** GV (Giảng viên) có tồn tại trong system không? users.csv không có.
- **Cần BA confirm:** pending BA — role GV có trong system không?
- **Note Dev/Tester:** TC-PERM-020 — seed data / role definition cần xác nhận.

---

<a id="fr-15-gd1"></a>
## FR-15 GĐ1 — Chương trình HTPLDN (W2.4) (9 items)

### SPEC-CLARIFY-CT-01
- **Source file:** `ct-htpldn-gd1/report-05-TC-phe-duyet-ct/Tcs-report.md`
- **Mô tả issue:** BR-AUTH-05 cùng cấp ĐP cross-đơn vị (Sở TP AG vs Sở TP BG) — nên visible read-only hay 403 reject?
- **Cần BA confirm:** BR-AUTH-05 cross-đơn vị cùng cấp ĐP — SPEC-CLARIFY-CT-01 cần BA.
- **Note Dev/Tester:** TC-PD-CT-005 pending.

### SPEC-CLARIFY-CT-02
- **Source file:** `ct-htpldn-gd1/report-07-TC-quan-ly-dot-bc/Tcs-report.md`
- **Mô tả issue:** `han_nop` deadline TT17/2025 trong spec — strict deadline enforce hay chỉ info-only?
- **Cần BA confirm:** han_nop deadline TT17/2025 — SPEC-CLARIFY-CT-02.
- **Note Dev/Tester:** TC-DOT-BC-008 pending.

### SPEC-CLARIFY-CT-04
- **Source file:** `ct-htpldn-gd1/report-06-TC-cong-bo-ct/Tcs-report.md`
- **Mô tả issue:** Công bố (publish) CT đã quá hạn — nên PASS / WARN / REJECT?
- **Cần BA confirm:** Publish CT đã quá hạn — SPEC-CLARIFY-CT-04 cần BA xác nhận.
- **Note Dev/Tester:** TC-CB-CT-009 pending.

### SPEC-CLARIFY-CT-05
- **Source file:** `ct-htpldn-gd1/report-03-TC-lifecycle-ct/Tcs-report.md`
- **Mô tả issue:** Kích hoạt CT guard "kế hoạch chi tiết, đơn vị thực hiện" — field UI mapping nào?
- **Cần BA confirm:** Kích hoạt guard "kế hoạch chi tiết" — SPEC-CLARIFY-CT-05 cần BA xác nhận field UI.
- **Note Dev/Tester:** TC-LC-003c pending; Codex follow-up.

### SPEC-CLARIFY-CT-06
- **Source file:** `ct-htpldn-gd1/report-07-TC-quan-ly-dot-bc/Tcs-report.md`
- **Mô tả issue:** ERR code cho "sửa đợt BC sai state" — reuse ERR-XI-05a-03 hay tạo mới?
- **Cần BA confirm:** Sửa đợt khi state ≠ TAO_DOT — SPEC-CLARIFY-CT-06.
- **Note Dev/Tester:** TC-DOT-BC-011 pending; Codex follow-up.

### SPEC-CLARIFY-CT-07
- **Source file:** `ct-htpldn-gd1/report-03-TC-lifecycle-ct/Tcs-report.md` + `BUG-REPORT-TONG-HOP-W24-2026-05-11.md`
- **Mô tả issue:** Min length 10 chars cho `lyDo` (pause/cancel/withdraw) và `lyDoTuChoi` (reject) — spec không quote min length.
- **Cần BA confirm:** (a) 10 chars có hợp lý cho UC nghiệp vụ? (b) Localization message English cần đổi VN.
- **Note Dev/Tester:** TC-LC-005, TC-PD-CT-003; NEW Session #1.

### SPEC-CLARIFY-CT-08
- **Source file:** `ct-htpldn-gd1/BUG-REPORT-TONG-HOP-W24-2026-05-11.md` + `VERIFY-FIX-W24-2026-05-11.md`
- **Mô tả issue:** ERR code naming convention `ERR-STATE-XI-NN-NN` (impl) vs `ERR-XI-NN-XX` (spec) — chốt convention nào?
- **Cần BA confirm:** Dev đã dùng convention `ERR-STATE-XI-NN-NN` thực dụng hơn; spec dùng `ERR-XI-NN-XX`. Cần align: (a) Cập nhật SRS theo impl mới, hoặc (b) Refactor backend theo spec cũ.
- **Note Dev/Tester:** OBS-CT-W24-002; NEW Session #1; Memory rule "UI tiếng Việt PASS" có thể CLOSE-BY-UI-RULE nhưng cần SPEC-CLARIFY.

### SPEC-CLARIFY-CT-09
- **Source file:** `ct-htpldn-gd1/BUG-REPORT-TONG-HOP-W24-2026-05-11.md`
- **Mô tả issue:** SoD self-approve check (ERR-XI-04-04 "Người tạo không được phê duyệt chính bản ghi của mình") — không có trong SRS.
- **Cần BA confirm:** Có nên block multi-role user (CB_NV+CB_PD) ở mức transactional (như impl hiện tại) hay role-only check (per BR-AUTH-05 nguyên văn)? Cần thêm spec rule này vào SRS chính thức.
- **Note Dev/Tester:** TC-PD-CT-001; NEW Session #1; Verified ENFORCED (SoD best practice); cần BA add vào SRS chính thức.

> **Note:** SPEC-CLARIFY-CT-03 đã RESOLVED (không liệt kê).

---

<a id="fr-15-gd2"></a>
## FR-15 GĐ2 — Chương trình HTPLDN (W5.1 — Báo cáo CT) (12 items)

### SPEC-CLARIFY-CT-GD2-01
- **Source file:** `ct-htpldn-gd2/report-01-bat-dau-lap-bc/Gap-report/gap-report.md` + `Tcs-report/tcs-report.md`
- **Mô tả issue:** POST `/start` (FR-XI-05a → DANG_LAP_BC) có yêu cầu nhập số liệu BC ngay không? Backend reject empty `soLieuTongHop: {}` nhưng SRS chỉ nói guard "Đợt đã hoàn chỉnh thông tin" về metadata đợt, không phải số liệu.
- **Cần BA confirm:** Nếu BE giữ behavior → cần bổ sung Spec FR-XI-05a step list "nhập số liệu khởi tạo" trước transition + error code `ERR-XI-05a-XX` riêng (không reuse XI-06-02 cho 2 step khác nhau). Nếu không yêu cầu → BUG-CT-GD2-001.
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-02
- **Source file:** `ct-htpldn-gd2/report-01-bat-dau-lap-bc/Gap-report/gap-report.md` + `report-04-phe-duyet-bc/Gap-report/gap-report.md`
- **Mô tả issue:** Backend enforce "author cannot self-approve" rule (ERR-PERM-XI-07a-04) nhưng SRS srs-fr-15:878-880 chỉ liệt kê E1/E2/E3, không có E4. Đây là implicit Segregation of Duties.
- **Cần BA confirm:** Nếu BE giữ rule SoD → bổ sung ERR-XI-07a-04 vào danh sách error codes FR-XI-07a + BR-AUTH-XX. Nếu không nên enforce → BUG.
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-03
- **Source file:** `ct-htpldn-gd2/report-02-lap-bao-cao-kq/Gap-report/gap-report.md`
- **Mô tả issue:** Gợi ý số liệu từ dữ liệu hệ thống (SRS line 728) không định nghĩa cột nào lấy từ entity nào. Endpoint `/dot-bao-caos/{id}/goi-y-so-lieu` có tồn tại không?
- **Cần BA confirm:** Cột "Số DN tham gia tư vấn" = COUNT distinct DN từ VV_HSPL/CT? Hay từ HSPL? Cột "Tổng chi phí" = SUM(HSCT.tong_chi_phi WHERE state=DA_DUYET) theo CT hay đơn vị?
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-04
- **Source file:** `ct-htpldn-gd2/report-06-tw-tong-hop-bc/Gap-report/gap-report.md` + `Tcs-report/tcs-report.md`
- **Mô tả issue:** Schema versioning BC (WRN-XI-09-01) chưa định nghĩa cơ chế nhận diện "mẫu cũ" khi tổng hợp BC schema khác version.
- **Cần BA confirm:** Định nghĩa "mẫu cũ" + cơ chế nhận diện (version field? schema hash?) + xử lý khi tổng hợp BC MAU_21A vs MAU_21B.
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-05
- **Source file:** `ct-htpldn-gd2/report-06-tw-tong-hop-bc/Gap-report/gap-report.md` + `Tcs-report/tcs-report.md`
- **Mô tả issue:** Auto-SUM tổng hợp TW không định nghĩa formula. SRS chưa clear danh sách cột nào cần SUM + xử lý BC trùng kỳ + xử lý BC schema khác.
- **Cần BA confirm:** Danh sách cột bắt buộc SUM + logic xử lý khi có >1 BC MAU_21A cùng kỳ hoặc BC khác version.
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-06
- **Source file:** `ct-htpldn-gd2/report-01-bat-dau-lap-bc/Tcs-report/tcs-report.md`
- **Mô tả issue:** Test TC-LBC-013 cần CT trạng thái TAM_DUNG có đợt BC ở TAO_DOT. Env hiện chỉ có CT DANG_THUC_HIEN/HOAN_THANH.
- **Cần BA confirm:** CT TAM_DUNG có thể tạo đợt BC mới không? Hay phải resume CT trước?
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-08
- **Source file:** `ct-htpldn-gd2/report-06-tw-tong-hop-bc/Gap-report/gap-report.md` + `Tcs-report/tcs-report.md`
- **Mô tả issue:** Tổng hợp BC cross-kỳ (SO_BO_6_THANG + SO_BO_NAM + TRON_NAM cùng 1 request) → block hay cho phép?
- **Cần BA confirm:** SRS có quy định scope kỳ báo cáo cho tổng hợp TW không?
- **Note Dev/Tester:** —

### SPEC-CLARIFY-CT-GD2-09
- **Source file:** `ct-htpldn-gd2/report-06-tw-tong-hop-bc/Gap-report/gap-report.md` + `Tcs-report/tcs-report.md`
- **Mô tả issue:** Entity BAO_CAO_CT_HTPL thiếu field `loai` (xem SRS line 998 vs entity 1293-1300). Visual badge "BC tổng hợp toàn quốc" trong UI phụ thuộc field này.
- **Cần BA confirm:** Entity BAO_CAO_CT_HTPL có field `loai` không? Nếu có → mapping giá trị nào? Nếu không → schema cần bổ sung.
- **Note Dev/Tester:** —

### GAP-CT-GD2-013 (NEW Phase B R2)
- **Source file:** `ct-htpldn-gd2/BUG-REPORT-TONG-HOP-FR15-W51-2026-05-11.md` line 197-199
- **Mô tả issue:** ERR-VAL-XI-09-05 "Không tìm thấy báo cáo với ID: ..." không có trong SRS error code list. BE check tồn tại BC trước khi check batch size (BR-EC-19).
- **Cần BA confirm:** Bổ sung ERR-XI-09-05 vào danh sách error codes FR-XI-09.
- **Note Dev/Tester:** —

### GAP-CT-GD2-014 (NEW Phase B R2)
- **Source file:** `ct-htpldn-gd2/BUG-REPORT-TONG-HOP-FR15-W51-2026-05-11.md` line 199-200
- **Mô tả issue:** ERR-STATE-XI-5a-03 "BC không ở trạng thái cho phép sửa" mới phát hiện ở TC-BC-011. SRS srs-fr-15:1300 BC sub-SM nói TU_CHOI/DU_THAO mới sửa được. Cần bổ sung ERR code list.
- **Cần BA confirm:** Bổ sung ERR-XI-5a-03 hoặc ERR-XI-06-XX vào danh sách error codes FR-XI-06.
- **Note Dev/Tester:** —

### GAP-CT-GD2-010 (NEW Phase B R2)
- **Source file:** `ct-htpldn-gd2/report-06-tw-tong-hop-bc/Gap-report/gap-report.md` line 16-18
- **Mô tả issue:** Endpoint GET `/dot-bao-caos/tong-hop` response shape không có meta.pagination → khó test BR-DATA-07 (pagination 20 default).
- **Cần BA confirm:** Response schema phải bao gồm pagination metadata hay là flat array?
- **Note Dev/Tester:** —

### OBS-CT-GD2-UI-001
- **Source file:** `ct-htpldn-gd2/report-01-bat-dau-lap-bc/Gap-report/gap-report.md` line 41-56
- **Mô tả issue:** Tab "Đợt báo cáo" UI trigger session logout sau khi navigate vào detail page CT. Nghi vấn: Tab fetch endpoint không tồn tại hoặc return 401 do scope sai → FE auto-logout.
- **Cần BA confirm:** Root cause cần DevTools network inspection để identify offending request. Tab này đang là "death trap" cho test.
- **Note Dev/Tester:** —

> **Note:** SPEC-CLARIFY-CT-GD2-07 đã RESOLVED hoặc không liệt kê trong agent output.

---

<a id="multi-fr"></a>
## Multi-FR root — `BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md` (1 unique item)

> Phần lớn item trong file này **trùng** với section module riêng (Dashboard, Báo cáo, TVCS) — đã liệt kê ở các section trên. Chỉ có 1 item unique:

### SPEC-CLARIFY-BC-02
- **Source file:** `BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md`
- **Mô tả issue:** Error E9 "Template hỏng" (ERR-RPT-07) không tái hiện qua UI.
- **Cần BA confirm:** E9 ERR-RPT-07 "Template hỏng" không reproduce qua UI — cần BA xác nhận trigger condition / test approach.
- **Note Dev/Tester:** Không trong section FR-11 module riêng (agent FR-11 chỉ thấy BC-01 + BC-03). N/A trong báo cáo gốc do "không thể test".

---

## Phụ lục — File nguồn đã scan

- `QTHT/` (Cau-hinh-he-thong, DM-dung-chung, Nhat-ky-he-thong, tai-khoan-phan-quyen + bug-report-consolidated + verify-fix-round-1/2 + _bug-verify)
- `quan-ly-doanh-nghiep/` (report-01..06, _aggregate-phase-b, _re-run-phase-b, _supplementary-permission-test, UI/)
- `chuyen-gia-tu-van-vien/` (report-01..14, Tcs-report-01-04-06, Tcs-report-02-11-12-13, Tcs-report-03-05-07-08-09-10-14, REMAINING-BUGS, VERIFY-FIX, UI/)
- `vu-viec/` (report-01..07, BUG-CANDIDATE, bug-report-W3.2*, report-W3.2*, seed-*, verify-bug-fix-W3.2)
- `hoi-dap/` (report-01..07, _phase-b-status, BUG-REPORT-TONG-HOP-FR02, UI/)
- `chi-tra/` (report-01..10, _aggregate-phase-b, _bug-summary, _re-run, BUG-FR06-FUNC-004-DEV-REPORT, BUG-REPORT-TONG-HOP-FR06, CHI-TRA-BUG-REPORT)
- `bieu-mau/` (report-01..07, BUG-REPORT, PHASE-B-FINAL-SUMMARY, VERIFY-BUG-FIX)
- `dao-tao/` (report-01..13, BUG-REPORT-TONG-HOP-FR03, _recon)
- `danh-gia/` (report-01..07, _aggregate-w44-phase-b, BUG-REPORT-TONG-HOP-FR08, VERIFY-FIX-FR08)
- `dashboard/` (BUG-REPORT-TONG-HOP-FR01, _evidence)
- `bao-cao/` (report-01..05, _findings-tracker, BUG-REPORT-TONG-HOP-FR11)
- `tv-chuyen-sau/` (report-01..06, _phase-b-summary, BUG-REPORT-TONG-HOP-FR12)
- `tv-nhanh/` (report-01..06, BUG-REPORT-TONG-HOP-FR13, VERIFY-FIX, W4.3-PHASE-B-SUMMARY)
- `hop-dong-tv/` (report-01..06, _phase-b-summary, BUG-REPORT-TONG-HOP-FR14, VERIFY-FIX-FR14)
- `ct-htpldn-gd1/` (report-01..08, _phase-b-status, BUG-REPORT-TONG-HOP-W24, VERIFY-FIX-W24)
- `ct-htpldn-gd2/` (report-01..07, _session-2026-05-11, evidence, BUG-REPORT-TONG-HOP-FR15-W51)
- `BUG-REPORT-TONG-HOP-MULTI-FR-2026-05-11.md` (root)

---

**End of NEED-BA summary.**
