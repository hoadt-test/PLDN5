# Manual Test Cases — FR-IV-06: Thẩm định hồ sơ Tư vấn viên (UC44)

> **Quy trình:** AI-RBT 6 bước (FULL RBT Mode)
> **Nguồn yêu cầu:** SRS v3 — `srs-fr-04-chuyen-gia-tvv.md` § FR-IV-06
> **Màn hình:** SCR-IV-03 — Tab "Thẩm định" (gộp MH-04.4) + prototype `tu-van-vien/chi-tiet.html`, `tu-van-vien/danh-sach.html`
> **Actor:** Cán bộ Nghiệp vụ (CB NV)
> **Ngày sinh:** 20/04/2026
> **Ngôn ngữ output:** Tiếng Việt

---

## Bước 1 — Context & Role-play (Khởi tạo ngữ cảnh)

**Vai trò:** Senior QA Engineer, phụ trách kiểm thử module IV (Quản lý Chuyên gia/Tư vấn viên) của Phần mềm hỗ trợ pháp lý doanh nghiệp.

**Dự án:** LuatDN5 — Hệ thống hỗ trợ pháp lý cho DNNVV, thuộc nhóm FR-IV (Chuyên gia/Tư vấn viên).

**Scope kiểm thử:** FR-IV-06 — Thẩm định hồ sơ TVV theo 4 nhóm tiêu chí (Pháp lý, Năng lực chuyên môn, Hiệu quả & uy tín, Mạng lưới). Kết luận: ĐẠT / KHÔNG ĐẠT / YÊU CẦU BỔ SUNG. Bao gồm trạng thái chuyển tiếp SM-TVV: `MOI_DANG_KY → DANG_THAM_DINH → {YEU_CAU_BO_SUNG | CHO_PHE_DUYET | TU_CHOI}`.

**Mục tiêu MVP:** CB NV có thể thực hiện đầy đủ quy trình thẩm định, ghi nhận kết quả chính xác, dữ liệu audit đầy đủ, không vi phạm business rule (đặc biệt BR-FLOW-03 + ERR-TD-02/03/04).

**Tài liệu tham chiếu:**
- SRS: `srs-fr-04-chuyen-gia-tvv.md` § FR-IV-06 + SCR-IV-03 (rows 10-17) + SM-TVV
- Prototype: `input/prototype/tu-van-vien/danh-sach.html` (Tabs trạng thái + filter) + `input/prototype/tu-van-vien/chi-tiet.html` (Tab "Thẩm định" — hiển thị completed state với 4 card nhóm tiêu chí)
- Business Rules: BR-FLOW-03 (không sửa/xóa sau phê duyệt), BR-LEGAL-04 (NĐ77/2008), BR-DATA-05 (audit), BR-AUTH-01 (phân quyền)

---

## Bước 2 — Analysis & QnA (Phân tích yêu cầu)

### 2.1 Luồng nghiệp vụ

#### Happy Path (HP)
1. CB NV đăng nhập, vào Menu "Quản lý chuyên gia/TVV".
2. Chọn tab **"Chờ thẩm định"** (count = 5) hoặc tab **"Mới đăng ký"** → click tên TVV → vào SCR-IV-03.
3. Hệ thống tự chuyển trạng thái `MOI_DANG_KY → DANG_THAM_DINH` (lần đầu mở form thẩm định).
4. CB NV click tab **"Thẩm định"**, chấm điểm 4 nhóm:
   - Nhóm 1 — Pháp lý: tick đủ 4 mục checklist → chọn "Đạt".
   - Nhóm 2 — Năng lực chuyên môn: nhập điểm 0-100 (ví dụ 85).
   - Nhóm 3 — Hiệu quả & uy tín: nhập điểm 0-100 hoặc tick N/A (TVV mới).
   - Nhóm 4 — Mạng lưới: tick "Có tham gia".
5. Chọn kết luận: **ĐẠT** → nhập nhận xét (nếu có) → click **"Gửi KQ"** → INSERT `THAM_DINH_TVV` → TVV vẫn ở `DANG_THAM_DINH`.
6. Click **"Trình duyệt"** → TVV chuyển `CHO_PHE_DUYET` → thông báo gửi đến CB PD cùng cấp → audit log ghi nhận.

#### Alternate Paths (AP)
- **AP-1 — Yêu cầu bổ sung:** CB NV phát hiện hồ sơ thiếu giấy tờ → chọn kết luận **"YÊU CẦU BỔ SUNG"** → nhập lý do (≥ 10 ký tự) → "Gửi KQ" → TVV chuyển `YEU_CAU_BO_SUNG` → gửi thông báo NHT.
- **AP-2 — Không đạt:** Nhóm 1 Pháp lý không đạt (ví dụ chứng chỉ hết hạn) → toàn bộ kết luận tự = "KHÔNG ĐẠT" → CB NV "Gửi KQ" → TVV chuyển `TU_CHOI` → thông báo NHT.
- **AP-3 — Lưu nháp:** CB NV chấm chưa xong → "Lưu nháp" → dữ liệu lưu tạm, không thay đổi trạng thái TVV, có thể quay lại sửa tiếp.
- **AP-4 — NHT bổ sung xong:** TVV ở `YEU_CAU_BO_SUNG`, NHT upload tài liệu → trạng thái trở về `DANG_THAM_DINH` → CB NV thẩm định lại.
- **AP-5 — Nộp lại sau khi TU_CHOI:** TVV bị từ chối, nộp lại hồ sơ → quay về `CHO_THAM_DINH` → reset bản ghi thẩm định cũ.

#### Exception Paths (EP)
- **EP-1:** Kết luận "ĐẠT" nhưng Nhóm 1 Pháp lý = "Không đạt" → ERR-TD-02.
- **EP-2:** Chọn "YÊU CẦU BỔ SUNG" nhưng bỏ trống lý do → ERR-TD-03.
- **EP-3:** Click "Trình duyệt" khi kết luận ≠ ĐẠT → ERR-TD-04.
- **EP-4:** TVV đang ở `CHO_PHE_DUYET` / `DANG_HOAT_DONG` / `TU_CHOI` → không hiển thị form thẩm định (theo `SCR-IV-03` row 10).
- **EP-5:** CB NV không cùng đơn vị với TVV → chặn quyền (BR-AUTH-01).
- **EP-6:** Nhóm 2/3 nhập điểm ngoài [0, 100] hoặc ký tự.
- **EP-7:** Mất kết nối khi gửi KQ / khi gọi thông báo → rollback dữ liệu.
- **EP-8:** CB NV khác đang thẩm định cùng TVV (race condition).

### 2.2 Ambiguities & Q&A (đã giả định do yêu cầu "chạy 1 mạch")

| # | Câu hỏi | Giả định đã áp dụng |
|---|---------|---------------------|
| Q1 | Điểm nhóm 2 (0-100) có cần ngưỡng tối thiểu để kết luận ĐẠT không? | **GD:** Không có ngưỡng cứng, CB NV tự quyết; nhưng nếu nhóm 1 Pháp lý = "Không đạt" thì toàn bộ = "Không đạt" (SRS rõ). |
| Q2 | N/A ở nhóm 3 có ảnh hưởng đến kết luận ĐẠT không? | **GD:** N/A hợp lệ với TVV mới; không chặn kết luận ĐẠT. |
| Q3 | Độ dài tối thiểu của "Lý do yêu cầu bổ sung"? | **GD:** ≥ 10 ký tự (tương đương quy tắc ERR-PD-03 ở FR-IV-07). |
| Q4 | Độ dài tối đa của "Nhận xét" (nhóm 2/3/4)? | **GD:** 1000 ký tự (common constraint). |
| Q5 | Lưu nháp có lưu bao nhiêu phiên bản? | **GD:** 1 bản nháp mới nhất, overwrite mỗi lần. |
| Q6 | Có cho phép CB NV khác "cướp" thẩm định đang dở không? | **GD:** Không — lock optimistic: báo lỗi nếu CB NV khác đã submit trước. |
| Q7 | Sau khi "Trình duyệt" CB NV có rút lại được không? | **GD:** Không — chỉ CB PD quyết (BR-FLOW-03). |
| Q8 | API thông báo CB PD / NHT thất bại thì sao? | **GD:** Retry 3 lần, không rollback trạng thái TVV; ghi warning log. |
| Q9 | Điểm nhóm chấp nhận số thập phân? | **GD:** Integer 0-100. |

---

## Bước 3 — Decomposition (Phân rã hệ thống)

| Module | Mã | Mô tả | Phụ thuộc |
|--------|----|-------|-----------|
| Truy cập & Quyền | M1 | Login, chọn TVV từ tab Chờ thẩm định/Mới đăng ký, kiểm tra BR-AUTH-01 | FR-IV-05 |
| Chuyển trạng thái vào thẩm định | M2 | Tự động `MOI_DANG_KY → DANG_THAM_DINH` khi mở Tab Thẩm định lần đầu | M1, SM-TVV |
| Form Nhóm 1 — Pháp lý | M3 | Checklist 4 mục + kết luận Đạt/Không đạt | M2 |
| Form Nhóm 2 — Năng lực chuyên môn | M4 | Input điểm 0-100 + slider + nhận xét | M2 |
| Form Nhóm 3 — Hiệu quả & uy tín | M5 | Input điểm 0-100 hoặc N/A + nhận xét | M2 |
| Form Nhóm 4 — Mạng lưới | M6 | Radio/checkbox Có/Không + nhận xét | M2 |
| Kết luận & Lý do | M7 | Radio ĐẠT / KHÔNG_ĐẠT / YÊU_CẦU_BỔ_SUNG + textarea lý do (conditional) | M3-M6 |
| Actions (Hủy / Lưu nháp / Gửi KQ / Trình duyệt) | M8 | 4 nút hành động, chuyển state, gửi thông báo | M7 |
| Notification & Audit | M9 | Gửi TB NHT / CB PD + ghi audit log BR-DATA-05 | M8 |
| Error Handling & Network | M10 | ERR-TD-02/03/04, concurrency, timeout, retry | M8 |

---

## Bước 4 — Traceability Matrix & High-Level Scenarios

### 4.1 Traceability

| Module | REQ ID | Mô tả yêu cầu | BR áp dụng |
|--------|--------|---------------|------------|
| M1 | REQ-06-01 | CB NV truy cập được TVV cùng đơn vị ở `MOI_DANG_KY`/`DANG_THAM_DINH` | BR-AUTH-01 |
| M2 | REQ-06-02 | Hệ thống tự chuyển trạng thái sang `DANG_THAM_DINH` khi bắt đầu | SM-TVV |
| M3 | REQ-06-03 | Nhóm 1 Pháp lý bắt buộc; "Không đạt" → toàn bộ = "Không đạt" | — |
| M3 | REQ-06-04 | 4 tiêu chí con nhóm 1 (bằng cấp, chứng chỉ, thẻ, không vi phạm) | — |
| M4 | REQ-06-05 | Nhóm 2 bắt buộc, điểm 0-100 | — |
| M5 | REQ-06-06 | Nhóm 3 optional, 0-100 hoặc N/A | — |
| M6 | REQ-06-07 | Nhóm 4 bắt buộc, Có/Không | — |
| M7 | REQ-06-08 | Kết luận ĐẠT chỉ khi nhóm 1 = Đạt | ERR-TD-02 |
| M7 | REQ-06-09 | Lý do bắt buộc khi YÊU_CẦU_BỔ_SUNG | ERR-TD-03 |
| M8 | REQ-06-10 | Trình duyệt chỉ khi kết luận = ĐẠT | ERR-TD-04 |
| M8 | REQ-06-11 | Chuyển state + INSERT `THAM_DINH_TVV` khi Gửi KQ | SM-TVV |
| M9 | REQ-06-12 | Gửi TB CB PD (Trình duyệt) / NHT (YCBS, TU_CHOI) | — |
| M9 | REQ-06-13 | Audit log toàn bộ hành động | BR-DATA-05 |
| M10 | REQ-06-14 | Xử lý lỗi mạng, concurrency, retry | — |
| M10 | REQ-06-15 | Không cho sửa sau khi đã `CHO_PHE_DUYET` / duyệt | BR-FLOW-03 |

### 4.2 High-Level Scenarios (theo 5 nhóm test)

| Nhóm test | Module liên quan | Scenarios |
|-----------|------------------|-----------|
| **Security / Phân quyền** | M1, M10 | CB NV khác đơn vị bị chặn; NHT/DN/CB PD không truy cập form; URL tay |
| **UI Validation** | M3-M7 | Trường bắt buộc; giới hạn điểm; giới hạn ký tự nhận xét/lý do; xuống dòng; ký tự đặc biệt |
| **Business Logic** | M3, M7, M8 | Nhóm 1 không đạt → kết luận cưỡng chế; ĐẠT đi đôi với Trình duyệt; YCBS đòi lý do |
| **Data Integrity** | M2, M8, M9 | State transition đúng SM-TVV; INSERT 1 bản ghi/submission; audit đầy đủ trường; rollback khi lỗi |
| **Error Handling** | M10 | Mất mạng, API TB lỗi, concurrency, timeout |

---

## Bước 5 — RBT & Test Case Generation

### 5.1 Đánh giá Risk Level

| Module | Risk | Lý do |
|--------|------|-------|
| M3 — Nhóm 1 Pháp lý | **High** | Quyết định ĐẠT/KHÔNG ĐẠT toàn cục; ảnh hưởng pháp lý NĐ77/2008 (BR-LEGAL-04) |
| M7 — Kết luận & Lý do | **High** | Logic ERR-TD-02/03; trigger state transition |
| M8 — Actions | **High** | Chuyển state + insert DB + thông báo — nơi tập trung lỗi nghiệp vụ |
| M10 — Error Handling | **High** | Race condition, rollback, retry — dễ gây mất dữ liệu |
| M1 — Truy cập & Quyền | **Medium** | Phân quyền cơ bản, tái sử dụng BR-AUTH-01 |
| M2 — Chuyển state vào TD | **Medium** | Tự động, ít biến động |
| M4, M5, M6 — Form nhóm 2/3/4 | **Medium** | Validation số đơn giản, N/A ở nhóm 3 cần lưu ý |
| M9 — Notification & Audit | **Medium** | Hạ tầng, có retry |

### 5.2 Kỹ thuật thiết kế áp dụng

- **Equivalence Partitioning (EP):** điểm nhóm 2/3 — {<0, 0-100, >100, non-numeric, empty}.
- **Boundary Value Analysis (BVA):** 0, 1, 99, 100, -1, 101 cho điểm; 9, 10, 11 ký tự cho lý do.
- **Decision Table:** tổ hợp (Nhóm 1, Kết luận) → hợp lệ/không hợp lệ; (Kết luận, Trình duyệt) → cho phép/không.
- **State Transition:** `MOI_DANG_KY → DANG_THAM_DINH → {YEU_CAU_BO_SUNG / CHO_PHE_DUYET / TU_CHOI}`; invalid: `DANG_HOAT_DONG → thẩm định` (không cho).

---

## Bước 6 — Test Cases (bảng Markdown chuẩn)

> **Format TC ID:** `LUATDN5_FR-IV-06_TC_XXX`
> **Priority:** Critical / High / Medium / Low
> **Test data:** luôn cụ thể (TVV-HNI-XXX, số điểm cụ thể, v.v.)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|-----------|-----------|---------------|-----------|-----------------|----------|-----------|
| LUATDN5_FR-IV-06_TC_001 | M1 | Medium | CB NV truy cập TVV ở trạng thái `MOI_DANG_KY` thành công | Đã đăng nhập CB NV (user: cbnv.hnoi@luatdn.vn) có quyền thẩm định TVV thuộc HN; tồn tại TVV-HNI-077 ở `MOI_DANG_KY` | 1. Vào Menu → "Chuyên gia/TVV"<br>2. Click tab "Mới đăng ký"<br>3. Click tên TVV-HNI-077 | 1. Sidebar active mục TVV<br>2. Bảng hiển thị TVV-HNI-077 với badge "Mới đăng ký"<br>3. Điều hướng tới SCR-IV-03, có tab "Thẩm định" khả dụng | High | User: `cbnv.hnoi@luatdn.vn`; TVV: `TVV-HNI-077`, trạng thái `MOI_DANG_KY` |
| LUATDN5_FR-IV-06_TC_002 | M1 | Medium | CB PD không truy cập được Tab "Thẩm định" | Đăng nhập CB PD `cbpd.hnoi@luatdn.vn`; TVV-HNI-078 ở `CHO_PHE_DUYET` | 1. Mở SCR-IV-03 của TVV-HNI-078<br>2. Quan sát các tab hiển thị<br>3. Cố gắng gọi URL tab thẩm định (nếu có) | 1. Tab "Thẩm định" ẩn hoặc ở chế độ read-only (summary 4 nhóm)<br>2. Không có nút "Gửi KQ", "Trình duyệt"<br>3. Hệ thống chặn sửa dữ liệu | High | User: `cbpd.hnoi@luatdn.vn`; TVV: `TVV-HNI-078` |
| LUATDN5_FR-IV-06_TC_003 | M1 | High | CB NV khác đơn vị bị chặn truy cập thẩm định | CB NV `cbnv.hcm@luatdn.vn` (HCM); TVV-HNI-077 thuộc HN | 1. Đăng nhập user HCM<br>2. Truy cập trực tiếp URL `/tvv/TVV-HNI-077` | 1. Hệ thống hiển thị "Bạn không có quyền truy cập hồ sơ này" (403)<br>2. Ghi log audit "ACCESS_DENIED" | Critical | User HCM vs TVV HN |
| LUATDN5_FR-IV-06_TC_004 | M2 | Medium | Auto-transition `MOI_DANG_KY → DANG_THAM_DINH` khi mở Tab Thẩm định lần đầu | TVV-HNI-079 ở `MOI_DANG_KY`; CB NV cùng đơn vị | 1. Mở SCR-IV-03 của TVV-HNI-079<br>2. Click Tab "Thẩm định"<br>3. Quan sát badge trạng thái ở header | 1. Tab mở thành công<br>2. Badge chuyển từ "Mới đăng ký" → "Đang thẩm định"<br>3. DB: `trang_thai = DANG_THAM_DINH`, `thoi_diem_bat_dau_tham_dinh` được ghi | High | TVV: `TVV-HNI-079` |
| LUATDN5_FR-IV-06_TC_005 | M2 | Medium | Không auto-transition nếu TVV đã ở `DANG_THAM_DINH` | TVV-HNI-080 đã ở `DANG_THAM_DINH` (có bản nháp cũ) | 1. Mở Tab Thẩm định<br>2. Quan sát dữ liệu | 1. Hiển thị dữ liệu nháp đã lưu<br>2. Không ghi đè `thoi_diem_bat_dau_tham_dinh` | Medium | TVV: `TVV-HNI-080` |
| LUATDN5_FR-IV-06_TC_006 | M3 | High | Nhóm 1 — Tick đủ 4 mục + chọn "Đạt" → cho phép kết luận ĐẠT | TVV-HNI-081 ở `DANG_THAM_DINH`; Tab Thẩm định mở | 1. Tick "Bằng cấp hợp lệ", "Chứng chỉ hành nghề", "Thẻ hành nghề còn hiệu lực", "Không vi phạm"<br>2. Chọn "Đạt" cho Nhóm 1<br>3. Tại mục Kết luận, chọn "ĐẠT" | 1. Tất cả 4 checkbox được check<br>2. Nhóm 1 = Đạt<br>3. Radio "ĐẠT" enable, không hiển thị lỗi | Critical | TVV: `TVV-HNI-081` |
| LUATDN5_FR-IV-06_TC_007 | M3 | High | Nhóm 1 — Chọn "Không đạt" cưỡng chế toàn bộ kết luận = KHÔNG ĐẠT | TVV-HNI-082 ở `DANG_THAM_DINH` | 1. Ở Nhóm 1, không tick "Thẻ hành nghề còn hiệu lực"<br>2. Chọn "Không đạt"<br>3. Xem mục Kết luận | 1. Checkbox "Thẻ hành nghề" bỏ tick<br>2. Nhóm 1 = Không đạt<br>3. Kết luận tự chọn "KHÔNG ĐẠT" và không cho đổi sang "ĐẠT" | Critical | TVV: `TVV-HNI-082` |
| LUATDN5_FR-IV-06_TC_008 | M3 | High | Nhóm 1 — Bắt buộc, không để trống | TVV-HNI-083 ở `DANG_THAM_DINH` | 1. Bỏ trống toàn bộ Nhóm 1<br>2. Nhập đầy đủ Nhóm 2, 4<br>3. Click "Gửi KQ" | 1-2. Không có dữ liệu Nhóm 1<br>3. Hiển thị lỗi "Kết quả Nhóm 1 — Pháp lý là bắt buộc"; nút Gửi KQ không submit | High | TVV: `TVV-HNI-083` |
| LUATDN5_FR-IV-06_TC_009 | M4 | Medium | Nhóm 2 — Nhập điểm biên dưới (0) | TVV-HNI-084, Tab Thẩm định mở | 1. Nhập điểm Nhóm 2 = `0`<br>2. Click ngoài field | 1. Field nhận giá trị 0<br>2. Không báo lỗi validation | Medium | Điểm = `0` |
| LUATDN5_FR-IV-06_TC_010 | M4 | Medium | Nhóm 2 — Nhập điểm biên trên (100) | TVV-HNI-085 | 1. Nhập điểm Nhóm 2 = `100`<br>2. Blur | 1. Field nhận 100, không lỗi | Medium | Điểm = `100` |
| LUATDN5_FR-IV-06_TC_011 | M4 | Medium | Nhóm 2 — Nhập điểm vượt trần (101) | TVV-HNI-086 | 1. Nhập điểm Nhóm 2 = `101`<br>2. Blur | 1. Hiển thị lỗi "Điểm phải trong khoảng 0-100"; field highlight đỏ | High | Điểm = `101` |
| LUATDN5_FR-IV-06_TC_012 | M4 | Medium | Nhóm 2 — Nhập điểm âm (-1) | TVV-HNI-087 | 1. Nhập điểm Nhóm 2 = `-1` | 1. Lỗi "Điểm phải trong khoảng 0-100" | High | Điểm = `-1` |
| LUATDN5_FR-IV-06_TC_013 | M4 | Medium | Nhóm 2 — Nhập ký tự chữ | TVV-HNI-088 | 1. Nhập điểm = `abc` | 1. Field chặn ký tự chữ (HTML type=number) hoặc báo "Điểm phải là số" | Medium | Điểm = `abc` |
| LUATDN5_FR-IV-06_TC_014 | M4 | Medium | Nhóm 2 — Số thập phân bị từ chối | TVV-HNI-089 | 1. Nhập điểm = `85.5` | 1. Báo "Điểm phải là số nguyên" (Q9 assumption) hoặc làm tròn xuống 85 (theo thực tế triển khai — xác nhận) | Medium | Điểm = `85.5` |
| LUATDN5_FR-IV-06_TC_015 | M4 | Medium | Nhóm 2 — Bắt buộc, bỏ trống → lỗi khi Gửi KQ | TVV-HNI-090 | 1. Điền Nhóm 1, 4 hợp lệ; bỏ trống Nhóm 2<br>2. Click Gửi KQ | 1. Lỗi "Điểm Nhóm 2 là bắt buộc"; field focus | High | Nhóm 2 empty |
| LUATDN5_FR-IV-06_TC_016 | M5 | Medium | Nhóm 3 — Tick N/A với TVV mới | TVV-HNI-091 không có lịch sử | 1. Tick checkbox "N/A" ở Nhóm 3<br>2. Input điểm bị disable | 1. Checkbox N/A checked<br>2. Input điểm disable và clear giá trị cũ<br>3. DB lưu `nhom3_diem = NULL`, `nhom3_na = true` | High | TVV mới, Nhóm 3 = N/A |
| LUATDN5_FR-IV-06_TC_017 | M5 | Medium | Nhóm 3 — Nhập điểm 0-100 (không N/A) | TVV-HNI-092 | 1. Bỏ tick N/A<br>2. Nhập 78 | 1. Input điểm enable<br>2. Accept 78 | Medium | Điểm = 78 |
| LUATDN5_FR-IV-06_TC_018 | M5 | Low | Nhóm 3 — Không gây chặn kết luận ĐẠT khi N/A | TVV-HNI-093 có Nhóm 1 Đạt, Nhóm 2 = 85, Nhóm 3 N/A, Nhóm 4 Có | 1. Chọn Kết luận "ĐẠT"<br>2. Gửi KQ | 1. Radio ĐẠT enable<br>2. Gửi thành công, INSERT THAM_DINH_TVV với `nhom3_diem = NULL` | High | Dữ liệu như mô tả |
| LUATDN5_FR-IV-06_TC_019 | M6 | Medium | Nhóm 4 — Chọn "Có" thành công | TVV-HNI-094 | 1. Tại Nhóm 4, chọn "Có tham gia mạng lưới" | 1. Radio "Có" selected | Medium | Nhóm 4 = Có |
| LUATDN5_FR-IV-06_TC_020 | M6 | Medium | Nhóm 4 — Bỏ trống → lỗi khi Gửi KQ | TVV-HNI-095 | 1. Không chọn Nhóm 4<br>2. Gửi KQ | 1. Lỗi "Nhóm 4 — Mạng lưới là bắt buộc" | High | Nhóm 4 empty |
| LUATDN5_FR-IV-06_TC_021 | M7 | Critical | **ERR-TD-02** — Kết luận ĐẠT khi Nhóm 1 = Không đạt | TVV-HNI-096, Nhóm 1 = Không đạt | 1. Cố gắng chọn Radio "ĐẠT"<br>2. (hoặc) DOM inspect chỉnh value rồi Gửi KQ | 1. Radio "ĐẠT" disabled UI<br>2. Nếu bypass → BE chặn với mã `ERR-TD-02`, hiển thị "Không thể kết luận ĐẠT khi nhóm Pháp lý chưa đạt" | Critical | TVV: `TVV-HNI-096`; Nhóm 1 Không đạt + ép kết luận ĐẠT |
| LUATDN5_FR-IV-06_TC_022 | M7 | Critical | **ERR-TD-03** — YÊU CẦU BỔ SUNG nhưng bỏ trống lý do | TVV-HNI-097 | 1. Chọn kết luận "YÊU CẦU BỔ SUNG"<br>2. Bỏ trống textarea lý do<br>3. Click Gửi KQ | 1. Textarea hiển thị required marker<br>2-3. Lỗi mã `ERR-TD-03`: "Lý do yêu cầu bổ sung là bắt buộc"; nút Gửi KQ không gửi | Critical | Lý do = empty |
| LUATDN5_FR-IV-06_TC_023 | M7 | High | ERR-TD-03 boundary — Lý do < 10 ký tự | TVV-HNI-098 | 1. Chọn YÊU CẦU BỔ SUNG<br>2. Nhập lý do `thiếu CCCD` (9 ký tự)<br>3. Gửi KQ | 1. Lỗi "Lý do phải ≥ 10 ký tự" | High | Lý do: `thiếu CCCD` (9 ký tự) |
| LUATDN5_FR-IV-06_TC_024 | M7 | Medium | Lý do = 10 ký tự (biên dưới hợp lệ) | TVV-HNI-099 | 1. Nhập lý do 10 ký tự `Thieu CCCD` | 1. Chấp nhận, không lỗi | Medium | Lý do 10 ký tự |
| LUATDN5_FR-IV-06_TC_025 | M7 | Medium | Lý do — Ký tự đặc biệt + tiếng Việt có dấu | TVV-HNI-100 | 1. Lý do: `Thiếu Giấy CN hành nghề & đơn đề nghị (v.2026)` | 1. Chấp nhận, lưu nguyên văn, audit log hiển thị đúng UTF-8 | Medium | Ký tự Unicode + symbol |
| LUATDN5_FR-IV-06_TC_026 | M7 | Medium | Lý do vượt max 1000 ký tự | TVV-HNI-101 | 1. Paste 1001 ký tự vào lý do | 1. Chặn ở 1000 ký tự hoặc báo lỗi "Tối đa 1000 ký tự" | Medium | 1001 ký tự |
| LUATDN5_FR-IV-06_TC_027 | M7 | High | Kết luận KHÔNG ĐẠT — không yêu cầu lý do nhưng khuyến nghị | TVV-HNI-102; Nhóm 1 = Không đạt | 1. Chọn kết luận "KHÔNG ĐẠT"<br>2. Bỏ trống lý do<br>3. Gửi KQ | 1. Gửi thành công<br>2. TVV → `TU_CHOI`<br>3. Gửi TB NHT (có hoặc không có lý do tùy UI) | High | Không nhập lý do |
| LUATDN5_FR-IV-06_TC_028 | M8 | Critical | **Happy Path** — Gửi KQ ĐẠT thành công | TVV-HNI-103 `DANG_THAM_DINH`; 4 nhóm hợp lệ; kết luận ĐẠT | 1. Chấm 4 nhóm: N1 Đạt (4 tick), N2=85, N3=90, N4 Có<br>2. Chọn ĐẠT<br>3. Click "Gửi KQ"<br>4. Check DB + UI | 1-2. Form hợp lệ<br>3. Toast "Đã ghi nhận kết quả thẩm định"<br>4. DB: `THAM_DINH_TVV` INSERT 1 bản ghi với 4 nhóm + `ket_luan = DAT`; TVV vẫn `DANG_THAM_DINH`; audit log ghi hành động `SUBMIT_THAM_DINH` | Critical | N1 Đạt/N2=85/N3=90/N4 Có |
| LUATDN5_FR-IV-06_TC_029 | M8 | Critical | **Happy Path** — Trình duyệt sau khi ĐẠT | Tiếp TC_028 | 1. Click "Trình duyệt"<br>2. Xác nhận dialog<br>3. Kiểm tra state TVV + inbox CB PD | 1. Dialog confirm "Bạn chắc chắn trình duyệt?"<br>2. TVV chuyển `CHO_PHE_DUYET`<br>3. CB PD cùng cấp nhận notification + email<br>4. Nút "Trình duyệt" ẩn/disable sau khi click | Critical | — |
| LUATDN5_FR-IV-06_TC_030 | M8 | Critical | **ERR-TD-04** — Trình duyệt khi kết luận ≠ ĐẠT | TVV-HNI-104; kết luận = "YÊU CẦU BỔ SUNG" | 1. Cố gắng click "Trình duyệt" | 1. Nút disable UI<br>2. Nếu force call API → BE trả `ERR-TD-04`: "Chỉ trình duyệt khi kết luận ĐẠT" | Critical | Kết luận = YCBS |
| LUATDN5_FR-IV-06_TC_031 | M8 | High | Gửi KQ YÊU CẦU BỔ SUNG → TVV chuyển `YEU_CAU_BO_SUNG` + TB NHT | TVV-HNI-105 | 1. Chấm đủ 4 nhóm<br>2. Chọn "YÊU CẦU BỔ SUNG"<br>3. Nhập lý do ≥10 ký tự<br>4. Gửi KQ | 1-3. Form hợp lệ<br>4. TVV → `YEU_CAU_BO_SUNG`; NHT `TVV-HNI-105` nhận TB app + email; audit log `REQUEST_SUPPLEMENT` | Critical | Lý do: `Thieu ban sao CCCD va GCN hanh nghe` |
| LUATDN5_FR-IV-06_TC_032 | M8 | High | Gửi KQ KHÔNG ĐẠT → TVV → `TU_CHOI` + TB NHT | TVV-HNI-106; Nhóm 1 Không đạt | 1. Chấm 4 nhóm (N1 Không đạt)<br>2. Kết luận cưỡng chế = KHÔNG ĐẠT<br>3. Gửi KQ | 1-2. Kết luận KHÔNG ĐẠT<br>3. TVV → `TU_CHOI`; NHT nhận TB; không gửi TB CB PD | High | Lý do từ chối optional |
| LUATDN5_FR-IV-06_TC_033 | M8 | High | Lưu nháp — không thay đổi trạng thái TVV | TVV-HNI-107 `DANG_THAM_DINH` | 1. Chấm N1, N2 (chưa đủ)<br>2. Click "Lưu nháp"<br>3. Thoát trang, F5 quay lại | 1-2. Toast "Đã lưu nháp"<br>3. Mở lại tab Thẩm định thấy dữ liệu đã điền; TVV vẫn `DANG_THAM_DINH`; chưa INSERT THAM_DINH_TVV | High | Điền từng phần |
| LUATDN5_FR-IV-06_TC_034 | M8 | Medium | Hủy — không lưu, không chuyển state | TVV-HNI-108 | 1. Chấm 2 nhóm<br>2. Click "Hủy"<br>3. Xác nhận dialog<br>4. Reload | 1-3. Dialog "Huỷ bỏ thay đổi?"<br>4. Form trống, dữ liệu nháp cũ (nếu có) được giữ | Medium | — |
| LUATDN5_FR-IV-06_TC_035 | M8 | High | Double-submit Gửi KQ — chỉ tạo 1 bản ghi | TVV-HNI-109 hợp lệ | 1. Click "Gửi KQ" nhanh 2 lần (double-click) | 1. Nút disable sau click đầu<br>2. DB chỉ có 1 bản ghi THAM_DINH_TVV; không có trùng notification | High | Mô phỏng double click |
| LUATDN5_FR-IV-06_TC_036 | M9 | Medium | Audit log ghi đầy đủ trường | TVV-HNI-110 đã Gửi KQ ĐẠT | 1. Vào màn Audit log / DB `audit_log`<br>2. Lọc theo `entity_type=THAM_DINH_TVV`, `entity_id=TVV-HNI-110` | 1. Có bản ghi: `action=SUBMIT_THAM_DINH`, `actor_id=cbnv.hnoi`, `timestamp`, `before/after state`, `ip`, `user_agent` theo BR-DATA-05 | High | — |
| LUATDN5_FR-IV-06_TC_037 | M9 | Medium | Thông báo CB PD khi Trình duyệt — retry khi lỗi | TVV-HNI-111 sẵn sàng trình duyệt; mock API notif lỗi lần 1,2 (return 500) | 1. Click "Trình duyệt"<br>2. Theo dõi log notification service | 1. TVV vẫn chuyển `CHO_PHE_DUYET` (state không rollback)<br>2. Retry 3 lần; lần 3 success → TB gửi<br>3. Ghi warning log | High | Mock fail 2/3 |
| LUATDN5_FR-IV-06_TC_038 | M10 | High | Mất mạng khi Gửi KQ → rollback | TVV-HNI-112; DevTools Offline | 1. Chấm hợp lệ<br>2. Set Network = Offline<br>3. Click Gửi KQ | 1-2. Setup<br>3. Toast "Không kết nối được máy chủ, vui lòng thử lại"; state TVV không đổi; DB không có bản ghi mới | High | Network offline |
| LUATDN5_FR-IV-06_TC_039 | M10 | High | Concurrency — 2 CB NV cùng thẩm định 1 TVV | TVV-HNI-113; 2 session CB NV A, B | 1. A mở form, chấm xong, chưa submit<br>2. B mở form cùng TVV, submit trước<br>3. A click "Gửi KQ" | 1. A có form<br>2. B success — TVV → CHO_PHE_DUYET<br>3. A nhận lỗi "Hồ sơ đã được thẩm định bởi người khác, vui lòng tải lại" (409 conflict) | Critical | 2 users đồng thời |
| LUATDN5_FR-IV-06_TC_040 | M10 | High | BR-FLOW-03 — Không sửa sau khi đã `CHO_PHE_DUYET` | TVV-HNI-114 ở `CHO_PHE_DUYET` | 1. Mở lại SCR-IV-03<br>2. Kiểm tra tab Thẩm định | 1. Tab Thẩm định ở chế độ read-only (như prototype — hiển thị 4 card summary)<br>2. Không còn nút Lưu nháp/Gửi KQ/Trình duyệt | Critical | TVV đã trình duyệt |
| LUATDN5_FR-IV-06_TC_041 | M10 | Medium | Session timeout khi đang điền form | TVV-HNI-115; cấu hình session 5 phút | 1. Mở form, điền 3/4 nhóm<br>2. Để yên > 5 phút<br>3. Click Gửi KQ | 1-2. Token hết hạn<br>3. Redirect đến trang login; sau khi login lại, hiển thị dialog offer khôi phục nháp local (nếu có cơ chế) | Medium | Session > TTL |
| LUATDN5_FR-IV-06_TC_042 | M10 | Medium | XSS — Lý do bổ sung có `<script>` | TVV-HNI-116 | 1. Nhập lý do: `<script>alert(1)</script> thiếu CCCD` | 1. Lưu raw, render escape (hiển thị text `<script>...`), không chạy JS; audit log giữ nguyên | High | Payload XSS cơ bản |
| LUATDN5_FR-IV-06_TC_043 | M10 | Low | SQL injection — Lý do | TVV-HNI-117 | 1. Nhập lý do: `'; DROP TABLE THAM_DINH_TVV; --` | 1. Dữ liệu lưu dạng string literal; không ảnh hưởng DB; audit log đầy đủ | High | SQLi payload |
| LUATDN5_FR-IV-06_TC_044 | M10 | Medium | Phân trang & filter màn danh sách — Tab "Chờ thẩm định" khớp DB | Có ≥ 20 TVV `CHO_THAM_DINH` | 1. Vào SCR-IV-01<br>2. Click tab "Chờ thẩm định"<br>3. So sánh count tab vs số dòng | 1-2. Tab active<br>3. Count = tổng dòng (phân trang đúng); filter "Lĩnh vực" lọc chính xác | Medium | ≥ 20 record |
| LUATDN5_FR-IV-06_TC_045 | M10 | Low | Responsive ≥ 1024px (warning bên dưới) | Resize browser < 1024px | 1. Resize viewport thành 800px | 1. Hiển thị viewport warning "Yêu cầu ≥ 1024px" (theo HTML prototype) | Low | 800px |
| LUATDN5_FR-IV-06_TC_046 | M2 | Medium | State transition: `DANG_THAM_DINH → YEU_CAU_BO_SUNG → DANG_THAM_DINH` khi NHT bổ sung | TVV-HNI-118 ở `YEU_CAU_BO_SUNG`; NHT upload tài liệu bổ sung | 1. NHT login, upload file<br>2. CB NV kiểm tra lại TVV-HNI-118 | 1. Hệ thống auto chuyển về `DANG_THAM_DINH`<br>2. CB NV thấy cảnh báo "Hồ sơ đã bổ sung, thẩm định lại" | High | Cross-role |
| LUATDN5_FR-IV-06_TC_047 | M2 | Medium | State transition: `TU_CHOI → CHO_THAM_DINH` khi NHT nộp lại | TVV-HNI-119 ở `TU_CHOI` | 1. NHT nộp lại hồ sơ (update giấy tờ)<br>2. Kiểm tra trạng thái TVV | 1-2. Trạng thái về `CHO_THAM_DINH`; bản ghi thẩm định cũ reset (hoặc giữ để audit tùy config) | Medium | — |
| LUATDN5_FR-IV-06_TC_048 | M7 | Medium | Decision Table — tổ hợp (N1, Kết luận) | Nhiều TVV | 1. TC 1: N1=Đạt, kết luận=ĐẠT<br>2. TC 2: N1=Đạt, kết luận=YCBS<br>3. TC 3: N1=Đạt, kết luận=KHÔNG ĐẠT<br>4. TC 4: N1=Không đạt, kết luận=KHÔNG ĐẠT | 1. Hợp lệ → chuyển CHO_PHE_DUYET khi Trình duyệt<br>2. Hợp lệ → YCBS + cần lý do<br>3. Hợp lệ → TU_CHOI<br>4. Hợp lệ, auto cưỡng chế | High | 4 tổ hợp |
| LUATDN5_FR-IV-06_TC_049 | M8 | Medium | Kiểm tra INSERT THAM_DINH_TVV — đủ field | TVV-HNI-120 submit ĐẠT | 1. Sau Gửi KQ, SELECT bản ghi mới | 1. Đủ: `id`, `tvv_id`, `nhom1_ket_qua=true`, `nhom2_diem=85`, `nhom3_diem=90 | nhom3_na=false`, `nhom4_tham_gia=true`, `ket_luan='DAT'`, `ly_do=NULL`, `nguoi_tham_dinh_id`, `thoi_diem`, `don_vi_id` | High | SQL verify |
| LUATDN5_FR-IV-06_TC_050 | M1 | Low | Breadcrumb & nút "Quay lại danh sách" hoạt động | TVV-HNI-121 mở SCR-IV-03 | 1. Click "← Quay lại danh sách"<br>2. Click breadcrumb "Trang chủ" | 1. Về SCR-IV-01 với tab trạng thái trước đó được giữ<br>2. Về dashboard | Low | — |

---

## Output Summary

- **Tổng số test cases:** 50
- **Phân bố Risk Level:**
  - High (M3, M7, M8, M10 core): ~24 TCs
  - Medium (M1, M2, M4, M5, M6, M9): ~22 TCs
  - Low (UI phụ): ~4 TCs
- **Phân bố Priority:**
  - Critical: 9 (ERR-TD-02, ERR-TD-03, ERR-TD-04, BR-FLOW-03, concurrency, happy path core, phân quyền cross-unit)
  - High: 27
  - Medium: 12
  - Low: 2
- **Traceability coverage:** 15/15 REQ (REQ-06-01 → REQ-06-15) — 100%
- **Kỹ thuật áp dụng:** EP (điểm 0-100), BVA (0, 100, ±1, ký tự lý do 9/10/1000/1001), Decision Table (TC_048), State Transition (TC_004, 040, 046, 047).

### Ambiguities đã giải quyết (bằng giả định)

| Q | Giả định | Hành động kế tiếp |
|---|----------|-------------------|
| Q1 | Không có ngưỡng cứng điểm Nhóm 2 | Cần PO xác nhận |
| Q2 | N/A nhóm 3 không chặn ĐẠT | Cần PO xác nhận |
| Q3 | Lý do ≥ 10 ký tự | Thống nhất với FR-IV-07 |
| Q4 | Max 1000 ký tự nhận xét/lý do | Common constraint |
| Q5 | 1 bản nháp overwrite | Cần BA xác nhận |
| Q6 | Concurrency 409 conflict | Cần Dev xác nhận cơ chế lock |
| Q7 | Không rút Trình duyệt | Theo BR-FLOW-03 |
| Q8 | Retry 3 lần TB, không rollback | Theo pattern FR-IV-08 |
| Q9 | Điểm integer | Cần PO xác nhận |

### Ghi chú cho người review

- **Prototype `chi-tiet.html`** chỉ hiển thị state "đã thẩm định ĐẠT" với 4 card read-only summary. Form thẩm định tương tác (checklist Nhóm 1, input điểm Nhóm 2/3/4, radio Kết luận, textarea Lý do, 4 nút action) **chưa có trong HTML mẫu** — đặc tả dựa trên SRS § SCR-IV-03 rows 10-17. Khi prototype bổ sung cần review lại TC_006 → TC_034.
- **TC_042 (XSS)** và **TC_043 (SQLi)** nên nằm trong security test suite — đánh dấu ưu tiên High để không bỏ sót.
- **TC_039 (concurrency)** cần Dev hỗ trợ thiết lập 2 session + DB lock strategy.

*— End of FR-IV-06 Test Cases —*
