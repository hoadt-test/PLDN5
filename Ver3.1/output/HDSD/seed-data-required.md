# Yêu cầu seed dữ liệu cho QA chụp màn HDSD

> **Mục đích**: Cung cấp dữ liệu mẫu trên môi trường test để QA chụp ảnh minh hoạ 49 marker HDSD đang bị SKIP.
> **Người nhận**: Dev / DevOps phụ trách seed env test HTPLDN.
> **Người gửi**: QA Automation Lead — `duynv050600@gmail.com`.
> **Ngày**: 2026-05-12.

---

## 1. Bối cảnh

- 4 file Hướng dẫn sử dụng (HDSD) `huong-dan-{can-bo-nghiep-vu+nguoi-ho-tro,can-bo-phe-duyet,mang-luoi-tu-van,qtht}.md` đang chứa 99 marker `📷 [ẢNH-...]`.
- Pipeline tự động đã chụp + embed inline thành công **50/99**. **49 còn lại bị SKIP** vì env STP-AG (Sở Tư pháp An Giang) thiếu dữ liệu nghiệp vụ ở các state đặc thù, hoặc thiếu account TVV.
- Sau khi dev seed xong các record bên dưới, QA sẽ re-run pipeline để chụp nốt.

## 2. Môi trường cần seed

| Mục | Giá trị |
|---|---|
| URL | `http://103.172.236.130:3000` |
| Scope chính | **STP-AG** (Sở Tư pháp An Giang) — vì 3/4 file HDSD viết từ góc cb_nv_dp_01, cb_pd_dp_01, nht_01 đều thuộc đơn vị này |
| Account QA dùng chụp | `cb_nv_dp_01`, `nht_01`, account TVV mới (xem mục C), `huongcg` (CG), `qtht_01` |
| DN test có sẵn | `1234567001`, `9999999990`, `9999999991` |
| Password chung | `Secret@123` · OTP cố định: `666666` |

## 3. Nguyên tắc seed

- **Tối thiểu 1 record / state** cho mỗi yêu cầu — QA chỉ cần 1 case minh hoạ để chụp, không cần phủ test data.
- **Scope đơn vị**: tất cả record gắn `STP-AG` (Sở Tư pháp An Giang) trừ khi nói khác.
- **Audit log**: với record state đã tiến triển, prefer có ≥ 2 transition để chụp "Thẻ lịch sử" trông thật.
- **FK ràng buộc**: nếu cần DN, lĩnh vực, biểu mẫu, kế hoạch ĐG → ưu tiên dùng record có sẵn; chỉ tạo mới khi chưa có.
- **Naming**: prefix `HDSD-` cho data seed riêng cho mục đích này để QA dễ filter và dev dễ teardown.

---

## A. Seed nghiệp vụ (36 marker)

### A.1 Hỏi đáp — module FR-II (4 marker)

| ID gợi ý | State (SM-HOIDAP) | Owner | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|---|
| `HDSD-HD-001` | `MOI_TIEP_NHAN` | scope STP-AG, **chưa có cb_nv claim** | DN `1234567001` gửi 1 câu hỏi lĩnh vực Lao động, có tiêu đề + nội dung text ≥ 50 ký tự | `ẢNH-CBNV-UC12` (chi tiết hỏi đáp với nút **Tiếp nhận**) |
| `HDSD-HD-002` | `DANG_XU_LY` | `cb_nv_dp_01` claim | Câu hỏi đã được claim, có **≥ 2 audit log entry** (Tiếp nhận → Đang xử lý) | `ẢNH-CBNV-UC13` (chi tiết có thẻ lịch sử) |
| `HDSD-HD-003` | `DANG_XU_LY` | `cb_nv_dp_01` claim | Câu hỏi đang ở bước soạn phản hồi (form trống chưa submit) — QA cần chụp trình soạn thảo có nút **Chèn mẫu** và **Gửi duyệt** | `ẢNH-CBNV-UC16` |
| `HDSD-HD-004` | `CHO_PHAN_CONG` | scope STP-AG | Câu hỏi cần phân công NHT chuyên môn — phải có ≥ 2 NHT chuyên môn STP-AG khả dụng để hiện trong gợi ý modal | `ẢNH-CBNV-UC15` (modal phân công có gợi ý ứng viên) |

### A.2 Đào tạo — module FR-III (7 marker)

| ID gợi ý | State / Loại record | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|
| `HDSD-KH-001` | Khoá học state `DANG_MO_DANG_KY` | Khoá học trong scope STP-AG, có **≥ 3 đăng ký** trong đó ≥ 1 đăng ký state `CHO_DUYET` | `ẢNH-CBNV-UC22` (danh sách đăng ký chờ duyệt) |
| `HDSD-KH-002` | Khoá học state `DANG_DIEN_RA` | Có **≥ 3 buổi lịch học** đã sắp (có ngày/giờ/giảng viên/địa điểm) | `ẢNH-CBNV-LICHHOC` (lịch học) |
| `HDSD-KH-003` | Khoá học `DANG_DIEN_RA` đã có buổi qua | Có **≥ 1 phiên điểm danh** + **≥ 1 bài kiểm tra đã chấm điểm** | `ẢNH-CBNV-UC24` (bảng điểm danh/kiểm tra) |
| `HDSD-NHCH-001` | Ngân hàng câu hỏi đào tạo | Tạo ngân hàng câu hỏi (≥ 10 câu) gắn với 1 chương trình đào tạo — verify URL `/dao-tao/ngan-hang-cau-hoi` hoặc menu chứa ngân hàng câu hỏi cho cb_nv_dp_01 | `ẢNH-CBNV-UC28` |
| `HDSD-DEKT-001` | Đề kiểm tra | Trên khoá học có kiểm tra (HDSD-KH-002 hoặc 003), tạo 1 đề kiểm tra mẫu trạng thái nháp | `ẢNH-CBNV-DEKT` (form tạo đề kiểm tra) |
| `HDSD-GV-001` | Giảng viên/Trợ giảng | **≥ 3 giảng viên** trong scope STP-AG (hoặc khả dụng cho STP-AG chọn), kèm thông tin chuyên môn | `ẢNH-CBNV-UC30` (danh sách giảng viên) |
| `HDSD-KQDT-001` | Kết quả đào tạo | **≥ 1 khoá học hoàn thành** có **≥ 5 học viên** đã có kết quả (Đạt/Không đạt) | `ẢNH-CBNV-UC36` (tổng hợp kết quả đào tạo) |

### A.3 Mạng lưới tư vấn — module FR-IV (3 marker)

| ID gợi ý | Loại record | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|
| `HDSD-TVV-001` | TVV state `MOI_DANG_KY` | TVV mới đăng ký, scope phù hợp STP-AG, đầy đủ hồ sơ + năng lực + chuyên môn → chờ duyệt | `ẢNH-CBNV-UC41` (hồ sơ TVV mới đăng ký) |
| `HDSD-TVV-002` | TVV state `HOAT_DONG` (đầy đủ thẻ) | TVV hoạt động trong STP-AG, có dữ liệu cả 4 thẻ: **Thông tin / Năng lực / Lịch sử hỗ trợ (≥ 2 VV) / Đánh giá (≥ 1 điểm)** | `ẢNH-CBNV-UC43` (chi tiết TVV 4 thẻ) |
| `HDSD-VV-001` | VV state `HOAN_THANH` | VV đã hoàn thành, có TVV được gán → kích hoạt modal đánh giá TVV cho cb_nv_dp_01 | `ẢNH-CBNV-UC47` (modal đánh giá TVV) |

### A.4 Vụ việc — module FR-V (4 marker)

| ID gợi ý | State (SM-VUVIEC) | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|
| _(không cần seed)_ | — | UC54 = form tạo VV thủ công, chỉ cần env có sẵn lĩnh vực + DN — QA mở modal "Thêm vụ việc" | `ẢNH-CBNV-UC54` (biểu mẫu nhập VV thủ công) |
| `HDSD-VV-002` | `CHO_TIEP_NHAN` | VV thuộc STP-AG, hồ sơ DN cần kiểm tra → khi mở chi tiết hiện **checklist 6 hạng mục** | `ẢNH-CBNV-UC56` (checklist 6 hạng mục) |
| `HDSD-VV-003` | `CHO_PHAN_CONG` | VV đã tiếp nhận, chờ phân công — có **≥ 2 TVV** + **≥ 1 tổ chức TV** trong gợi ý để chụp modal 2 thẻ | `ẢNH-CBNV-UC59` (modal phân công Cá nhân/Tổ chức) |
| `HDSD-VV-004` | VV đang TVCS có TLPL | VV state `DANG_TU_VAN_CS`, có ≥ 1 file tư liệu pháp lý gán vào thẻ TLPL | `ẢNH-CBNV-UC152` (thẻ Tư liệu pháp lý) |

### A.5 Chi phí — module FR-VI (2 marker)

| ID gợi ý | State (SM-HSCT) | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|
| `HDSD-HSCT-001` | `CHO_XU_LY` | HSCT thuộc STP-AG, có hồ sơ đính kèm → trong chi tiết hiện **checklist kiểm tra hồ sơ** | `ẢNH-CBNV-UC70` |
| `HDSD-HSCT-002` | `DANG_DANH_GIA` | HSCT đã phân công CB đánh giá, có **bảng đánh giá theo tiêu chí** (≥ 3 tiêu chí) | `ẢNH-CBNV-UC72` |

### A.6 Đánh giá hiệu quả — module FR-VIII (3 marker)

| ID gợi ý | State (SM-DOTDG) | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|
| `HDSD-DOT-001` | `LAP_KE_HOACH` | Đợt ĐG mới lập, có **≥ 3 đối tượng được ĐG** trong scope STP-AG, chờ phân công người ĐG | `ẢNH-CBNV-UC85` (UI phân công người ĐG) |
| `HDSD-DOT-002` | `DANG_DANH_GIA` | Đợt ĐG có cb_nv_dp_01 được phân công làm người chấm điểm (≥ 2 tiêu chí) | `ẢNH-CBNV-UC88` (trang chấm điểm) |
| `HDSD-DOT-003` | `HOAN_THANH` | Đợt ĐG đã hoàn thành toàn bộ ≥ 3 đối tượng, có **báo cáo tổng kết tự động sinh** | `ẢNH-CBNV-UC89` (báo cáo tổng kết) |

### A.7 Biểu mẫu (1 marker)

| ID gợi ý | Yêu cầu chi tiết | Marker chụp |
|---|---|---|
| `HDSD-BM-001` | **1 thư mục biểu mẫu** có ≥ 5 file đính kèm (PDF/DOCX) công khai → QA click vào thư mục để chụp chi tiết | `ẢNH-CBNV-UC95` (biểu mẫu trong thư mục) |

### A.8 Hồ sơ pháp lý + CT HTPLDN (3 marker)

| ID gợi ý | State | Yêu cầu chi tiết | Marker chụp |
|---|---|---|---|
| `HDSD-HSPL-001` | — | DN trong scope STP-AG (DN `1234567001`?) có **≥ 3 hồ sơ pháp lý** đính kèm (giấy phép, điều lệ, …) | `ẢNH-CBNV-UC150` (HSPL của 1 DN) |
| `HDSD-CT-001` | `DANG_THUC_HIEN` | Chương trình HTPLDN trong scope STP-AG, có **≥ 1 đợt báo cáo** đã lập | `ẢNH-CBNV-UC165` (thẻ Đợt báo cáo) |
| `HDSD-CT-002` | `DANG_THUC_HIEN` | Cùng CT trên, mở form **lập báo cáo kết quả** thực hiện | `ẢNH-CBNV-UC166` |

### A.9 Phụ trợ TVV (2 marker thuộc file TVCG)

| ID gợi ý | State | Yêu cầu | Marker chụp |
|---|---|---|---|
| `HDSD-VV-TVV-001` | `DANG_XU_LY` | VV được phân công cho **TVV account `HDSD-TVV-acct-01`** (xem mục C bên dưới) | `ẢNH-TVCG-UC65-TVV` (Cập nhật kết quả) |
| `HDSD-HSCT-TVV-001` | `DANG_THAM_DINH` | HSCT được phân công thẩm định cho TVV account đó | `ẢNH-TVCG-UC76-TVV` (Thẩm định HSCT) |

---

## B. Phân quyền (5 marker)

### B.1 CG xem TVCS

| Vấn đề | Hiện trạng | Cần làm |
|---|---|---|
| Account `huongcg` (role `CG`) truy cập menu **Tư vấn chuyên sâu** (`/tv-chuyen-sau`) → **403 Forbidden** | Chưa phân quyền CG xem TVCS | Dev xác nhận với BA: role CG có được xem TVCS không? Nếu **có** → bật permission `tu-van-chuyen-sau:view` cho role CG. Nếu **không** → QA mark SPEC-CLARIFY (đóng marker tương ứng). |

Marker phụ thuộc (5):
- `ẢNH-TVCG-UC48-CG` (Lịch sử yêu cầu TVCS chuyên gia đã làm — **cần kèm seed `HDSD-TVCS-CG-001`**: 1 yêu cầu TVCS state `HOAN_THANH` gán cho huongcg)
- `ẢNH-TVCG-UC60-CG` (chi tiết yêu cầu TVCS chờ CG xác nhận — seed 1 yêu cầu state `CHO_CHUYEN_GIA_XAC_NHAN`)
- `ẢNH-TVCG-UC65-CG` (Cập nhật KQ TVCS — seed 1 yêu cầu state `DANG_TU_VAN`)
- `ẢNH-TVCG-UC147-CG` (Nội dung TVCS danh sách — chỉ cần permission + ≥ 3 bản TVCS public)
- `ẢNH-TVCG-UC148-CG` (Tìm kiếm TVCS — cần permission + ≥ 3 bản TVCS public)
- `ẢNH-TVCG-UC152-CG` (TLPL của 1 VV — cần permission + 1 VV TVCS có TLPL)

---

## C. Account TVV mới (3 marker)

### C.1 Vấn đề

Trong `c:\HoaAG\LuatDN5\Ver3.1\input\users.csv` hiện **không có account nào role `TVV`**:
- Có `huongcg` (CG)
- Có `nht_01`, `nht_02`, `nht_btp_tw_audit_r30` (NHT)
- **Không có `tvv_*`**

### C.2 Yêu cầu

Tạo **1 account TVV** thật trong env + thêm vào CSV:

| Field | Giá trị gợi ý |
|---|---|
| username | `HDSD-TVV-acct-01` _hoặc_ `tvv_dp_ag_01` |
| password | `Secret@123` |
| email | `tvv_dp_ag_01@htpldn.test` |
| ho_ten | `TVV Test An Giang 01` |
| trang_thai | `HOAT_DONG` |
| loai_tai_khoan | `TVV` |
| don_vi_ma | `STP-AG` |
| don_vi | `Sở Tư pháp An Giang` |
| vai_tro | `TVV` |
| ngay_tao | `2026-05-12 ...` |

Có thể tạo qua:
- **Cách A** (khuyến nghị): seed trực tiếp DB cùng các seed khác.
- **Cách B**: chạy flow UC120 (TVV tự đăng ký) + flow UC42 (NHT/cb_nv duyệt) → tạo TVV mới qua UI thật.

### C.3 Marker phụ thuộc

- `ẢNH-TVCG-UC65-TVV` (đã liệt trong A.9)
- `ẢNH-TVCG-UC76-TVV` (đã liệt trong A.9)
- `ẢNH-TVCG-UC159-TVV` (đợi `HDSD-HDTV-TVV-001` — 1 hợp đồng TV gán cho TVV này)

Bổ sung seed:

| ID gợi ý | Yêu cầu |
|---|---|
| `HDSD-HDTV-TVV-001` | 1 hợp đồng tư vấn state `DANG_HIEU_LUC` gán cho `HDSD-TVV-acct-01` |

---

## D. UI gap chờ BA/dev xác nhận (KHÔNG cần seed)

> Đây là 8 marker liên quan đến trang/menu **có thể chưa được implement**. Không cần seed; cần BA/dev xác nhận URL thật hoặc đóng marker:

| Marker | Vấn đề | Action |
|---|---|---|
| `ẢNH-QTHT-UC114` (Phạm vi DL riêng) | `/quan-tri/pham-vi-du-lieu` không tồn tại | BA xác nhận spec — phân quyền hợp nhất qua Vai trò? |
| `ẢNH-QTHT-UC115` (Cây quyền chức năng) | Trang riêng không tồn tại | BA xác nhận — quản lý qua trang Vai trò? |
| `ẢNH-TVCG-UC123` (Tài khoản của tôi) | `/tai-khoan-cua-toi` → 404 | Dev confirm URL thật cho trang cá nhân |
| `ẢNH-TVCG-UC43-TVV` / `UC43-CG` (Hồ sơ của tôi) | `/ho-so-cua-toi` → 404 | Dev confirm URL thật cho trang hồ sơ cá nhân TVV/CG |
| `ẢNH-TVCG-UC159-TVV` (HĐ TV của tôi) | `/hop-dong-tv/danh-sach` redirect dashboard với TVV | Dev xác nhận route menu cho TVV xem HĐ TV |
| `ẢNH-CBNV-UC73` (Hồ sơ thanh toán) | Menu riêng không tìm thấy | BA xác nhận — gộp trong Chi trả chi phí? |
| `ẢNH-CBNV-UC159` (Quản lý HĐ TV) | `/hop-dong-tv/danh-sach` redirect dashboard với cb_nv_dp_01 | Dev xác nhận route |
| `ẢNH-CBNV-TCTV` (Tổ chức TV) | `/to-chuc-tv/danh-sach` → 404 | Dev confirm route + menu sidebar |

---

## E. Khác — MailHog API (1 marker)

| Marker | Vấn đề | Action |
|---|---|---|
| `ẢNH-QTHT-VIII26` (Đặt lại mật khẩu) | Cần token reset password trong link email | Mở endpoint MailHog API (`http://103.172.236.130:8025/api/v2/messages`) cho QA automation, hoặc dev cung cấp endpoint trả về token theo email |

---

## F. BUG follow-up cần dev fix (1 marker)

### F.1 BUG-VV-UC65-NHT — backend `GET /api/v1/vu-viecs/:id` trả 403 cho NHT (Critical)

| Trường | Chi tiết |
|---|---|
| **Marker chặn** | `ẢNH-CBNV-UC65` (Trang cập nhật kết quả vụ việc) |
| **Date phát hiện** | 2026-05-12 (re-run với `nht_01`) |
| **Account thử** | `nht_01` — Phùng Thị NHT An Giang, role NHT/DP STP-AG |
| **Data có đủ?** | ✅ Account có **7 VV phân công** (4 `DANG_XU_LY` / 1 `CHO_PHE_DUYET` / 2 `HOAN_THANH`) — KHÔNG cần seed. |
| **Permission có đủ?** | ✅ `cap-nhat-ket-qua_ket_qua_vu_viec`, `update_ket_qua_vu_viec`, `create_ket_qua_vu_viec`, `hoan-thanh_vu_viec` đã hiện diện trong `localStorage.auth-store`. |
| **List API** | ✅ `GET /api/v1/vu-viecs` → **200 OK** (NHT thấy danh sách 7 VV) |
| **Single-record API** | ❌ `GET /api/v1/vu-viecs/{id}` → **403 Forbidden** với cả 3 VV thử khác nhau (LIFECYCLE-DXL, LIFECYCLE-CPD, DN-002) |
| **Hệ quả FE** | FE catch 403 → redirect `/403` page. NHT không vào được chi tiết bất kỳ VV nào → KHÔNG mở được tab/accordion Cập nhật kết quả. |
| **SRS reference** | `srs-fr-05-vu-viec-v3.1.md:1054` — UC65 = SCR-V.I-03 Accordion 6 trong trang chi tiết VV (màn DUY NHẤT, không có route thay thế). |
| **Quan hệ với BUG cũ** | Follow-up của **BUG-VV-A3-003** (memory `fr05_w32_phase_b_round2_2026-05-10.md`) — bug cũ chỉ fix list API; single-record API vẫn 403. |
| **Severity** | **Critical** — chặn nghiệp vụ NHT cốt lõi (NHT không thể xem chi tiết VV được phân công). |
| **Action** | Dev fix policy authorization cho `GET /api/v1/vu-viecs/{id}` để cho phép NHT (role NHT) xem chi tiết VV mà họ được phân công. Sau khi fix xong → ping QA Lead re-run marker UC65. |

---

## G. Tóm tắt deliverable mong đợi từ dev

| # | Hạng mục | Số record | Mức ưu tiên |
|---|---|---|---|
| 1 | Seed 36 record nghiệp vụ STP-AG (mục A) | ≥ 36 (ưu tiên 1 record/state) | **HIGH** |
| 2 | Tạo 1 account TVV mới (mục C) + 1 hợp đồng TV gán cho TVV đó | 1 account + 1 HĐ TV | **HIGH** |
| 3 | Cấu hình permission CG xem TVCS (mục B) hoặc xác nhận spec | 1 quyết định | **MEDIUM** |
| 4 | Xác nhận 8 UI gap (mục D) | 1 quyết định cho mỗi gap | **MEDIUM** |
| 5 | **Fix BUG-VV-UC65-NHT** — backend 403 single-record API cho NHT (mục F) | 1 fix policy | **HIGH (Critical)** |
| 6 | Mở endpoint email/MailHog (mục E) | 1 endpoint | **LOW** (1 marker) |

**Sau khi dev seed xong** → ping QA Lead → QA re-run pipeline `prompt-embed-screenshots.md` cho 4 file HDSD → cập nhật ảnh embed mới và đóng SKIP tail-note tương ứng.

---

## Liên hệ
- QA Automation Lead: `duynv050600@gmail.com`
- File HDSD: `c:\HoaAG\LuatDN5\Ver3.1\output\HDSD\`
- Backup file gốc (trước embed): `huong-dan-*.backup-20260512-*.md` cạnh từng file
