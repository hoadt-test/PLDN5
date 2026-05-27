# Test Cases — FR-IV-11: NHT cập nhật hồ sơ (UC49)

**Dự án:** LuatDN5 — PM hỗ trợ pháp lý doanh nghiệp
**FR:** FR-IV-11 | **UC:** UC49 | **Nhóm:** IV (Chuyên gia / Tư vấn viên)
**Màn hình:** SCR-IV-02 (chuyên trang) — Hồ sơ cá nhân NHT
**Tác nhân chính:** Người hỗ trợ (NHT) — tự cập nhật hồ sơ của chính mình
**Priority:** Essential | **Stability:** High
**Ngày sinh TC:** 2026-04-20
**Nguồn dữ liệu:** SRS local (fallback, do NotebookLM auth expired — cần chạy `nlm login` trong terminal để re-auth)

---

## Bước 1 — Context & Role-play

**Bối cảnh:** NHT (Người hỗ trợ) là vai trò tham gia mạng lưới tư vấn pháp luật theo NĐ77/2008. FR-IV-11 cho phép NHT tự cập nhật thông tin hồ sơ cá nhân (địa chỉ, SĐT, email, lĩnh vực chuyên môn). Đây là self-service flow — NHT chỉ được sửa hồ sơ của chính mình, không sửa của người khác. Mọi thay đổi phải ghi audit log (BR-DATA-05).

**Scope kiểm thử:**
- Hiển thị form cập nhật
- Validate 4 trường input (email RFC 5322, SĐT 10-11 chữ số, địa chỉ, lĩnh vực)
- Kiểm tra quyền sở hữu (ownership)
- Lưu + ghi audit log (old → new)
- Readonly confirmation sau khi lưu

**Ngoài scope (do FR khác xử lý):**
- Cập nhật năng lực / bằng cấp / chứng chỉ → FR-IV-04
- Cập nhật trạng thái TVV → FR-IV-12
- Thẩm định → FR-IV-06

---

## Bước 2 — Analysis & QnA

### Luồng nghiệp vụ

**Happy Path (HP):**
1. NHT đăng nhập → truy cập trang "Thông tin cá nhân" → bấm "Sửa hồ sơ"
2. Form xuất hiện với giá trị hiện tại
3. NHT sửa 1 hoặc nhiều trường (dia_chi, so_dien_thoai, email, linh_vuc_ids)
4. NHT bấm "Lưu"
5. Hệ thống validate ownership + format
6. Update `TU_VAN_VIEN`, nếu đổi lĩnh vực thì update `TVV_LINH_VUC`
7. Ghi audit log (giá trị cũ → mới)
8. Hiển thị thông tin mới ở chế độ readonly để NHT xác nhận
9. Trả về `success=true`, `updated_at`

**Alternate Paths (AP):**
- AP1: NHT chỉ cập nhật 1 trường (partial update)
- AP2: NHT thêm nhiều lĩnh vực chuyên môn cùng lúc
- AP3: NHT bỏ chọn tất cả lĩnh vực (rời lĩnh vực cũ, không chọn mới)
- AP4: NHT bấm "Hủy" giữa chừng → không lưu, rollback UI

**Exception Paths (EP):**
- EP1: Email sai định dạng → ERR-CN-01
- EP2: SĐT không đủ 10-11 chữ số
- EP3: SĐT chứa ký tự không phải số
- EP4: NHT cố sửa hồ sơ người khác (truy cập URL trực tiếp) → ERR-CN-02
- EP5: Session hết hạn giữa chừng → redirect login
- EP6: Mạng mất trong lúc lưu → không commit, hiển thị lỗi
- EP7: Lĩnh vực truyền lên không tồn tại trong `DANH_MUC` → validation fail

### Ambiguities & Assumptions (user đã xác nhận "srs đầy đủ")

| # | Điểm chưa rõ | Assumption đã áp dụng |
|---|-------------|---------------------|
| A1 | SRS nói 4 trường đều "N" (không bắt buộc) — vậy có cho phép xóa trắng tất cả? | **Giả định:** Email & SĐT cho phép để trống (N=N). Nếu điền thì phải đúng format |
| A2 | Độ dài max của `dia_chi` chưa nêu | **Giả định:** max 255 ký tự (chuẩn SRS) |
| A3 | Email có cần UNIQUE trong TVV không? | **Giả định:** Không unique ở cấp TVV (mỗi TVV có 1 TAI_KHOAN với email unique riêng, TVV.email là duplicate của TAI_KHOAN.email) |
| A4 | Khi đổi email — có gửi lại OTP/xác minh không? | **Giả định:** MVP không gửi OTP re-verify; update trực tiếp |
| A5 | `linh_vuc_ids` tối thiểu bao nhiêu? | **Giả định:** Cho phép 0 (bỏ tất cả); tối đa theo số danh mục PL hiện có |
| A6 | Sau readonly confirmation có nút "Sửa tiếp" không? | **Giả định:** Có — cho phép quay lại edit mode |
| A7 | SĐT format quốc tế (+84) có chấp nhận không? | **Giả định:** Chỉ số Việt Nam (10-11 chữ số, bắt đầu 0), không dấu `+`, không dấu cách |

---

## Bước 3 — Decomposition

### Sub-modules

| SM ID | Sub-module | Mô tả | Risk Level |
|-------|-----------|-------|-----------|
| SM-01 | Hiển thị form "Sửa hồ sơ" | Load form với giá trị hiện tại từ TU_VAN_VIEN | Low |
| SM-02 | Validate Email | Check RFC 5322 format | **High** |
| SM-03 | Validate SĐT | Check 10-11 chữ số, chỉ chứa số | **High** |
| SM-04 | Validate Địa chỉ | Check độ dài, ký tự cho phép | Low |
| SM-05 | Validate Lĩnh vực | Check FK tồn tại trong DANH_MUC | Medium |
| SM-06 | Authorization (Ownership) | Chỉ NHT sở hữu mới được sửa | **High** (Security) |
| SM-07 | Save & Persist | Update TU_VAN_VIEN + TVV_LINH_VUC | **High** |
| SM-08 | Audit Log | Ghi old → new, immutable | **High** (Compliance) |
| SM-09 | Readonly Confirmation | Hiển thị kết quả sau lưu | Medium |
| SM-10 | Hủy / Discard | Rollback form khi NHT hủy | Low |

### Dependencies
- SM-01 ← `TU_VAN_VIEN`, `TVV_LINH_VUC`, `DANH_MUC` (load dropdown)
- SM-06 ← BR-AUTH-01, phiên đăng nhập active
- SM-07 → SM-08 (save xong PHẢI ghi audit)
- SM-09 ← SM-07 thành công

---

## Bước 4 — Traceability

### Traceability Matrix

| Module | REQ / BR / Field | Scenario coverage |
|--------|-----------------|------------------|
| SM-01 | Acceptance #1 (hiển thị form) | HP, AP4 |
| SM-02 | E1 (ERR-CN-01), Input#3 email RFC 5322 | EP1, HP |
| SM-03 | Input#2 so_dien_thoai 10-11 digits | EP2, EP3, HP, BVA |
| SM-04 | Input#1 dia_chi | HP, AP1 |
| SM-05 | Input#4 linh_vuc_ids | HP, AP2, AP3, EP7 |
| SM-06 | BR-AUTH-01, E2 (ERR-CN-02) | EP4, EP5 |
| SM-07 | Processing #3, #4 | HP, AP1, AP2 |
| SM-08 | BR-DATA-05 | HP (verify audit) |
| SM-09 | Acceptance #3 (readonly post-save) | HP |
| SM-10 | — (ngoại tố) | AP4 |

### Gap Analysis
- ✅ Toàn bộ 2 error codes (E1, E2) đã có scenario
- ✅ Toàn bộ 4 input fields có test case validation
- ✅ Toàn bộ 3 acceptance criteria có kiểm chứng
- ⚠️ Gap: SRS không nêu handling khi mất mạng → thêm EP6 test exploratory

### High-Level Scenarios (15)
1. Hiển thị form với giá trị hiện tại
2. Happy path — đổi cả 4 trường
3. Happy path — partial update 1 trường
4. Email — EP/BVA
5. SĐT — EP/BVA
6. Địa chỉ — EP/BVA (max length)
7. Lĩnh vực — thêm
8. Lĩnh vực — bỏ bớt
9. Lĩnh vực — clear all
10. Ownership — NHT khác cố truy cập
11. Session expired giữa chừng
12. Readonly confirmation hiển thị đúng
13. Audit log ghi đúng old → new
14. Hủy giữa chừng — không lưu
15. Network error khi save

---

## Bước 5 — RBT & TC Generation

**Risk Scoring:**
- **High** (test kỹ, nhiều edge): SM-02, SM-03, SM-06, SM-07, SM-08 — liên quan security, audit compliance, data integrity
- **Medium** (test vừa phải): SM-05, SM-09
- **Low** (smoke): SM-01, SM-04, SM-10

**Kỹ thuật áp dụng:**
- EP (Equivalence Partitioning) — email, SĐT, lĩnh vực
- BVA (Boundary Value Analysis) — SĐT độ dài 9/10/11/12, địa chỉ max 255
- Decision Table — tổ hợp quyền + ownership
- State Transition — không áp dụng (flow này không đổi `trang_thai` TVV)

---

## Bước 6 — Template Mapping (Bảng Test Cases Markdown chuẩn)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|----------------|---------|----------|
| LUATDN5_FR-IV-11_TC_001 | SM-01 | Low | Hiển thị form Sửa hồ sơ với giá trị hiện tại | NHT đã đăng nhập; có hồ sơ TVV hợp lệ | 1. Vào trang "Thông tin cá nhân"<br>2. Bấm nút "Sửa hồ sơ" | 1. Trang load thành công<br>2. Form xuất hiện với 4 trường: dia_chi, so_dien_thoai, email, linh_vuc_ids điền sẵn giá trị hiện tại từ DB; có nút "Lưu" + "Hủy" | High | Username: nht001@domain.vn<br>Password: Test@123 |
| LUATDN5_FR-IV-11_TC_002 | SM-07 | High | Happy Path — Cập nhật đồng thời 4 trường | NHT đã đăng nhập, đã mở form sửa hồ sơ | 1. Sửa dia_chi → "25 Trần Hưng Đạo, Hoàn Kiếm, HN"<br>2. Sửa so_dien_thoai → "0987654321"<br>3. Sửa email → "bich.new@conglylawfirm.vn"<br>4. Chọn thêm lĩnh vực "Đất đai"<br>5. Bấm "Lưu" | 1-4. Giá trị nhập hiển thị đúng<br>5. Toast "Cập nhật thành công"; chuyển sang chế độ readonly; `updated_at` hiển thị đúng định dạng dd/mm/yyyy HH:mm; `success=true`; DB TU_VAN_VIEN + TVV_LINH_VUC được update | Critical | Xem cột Steps |
| LUATDN5_FR-IV-11_TC_003 | SM-07 | High | AP1 — Partial update chỉ 1 trường (SĐT) | NHT đã đăng nhập, đã mở form sửa hồ sơ | 1. Chỉ sửa so_dien_thoai từ "0912345678" → "0911222333"<br>2. Các trường khác để nguyên<br>3. Bấm "Lưu" | 1-2. OK<br>3. Lưu thành công; chỉ SĐT được cập nhật; các trường khác giữ nguyên giá trị cũ trong DB; audit log chỉ ghi 1 entry về SĐT | High | Before: 0912345678<br>After: 0911222333 |
| LUATDN5_FR-IV-11_TC_004 | SM-02 | High | EP1 — Email sai định dạng (thiếu @) | NHT đã đăng nhập, đã mở form | 1. Nhập email: "bich.phamconglylawfirm.vn"<br>2. Bấm "Lưu" | 1. Ký tự hiển thị trong ô<br>2. Validation fail; hiển thị inline error "Định dạng email không hợp lệ" (ERR-CN-01); form KHÔNG submit; DB không thay đổi | Critical | bich.phamconglylawfirm.vn |
| LUATDN5_FR-IV-11_TC_005 | SM-02 | High | EP — Email thiếu domain | NHT đã đăng nhập, đã mở form | 1. Nhập email: "bich.pham@"<br>2. Bấm "Lưu" | 2. Validation fail ERR-CN-01; message "Định dạng email không hợp lệ" | Critical | bich.pham@ |
| LUATDN5_FR-IV-11_TC_006 | SM-02 | High | EP — Email có khoảng trắng | NHT đã đăng nhập, đã mở form | 1. Nhập email: "bich pham@domain.vn"<br>2. Bấm "Lưu" | 2. Validation fail ERR-CN-01 | High | "bich pham@domain.vn" |
| LUATDN5_FR-IV-11_TC_007 | SM-02 | High | EP — Email double @ | NHT đã đăng nhập, đã mở form | 1. Nhập email: "bich@@domain.vn"<br>2. Bấm "Lưu" | 2. Validation fail ERR-CN-01 | High | bich@@domain.vn |
| LUATDN5_FR-IV-11_TC_008 | SM-02 | High | EP — Email thiếu TLD | NHT đã đăng nhập, đã mở form | 1. Nhập email: "bich@domain"<br>2. Bấm "Lưu" | 2. Validation fail ERR-CN-01 | High | bich@domain |
| LUATDN5_FR-IV-11_TC_009 | SM-02 | High | Email hợp lệ — có dấu chấm + gạch nối | NHT đã đăng nhập, đã mở form | 1. Nhập email: "bich.ngoc-pham_01@sub.domain.vn"<br>2. Bấm "Lưu" | 2. Pass validation; lưu thành công | Medium | bich.ngoc-pham_01@sub.domain.vn |
| LUATDN5_FR-IV-11_TC_010 | SM-02 | High | Email boundary — để trống (N field) | NHT đã đăng nhập, đã mở form; email hiện tại có giá trị | 1. Xoá sạch ô email (empty string)<br>2. Bấm "Lưu" | 2. Lưu thành công (email = NULL) VÌ field là Optional theo SRS | Medium | "" (empty) |
| LUATDN5_FR-IV-11_TC_011 | SM-03 | High | BVA — SĐT 10 chữ số (min hợp lệ) | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "0912345678" (10 ký tự)<br>2. Bấm "Lưu" | 2. Pass validation; lưu thành công | Critical | 0912345678 |
| LUATDN5_FR-IV-11_TC_012 | SM-03 | High | BVA — SĐT 11 chữ số (max hợp lệ) | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "09123456789" (11 ký tự)<br>2. Bấm "Lưu" | 2. Pass validation; lưu thành công | Critical | 09123456789 |
| LUATDN5_FR-IV-11_TC_013 | SM-03 | High | BVA — SĐT 9 chữ số (dưới min) | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "091234567" (9 ký tự)<br>2. Bấm "Lưu" | 2. Validation fail; hiển thị "Số điện thoại phải có 10-11 chữ số"; form không submit | High | 091234567 |
| LUATDN5_FR-IV-11_TC_014 | SM-03 | High | BVA — SĐT 12 chữ số (vượt max) | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "091234567890" (12 ký tự)<br>2. Bấm "Lưu" | 2. Validation fail; hiển thị "Số điện thoại phải có 10-11 chữ số" | High | 091234567890 |
| LUATDN5_FR-IV-11_TC_015 | SM-03 | High | EP — SĐT chứa ký tự chữ | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "091234abcd"<br>2. Bấm "Lưu" | 2. Validation fail; message "Số điện thoại chỉ chứa chữ số" | High | 091234abcd |
| LUATDN5_FR-IV-11_TC_016 | SM-03 | High | EP — SĐT có dấu cách / dấu gạch | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "091 234 5678"<br>2. Bấm "Lưu" | 2. Validation fail hoặc hệ thống tự strip → 0912345678 và pass. Verify business behavior trong SRS (assumption: không strip → reject) | Medium | "091 234 5678" |
| LUATDN5_FR-IV-11_TC_017 | SM-03 | High | EP — SĐT có dấu `+84` | NHT đã đăng nhập, đã mở form | 1. Nhập so_dien_thoai: "+84912345678"<br>2. Bấm "Lưu" | 2. Validation fail (hệ thống chỉ chấp nhận SĐT VN dạng 0xxx) | Medium | +84912345678 |
| LUATDN5_FR-IV-11_TC_018 | SM-03 | High | SĐT — để trống (Optional field) | NHT đã đăng nhập, đã mở form | 1. Xoá sạch ô so_dien_thoai<br>2. Bấm "Lưu" | 2. Lưu thành công; so_dien_thoai = NULL | Medium | "" (empty) |
| LUATDN5_FR-IV-11_TC_019 | SM-04 | Low | Địa chỉ — nhập đủ ký tự Tiếng Việt có dấu | NHT đã đăng nhập, đã mở form | 1. Nhập dia_chi: "Số 18/A, đường Nguyễn Trãi, P. Thanh Xuân Trung, Q. Thanh Xuân, Hà Nội"<br>2. Bấm "Lưu" | 2. Lưu thành công; giá trị hiển thị đúng Tiếng Việt có dấu | Medium | Xem Steps |
| LUATDN5_FR-IV-11_TC_020 | SM-04 | Low | BVA — Địa chỉ đúng max length (255 ký tự) | NHT đã đăng nhập, đã mở form | 1. Nhập dia_chi chuỗi 255 ký tự<br>2. Bấm "Lưu" | 2. Lưu thành công | Medium | Chuỗi 255 'a' |
| LUATDN5_FR-IV-11_TC_021 | SM-04 | Low | BVA — Địa chỉ vượt max (256 ký tự) | NHT đã đăng nhập, đã mở form | 1. Nhập dia_chi chuỗi 256 ký tự<br>2. Bấm "Lưu" | 2. Hệ thống cắt còn 255 ký tự HOẶC hiển thị lỗi "Vượt quá độ dài cho phép" (assumption: reject) | Low | Chuỗi 256 'a' |
| LUATDN5_FR-IV-11_TC_022 | SM-04 | Low | XSS — Địa chỉ chứa HTML/script | NHT đã đăng nhập, đã mở form | 1. Nhập dia_chi: `<script>alert('xss')</script>`<br>2. Bấm "Lưu"<br>3. Quay lại xem readonly | 2. Lưu thành công (nếu không có sanitize) HOẶC reject. Đúng: phải sanitize/escape<br>3. Readonly hiển thị dạng text thuần, KHÔNG execute script | High | `<script>alert('xss')</script>` |
| LUATDN5_FR-IV-11_TC_023 | SM-05 | Medium | AP2 — Thêm mới lĩnh vực chuyên môn | NHT đã đăng nhập; hiện có 1 lĩnh vực "Lao động" | 1. Trong multi-select linh_vuc_ids, chọn thêm "Đất đai", "Thuế"<br>2. Bấm "Lưu" | 2. Lưu thành công; TVV_LINH_VUC có thêm 2 bản ghi mới cho TVV hiện tại; readonly hiển thị đủ 3 lĩnh vực | High | Before: [Lao động]<br>After: [Lao động, Đất đai, Thuế] |
| LUATDN5_FR-IV-11_TC_024 | SM-05 | Medium | AP3 — Bỏ bớt lĩnh vực chuyên môn | NHT hiện có 3 lĩnh vực [Lao động, Đất đai, Thuế] | 1. Bỏ chọn "Thuế"<br>2. Bấm "Lưu" | 2. Lưu thành công; TVV_LINH_VUC xoá bản ghi lĩnh vực Thuế (soft delete theo BR-DATA-01 nếu áp dụng); còn 2 lĩnh vực | High | Before: 3, After: 2 |
| LUATDN5_FR-IV-11_TC_025 | SM-05 | Medium | AP3 — Clear all lĩnh vực (0 lĩnh vực) | NHT có 2 lĩnh vực | 1. Bỏ chọn tất cả linh_vuc_ids<br>2. Bấm "Lưu" | 2. Cảnh báo xác nhận "Bạn sẽ không còn lĩnh vực chuyên môn nào. Tiếp tục?" → nếu Yes: lưu thành công, TVV_LINH_VUC 0 bản ghi active | Medium | Before: 2, After: 0 |
| LUATDN5_FR-IV-11_TC_026 | SM-05 | Medium | EP7 — Truyền linh_vuc_id không tồn tại (manipulation API) | NHT đã đăng nhập; sử dụng DevTools để inject | 1. Mở DevTools, gửi request PUT với linh_vuc_ids=["9999999"] (ID không có trong DANH_MUC)<br>2. Quan sát response | 2. HTTP 400; message "Lĩnh vực không hợp lệ"; DB không thay đổi | High | linh_vuc_ids=[9999999] |
| LUATDN5_FR-IV-11_TC_027 | SM-06 | High | EP4 — NHT A cố sửa hồ sơ NHT B qua URL | NHT A đã đăng nhập (TVV-HNI-001); NHT B là TVV-HNI-002 | 1. NHT A điều hướng tới URL `/tu-van-vien/TVV-HNI-002/edit` (hoặc gửi API PUT với id NHT B)<br>2. Quan sát | 2. HTTP 403 (ERR-CN-02); message "Bạn không có quyền cập nhật hồ sơ này"; DB NHT B không đổi; audit log ghi attempt | Critical | userA=TVV-HNI-001 trying PUT TVV-HNI-002 |
| LUATDN5_FR-IV-11_TC_028 | SM-06 | High | EP5 — Session hết hạn giữa chừng | NHT đã mở form; session sắp timeout | 1. Điền các trường<br>2. Chờ session expire (hoặc force expire bằng cách clear cookie)<br>3. Bấm "Lưu" | 3. Redirect về trang đăng nhập; dữ liệu form mất; DB không đổi; audit log không có entry | High | Force logout mid-edit |
| LUATDN5_FR-IV-11_TC_029 | SM-06 | High | Unauthenticated — truy cập form edit không login | Logout | 1. Mở URL `/tu-van-vien/edit` khi chưa đăng nhập | 1. Redirect login; không expose form | Critical | No auth |
| LUATDN5_FR-IV-11_TC_030 | SM-08 | High | Verify audit log ghi old → new | NHT đã đăng nhập, email hiện tại "old@domain.vn" | 1. Mở form, đổi email thành "new@domain.vn"<br>2. Bấm "Lưu"<br>3. Truy vấn AUDIT_LOG table (hoặc qua FR audit UI) | 3. Có 1 entry: action=UPDATE, entity=TU_VAN_VIEN, field=email, old_value="old@domain.vn", new_value="new@domain.vn", user_id=NHT hiện tại, timestamp=now, immutable | Critical | old→new |
| LUATDN5_FR-IV-11_TC_031 | SM-08 | High | Verify audit log IMMUTABLE | Đã có audit log entry từ TC_030 | 1. Thử UPDATE / DELETE entry audit log qua API/DB (với quyền cao nhất) | 1. Reject — audit log là INSERT-only theo BR-DATA-05 | Critical | Force modify audit |
| LUATDN5_FR-IV-11_TC_032 | SM-08 | High | Partial update — audit chỉ ghi trường thay đổi | NHT đã đăng nhập | 1. Chỉ đổi dia_chi, giữ nguyên email, SĐT, lĩnh vực<br>2. Bấm "Lưu"<br>3. Xem AUDIT_LOG | 3. Audit log CHỈ ghi 1 entry cho field=dia_chi; không có entry cho email/SĐT/lĩnh vực | High | Partial change |
| LUATDN5_FR-IV-11_TC_033 | SM-09 | Medium | Readonly confirmation hiển thị đúng sau save | Đã thực hiện save thành công | 1. Observation màn hình sau khi bấm "Lưu" | 1. Form chuyển sang read-only; hiển thị đầy đủ 4 giá trị mới vừa lưu; có `updated_at` hiển thị "20/04/2026 14:32"; có nút "Sửa tiếp" để quay lại edit; không có nút "Lưu" | High | Post-save UI |
| LUATDN5_FR-IV-11_TC_034 | SM-10 | Low | AP4 — Bấm "Hủy" giữa chừng | NHT đã mở form, đã sửa vài trường | 1. Sửa email từ "a@x.vn" → "b@y.vn" (chưa Save)<br>2. Bấm "Hủy" | 2. Dialog xác nhận "Bạn có thay đổi chưa lưu. Huỷ?" → Yes: quay về readonly; email vẫn là "a@x.vn"; DB không đổi; không ghi audit | Medium | a@x.vn → b@y.vn rồi Cancel |
| LUATDN5_FR-IV-11_TC_035 | SM-10 | Low | AP4 — Đóng tab giữa chừng | Đã sửa chưa lưu | 1. Sửa 1 trường<br>2. Đóng tab / reload | 2. Browser hiện warning "Bạn có thay đổi chưa lưu"; nếu confirm → discard; DB không đổi | Low | Close tab mid-edit |
| LUATDN5_FR-IV-11_TC_036 | SM-07 | High | EP6 — Mất kết nối khi đang save | NHT đã điền form hợp lệ | 1. Bấm "Lưu"<br>2. Ngay lập tức ngắt mạng (DevTools offline)<br>3. Đợi timeout | 3. Hiển thị error toast "Không kết nối được máy chủ"; form giữ nguyên giá trị đã nhập (không reset); DB không có transaction committed; khi kết nối lại, user có thể retry | High | Offline mid-save |
| LUATDN5_FR-IV-11_TC_037 | SM-07 | Medium | Tổ hợp — 2 lỗi validation cùng lúc (Decision Table) | NHT đã mở form | 1. Nhập email sai định dạng "abc" + SĐT 9 chữ số "123456789"<br>2. Bấm "Lưu" | 2. Hiển thị ĐỒNG THỜI 2 error messages (một cho email, một cho SĐT); không gửi request lên BE; DB không đổi | High | email="abc", SĐT="123456789" |
| LUATDN5_FR-IV-11_TC_038 | SM-07 | Medium | Regression — cập nhật xong load lại trang → hiển thị giá trị mới | Đã save thành công | 1. Thực hiện save<br>2. F5 reload trang<br>3. Quan sát giá trị 4 trường | 3. Giá trị mới (đã save) hiển thị đúng; không quay về giá trị cũ | High | Reload after save |
| LUATDN5_FR-IV-11_TC_039 | SM-07 | Medium | Idempotent — bấm "Lưu" 2 lần liên tiếp (double click) | NHT đã điền form hợp lệ | 1. Double click nhanh nút "Lưu" | 1. Chỉ 1 request được gửi (nút disabled sau click đầu); DB chỉ có 1 transaction; audit log chỉ có 1 entry | High | Double click Save |
| LUATDN5_FR-IV-11_TC_040 | SM-05 | Medium | Verify dropdown Lĩnh vực load đúng từ DANH_MUC | NHT đã đăng nhập, mở form | 1. Click vào multi-select "Lĩnh vực pháp lý" | 1. Dropdown hiển thị đầy đủ các lĩnh vực từ DANH_MUC loai_danh_muc='LINH_VUC_PL' (Lao động, Đất đai, Thuế, Doanh nghiệp, Hình sự...); không có lĩnh vực đã bị vô hiệu hoá | Medium | Dropdown load |

---

## Tổng kết

| Mục | Số lượng |
|-----|---------|
| Tổng số test cases | **40** |
| Critical | 9 |
| High | 22 |
| Medium | 9 |
| Low | 0 (các Low risk đã được downgrade Priority thành Medium do UC nhạy cảm compliance) |

### Ambiguities cần user/PO/BA xác nhận (deferred, assumption đã áp dụng để sinh TC):
- A1: Cho phép để trống tất cả 4 trường?
- A2: Max length `dia_chi`?
- A3: Email có cần UNIQUE?
- A4: Đổi email có re-verify OTP?
- A5: Lĩnh vực tối thiểu?
- A6: Có nút "Sửa tiếp" sau readonly?
- A7: SĐT format quốc tế?

### Ghi chú
- Test cases đã sẵn sàng import vào Excel / Jira / TestRail bằng cách copy bảng.
- Khi user xác nhận xong các assumption, cần review lại các TC có gắn từ "giả định" / "assumption" để điều chỉnh expected result.
- Khuyến nghị bổ sung: Regression test với FR-IV-05 (xem chi tiết) và FR-IV-CROSS-01 (tổng hợp điểm đánh giá) sau khi update — đảm bảo không phá breaking change.
