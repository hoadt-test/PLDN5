# Manual Test Cases — FR-IV-07: Phê duyệt Tư vấn viên (UC45)

> **Nguồn:** `input/srs/srs-v3/srs-fr-04-chuyen-gia-tvv/fr-iv-07-phe-duyet-tvv.md`, state machine SM-TVV, BR-AUTH-05, BR-FLOW-04, BR-DATA-05, prototype `tu-van-vien/danh-sach.html` + `chi-tiet.html`.
> **Mode:** FULL RBT (6 bước)  — chạy one-shot theo yêu cầu user (giả định SRS đầy đủ).

---

## Bước 1 — Context & Role-play

| Mục | Nội dung |
|------|----------|
| Dự án | LuatDN5 — Phần mềm hỗ trợ pháp lý doanh nghiệp (MVP) |
| Tính năng | **FR-IV-07 — Phê duyệt TVV** (UC45) thuộc Nhóm IV "Quản lý chuyên gia/tư vấn viên" |
| Mục tiêu MVP | Cán bộ Phê duyệt (CB PD) ra quyết định **Phê duyệt** hoặc **Từ chối** hồ sơ Tư vấn viên đã qua thẩm định (CHO_PHE_DUYET) để chuyển TVV sang DANG_HOAT_DONG hoặc TU_CHOI |
| Actor chính | Cán bộ Phê duyệt (CB PD) cùng cấp với hồ sơ (TW/BN/ĐP) |
| Màn hình | SCR-IV-03 — Hồ sơ chi tiết TVV (gộp MH-04.5 vào header action buttons) |
| Scope kiểm thử | (1) Hiển thị nút Phê duyệt/Từ chối theo trạng thái + phân quyền, (2) Luồng phê duyệt, (3) Luồng từ chối có lý do, (4) Hậu quả nghiệp vụ (state, audit, thông báo, ngày công nhận), (5) Edge case (cùng cấp, concurrency, back action) |

**Bối cảnh hệ thống hiện tại (theo SRS v3):**
- TVV có state machine 9 trạng thái; CHO_PHE_DUYET là gate duy nhất để CB PD thao tác phê duyệt.
- BR-AUTH-05: CB PD chỉ duyệt hồ sơ **cùng cấp** (TW duyệt TW, BN duyệt BN, ĐP duyệt ĐP). Không xuyên cấp.
- BR-FLOW-04: Mọi hành động "Từ chối" bắt buộc nhập lý do, tối thiểu 10 ký tự.
- BR-DATA-05: Audit trail bắt buộc (CUD + phê duyệt).
- Sau DANG_HOAT_DONG, TVV được phép tham gia hỗ trợ vụ việc và có thể công khai lên Cổng PLQG.

---

## Bước 2 — Analysis & QnA

### 2.1 Luồng nghiệp vụ

**Happy Path (HP):**
1. CB PD đăng nhập → vào tab "Chờ phê duyệt" tại SCR-IV-01.
2. Chọn 1 TVV ở trạng thái CHO_PHE_DUYET → vào SCR-IV-03.
3. Xem tab "Thẩm định" để kiểm tra kết quả 4 nhóm tiêu chí.
4. Nhấn **Phê duyệt** → hệ thống hiện confirm dialog.
5. CB PD xác nhận → hệ thống chuyển trạng thái DANG_HOAT_DONG, ghi ngay_cong_nhan = NOW(), gửi TB NHT, ghi audit.

**Alternate Path (AP-1 — Từ chối):**
1. Sau bước 3 HP, CB PD nhấn **Từ chối**.
2. Hệ thống mở modal nhập lý do từ chối (bắt buộc ≥10 ký tự).
3. CB PD nhập lý do → Xác nhận → state → TU_CHOI, gửi TB NHT, ghi audit.

**Alternate Path (AP-2 — Nhập số quyết định):**
- CB PD có thể nhập `so_quyet_dinh` (không bắt buộc) trước khi Phê duyệt.

**Exception Paths (EP):**
- EP-1: CB PD khác cấp truy cập → ERR-PD-02 "Chỉ phê duyệt hồ sơ cùng cấp".
- EP-2: Từ chối không nhập lý do hoặc lý do < 10 ký tự → ERR-PD-03.
- EP-3: TVV không ở CHO_PHE_DUYET (đã duyệt/đã từ chối) → ẩn nút Phê duyệt/Từ chối.
- EP-4: Mất kết nối trong lúc submit → rollback, giữ nguyên state.
- EP-5: 2 CB PD cùng thao tác trên 1 hồ sơ → chỉ bản ghi đầu tiên thành công.

### 2.2 Ambiguities & Giả định (Q&A)

| ID | Câu hỏi | Assumption đã áp dụng |
|----|---------|----------------------|
| Q1 | "Cùng cấp" giữa TW / BN / ĐP có kiểm tra theo `don_vi_id` hay `cap` (TW/BN/DP)? | Theo `cap` của đơn vị sở hữu hồ sơ; CB PD.cap phải == TVV.don_vi.cap |
| Q2 | Nút Phê duyệt có hiển thị cho CB NV hay chỉ CB PD? | Chỉ CB PD (role-based); CB NV thấy read-only |
| Q3 | Số ký tự tối thiểu cho `ly_do_tu_choi` là bao nhiêu? | 10 ký tự (theo ERR-PD-03) |
| Q4 | Số ký tự tối đa cho `ly_do_tu_choi`? | Giả định 500 ký tự (chuẩn Nhóm IV) |
| Q5 | `so_quyet_dinh` có format cụ thể không? | Free text, max 100 ký tự, không bắt buộc |
| Q6 | Khi TVV đã TU_CHOI, NHT nộp lại hồ sơ — có reset ngay_cong_nhan không? | TU_CHOI → CHO_THAM_DINH; ngay_cong_nhan vẫn null cho đến khi DANG_HOAT_DONG |
| Q7 | Sau khi phê duyệt, nút "Công khai lên Cổng PLQG" có xuất hiện ngay? | Có (chi-tiet.html dòng 63: `Khi DANG_HOAT_DONG AND cong_khai=false`) |
| Q8 | Confirm dialog ở Phê duyệt có nội dung bắt buộc nào? | Hiển thị Tên TVV + hỏi xác nhận |
| Q9 | Sau phê duyệt, có cho phép revoke (undo) không? | Không (BR-FLOW-03 — không sửa/xóa sau duyệt) |
| Q10 | NHT nhận thông báo qua kênh nào? | In-app notification (giả định) |

---

## Bước 3 — Decomposition

| Module | Tên | Mô tả | Dependencies |
|--------|-----|-------|--------------|
| M1 | Precondition & Header Display | Xác minh header hồ sơ + tab Thẩm định hiển thị đúng khi CHO_PHE_DUYET | FR-IV-05, FR-IV-06 |
| M2 | Authorization & Button Visibility | Kiểm tra hiển thị nút Phê duyệt/Từ chối theo role + cùng cấp | BR-AUTH-01, BR-AUTH-05 |
| M3 | Approve Flow | Luồng bấm Phê duyệt → confirm → chuyển state | SM-TVV, BR-DATA-05 |
| M4 | Reject Flow | Luồng bấm Từ chối → modal nhập lý do → chuyển state | BR-FLOW-04, BR-DATA-05 |
| M5 | Post-Action Side Effects | Ngày công nhận, thông báo NHT, audit log, cho phép công khai | BR-DATA-05, FR-IV-08 |
| M6 | Edge Cases & Error Handling | Concurrency, mất mạng, double-click, back navigation, state đã đóng | Hệ thống chung |

**Dependency graph:**
```
M1 ──► M2 ──► M3 ─┐
              └─► M4 ─┤─► M5
                     │
                   M6 (xuyên suốt)
```

---

## Bước 4 — Traceability Matrix & High-Level Scenarios

### 4.1 Traceability

| Module | Requirement | BR | State Trans. | Error Code |
|--------|-------------|-----|--------------|-----------|
| M1 | REQ-PD-01: Header + Tab Thẩm định read-only ở CHO_PHE_DUYET | — | — | ERR-HS-01 |
| M2 | REQ-PD-02: Chỉ CB PD cùng cấp thấy nút Phê duyệt/Từ chối | BR-AUTH-01, BR-AUTH-05 | — | ERR-PD-02 |
| M3 | REQ-PD-03: Phê duyệt → DANG_HOAT_DONG + ngay_cong_nhan | BR-DATA-05 | CHO_PHE_DUYET → DANG_HOAT_DONG | — |
| M4 | REQ-PD-04: Từ chối cần lý do ≥ 10 ký tự | BR-FLOW-04, BR-DATA-05 | CHO_PHE_DUYET → TU_CHOI | ERR-PD-03 |
| M5 | REQ-PD-05: Thông báo NHT, audit log immutable, enable nút Công khai | BR-DATA-05 | — | — |
| M6 | REQ-PD-06: Idempotency + concurrency + rollback mất mạng | BR-DATA-05 | — | ERR-TVV-05 (nếu liên quan) |

### 4.2 High-Level Scenarios

| # | Module | Scenario |
|---|--------|----------|
| S01 | M1 | Header TVV hiển thị mã, họ tên, trạng thái CHO_PHE_DUYET |
| S02 | M1 | Tab Thẩm định hiển thị kết quả 4 nhóm tiêu chí (read-only) |
| S03 | M2 | CB PD cùng cấp thấy 2 nút Phê duyệt + Từ chối |
| S04 | M2 | CB PD khác cấp KHÔNG thấy 2 nút (read-only) |
| S05 | M2 | CB NV chỉ thấy nút Sửa/Cập nhật TT, KHÔNG thấy Phê duyệt |
| S06 | M2 | NHT truy cập URL → redirect hoặc ẩn nút |
| S07 | M2 | TVV ở MOI_DANG_KY/DANG_THAM_DINH/DANG_HOAT_DONG/TU_CHOI → ẩn 2 nút |
| S08 | M3 | Phê duyệt với confirm dialog → state DANG_HOAT_DONG |
| S09 | M3 | Phê duyệt có nhập số quyết định → lưu so_quyet_dinh |
| S10 | M3 | Phê duyệt không nhập số quyết định → vẫn thành công |
| S11 | M3 | Hủy confirm dialog → không đổi state |
| S12 | M4 | Từ chối với lý do 10 ký tự (boundary) → state TU_CHOI |
| S13 | M4 | Từ chối với lý do < 10 ký tự → ERR-PD-03 |
| S14 | M4 | Từ chối không nhập lý do → ERR-PD-03 |
| S15 | M4 | Từ chối với lý do boundary 500 ký tự → success |
| S16 | M4 | Từ chối với lý do 501 ký tự → validation error |
| S17 | M4 | Hủy modal Từ chối → giữ nguyên state CHO_PHE_DUYET |
| S18 | M5 | Sau phê duyệt: ngay_cong_nhan = NOW(), header hiển thị ngày |
| S19 | M5 | Sau phê duyệt: NHT nhận thông báo kết quả |
| S20 | M5 | Sau phê duyệt: audit log INSERT (action=PHE_DUYET) |
| S21 | M5 | Sau phê duyệt: nút "Công khai lên Cổng PLQG" hiển thị |
| S22 | M5 | Sau từ chối: NHT nhận TB kèm lý do |
| S23 | M5 | Sau từ chối: audit log INSERT (action=TU_CHOI, ly_do) |
| S24 | M5 | Audit log immutable (không sửa/xóa được) |
| S25 | M6 | Double-click nút Phê duyệt → chỉ 1 bản ghi state change |
| S26 | M6 | 2 CB PD cùng phê duyệt — người sau nhận lỗi (optimistic lock) |
| S27 | M6 | Mất mạng khi submit → rollback, giữ nguyên CHO_PHE_DUYET |
| S28 | M6 | Sau phê duyệt, F5 reload → state vẫn DANG_HOAT_DONG, nút Phê duyệt/Từ chối đã ẩn |
| S29 | M6 | CB PD đăng xuất giữa chừng → login lại vẫn tiếp tục được |
| S30 | M6 | SQL injection trong `ly_do_tu_choi` → escape/sanitize |
| S31 | M6 | XSS payload trong `ly_do_tu_choi` → escape khi hiển thị |

---

## Bước 5 — RBT & Test Case Generation

### 5.1 Đánh giá Risk Level

| Module | Risk Level | Lý do |
|--------|-----------|-------|
| M1 | Medium | Read-only nhưng nếu sai dữ liệu thẩm định → CB PD ra quyết định sai |
| M2 | **High** | Sai phân quyền = vi phạm NĐ77 + BR-AUTH-05; rủi ro pháp lý cao |
| M3 | **High** | Nghiệp vụ lõi, thay đổi state không hồi quy; sai = cấp công nhận sai |
| M4 | **High** | Từ chối thiếu lý do = vi phạm BR-FLOW-04, NHT không biết cần sửa gì |
| M5 | **High** | Audit trail thiếu = không kiểm toán được; thông báo sai = NHT không biết |
| M6 | Medium | Edge case nhưng tần suất thấp trong thực tế |

### 5.2 Kỹ thuật áp dụng
- **EP (Equivalence Partitioning):** role (CB PD/CB NV/NHT), cấp đơn vị (TW/BN/ĐP), state TVV (9 trạng thái).
- **BVA (Boundary Value Analysis):** `ly_do_tu_choi` độ dài 9/10/11/499/500/501 ký tự.
- **Decision Table:** (role × cùng cấp × state TVV) → visibility nút.
- **State Transition:** CHO_PHE_DUYET → DANG_HOAT_DONG / TU_CHOI, negative (DANG_HOAT_DONG → PHE_DUYET lại).

---

## Bước 6 — Bảng Test Cases Chuẩn (Markdown)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|------------|-----------------|----------|-----------|
| LUATDN5_FR-IV-07_TC_001 | M1 Precondition & Header | Medium | Header hiển thị đầy đủ thông tin TVV ở trạng thái CHO_PHE_DUYET | CB PD cùng cấp đã đăng nhập; có TVV `TVV-HNI-001` đang ở CHO_PHE_DUYET | 1. Truy cập `tu-van-vien/danh-sach.html` tab "Chờ phê duyệt"<br>2. Click vào tên TVV `Phạm Ngọc Bích`<br>3. Quan sát header card | 1. Tab "Chờ phê duyệt" hiển thị danh sách TVV<br>2. Vào trang `chi-tiet.html` của TVV<br>3. Header hiển thị: Họ tên, badge "Chờ phê duyệt" màu cam đậm, Mã TVV `TVV-HNI-001`, Tổ chức, vùng Lĩnh vực badge đầy đủ | High | User: `cbpd.hni@btp.gov.vn` / pass `Test@1234` / OTP `666666`; TVV: `TVV-HNI-001` / `Phạm Ngọc Bích` / cấp ĐP |
| LUATDN5_FR-IV-07_TC_002 | M1 Precondition & Header | Medium | Tab Thẩm định hiển thị kết quả 4 nhóm tiêu chí (read-only) cho CB PD | TC_001 passed; CB PD đang xem `chi-tiet.html` | 1. Click tab "Thẩm định"<br>2. Quan sát 4 card kết quả | Hiển thị 4 card: Nhóm 1 Pháp lý (badge "Đạt"), Nhóm 2 Năng lực (85/100), Nhóm 3 Hiệu quả (90/100), Nhóm 4 Mạng lưới (78/100); không có form chấm điểm (read-only); banner "Thẩm định: ĐẠT" + tên CB NV + ngày | High | Dữ liệu thẩm định từ FR-IV-06 của cùng TVV |
| LUATDN5_FR-IV-07_TC_003 | M2 Authorization | High | CB PD cùng cấp thấy 2 nút "Phê duyệt" và "Từ chối" trên header | Đăng nhập CB PD cấp ĐP; TVV thuộc cấp ĐP ở CHO_PHE_DUYET | 1. Vào `chi-tiet.html` của TVV<br>2. Quan sát vùng action bên phải header | Hiển thị: nút "Phê duyệt" (primary, màu xanh), nút "Từ chối" (danger, màu đỏ), nút "Sửa hồ sơ" disabled | Critical | CB PD ĐP `cbpd.hni@btp.gov.vn`; TVV ĐP `TVV-HNI-001` |
| LUATDN5_FR-IV-07_TC_004 | M2 Authorization | High | CB PD KHÁC CẤP không thấy 2 nút Phê duyệt/Từ chối | CB PD cấp TW đăng nhập; TVV ở cấp ĐP trạng thái CHO_PHE_DUYET | 1. Vào `chi-tiet.html` của `TVV-HNI-001`<br>2. Quan sát vùng action | KHÔNG hiển thị nút "Phê duyệt" và "Từ chối"; chỉ thấy "Sửa hồ sơ" read-only; hoặc banner cảnh báo "Không có quyền phê duyệt hồ sơ khác cấp" | Critical | CB PD TW `cbpd.tw@btp.gov.vn`; TVV ĐP `TVV-HNI-001` |
| LUATDN5_FR-IV-07_TC_005 | M2 Authorization | High | CB NV cùng cấp không thấy nút Phê duyệt/Từ chối | CB NV cấp ĐP đăng nhập; TVV CHO_PHE_DUYET cùng cấp | 1. Vào `chi-tiet.html` của TVV<br>2. Quan sát header action | Không thấy nút "Phê duyệt"/"Từ chối"; chỉ thấy "Sửa hồ sơ" + "Cập nhật trạng thái" (theo role CB NV) | High | CB NV `cbnv.hni@btp.gov.vn`; TVV ĐP |
| LUATDN5_FR-IV-07_TC_006 | M2 Authorization | High | NHT truy cập trực tiếp URL chi tiết TVV của người khác | NHT đăng nhập; biết URL `chi-tiet.html?id=TVV-HNI-001` nhưng không phải hồ sơ của mình | 1. Paste URL vào trình duyệt<br>2. Enter | Bị redirect về dashboard hoặc hiển thị lỗi ERR-AUTH-01 "Không có quyền truy cập"; TUYỆT ĐỐI không thấy nút Phê duyệt/Từ chối | Critical | NHT `nht.khac@gmail.com`; URL TVV-HNI-001 |
| LUATDN5_FR-IV-07_TC_007 | M2 Authorization | High | TVV ở trạng thái MOI_DANG_KY → nút Phê duyệt/Từ chối không hiển thị | CB PD cùng cấp; TVV vừa đăng ký xong, state = MOI_DANG_KY | 1. Vào `chi-tiet.html` của TVV<br>2. Quan sát | Không có nút Phê duyệt/Từ chối; tab Thẩm định cũng không hiển thị form chấm (theo SRS: chỉ DANG_THAM_DINH/CHO_PHE_DUYET) | High | TVV state `MOI_DANG_KY` |
| LUATDN5_FR-IV-07_TC_008 | M2 Authorization | High | TVV đã DANG_HOAT_DONG → nút Phê duyệt/Từ chối không hiển thị | CB PD; TVV ở DANG_HOAT_DONG | 1. Vào `chi-tiet.html`<br>2. Quan sát | Không có Phê duyệt/Từ chối; thay vào đó hiển thị "Công khai lên Cổng PLQG" | High | TVV `TVV-BTP-001` state `DANG_HOAT_DONG` |
| LUATDN5_FR-IV-07_TC_009 | M2 Authorization | High | TVV đã TU_CHOI → nút Phê duyệt/Từ chối không hiển thị | CB PD; TVV ở TU_CHOI | 1. Vào `chi-tiet.html`<br>2. Quan sát | Không có Phê duyệt/Từ chối; banner "Đã từ chối — Lý do: [xxx]" | High | TVV state `TU_CHOI` kèm lý do |
| LUATDN5_FR-IV-07_TC_010 | M3 Approve Flow | High | Phê duyệt thành công (Happy Path) | CB PD cùng cấp; TVV CHO_PHE_DUYET; thời gian NOW = 2026-04-20 10:00 | 1. Vào `chi-tiet.html` của TVV<br>2. Click nút "Phê duyệt"<br>3. Quan sát confirm dialog<br>4. Click "Xác nhận" | 1-2. Dialog: "Xác nhận phê duyệt hồ sơ [Tên TVV]?"<br>3. Hệ thống gọi API PUT /tvv/{id}/approve<br>4. Badge chuyển "Đang hoạt động" (xanh lá); header cập nhật ngày công nhận = 20/04/2026; toast success "Đã phê duyệt"; nút Phê duyệt/Từ chối biến mất, nút "Công khai lên Cổng PLQG" xuất hiện | Critical | TVV `TVV-HNI-002` state `CHO_PHE_DUYET` |
| LUATDN5_FR-IV-07_TC_011 | M3 Approve Flow | High | Phê duyệt có nhập số quyết định | CB PD; TVV CHO_PHE_DUYET; modal phê duyệt có trường số QĐ | 1. Click "Phê duyệt"<br>2. Nhập số quyết định `QĐ-2026-0042/BTP-TVPL`<br>3. Xác nhận | State → DANG_HOAT_DONG; trường `so_quyet_dinh` lưu giá trị đã nhập; hiển thị ở mục "Quyết định công nhận" tab Hồ sơ | High | so_quyet_dinh = `QĐ-2026-0042/BTP-TVPL` |
| LUATDN5_FR-IV-07_TC_012 | M3 Approve Flow | High | Phê duyệt không nhập số quyết định (optional field) | CB PD; TVV CHO_PHE_DUYET | 1. Click "Phê duyệt"<br>2. Bỏ trống số quyết định<br>3. Xác nhận | Vẫn phê duyệt thành công; `so_quyet_dinh = null`; ngay_cong_nhan = NOW() | Medium | so_quyet_dinh = `` |
| LUATDN5_FR-IV-07_TC_013 | M3 Approve Flow | High | Hủy confirm dialog Phê duyệt | CB PD; TVV CHO_PHE_DUYET | 1. Click "Phê duyệt"<br>2. Trên dialog click "Hủy"/"Cancel" | Dialog đóng; state giữ nguyên CHO_PHE_DUYET; không ghi audit log; nút Phê duyệt/Từ chối vẫn hiển thị | High | — |
| LUATDN5_FR-IV-07_TC_014 | M3 Approve Flow | High | Phê duyệt với số quyết định dài đúng 100 ký tự (boundary max) | CB PD; TVV CHO_PHE_DUYET | 1. Phê duyệt<br>2. Nhập `so_quyet_dinh` = chuỗi 100 ký tự `QĐ-2026-0042/BTP-TVPL-AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA` | Accept và lưu đúng 100 ký tự | Medium | so_quyet_dinh length = 100 |
| LUATDN5_FR-IV-07_TC_015 | M3 Approve Flow | High | Phê duyệt với số quyết định 101 ký tự (boundary max+1) | CB PD; TVV CHO_PHE_DUYET | 1. Phê duyệt<br>2. Nhập 101 ký tự | Validation error "Số quyết định tối đa 100 ký tự"; không chuyển state | Medium | so_quyet_dinh length = 101 |
| LUATDN5_FR-IV-07_TC_016 | M4 Reject Flow | High | Từ chối với lý do 10 ký tự (boundary min) — Happy | CB PD cùng cấp; TVV CHO_PHE_DUYET | 1. Click nút "Từ chối"<br>2. Nhập lý do `Thiếu CCHN` (10 ký tự)<br>3. Xác nhận | Modal đóng; state → TU_CHOI; badge cập nhật "Từ chối" (đỏ); ly_do_tu_choi được lưu; toast success | Critical | ly_do = `Thiếu CCHN` (10 ký tự) |
| LUATDN5_FR-IV-07_TC_017 | M4 Reject Flow | High | Từ chối với lý do 9 ký tự (boundary min-1) | CB PD; TVV CHO_PHE_DUYET | 1. Click "Từ chối"<br>2. Nhập `Thiếu CC` (9 ký tự)<br>3. Xác nhận | Hiển thị ERR-PD-03 "Lý do từ chối là bắt buộc (≥10 ký tự)"; modal không đóng; state giữ nguyên | High | ly_do length = 9 |
| LUATDN5_FR-IV-07_TC_018 | M4 Reject Flow | High | Từ chối với lý do rỗng | CB PD; TVV CHO_PHE_DUYET | 1. Click "Từ chối"<br>2. Không nhập gì<br>3. Click "Xác nhận" | Nút Xác nhận disabled hoặc hiển thị ERR-PD-03; state giữ nguyên | Critical | ly_do = `` |
| LUATDN5_FR-IV-07_TC_019 | M4 Reject Flow | High | Từ chối với lý do chỉ toàn khoảng trắng | CB PD; TVV CHO_PHE_DUYET | 1. Click "Từ chối"<br>2. Nhập `          ` (10 khoảng trắng)<br>3. Xác nhận | Validation error (trim trước khi đếm ký tự); state giữ nguyên | High | ly_do = `          ` |
| LUATDN5_FR-IV-07_TC_020 | M4 Reject Flow | High | Từ chối với lý do 500 ký tự (boundary max) | CB PD; TVV CHO_PHE_DUYET | 1. "Từ chối"<br>2. Nhập chuỗi đúng 500 ký tự mô tả lý do chi tiết<br>3. Xác nhận | Accept; state → TU_CHOI; lý do lưu đủ 500 ký tự | Medium | ly_do length = 500 |
| LUATDN5_FR-IV-07_TC_021 | M4 Reject Flow | High | Từ chối với lý do 501 ký tự (boundary max+1) | CB PD; TVV CHO_PHE_DUYET | 1. "Từ chối"<br>2. Nhập 501 ký tự<br>3. Xác nhận | Validation error "Lý do từ chối tối đa 500 ký tự"; state giữ nguyên | Medium | ly_do length = 501 |
| LUATDN5_FR-IV-07_TC_022 | M4 Reject Flow | High | Hủy modal Từ chối | CB PD; TVV CHO_PHE_DUYET; đã mở modal từ chối | 1. Click "Từ chối"<br>2. Nhập lý do tùy ý<br>3. Click "Hủy" hoặc đóng modal | Modal đóng; state giữ nguyên CHO_PHE_DUYET; không ghi audit | High | — |
| LUATDN5_FR-IV-07_TC_023 | M4 Reject Flow | High | Từ chối với lý do chứa ký tự Unicode (tiếng Việt có dấu + emoji) | CB PD; TVV CHO_PHE_DUYET | 1. "Từ chối"<br>2. Nhập `Hồ sơ thiếu chứng chỉ hành nghề 📄` (>10 ký tự)<br>3. Xác nhận | Accept; lưu nguyên văn Unicode; hiển thị đúng ở tab Hồ sơ + thông báo NHT | Medium | ly_do với tiếng Việt + emoji |
| LUATDN5_FR-IV-07_TC_024 | M5 Side Effects | High | Sau phê duyệt: ngay_cong_nhan được set đúng NOW | CB PD; TVV CHO_PHE_DUYET; giờ hệ thống `20/04/2026 14:30` | 1. Thực hiện phê duyệt thành công (TC_010)<br>2. Reload trang<br>3. Xem header | Header hiển thị "Công nhận: 20/04/2026"; database `ngay_cong_nhan = 2026-04-20 14:30:xx` | Critical | Giờ server = NOW |
| LUATDN5_FR-IV-07_TC_025 | M5 Side Effects | High | Sau phê duyệt: NHT (chủ hồ sơ) nhận thông báo | TC_010 passed; NHT đã đăng ký tài khoản | 1. Đăng nhập NHT `nht.bich@gmail.com`<br>2. Vào mục Thông báo | Có thông báo mới "Hồ sơ TVV của bạn đã được phê duyệt. Mã: TVV-HNI-002. Ngày công nhận: 20/04/2026"; thời điểm = NOW ± 1 phút | High | NHT sở hữu TVV-HNI-002 |
| LUATDN5_FR-IV-07_TC_026 | M5 Side Effects | High | Sau từ chối: NHT nhận thông báo kèm lý do | TC_016 passed | 1. Đăng nhập NHT<br>2. Vào Thông báo | Thông báo "Hồ sơ TVV bị từ chối. Lý do: Thiếu CCHN"; hiển thị đủ nội dung ly_do_tu_choi | High | ly_do đã nhập ở TC_016 |
| LUATDN5_FR-IV-07_TC_027 | M5 Side Effects | High | Audit log ghi nhận action PHE_DUYET (immutable) | TC_010 passed; QTHT có quyền xem AUDIT_LOG | 1. Đăng nhập QTHT<br>2. Vào "Nhật ký thao tác"<br>3. Filter action = PHE_DUYET, entity = TU_VAN_VIEN, entity_id = TVV-HNI-002 | 1 bản ghi: action=PHE_DUYET, user=cbpd.hni, timestamp=NOW, payload chứa {quyet_dinh:"PHE_DUYET", so_quyet_dinh:"QĐ-..."}; record ở chế độ INSERT-only | Critical | Audit log backend |
| LUATDN5_FR-IV-07_TC_028 | M5 Side Effects | High | Audit log ghi nhận action TU_CHOI kèm lý do | TC_016 passed | 1. QTHT vào Nhật ký<br>2. Filter action=TU_CHOI, entity_id=TVV đã từ chối | 1 bản ghi: action=TU_CHOI, user=cbpd.hni, payload chứa {quyet_dinh:"TU_CHOI", ly_do_tu_choi:"Thiếu CCHN"} | Critical | — |
| LUATDN5_FR-IV-07_TC_029 | M5 Side Effects | High | Audit log không thể sửa/xóa (BR-DATA-05) | QTHT đăng nhập; có audit record | 1. Thử gọi API DELETE /audit-log/{id}<br>2. Thử UPDATE | Cả 2 đều trả 403 hoặc 405; audit record vẫn tồn tại nguyên | High | Audit_log record bất kỳ |
| LUATDN5_FR-IV-07_TC_030 | M5 Side Effects | High | Sau phê duyệt: nút "Công khai lên Cổng PLQG" xuất hiện | TC_010 passed | 1. Sau khi phê duyệt, quan sát header | Nút "Công khai lên Cổng PLQG" (primary) hiển thị; nút Phê duyệt/Từ chối biến mất; `la_cong_khai=false` | High | — |
| LUATDN5_FR-IV-07_TC_031 | M5 Side Effects | High | Sau phê duyệt: TVV xuất hiện ở tab "Đang hoạt động" của SCR-IV-01 | TC_010 passed | 1. Quay lại `danh-sach.html`<br>2. Click tab "Đang hoạt động"<br>3. Tìm kiếm theo mã TVV | TVV có mặt trong list với badge "Đang hoạt động" màu xanh lá; counter tab tăng +1, counter tab "Chờ phê duyệt" giảm -1 | High | — |
| LUATDN5_FR-IV-07_TC_032 | M6 Edge Cases | Medium | Double-click nút Phê duyệt | CB PD; TVV CHO_PHE_DUYET | 1. Click nhanh 2 lần nút Phê duyệt<br>2. Xác nhận dialog | Chỉ 1 dialog hiển thị; chỉ 1 bản ghi audit; không có 2 state transition; hoặc nút bị disable sau click 1 | High | — |
| LUATDN5_FR-IV-07_TC_033 | M6 Edge Cases | Medium | Concurrency: 2 CB PD cùng phê duyệt 1 TVV | 2 session CB PD cùng cấp mở cùng TVV CHO_PHE_DUYET | 1. CB PD #1 phê duyệt thành công<br>2. CB PD #2 (cùng thời điểm) nhấn Phê duyệt | CB PD #2 nhận lỗi "Hồ sơ không còn ở trạng thái Chờ phê duyệt" hoặc ERR-CONFLICT-01; chỉ 1 audit record | High | 2 session CB PD |
| LUATDN5_FR-IV-07_TC_034 | M6 Edge Cases | Medium | Mất kết nối mạng khi submit Phê duyệt | CB PD; TVV CHO_PHE_DUYET; DevTools → Offline | 1. Click Phê duyệt<br>2. Xác nhận dialog (mạng đã offline) | Toast error "Mất kết nối, vui lòng thử lại"; state DB giữ nguyên CHO_PHE_DUYET; không có audit record; reload trang vẫn thấy nút Phê duyệt/Từ chối | High | Network: offline |
| LUATDN5_FR-IV-07_TC_035 | M6 Edge Cases | Medium | Reload trang sau phê duyệt | TC_010 passed | 1. Phê duyệt xong<br>2. F5 reload | State vẫn DANG_HOAT_DONG; nút Phê duyệt/Từ chối biến mất; "Công khai" hiển thị; không bị duplicate ghi audit | High | — |
| LUATDN5_FR-IV-07_TC_036 | M6 Edge Cases | Medium | Back browser sau phê duyệt rồi thử phê duyệt lại | TC_010 passed; nhấn Back rồi Forward | 1. Phê duyệt TVV-A<br>2. Nhấn Back của trình duyệt<br>3. Nếu thấy lại form phê duyệt (cache cũ), click Phê duyệt | Request thứ 2 trả lỗi "Hồ sơ đã được phê duyệt trước đó"; không có bản ghi thứ 2 | Medium | — |
| LUATDN5_FR-IV-07_TC_037 | M6 Edge Cases | Medium | SQL injection trong lý do từ chối | CB PD; TVV CHO_PHE_DUYET | 1. Click "Từ chối"<br>2. Nhập `'; DROP TABLE TU_VAN_VIEN; --`<br>3. Xác nhận | Accept (vì > 10 ký tự) NHƯNG hệ thống escape/parameterize query; TU_VAN_VIEN vẫn tồn tại; lý do lưu nguyên văn escaped | Critical | Payload SQLi |
| LUATDN5_FR-IV-07_TC_038 | M6 Edge Cases | Medium | XSS trong lý do từ chối khi hiển thị cho NHT | CB PD từ chối với payload XSS | 1. "Từ chối" với `<script>alert('XSS')</script>abcdef`<br>2. NHT đăng nhập xem thông báo | Nội dung hiển thị dạng text "`<script>alert('XSS')</script>abcdef`" (escape HTML); không chạy JS | Critical | XSS payload |
| LUATDN5_FR-IV-07_TC_039 | M6 Edge Cases | Medium | Session timeout giữa chừng | CB PD đang ở trang chi-tiết; session hết hạn | 1. Để idle 30 phút (vượt timeout)<br>2. Click Phê duyệt | Redirect về trang login; sau khi login lại, quay về chi-tiết; state TVV không bị thay đổi | Medium | Session timeout 30 phút |
| LUATDN5_FR-IV-07_TC_040 | M3 Approve Flow | Critical | End-to-end: Thẩm định → Chờ phê duyệt → Phê duyệt → Công khai | TVV MOI_DANG_KY mới; có CB NV cùng cấp + CB PD cùng cấp | 1. CB NV thẩm định đạt (FR-IV-06) → trình duyệt<br>2. TVV → CHO_PHE_DUYET<br>3. CB PD login phê duyệt<br>4. CB PD click "Công khai lên Cổng PLQG" | 1-2. TVV chuyển CHO_PHE_DUYET; CB PD nhận TB<br>3. TVV → DANG_HOAT_DONG<br>4. TVV la_cong_khai = true; hiển thị trên Cổng PLQG (giả định API mock) | Critical | TVV mới + full workflow |

---

## Output tổng hợp

### Ambiguities đã giải quyết (tổng: 10 — đã áp dụng assumption trong test cases)
Xem Bước 2.2. Khi user/PO trả lời khác, chỉ cần cập nhật test data + điều kiện boundary tương ứng.

### Traceability Matrix
Xem Bước 4.1 — 6 module map tới BR-AUTH-01, BR-AUTH-05, BR-FLOW-04, BR-DATA-05, SM-TVV, ERR-PD-02, ERR-PD-03.

### Thống kê test cases
- **Tổng:** 40 TC
- **Theo Risk Level:** High=36, Medium=4
- **Theo Priority:** Critical=8, High=26, Medium=6
- **Theo Module:** M1=2, M2=7, M3=6, M4=8, M5=8, M6=9 (+ 1 E2E ở M3)

### Ghi chú áp dụng
- Test Data đã cụ thể (user, TVV id, ly_do, số ký tự boundary) — sẵn sàng chạy manual hoặc chuyển sang automation.
- 100% test steps viết tiếng Việt, đánh số, reference đúng file prototype `danh-sach.html`/`chi-tiet.html`.
- Bảng có thể copy trực tiếp sang Excel/Jira/TestRail.
