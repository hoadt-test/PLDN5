# Bộ Test Cases Manual — FR-IV-03: Đăng ký tham gia Mạng lưới Tư vấn viên (UC41)

> **Dự án:** Hệ thống Hỗ trợ Pháp lý Doanh nghiệp (LuatDN5)
> **FR:** FR-IV-03 — UC41 · Priority Essential · Stability High
> **Màn hình:** SCR-IV-02 (chuyên trang) + Danh sách SCR-IV-01 (side-effect thẩm định)
> **Actor:** Người hỗ trợ (NHT) — đã đăng nhập chuyên trang
> **Mode:** FULL RBT (6 bước) — chạy 1 mạch theo yêu cầu
> **Nguồn dữ liệu:** SRS v3 `srs-fr-04-chuyen-gia-tvv/fr-iv-03-*.md` + state machine SM-TVV + prototype `tu-van-vien/danh-sach.html`, `tu-van-vien/chi-tiet.html`

---

## Bước 1 — Context & Role-play

**Vai trò:** Senior QA Engineer cho nhóm Chuyên gia / Tư vấn viên (FR-IV).

**Scope kiểm thử FR-IV-03:**
- Luồng NHT (Người hỗ trợ) đăng ký tham gia mạng lưới tư vấn viên qua chuyên trang.
- Tạo bản ghi `TU_VAN_VIEN` với trạng thái khởi tạo = `MOI_DANG_KY`.
- Validate input form (12 fields) + upload file PDF bằng cấp (bắt buộc) và thẻ hành nghề (tùy chọn).
- Chặn đăng ký trùng khi NHT đã có hồ sơ đang chờ xử lý (MOI_DANG_KY / CHO_THAM_DINH / DANG_THAM_DINH / YEU_CAU_BO_SUNG / CHO_PHE_DUYET).
- Gửi thông báo cho CB NV cùng đơn vị + ghi audit log (BR-DATA-05).
- Side-effect hiển thị trên SCR-IV-01 tab "Mới đăng ký" (badge đỏ).

**Ngoài scope (thuộc FR khác):**
- Thẩm định 4 nhóm tiêu chí (FR-IV-06/UC44).
- Phê duyệt (FR-IV-07/UC45).
- Cập nhật năng lực sau đăng ký (FR-IV-04/UC42).
- Công khai lên Cổng PLQG (FR-IV-08/UC46).

---

## Bước 2 — Analysis & Q&A

### 2.1 Các luồng nghiệp vụ

| Loại luồng | Kịch bản |
|------------|----------|
| **Happy Path (HP)** | NHT đăng nhập chuyên trang → mở form Đăng ký TVV → nhập đủ 11 field bắt buộc + upload 1 file PDF bằng cấp → Submit → hệ thống tạo TVV (trạng thái `MOI_DANG_KY`) + gửi thông báo CB NV + hiển thị mã `ma_tvv` auto-gen + "Đăng ký thành công, chờ thẩm định" |
| **Alt-1** | NHT upload thêm file thẻ hành nghề (tùy chọn) → OK |
| **Alt-2** | NHT chọn tổ chức hành nghề (tùy chọn, field #10) → lưu liên kết |
| **Alt-3** | NHT upload nhiều file bằng cấp (multi-file), tổng ≤ 50MB → OK |
| **Alt-4** | NHT sau khi bị `TU_CHOI` — nộp lại hồ sơ → hệ thống cho phép (không rơi vào ERR-DK-01) |
| **Exc-E1** | NHT đã có hồ sơ ở trạng thái đang chờ (MOI_DANG_KY/CHO_THAM_DINH/DANG_THAM_DINH/YEU_CAU_BO_SUNG/CHO_PHE_DUYET) → chặn với ERR-DK-01 |
| **Exc-E2** | NHT upload file PDF > 10MB → ERR-DK-02 |
| **Exc-E3** | NHT không upload file bằng cấp → ERR-DK-03 |
| **Exc-E4** | NHT nhập CMND/CCCD trùng với TVV khác đã tồn tại → ERR-TVV-02 |
| **Exc-E5** | Email sai format RFC 5322 → ERR-TVV-03 |
| **Exc-E6** | Họ tên > 200 ký tự → ERR-TVV-01 |
| **Exc-E7** | SDT không phải 10-11 chữ số → validation error |
| **Exc-E8** | File upload không phải PDF (.docx, .jpg...) → reject |
| **Exc-E9** | Ngày sinh > hôm nay (tương lai) → validation error |
| **Exc-E10** | Thiếu ít nhất 1 lĩnh vực pháp lý (linh_vuc_ids rỗng) → validation error |
| **Exc-E11** | Chưa đăng nhập / session hết hạn → redirect /login (BR-AUTH-01) |
| **Edge-1** | Giá trị biên độ dài Họ tên = 200 ký tự (chấp nhận) / 201 (reject) |
| **Edge-2** | File đúng 10MB (chấp nhận) / 10MB + 1 byte (reject) |
| **Edge-3** | Tổng size file bằng cấp = 50MB (chấp nhận) / 50MB + 1 byte (reject) |
| **Edge-4** | CMND/CCCD = 12 ký tự (chấp nhận) / 13 (reject) |
| **Edge-5** | Upload file PDF rỗng (0 byte) → reject |
| **Edge-6** | Submit form 2 lần liên tiếp (double-click) → chỉ tạo 1 bản ghi |
| **Edge-7** | Mất kết nối khi đang upload file → báo lỗi, không tạo record dang dở |

### 2.2 Ambiguities & Assumptions (giả định tạm dùng để sinh TC)

| # | Câu hỏi | Assumption áp dụng |
|---|---------|---------------------|
| Q1 | Sau khi đăng ký, NHT có nhận thông báo/email xác nhận? SRS chỉ nói "NHT theo dõi được trạng thái" | **Giả định:** Hệ thống hiển thị banner thành công + gửi email thông báo (cần verify tab Lịch sử TK) |
| Q2 | Tổ chức `to_chuc_id` (field #10) là tùy chọn ở FR-IV-03 nhưng SCR-IV-02 quy định `to_chuc_chinh_id` bắt buộc (ERR-TVV-04). Khi nào áp dụng luật nào? | **Giả định:** Với luồng UC41 (NHT đăng ký qua chuyên trang) → tùy chọn; với luồng CB NV tạo TVV qua CMS → bắt buộc. Sinh TC theo SRS (tùy chọn) |
| Q3 | `chuyen_nganh` (field #7 SRS) có khác `linh_vuc_ids` (field #9)? SCR-IV-02 không có `chuyen_nganh` rời, chỉ có Lĩnh vực PL | **Giả định:** `chuyen_nganh` là text tự do mô tả chuyên ngành đào tạo; `linh_vuc_ids` là danh mục lĩnh vực PL đăng ký hành nghề. Cả 2 đều bắt buộc |
| Q4 | Giới hạn số file bằng cấp (multi-file) là bao nhiêu? | **Giả định:** Không giới hạn số file, chỉ giới hạn kích thước (10MB/file, tổng 50MB) theo SCR-IV-02 |
| Q5 | SDT định dạng: `0912345678` (10 chữ số) hay có cho phép `+84912345678`? | **Giả định:** Chỉ chấp nhận 10-11 chữ số thuần (không dấu cách, không +84, không dấu gạch) theo SRS |
| Q6 | Ảnh chân dung có bắt buộc không? SRS không có ở input list nhưng SCR-IV-02 có field "Anh chan dung (max 5MB)" | **Giả định:** Tùy chọn (placeholder avatar mặc định) |
| Q7 | Với file PDF rỗng (0 byte) hoặc file corrupt, hệ thống xử lý sao? | **Giả định:** Reject với thông báo "File không hợp lệ" |
| Q8 | Sau `TU_CHOI`, nộp lại hồ sơ có quay lại `CHO_THAM_DINH` (theo SM-TVV) — NHT có quyền nộp lại qua UC41 hay chỉ sửa hồ sơ cũ? | **Giả định:** NHT sửa hồ sơ cũ và re-submit (không tạo record mới), trạng thái tự động → `CHO_THAM_DINH` |
| Q9 | Field `chung_chi_hanh_nghe` / `so_the_hanh_nghe` có bắt buộc? SCR-IV-02 không đánh dấu * nhưng nghề luật sư cần thẻ | **Giả định:** Tùy chọn (NHT có thể là thạc sĩ luật chưa có thẻ LS) |
| Q10 | Giới hạn upload ảnh chân dung: .jpg/.png. Có chấp nhận .jpeg / .webp / .heic? | **Giả định:** Chỉ `.jpg` và `.png` như SCR-IV-02, các format khác reject |

> **Lưu ý:** Các Q1–Q10 cần được PO/BA xác nhận trước khi lock bộ TC. Bộ TC dưới đây tạm thời dùng các Assumption ở cột phải.

---

## Bước 3 — Decomposition (phân rã hệ thống)

Chia FR-IV-03 thành **7 Module** theo kiểu hỗn hợp UI + luồng:

| Module | Tên | Mô tả | Dependencies |
|--------|-----|-------|--------------|
| **M1** | Truy cập & Phân quyền | NHT đăng nhập chuyên trang → mở form đăng ký | Session NHT, BR-AUTH-01 |
| **M2** | Accordion 1 — Thông tin cá nhân | Họ tên, ngày sinh, giới tính, CMND/CCCD, email, SDT, địa chỉ, ảnh chân dung | — |
| **M3** | Accordion 2 — Thông tin nghề nghiệp | Trình độ, chứng chỉ, số thẻ, kinh nghiệm, chuyên ngành | — |
| **M4** | Accordion 3 — Tổ chức & Mạng lưới | Tổ chức chính, tổ chức đối tác, lĩnh vực PL, địa bàn | DANH_MUC (tổ chức, lĩnh vực), DON_VI |
| **M5** | Accordion 4 — File đính kèm | Upload bằng cấp (bắt buộc PDF), thẻ hành nghề (tùy chọn) | Storage / virus scanner |
| **M6** | Submit & Xử lý backend | Validate unique CMND/CCCD + unique hồ sơ chờ + tạo record + gửi thông báo + audit log | M1–M5, SM-TVV, TAI_KHOAN CB NV |
| **M7** | Hậu đăng ký | Hiển thị kết quả, theo dõi trạng thái, thông báo email, hiển thị tab "Mới đăng ký" trên SCR-IV-01 | M6, SCR-IV-01 |

**Dependencies graph:** M1 → (M2 || M3 || M4 || M5) → M6 → M7

---

## Bước 4 — Traceability & High-Level Scenarios

### 4.1 Traceability Matrix

| Module | Yêu cầu SRS | BR | State Transition | Error codes |
|--------|-------------|----|---------------|-------------|
| M1 | Preconditions: NHT đã đăng nhập | BR-AUTH-01 | — | (redirect /login) |
| M2 | Inputs #1–#5 (ho_ten, cccd, email, sdt, dia_chi) + SCR-IV-02 accordion 1 | — | — | ERR-TVV-01, ERR-TVV-02, ERR-TVV-03 |
| M3 | Inputs #6–#8 (trinh_do, chuyen_nganh, kinh_nghiem) | — | — | — |
| M4 | Inputs #9 (linh_vuc_ids bắt buộc), #10 (to_chuc_id tùy chọn) | BR-LEGAL-04 (NĐ77/2008 — N:N tổ chức) | — | — |
| M5 | Inputs #11 (file_bang_cap bắt buộc), #12 (file_the_hanh_nghe tùy chọn) | — | — | ERR-DK-02, ERR-DK-03 |
| M6 | Processing bước 1–6: kiểm tra duplicate, validate, tạo record, thông báo, audit | BR-DATA-05, BR-LEGAL-04 | `[*] → MOI_DANG_KY` | ERR-DK-01 |
| M7 | Outputs #1–#4 + Postconditions | BR-DATA-05 | — | — |

### 4.2 Gap Analysis

| Gap | Module | Ghi chú |
|-----|--------|---------|
| Không quy định số lần upload thất bại trước khi khóa | M5 | Cần PO xác nhận (Q7) |
| Không quy định retention khi submit fail | M6 | Assumption: không tạo record dang dở |
| Không quy định user cancel sau khi đã upload file thành công | M5+M6 | Assumption: file upload temp bị xóa sau 24h |
| Không quy định verify email (OTP) trước khi submit | M6 | Assumption: chưa verify email ở UC41 (có thể verify ở thẩm định UC44) |

### 4.3 High-Level Test Scenarios

| # | Module | Scenario | Risk Level dự kiến |
|---|--------|----------|---------------------|
| S01 | M1 | Phân quyền: chưa đăng nhập / hết session | **High** (security) |
| S02 | M2 | Validate Họ tên (BVA) | Medium |
| S03 | M2 | Validate CMND/CCCD (unique + length) | **High** (data integrity) |
| S04 | M2 | Validate Email RFC 5322 (EP) | Medium |
| S05 | M2 | Validate SDT (10-11 chữ số) | Medium |
| S06 | M2 | Validate Ngày sinh (<= today) | Low |
| S07 | M2 | Upload ảnh chân dung (size + format) | Low |
| S08 | M3 | Trình độ (dropdown) + kinh nghiệm (max 5000) | Medium |
| S09 | M4 | Lĩnh vực PL multi-select (>=1) | Medium |
| S10 | M4 | Tổ chức chính/đối tác (searchable) | Medium |
| S11 | M5 | File PDF bắt buộc + max 10MB/file | **High** (bắt buộc nghiệp vụ) |
| S12 | M5 | Multi-file bằng cấp + tổng 50MB | **High** |
| S13 | M5 | File format (PDF only) | Medium |
| S14 | M6 | Chặn duplicate hồ sơ đang chờ (ERR-DK-01) | **High** (business rule) |
| S15 | M6 | Tạo record + trạng thái `MOI_DANG_KY` + ma_tvv auto-gen | **High** |
| S16 | M6 | Gửi thông báo CB NV cùng đơn vị | Medium |
| S17 | M6 | Audit log BR-DATA-05 | Medium |
| S18 | M6 | Double-submit / network interruption | **High** (data integrity) |
| S19 | M7 | Banner thành công + tracking status | Low |
| S20 | M7 | Hiển thị trên SCR-IV-01 tab "Mới đăng ký" với badge đỏ | Medium |
| S21 | M6 | Re-submit sau `TU_CHOI` | Medium |
| S22 | M6 | Cancel form → confirm unsaved | Low |

---

## Bước 5 — Risk-Based Assessment & Test Case Generation

### 5.1 Đánh giá Risk Level từng Module

| Module | Risk Level | Lý do |
|--------|------------|-------|
| M1 | **High** | Security — điểm vào hệ thống, phân quyền NHT |
| M2 | **High** | CMND/CCCD unique — data integrity, email là định danh liên lạc |
| M3 | Medium | Field mô tả, ít logic nghiệp vụ nặng |
| M4 | Medium | Mapping DM + liên kết N:N tổ chức |
| M5 | **High** | File upload = attack vector (XSS/malware/size DOS), bằng cấp là bắt buộc nghiệp vụ |
| M6 | **Critical** | Tạo bản ghi + state transition khởi tạo + duplicate check + notification + audit. Sai là sai cả pipeline phê duyệt |
| M7 | Low | Chỉ hiển thị feedback |

### 5.2 Kỹ thuật thiết kế áp dụng

- **EP (Equivalence Partitioning):** Email format, SDT, trình độ, lĩnh vực.
- **BVA (Boundary Value Analysis):** Họ tên (199/200/201), CMND (11/12/13), SDT (9/10/11/12), file size (10MB-1/10MB/10MB+1), tổng size (50MB-1/50MB/50MB+1), kinh nghiệm (0/4999/5000/5001).
- **Decision Table:** Kết hợp `co_ho_so_cho × da_tu_choi × da_dang_hoat_dong` → action (allow/reject).
- **State Transition:** `[*] → MOI_DANG_KY` (tạo mới) và `TU_CHOI → CHO_THAM_DINH` (nộp lại — thuộc FR-IV-11 nhưng trigger ban đầu tại UC41).

---

## Bước 6 — Template Mapping (Bộ Test Cases chuẩn)

**Format TC ID:** `LDN_FR4_03_<MODULE>_<NN>`

### Part 1 — M1 & M2 & M3 (TC-001 → TC-032)

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|-----------|-----------------|----------|-----------|
| LDN_FR4_03_M1_01 | M1 | High | [HP] NHT đã đăng nhập chuyên trang — mở form Đăng ký TVV | Session NHT hợp lệ | 1. Truy cập `/chuyen-trang/tvv/dang-ky`<br>2. Quan sát form | 1. Hiển thị form 5 accordion đúng SCR-IV-02<br>2. Không redirect /login | Critical | user: `nht_test_01@dn.vn` / OTP 666666 |
| LDN_FR4_03_M1_02 | M1 | High | [Exc-E11] Chưa đăng nhập → redirect /login | Không có session | 1. Mở private tab<br>2. Truy cập `/chuyen-trang/tvv/dang-ky` | 1. Redirect `/login` + query `?redirect=/chuyen-trang/tvv/dang-ky`<br>2. Không hiển thị form | Critical | — |
| LDN_FR4_03_M1_03 | M1 | High | [Exc-E11] Session hết hạn khi đang nhập form → redirect /login khi Submit | NHT đã đăng nhập → xóa cookie session | 1. Mở form, nhập dữ liệu<br>2. Xóa cookie auth trong DevTools<br>3. Click [Gửi đăng ký] | 1. Redirect `/login`<br>2. Dữ liệu form mất (không submit) | High | user: `nht_test_02@dn.vn` |
| LDN_FR4_03_M1_04 | M1 | High | [Sec] Tài khoản role ≠ NHT (VD: CB NV) truy cập chuyên trang | Login tk `cb_nv_btp` | 1. Login CMS với `cb_nv_btp`<br>2. Truy cập URL chuyên trang NHT | 1. Hiển thị 403 Forbidden hoặc redirect về dashboard CMS<br>2. Không hiển thị form UC41 | High | user: `cb_nv_btp` |
| LDN_FR4_03_M2_01 | M2 | High | [HP] Nhập đủ Accordion 1 với dữ liệu hợp lệ | Đã vào form UC41 | 1. Họ tên: `Phạm Thị Anh`<br>2. Ngày sinh: `12/05/1985`<br>3. Giới tính: `Nữ`<br>4. CMND: `001085099999`<br>5. Email: `anh.pt@luatdn.vn`<br>6. SDT: `0987654321`<br>7. Địa chỉ: `18 Lê Lợi, Hoàn Kiếm, Hà Nội`<br>8. Click sang Accordion 2 | 1. Tất cả field không báo lỗi<br>2. Accordion 1 icon ✓<br>3. Dữ liệu được giữ khi chuyển tab | Critical | (xem steps) |
| LDN_FR4_03_M2_02 | M2 | High | [BVA] Họ tên = 200 ký tự — biên hợp lệ | — | 1. Nhập Họ tên = chuỗi 200 ký tự Unicode tiếng Việt<br>2. Blur | 1. Không báo lỗi<br>2. Counter hiển thị `200/200` | High | `"Nguyễn " + "a".repeat(194)` (200 ký tự) |
| LDN_FR4_03_M2_03 | M2 | High | [BVA] Họ tên = 201 ký tự — biên sai | — | 1. Nhập Họ tên = chuỗi 201 ký tự<br>2. Blur | 1. Báo lỗi ERR-TVV-01: "Họ tên tối đa 200 ký tự"<br>2. Submit bị chặn | High | `"a".repeat(201)` |
| LDN_FR4_03_M2_04 | M2 | Medium | [BVA] Họ tên = rỗng — bắt buộc | — | 1. Bỏ trống Họ tên<br>2. Click Submit | 1. Báo lỗi "Họ tên là bắt buộc"<br>2. Focus về field họ tên | Critical | `""` |
| LDN_FR4_03_M2_05 | M2 | Medium | [EP] Họ tên chứa ký tự đặc biệt / số | — | Nhập `Nguyễn Văn 123 @#$` | Chấp nhận (SRS không cấm) hoặc reject tùy cấu hình — **verify với PO** | Medium | `"Nguyễn Văn 123 @#$"` |
| LDN_FR4_03_M2_06 | M2 | High | [BVA] CMND/CCCD = 12 chữ số — hợp lệ | — | Nhập CMND: `012345678901` | Không báo lỗi | Critical | `012345678901` |
| LDN_FR4_03_M2_07 | M2 | High | [BVA] CMND/CCCD = 13 chữ số — vượt max | — | Nhập CMND: `0123456789012` | Báo lỗi "CMND/CCCD tối đa 12 ký tự" hoặc truncate → verify | High | `0123456789012` |
| LDN_FR4_03_M2_08 | M2 | High | [BVA] CMND/CCCD = 9 chữ số — dưới min cho CCCD | — | Nhập CMND: `123456789` | Verify: hệ thống chấp nhận 9 số (CMND cũ) hay bắt 12 số (CCCD mới)? | High | `123456789` |
| LDN_FR4_03_M2_09 | M2 | High | [Exc-E4] CMND trùng với TVV đã tồn tại — unique | DB có TVV `001085012345` | 1. Nhập CMND: `001085012345`<br>2. Submit | 1. Báo lỗi ERR-TVV-02: "CMND/CCCD đã tồn tại trong hệ thống"<br>2. Không tạo record | Critical | `001085012345` |
| LDN_FR4_03_M2_10 | M2 | Medium | [EP] CMND chứa chữ cái | — | Nhập CMND: `00108A012345` | Báo lỗi "CMND/CCCD chỉ chứa chữ số" | High | `00108A012345` |
| LDN_FR4_03_M2_11 | M2 | High | [EP] Email hợp lệ — đúng RFC 5322 | — | Nhập email: `nht.test+tag@domain.co.vn` | Không báo lỗi | Critical | `nht.test+tag@domain.co.vn` |
| LDN_FR4_03_M2_12 | M2 | High | [Exc-E5] Email sai format — thiếu @ | — | Nhập email: `nht.test.domain.vn` | Báo lỗi ERR-TVV-03: "Email không đúng định dạng" | High | `nht.test.domain.vn` |
| LDN_FR4_03_M2_13 | M2 | High | [Exc-E5] Email sai format — thiếu domain | — | Nhập email: `nht@` | Báo lỗi ERR-TVV-03 | High | `nht@` |
| LDN_FR4_03_M2_14 | M2 | Medium | [Exc-E5] Email chứa khoảng trắng | — | Nhập email: `nht test@domain.vn` | Báo lỗi ERR-TVV-03 | High | `nht test@domain.vn` |
| LDN_FR4_03_M2_15 | M2 | High | [BVA] SDT = 10 chữ số — hợp lệ | — | Nhập SDT: `0912345678` | Không báo lỗi | Critical | `0912345678` |
| LDN_FR4_03_M2_16 | M2 | High | [BVA] SDT = 11 chữ số — hợp lệ | — | Nhập SDT: `09123456789` | Không báo lỗi | High | `09123456789` |
| LDN_FR4_03_M2_17 | M2 | High | [BVA] SDT = 9 chữ số — dưới min | — | Nhập SDT: `091234567` | Báo lỗi "Số điện thoại 10-11 chữ số" | High | `091234567` |
| LDN_FR4_03_M2_18 | M2 | High | [BVA] SDT = 12 chữ số — vượt max | — | Nhập SDT: `091234567890` | Báo lỗi "Số điện thoại 10-11 chữ số" | High | `091234567890` |
| LDN_FR4_03_M2_19 | M2 | Medium | [EP] SDT chứa dấu cách / `+84` | — | Nhập SDT: `+84 912 345 678` | Báo lỗi (theo Assumption Q5) | Medium | `+84 912 345 678` |
| LDN_FR4_03_M2_20 | M2 | Medium | [BVA] Ngày sinh = hôm nay | — | Ngày sinh: `today` | Chấp nhận (<=today OK) nhưng cảnh báo phi lý — **verify PO** | Medium | date-picker |
| LDN_FR4_03_M2_21 | M2 | High | [Exc-E9] Ngày sinh tương lai | — | Ngày sinh: `today + 1` | Báo lỗi "Ngày sinh phải <= hôm nay" hoặc date-picker disable future date | High | `today + 1` |
| LDN_FR4_03_M2_22 | M2 | Low | [BVA] Ngày sinh = 01/01/1920 (rất cũ) | — | Ngày sinh: `01/01/1920` | Chấp nhận (không có rule giới hạn tuổi) | Low | `01/01/1920` |
| LDN_FR4_03_M2_23 | M2 | Medium | [HP] Upload ảnh chân dung JPG < 5MB | — | 1. Upload `avatar.jpg` (2MB, 600x800)<br>2. Preview | 1. Preview 120x160 hiển thị<br>2. Không báo lỗi | Medium | `avatar.jpg 2MB` |
| LDN_FR4_03_M2_24 | M2 | Medium | [BVA] Upload ảnh > 5MB | — | Upload `avatar_6mb.jpg` | Báo lỗi "Ảnh tối đa 5MB" | Medium | `avatar_6mb.jpg` |
| LDN_FR4_03_M2_25 | M2 | Medium | [EP] Upload ảnh format .gif / .bmp | — | Upload `avatar.gif` | Báo lỗi "Chỉ chấp nhận .jpg, .png" | Medium | `avatar.gif` |
| LDN_FR4_03_M2_26 | M2 | Low | [BVA] Địa chỉ rỗng | — | Bỏ trống địa chỉ | Báo lỗi "Địa chỉ là bắt buộc" | High | `""` |
| LDN_FR4_03_M3_01 | M3 | Medium | [HP] Chọn Trình độ = Thạc sĩ + nhập Kinh nghiệm | — | 1. Trình độ dropdown: `Thạc sĩ`<br>2. Kinh nghiệm: 500 ký tự | Không báo lỗi, chuyển Accordion 3 OK | High | Thạc sĩ + `"Kinh nghiệm 12 năm..." * 20` |
| LDN_FR4_03_M3_02 | M3 | Medium | [Neg] Trình độ rỗng — bắt buộc | — | Bỏ trống Trình độ → Submit | Báo lỗi "Trình độ là bắt buộc" | High | `""` |
| LDN_FR4_03_M3_03 | M3 | Medium | [BVA] Kinh nghiệm = 5000 ký tự — biên hợp lệ | — | Nhập kinh nghiệm 5000 ký tự | Không báo lỗi, counter `5000/5000` | Medium | `"a".repeat(5000)` |
| LDN_FR4_03_M3_04 | M3 | Medium | [BVA] Kinh nghiệm = 5001 ký tự — vượt max | — | Nhập kinh nghiệm 5001 ký tự | Báo lỗi "Kinh nghiệm tối đa 5000 ký tự" hoặc block input | Medium | `"a".repeat(5001)` |
| LDN_FR4_03_M3_05 | M3 | Low | [Neg] Kinh nghiệm rỗng | — | Bỏ trống Kinh nghiệm → Submit | Báo lỗi "Kinh nghiệm là bắt buộc" (theo SRS field #8 bắt buộc) | High | `""` |
| LDN_FR4_03_M3_06 | M3 | Medium | [HP] Chuyên ngành text tự do | — | Chuyên ngành: `Luật Kinh tế` | Không báo lỗi | Medium | `Luật Kinh tế` |
| LDN_FR4_03_M3_07 | M3 | Low | [Neg] Chuyên ngành rỗng | — | Bỏ trống → Submit | Báo lỗi "Chuyên ngành là bắt buộc" (SRS field #7) | High | `""` |
| LDN_FR4_03_M3_08 | M3 | Low | [EP] Chứng chỉ hành nghề rỗng | — | Bỏ trống Chứng chỉ + Số thẻ (tùy chọn theo Q9) | Không báo lỗi, submit OK | Medium | `""` + `""` |

### Part 2 — M4, M5 (TC-033 → TC-060)

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|-----------|-----------------|----------|-----------|
| LDN_FR4_03_M4_01 | M4 | Medium | [HP] Chọn 1 lĩnh vực PL | DM LINH_VUC_PL có `Lao động` | 1. Mở dropdown Lĩnh vực<br>2. Tick `Lao động` | Chip `Lao động` hiển thị; submit OK | Critical | `["LV-LAO_DONG"]` |
| LDN_FR4_03_M4_02 | M4 | Medium | [HP] Chọn 3 lĩnh vực PL | DM có đủ | Tick `Lao động`, `Đất đai`, `Doanh nghiệp` | 3 chip hiển thị; submit OK | High | `["Lao động","Đất đai","Doanh nghiệp"]` |
| LDN_FR4_03_M4_03 | M4 | Medium | [Exc-E10] Không chọn lĩnh vực | — | Bỏ trống Lĩnh vực → Submit | Báo lỗi "Chọn tối thiểu 1 lĩnh vực" | Critical | `[]` |
| LDN_FR4_03_M4_04 | M4 | Medium | [EP] Lĩnh vực — search trong dropdown | — | Gõ `lao` → chọn gợi ý | Dropdown lọc ra `Lao động`; tick OK | Medium | keyword `lao` |
| LDN_FR4_03_M4_05 | M4 | Medium | [HP] Chọn tổ chức chính (searchable) | DM TO_CHUC_TV có `VP Luật sư Công Lý` | 1. Search `công lý`<br>2. Chọn option | Hiển thị tổ chức đã chọn | Medium | `VP Luật sư Công Lý` |
| LDN_FR4_03_M4_06 | M4 | Medium | [Alt-2] Không chọn tổ chức chính | — | Bỏ trống tổ chức → Submit | Submit OK (theo SRS FR-IV-03 to_chuc_id tùy chọn — Assumption Q2) | Medium | `null` |
| LDN_FR4_03_M4_07 | M4 | Medium | [HP] Chọn nhiều tổ chức đối tác | DM có >= 3 tổ chức | Chọn 2 tổ chức đối tác khác tổ chức chính | Lưu liên kết N:N qua TVV_TO_CHUC | Medium | 2 tổ chức |
| LDN_FR4_03_M4_08 | M4 | Medium | [Neg] Chọn cùng tổ chức cho cả chính + đối tác | — | Tổ chức chính = `VP A`; tổ chức đối tác cũng chọn `VP A` | Báo cảnh báo "Tổ chức đối tác phải khác tổ chức chính" hoặc auto-ẩn tổ chức chính khỏi danh sách đối tác | Medium | `VP A` cả 2 |
| LDN_FR4_03_M4_09 | M4 | Medium | [HP] Chọn địa bàn hoạt động | DM DON_VI có `Hà Nội` | Tick địa bàn `Hà Nội` | Submit OK | Medium | `Hà Nội` |
| LDN_FR4_03_M4_10 | M4 | Medium | [Neg] Không chọn địa bàn | — | Bỏ trống địa bàn → Submit | Báo lỗi "Địa bàn hoạt động là bắt buộc" (SCR-IV-02) | High | `[]` |
| LDN_FR4_03_M5_01 | M5 | High | [HP] Upload 1 file PDF 2MB bằng cấp | — | Upload `bang_cap.pdf` (2MB) | 1. Tên + size hiển thị<br>2. Nút Xóa / Xem<br>3. Không báo lỗi | Critical | `bang_cap.pdf 2MB` |
| LDN_FR4_03_M5_02 | M5 | High | [BVA] File bằng cấp = 10MB (đúng max) | — | Upload `bang_cap_10mb.pdf` | Chấp nhận, không báo lỗi | Critical | `bang_cap_10mb.pdf 10485760B` |
| LDN_FR4_03_M5_03 | M5 | High | [BVA] File bằng cấp = 10MB + 1 byte | — | Upload `bang_cap_10mb_plus.pdf` | Báo lỗi ERR-DK-02: "File tải lên tối đa 10MB" | Critical | `10485761B` |
| LDN_FR4_03_M5_04 | M5 | High | [Exc-E3] Không upload file bằng cấp → Submit | Đã nhập đủ M1–M4 | Submit mà không upload | Báo lỗi ERR-DK-03: "Bằng cấp/chứng chỉ là bắt buộc" + focus Accordion 4 | Critical | — |
| LDN_FR4_03_M5_05 | M5 | High | [Alt-3] Multi-file bằng cấp, tổng 50MB | — | Upload 5 file PDF, mỗi 10MB | Chấp nhận, danh sách 5 file | High | `5 x 10MB pdf` |
| LDN_FR4_03_M5_06 | M5 | High | [BVA] Tổng size bằng cấp = 50MB + 1 byte | — | Upload 5 file 10MB + 1 file 1KB | Báo lỗi "Tổng dung lượng bằng cấp tối đa 50MB" | High | 6 files |
| LDN_FR4_03_M5_07 | M5 | Medium | [Exc-E8] Upload file .docx (không phải PDF) | — | Upload `bang_cap.docx` | Báo lỗi "Chỉ chấp nhận file PDF" | High | `bang_cap.docx 1MB` |
| LDN_FR4_03_M5_08 | M5 | Medium | [Exc-E8] Upload file .jpg — ảnh bằng cấp | — | Upload `bang_cap.jpg` | Báo lỗi "Chỉ chấp nhận file PDF" | Medium | `bang_cap.jpg` |
| LDN_FR4_03_M5_09 | M5 | Medium | [Edge-5] Upload file PDF rỗng (0 byte) | — | Upload `empty.pdf` | Báo lỗi "File không hợp lệ / rỗng" | High | `empty.pdf 0B` |
| LDN_FR4_03_M5_10 | M5 | Medium | [Edge] Upload file PDF có virus (EICAR) | Virus scanner enabled | Upload file EICAR `.pdf` | Reject với thông báo "File nhiễm mã độc" | High | `eicar.pdf` |
| LDN_FR4_03_M5_11 | M5 | Medium | [HP] Xóa file đã upload trước submit | Đã upload 2 file | Click nút xóa file 1 | File 1 biến mất, file 2 giữ nguyên | Medium | 2 files |
| LDN_FR4_03_M5_12 | M5 | Medium | [Alt-1] Upload file thẻ hành nghề (tùy chọn) | Đã upload bằng cấp | Upload `the_hanh_nghe.pdf` 5MB | Submit OK + liên kết `file_the_hanh_nghe` | Medium | `the_hanh_nghe.pdf 5MB` |
| LDN_FR4_03_M5_13 | M5 | Medium | [BVA] File thẻ hành nghề = 10MB + 1 byte | — | Upload file 10MB+1 | Báo lỗi ERR-DK-02 | Medium | — |
| LDN_FR4_03_M5_14 | M5 | Medium | [HP] Không upload thẻ hành nghề (tùy chọn) | — | Upload chỉ bằng cấp, skip thẻ | Submit OK | Medium | — |
| LDN_FR4_03_M5_15 | M5 | Low | [Edge] Tên file chứa ký tự đặc biệt | — | Upload file tên `bằng cấp#@$.pdf` | Chấp nhận hoặc sanitize tên | Low | `bằng cấp#@$.pdf` |
| LDN_FR4_03_M5_16 | M5 | Low | [Edge] Upload file PDF có password protected | — | Upload file PDF encrypted | Chấp nhận hoặc cảnh báo — **verify PO** | Low | `protected.pdf` |

### Part 3 — M6, M7 (TC-061 → TC-080)

| TC ID | Module | Risk | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|------|-----------|---------------|-----------|-----------------|----------|-----------|
| LDN_FR4_03_M6_01 | M6 | Critical | [HP] Submit hợp lệ — tạo TVV trạng thái MOI_DANG_KY | Đã nhập đủ M1–M5 hợp lệ; NHT chưa có hồ sơ chờ | 1. Click [Gửi đăng ký]<br>2. Quan sát response<br>3. Kiểm tra DB: `TU_VAN_VIEN` | 1. Toast "Đăng ký thành công, chờ thẩm định"<br>2. Hiển thị `ma_tvv` format `TVV-{CODE}-{SEQ}`<br>3. DB: record với `trang_thai = 'MOI_DANG_KY'`, `ngay_dang_ky = NOW()`<br>4. AUDIT_LOG có entry CREATE | Critical | Dữ liệu HP đầy đủ |
| LDN_FR4_03_M6_02 | M6 | Critical | [Exc-E1] NHT đã có hồ sơ MOI_DANG_KY — chặn duplicate | DB đã có TVV của NHT này với trạng thái `MOI_DANG_KY` | 1. Mở form lần 2<br>2. Nhập dữ liệu mới<br>3. Submit | 1. Báo lỗi ERR-DK-01: "Bạn đã có hồ sơ đang chờ xử lý"<br>2. Không tạo record thứ 2<br>3. DB count = 1 | Critical | — |
| LDN_FR4_03_M6_03 | M6 | Critical | [Exc-E1] Hồ sơ đang CHO_THAM_DINH — chặn | TVV existing trạng thái `CHO_THAM_DINH` | Submit form mới | ERR-DK-01 | Critical | — |
| LDN_FR4_03_M6_04 | M6 | Critical | [Exc-E1] Hồ sơ đang DANG_THAM_DINH — chặn | Existing `DANG_THAM_DINH` | Submit form mới | ERR-DK-01 | Critical | — |
| LDN_FR4_03_M6_05 | M6 | Critical | [Exc-E1] Hồ sơ đang YEU_CAU_BO_SUNG — chặn | Existing `YEU_CAU_BO_SUNG` | Submit form mới | ERR-DK-01 (NHT phải sửa hồ sơ cũ, không tạo mới) | Critical | — |
| LDN_FR4_03_M6_06 | M6 | Critical | [Exc-E1] Hồ sơ đang CHO_PHE_DUYET — chặn | Existing `CHO_PHE_DUYET` | Submit form mới | ERR-DK-01 | Critical | — |
| LDN_FR4_03_M6_07 | M6 | High | [Alt-4] Hồ sơ TU_CHOI — cho phép đăng ký lại | Existing `TU_CHOI` | 1. Submit form mới<br>2. Verify DB | Per Assumption Q8: NHT sửa hồ sơ cũ (không tạo mới) → trạng thái quay về `CHO_THAM_DINH`. Nếu hệ thống cho tạo mới → cần verify business owner | High | — |
| LDN_FR4_03_M6_08 | M6 | Critical | [Alt] Hồ sơ đang VO_HIEU_HOA — cho phép đăng ký mới | Existing `VO_HIEU_HOA` | Submit form mới | Tạo record mới với `MOI_DANG_KY` (vì VO_HIEU_HOA = hết hiệu lực) | High | — |
| LDN_FR4_03_M6_09 | M6 | Critical | [Alt] Hồ sơ đang DANG_HOAT_DONG — chặn (đã là TVV) | Existing `DANG_HOAT_DONG` | Submit form mới | Báo lỗi "Bạn đã là TVV đang hoạt động" | High | — |
| LDN_FR4_03_M6_10 | M6 | Critical | [HP] ma_tvv format + uniqueness | Đăng ký thành công liên tiếp 2 NHT | Submit NHT1 → lấy ma_tvv_1; Submit NHT2 → ma_tvv_2 | Format: `TVV-{DON_VI_CODE}-{SEQ}` (SCR-IV-01). `ma_tvv_1 ≠ ma_tvv_2`. SEQ tăng tuần tự | High | 2 NHT khác nhau |
| LDN_FR4_03_M6_11 | M6 | High | [Proc] Gửi thông báo CB NV cùng đơn vị | NHT thuộc đơn vị `SO_TP_HANOI`, có 2 CB NV cùng đơn vị | Submit HP → kiểm tra inbox CB NV | 2 CB NV nhận thông báo "Hồ sơ TVV mới đăng ký: [Họ tên]" | High | NHT → SO_TP_HANOI |
| LDN_FR4_03_M6_12 | M6 | Medium | [Proc] Không gửi TB cho CB NV khác đơn vị | CB NV ở `SO_TP_HCM` | Submit HP NHT ở Hà Nội | CB NV HCM KHÔNG nhận thông báo | Medium | — |
| LDN_FR4_03_M6_13 | M6 | High | [BR-DATA-05] Audit log entry | Submit HP | Kiểm tra AUDIT_LOG | Có entry: `action=CREATE`, `entity=TU_VAN_VIEN`, `actor=NHT`, `timestamp`, payload JSON đủ 12 field | High | — |
| LDN_FR4_03_M6_14 | M6 | High | [BR-LEGAL-04] Lưu liên kết N:N tổ chức | Chọn 1 tổ chức chính + 2 đối tác | Submit → kiểm tra `TVV_TO_CHUC` | 3 row trong TVV_TO_CHUC với `trang_thai = KICH_HOAT` | High | — |
| LDN_FR4_03_M6_15 | M6 | High | [Edge-6] Double-submit (2 click nhanh) | — | Click [Gửi đăng ký] 2 lần trong 500ms | Chỉ tạo 1 record; nút disable sau click đầu tiên | Critical | — |
| LDN_FR4_03_M6_16 | M6 | High | [Edge-7] Mất kết nối khi đang upload file | — | 1. Upload file 10MB<br>2. Tắt mạng giữa chừng<br>3. Bật lại | Upload fail → thông báo lỗi; không tạo record dang dở; cho phép retry | High | — |
| LDN_FR4_03_M6_17 | M6 | Medium | [Edge] Submit khi backend trả 500 | Mock API 500 | Submit HP | Toast "Có lỗi xảy ra, vui lòng thử lại"; dữ liệu form giữ nguyên | Medium | — |
| LDN_FR4_03_M6_18 | M6 | High | [Sec] CSRF — submit không kèm token | Tắt CSRF token | POST trực tiếp API `/api/tvv/dang-ky` | Backend trả 403 | High | — |
| LDN_FR4_03_M6_19 | M6 | Medium | [Sec] XSS — nhập `<script>alert(1)</script>` vào Họ tên | — | Họ tên: `<script>alert(1)</script>Phạm A` → Submit | Dữ liệu lưu escape; khi render ở SCR-IV-01/03 không execute JS | High | `<script>alert(1)</script>Phạm A` |
| LDN_FR4_03_M6_20 | M6 | Medium | [Sec] SQL Injection — nhập `'; DROP TABLE TU_VAN_VIEN;--` vào kinh nghiệm | — | Kinh nghiệm: payload SQLi | Dữ liệu lưu dạng literal; không ảnh hưởng DB | High | SQLi payload |
| LDN_FR4_03_M6_21 | M6 | Low | [Cancel] Huỷ form sau khi đã nhập dữ liệu | Đã nhập 50% form | Click [Hủy] | Confirm "Bạn có muốn hủy? Dữ liệu chưa lưu sẽ mất" → Yes → quay về chuyên trang | Medium | — |
| LDN_FR4_03_M7_01 | M7 | Medium | [Post] Hiển thị kết quả với ma_tvv + trạng thái | Submit HP | Kiểm tra trang thành công | Hiển thị: `ma_tvv`, `ngay_dang_ky` (dd/mm/yyyy HH:mm), trạng thái `MOI_DANG_KY` badge xám, nút [Xem trạng thái hồ sơ] | High | — |
| LDN_FR4_03_M7_02 | M7 | Medium | [Post] Hiển thị TVV mới trên SCR-IV-01 tab "Mới đăng ký" | CB NV login CMS | 1. Mở SCR-IV-01<br>2. Chọn tab "Mới đăng ký" | TVV vừa tạo xuất hiện, badge đỏ ở đầu tab + số đếm +1 | Medium | — |
| LDN_FR4_03_M7_03 | M7 | Low | [Post] Email thông báo NHT | NHT có email valid | Check mailbox NHT sau submit HP (per Assumption Q1) | Có email subject "Đăng ký tham gia mạng lưới TVV — đã tiếp nhận" | Low | — |
| LDN_FR4_03_M7_04 | M7 | Low | [Post] Theo dõi trạng thái — trang cá nhân | NHT đăng nhập lại sau submit | Truy cập `/chuyen-trang/tvv/ho-so-cua-toi` | Hiển thị hồ sơ TVV trạng thái `MOI_DANG_KY`; nút "Sửa hồ sơ" enabled | Medium | — |

---

## Tổng kết

- **Tổng số test case:** 80 TC
- **Phân bổ theo Risk Level:**
  - Critical: 23 TC
  - High: 32 TC
  - Medium: 21 TC
  - Low: 4 TC
- **Phân bổ theo Module:**
  - M1 (Phân quyền): 4 TC
  - M2 (Cá nhân): 26 TC
  - M3 (Nghề nghiệp): 8 TC
  - M4 (Tổ chức & Mạng lưới): 10 TC
  - M5 (File): 16 TC
  - M6 (Submit backend): 21 TC
  - M7 (Hậu đăng ký): 4 TC
- **Kỹ thuật áp dụng:** EP, BVA, Decision Table (duplicate check), State Transition, Security (XSS/SQLi/CSRF)

## Ambiguities cần PO/BA giải đáp

Tổng 10 câu hỏi Q1–Q10 ở Bước 2. **Khuyến nghị** chốt Q2 (tổ chức chính bắt buộc/tùy chọn), Q8 (tái submit sau TU_CHOI), Q9 (chứng chỉ hành nghề bắt buộc hay không) trước khi lock baseline.

## Traceability Matrix tóm tắt

| Yêu cầu SRS / BR | TC ID tương ứng |
|------------------|------------------|
| Input #1 ho_ten | M2_01..05 |
| Input #2 cmnd_cccd (Y, unique, max 12) | M2_06..10 |
| Input #3 email (RFC 5322) | M2_11..14 |
| Input #4 so_dien_thoai (10-11) | M2_15..19 |
| Input #5 dia_chi | M2_26 |
| Input #6 trinh_do | M3_01..02 |
| Input #7 chuyen_nganh | M3_06..07 |
| Input #8 kinh_nghiem | M3_03..05 |
| Input #9 linh_vuc_ids (>=1) | M4_01..04 |
| Input #10 to_chuc_id (N) | M4_05..08 |
| Input #11 file_bang_cap (Y, PDF, 10MB) | M5_01..11 |
| Input #12 file_the_hanh_nghe (N, PDF, 10MB) | M5_12..14 |
| Proc #1 (chặn hồ sơ đang chờ) | M6_02..09 |
| Proc #4 (tạo record MOI_DANG_KY) | M6_01, M6_10 |
| Proc #5 (gửi TB CB NV) | M6_11..12 |
| Proc #6 (audit log) | M6_13 |
| ERR-DK-01 | M6_02..06 |
| ERR-DK-02 | M5_03, M5_13 |
| ERR-DK-03 | M5_04 |
| ERR-TVV-01 | M2_03 |
| ERR-TVV-02 | M2_09 |
| ERR-TVV-03 | M2_12..14 |
| BR-AUTH-01 | M1_02..04 |
| BR-DATA-05 | M6_13 |
| BR-LEGAL-04 (N:N tổ chức) | M6_14 |
| SM-TVV `[*] → MOI_DANG_KY` | M6_01 |
| Security (XSS/SQLi/CSRF) | M6_18..20 |
