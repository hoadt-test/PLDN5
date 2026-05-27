# TEST CASES — FR-IV-09: Đánh giá Tư vấn viên (UC47)

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-IV-09 — Đánh giá TVV (UC47) |
| **Màn hình chính** | SCR-IV-03 — Tab 5 "Đánh giá" (gộp MH-04.6) |
| **URL prototype** | `input/prototype/tu-van-vien/danh-sach.html` · `input/prototype/tu-van-vien/chi-tiet.html` |
| **Actor** | CB Nghiệp vụ (CB NV) · CB Phê duyệt (CB PD) · Doanh nghiệp (DN) |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-20 |
| **Tổng số TC** | 38 |
| **Nguồn yêu cầu** | SRS v3 `srs-fr-04-chuyen-gia-tvv/` (fr-iv-09, entities DANH_GIA_TU_VAN_VIEN, screens SCR-IV-03, business-rules BR-CALC-06/BR-AUTH-01/BR-DATA-05) + prototype tu-van-vien |

> ℹ️ **Nguồn SRS:** NotebookLM auth hết hạn tại thời điểm chạy → fallback sang bản SRS local `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/*.md` (source of truth tương đương). Assumption ghi rõ tại Bước 2.

> ⚠️ **Scope FR-IV-09:** Tạo mới đánh giá TVV (3 tiêu chí × 0-10) + tính điểm TB (BR-CALC-06) + hiển thị tổng hợp tại Tab "Đánh giá". Cross-cutting FR-IV-CROSS-01 (trigger cập nhật `diem_danh_gia_tb` sau mỗi DANH_GIA mới) được cover trực tiếp trong các TC tính toán. Không cover chi tiết các FR khác (FR-IV-05 xem chi tiết / FR-IV-10 lịch sử / FR-IV-06/07 thẩm định-phê duyệt) — chỉ ở mức điều hướng & preconditions.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer chuyên RBT cho hệ thống quản lý Mạng lưới TVV (MLTV). FR-IV-09 quyết định độ tin cậy của xếp hạng TVV trên Cổng PLQG.
- **Bối cảnh:** FR-IV-09 đóng vai trò "Feedback Loop" cho chất lượng dịch vụ TVV. Kết quả đánh giá:
  1. Ghi vào entity `DANH_GIA_TU_VAN_VIEN` (bất biến, không sửa/xóa theo thiết kế current scope).
  2. Trigger `FR-IV-CROSS-01` — tự động tính `diem_danh_gia_tb` của TVV (AVG toàn bộ `diem_tong`).
  3. Điểm TB được hiển thị trên cột "Điểm đánh giá" ở SCR-IV-01, header SCR-IV-03, và (khi TVV công khai) trên Cổng PLQG công khai → **tác động trực tiếp niềm tin DNNVV**.
- **Mục tiêu MVP:**
  1. Form đánh giá trên Tab "Đánh giá" hoạt động đúng: 3 star-rating 0-10 (Chuyên môn / Thái độ / Đúng hạn) + nhận xét tùy chọn.
  2. Điểm tổng `diem_tong = AVG(3 điểm)` tính tự động, chính xác ≤ 1 chữ số thập phân.
  3. Trigger cập nhật `diem_danh_gia_tb` của TVV sau mỗi lần submit (BR-CALC-06).
  4. Validate điểm trong `[0, 10]` — `ERR-DG-01`. TVV tồn tại — `ERR-DG-02`.
  5. Phân quyền: CB NV/CB PD được đánh giá TVV trong phạm vi phân quyền đơn vị; DN được đánh giá TVV đã từng hỗ trợ cho chính DN đó.
  6. Audit log bất biến (BR-DATA-05) ghi mọi lần submit + giá trị `diem_tong` / `nguoi_danh_gia_id`.
  7. Tổng hợp tab Đánh giá: số tổng (8.5/10) + 3 progress bar trung bình theo tiêu chí + danh sách review phân trang.
- **Scope test:** Điều hướng SCR-IV-01 → SCR-IV-03 Tab "Đánh giá" → Hiển thị tổng hợp (điểm + sao + progress) → Form đánh giá mới (3 star-rating + nhận xét + vụ việc liên kết) → Tính `diem_tong` + cập nhật `diem_danh_gia_tb` → Validation 0-10 + required fields → Phân quyền theo role (CB NV / CB PD / DN) + đơn vị → Audit log → Pagination review list → State check (TVV phải `DANG_HOAT_DONG`) → Vụ việc liên kết (chỉ VV có TVV tham gia).

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | CB NV từ SCR-IV-01 click họ tên TVV → SCR-IV-03 → chọn tab "Đánh giá" → xem điểm tổng (8.5/10) + 3 progress bar (Chuyên môn/Thái độ/Đúng hạn) + danh sách review |
| **Happy Path 2** | CB NV nhập form: chọn vụ việc (optional) + 3 star-rating (9 / 9 / 8) + nhận xét (500 ký tự) → "Gửi đánh giá" → `diem_tong=8.7` auto-AVG, DANH_GIA được lưu, TVV `diem_danh_gia_tb` update theo trigger |
| **Happy Path 3** | CB PD đánh giá TVV đã duyệt của cùng cấp → lưu thành công, audit ghi `nguoi_danh_gia_id = CB PD` |
| **Happy Path 4** | DN đánh giá TVV đã hỗ trợ vụ việc của mình → lưu thành công, vụ việc được gắn mặc định từ context |
| **Happy Path 5** | Nhiều người đánh giá cùng 1 TVV (N lần) → cột điểm TB hiển thị AVG + số đánh giá `(N)` + list phân trang 10/trang |
| **Happy Path 6** | Submit không điền `nhan_xet` (optional) + không chọn `vu_viec_id` (optional) → vẫn lưu thành công (chỉ 3 điểm là bắt buộc) |
| **Alternate Path 1** | Chấm điểm thập phân: nhập `8.5` cho Chuyên môn → hợp lệ, hiển thị đúng `8.5/10` |
| **Alternate Path 2** | Điểm biên `0` và `10` — cả 2 đều hợp lệ |
| **Alternate Path 3** | Pagination tab Đánh giá: >10 review → phân trang 10/trang, nút Prev/Next hoạt động |
| **Alternate Path 4** | 3 progress bar cập nhật real-time theo % điểm TB (Chuyên môn 88% → bar xanh 88%) |
| **Alternate Path 5** | TVV chưa có đánh giá nào → hiển thị "—" ở cột điểm + message "Chưa có đánh giá" + 3 progress bar = 0% |
| **Alternate Path 6** | Form `vu_viec_id` search/select từ danh sách VV mà TVV đã tham gia hỗ trợ (không hiển thị VV của TVV khác) |
| **Exception Path 1** | Điểm ngoài `[0, 10]` (ví dụ `11`, `-1`, `15`) → `ERR-DG-01` "Điểm đánh giá phải từ 0 đến 10", không lưu |
| **Exception Path 2** | Điểm không phải số (ký tự, trống) → client-side block submit + message "Điểm là bắt buộc" |
| **Exception Path 3** | `tvv_id` không tồn tại (URL hack hoặc TVV bị xóa mềm) → `ERR-DG-02` "TVV không tồn tại" |
| **Exception Path 4** | DN cố đánh giá TVV chưa từng hỗ trợ → block + message "Bạn chưa có vụ việc với TVV này" |
| **Exception Path 5** | TVV ở trạng thái `TU_CHOI`/`VO_HIEU_HOA` → nút "Gửi đánh giá" bị ẩn hoặc disabled |
| **Exception Path 6** | Nhận xét vượt 5000 ký tự → client-side counter block + message "Nhận xét tối đa 5000 ký tự" |
| **Exception Path 7** | Mất kết nối khi submit → hiển thị toast lỗi + giữ nguyên form data để user retry |
| **Exception Path 8** | Race: 2 người submit cùng lúc → cả 2 đánh giá được lưu, trigger tính AVG đồng thời → điểm TB cuối cùng chính xác (không mất update) |

### Ambiguities & Assumptions

| # | Ambiguity / Câu hỏi (Q) | Assumption dùng để sinh TC |
|---|------------------------|---------------------------|
| **Q1** | Điểm cho phép thập phân hay chỉ số nguyên? Prototype hiển thị `8.5` nhưng SRS chỉ nói `0-10`. | **A1:** Chấp nhận `0-10` với tối đa 1 chữ số thập phân (bước 0.1). Lý do: prototype và điểm TB hiện `8.5`. |
| **Q2** | Max ký tự `nhan_xet`? SRS ghi "text (long)" không giới hạn; form mô tả MH-04.6 ghi max 5000. | **A2:** Max 5000 ký tự (theo spec màn hình FR-IV-06 tab Đánh giá). |
| **Q3** | TVV phải ở trạng thái nào mới được đánh giá? | **A3:** Chỉ `DANG_HOAT_DONG` — DN/CB chỉ có thể đánh giá TVV đang hoạt động. `TAM_DUNG` cho phép xem nhưng ẩn form. `VO_HIEU_HOA` / `TU_CHOI` cấm cả xem lẫn đánh giá. |
| **Q4** | 1 người có được đánh giá nhiều lần cho cùng 1 TVV không? | **A4:** Có thể đánh giá nhiều lần nhưng mỗi lần phải gắn với 1 vụ việc khác nhau (hoặc không gắn VV — cho CB NV đánh giá general). DN bắt buộc gắn VV và 1 DN/1 VV/1 TVV = 1 đánh giá duy nhất. |
| **Q5** | DN có cần xác thực từng đánh giá không? | **A5:** DN chỉ đánh giá được TVV đã từng hỗ trợ (dựa vào `LICH_SU_HO_TRO_TVV` / `VU_VIEC`). Vụ việc phải đã `HOAN_THANH`. |
| **Q6** | Sửa/xóa đánh giá có được phép? | **A6:** KHÔNG sửa/xóa trong scope FR-IV-09 (immutable). Nếu DN muốn phản ánh sai → workflow khác (không thuộc FR này). |
| **Q7** | Điểm TB TVV tính theo `diem_tong` hay AVG của từng tiêu chí? | **A7:** Theo BR-CALC-06 — `diem_danh_gia_tb = AVG(diem_tong)` của tất cả DANH_GIA_TVV (đã xóa mềm loại trừ nếu có). |
| **Q8** | Phân quyền đơn vị — CB ĐP có đánh giá TVV của ĐP khác được không? | **A8:** Theo BR-AUTH-08 — chỉ đánh giá TVV cùng đơn vị hoặc ngang/dưới cấp. CB TW thấy toàn bộ. |
| **Q9** | 3 progress bar ở tab Đánh giá tính theo đâu? | **A9:** AVG riêng từng tiêu chí (Chuyên môn = AVG(`diem_chuyen_mon`), tương tự Thái độ, Đúng hạn). Không phải phần trăm của `diem_tong`. |
| **Q10** | `vu_viec_id` bắt buộc cho DN hay optional cho mọi role? | **A10:** Optional cho CB NV/CB PD; bắt buộc cho DN (để xác thực có quyền đánh giá). |

---

## BƯỚC 3 — DECOMPOSITION (Phân rã hệ thống)

| # | Module / Sub-module | Mô tả chức năng | Dependencies |
|---|--------------------|------------------|--------------|
| **M1** | **Điều hướng & Tab "Đánh giá"** | Click tab "Đánh giá" trên SCR-IV-03 → render nội dung tab: điểm tổng hợp + 3 progress bar + list review + form đánh giá mới | Phụ thuộc SCR-IV-01, FR-IV-05 (xem chi tiết) |
| **M2** | **Hiển thị tổng hợp (Score Summary)** | Điểm tổng (số lớn `8.5/10`), sao ⭐ × 5, `(N đánh giá)`, 3 progress bar (Chuyên môn / Thái độ / Đúng hạn) với % tương ứng | Phụ thuộc trigger FR-IV-CROSS-01, Entity DANH_GIA_TU_VAN_VIEN (read) |
| **M3** | **Danh sách đánh giá (Review List)** | List các DANH_GIA: tên người đánh giá + tên VV (link) + ngày + 3 điểm thành phần + nhận xét. Phân trang 10/trang | Entity DANH_GIA_TU_VAN_VIEN + TAI_KHOAN + VU_VIEC (JOIN) |
| **M4** | **Form Nhập Đánh giá** | Chọn TVV (auto-fill từ context) + chọn VV liên kết (optional/cond) + 3 star-rating 0-10 + nhận xét (≤5000) + "Gửi đánh giá" | Entity VU_VIEC, LICH_SU_HO_TRO_TVV |
| **M5** | **Xử lý tính toán & Persistence** | Tính `diem_tong = AVG(3 điểm)`, INSERT DANH_GIA_TU_VAN_VIEN, trigger FR-IV-CROSS-01 cập nhật `TU_VAN_VIEN.diem_danh_gia_tb`, cập nhật counter `so_luong_danh_gia` | Entity TU_VAN_VIEN (update), AUDIT_LOG |
| **M6** | **Validation** | 3 điểm ∈ [0,10] + required + định dạng số. TVV tồn tại + state = `DANG_HOAT_DONG`. Nhận xét ≤ 5000. VV bắt buộc nếu DN | ERR-DG-01, ERR-DG-02 |
| **M7** | **Phân quyền & Security** | CB NV/PD: BR-AUTH-08 đơn vị. DN: chỉ TVV đã hỗ trợ VV của mình + VV phải `HOAN_THANH`. Immutable sau submit | BR-AUTH-01, BR-AUTH-08 |
| **M8** | **Audit Log & Cross-cutting** | Ghi AUDIT_LOG bất biến: người đánh giá, TVV, VV, 3 điểm, `diem_tong`, timestamp. Trigger đồng bộ cổng PLQG (nếu TVV đã công khai) | BR-DATA-05, FR-IV-CROSS-01 |

---

## BƯỚC 4 — TRACEABILITY MATRIX & HIGH-LEVEL SCENARIOS

### Traceability REQ ↔ Module ↔ TC

| REQ ID | Module | Nguồn | High-Level Scenario | TC liên quan |
|--------|--------|-------|---------------------|--------------|
| REQ-09-01 | M1 | FR-IV-09 + SCR-IV-03 | Điều hướng tới tab Đánh giá thành công | TC01, TC02 |
| REQ-09-02 | M2 | FR-IV-09 Output + SCR-IV-03 row 21 | Hiển thị điểm tổng hợp + số đánh giá + sao | TC03, TC04, TC05 |
| REQ-09-03 | M2 | FR-IV-09 Output #3 + prototype progress bar | 3 progress bar AVG theo từng tiêu chí | TC06, TC07 |
| REQ-09-04 | M3 | Prototype + SCR-IV-03 row 20 | Danh sách đánh giá hiển thị đầy đủ | TC08, TC09, TC10 |
| REQ-09-05 | M3 | BR-DATA-07 | Pagination review list 10/trang | TC11 |
| REQ-09-06 | M4 | FR-IV-09 Input #3/#4/#5 | Form nhập 3 star-rating | TC12, TC13 |
| REQ-09-07 | M4 | FR-IV-09 Input #2 + A5 | Chọn vụ việc liên kết (cond) | TC14, TC15 |
| REQ-09-08 | M4 | FR-IV-09 Input #7 + A2 | Nhận xét ≤ 5000 ký tự | TC16, TC17 |
| REQ-09-09 | M5 | FR-IV-09 Processing #3 | Tính `diem_tong = AVG(3 điểm)` | TC18, TC19, TC20 |
| REQ-09-10 | M5 | FR-IV-09 Processing #5 + BR-CALC-06 | Cập nhật `diem_danh_gia_tb` sau submit | TC21, TC22 |
| REQ-09-11 | M6 | FR-IV-09 ERR-DG-01 | Validate điểm [0, 10] | TC23, TC24, TC25, TC26, TC27 |
| REQ-09-12 | M6 | FR-IV-09 ERR-DG-02 | TVV không tồn tại | TC28 |
| REQ-09-13 | M6 | A3 | TVV state phải `DANG_HOAT_DONG` | TC29, TC30 |
| REQ-09-14 | M7 | BR-AUTH-08 + A8 | Phân quyền đơn vị CB NV/PD | TC31, TC32 |
| REQ-09-15 | M7 | A5 + A10 | DN chỉ đánh giá TVV đã hỗ trợ VV hoàn thành | TC33, TC34 |
| REQ-09-16 | M7 | A6 | Immutable — không có action sửa/xóa | TC35 |
| REQ-09-17 | M8 | BR-DATA-05 | Audit log ghi đầy đủ | TC36 |
| REQ-09-18 | M5 | A4 | DN 1 VV 1 TVV = 1 đánh giá duy nhất | TC37 |
| REQ-09-19 | M5 | Exception Path 8 | Race condition submit đồng thời | TC38 |

### Gap Analysis (bổ sung ngoài SRS thuần túy)

- **G1** — Không có yêu cầu chi tiết về lỗi mạng/timeout trong SRS → bổ sung edge case network (TC không có, xem xét bổ sung ở FULL regression).
- **G2** — SRS không quy định nếu TVV đã bị xóa mềm (`is_deleted=1`) thì điểm TB tính thế nào → giả định loại trừ, cần verify sau bằng TC38 (cross-check).
- **G3** — Cross-cutting với FR-IV-08 (Cổng PLQG): khi `diem_danh_gia_tb` thay đổi, có đồng bộ realtime lên Cổng không? → Ngoài scope FR-IV-09, nhưng TC36 ghi nhận audit để truy vết.

---

## BƯỚC 5 — RBT & TEST CASE GENERATION

### Đánh giá Risk Level từng Module

| Module | Risk Level | Lý do |
|--------|------------|-------|
| M1 — Điều hướng | **Low** | Chỉ là điều hướng UI, lỗi không ảnh hưởng dữ liệu |
| M2 — Hiển thị tổng hợp | **Medium** | Số hiển thị là kết quả AVG; sai → ảnh hưởng niềm tin DN trên Cổng PLQG |
| M3 — Danh sách đánh giá | **Medium** | Rò rỉ dữ liệu cross-đơn vị nếu sai filter |
| M4 — Form nhập | **High** | Là điểm đầu vào chính; xấu data vào → hỏng xếp hạng TVV toàn hệ thống |
| M5 — Xử lý tính toán | **High** | Công thức AVG sai → chỉ số TVV toàn bộ sai lệch; bug khó phát hiện muộn |
| M6 — Validation | **High** | Bypass validation → data xấu xâm nhập DB, impact dài hạn |
| M7 — Phân quyền | **High** | Security; DN đánh giá TVV không liên quan = vấn đề pháp lý/NĐ77 |
| M8 — Audit log | **Medium** | Compliance / forensics |

### Test Cases chi tiết

**Techniques áp dụng:**
- `EP` — Equivalence Partitioning (phân vùng điểm hợp lệ/không hợp lệ)
- `BVA` — Boundary Value Analysis (0, 0.1, 9.9, 10, 10.1, -0.1)
- `DT` — Decision Table (role × state × action)
- `ST` — State Transition (TVV state → khả năng đánh giá)

---

#### 🟢 Module M1 — Điều hướng & Tab "Đánh giá" (Low Risk)

**TC01** — Điều hướng SCR-IV-01 → SCR-IV-03 → Tab Đánh giá
- **Pre:** CB NV ĐP (Hà Nội) đăng nhập, TVV `TVV-HNI-001 / Phạm Ngọc Bích` state `DANG_HOAT_DONG`
- **Steps:** (1) Vào `/tu-van-vien/danh-sach.html` (2) Click tên `Phạm Ngọc Bích` ở cột Họ tên (3) Tại SCR-IV-03, click tab `Đánh giá`
- **Expected:** (1) Router chuyển sang `chi-tiet.html?id=TVV-HNI-001` (2) Tab `Đánh giá` active, các tab khác inactive (3) Nội dung tab render: score summary + progress bar + list + form
- **Data:** TVV `TVV-HNI-001`; User `cbnv.hni01`

**TC02** — Điều hướng từ kết quả tìm kiếm SCR-IV-01 → Tab Đánh giá
- **Pre:** Có ≥ 20 TVV trên bảng danh sách
- **Steps:** (1) Nhập từ khóa `Phạm Ngọc Bích` ở filter → Enter (2) Click tên ở kết quả (3) Tại SCR-IV-03 click tab `Đánh giá` có count `(32)`
- **Expected:** (1) Tab hiển thị `Đánh giá` với count badge = số lượng đánh giá hiện tại (2) Nội dung load trong <2s
- **Data:** Filter `Phạm Ngọc Bích`

---

#### 🟡 Module M2 — Hiển thị tổng hợp (Medium Risk)

**TC03** — Hiển thị điểm tổng hợp khi có ≥ 1 đánh giá
- **Pre:** TVV đã có 32 đánh giá với `diem_danh_gia_tb = 8.5`
- **Steps:** (1) Vào tab Đánh giá
- **Expected:** (1) Số lớn `8.5` + subtext `/ 10 điểm` (2) 5 sao ⭐⭐⭐⭐⭐ (3) `(32 đánh giá)` (4) 3 progress bar: Chuyên môn `8.8/10` (88%), Thái độ `9.0/10` (90%), Đúng hạn `7.8/10` (78%)
- **Data:** Như Pre

**TC04** — Hiển thị khi TVV chưa có đánh giá nào
- **Pre:** TVV `TVV-HNI-099` state `DANG_HOAT_DONG`, `diem_danh_gia_tb = NULL`
- **Steps:** (1) Vào tab Đánh giá
- **Expected:** (1) Hiển thị `—` thay cho số điểm (2) Text `Chưa có đánh giá` (3) 3 progress bar = 0% (4) List rỗng `Chưa có đánh giá nào`
- **Data:** TVV mới `DANG_HOAT_DONG` 0 đánh giá

**TC05** — Hiển thị chính xác sao theo điểm (BVA)
- **Pre:** 4 TVV khác nhau với `diem_danh_gia_tb` = 0, 2.0, 5.5, 8.0, 10.0
- **Steps:** Xem tab Đánh giá của từng TVV
- **Expected:** Số sao map: 0 → ☆☆☆☆☆ (0/5) · 2.0 → ⭐☆☆☆☆ (1/5) · 5.5 → ⭐⭐⭐☆☆ (2.75→3/5) · 8.0 → ⭐⭐⭐⭐☆ (4/5) · 10.0 → ⭐⭐⭐⭐⭐ (5/5)
- **Data:** 5 TVV với điểm tương ứng

**TC06** — Progress bar màu theo ngưỡng
- **Pre:** Điểm các tiêu chí: Chuyên môn 8.8 (≥8), Thái độ 9.0 (≥8), Đúng hạn 7.8 (6-8)
- **Steps:** Xem progress bar tab Đánh giá
- **Expected:** Chuyên môn/Thái độ = bar xanh (primary/success color); Đúng hạn = bar vàng (warning color). Width %: 88%, 90%, 78%
- **Data:** Như Pre

**TC07** — AVG progress bar update sau khi có đánh giá mới (cross-check FR-IV-CROSS-01)
- **Pre:** TVV có 1 đánh giá `8/8/8` (Chuyên môn/Thái độ/Đúng hạn)
- **Steps:** (1) Note bar hiện tại: 80%/80%/80% (2) Submit đánh giá mới `10/10/10` (3) Reload tab Đánh giá
- **Expected:** (1) Số lượng đánh giá = 2 (2) Chuyên môn bar = 90% (AVG(8,10)=9) tương tự 2 bar khác (3) `diem_danh_gia_tb = 9.0`
- **Data:** User CB NV, 2 đánh giá

---

#### 🟡 Module M3 — Danh sách đánh giá (Medium Risk)

**TC08** — Hiển thị thông tin 1 dòng đánh giá
- **Pre:** TVV có đánh giá từ `Công ty Đại Phát` cho VV `VV-HNI-20260215-005` ngày 20/03/2026 điểm 9.0 nhận xét 80 ký tự
- **Steps:** (1) Vào tab Đánh giá → scroll list
- **Expected:** Row hiển thị: (1) Tên DN `Công ty Đại Phát` bold (2) Mã VV `VV-HNI-20260215-005` link (3) Ngày `20/03/2026` (4) Điểm tổng `9.0` ở phải (5) Nhận xét bên dưới
- **Data:** 1 review hoàn chỉnh

**TC09** — Click link VV trong review → điều hướng
- **Pre:** Review có `vu_viec_id`
- **Steps:** (1) Click mã VV trong review
- **Expected:** Router → `/vu-viec/chi-tiet.html?id=VV-HNI-20260215-005`
- **Data:** Review TC08

**TC10** — Review không có VV liên kết (CB NV đánh giá general)
- **Pre:** Đánh giá của CB NV không gắn VV
- **Steps:** Xem row
- **Expected:** Cột VV hiển thị `—` hoặc ẩn cột VV; không có link
- **Data:** Đánh giá `vu_viec_id = NULL`

**TC11** — Pagination review list 10/trang
- **Pre:** TVV có 32 đánh giá
- **Steps:** (1) Vào tab Đánh giá (2) Xem pagination bar (3) Click trang 2 (4) Click trang 4
- **Expected:** (1) Hiển thị `1-10 / 32` đánh giá, 4 trang (2) Trang 2 hiển thị review 11-20 (3) Trang 4 hiển thị review 31-32 + nút `›` disabled
- **Data:** 32 review

---

#### 🔴 Module M4 — Form Nhập Đánh giá (High Risk)

**TC12** — Submit form đầy đủ thành công (Happy Path)
- **Pre:** CB NV `cbnv.hni01`, TVV `TVV-HNI-001` state `DANG_HOAT_DONG`, có VV `VV-HNI-20260328-012`
- **Steps:** (1) Vào tab Đánh giá → cuộn tới form (2) Chọn VV `VV-HNI-20260328-012` ở dropdown (3) Click 9 sao cho "Chuyên môn" (4) Click 8 sao cho "Thái độ" (5) Click 8 sao cho "Đúng hạn" (6) Nhập nhận xét `Tư vấn chuyên nghiệp, giải quyết nhanh.` (7) Click `Gửi đánh giá`
- **Expected:** (1) `diem_tong` hiển thị auto `8.3` (AVG 9+8+8 = 8.33, làm tròn 8.3) (2) Toast `Đã gửi đánh giá thành công` (3) Form reset (4) Review mới xuất hiện đầu list (5) Số lượng đánh giá tăng +1 (6) `TU_VAN_VIEN.diem_danh_gia_tb` cập nhật
- **Data:** Như Pre

**TC13** — Star rating click từng ngôi sao (Interaction)
- **Pre:** Form trống
- **Steps:** (1) Click sao thứ 5 ở Chuyên môn (2) Click sao thứ 10 (3) Click sao thứ 1
- **Expected:** (1) 5 sao đầu vàng, điểm hiện `5` (2) 10 sao vàng, điểm `10` (3) 1 sao vàng, điểm `1` (4) Hover sao hiển thị số điểm (tooltip)
- **Data:** Star widget

**TC14** — Chọn vụ việc từ dropdown — chỉ VV của TVV
- **Pre:** TVV `TVV-HNI-001` có 3 VV (`VV-005`, `VV-012`, `VV-003`). TVV khác `TVV-HNI-002` có VV `VV-999`
- **Steps:** (1) Ở form đánh giá cho TVV-001, click dropdown VV (2) Tìm `VV-999`
- **Expected:** (1) Dropdown chỉ hiện 3 VV của TVV-001 (2) `VV-999` không xuất hiện trong list/search
- **Data:** 4 VV

**TC15** — Submit không chọn VV (CB NV optional)
- **Pre:** CB NV, TVV `TVV-HNI-001`
- **Steps:** (1) Bỏ trống `vu_viec_id` (2) Nhập đủ 3 điểm `9/9/9` (3) Submit
- **Expected:** (1) Lưu thành công (2) Review trong list hiển thị `—` ở cột VV (3) `vu_viec_id = NULL` trong DB
- **Data:** User CB NV

**TC16** — Nhận xét boundary 5000 ký tự (BVA)
- **Pre:** Form
- **Steps:** (1) Paste đúng 5000 ký tự vào nhận xét (2) Submit
- **Expected:** (1) Character counter hiển thị `5000 / 5000` (2) Submit thành công (3) Nhận xét lưu đầy đủ 5000 ký tự
- **Data:** String 5000 ký tự random

**TC17** — Nhận xét vượt 5000 ký tự (BVA + Negative)
- **Pre:** Form
- **Steps:** (1) Paste 5001 ký tự (2) Submit
- **Expected:** (1) Input bị chặn tại 5000 hoặc (2) Submit báo lỗi `Nhận xét tối đa 5000 ký tự` (3) Không lưu
- **Data:** String 5001 ký tự

---

#### 🔴 Module M5 — Xử lý tính toán & Persistence (High Risk)

**TC18** — Tính `diem_tong` = AVG chính xác số nguyên
- **Pre:** Form
- **Steps:** Nhập 3 điểm `9/8/7`
- **Expected:** `diem_tong` hiển thị real-time `8.0` (AVG = 24/3 = 8.0); DB lưu `8.0`
- **Data:** 9,8,7

**TC19** — Tính `diem_tong` = AVG số thập phân (BVA)
- **Pre:** Form chấp nhận thập phân
- **Steps:** Nhập `8.5 / 9.0 / 7.5` → Submit
- **Expected:** `diem_tong = 8.3` (AVG = 25/3 = 8.3333 → làm tròn 1 chữ số thập phân = 8.3)
- **Data:** 8.5, 9.0, 7.5

**TC20** — Tính `diem_tong` biên (BVA)
- **Pre:** Form
- **Steps:** Test 4 trường hợp: (a) 0/0/0 (b) 10/10/10 (c) 0/10/5 (d) 10/0/0
- **Expected:** (a) `diem_tong = 0.0` (b) `10.0` (c) `5.0` (d) `3.3`
- **Data:** 4 bộ điểm

**TC21** — Cập nhật `diem_danh_gia_tb` TVV sau submit (BR-CALC-06)
- **Pre:** TVV `TVV-HNI-001` có 2 đánh giá `diem_tong = 8.0` và `9.0` → `diem_danh_gia_tb = 8.5`
- **Steps:** (1) Submit đánh giá mới `diem_tong = 7.0` (2) Quay lại SCR-IV-01 xem cột Điểm
- **Expected:** (1) `diem_danh_gia_tb` = AVG(8, 9, 7) = 8.0 (2) Cột Điểm hiển thị `8.0` (3) Header SCR-IV-03 cũng hiển thị `8.0/10 (3 đánh giá)`
- **Data:** 3 đánh giá

**TC22** — Counter `so_luong_danh_gia` tăng +1 sau submit
- **Pre:** TVV có 32 đánh giá, header `(32 đánh giá)`
- **Steps:** (1) Submit đánh giá mới (2) Refresh header SCR-IV-03
- **Expected:** Header hiển thị `(33 đánh giá)`; cột `so_luong_danh_gia` trong DB = 33
- **Data:** 32 → 33

---

#### 🔴 Module M6 — Validation (High Risk)

**TC23** — Điểm biên dưới hợp lệ `0` (BVA)
- **Pre:** Form
- **Steps:** Nhập 0/0/0 → Submit
- **Expected:** Lưu thành công, `diem_tong = 0.0`
- **Data:** 0/0/0

**TC24** — Điểm biên trên hợp lệ `10` (BVA)
- **Pre:** Form
- **Steps:** Nhập 10/10/10 → Submit
- **Expected:** Lưu thành công, `diem_tong = 10.0`
- **Data:** 10/10/10

**TC25** — Điểm vượt trên (`10.1`, `11`) (BVA + Negative)
- **Pre:** Form
- **Steps:** (a) Nhập 10.1 / 9 / 9 (b) Nhập 11 / 9 / 9
- **Expected:** Cả 2 trường hợp: (1) `ERR-DG-01` "Điểm đánh giá phải từ 0 đến 10" (2) Submit bị chặn (3) Không có record DB
- **Data:** 10.1, 11

**TC26** — Điểm âm (`-0.1`, `-5`) (BVA + Negative)
- **Pre:** Form
- **Steps:** (a) Nhập -0.1 / 9 / 9 (b) Nhập -5 / 9 / 9
- **Expected:** Cả 2: `ERR-DG-01`, submit chặn
- **Data:** -0.1, -5

**TC27** — Điểm trống/không phải số (EP Negative)
- **Pre:** Form
- **Steps:** (a) Để trống Chuyên môn, nhập 9/9 ở 2 tiêu chí còn lại (b) Nhập `abc` / 9 / 9
- **Expected:** (a) Validation message `Điểm Chuyên môn là bắt buộc`, nút `Gửi đánh giá` disable (b) Input không chấp nhận chữ (type=number filter) hoặc submit lỗi `Điểm phải là số`
- **Data:** empty, "abc"

**TC28** — TVV không tồn tại (`ERR-DG-02`)
- **Pre:** User
- **Steps:** (1) Sửa URL `chi-tiet.html?id=TVV-INVALID-999` → (2) Cố gắng submit form đánh giá (nếu render)
- **Expected:** (1) Trang hiển thị thông báo `Hồ sơ TVV không tồn tại` (tương tự ERR-HS-01) hoặc (2) Submit API trả lỗi `ERR-DG-02 TVV không tồn tại`
- **Data:** TVV ID fake

**TC29** — TVV state `TAM_DUNG` — ẩn form
- **Pre:** TVV `TVV-HNI-050` state `TAM_DUNG`
- **Steps:** Vào SCR-IV-03 → tab Đánh giá
- **Expected:** (1) Score summary + list review hiển thị (read) (2) Form nhập đánh giá mới bị ẩn HOẶC disabled (3) Message `TVV đang tạm dừng — chưa thể đánh giá`
- **Data:** TVV TAM_DUNG

**TC30** — TVV state `VO_HIEU_HOA` / `TU_CHOI` — cấm toàn bộ (ST)
- **Pre:** TVV state `VO_HIEU_HOA`
- **Steps:** Vào tab Đánh giá
- **Expected:** Tab hiển thị history read-only; form ẩn hoàn toàn; không thể submit dù bypass API
- **Data:** TVV VO_HIEU_HOA

---

#### 🔴 Module M7 — Phân quyền & Security (High Risk)

**TC31** — CB NV ĐP chỉ đánh giá TVV cùng đơn vị (BR-AUTH-08)
- **Pre:** CB NV `cbnv.hni01` (Hà Nội), TVV `TVV-HCM-001` thuộc TP.HCM
- **Steps:** (1) Navigate trực tiếp `/tu-van-vien/chi-tiet.html?id=TVV-HCM-001` (2) Vào tab Đánh giá (3) Cố gắng submit
- **Expected:** (1) Trang hiển thị `Bạn không có quyền xem hồ sơ này` HOẶC (2) Form ẩn (3) Nếu bypass API → lỗi 403 Forbidden
- **Data:** Cross-đơn vị

**TC32** — CB TW đánh giá TVV của ĐP thành công
- **Pre:** CB NV TW `cbnv.tw01`, TVV `TVV-DNG-005` Đà Nẵng
- **Steps:** Vào tab Đánh giá của TVV DNG-005 → submit
- **Expected:** Lưu thành công; audit log ghi `nguoi_danh_gia_id = cbnv.tw01`
- **Data:** User cấp TW

**TC33** — DN đánh giá TVV đã hỗ trợ VV `HOAN_THANH` của mình
- **Pre:** DN `dn_daiphat`, VV `VV-HNI-20260215-005` state `HOAN_THANH` có TVV `TVV-HNI-001`
- **Steps:** (1) Đăng nhập DN (2) Vào Cổng DN → "Vụ việc của tôi" → VV-005 → click tên TVV (3) Submit đánh giá
- **Expected:** (1) Form auto-fill `vu_viec_id = VV-HNI-20260215-005` (2) Field VV readonly (không đổi được) (3) Lưu thành công
- **Data:** DN + VV hoàn thành

**TC34** — DN cố đánh giá TVV chưa có VV với mình (Security Negative)
- **Pre:** DN `dn_daiphat` chưa có VV nào với TVV `TVV-HCM-012`
- **Steps:** (1) Bypass URL trực tiếp form đánh giá TVV-HCM-012 (2) Submit API
- **Expected:** API trả lỗi 403 `Bạn chưa có vụ việc với TVV này`; không ghi record
- **Data:** DN không có lịch sử với TVV

**TC35** — Không có action "Sửa" / "Xóa" đánh giá (Immutable, A6)
- **Pre:** DN đã submit 1 review
- **Steps:** (1) Xem lại review đã submit của mình
- **Expected:** Không có nút Sửa / Xóa trên review. DB không có trigger update/delete khả dụng từ UI
- **Data:** Review của chính DN

---

#### 🟡 Module M8 — Audit Log & Cross-cutting (Medium Risk)

**TC36** — Audit log ghi đầy đủ sau submit (BR-DATA-05)
- **Pre:** CB NV submit đánh giá thành công
- **Steps:** (1) Submit đánh giá `9/8/8` cho TVV-HNI-001 gắn VV-012 (2) Truy vấn AUDIT_LOG (role QTHT)
- **Expected:** 1 bản ghi AUDIT_LOG: `action='INSERT_DANH_GIA_TVV'`, `entity_id=<id DG>`, `actor_id=cbnv.hni01`, `metadata={tvv_id, vu_viec_id, diem_chuyen_mon:9, diem_thai_do:8, diem_thoi_gian:8, diem_tong:8.3}`, `timestamp` chính xác, `is_deleted=0` (bất biến)
- **Data:** Review + audit check

---

#### 🔴 Module M5/M7 — Edge Cases & Cross-cutting (High Risk)

**TC37** — DN 1 VV 1 TVV = 1 đánh giá duy nhất (A4)
- **Pre:** DN `dn_daiphat` đã đánh giá TVV-HNI-001 cho VV-005 ngày 20/03/2026
- **Steps:** (1) DN cố gắng đánh giá lại TVV-HNI-001 cho cùng VV-005 → submit
- **Expected:** Lỗi `Bạn đã đánh giá TVV cho vụ việc này` (409 Conflict); không có record mới
- **Data:** Duplicate review attempt

**TC38** — Race condition — 2 user submit đồng thời (Concurrency)
- **Pre:** TVV có `diem_danh_gia_tb = 8.0` từ 2 đánh giá. User1 = CB NV, User2 = DN
- **Steps:** (1) Cả User1 và User2 nhấn `Gửi đánh giá` gần như cùng lúc (±100ms), điểm lần lượt `10/10/10` và `6/6/6` (2) Check `diem_danh_gia_tb` sau 5s
- **Expected:** (1) Cả 2 record DANH_GIA được lưu (không mất update) (2) `diem_danh_gia_tb = AVG(8.0, 8.0, 10.0, 6.0) = 8.0` (3) `so_luong_danh_gia = 4` (4) Không có deadlock, không có stale data
- **Data:** 2 user submit đồng thời

---

## BƯỚC 6 — TEMPLATE MAPPING (Bảng Markdown chuẩn)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------------|------------|---------------|------------|-----------------|----------|-----------|
| LDN_FR-IV-09_TC_01 | M1 Điều hướng | Low | Điều hướng SCR-IV-01 → Tab Đánh giá | CB NV ĐP HN, TVV DANG_HOAT_DONG | 1. Vào `/tu-van-vien/danh-sach.html`<br>2. Click tên `Phạm Ngọc Bích`<br>3. Tại SCR-IV-03 click tab `Đánh giá` | 1. Chuyển sang `chi-tiet.html?id=TVV-HNI-001`<br>2. Tab `Đánh giá` active<br>3. Nội dung tab render đầy đủ | Medium | TVV `TVV-HNI-001`, user `cbnv.hni01` |
| LDN_FR-IV-09_TC_02 | M1 Điều hướng | Low | Điều hướng từ kết quả tìm kiếm | Có ≥ 20 TVV | 1. Nhập từ khóa ở filter<br>2. Click tên ở kết quả<br>3. Click tab `Đánh giá` | 1. Tab hiển thị count badge `(32)`<br>2. Load <2s | Low | Filter "Phạm Ngọc Bích" |
| LDN_FR-IV-09_TC_03 | M2 Hiển thị | Medium | Hiển thị điểm tổng hợp khi có đánh giá | TVV 32 đánh giá, TB=8.5 | 1. Vào tab Đánh giá | 1. Số lớn `8.5/10`<br>2. ⭐⭐⭐⭐⭐ + `(32 đánh giá)`<br>3. 3 progress bar (CM 8.8, TĐ 9.0, ĐH 7.8) | High | TVV-HNI-001 với 32 review |
| LDN_FR-IV-09_TC_04 | M2 Hiển thị | Medium | Hiển thị khi TVV chưa có đánh giá | TVV-HNI-099 `DANG_HOAT_DONG`, 0 đánh giá | 1. Vào tab Đánh giá | 1. Điểm `—`<br>2. `Chưa có đánh giá`<br>3. Progress bar 0%<br>4. List rỗng | High | TVV mới 0 review |
| LDN_FR-IV-09_TC_05 | M2 Hiển thị | Medium | Map chính xác số sao theo điểm (BVA) | 5 TVV với TB = 0/2.0/5.5/8.0/10 | Xem tab từng TVV | Sao: ☆☆☆☆☆ / ⭐☆☆☆☆ / ⭐⭐⭐☆☆ / ⭐⭐⭐⭐☆ / ⭐⭐⭐⭐⭐ | Medium | 5 TVV điểm khác nhau |
| LDN_FR-IV-09_TC_06 | M2 Hiển thị | Medium | Progress bar màu theo ngưỡng | CM=8.8, TĐ=9.0, ĐH=7.8 | Xem bar tab Đánh giá | 1. CM/TĐ xanh 88%/90%<br>2. ĐH vàng 78% | Low | 3 điểm tiêu chí cụ thể |
| LDN_FR-IV-09_TC_07 | M2+M5 Cross | Medium | Progress bar update sau đánh giá mới | TVV 1 đánh giá 8/8/8 | 1. Note bar 80%<br>2. Submit 10/10/10<br>3. Reload | 1. Số lượng = 2<br>2. Bar CM 90% (AVG 8,10)<br>3. TB = 9.0 | High | 2 đánh giá |
| LDN_FR-IV-09_TC_08 | M3 List | Medium | Hiển thị 1 row review đầy đủ | Review từ `Công ty Đại Phát`, VV-005, 20/03/2026, 9.0 | 1. Scroll list | Row: DN bold, mã VV link, ngày, điểm 9.0 phải, nhận xét dưới | High | 1 review đầy đủ |
| LDN_FR-IV-09_TC_09 | M3 List | Medium | Click link VV → điều hướng | Review có `vu_viec_id` | 1. Click mã VV | Router → `/vu-viec/chi-tiet.html?id=VV-HNI-20260215-005` | Medium | Review TC08 |
| LDN_FR-IV-09_TC_10 | M3 List | Medium | Review không có VV liên kết | Review `vu_viec_id=NULL` | Xem row | Cột VV = `—`, không có link | Medium | CB NV review general |
| LDN_FR-IV-09_TC_11 | M3 List | Medium | Pagination 10/trang | TVV 32 đánh giá | 1. Vào tab<br>2. Click trang 2<br>3. Click trang 4 | 1. `1-10 / 32`, 4 trang<br>2. Trang 2: review 11-20<br>3. Trang 4: review 31-32, `›` disabled | Medium | 32 review |
| LDN_FR-IV-09_TC_12 | M4 Form | High | Submit đầy đủ thành công | CB NV, TVV DANG_HOAT_DONG, VV-012 | 1. Chọn VV-012<br>2. 9/8/8 sao<br>3. Nhập nhận xét 500 ký<br>4. Submit | 1. `diem_tong = 8.3` auto<br>2. Toast thành công<br>3. Form reset<br>4. Review mới ở đầu list<br>5. TB cập nhật | Critical | 9/8/8, nhận xét 500ký |
| LDN_FR-IV-09_TC_13 | M4 Form | High | Tương tác star rating | Form trống | 1. Click sao 5<br>2. Click sao 10<br>3. Click sao 1 | 1. Điểm 5, 5 sao vàng<br>2. Điểm 10, 10 sao<br>3. Điểm 1, 1 sao<br>4. Hover hiện tooltip số | High | Star widget |
| LDN_FR-IV-09_TC_14 | M4 Form | High | Dropdown VV chỉ chứa VV của TVV | TVV-001 có 3 VV; TVV-002 có VV-999 | 1. Click dropdown VV form TVV-001<br>2. Tìm VV-999 | 1. Chỉ 3 VV của TVV-001<br>2. VV-999 không xuất hiện | Critical | 4 VV cross-TVV |
| LDN_FR-IV-09_TC_15 | M4 Form | High | Submit không chọn VV (CB NV optional) | CB NV, TVV | 1. Bỏ trống VV<br>2. 9/9/9<br>3. Submit | 1. Lưu OK<br>2. Row hiển thị `—` cột VV<br>3. DB `vu_viec_id=NULL` | High | CB NV, không VV |
| LDN_FR-IV-09_TC_16 | M4 Form | High | Nhận xét biên 5000 ký (BVA) | Form | 1. Paste 5000 ký<br>2. Submit | 1. Counter `5000/5000`<br>2. Submit OK<br>3. Lưu đủ 5000 ký | High | String 5000 ký |
| LDN_FR-IV-09_TC_17 | M4 Form | High | Nhận xét vượt 5000 (BVA Negative) | Form | 1. Paste 5001 ký<br>2. Submit | 1. Chặn tại 5000 HOẶC<br>2. Lỗi `Nhận xét tối đa 5000 ký tự`<br>3. Không lưu | High | String 5001 ký |
| LDN_FR-IV-09_TC_18 | M5 Tính toán | High | Tính `diem_tong` AVG số nguyên | Form | Nhập 9/8/7 | `diem_tong = 8.0` real-time, DB lưu 8.0 | Critical | 9,8,7 |
| LDN_FR-IV-09_TC_19 | M5 Tính toán | High | Tính `diem_tong` thập phân | Form | Nhập 8.5/9.0/7.5 → Submit | `diem_tong = 8.3` (25/3=8.333, làm tròn 1 chữ số) | Critical | 8.5, 9.0, 7.5 |
| LDN_FR-IV-09_TC_20 | M5 Tính toán | High | `diem_tong` biên (BVA) | Form | Test: (a)0/0/0 (b)10/10/10 (c)0/10/5 (d)10/0/0 | (a)0.0 (b)10.0 (c)5.0 (d)3.3 | Critical | 4 bộ điểm biên |
| LDN_FR-IV-09_TC_21 | M5 Cross | High | Cập nhật `diem_danh_gia_tb` TVV (BR-CALC-06) | TVV 2 đánh giá TB=8.5 | 1. Submit đánh giá 7.0<br>2. Xem cột Điểm SCR-IV-01 | 1. TB=AVG(8,9,7)=8.0<br>2. Cột hiện 8.0<br>3. Header `(3 đánh giá)` | Critical | 3 đánh giá |
| LDN_FR-IV-09_TC_22 | M5 Cross | High | Counter `so_luong_danh_gia` +1 | TVV 32 đánh giá | 1. Submit mới<br>2. Refresh | Header `(33 đánh giá)`, DB counter = 33 | High | 32 → 33 |
| LDN_FR-IV-09_TC_23 | M6 Valid | High | Điểm biên dưới `0` hợp lệ (BVA) | Form | Nhập 0/0/0 → Submit | Lưu OK, `diem_tong = 0.0` | High | 0/0/0 |
| LDN_FR-IV-09_TC_24 | M6 Valid | High | Điểm biên trên `10` hợp lệ (BVA) | Form | Nhập 10/10/10 → Submit | Lưu OK, `diem_tong = 10.0` | High | 10/10/10 |
| LDN_FR-IV-09_TC_25 | M6 Valid | High | Điểm vượt trên (BVA Negative) | Form | (a) 10.1/9/9 (b) 11/9/9 | `ERR-DG-01 "Điểm đánh giá phải từ 0 đến 10"`, submit chặn, không có record | Critical | 10.1, 11 |
| LDN_FR-IV-09_TC_26 | M6 Valid | High | Điểm âm (BVA Negative) | Form | (a) -0.1/9/9 (b) -5/9/9 | `ERR-DG-01`, submit chặn | Critical | -0.1, -5 |
| LDN_FR-IV-09_TC_27 | M6 Valid | High | Điểm trống/không phải số (EP Negative) | Form | (a) Trống CM<br>(b) `abc`/9/9 | (a) `Điểm Chuyên môn là bắt buộc`, nút Submit disable<br>(b) Input chặn chữ HOẶC lỗi `Điểm phải là số` | High | empty, "abc" |
| LDN_FR-IV-09_TC_28 | M6 Valid | High | TVV không tồn tại `ERR-DG-02` | User | 1. URL `?id=TVV-INVALID-999`<br>2. Submit (nếu render) | 1. Trang báo `Hồ sơ TVV không tồn tại` HOẶC<br>2. API `ERR-DG-02 TVV không tồn tại` | Critical | TVV ID fake |
| LDN_FR-IV-09_TC_29 | M6 Valid | High | TVV state `TAM_DUNG` — ẩn form (ST) | TVV-HNI-050 `TAM_DUNG` | Vào tab Đánh giá | 1. Score + list vẫn hiển thị<br>2. Form ẩn/disabled<br>3. Message `TVV đang tạm dừng` | Critical | TVV TAM_DUNG |
| LDN_FR-IV-09_TC_30 | M6 Valid | High | TVV `VO_HIEU_HOA`/`TU_CHOI` cấm (ST) | TVV `VO_HIEU_HOA` | Vào tab Đánh giá | 1. History read-only<br>2. Form ẩn hoàn toàn<br>3. Bypass API → 403 | Critical | TVV VO_HIEU_HOA |
| LDN_FR-IV-09_TC_31 | M7 Auth | High | CB NV ĐP không đánh giá TVV đơn vị khác (BR-AUTH-08) | CB NV HN, TVV HCM | 1. Navigate URL TVV HCM<br>2. Submit form | 1. `Bạn không có quyền xem hồ sơ` HOẶC<br>2. Form ẩn<br>3. API 403 | Critical | Cross-đơn vị |
| LDN_FR-IV-09_TC_32 | M7 Auth | High | CB TW đánh giá TVV ĐP thành công | CB NV TW, TVV DNG-005 | Submit đánh giá | Lưu OK, audit `nguoi_danh_gia_id = cbnv.tw01` | High | User cấp TW |
| LDN_FR-IV-09_TC_33 | M7 Auth | High | DN đánh giá TVV đã hỗ trợ VV hoàn thành | DN, VV HOAN_THANH có TVV | 1. DN đăng nhập<br>2. VV-005 → TVV<br>3. Submit | 1. Form auto-fill VV<br>2. Field VV readonly<br>3. Lưu OK | Critical | DN + VV hoàn thành |
| LDN_FR-IV-09_TC_34 | M7 Auth | High | DN đánh giá TVV chưa có VV (Security) | DN chưa có VV với TVV-HCM-012 | 1. Bypass URL<br>2. Submit API | 403 `Bạn chưa có vụ việc với TVV này`, không ghi record | Critical | DN bypass |
| LDN_FR-IV-09_TC_35 | M7 Immutable | High | Không có action Sửa/Xóa đánh giá | DN đã submit review | Xem lại review | Không có nút Sửa/Xóa; UI không cung cấp endpoint | High | Review của DN |
| LDN_FR-IV-09_TC_36 | M8 Audit | Medium | Audit log sau submit (BR-DATA-05) | CB NV submit OK | 1. Submit 9/8/8 cho TVV-001 + VV-012<br>2. Query AUDIT_LOG | 1 bản ghi: `action=INSERT_DANH_GIA_TVV`, `actor_id=cbnv.hni01`, metadata đầy đủ, timestamp, `is_deleted=0` | High | Review + audit |
| LDN_FR-IV-09_TC_37 | M5 Edge | High | DN 1 VV 1 TVV = 1 đánh giá duy nhất | DN đã đánh giá TVV-001/VV-005 | DN submit lại cùng TVV/VV | Lỗi 409 `Bạn đã đánh giá TVV cho vụ việc này`, không record mới | High | Duplicate attempt |
| LDN_FR-IV-09_TC_38 | M5 Edge | High | Race — 2 user submit đồng thời | TVV TB=8.0 (2 đánh giá). User1+User2 | 1. Cả 2 submit ±100ms (10/10/10 và 6/6/6)<br>2. Check TB sau 5s | 1. Cả 2 record lưu<br>2. TB=AVG(8,8,10,6)=8.0<br>3. Counter=4<br>4. Không deadlock, không stale | Critical | Concurrency 2 user |

---

## PHỤ LỤC — AMBIGUITIES ĐÃ GIẢI QUYẾT (bằng Assumption)

| Q# | Vấn đề | Assumption dùng | Cần PO/BA xác nhận |
|----|--------|-----------------|---------------------|
| Q1 | Điểm thập phân? | A1 — Chấp nhận thập phân bước 0.1 | ✅ Cần xác nhận |
| Q2 | Max nhận xét? | A2 — 5000 ký tự | ✅ Cần xác nhận |
| Q3 | State TVV được đánh giá? | A3 — Chỉ DANG_HOAT_DONG (TAM_DUNG xem only) | ✅ Cần xác nhận |
| Q4 | 1 người N lần đánh giá? | A4 — Có, mỗi lần gắn VV khác; DN 1VV1TVV=1 | ✅ Cần xác nhận |
| Q5 | DN xác thực? | A5 — DN chỉ VV đã HOAN_THANH với TVV | ✅ Cần xác nhận |
| Q6 | Sửa/xóa đánh giá? | A6 — Immutable, không sửa/xóa | ✅ Cần xác nhận |
| Q7 | Công thức điểm TB? | A7 — AVG(`diem_tong`) tất cả DANH_GIA | ✅ Cần xác nhận |
| Q8 | Phân quyền đơn vị? | A8 — BR-AUTH-08 | ✅ Đã có BR |
| Q9 | Progress bar tính? | A9 — AVG riêng từng tiêu chí | ✅ Cần xác nhận |
| Q10 | VV bắt buộc cho role? | A10 — Optional CB, Bắt buộc DN | ✅ Cần xác nhận |

---

## TÓM TẮT

- **Tổng TC:** 38 (Critical 14 · High 20 · Medium 4 · Low 2)
- **Techniques:** EP, BVA, Decision Table (role × state), State Transition (TVV state)
- **Module cao rủi ro:** M4 Form nhập · M5 Tính toán · M6 Validation · M7 Phân quyền (chiếm 26/38 TC)
- **Gaps đã đánh dấu:** G1 (network timeout) · G2 (TVV soft-deleted impact điểm TB) · G3 (sync Cổng PLQG realtime)
- **Cần bổ sung sau:** TC lỗi timeout/mất kết nối, TC performance AVG với >10k reviews, TC accessibility (keyboard nav star rating, screen reader)
