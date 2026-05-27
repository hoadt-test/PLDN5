# TEST CASES — FR-IV-10: Xem lịch sử hỗ trợ (UC48)

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-IV-10 — Xem lịch sử hỗ trợ (UC48) |
| **Màn hình chính** | SCR-IV-03 (Hồ sơ chi tiết TVV) — **Tab 4: Lịch sử hỗ trợ** |
| **URL prototype** | `input/prototype/tu-van-vien/danh-sach.html` · `input/prototype/tu-van-vien/chi-tiet.html` (tab `#tab-lichsu`) |
| **Actor** | Cán bộ Nghiệp vụ (CB NV) · Cán bộ Phê duyệt (CB PD) · Người hỗ trợ (NHT — chỉ xem của chính mình) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước, chạy 1 mạch theo yêu cầu user |
| **Ngày tạo** | 2026-04-20 |
| **Tổng số TC** | 52 |
| **Nguồn yêu cầu** | SRS v3 `srs-fr-04-chuyen-gia-tvv/fr-iv-10-xem-lich-su-ho-tro.md` + entity `LICH_SU_HO_TRO_TVV` + screen `SCR-IV-03` + BR: BR-AUTH-01, BR-AUTH-08, BR-DATA-05, BR-DATA-07, BR-LEGAL-04 + prototype `tu-van-vien/chi-tiet.html` Tab "Lịch sử" |

> ⚠️ **Scope FR-IV-10 (read-only):** FR-IV-10 là tính năng **chỉ đọc**, hiển thị lịch sử vụ việc mà 1 TVV đã / đang tham gia hỗ trợ. Không có luồng C/U/D; không thay đổi dữ liệu. Bộ TC dưới đây tập trung vào: phân quyền truy cập tab, đúng đắn thống kê (KPI), đầy đủ/đúng cột bảng danh sách, filter thời gian & trạng thái, phân trang BR-DATA-07, timeline tổng hợp, read-only behavior, audit read, xử lý lỗi ERR-LS-01.
>
> Các thao tác trên vụ việc (tạo/phân công/đánh giá) thuộc FR-IV-09 / FR nhóm V — chỉ cover ở mức click-through từ Mã VV sang trang chi tiết vụ việc.

> ℹ️ **Nguồn SRS:** NotebookLM auth hết hạn tại thời điểm chạy (lỗi `Authentication expired`) → fallback sang bản SRS local `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/*.md` theo đúng 5-step fallback chain. Assumption của các điểm mờ ghi rõ tại **Bước 2**.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống quản lý mạng lưới tư vấn pháp lý (MLTV) nhà nước phục vụ DNNVV.
- **Bối cảnh:** FR-IV-10 nằm ở **Tab 4 (Lịch sử)** của SCR-IV-03 — Hồ sơ chi tiết TVV. Đây là nơi CB NV/CB PD xem nhanh toàn bộ hoạt động hỗ trợ của 1 TVV (vụ việc đã/đang xử lý, tư vấn chuyên sâu, đào tạo), kèm **thống kê KPI** (Tổng VV / Hoàn thành / Điểm TB) và **timeline tổng hợp**. NHT truy cập tab này trên hồ sơ của chính mình để theo dõi khối lượng công việc.
- **Mục tiêu MVP:**
  1. Danh sách vụ việc đúng entity `LICH_SU_HO_TRO_TVV` + `VU_VIEC` được nối qua `tu_van_vien_id` + `vu_viec_id`.
  2. Thống kê đúng: `Tổng VV = COUNT(DISTINCT vu_viec_id)`, `Hoàn thành = COUNT(*) WHERE trang_thai='HOAN_THANH'`, `Điểm TB = AVG(diem_danh_gia)` trong khung filter hiện tại.
  3. Filter: `tu_ngay` / `den_ngay` lọc theo `ngay_phan_cong`; `trang_thai_vv` lọc theo trạng thái VU_VIEC. AND logic. Áp phân trang 20/trang (BR-DATA-07).
  4. Phân quyền dữ liệu theo đơn vị (BR-AUTH-08): CB NV/CB PD chỉ thấy TVV cùng đơn vị (TW thấy toàn quốc). NHT chỉ thấy hồ sơ của chính mình.
  5. Read-only hoàn toàn — không có nút sửa/xoá/phân công trong tab này. Thao tác xem vẫn ghi AUDIT_LOG `READ_LICH_SU_TVV` (BR-DATA-05).
  6. Error `ERR-LS-01` khi `tvv_id` không tồn tại / bị soft-delete.
- **Scope test:** Vào tab Lịch sử → hiển thị KPI (3 thẻ) → bảng 8 cột (Mã VV link, Tên VV, DN, Lĩnh vực, Vai trò, Ngày phân công, Kết quả, Đánh giá) → filter `tu_ngay/den_ngay/trang_thai_vv` → phân trang 20/trang với size selector → timeline tổng hợp → click Mã VV điều hướng chi tiết vụ việc → phân quyền → audit read → error handling.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV đăng nhập → vào SCR-IV-03 (TVV `DANG_HOAT_DONG`) → click tab "Lịch sử" → KPI + bảng 20 dòng + timeline hiển thị đầy đủ |
| **Happy Path 2** | NHT đăng nhập → vào hồ sơ của chính mình → tab "Lịch sử" hiển thị các vụ việc NHT đã tham gia |
| **Happy Path 3** | CB PD vào hồ sơ TVV cùng đơn vị → tab "Lịch sử" → xem đủ data |
| **Happy Path 4** | TVV có > 20 VV → phân trang 20/trang, chuyển trang 2 → hiển thị VV 21-40 |
| **Happy Path 5** | Click Mã VV `VV-HNI-20260215-005` → điều hướng `vu-viec/chi-tiet.html` |
| **Alternate Path 1** | Filter `tu_ngay = 01/01/2026` → chỉ hiện VV có `ngay_phan_cong >= 01/01/2026` |
| **Alternate Path 2** | Filter `den_ngay = 31/03/2026` → chỉ hiện VV có `ngay_phan_cong <= 31/03/2026` |
| **Alternate Path 3** | Filter cả `tu_ngay` + `den_ngay` → VV trong khoảng (AND) |
| **Alternate Path 4** | Filter `trang_thai_vv = "Hoàn thành"` → chỉ hiện VV đã kết thúc + Điểm TB tính lại |
| **Alternate Path 5** | Filter `trang_thai_vv = "Đang xử lý"` → chỉ hiện VV đang xử lý, cột `Đánh giá = "—"`, Điểm TB = "—" |
| **Alternate Path 6** | Kết hợp thời gian + trạng thái → AND logic, thống kê KPI tính lại theo tập filter |
| **Alternate Path 7** | Đổi page-size 10/20/50/100 → bảng reload |
| **Alternate Path 8** | Timeline hiển thị các sự kiện (phân công / hoàn thành / đánh giá) theo thứ tự thời gian giảm dần |
| **Alternate Path 9** | TVV mới chưa có VV → KPI = 0/0/"—", bảng empty state "Chưa có vụ việc nào" |
| **Alternate Path 10** | Lĩnh vực 1 VV có > 1 tag → hiển thị tối đa 3 tag + "+N" |
| **Exception Path 1** | `tvv_id` không tồn tại (URL chỉnh tay) → ERR-LS-01 "TVV không tồn tại" |
| **Exception Path 2** | `tvv_id` tồn tại nhưng `is_deleted=1` → ERR-LS-01 "TVV không tồn tại" |
| **Exception Path 3** | User chưa đăng nhập → redirect `/login` (BR-AUTH-01) |
| **Exception Path 4** | CB NV ĐP A truy cập URL hồ sơ TVV của ĐP B → 403 Forbidden (BR-AUTH-08) |
| **Exception Path 5** | NHT cố xem lịch sử TVV khác (không phải chính mình) → 403 Forbidden |
| **Exception Path 6** | Filter `tu_ngay > den_ngay` → cảnh báo inline "Từ ngày phải ≤ đến ngày", không query |
| **Exception Path 7** | Filter date sai format (vd `32/13/2026`) → trình duyệt chặn hoặc validation reject |
| **Exception Path 8** | Timeout API lấy lịch sử > 30s → "Không thể tải lịch sử. Vui lòng thử lại" + nút Retry |
| **Exception Path 9** | Mất kết nối giữa chừng khi chuyển trang → giữ trang hiện tại + toast cảnh báo |
| **Exception Path 10** | Cố gọi API `PUT /tvv/{id}/lich-su` từ devtools → 405 Method Not Allowed (read-only) |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa quy định rõ — tự giả định để chạy 1 mạch 6 bước)

| # | Câu hỏi cho PO/BA | Assumption áp dụng khi chạy RBT |
|---|-------------------|---------------------------------|
| Q1 | `tu_ngay/den_ngay` lọc theo `ngay_phan_cong` hay `ngay_ket_thuc` hay cả hai? | **A1:** Lọc theo `ngay_phan_cong` (thời điểm bắt đầu tham gia VV). |
| Q2 | Điểm TB trong KPI lấy từ `LICH_SU_HO_TRO_TVV.diem_danh_gia` hay `DANH_GIA_TU_VAN_VIEN.diem`? | **A2:** Theo `LICH_SU_HO_TRO_TVV.diem_danh_gia` (AVG các VV đã hoàn thành có điểm). |
| Q3 | TVV ở trạng thái `VO_HIEU_HOA` có cho phép xem lịch sử không? | **A3:** Có — read-only, lịch sử là dữ liệu lịch sử nên vẫn hiển thị. Chỉ ẩn các action sửa/cập nhật. |
| Q4 | Page-size mặc định 20 có được điều chỉnh bởi user preference không? | **A4:** Default = 20 (theo BR-DATA-07). Selector cho phép 10/20/50/100 trong session. |
| Q5 | Timeline hiển thị tối đa bao nhiêu event? Có phân trang riêng không? | **A5:** Tối đa 50 event gần nhất; không phân trang riêng; filter thời gian áp dụng chung. |
| Q6 | Khi filter không trả kết quả, KPI hiển thị "—" hay 0? | **A6:** `Tổng VV = 0`, `Hoàn thành = 0`, `Điểm TB = "—"` (không có mẫu → không thể TB). |
| Q7 | "Vai trò" trong VV hiển thị giá trị gì? | **A7:** Lấy từ `PHAN_CONG_VU_VIEC.vai_tro` — giá trị: `Tư vấn viên` / `Người hỗ trợ`. |
| Q8 | Cột Lĩnh vực khi > 3 tag, "+N" click có mở popover không? | **A8:** Có — tooltip hoặc popover hiển thị toàn bộ lĩnh vực khi hover/click "+N". |
| Q9 | Mã VV có link ngay cả khi VV đã bị soft-delete không? | **A9:** Không — nếu VV `is_deleted=1` → hiển thị text, không là link. |
| Q10 | TVV có VV xuyên đơn vị (CB NV ĐP A nhưng VV thuộc ĐP B) hiển thị thế nào? | **A10:** Hiển thị đủ lịch sử vì VV được scope theo TVV, không theo đơn vị của người đọc. CB NV vẫn chỉ mở được chi tiết VV nếu đơn vị cho phép. |
| Q11 | Khi TVV bị `VO_HIEU_HOA`, có cho NHT xem lại lịch sử của mình không? | **A11:** Có — NHT xem được lịch sử của chính mình kể cả khi TVV đã VO_HIEU_HOA. |
| Q12 | Sắp xếp mặc định của bảng lịch sử? | **A12:** `ORDER BY ngay_phan_cong DESC` (VV mới nhất lên đầu). Click header cột → sort. |

---

## BƯỚC 3 — DECOMPOSITION (PHÂN RÃ HỆ THỐNG)

| Module | Tên | Mô tả | Dependencies |
|--------|-----|-------|-------------|
| **M1 — NAV-AUTH** | Truy cập tab Lịch sử + authentication | Vào được SCR-IV-03, click tab Lịch sử, chỉ khi đã đăng nhập | BR-AUTH-01 |
| **M2 — KPI** | Thống kê mini (3 thẻ) | Tổng VV, Hoàn thành, Điểm TB đúng công thức | M1, data VU_VIEC + LICH_SU_HO_TRO_TVV |
| **M3 — LIST** | Bảng danh sách vụ việc | 8 cột, link, badge, sort, empty state | M1, entity VU_VIEC |
| **M4 — FILTER** | Bộ lọc thời gian + trạng thái | tu_ngay, den_ngay, trang_thai_vv | M3 |
| **M5 — PAGE** | Phân trang 20/trang | BR-DATA-07, size selector 10/20/50/100 | M3 |
| **M6 — TIMELINE** | Timeline tổng hợp | ≤50 event gần nhất, đồng bộ filter | M3, M4 |
| **M7 — DATA-AUTH** | Phân quyền dữ liệu | BR-AUTH-08: CB NV/PD theo đơn vị; NHT chỉ xem của chính mình | M1, M3 |
| **M8 — READ-ONLY-AUDIT** | Read-only + audit log | Không có C/U/D; AUDIT_LOG ghi READ_LICH_SU_TVV | M1, BR-DATA-05 |
| **M9 — ERROR** | Xử lý lỗi | ERR-LS-01, timeout, 403, VV bị xoá mềm | Tất cả |

### Dependencies (thứ tự test)

```
M1 (NAV-AUTH) → M7 (DATA-AUTH) → M3 (LIST)
                              ↘ M2 (KPI)
                              ↘ M4 (FILTER) → M6 (TIMELINE)
                              ↘ M5 (PAGE)
                              ↘ M8 (READ-ONLY-AUDIT)
                              ↘ M9 (ERROR)
```

---

## BƯỚC 4 — TRACEABILITY MATRIX & HIGH-LEVEL SCENARIOS

### Traceability Matrix

| REQ-ID | Nguồn SRS | Module phủ | Loại test |
|--------|-----------|-----------|-----------|
| REQ-01 | FR-IV-10 Input `tvv_id` (required) | M1, M7, M9 | Security + Error |
| REQ-02 | FR-IV-10 Input `tu_ngay` (optional) | M4 | Functional + BVA |
| REQ-03 | FR-IV-10 Input `den_ngay` (optional) | M4 | Functional + BVA |
| REQ-04 | FR-IV-10 Input `trang_thai_vv` (optional) | M4 | Functional + EP |
| REQ-05 | FR-IV-10 Processing Bước 1 (JOIN VU_VIEC) | M3 | Functional + Data Integrity |
| REQ-06 | FR-IV-10 Processing Bước 2 (Thống kê KPI) | M2 | Calculation |
| REQ-07 | FR-IV-10 Processing Bước 3 (Timeline) | M6 | Functional |
| REQ-08 | FR-IV-10 Processing Bước 4 (Pagination 20/trang) | M5 | Functional + BR-DATA-07 |
| REQ-09 | FR-IV-10 Outputs (10 trường output) | M3 | Data Integrity |
| REQ-10 | FR-IV-10 Postcondition (Read-only) | M8 | Security + Integrity |
| REQ-11 | FR-IV-10 Error E1: ERR-LS-01 | M9 | Negative |
| REQ-12 | Actor constraint: NHT xem của mình | M7 | Security |
| REQ-13 | BR-AUTH-01 — Authentication | M1 | Security |
| REQ-14 | BR-AUTH-08 — Phân quyền dữ liệu theo đơn vị | M7 | Security |
| REQ-15 | BR-DATA-05 — Audit trail (READ cũng log) | M8 | Compliance |
| REQ-16 | BR-DATA-07 — Pagination | M5 | Functional |
| REQ-17 | BR-LEGAL-04 — NĐ77/2008 TVV | M1, M7 | Compliance |
| REQ-18 | SCR-IV-03 Tab Lịch sử UI spec (MH-04.3 row 19) | M2, M3, M4, M5, M6 | UI Validation |
| REQ-19 | Prototype `chi-tiet.html` `#tab-lichsu` (KPI + bảng + pagination) | M2, M3, M5 | UI Validation |

### Gap Analysis

| Phát hiện | Xử lý |
|-----------|-------|
| SRS chưa quy định cụ thể audit cho **hành vi đọc** (chỉ quy định audit CUD) | Bổ sung M8 test AUDIT_LOG ghi `READ_LICH_SU_TVV` theo suy luận từ BR-DATA-05 — flag cho PO review |
| SRS không quy định sort mặc định | Theo assumption A12: `ngay_phan_cong DESC` |
| SRS không nêu behavior khi TVV bị soft-delete | Theo A2 (FR-IV-10 bước 1): nếu TVV soft-deleted → ERR-LS-01 (M9) |
| SRS không nêu giới hạn timeline | Theo A5: ≤50 event |
| SRS không chi tiết empty state message | Dùng wording "Chưa có vụ việc nào" để kiểm thử |

### High-Level Scenarios (HLS)

| HLS-ID | Scenario | Module |
|--------|---------|--------|
| HLS-01 | CB NV vào tab Lịch sử của TVV cùng đơn vị — thành công | M1+M7 |
| HLS-02 | NHT vào lịch sử của mình — thành công | M1+M7 |
| HLS-03 | KPI hiển thị đúng với dữ liệu đầy đủ | M2 |
| HLS-04 | KPI edge: TVV chưa có VV | M2 |
| HLS-05 | KPI edge: có VV nhưng toàn bộ đang xử lý (điểm TB = "—") | M2 |
| HLS-06 | Bảng 8 cột hiển thị đúng, link Mã VV click được | M3 |
| HLS-07 | Bảng sort default theo `ngay_phan_cong DESC` | M3 |
| HLS-08 | Bảng empty state | M3 |
| HLS-09 | Filter từ ngày đơn thuần (BVA) | M4 |
| HLS-10 | Filter đến ngày đơn thuần | M4 |
| HLS-11 | Filter khoảng ngày (AND) | M4 |
| HLS-12 | Filter trạng thái (EP) | M4 |
| HLS-13 | Filter kết hợp thời gian + trạng thái | M4 |
| HLS-14 | Validation `tu_ngay > den_ngay` | M4 |
| HLS-15 | Phân trang default 20/trang + chuyển trang | M5 |
| HLS-16 | Đổi page size 10/50/100 | M5 |
| HLS-17 | Trang đầu/cuối nút prev/next disabled | M5 |
| HLS-18 | Timeline hiển thị + đồng bộ filter | M6 |
| HLS-19 | CB NV ĐP A bypass URL xem TVV ĐP B → 403 | M7 |
| HLS-20 | NHT cố xem lịch sử TVV khác → 403 | M7 |
| HLS-21 | TW (cấp trung ương) xem được toàn quốc | M7 |
| HLS-22 | Tab không có nút C/U/D | M8 |
| HLS-23 | AUDIT_LOG ghi READ_LICH_SU_TVV | M8 |
| HLS-24 | Bypass API PUT/DELETE → 405 | M8 |
| HLS-25 | ERR-LS-01 khi TVV không tồn tại | M9 |
| HLS-26 | ERR-LS-01 khi TVV bị soft-delete | M9 |
| HLS-27 | Timeout API | M9 |
| HLS-28 | Chưa đăng nhập → redirect login | M9 (+M1) |

---

## BƯỚC 5 — RBT & TEST CASE GENERATION

### Đánh giá Risk Level cho từng Module

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 — NAV-AUTH | Medium | Authentication chuẩn, UI đơn giản; lỗi xảy ra chủ yếu do config route |
| M2 — KPI | **High** | Sai công thức AVG / COUNT → ảnh hưởng KPI hiển thị ra CB PD + báo cáo cấp trên |
| M3 — LIST | **High** | Cột hiển thị & data integrity. Sai field hoặc null handling → hiểu sai nghiệp vụ |
| M4 — FILTER | **High** | BVA date + combination; lỗi off-by-one ngày là rủi ro điển hình; AND logic phải đúng |
| M5 — PAGE | Medium | BR-DATA-07 chuẩn; rủi ro size lớn gây chậm |
| M6 — TIMELINE | Low | Hiển thị read-only, ít rủi ro nghiệp vụ |
| M7 — DATA-AUTH | **High** | Security — lộ lịch sử TVV cho đơn vị khác vi phạm phân quyền dữ liệu |
| M8 — READ-ONLY-AUDIT | Medium | Audit read không chặn được lỗi bảo mật trực tiếp nhưng cần để truy vết |
| M9 — ERROR | Medium | UX — thông báo sai có thể gây hiểu nhầm nhưng không mất dữ liệu |

### Kỹ thuật áp dụng

- **EP (Equivalence Partitioning):** phân loại trạng thái VV (Đang xử lý / Hoàn thành / Huỷ) trong filter
- **BVA (Boundary Value Analysis):** ngày `1900-01-01`, `NOW()`, `NOW()+1`; page = 1, last page, page vượt range; size = 10/20/50/100
- **Decision Table:** kết hợp `tu_ngay × den_ngay × trang_thai_vv` (8 tổ hợp rút gọn)
- **State Transition:** không áp dụng (read-only — không có state change)

---

## BƯỚC 6 — BẢNG TEST CASES CHUẨN (JIRA/EXCEL READY)

> **TC ID format:** `LUATDN5_IV10_TC_XXX`
> **Quy ước Test Data:** chỉ dùng giá trị cụ thể, không placeholder. Mỗi step dùng `<br>` xuống dòng.
> **Pre-condition chung:** Đã có seed data: `TVV-HNI-001` (Phạm Ngọc Bích, `DANG_HOAT_DONG`, thuộc ĐP Hà Nội, có 15 VV trong `LICH_SU_HO_TRO_TVV`), `TVV-HCM-002` (thuộc ĐP TP.HCM, có 5 VV), `TVV-NEW-099` (mới, 0 VV). Tài khoản: `cbnv_hni` (CB NV ĐP Hà Nội), `cbnv_hcm` (CB NV ĐP TP.HCM), `cbpd_hni` (CB PD ĐP Hà Nội), `cbnv_tw` (CB NV cấp Trung ương), `nht_bich` (NHT = TVV-HNI-001), `nht_other` (NHT khác). OTP login = `666666`.

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|------------|---------------|------------|-----------------|----------|-----------|
| LUATDN5_IV10_TC_001 | M1-NAV-AUTH | Medium | CB NV truy cập tab Lịch sử của TVV cùng đơn vị — thành công | `cbnv_hni` đã đăng nhập | 1. Mở SCR-IV-01 `danh-sach.html`<br>2. Click họ tên "Phạm Ngọc Bích" → mở `chi-tiet.html`<br>3. Click tab "Lịch sử" | 1. Danh sách TVV hiển thị<br>2. SCR-IV-03 mở với tab Hồ sơ active<br>3. Tab "Lịch sử" active, hiển thị 3 KPI + bảng VV + timeline + pagination | Critical | User: `cbnv_hni` / OTP `666666`; TVV target: `TVV-HNI-001` |
| LUATDN5_IV10_TC_002 | M1-NAV-AUTH | Medium | User chưa đăng nhập bypass URL tab Lịch sử | Đã logout | 1. Vào URL `/tu-van-vien/TVV-HNI-001#tab-lichsu` không kèm session | 1. Redirect `/login?redirect=...` (BR-AUTH-01) | High | URL trực tiếp không session |
| LUATDN5_IV10_TC_003 | M1-NAV-AUTH | Medium | NHT truy cập tab Lịch sử trên hồ sơ chính mình | `nht_bich` (TK liên kết `TVV-HNI-001`) đăng nhập | 1. Vào "Hồ sơ của tôi" → tab "Lịch sử" | 1. Hiển thị đủ 15 VV của TVV-HNI-001 + KPI | High | User: `nht_bich`; TVV: `TVV-HNI-001` |
| LUATDN5_IV10_TC_004 | M1-NAV-AUTH | Medium | CB PD cùng đơn vị truy cập tab Lịch sử | `cbpd_hni` đăng nhập | 1. Vào chi tiết `TVV-HNI-001`<br>2. Click tab Lịch sử | 1. Hiển thị dữ liệu đầy đủ (CB PD cùng cấp được xem) | High | User: `cbpd_hni`; TVV: `TVV-HNI-001` |
| LUATDN5_IV10_TC_005 | M2-KPI | High | KPI hiển thị đúng với dữ liệu đầy đủ | TVV-HNI-001 có 15 VV (12 HOÀN THÀNH điểm [9.0, 8.5, 9.2, 8.8, 7.5, 9.0, 8.0, 7.8, 9.5, 8.3, 8.6, 8.7]; 3 đang xử lý) | 1. Vào tab Lịch sử (không filter) | 1. KPI "Tổng vụ việc" = 15<br>2. KPI "Hoàn thành" = 12<br>3. KPI "Điểm đánh giá TB" = 8.6 (AVG 12 điểm, làm tròn 1 chữ số thập phân) | Critical | TVV: `TVV-HNI-001` |
| LUATDN5_IV10_TC_006 | M2-KPI | High | KPI edge — TVV chưa có VV nào | TVV-NEW-099 seed mới, 0 bản ghi LICH_SU_HO_TRO_TVV | 1. Vào tab Lịch sử của TVV-NEW-099 | 1. KPI Tổng = 0, Hoàn thành = 0, Điểm TB = "—"<br>2. Bảng empty state "Chưa có vụ việc nào"<br>3. Không có pagination | High | TVV: `TVV-NEW-099` |
| LUATDN5_IV10_TC_007 | M2-KPI | High | KPI edge — tất cả VV đang xử lý, chưa có điểm | TVV-TEST-003 có 4 VV (trạng thái: ĐANG XỬ LÝ × 4, `diem_danh_gia` = NULL) | 1. Vào tab Lịch sử | 1. Tổng = 4, Hoàn thành = 0, Điểm TB = "—" (không có mẫu AVG) | High | TVV: `TVV-TEST-003` |
| LUATDN5_IV10_TC_008 | M2-KPI | High | KPI tính lại khi áp filter khoảng ngày | TVV-HNI-001 có 15 VV, trong đó 5 VV trong Q1/2026 (3 hoàn thành điểm [9.0, 8.5, 9.2]) | 1. Filter `tu_ngay=01/01/2026`, `den_ngay=31/03/2026`<br>2. Nhấn "Tìm kiếm" | 1. Tổng = 5, Hoàn thành = 3, Điểm TB = 8.9 (AVG(9.0,8.5,9.2)) | High | Date range: 01/01/2026 - 31/03/2026 |
| LUATDN5_IV10_TC_009 | M2-KPI | High | KPI tính lại khi filter = 0 kết quả | Filter ngoài range dữ liệu | 1. Filter `tu_ngay=01/01/2030`, `den_ngay=31/12/2030` | 1. Tổng = 0, Hoàn thành = 0, Điểm TB = "—"<br>2. Bảng empty | Medium | Date range tương lai xa |
| LUATDN5_IV10_TC_010 | M3-LIST | High | Hiển thị đủ 8 cột theo spec | TVV-HNI-001 có dữ liệu | 1. Vào tab Lịch sử | 1. Bảng có các cột: Mã vụ việc, Tên vụ việc, Doanh nghiệp, Lĩnh vực, Vai trò, Ngày phân công, Kết quả, Đánh giá<br>2. Giá trị ở dòng 1 khớp DB | Critical | TVV-HNI-001 |
| LUATDN5_IV10_TC_011 | M3-LIST | High | Cột "Mã vụ việc" là hyperlink và click điều hướng | TVV-HNI-001 có VV `VV-HNI-20260215-005` | 1. Vào tab Lịch sử<br>2. Click link "VV-HNI-20260215-005" ở cột Mã VV | 1. Trang mở tab mới hoặc điều hướng đến `vu-viec/chi-tiet.html?id=VV-HNI-20260215-005` | Critical | Mã VV: `VV-HNI-20260215-005` |
| LUATDN5_IV10_TC_012 | M3-LIST | High | Cột Mã VV không là link khi VV bị soft-delete | TVV-HNI-001 có 1 VV `VV-DEL-001` với `is_deleted=1` | 1. Vào tab Lịch sử | 1. Dòng `VV-DEL-001` hiển thị text, KHÔNG là hyperlink (theo A9) | Medium | `VV-DEL-001` |
| LUATDN5_IV10_TC_013 | M3-LIST | High | Cột "Ngày phân công" format dd/mm/yyyy | VV có `ngay_phan_cong = 2026-02-15` | 1. Kiểm tra dòng VV-HNI-20260215-005 | 1. Cột "Ngày phân công" = "15/02/2026" | High | - |
| LUATDN5_IV10_TC_014 | M3-LIST | High | Cột "Kết quả" badge đúng màu theo trạng thái | 3 dòng: Hoàn thành (xanh), Đang xử lý (vàng), Huỷ (xám) | 1. Quan sát 3 dòng tương ứng | 1. Badge "Hoàn thành" = xanh<br>2. Badge "Đang xử lý" = vàng<br>3. Badge "Huỷ" = xám | Medium | - |
| LUATDN5_IV10_TC_015 | M3-LIST | Medium | Cột "Đánh giá" = "—" khi VV chưa hoàn thành | VV đang xử lý | 1. Quan sát cột Đánh giá của VV đang xử lý | 1. Hiển thị "—" thay vì 0 hoặc null | Medium | VV đang xử lý |
| LUATDN5_IV10_TC_016 | M3-LIST | Medium | Cột "Vai trò" hiển thị đúng (TVV / NHT) | TVV-HNI-001 có vai trò TVV ở VV-005 và NHT ở VV-012 | 1. Quan sát 2 dòng | 1. VV-005 hiển thị "Tư vấn viên"<br>2. VV-012 hiển thị "Người hỗ trợ" | Medium | - |
| LUATDN5_IV10_TC_017 | M3-LIST | Medium | Cột "Lĩnh vực" hiển thị nhiều tag với "+N" | VV-MULTI có 5 lĩnh vực: Lao động, Đất đai, Thuế, Doanh nghiệp, Hình sự | 1. Quan sát dòng VV-MULTI<br>2. Hover "+2" | 1. Hiển thị 3 tag đầu + "+2"<br>2. Tooltip/popover liệt kê đầy đủ 5 lĩnh vực (theo A8) | Medium | VV-MULTI |
| LUATDN5_IV10_TC_018 | M3-LIST | High | Sort mặc định `ngay_phan_cong DESC` | TVV-HNI-001 có VV ngày 28/03/2026, 15/02/2026, 10/01/2026, 20/11/2025 | 1. Vào tab Lịch sử | 1. Dòng 1 = VV 28/03/2026, dòng 4 = 20/11/2025 (mới nhất trên đầu — theo A12) | High | - |
| LUATDN5_IV10_TC_019 | M3-LIST | Medium | Click header cột "Ngày phân công" đổi sort ASC | Đang DESC | 1. Click header "Ngày phân công" | 1. Sort chuyển ASC, dòng 1 = VV cũ nhất<br>2. Icon mũi tên đổi chiều | Low | - |
| LUATDN5_IV10_TC_020 | M3-LIST | Medium | Empty state hiển thị đúng | TVV-NEW-099, 0 VV | 1. Vào tab Lịch sử | 1. Bảng không có dòng<br>2. Hiển thị thông điệp "Chưa có vụ việc nào" thân thiện | Medium | TVV-NEW-099 |
| LUATDN5_IV10_TC_021 | M4-FILTER | High | Filter `tu_ngay` đơn thuần (không đến ngày) | TVV-HNI-001, 15 VV từ 2025-06 → 2026-03 | 1. Nhập `tu_ngay=01/02/2026`, bỏ trống đến ngày<br>2. Tìm kiếm | 1. Chỉ hiện VV có `ngay_phan_cong >= 01/02/2026` (6 VV)<br>2. KPI tính lại | High | `tu_ngay=01/02/2026` |
| LUATDN5_IV10_TC_022 | M4-FILTER | High | Filter `den_ngay` đơn thuần | Như trên | 1. Bỏ trống tu_ngay, nhập `den_ngay=31/01/2026`<br>2. Tìm kiếm | 1. Chỉ hiện VV có `ngay_phan_cong <= 31/01/2026` (9 VV) | High | `den_ngay=31/01/2026` |
| LUATDN5_IV10_TC_023 | M4-FILTER | High | Filter khoảng ngày (AND) | Như trên | 1. `tu_ngay=01/01/2026`, `den_ngay=31/03/2026`<br>2. Tìm kiếm | 1. Chỉ hiện VV nằm trong Q1/2026 | High | 01/01/2026 - 31/03/2026 |
| LUATDN5_IV10_TC_024 | M4-FILTER | High | BVA — `tu_ngay = den_ngay` (cùng 1 ngày) | Có VV đúng ngày 15/02/2026 | 1. `tu_ngay=15/02/2026`, `den_ngay=15/02/2026`<br>2. Tìm kiếm | 1. Hiện đúng VV của ngày 15/02/2026 (inclusive 2 đầu) | High | 15/02/2026 - 15/02/2026 |
| LUATDN5_IV10_TC_025 | M4-FILTER | High | BVA — biên trên (off-by-one): `den_ngay = ngay_phan_cong VV` | VV ngày 15/02/2026 | 1. `tu_ngay=01/02/2026`, `den_ngay=15/02/2026`<br>2. Tìm kiếm | 1. VV ngày 15/02/2026 phải có mặt (inclusive end) | High | - |
| LUATDN5_IV10_TC_026 | M4-FILTER | High | BVA — biên dưới (off-by-one): `tu_ngay = ngay_phan_cong VV` | Như trên | 1. `tu_ngay=15/02/2026`, `den_ngay=28/02/2026`<br>2. Tìm kiếm | 1. VV 15/02/2026 phải có mặt (inclusive start) | High | - |
| LUATDN5_IV10_TC_027 | M4-FILTER | High | Validation `tu_ngay > den_ngay` | - | 1. `tu_ngay=31/03/2026`, `den_ngay=01/01/2026`<br>2. Nhấn Tìm kiếm | 1. Cảnh báo inline "Từ ngày phải ≤ Đến ngày"<br>2. Không thực hiện query<br>3. Bảng giữ nguyên | High | Ngày nghịch đảo |
| LUATDN5_IV10_TC_028 | M4-FILTER | Medium | Date sai format (nhập tay) | - | 1. Type `32/13/2026` vào ô tu_ngay | 1. Date picker chặn hoặc field reject + hiển thị lỗi format | Medium | Invalid date |
| LUATDN5_IV10_TC_029 | M4-FILTER | High | Filter trạng thái = "Hoàn thành" (EP) | TVV-HNI-001 có 12 HT + 3 xử lý | 1. Chọn `trang_thai_vv=Hoàn thành` | 1. Chỉ hiện 12 VV HT<br>2. Tất cả cột Kết quả = Hoàn thành<br>3. KPI Tổng=12, HT=12, TB=AVG 12 điểm | High | Status filter |
| LUATDN5_IV10_TC_030 | M4-FILTER | High | Filter trạng thái = "Đang xử lý" (EP) | Như trên | 1. Chọn `trang_thai_vv=Đang xử lý` | 1. Chỉ hiện 3 VV<br>2. Cột Đánh giá = "—"<br>3. KPI: Tổng=3, HT=0, TB="—" | High | - |
| LUATDN5_IV10_TC_031 | M4-FILTER | High | Filter kết hợp date range + status (AND) | - | 1. `tu_ngay=01/01/2026`, `den_ngay=31/03/2026`, `trang_thai=Hoàn thành` | 1. Chỉ VV HT trong Q1/2026 | High | - |
| LUATDN5_IV10_TC_032 | M4-FILTER | Medium | Reset filter đưa về full list | Đang áp 3 filter | 1. Click "↻ Xoá bộ lọc" | 1. Các field clear về rỗng<br>2. Bảng & KPI hiện full 15 VV | Medium | - |
| LUATDN5_IV10_TC_033 | M4-FILTER | Medium | Filter ngày tương lai (không có VV) | - | 1. `tu_ngay=01/01/2030` | 1. Kết quả 0, bảng empty, KPI về 0/0/"—" | Medium | - |
| LUATDN5_IV10_TC_034 | M5-PAGE | Medium | Default page size = 20 | TVV-BIG có 48 VV | 1. Vào tab Lịch sử | 1. Hiển thị 20 dòng<br>2. Select page-size active = 20<br>3. Info "Hiển thị 1-20 / 48" | High | TVV-BIG |
| LUATDN5_IV10_TC_035 | M5-PAGE | Medium | Chuyển trang 2 | TVV-BIG 48 VV | 1. Click nút "2" pagination | 1. Hiển thị VV 21-40<br>2. Info "Hiển thị 21-40 / 48" | High | - |
| LUATDN5_IV10_TC_036 | M5-PAGE | Medium | Trang cuối — nút next disabled | TVV-BIG 48 VV, trang 3 | 1. Click trang 3 | 1. Hiển thị VV 41-48 (8 dòng)<br>2. Nút "›" disabled | Medium | - |
| LUATDN5_IV10_TC_037 | M5-PAGE | Medium | Trang 1 — nút prev disabled | Trang 1 | 1. Quan sát nút "‹" | 1. Disabled | Low | - |
| LUATDN5_IV10_TC_038 | M5-PAGE | Medium | Đổi page size 50 | TVV-BIG 48 VV | 1. Select "50" trong size dropdown | 1. Reload hiển thị 48 dòng trên 1 trang<br>2. Info "Hiển thị 1-48 / 48" | Medium | page size=50 |
| LUATDN5_IV10_TC_039 | M5-PAGE | Medium | Đổi page size 10 | TVV-BIG 48 VV | 1. Select "10" | 1. 10 dòng/trang, tổng 5 trang | Medium | page size=10 |
| LUATDN5_IV10_TC_040 | M5-PAGE | Medium | Tổng < page size → không phân trang | TVV-HCM-002 có 5 VV, size=20 | 1. Vào tab | 1. Hiển thị 5 dòng<br>2. Pagination pages có thể ẩn hoặc chỉ hiện "1"<br>3. Info "Hiển thị 1-5 / 5" | Medium | - |
| LUATDN5_IV10_TC_041 | M6-TIMELINE | Low | Timeline hiển thị event theo thứ tự thời gian giảm dần | TVV-HNI-001 có nhiều event | 1. Vào tab Lịch sử<br>2. Kéo xuống khu vực Timeline | 1. Timeline hiển thị tối đa 50 event<br>2. Thứ tự mới → cũ<br>3. Nhãn: ngày + loại event (Phân công / Hoàn thành / Đánh giá) | Low | - |
| LUATDN5_IV10_TC_042 | M6-TIMELINE | Low | Timeline đồng bộ với filter ngày | Filter Q1/2026 | 1. Áp filter tu/den ngày Q1/2026 | 1. Timeline chỉ còn event thuộc Q1/2026 | Low | - |
| LUATDN5_IV10_TC_043 | M7-DATA-AUTH | High | CB NV ĐP khác bypass URL xem TVV → 403 | `cbnv_hcm` đăng nhập | 1. Mở URL trực tiếp `/tu-van-vien/TVV-HNI-001` | 1. 403 Forbidden hoặc redirect trang "Không có quyền"<br>2. Không lộ data tab Lịch sử | Critical | User: cbnv_hcm → TVV-HNI-001 |
| LUATDN5_IV10_TC_044 | M7-DATA-AUTH | High | NHT bypass URL xem lịch sử TVV khác → 403 | `nht_other` đăng nhập (không phải TVV-HNI-001) | 1. Mở URL `/tu-van-vien/TVV-HNI-001#tab-lichsu` | 1. 403 Forbidden | Critical | - |
| LUATDN5_IV10_TC_045 | M7-DATA-AUTH | High | TW xem được tất cả TVV toàn quốc | `cbnv_tw` đăng nhập | 1. Mở chi tiết TVV-HNI-001<br>2. Mở chi tiết TVV-HCM-002 | 1. Cả 2 đều truy cập được, tab Lịch sử đầy đủ | High | - |
| LUATDN5_IV10_TC_046 | M7-DATA-AUTH | High | CB NV ĐP A gọi API `/api/tvv/{id}/lich-su` của ĐP B | `cbnv_hcm` | 1. cURL GET `/api/tvv/TVV-HNI-001/lich-su` với session cbnv_hcm | 1. HTTP 403 + body `{"error":"FORBIDDEN"}` | Critical | API level bypass |
| LUATDN5_IV10_TC_047 | M8-READ-ONLY-AUDIT | Medium | Tab Lịch sử không có nút C/U/D | - | 1. Vào tab Lịch sử | 1. Không có nút Sửa / Xoá / Thêm / Phân công / Huỷ | High | - |
| LUATDN5_IV10_TC_048 | M8-READ-ONLY-AUDIT | Medium | AUDIT_LOG ghi READ_LICH_SU_TVV | `cbnv_hni` đăng nhập | 1. Vào tab Lịch sử TVV-HNI-001<br>2. Query DB `AUDIT_LOG WHERE action='READ_LICH_SU_TVV'` | 1. Có record mới: `user_id=cbnv_hni, action=READ_LICH_SU_TVV, target=TVV-HNI-001, ts=NOW, immutable` | Medium | - |
| LUATDN5_IV10_TC_049 | M8-READ-ONLY-AUDIT | Medium | Bypass API PUT/DELETE trên resource lịch sử | - | 1. cURL PUT `/api/tvv/TVV-HNI-001/lich-su/1` với body bất kỳ<br>2. cURL DELETE trên cùng URL | 1. 405 Method Not Allowed<br>2. DB không đổi | High | - |
| LUATDN5_IV10_TC_050 | M9-ERROR | Medium | ERR-LS-01 — TVV_id không tồn tại | - | 1. URL `/tu-van-vien/TVV-NOT-EXIST` | 1. Hiển thị lỗi "TVV không tồn tại" (mã ERR-LS-01)<br>2. HTTP 404 | High | TVV-NOT-EXIST |
| LUATDN5_IV10_TC_051 | M9-ERROR | Medium | ERR-LS-01 — TVV bị soft-delete | TVV-DEL-777 có `is_deleted=1` | 1. URL `/tu-van-vien/TVV-DEL-777` | 1. Hiển thị "TVV không tồn tại" (ERR-LS-01, theo A2) | Medium | TVV-DEL-777 |
| LUATDN5_IV10_TC_052 | M9-ERROR | Medium | Timeout API > 30s | Mock API delay 35s | 1. Vào tab Lịch sử | 1. Sau 30s hiển thị "Không thể tải lịch sử. Vui lòng thử lại" + nút Retry<br>2. Click Retry → gọi lại | Medium | Timeout simulation |

---

## TỔNG KẾT

| Chỉ số | Giá trị |
|--------|---------|
| Tổng số test case | **52** |
| Critical | 5 |
| High | 26 |
| Medium | 18 |
| Low | 3 |
| High-Risk modules | M2 (KPI), M3 (LIST), M4 (FILTER), M7 (DATA-AUTH) |
| REQ coverage | 19/19 (100%) |
| HLS coverage | 28/28 (100%) |
| Kỹ thuật áp dụng | EP, BVA, Decision Table (Q&A-driven), Authorization matrix |

**Ambiguities đã giải quyết (bằng assumption):** 12 điểm (Q1–Q12) — đã gắn vào từng TC liên quan. Đề nghị PO/BA xác nhận 5 điểm ưu tiên: **Q1** (filter theo `ngay_phan_cong`), **Q2** (nguồn tính điểm TB), **Q6** (KPI hiển thị "—" khi không có mẫu AVG), **Q9** (Mã VV không link khi VV bị soft-delete), **Q12** (sort default `ngay_phan_cong DESC`).

**Traceability Matrix:** REQ-01 → REQ-19 được phủ bởi các module M1–M9, chi tiết ở Bước 4.

**Khuyến nghị mở rộng (out-of-scope bản này):** performance test khi TVV có > 1.000 VV (volume 10k records/năm trong entity `LICH_SU_HO_TRO_TVV`), test load concurrent 100 CB NV cùng đọc, localization ngày (nếu i18n), accessibility (WCAG 2.1 AA cho bảng).
