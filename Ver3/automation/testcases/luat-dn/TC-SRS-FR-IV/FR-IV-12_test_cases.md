# FR-IV-12 — Cập nhật trạng thái Tư vấn viên (UC50)

**Quy trình:** AI-RBT 6 bước (FULL RBT Mode)
**Dự án:** PM Hỗ trợ pháp lý doanh nghiệp — LuatDN5
**Module:** Quản lý Chuyên gia / Tư vấn viên (Nhóm IV)
**Màn hình:** SCR-IV-03 (Chi tiết TVV) — Action button "Cập nhật trạng thái" mở modal (gộp MH-04.7)
**Nguồn tham chiếu:** `srs-v3/srs-fr-04-chuyen-gia-tvv/fr-iv-12-cap-nhat-trang-thai-tvv.md`; SM-TVV (Phụ lục C); BR-AUTH-01, BR-AUTH-08, BR-DATA-05, BR-LEGAL-04.
**Ngày tạo:** 2026-04-20

> **Ghi chú NotebookLM:** Tại thời điểm chạy, MCP NotebookLM trả lỗi `Authentication expired`. Đã fallback sang tài liệu SRS local (theo quy tắc 5-step fallback chain). Khuyến nghị chạy `nlm login` rồi cross-check lại với NotebookLM trước khi ship.

---

## Bước 1 — Context & Role-play

**Vai trò AI:** Senior QA Engineer.
**Bối cảnh:** Phần mềm hỗ trợ pháp lý doanh nghiệp (LuatDN5). Nhóm IV quản lý mạng lưới TVV (Tư vấn viên) — thực hiện bởi CB NV Cục BTTP / Sở TP. FR-IV-12 phục vụ thao tác chuyển trạng thái hoạt động TVV qua modal trên màn chi tiết.
**Mục tiêu MVP:** Đảm bảo CB NV chỉ thực hiện được các transition hợp lệ của SM-TVV; không để TVV bị vô hiệu hóa trong khi còn vụ việc / hỏi đáp đang xử lý; đồng bộ với Cổng PLQG; có audit đầy đủ.
**Scope kiểm thử:** UI modal, validate input (lý do min 10 ký tự), chuỗi chuyển trạng thái SM-TVV, guard vô hiệu hóa, auto-gỡ Cổng PLQG, thông báo NHT, audit log, phân quyền.

---

## Bước 2 — Analysis & QnA

### 2.1 Luồng nghiệp vụ

**Happy Path:**
1. CB NV vào SCR-IV-03 của 1 TVV → bấm **"Cập nhật trạng thái"**.
2. Chọn `trang_thai_moi` (Tạm dừng / Khôi phục / Vô hiệu hóa) → nhập `ly_do` ≥ 10 ký tự → xác nhận.
3. Hệ thống kiểm tra transition hợp lệ theo SM-TVV → cập nhật trạng thái → thông báo NHT → ghi audit log.
4. Hiển thị trạng thái mới (badge + timestamp).

**Alternate Paths:**
- A1: `VO_HIEU_HOA` khi TVV đã công khai → auto-call API gỡ khỏi Cổng PLQG.
- A2: `TAM_DUNG → DANG_HOAT_DONG` (kích hoạt lại) không cần guard VV/HĐ.
- A3: `VO_HIEU_HOA → DANG_HOAT_DONG` (khôi phục từ vô hiệu hóa).

**Exception Paths:**
- E1: Transition không hợp lệ theo SM-TVV → ERR-TT-01.
- E2: Vô hiệu hóa khi còn VU_VIEC hoặc HOI_DAP đang xử lý → ERR-TT-02 / ERR-TVV-VH-01.
- E3: Lý do trống hoặc < 10 ký tự → ERR-TT-03.
- E4: Mất kết nối giữa chừng → rollback, giữ trạng thái cũ.
- E5: API Cổng PLQG lỗi khi auto-gỡ → retry / cảnh báo.

### 2.2 Ambiguities & Q&A (ghi nhận Assumption để chạy liền)

| # | Câu hỏi | Assumption đang dùng |
|---|---------|----------------------|
| Q1 | Lý do có giới hạn max (vd 5000 ký tự) không? | Giả định max = 5000 ký tự (đồng bộ với "Ghi chú" trong SCR-IV-02). |
| Q2 | Modal có preview "trước-sau" trạng thái và xác nhận C12 không? | Giả định có bước confirm. Test theo hướng có confirm. |
| Q3 | Khi `VO_HIEU_HOA`, ngoài gỡ Cổng PLQG, có hủy phân công VV đang chờ tiếp nhận không? | SRS không nêu. Giả định KHÔNG (vì guard đã chặn khi còn VV đang XL). |
| Q4 | Retry API Cổng PLQG là bao nhiêu lần? | Áp dụng WRN-CK-01 (retry 3 lần) tương tự batch công khai. |
| Q5 | `TAM_DUNG` có chặn phân công VV mới không? | SRS chỉ nêu VO_HIEU_HOA chặn. Giả định TAM_DUNG cũng chặn (theo ý nghĩa nghiệp vụ), kiểm định thực tế. |
| Q6 | Có cho CB NV khác đơn vị cập nhật TVV của đơn vị khác không? | BR-AUTH-08 — chỉ CB NV cùng đơn vị. |
| Q7 | Concurrent 2 CB NV cùng bấm cập nhật 1 TVV? | Giả định có optimistic locking / version-check → báo lỗi cập nhật xung đột. |

> Các câu hỏi trên được note lại; user có thể trả lời để tinh chỉnh test cases sau.

---

## Bước 3 — Decomposition

| Module | Mã | Mô tả | Dependencies |
|--------|-----|-------|--------------|
| Modal UI | M1 | Mở/đóng modal; dropdown trạng thái mới; textarea lý do; nút Hủy/Xác nhận | SCR-IV-03 header |
| Validation Input | M2 | `trang_thai_moi` required; `ly_do` required, min 10 ký tự, max 5000 ký tự | M1 |
| Transition SM-TVV | M3 | Cho phép chỉ 5 transition: DHD↔TD, DHD→VHH, TD→VHH, VHH→DHD | SM-TVV |
| Guard Vô hiệu hóa | M4 | Khi đích = `VO_HIEU_HOA` → check KHÔNG còn VU_VIEC & HOI_DAP đang xử lý | M3, VU_VIEC, HOI_DAP |
| Sync Cổng PLQG | M5 | Nếu đích = `VO_HIEU_HOA` và `cong_khai=true` → auto-call API gỡ | M4, Cổng PLQG |
| Thông báo | M6 | Gửi TB cho NHT (chủ hồ sơ) — trạng thái mới + lý do | M3 |
| Audit Log | M7 | Ghi AUDIT_LOG (user, old, new, reason, timestamp, IP) — immutable | BR-DATA-05 |
| Phân quyền | M8 | Chỉ CB NV; CB PD/NHT/QTHT không thấy nút; CB NV chỉ thao tác trong đơn vị | BR-AUTH-01, BR-AUTH-08 |

---

## Bước 4 — Traceability & High-level Scenarios

### 4.1 Traceability Matrix (REQ → Module → TC)

| REQ | Nội dung yêu cầu | Module | TC ID |
|-----|-------------------|--------|-------|
| REQ-01 | Modal mở từ button "Cập nhật trạng thái" trên SCR-IV-03 | M1 | TC_001, TC_002, TC_003 |
| REQ-02 | Dropdown trạng thái chỉ hiển thị lựa chọn hợp lệ theo trạng thái hiện tại | M1, M3 | TC_004, TC_005 |
| REQ-03 | `ly_do` bắt buộc, min 10 ký tự | M2 | TC_006, TC_007, TC_008, TC_009 |
| REQ-04 | `trang_thai_moi` bắt buộc | M2 | TC_010 |
| REQ-05 | Transition hợp lệ: DHD→TD | M3 | TC_011 |
| REQ-06 | Transition hợp lệ: TD→DHD | M3 | TC_012 |
| REQ-07 | Transition hợp lệ: DHD→VHH (no VV/HĐ) | M3, M4 | TC_013 |
| REQ-08 | Transition hợp lệ: TD→VHH (no VV/HĐ) | M3, M4 | TC_014 |
| REQ-09 | Transition hợp lệ: VHH→DHD | M3 | TC_015 |
| REQ-10 | Transition không hợp lệ → ERR-TT-01 | M3 | TC_016, TC_017, TC_018, TC_019 |
| REQ-11 | Guard: không vô hiệu hóa khi còn VV đang xử lý | M4 | TC_020, TC_021, TC_022 |
| REQ-12 | Guard: không vô hiệu hóa khi còn HOI_DAP chưa trả lời | M4 | TC_023 |
| REQ-13 | Guard: có cả VV và HĐ → báo tổng hợp | M4 | TC_024 |
| REQ-14 | Auto gỡ Cổng PLQG khi VHH và đã công khai | M5 | TC_025, TC_026 |
| REQ-15 | Retry API Cổng PLQG khi lỗi | M5 | TC_027 |
| REQ-16 | Thông báo NHT sau cập nhật | M6 | TC_028 |
| REQ-17 | Audit log đầy đủ (old, new, reason, user, time) | M7 | TC_029 |
| REQ-18 | Audit log immutable | M7 | TC_030 |
| REQ-19 | Chỉ CB NV được thao tác | M8 | TC_031, TC_032, TC_033 |
| REQ-20 | CB NV khác đơn vị không thao tác được | M8 | TC_034 |
| REQ-21 | Hiển thị trạng thái mới sau khi cập nhật thành công | M1, M3 | TC_035 |
| REQ-22 | Concurrent update — xung đột dữ liệu | Edge | TC_036 |
| REQ-23 | XSS / ký tự đặc biệt trong lý do | M2 | TC_037 |
| REQ-24 | Lý do tại biên max (5000 ký tự) | M2 | TC_038 |
| REQ-25 | Mất kết nối giữa chừng — rollback | Edge | TC_039 |
| REQ-26 | VHH → hệ thống chặn phân công VV mới (postcondition) | Post | TC_040 |

### 4.2 High-level Test Scenarios (theo Risk)

| Risk | Module | Scenarios trọng tâm |
|------|--------|----------------------|
| **High** | M3, M4, M8 | Toàn bộ transition hợp lệ/không hợp lệ; Guard VV/HĐ; Phân quyền CB NV / cùng đơn vị |
| **Medium** | M1, M2, M5, M7 | Validate input (EP + BVA); Auto gỡ Cổng PLQG; Audit log |
| **Low** | M6 | Thông báo NHT |

### 4.3 Decision Table — Transition hợp lệ (SM-TVV)

| Từ \ Đến | DANG_HOAT_DONG | TAM_DUNG | VO_HIEU_HOA | Khác |
|----------|:-:|:-:|:-:|:-:|
| MOI_DANG_KY | ✗ | ✗ | ✗ | — |
| CHO_THAM_DINH | ✗ | ✗ | ✗ | — |
| DANG_THAM_DINH | ✗ | ✗ | ✗ | — |
| YEU_CAU_BO_SUNG | ✗ | ✗ | ✗ | — |
| CHO_PHE_DUYET | ✗ | ✗ | ✗ | — |
| TU_CHOI | ✗ | ✗ | ✗ | — |
| **DANG_HOAT_DONG** | — | ✅ | ✅ (no VV/HĐ) | ✗ |
| **TAM_DUNG** | ✅ | — | ✅ (no VV/HĐ) | ✗ |
| **VO_HIEU_HOA** | ✅ | ✗ | — | ✗ |

---

## Bước 5 — RBT & TC Generation

### 5.1 Risk đánh giá

| Module | Risk | Lý do |
|--------|:----:|-------|
| M3 Transition SM-TVV | **High** | Sai transition phá vỡ vòng đời nghiệp vụ, ảnh hưởng toàn hệ thống |
| M4 Guard Vô hiệu hóa | **High** | Mất dữ liệu nghiệp vụ (VV đang XL bị bỏ dở); ảnh hưởng Doanh nghiệp cuối |
| M8 Phân quyền | **High** | Leak quyền → CB NV đơn vị khác can thiệp, vi phạm BR-AUTH-08 |
| M2 Validation | Medium | UX + dữ liệu đầu vào |
| M5 Sync Cổng PLQG | Medium | Công khai sai lệch với thực tế |
| M7 Audit Log | Medium | Truy vết nghiệp vụ (compliance) |
| M1 UI Modal | Medium | UX cơ bản |
| M6 Thông báo | Low | Không chặn nghiệp vụ |

### 5.2 Kỹ thuật áp dụng

- **Equivalence Partitioning (EP):** lý do (rỗng / 1-9 ký tự / 10-5000 ký tự / >5000).
- **Boundary Value Analysis (BVA):** lý do 9, 10, 11, 4999, 5000, 5001 ký tự.
- **Decision Table:** ma trận transition × trạng thái hiện tại.
- **State Transition Testing:** 5 transition hợp lệ + đại diện transition bất hợp lệ.
- **Role-based Testing:** 4 vai trò (CB NV, CB PD, NHT, QTHT) × 2 phạm vi đơn vị (cùng / khác).

---

## Bước 6 — Test Cases (Bảng chuẩn Markdown)

| TC ID | Module | Risk Level | Test Title | Pre-Condition | Test Steps | Expected Result | Priority | Test Data |
|-------|--------|:----------:|------------|---------------|-----------|-----------------|:--------:|-----------|
| TVV_TT_TC_001 | M1 | Medium | Mở modal "Cập nhật trạng thái" từ SCR-IV-03 | CB NV đã đăng nhập; đang ở SCR-IV-03 của TVV **TVV-HNI-001** trạng thái `DANG_HOAT_DONG` | 1. Bấm nút **"Cập nhật trạng thái"** trên header | 1. Modal hiển thị tiêu đề "Cập nhật trạng thái"; dropdown `trang_thai_moi` + textarea `ly_do`; nút Hủy/Xác nhận | Critical | TVV-HNI-001, user=cbnv_hni_01 |
| TVV_TT_TC_002 | M1 | Medium | Đóng modal bằng nút Hủy — không lưu | Modal đang mở | 1. Nhập bất kỳ giá trị<br>2. Bấm **Hủy** | 1. Modal đóng; trạng thái TVV giữ nguyên `DANG_HOAT_DONG`; không ghi audit log | High | — |
| TVV_TT_TC_003 | M1 | Medium | Đóng modal bằng phím Esc / nút ✕ | Modal đang mở | 1. Gõ phím `Esc` (hoặc click ✕ góc phải) | 1. Modal đóng; không tạo log; không thay đổi TT | Medium | — |
| TVV_TT_TC_004 | M1, M3 | High | Dropdown — TVV `DANG_HOAT_DONG` chỉ có 2 lựa chọn | TVV `DANG_HOAT_DONG` | 1. Mở modal<br>2. Mở dropdown `trang_thai_moi` | 1. Chỉ hiển thị: **Tạm dừng**, **Vô hiệu hóa**. KHÔNG có "Đang hoạt động" / các trạng thái khác | High | TVV-HNI-001 |
| TVV_TT_TC_005 | M1, M3 | High | Dropdown — TVV `TAM_DUNG` chỉ có 2 lựa chọn | TVV `TAM_DUNG` | 1. Mở modal<br>2. Mở dropdown | 1. Chỉ hiển thị: **Khôi phục (Đang hoạt động)**, **Vô hiệu hóa** | High | TVV-HNI-002 |
| TVV_TT_TC_006 | M2 | Medium | Lý do rỗng → chặn | Modal mở, chọn `trang_thai_moi = TAM_DUNG` | 1. Để `ly_do` rỗng<br>2. Bấm Xác nhận | 1. Báo ERR-TT-03: "Lý do thay đổi là bắt buộc". Modal không đóng; không cập nhật | Critical | ly_do = "" |
| TVV_TT_TC_007 | M2 | Medium | Lý do 9 ký tự — chạm biên dưới (BVA min-1) | Modal mở, chọn `TAM_DUNG` | 1. Nhập `ly_do = "123456789"` (9 ký tự)<br>2. Bấm Xác nhận | 1. Báo lỗi lý do phải ≥ 10 ký tự; không cập nhật | High | ly_do="123456789" |
| TVV_TT_TC_008 | M2 | Medium | Lý do 10 ký tự — biên min hợp lệ (BVA min) | Modal mở, chọn `TAM_DUNG` | 1. Nhập `ly_do = "1234567890"` (10 ký tự)<br>2. Bấm Xác nhận | 1. Cập nhật thành công; TVV chuyển sang `TAM_DUNG`; ghi audit log | High | ly_do="1234567890" |
| TVV_TT_TC_009 | M2 | Medium | Lý do 11 ký tự — biên min+1 | Modal mở, chọn `TAM_DUNG` | 1. Nhập `ly_do = "Tạm dừng T"` (11 ký tự)<br>2. Bấm Xác nhận | 1. Cập nhật thành công | Medium | ly_do="Tạm dừng T" |
| TVV_TT_TC_010 | M2 | Medium | Chưa chọn `trang_thai_moi` → chặn | Modal mở | 1. Để dropdown giá trị mặc định "-- Chọn --"<br>2. Nhập lý do 20 ký tự<br>3. Bấm Xác nhận | 1. Báo lỗi "Vui lòng chọn trạng thái mới"; không cập nhật | High | ly_do="TVV xin nghỉ thai sản" |
| TVV_TT_TC_011 | M3 | High | Transition hợp lệ: `DANG_HOAT_DONG → TAM_DUNG` | TVV `DANG_HOAT_DONG`, CB NV cùng đơn vị | 1. Chọn `TAM_DUNG`<br>2. Nhập lý do 20 ký tự<br>3. Xác nhận C12 | 1. TVV chuyển `TAM_DUNG`; badge vàng đậm; timestamp cập nhật; TB NHT; audit log | Critical | TVV-HNI-001, ly_do="TVV xin nghỉ thai sản 6 tháng" |
| TVV_TT_TC_012 | M3 | High | Transition hợp lệ: `TAM_DUNG → DANG_HOAT_DONG` (khôi phục) | TVV `TAM_DUNG` | 1. Chọn **Khôi phục**<br>2. Nhập lý do 20 ký tự<br>3. Xác nhận | 1. TVV chuyển `DANG_HOAT_DONG`; badge xanh lá; TB NHT; audit log | Critical | TVV-HNI-002, ly_do="TVV đã quay lại làm việc" |
| TVV_TT_TC_013 | M3, M4 | High | Transition hợp lệ: `DANG_HOAT_DONG → VO_HIEU_HOA` (no VV/HĐ) | TVV `DANG_HOAT_DONG`; 0 VU_VIEC đang xử lý; 0 HOI_DAP chờ trả lời | 1. Chọn **Vô hiệu hóa**<br>2. Lý do 20 ký tự<br>3. Xác nhận | 1. TVV → `VO_HIEU_HOA`; badge đỏ đậm; audit log có old/new/reason; TB NHT | Critical | TVV-HNI-003, ly_do="TVV vi phạm đạo đức nghề nghiệp" |
| TVV_TT_TC_014 | M3, M4 | High | Transition hợp lệ: `TAM_DUNG → VO_HIEU_HOA` (no VV/HĐ) | TVV `TAM_DUNG`; 0 VV; 0 HĐ | 1. Chọn Vô hiệu hóa<br>2. Lý do 20 ký tự<br>3. Xác nhận | 1. TVV → `VO_HIEU_HOA`; audit log; TB NHT | Critical | TVV-HNI-004 |
| TVV_TT_TC_015 | M3 | High | Transition hợp lệ: `VO_HIEU_HOA → DANG_HOAT_DONG` (khôi phục) | TVV `VO_HIEU_HOA` | 1. Chọn Khôi phục<br>2. Lý do 20 ký tự<br>3. Xác nhận | 1. TVV → `DANG_HOAT_DONG`; badge xanh lá; audit log; TB NHT | High | TVV-HNI-005, ly_do="Quyết định khôi phục sau kháng nghị" |
| TVV_TT_TC_016 | M3 | High | Transition **không hợp lệ**: `MOI_DANG_KY → TAM_DUNG` | Cố tình gọi API cho TVV `MOI_DANG_KY` | 1. Gọi API `PATCH /tvv/{id}/status` với body `{trang_thai_moi:"TAM_DUNG", ly_do:"..."}`<br>2. Quan sát response | 1. HTTP 400/422; `error_code = ERR-TT-01`; message "Không thể chuyển từ MOI_DANG_KY sang TAM_DUNG"; trạng thái không đổi | Critical | TVV-HNI-010 (MOI_DANG_KY) |
| TVV_TT_TC_017 | M3 | High | Transition **không hợp lệ**: `DANG_THAM_DINH → VO_HIEU_HOA` | TVV `DANG_THAM_DINH` | 1. Gọi API với `VO_HIEU_HOA` | 1. ERR-TT-01; trạng thái giữ nguyên | Critical | TVV-HNI-011 |
| TVV_TT_TC_018 | M3 | High | Transition **không hợp lệ**: `VO_HIEU_HOA → TAM_DUNG` (SM chỉ cho về DHD) | TVV `VO_HIEU_HOA` | 1. Gọi API với `TAM_DUNG` | 1. ERR-TT-01 "Không thể chuyển từ VO_HIEU_HOA sang TAM_DUNG" | Critical | TVV-HNI-012 |
| TVV_TT_TC_019 | M3 | High | Transition **không hợp lệ**: `CHO_PHE_DUYET → TAM_DUNG` | TVV `CHO_PHE_DUYET` | 1. Gọi API | 1. ERR-TT-01 | High | TVV-HNI-013 |
| TVV_TT_TC_020 | M4 | High | Guard: `DANG_HOAT_DONG → VO_HIEU_HOA` khi có **1 VU_VIEC "Đang xử lý"** | TVV có 1 VV `Đang xử lý` (VV-HNI-20260328-012) | 1. Chọn Vô hiệu hóa<br>2. Lý do 20 ký tự<br>3. Xác nhận | 1. Báo ERR-TT-02 "TVV đang có 1 VV chưa hoàn thành"; có link tới VV; trạng thái không đổi | Critical | TVV-HNI-001, VV-HNI-20260328-012 |
| TVV_TT_TC_021 | M4 | High | Guard: `VO_HIEU_HOA` khi có **5 VU_VIEC đang xử lý** — message đúng số N | TVV có 5 VV đang xử lý | 1. Chọn Vô hiệu hóa<br>2. Xác nhận | 1. ERR-TT-02 "TVV đang có **5** VV chưa hoàn thành" (đúng N=5) | High | TVV có 5 VV |
| TVV_TT_TC_022 | M4 | High | `VO_HIEU_HOA` pass khi **VV "Hoàn thành"** (không tính vào guard) | TVV có 3 VV — tất cả trạng thái `Hoàn thành` | 1. Chọn Vô hiệu hóa<br>2. Xác nhận | 1. Cập nhật thành công → `VO_HIEU_HOA` | High | TVV-HNI-014 |
| TVV_TT_TC_023 | M4 | High | Guard: có **HOI_DAP chưa trả lời** → chặn (ERR-TVV-VH-01) | TVV không có VV nhưng có 2 HOI_DAP `chờ trả lời` | 1. Chọn Vô hiệu hóa<br>2. Xác nhận | 1. ERR-TVV-VH-01; thông báo chỉ rõ có 2 câu hỏi đáp chưa hoàn thành; không đổi trạng thái | Critical | TVV-HNI-015, HDap-001, HDap-002 |
| TVV_TT_TC_024 | M4 | High | Guard: có **cả VV và HĐ** → thông báo tổng hợp | TVV có 2 VV + 1 HĐ đang xử lý | 1. Chọn Vô hiệu hóa<br>2. Xác nhận | 1. Báo lỗi liệt kê đủ: "2 VV chưa hoàn thành, 1 HĐ chưa trả lời"; không đổi TT | High | TVV-HNI-016 |
| TVV_TT_TC_025 | M5 | Medium | Auto gỡ Cổng PLQG khi `VO_HIEU_HOA` và `cong_khai=true` | TVV `DANG_HOAT_DONG`, `cong_khai=true`, 0 VV/HĐ | 1. Chọn Vô hiệu hóa<br>2. Xác nhận | 1. TVV → `VO_HIEU_HOA`; **gọi API gỡ Cổng PLQG** (kiểm tra request log); `cong_khai=false` sau cập nhật; audit log ghi nhận sự kiện gỡ | Critical | TVV-HNI-017, cong_khai=true |
| TVV_TT_TC_026 | M5 | Medium | Không gọi API gỡ Cổng khi `cong_khai=false` | TVV `DANG_HOAT_DONG`, `cong_khai=false` | 1. Chọn Vô hiệu hóa<br>2. Xác nhận | 1. Cập nhật thành công; **KHÔNG** có request API gỡ | Medium | TVV-HNI-018 |
| TVV_TT_TC_027 | M5 | Medium | API Cổng PLQG lỗi → retry 3 lần + cảnh báo | TVV đã công khai; stub API Cổng trả 500 | 1. Vô hiệu hóa TVV | 1. Hệ thống retry 3 lần (WRN-CK-01); Trạng thái nội bộ vẫn `VO_HIEU_HOA`; Flag `cong_khai` → đánh dấu "cần đồng bộ lại"; hiển thị cảnh báo cho CB NV | High | TVV-HNI-019, Cổng PLQG stub 500 |
| TVV_TT_TC_028 | M6 | Low | Thông báo NHT sau cập nhật | TVV `DANG_HOAT_DONG`, NHT = `TVV-HNI-001` | 1. Chuyển sang `TAM_DUNG` thành công | 1. NHT nhận 1 thông báo in-app + email: nội dung có tên TVV, trạng thái mới `TAM_DUNG`, lý do (preview 200 ký tự), timestamp | Medium | — |
| TVV_TT_TC_029 | M7 | Medium | Audit log ghi đủ fields | — | 1. Thực hiện DHD → TD thành công<br>2. Query AUDIT_LOG | 1. Có 1 record: `user_id=cbnv_hni_01`, `entity=TU_VAN_VIEN`, `entity_id=TVV-HNI-001`, `action=STATUS_CHANGE`, `old_value=DANG_HOAT_DONG`, `new_value=TAM_DUNG`, `reason="TVV xin nghỉ thai sản 6 tháng"`, `created_at=NOW()`, `ip_address` có giá trị | High | — |
| TVV_TT_TC_030 | M7 | Medium | Audit log immutable (BR-DATA-05) | Có record audit log của TC_029 | 1. Thử `UPDATE` hoặc `DELETE` record audit qua DB / admin API | 1. DB từ chối (trigger chặn) hoặc API trả 403; record không đổi | High | — |
| TVV_TT_TC_031 | M8 | High | **CB PD** không thấy nút "Cập nhật trạng thái" | Login user `cbpd_hni_01` | 1. Mở SCR-IV-03 của TVV bất kỳ | 1. Header **không** hiển thị nút "Cập nhật trạng thái" (có các nút phê duyệt/từ chối tùy trạng thái) | Critical | user=cbpd_hni_01 |
| TVV_TT_TC_032 | M8 | High | **NHT** (chủ hồ sơ) không thấy nút | Login user NHT chủ hồ sơ | 1. Mở SCR-IV-03 của chính mình | 1. Không có nút "Cập nhật trạng thái" | High | user=nht_001 |
| TVV_TT_TC_033 | M8 | High | **QTHT** không thao tác được qua UI (chỉ override qua hệ thống) | Login QTHT | 1. Mở SCR-IV-03 | 1. Theo thiết kế: không có nút; (nếu có force-edit → cần confirm 2 lớp) | High | user=qtht_01 |
| TVV_TT_TC_034 | M8 | High | CB NV **khác đơn vị** không thao tác được (BR-AUTH-08) | Login `cbnv_hcm_01` (CB NV TP.HCM); TVV thuộc đơn vị HNI | 1. Gọi trực tiếp API `PATCH /tvv/TVV-HNI-001/status` | 1. HTTP 403 / ERR-AUTH-03; không đổi trạng thái; audit log có "access_denied" | Critical | user=cbnv_hcm_01 |
| TVV_TT_TC_035 | M1, M3 | Medium | Hiển thị TT mới sau cập nhật thành công | — | 1. Thực hiện DHD → TD thành công<br>2. Quan sát SCR-IV-03 | 1. Badge trạng thái cập nhật từ xanh lá → vàng đậm "Tạm dừng"; timestamp "Cập nhật lần cuối" = NOW; danh sách SCR-IV-01 tab "Tạm dừng" tăng 1 | High | — |
| TVV_TT_TC_036 | Edge | High | Concurrent update — 2 CB NV cùng thao tác | 2 tab: CB NV-A và CB NV-B cùng mở modal của TVV-HNI-001 (`DANG_HOAT_DONG`) | 1. CB NV-A chọn TAM_DUNG + lý do + xác nhận → thành công<br>2. CB NV-B (đang mở modal cũ) bấm xác nhận VO_HIEU_HOA | 1. CB NV-B nhận lỗi "Trạng thái TVV đã thay đổi bởi người khác, vui lòng tải lại" (ERR-CONCUR-01); không ghi đè | High | 2 user cùng đơn vị |
| TVV_TT_TC_037 | M2 | Medium | Lý do chứa HTML/script → escape (XSS) | Modal mở | 1. Nhập `ly_do = "<script>alert(1)</script> vi phạm"`<br>2. Xác nhận | 1. Cập nhật thành công; khi render audit log hoặc TB, chuỗi được **escape** (`&lt;script&gt;...`); không chạy script | High | ly_do="<script>alert(1)</script> vi phạm" |
| TVV_TT_TC_038 | M2 | Medium | Lý do tại biên max (BVA 5000 / 5001) | Modal mở | 1. Nhập 5000 ký tự → xác nhận<br>2. Repeat với 5001 ký tự | 1. (5000) → cập nhật thành công<br>2. (5001) → báo lỗi vượt giới hạn 5000 ký tự; không cập nhật | Medium | chuỗi 5000 / 5001 ký tự |
| TVV_TT_TC_039 | Edge | Medium | Mất kết nối giữa chừng → rollback | Modal mở, network throttle "Offline" sau khi bấm Xác nhận | 1. Chọn TAM_DUNG + lý do<br>2. Bấm Xác nhận<br>3. Ngắt mạng trước khi response về | 1. Hiển thị lỗi mạng; trạng thái TVV DB vẫn `DANG_HOAT_DONG` (không có record audit "thành công"); sau khi mạng lại, CB NV thử lại → thành công | Medium | TVV-HNI-020 |
| TVV_TT_TC_040 | Post | High | Postcondition: TVV `VO_HIEU_HOA` không được phân công VV mới | TVV vừa chuyển sang `VO_HIEU_HOA` ở TC_013 | 1. CB NV mở màn phân công VV mới<br>2. Tìm TVV-HNI-003 | 1. TVV-HNI-003 **không** xuất hiện trong danh sách chọn phân công (hoặc bị disable); nếu gọi API ép → trả ERR-ASSIGN-01 | Critical | TVV-HNI-003 (đã VHH) |

---

## Output checklist

- [x] Bảng Test Cases Markdown hoàn chỉnh (40 TCs, đủ Risk Level)
- [x] Traceability Matrix (REQ-01 → REQ-26)
- [x] Decision Table transition SM-TVV
- [x] Danh sách Ambiguities (Q1-Q7) với Assumption
- [x] Phủ Happy / Alternate / Exception / Edge
- [x] Kỹ thuật: EP, BVA, Decision Table, State Transition, Role-based

## Chú thích

- **TCs Critical (10):** TC_001, TC_006, TC_011-014, TC_016-018, TC_020, TC_023, TC_025, TC_031, TC_034, TC_040.
- **Sau khi user trả lời Q1-Q7**, bổ sung / chỉnh TC_038 (biên max), TC_027 (số lần retry), TC_033 (QTHT), TC_036 (concurrent).
- **Khuyến nghị:** chạy `nlm login` rồi cross-check lại bằng NotebookLM để đảm bảo SRS local là bản mới nhất trước khi ship cho QA team.
