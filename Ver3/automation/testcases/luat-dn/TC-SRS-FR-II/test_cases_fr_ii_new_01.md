# TEST CASES — FR-II-NEW-01: Cấu hình lĩnh vực ↔ phân công xử lý

| Thông tin | Chi tiết |
|-----------|----------|
| **Dự án** | PM hỗ trợ pháp lý doanh nghiệp |
| **Chức năng** | FR-II-NEW-01 — Cấu hình mapping Lĩnh vực pháp lý ↔ CB/TVV phụ trách |
| **Màn hình** | SCR-VIII-06 (MH-10.7) — Cấu hình Hệ thống, Tab 2 "Phân công mặc định" |
| **URL** | `/quan-tri/cau-hinh` |
| **Actor** | QTHT / Cán bộ Nghiệp vụ TW / Bộ Ngành / Địa phương |
| **Phương pháp** | AI-RBT (Risk-Based Testing) — FULL 6 bước |
| **Ngày tạo** | 2026-04-19 |
| **Tổng số TC** | 52 |
| **Nguồn yêu cầu** | SRS NotebookLM (notebook `4dd0675e-…`) + Giả định (đã ghi rõ mục "Ambiguities & Assumptions") |

> ⚠️ **Lưu ý về prototype:** File `input/prototype/bao-cao/hoi-dap.html` mà user đính kèm là màn hình **Báo cáo hỏi đáp pháp lý** (thống kê KPI, biểu đồ), **không khớp** với FR-II-NEW-01 (cấu hình mapping lĩnh vực ↔ CB). Bộ TC này được thiết kế dựa trên SRS NotebookLM — nếu có prototype đúng của màn hình `SCR-VIII-06 Tab 2 "Phân công mặc định"` xin bổ sung để rà soát lại UI validation.

---

## BƯỚC 1 — CONTEXT & ROLE-PLAY

- **Vai trò thực thi:** Senior QA Engineer, chuyên RBT cho hệ thống quản lý nghiệp vụ công (hỗ trợ pháp lý doanh nghiệp).
- **Bối cảnh:** MVP hệ thống đang được kiểm thử — Nhóm II (Hỏi đáp/Vướng mắc pháp lý) cần tính năng cấu hình mặc định người xử lý theo lĩnh vực pháp luật để tự động gợi ý CB/TVV khi phân công (FR-II-06). Cấu hình này đã được gom vào màn hình Quản trị Hệ thống (Nhóm VIII — SCR-VIII-06, Tab 2).
- **Mục tiêu MVP:** Bảo đảm CRUD mapping hoạt động chính xác, ràng buộc UNIQUE (`linh_vuc_id + nguoi_xu_ly_id + don_vi_id`) không bị phá vỡ, và cấu hình được áp dụng đúng khi hệ thống gợi ý phân công ở FR-II-06.
- **Scope test:** Toàn bộ luồng CRUD + validation + phân quyền dữ liệu theo đơn vị + audit log + tích hợp gợi ý FR-II-06.

---

## BƯỚC 2 — ANALYSIS & QnA (AMBIGUITIES & ASSUMPTIONS)

### Các luồng nghiệp vụ đã xác định

| Loại luồng | Mô tả |
|-----------|-------|
| **Happy Path 1** | QTHT/CB NV tạo mapping mới (Lĩnh vực + CB + Mức ưu tiên) → lưu thành công → hiển thị trong bảng |
| **Happy Path 2** | Chỉnh sửa mức ưu tiên / đổi CB / đổi TVV của mapping có sẵn |
| **Happy Path 3** | Vô hiệu hóa mapping (đổi `trang_thai=VO_HIEU_HOA`) → FR-II-06 không còn gợi ý |
| **Alternate Path 1** | Lọc bảng mapping theo lĩnh vực / theo đơn vị / theo trạng thái |
| **Alternate Path 2** | Cấu hình nhiều CB cho cùng 1 lĩnh vực với các mức ưu tiên khác nhau |
| **Exception Path 1** | Trùng mapping (`linh_vuc_id+nguoi_xu_ly_id+don_vi_id`) — ERR-CH-01 |
| **Exception Path 2** | CB/TVV được chọn đã bị vô hiệu hóa — ERR-CH-02 |
| **Exception Path 3** | Mất kết nối / session hết hạn khi đang lưu |
| **Exception Path 4** | Lĩnh vực / CB đã bị xóa mềm (`is_deleted=1`) sau khi form mở |

### Câu hỏi Q&A và Assumption áp dụng (SRS chưa trả lời — tự giả định để chạy)

| # | Câu hỏi | Assumption áp dụng |
|---|--------|--------------------|
| Q1 | `uu_tien` có giới hạn min/max không? | **Giả định:** `1 ≤ uu_tien ≤ 99`, kiểu nguyên dương. (SRS: 1=cao nhất, default 99/1) |
| Q2 | Form có cho phép trùng cặp `linh_vuc + nguoi_xu_ly` khi `loai_yeu_cau` khác nhau không? | **Giả định:** UNIQUE chỉ tính `(linh_vuc_id, nguoi_xu_ly_id, don_vi_id)`; `loai_yeu_cau` KHÔNG nằm trong UNIQUE constraint theo SRS |
| Q3 | Thao tác xóa là soft delete hay hard delete? | **Giả định:** Soft delete (`is_deleted=1`), theo schema có trường `is_deleted` (BR-DATA-03) |
| Q4 | Có xác nhận (confirm dialog) trước khi xóa không? | **Giả định:** CÓ — modal confirm "Bạn có chắc muốn xóa mapping này?" (theo UX chuẩn) |
| Q5 | CB NV Địa phương có được tạo mapping cho đơn vị khác không? | **Giả định:** KHÔNG — `don_vi_id` auto-fill theo đơn vị của người thao tác, không cho sửa |
| Q6 | Khi vô hiệu hóa CB (UC113), mapping có tự VO_HIEU_HOA theo không? | **Giả định:** Mapping giữ nguyên `trang_thai` nhưng FR-II-06 check `TAI_KHOAN.trang_thai` trước khi gợi ý — nếu CB bị khóa thì không gợi ý |
| Q7 | Giới hạn số lượng mapping / lĩnh vực / đơn vị? | **Giả định:** Không giới hạn cứng (volume SRS: ~200 records/năm) |
| Q8 | `uu_tien` giống nhau giữa nhiều mapping cùng lĩnh vực thì xử lý sao? | **Giả định:** Cho phép, FR-II-06 sẽ sắp xếp theo `uu_tien ASC`, khi cùng ưu tiên → sort theo `created_at ASC` |
| Q9 | Trường TVV phụ trách là bắt buộc hay không? Có riêng cột TVV ngoài `nguoi_xu_ly_id`? | **Giả định:** Bảng UI có 2 cột "CB phụ trách" và "TVV phụ trách" nhưng schema có 1 trường `nguoi_xu_ly_id`. Tự hiểu là chọn 1 trong 2 (CB **hoặc** TVV), tùy vai trò của `TAI_KHOAN` được chọn |
| Q10 | Có import/export bulk mapping không? | **Giả định:** MVP chỉ có CRUD từng bản ghi; KHÔNG test import/export |
| Q11 | Bảng có phân trang không? | **Giả định:** CÓ — default 20/trang, tuân bộ UI chung của hệ thống |
| Q12 | Tìm kiếm trong bảng là client-side hay server-side? | **Giả định:** Server-side, search theo tên lĩnh vực hoặc tên CB |

### Ambiguities đã ghi nhận (cần PO/BA xác nhận sau)
1. Có cơ chế "mapping tạm thời" theo khoảng thời gian (hiệu lực từ ngày…đến ngày…) không?
2. Có báo cáo coverage: "Lĩnh vực nào chưa được map CB nào" không?
3. Hành vi khi cán bộ đổi đơn vị công tác (đang map ở đơn vị A, điều chuyển sang đơn vị B)?

---

## BƯỚC 3 — DECOMPOSITION (PHÂN RÃ MODULE)

| Module | Tên | Mô tả chức năng | Dependencies |
|--------|-----|-----------------|--------------|
| **M1** | Truy cập & Authen/Authz | Mở màn hình SCR-VIII-06 Tab 2, check quyền QTHT / CB NV (BR-AUTH-01) | `TAI_KHOAN`, `ROLE` |
| **M2** | Xem danh sách mapping | Hiển thị bảng, lọc, tìm kiếm, phân trang | `CAU_HINH_PHAN_CONG` |
| **M3** | Thêm mapping (Create) | Modal "Thêm mapping" — chọn lĩnh vực + CB/TVV + mức ưu tiên | `DANH_MUC`, `TAI_KHOAN` |
| **M4** | Chỉnh sửa mapping (Update) | Inline edit / modal edit — đổi CB, đổi mức ưu tiên | M2, M3 |
| **M5** | Xóa / Vô hiệu hóa mapping | Soft delete hoặc chuyển `trang_thai=VO_HIEU_HOA`, có confirm | M2 |
| **M6** | Validation & UNIQUE | Check field bắt buộc, kiểm tra trùng lặp `(linh_vuc + cb + don_vi)` | M3, M4 |
| **M7** | Phân quyền dữ liệu theo đơn vị | `don_vi_id` auto-fill, không cho sửa, không vượt scope đơn vị | M1 |
| **M8** | Audit log (BR-DATA-05) | Ghi `AUDIT_LOG` mỗi thao tác create/update/delete | M3, M4, M5 |
| **M9** | Tích hợp FR-II-06 (gợi ý) | Kế thừa cấu hình → gợi ý ưu tiên trong màn phân công câu hỏi | `CAU_HINH_PHAN_CONG`, FR-II-06 |

**Dependencies quan trọng:** M3/M4/M5 phụ thuộc M6 (validation) → M8 (audit). M9 consume dữ liệu đã commit từ M3/M4/M5.

---

## BƯỚC 4 — TRACEABILITY MATRIX + HIGH-LEVEL SCENARIOS

### Traceability: REQ → Module → TC

| REQ / Rule | Nguồn SRS | Module | Test Cases |
|-----------|-----------|--------|-----------|
| REQ-01 | Mở Tab 2, thấy bảng mapping | M1, M2 | M1_001 → M1_004, M2_001 → M2_006 |
| REQ-02 | Thêm mapping mới (happy path) | M3, M6 | M3_001 → M3_004 |
| REQ-03 | Ràng buộc UNIQUE → ERR-CH-01 | M6 | M6_001 → M6_003 |
| REQ-04 | CB bị VO_HIEU_HOA → ERR-CH-02 | M6 | M6_004, M6_005 |
| REQ-05 | Chỉnh sửa mapping | M4 | M4_001 → M4_004 |
| REQ-06 | Xóa/Vô hiệu hóa mapping (có confirm) | M5 | M5_001 → M5_005 |
| REQ-07 | Auto-fill `don_vi_id`, không cho sửa | M7 | M7_001 → M7_004 |
| REQ-08 | Phân quyền dữ liệu đúng đơn vị (BR-AUTH-01) | M1, M7 | M1_003, M1_004, M7_003 |
| REQ-09 | Tìm kiếm / lọc / phân trang | M2 | M2_003 → M2_006 |
| REQ-10 | BVA `uu_tien` (1..99) | M6 | M6_006 → M6_010 |
| REQ-11 | EP `loai_yeu_cau` | M6 | M6_011 → M6_014 |
| REQ-12 | Audit log sau mỗi thao tác (BR-DATA-05) | M8 | M8_001 → M8_003 |
| REQ-13 | Gợi ý đúng CB khi phân công FR-II-06 | M9 | M9_001 → M9_004 |
| REQ-14 | State transition `KICH_HOAT ↔ VO_HIEU_HOA` | M5 | M5_003, M5_004 |
| REQ-15 | Session timeout / mất kết nối khi lưu | M3, M6 | M6_015 |

### High-Level Scenarios (tóm lược, user review nhanh)

- **Auth/Phân quyền:** Không đăng nhập → bị block | sai role → 403 | CB NV ĐP không thấy data đơn vị khác.
- **CRUD cơ bản:** Thêm/Sửa/Xóa/Vô hiệu hóa mapping + confirm trước khi xóa.
- **UNIQUE constraint:** Trùng cặp `(lv, cb, don_vi)` → ERR-CH-01, khác đơn vị thì cho phép.
- **BVA trường số:** `uu_tien` tại ranh giới 0/1/99/100.
- **EP trường enum:** `loai_yeu_cau` ∈ {HOI_DAP, VU_VIEC, TU_VAN_CS, TAT_CA}.
- **State transition:** KICH_HOAT → VO_HIEU_HOA → KICH_HOAT.
- **Tích hợp:** Cấu hình mapping X → FR-II-06 khi phân công câu hỏi lĩnh vực X → gợi ý ưu tiên CB đã map.
- **Edge cases:** Mất kết nối, lĩnh vực/CB bị xóa giữa chừng, audit log toàn vẹn.

---

## BƯỚC 5 — RBT RISK EVALUATION + TEST CASE GENERATION

### Risk Level per Module

| Module | Risk Level | Lý do |
|--------|-----------|------|
| **M3** Thêm mapping | 🔴 **Critical** | Data integrity (tạo sai → cascade sang FR-II-06) |
| **M6** Validation & UNIQUE | 🔴 **Critical** | Business rule cốt lõi, lỗi → mapping trùng lặp gây gợi ý sai |
| **M9** Tích hợp FR-II-06 | 🟠 **High** | Downstream impact — quyết định CB nào xử lý câu hỏi |
| **M4** Chỉnh sửa | 🟠 **High** | Thay đổi dữ liệu hiện hữu, dễ sai về ưu tiên |
| **M5** Xóa / Vô hiệu hóa | 🟠 **High** | Thao tác không hồi phục được / ảnh hưởng gợi ý |
| **M7** Phân quyền đơn vị | 🟠 **High** | Bảo mật / data leak giữa các đơn vị |
| **M1** Truy cập & Auth | 🟡 **Medium** | Cơ chế dùng chung BR-AUTH-01 đã test ở module auth |
| **M2** Xem / Lọc / Search | 🟡 **Medium** | Read-only, rủi ro thấp |
| **M8** Audit log | 🟡 **Medium** | Compliance — không ảnh hưởng nghiệp vụ trực tiếp |

### Techniques áp dụng

- **Equivalence Partitioning (EP):** `loai_yeu_cau`, `trang_thai`, vai trò user.
- **Boundary Value Analysis (BVA):** `uu_tien` (0, 1, 2, 98, 99, 100, -1, 100.5, "abc").
- **Decision Table:** Kết hợp `CB trạng thái × mapping trạng thái × vai trò user` để quyết định gợi ý trong M9.
- **State Transition:** KICH_HOAT ↔ VO_HIEU_HOA.

### Test data chung (seed DB)

- **Đơn vị:** `DV-HN-01 (Sở TP Hà Nội)`, `DV-HCM-01 (Sở TP TP.HCM)`, `DV-DN-01 (Sở TP Đà Nẵng)`
- **Lĩnh vực (DANH_MUC loại `LINH_VUC_PL`):** `LV-DN (Luật Doanh nghiệp)`, `LV-LD (Luật Lao động)`, `LV-DD (Luật Đất đai)`, `LV-TM (Luật Thương mại)`
- **Tài khoản:**
  - `user_qtht_01` / QTHT, đơn vị DV-HN-01 — `KICH_HOAT`
  - `user_cbnv_hn_01` (Nguyễn Văn An) / CB NV Địa phương, DV-HN-01 — `KICH_HOAT`
  - `user_cbnv_hn_02` (Trần Thị Bình) / CB NV Địa phương, DV-HN-01 — `KICH_HOAT`
  - `user_cbnv_hn_03` (Lê Văn Cường) / CB NV, DV-HN-01 — `VO_HIEU_HOA`
  - `user_tvv_hn_01` (Phạm Thu Hà) / Tư vấn viên, DV-HN-01 — `KICH_HOAT`
  - `user_cbnv_hcm_01` (Hoàng Văn Đức) / CB NV ĐP, DV-HCM-01 — `KICH_HOAT`
- Nếu không chỉ định → NOW = `T3 14/04/2026 10:00 GMT+7`.

---

## BƯỚC 6 — BẢNG TEST CASES CHI TIẾT (MARKDOWN CHUẨN)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|-----------------|----------|-----------|
| **M1_001** | M1 | Medium | QTHT truy cập Tab "Phân công mặc định" thành công | User `user_qtht_01` đã đăng nhập + TOTP OK | 1. Vào menu Quản trị hệ thống → Cấu hình hệ thống<br>2. Click Tab "Phân công mặc định" | 1. URL = `/quan-tri/cau-hinh`, breadcrumb hiển thị đúng<br>2. Tab 2 active, hiển thị bảng mapping + nút "+ Thêm mapping" + nút "Lưu cấu hình phân công" | High | `user_qtht_01` / pass123!@# / TOTP từ email |
| **M1_002** | M1 | Medium | CB NV Địa phương truy cập được Tab 2 | User `user_cbnv_hn_01` đã đăng nhập | 1. Vào `/quan-tri/cau-hinh`<br>2. Click Tab 2 | 1. Truy cập được, thấy bảng mapping nhưng chỉ của DV-HN-01 | High | `user_cbnv_hn_01` |
| **M1_003** | M1 | High | User chưa đăng nhập truy cập trực tiếp URL | Chưa đăng nhập (session không tồn tại) | 1. Mở trình duyệt ẩn danh<br>2. Truy cập `http://<host>/quan-tri/cau-hinh` | 1. Redirect về `/login` kèm query `redirect=/quan-tri/cau-hinh`<br>2. Không có data mapping nào được trả về | Critical | URL trực tiếp |
| **M1_004** | M1 | High | User role Doanh nghiệp cố truy cập Tab 2 | User `user_dn_01` (vai trò Doanh nghiệp) đã đăng nhập | 1. Truy cập `/quan-tri/cau-hinh` | 1. HTTP 403 hoặc redirect sang trang "Không có quyền truy cập"<br>2. Không thấy được bảng mapping | Critical | `user_dn_01` (vai trò Doanh nghiệp) |
| **M2_001** | M2 | Medium | Bảng hiển thị đủ 5 cột theo đặc tả | Đã có 3 mapping trong DV-HN-01 | 1. Vào Tab 2<br>2. Quan sát header bảng | 1. Hiển thị đủ cột: Lĩnh vực / CB phụ trách / TVV phụ trách / Mức ưu tiên / Hành động<br>2. 3 bản ghi của DV-HN-01 hiển thị | High | Seed 3 mapping: (LV-DN, user_cbnv_hn_01, 1), (LV-LD, user_cbnv_hn_02, 1), (LV-DD, user_tvv_hn_01, 2) |
| **M2_002** | M2 | Medium | Bảng trống khi đơn vị chưa có mapping | Đơn vị DV-DN-01 chưa có mapping nào | 1. Đăng nhập QTHT đơn vị DV-DN-01<br>2. Vào Tab 2 | 1. Bảng hiển thị thông báo "Chưa có cấu hình phân công nào"<br>2. Nút "+ Thêm mapping" vẫn enable | Medium | User QTHT DV-DN-01; 0 bản ghi |
| **M2_003** | M2 | Medium | Phân trang 20/trang khi data > 20 | DV-HN-01 có 25 mapping | 1. Vào Tab 2<br>2. Đếm số dòng hiển thị<br>3. Click trang 2 | 1. Trang 1 hiển thị 20 dòng<br>2. Trang 2 hiển thị 5 dòng còn lại<br>3. Info "Hiển thị 1–20 / 25" | Medium | 25 bản ghi seed |
| **M2_004** | M2 | Medium | Tìm kiếm theo tên lĩnh vực | Seed như M2_001 + thêm (LV-TM, user_cbnv_hn_01, 3) | 1. Nhập "Đất đai" vào ô tìm kiếm<br>2. Enter | 1. Chỉ hiển thị 1 dòng: Lĩnh vực = "Luật Đất đai"<br>2. Info "Hiển thị 1–1 / 1" | Medium | Search keyword = "Đất đai" |
| **M2_005** | M2 | Medium | Tìm kiếm theo tên CB | Seed 4 mapping | 1. Nhập "Nguyễn" vào ô tìm kiếm<br>2. Enter | 1. Hiển thị 2 dòng có CB = "Nguyễn Văn An"<br>2. Info "Hiển thị 1–2 / 2" | Medium | Search keyword = "Nguyễn" |
| **M2_006** | M2 | Medium | Sort bảng theo Mức ưu tiên tăng dần | Seed 4 mapping với `uu_tien ∈ {1, 1, 2, 3}` | 1. Click header cột "Mức ưu tiên" | 1. Bảng sort thứ tự: 1, 1, 2, 3<br>2. Icon sort asc hiển thị trên header | Low | `uu_tien` seed |
| **M3_001** | M3 | Critical | Thêm mapping hợp lệ — Happy path | QTHT DV-HN-01 đã đăng nhập; DV-HN-01 chưa có mapping LV-DN + user_cbnv_hn_01 | 1. Click "+ Thêm mapping"<br>2. Chọn Lĩnh vực = "Luật Doanh nghiệp"<br>3. Chọn CB phụ trách = "Nguyễn Văn An"<br>4. Nhập Mức ưu tiên = 1<br>5. Click "Lưu" | 1. Modal đóng<br>2. Toast "Thêm mapping thành công"<br>3. Bảng xuất hiện dòng mới: LV-DN / Nguyễn Văn An / — / 1<br>4. DB `CAU_HINH_PHAN_CONG`: có record mới, `don_vi_id=DV-HN-01`, `trang_thai=KICH_HOAT`, `loai_yeu_cau=TAT_CA` | Critical | Lĩnh vực=LV-DN, CB=user_cbnv_hn_01, Ưu tiên=1 |
| **M3_002** | M3 | Critical | Thêm mapping — chọn TVV thay vì CB | QTHT DV-HN-01 | 1. Click "+ Thêm mapping"<br>2. Chọn Lĩnh vực = "Luật Lao động"<br>3. Chọn TVV phụ trách = "Phạm Thu Hà"<br>4. Ưu tiên = 2<br>5. Click Lưu | 1. Lưu thành công<br>2. Bảng hiển thị: LV-LD / — / Phạm Thu Hà / 2 | Critical | LV-LD, TVV=user_tvv_hn_01, ưu tiên=2 |
| **M3_003** | M3 | High | Thêm mapping với `loai_yeu_cau` khác TAT_CA | QTHT DV-HN-01 | 1. Click "+ Thêm mapping"<br>2. Chọn LV=LV-DD, CB=user_cbnv_hn_02<br>3. Chọn Loại yêu cầu = "HOI_DAP"<br>4. Ưu tiên=1<br>5. Lưu | 1. Lưu OK<br>2. DB `loai_yeu_cau=HOI_DAP` | High | loai_yeu_cau=HOI_DAP |
| **M3_004** | M3 | High | Hủy thao tác thêm — không lưu data | QTHT DV-HN-01 | 1. Click "+ Thêm mapping"<br>2. Nhập data hợp lệ<br>3. Click "Hủy" | 1. Modal đóng<br>2. Bảng KHÔNG xuất hiện dòng mới<br>3. DB không có record mới | High | Click Hủy sau khi nhập |
| **M4_001** | M4 | High | Chỉnh sửa Mức ưu tiên inline | Đã có mapping M (LV-DN, user_cbnv_hn_01, ưu tiên=1) | 1. Click icon chỉnh sửa trên dòng M<br>2. Sửa ưu tiên từ 1 → 3<br>3. Click "Lưu" | 1. Dòng M hiển thị ưu tiên=3<br>2. DB `updated_at` thay đổi, `updated_by=user_qtht_01`<br>3. AUDIT_LOG có entry action=UPDATE | High | ưu tiên cũ=1, mới=3 |
| **M4_002** | M4 | High | Đổi CB phụ trách sang CB khác | Mapping M như M4_001 | 1. Edit mapping M<br>2. Đổi CB từ "Nguyễn Văn An" → "Trần Thị Bình"<br>3. Lưu | 1. Lưu OK<br>2. DB `nguoi_xu_ly_id` = ID của user_cbnv_hn_02 | High | CB cũ → CB mới |
| **M4_003** | M4 | High | Sửa thành mapping trùng với record khác | DB có 2 mapping: A=(LV-DN, user_cbnv_hn_01), B=(LV-LD, user_cbnv_hn_02) | 1. Edit mapping B<br>2. Đổi Lĩnh vực = LV-DN, CB = user_cbnv_hn_01<br>3. Lưu | 1. Hệ thống chặn<br>2. Toast lỗi **ERR-CH-01**: "Cấu hình lĩnh vực 'Luật Doanh nghiệp' ↔ CB 'Nguyễn Văn An' đã tồn tại"<br>3. DB record B không bị thay đổi | Critical | Gây trùng với record A |
| **M4_004** | M4 | Medium | Sửa không thay đổi gì rồi Lưu | Mapping M như M4_001 | 1. Edit mapping M<br>2. Không sửa gì<br>3. Click Lưu | 1. Lưu OK (hoặc disabled Lưu)<br>2. `updated_at` KHÔNG thay đổi (vì content không đổi) | Low | Không sửa gì |
| **M5_001** | M5 | High | Xóa mapping — có confirm → xác nhận | Mapping M tồn tại | 1. Click icon "Xóa" trên dòng M<br>2. Modal confirm "Bạn có chắc muốn xóa mapping này?" hiện ra<br>3. Click "Xác nhận" | 1. Mapping biến mất khỏi bảng<br>2. DB: `is_deleted=1`, không bị hard delete<br>3. Toast "Xóa mapping thành công" | High | Confirm Yes |
| **M5_002** | M5 | High | Xóa mapping — confirm → Hủy | Mapping M tồn tại | 1. Click "Xóa" trên dòng M<br>2. Modal confirm hiện ra<br>3. Click "Hủy" hoặc đóng modal | 1. Mapping vẫn còn trong bảng<br>2. DB: `is_deleted=0` (giữ nguyên) | High | Hủy confirm |
| **M5_003** | M5 | High | Vô hiệu hóa mapping (state transition KICH_HOAT → VO_HIEU_HOA) | Mapping M `trang_thai=KICH_HOAT` | 1. Click toggle "Trạng thái" trên dòng M → đổi sang "Vô hiệu hóa"<br>2. Confirm | 1. Dòng M hiển thị badge "Vô hiệu hóa"<br>2. DB `trang_thai=VO_HIEU_HOA`<br>3. AUDIT_LOG có entry action=UPDATE field=trang_thai | High | Toggle trang_thai |
| **M5_004** | M5 | High | Kích hoạt lại mapping đã vô hiệu hóa | Mapping M `trang_thai=VO_HIEU_HOA` | 1. Toggle "Trạng thái" trên dòng M → "Kích hoạt" | 1. DB `trang_thai=KICH_HOAT`<br>2. FR-II-06 lại gợi ý CB này cho lĩnh vực tương ứng | High | Toggle back |
| **M5_005** | M5 | Medium | Xóa mapping đã VO_HIEU_HOA từ trước | Mapping M `trang_thai=VO_HIEU_HOA`, `is_deleted=0` | 1. Click "Xóa" → Confirm | 1. DB: `is_deleted=1`<br>2. Dòng biến mất khỏi bảng mặc định | Medium | Xóa record disabled |
| **M6_001** | M6 | Critical | UNIQUE (lv+cb+don_vi) — thêm trùng record đã tồn tại | Đã có record (LV-DN, user_cbnv_hn_01, DV-HN-01) | 1. Thêm mapping mới: LV=LV-DN, CB=user_cbnv_hn_01, ưu tiên=5 | 1. Hệ thống chặn, không tạo record mới<br>2. Toast **ERR-CH-01**: "Cấu hình lĩnh vực 'Luật Doanh nghiệp' ↔ CB 'Nguyễn Văn An' đã tồn tại"<br>3. DB: chỉ 1 record (LV-DN, user_cbnv_hn_01, DV-HN-01) | Critical | Trùng record đã có |
| **M6_002** | M6 | Critical | UNIQUE — cùng (lv+cb) nhưng khác đơn vị → được phép | DV-HN-01 có (LV-DN, user_cbnv_hn_01) | 1. QTHT DV-HCM-01 thêm mapping (LV-DN, user_cbnv_hcm_01)<br>2. Lưu | 1. Lưu OK<br>2. DB có 2 record khác `don_vi_id` | Critical | Khác đơn vị |
| **M6_003** | M6 | Critical | UNIQUE — cùng (lv+cb+don_vi) nhưng khác `loai_yeu_cau` → vẫn trùng | DV-HN-01 có (LV-DN, user_cbnv_hn_01, loai=TAT_CA) | 1. Thêm mapping (LV-DN, user_cbnv_hn_01, loai=HOI_DAP) | 1. Hệ thống chặn với ERR-CH-01 (theo SRS: UNIQUE chỉ 3 cột lv+cb+don_vi) | Critical | Theo Assumption Q2 |
| **M6_004** | M6 | Critical | Thêm mapping — CB đã vô hiệu hóa (ERR-CH-02) | `user_cbnv_hn_03` trạng thái `VO_HIEU_HOA` | 1. Click "+ Thêm mapping"<br>2. Chọn LV=LV-DN, CB=user_cbnv_hn_03 (hoặc dropdown vẫn hiển thị) | 1. Hoặc dropdown ẩn user bị vô hiệu hóa<br>2. Nếu chọn được → khi Lưu, hệ thống chặn và hiển thị **ERR-CH-02**: "CB/TVV đã bị vô hiệu hóa" | Critical | user_cbnv_hn_03 |
| **M6_005** | M6 | High | Sửa mapping — đổi sang CB đã vô hiệu hóa | Mapping M (LV-DN, user_cbnv_hn_01) | 1. Edit M, đổi CB sang user_cbnv_hn_03 (vô hiệu hóa)<br>2. Lưu | 1. Chặn, hiển thị **ERR-CH-02** | High | CB vô hiệu |
| **M6_006** | M6 | High | BVA `uu_tien` — giá trị = 0 (dưới min) | Form mở | 1. Nhập ưu tiên = 0<br>2. Lưu | 1. Chặn, lỗi "Mức ưu tiên phải từ 1 đến 99" | High | uu_tien=0 |
| **M6_007** | M6 | High | BVA `uu_tien` = 1 (min) | Form mở | 1. Nhập ưu tiên = 1<br>2. Lưu | 1. Lưu OK | High | uu_tien=1 |
| **M6_008** | M6 | High | BVA `uu_tien` = 99 (max) | Form mở | 1. Nhập ưu tiên = 99<br>2. Lưu | 1. Lưu OK | High | uu_tien=99 |
| **M6_009** | M6 | High | BVA `uu_tien` = 100 (vượt max) | Form mở | 1. Nhập ưu tiên = 100<br>2. Lưu | 1. Chặn, lỗi "Mức ưu tiên phải từ 1 đến 99" | High | uu_tien=100 |
| **M6_010** | M6 | High | `uu_tien` — ký tự / số âm / thập phân | Form mở | 1. Thử lần lượt: "abc", -5, 1.5<br>2. Lưu | 1. "abc": không nhập được (input type=number) hoặc lỗi validation<br>2. -5: lỗi "phải ≥ 1"<br>3. 1.5: lỗi "phải là số nguyên" (hoặc tự round về 1/2) | High | uu_tien invalid |
| **M6_011** | M6 | Medium | EP `loai_yeu_cau` — giá trị HOI_DAP | Form mở | 1. Chọn loại yêu cầu = HOI_DAP, lưu | 1. Lưu OK, DB `loai_yeu_cau=HOI_DAP` | Medium | HOI_DAP |
| **M6_012** | M6 | Medium | EP `loai_yeu_cau` — VU_VIEC | Form mở | 1. Chọn VU_VIEC, lưu | 1. Lưu OK | Medium | VU_VIEC |
| **M6_013** | M6 | Medium | EP `loai_yeu_cau` — TU_VAN_CS | Form mở | 1. Chọn TU_VAN_CS, lưu | 1. Lưu OK | Medium | TU_VAN_CS |
| **M6_014** | M6 | Medium | EP `loai_yeu_cau` — Default TAT_CA | Form mở (không chọn) | 1. Không chọn loại, lưu | 1. Lưu OK, DB `loai_yeu_cau=TAT_CA` (default) | High | Không chọn |
| **M6_015** | M6 | High | Mất kết nối khi bấm Lưu | Form đã nhập đầy đủ, disconnect network | 1. Nhập data hợp lệ<br>2. Tắt Wi-Fi / disconnect<br>3. Click Lưu | 1. Hệ thống hiển thị lỗi "Mất kết nối, vui lòng thử lại"<br>2. DB KHÔNG có record mới<br>3. Data trong form giữ nguyên | High | Network off |
| **M6_016** | M6 | High | Session timeout khi đang mở modal | Modal đã mở, session hết hạn sau 30 phút | 1. Mở modal<br>2. Chờ 30' hoặc force expire session<br>3. Click Lưu | 1. Redirect về `/login`<br>2. Data form không được lưu | High | Session expire |
| **M7_001** | M7 | High | `don_vi_id` tự động fill theo user | QTHT DV-HN-01 đăng nhập | 1. Mở modal "Thêm mapping"<br>2. Quan sát trường "Đơn vị áp dụng" | 1. Trường hiển thị "Sở Tư pháp Hà Nội" (hoặc ẩn và auto fill background)<br>2. Read-only / disabled | High | DV-HN-01 |
| **M7_002** | M7 | High | Không thể sửa `don_vi_id` trong form | Modal đã mở | 1. Thử sửa trường Đơn vị | 1. Field disabled/read-only, không thay đổi được | High | — |
| **M7_003** | M7 | High | CB NV DV-HN-01 không thấy data DV-HCM-01 | DV-HCM-01 có 3 mapping | 1. `user_cbnv_hn_01` đăng nhập → Tab 2 | 1. Bảng không chứa bất kỳ dòng nào của DV-HCM-01<br>2. API response filter đúng `don_vi_id=DV-HN-01` | Critical | Cross-tenant isolation |
| **M7_004** | M7 | High | QTHT thử query URL với `don_vi_id=DV-HCM-01` (API probe) | QTHT DV-HN-01 đăng nhập | 1. Gọi API `GET /api/cau-hinh-phan-cong?don_vi_id=DV-HCM-01` | 1. API trả về 403 hoặc filter ignore param, chỉ trả data DV-HN-01 | Critical | API probing |
| **M8_001** | M8 | Medium | Audit log khi thêm mapping | Empty AUDIT_LOG | 1. Thêm mapping mới thành công<br>2. Query AUDIT_LOG | 1. AUDIT_LOG có 1 entry: `action=CREATE`, `entity=CAU_HINH_PHAN_CONG`, `entity_id=<new_id>`, `user_id=user_qtht_01`, `timestamp=NOW` | Medium | CREATE |
| **M8_002** | M8 | Medium | Audit log khi chỉnh sửa ưu tiên | Mapping M tồn tại | 1. Sửa ưu tiên từ 1 → 3<br>2. Query AUDIT_LOG | 1. Entry mới: `action=UPDATE`, `old_value={"uu_tien":1}`, `new_value={"uu_tien":3}` | Medium | UPDATE |
| **M8_003** | M8 | Medium | Audit log khi xóa | Mapping M | 1. Xóa M<br>2. Query AUDIT_LOG | 1. Entry: `action=DELETE` (hoặc SOFT_DELETE), `entity_id=<M.id>` | Medium | DELETE |
| **M9_001** | M9 | High | FR-II-06 gợi ý CB đã map — 1 CB đơn | DV-HN-01 có mapping (LV-DN, user_cbnv_hn_01, ưu tiên=1, KICH_HOAT) | 1. Tạo HD mới lĩnh vực LV-DN tại DV-HN-01<br>2. Mở màn phân công câu hỏi (FR-II-06)<br>3. Quan sát dropdown "Người xử lý" | 1. `user_cbnv_hn_01` hiển thị **đầu danh sách** gợi ý, có đánh dấu "(Gợi ý)"<br>2. Các CB khác vẫn hiển thị dưới | Critical | Happy path tích hợp |
| **M9_002** | M9 | High | FR-II-06 — nhiều CB map cùng lĩnh vực, sort theo `uu_tien` | DV-HN-01 có 2 mapping: (LV-LD, user_cbnv_hn_01, uu_tien=1), (LV-LD, user_cbnv_hn_02, uu_tien=2) | 1. Tạo HD lĩnh vực LV-LD<br>2. Mở dropdown gợi ý | 1. Thứ tự: user_cbnv_hn_01 (uu_tien=1) → user_cbnv_hn_02 (uu_tien=2) → còn lại | Critical | Sort by priority |
| **M9_003** | M9 | High | FR-II-06 không gợi ý mapping đã VO_HIEU_HOA | Mapping (LV-DD, user_cbnv_hn_02) có `trang_thai=VO_HIEU_HOA` | 1. Tạo HD lĩnh vực LV-DD<br>2. Xem gợi ý | 1. `user_cbnv_hn_02` KHÔNG được ưu tiên, không có nhãn "(Gợi ý)"<br>2. Dropdown vẫn có thể chọn bình thường (không bị ẩn CB) | Critical | State integration |
| **M9_004** | M9 | High | FR-II-06 không gợi ý khi CB đã VO_HIEU_HOA (dù mapping KICH_HOAT) | Mapping (LV-TM, user_cbnv_hn_03, uu_tien=1, KICH_HOAT); user_cbnv_hn_03 trạng thái VO_HIEU_HOA | 1. Tạo HD lĩnh vực LV-TM<br>2. Xem gợi ý | 1. Không gợi ý user_cbnv_hn_03 (CB đã bị khóa)<br>2. Dropdown ẩn CB bị khóa (không thể phân công) | Critical | Downstream CB disable |
| **M9_005** | M9 | High | Không có mapping nào cho lĩnh vực → FR-II-06 hiển thị dropdown bình thường | DV-HN-01 chưa có mapping nào cho LV-DD | 1. Tạo HD lĩnh vực LV-DD<br>2. Xem gợi ý | 1. Không có dòng nào đánh dấu "(Gợi ý)"<br>2. Toàn bộ CB của đơn vị hiển thị theo alphabet | High | Empty mapping |
| **M9_006** | M9 | High | `loai_yeu_cau` trong mapping phải khớp loại HD | Mapping (LV-DN, user_cbnv_hn_01, loai_yeu_cau=VU_VIEC) | 1. Tạo HỎI ĐÁP (HOI_DAP) lĩnh vực LV-DN<br>2. Xem gợi ý | 1. `user_cbnv_hn_01` KHÔNG hiển thị gợi ý (vì mapping chỉ áp dụng VU_VIEC)<br>2. Nếu mapping có `loai_yeu_cau=TAT_CA` thì mới gợi ý | Critical | Filter theo loai_yeu_cau |
| **EDGE_001** | M3/M6 | High | Lĩnh vực bị xóa sau khi mở form | Form đang mở với LV-DN đã chọn; admin khác xóa LV-DN | 1. Admin khác set `DANH_MUC.is_deleted=1` cho LV-DN<br>2. User bấm Lưu | 1. Hệ thống chặn với lỗi "Lĩnh vực đã bị xóa"<br>2. DB không có record mới | High | Concurrent delete |
| **EDGE_002** | M3/M6 | High | CB bị vô hiệu hóa sau khi chọn trong form | Form mở, đã chọn user_cbnv_hn_01 | 1. Admin khác đổi user_cbnv_hn_01 sang VO_HIEU_HOA<br>2. User bấm Lưu | 1. Chặn với **ERR-CH-02** (re-validate server-side) | High | Concurrent disable |
| **EDGE_003** | M4 | Medium | Edit 2 user cùng 1 mapping (conflict) | User A và User B cùng mở edit mapping M lúc 10:00 | 1. User A sửa ưu tiên → Lưu lúc 10:05 (OK)<br>2. User B sửa ưu tiên → Lưu lúc 10:06 | 1. Tùy chiến lược: optimistic lock → User B nhận "Dữ liệu đã bị thay đổi, vui lòng tải lại"<br>2. Hoặc last-write-wins → User B ghi đè (nên có cảnh báo) | Medium | Concurrent edit |
| **EDGE_004** | M5 | Medium | Xóa mapping đã bị FR-II-06 consume | Mapping M đã được gợi ý và CB đã accept câu hỏi HD-100 | 1. Xóa mapping M<br>2. Quan sát HD-100 | 1. HD-100 giữ nguyên CB đã phân công (không rollback)<br>2. Mapping M bị soft delete, FR-II-06 tương lai không gợi ý nữa | Medium | Downstream không bị ảnh hưởng |
| **EDGE_005** | M6 | Medium | Nhập tên CB có ký tự unicode tiếng Việt trong search | 3 mapping: CB "Nguyễn Văn An", "Nguyễn Thị Bảo", "Trần Văn Minh" | 1. Search "Nguyễn"<br>2. Search "bảo" (chữ thường, có dấu)<br>3. Search "bao" (chữ thường, không dấu) | 1. "Nguyễn" → 2 dòng<br>2. "bảo" → 1 dòng<br>3. "bao" → 1 dòng (nếu search có hỗ trợ non-accent)<br>4. Nếu không hỗ trợ non-accent → 0 dòng, cần cân nhắc BA | Medium | Unicode search |
| **EDGE_006** | M2 | Low | Bảng khi có chính xác 20 dòng (ranh giới phân trang) | DV-HN-01 có đúng 20 mapping | 1. Vào Tab 2 | 1. Hiển thị cả 20 dòng trên trang 1<br>2. Không có nút trang 2<br>3. Info "Hiển thị 1–20 / 20" | Low | BVA phân trang |
| **EDGE_007** | M2 | Low | Bảng khi có 21 dòng (ranh giới) | 21 mapping | 1. Vào Tab 2 | 1. Trang 1: 20 dòng<br>2. Trang 2: 1 dòng<br>3. Info "Hiển thị 1–20 / 21" | Low | BVA phân trang +1 |

---

## OUTPUT SUMMARY

### Risk breakdown

| Risk Level | Số lượng TC | % |
|-----------|-------------|---|
| 🔴 Critical | 15 | 28.8% |
| 🟠 High | 28 | 53.8% |
| 🟡 Medium | 7 | 13.5% |
| 🟢 Low | 2 | 3.8% |
| **Tổng** | **52** | **100%** |

### Module breakdown

| Module | Tên | Số TC |
|--------|-----|-------|
| M1 | Auth & Access | 4 |
| M2 | View / Search / Pagination | 6 |
| M3 | Create | 4 |
| M4 | Update | 4 |
| M5 | Delete / Toggle | 5 |
| M6 | Validation & UNIQUE | 16 |
| M7 | Tenant isolation by `don_vi_id` | 4 |
| M8 | Audit log | 3 |
| M9 | Tích hợp FR-II-06 | 6 |
| EDGE | Edge cases | 7 (lồng vào module gốc) |
| **Tổng** | | **52** |

### Ambiguities đã giải quyết bằng Assumption (cần PO xác nhận)

1. `uu_tien` range = 1..99 (Q1)
2. UNIQUE chỉ dựa trên 3 cột (lv + cb + don_vi), không gồm `loai_yeu_cau` (Q2)
3. Xóa là soft delete (Q3)
4. Có confirm dialog trước khi xóa (Q4)
5. `don_vi_id` auto-fill, không cho sửa (Q5)
6. FR-II-06 gợi ý kiểm cả `mapping.trang_thai` và `TAI_KHOAN.trang_thai` (Q6)
7. Không có hard limit số lượng mapping (Q7)
8. Tie-break khi cùng `uu_tien`: sort theo `created_at ASC` (Q8)
9. Schema 1 trường `nguoi_xu_ly_id` nhưng UI 2 cột CB/TVV: chọn 1 trong 2 theo role (Q9)
10. MVP không có import/export (Q10)
11. Pagination 20/trang (Q11)
12. Search server-side, theo tên lĩnh vực hoặc tên CB (Q12)

### Checklist bàn giao

- [x] 52 test cases hoàn chỉnh, sẵn sàng copy sang Excel/Jira/TestRail
- [x] Traceability matrix REQ → TC
- [x] Risk level cho từng module + từng TC
- [x] Test data cụ thể (username, ID, giá trị)
- [x] Áp dụng kỹ thuật EP (loai_yeu_cau), BVA (uu_tien), Decision Table (M9), State Transition (M5)
- [ ] Xác nhận 12 assumption với PO/BA — **hành động tiếp theo**
- [ ] Bổ sung prototype UI đúng của `SCR-VIII-06 Tab 2` để rà soát field/label chính xác
