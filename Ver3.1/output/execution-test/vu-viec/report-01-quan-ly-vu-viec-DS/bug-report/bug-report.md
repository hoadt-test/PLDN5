# Bug Report — B1: Quản lý DS Hồ sơ Vụ việc

> **TC file:** `01-TC-quan-ly-vu-viec-DS.md` (FR-V.I-01 + FR-V.I-08, SCR-V.I-01)
> **Ngày run:** 2026-05-10 · **Tester:** cb_nv_tw_01 (Playwright MCP)
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec-v3.1.md` line 1652-1691 (NotebookLM MCP unavailable in session)

| Bug ID | Severity | Title | TC liên quan |
|--------|----------|-------|---------------|
| BUG-VV-DS-001 | Major | Toolbar SCR-V.I-01 thiếu nút [+ Thêm mới] | TC-VV-DS-UI-01, TC-VV-DS-104 entry |
| BUG-VV-DS-002 | Medium | Tab DS không hiển thị số đếm realtime | TC-VV-DS-UI-01, TC-VV-DS-307 |
| BUG-VV-DS-003 | **Critical** | Tab "Đang xử lý" filter sai — chỉ map DANG_XU_LY single state thay vì 5 states composite | TC-VV-DS-102, TC-VV-DS-107 |
| BUG-VV-DS-004 | **Critical** | Tab "Hoàn thành" filter sai — chỉ map HOAN_THANH single state thay vì 3 states composite | TC-VV-DS-107 |

---

## BUG-VV-DS-001 — Toolbar SCR-V.I-01 thiếu nút [+ Thêm mới] (Major)

### Mô tả
Toolbar trang `/vu-viec/danh-sach` chỉ hiển thị 3 nút action: `[+ Nhập thủ công]` `[Xuất Excel]` `[Làm mới]`. Spec SCR-V.I-01 yêu cầu 4 nút bao gồm `[+ Thêm mới]` (UC52 entry point — DN gửi HS qua kênh chính). Thiếu nút này khiến CB NV TW/BN/ĐP **không có entry-point UI** để tạo VV mới ngoài kênh nhập thủ công UC54.

### Bước tái hiện
1. Login `cb_nv_tw_01` / `Secret@123` (OTP `666666`).
2. Click sidebar "Quản lý vụ việc hỗ trợ pháp lý" → chuyển `/vu-viec/danh-sach`.
3. Quan sát toolbar trên cùng main content (cạnh tiêu đề "Quản lý Vụ việc HTPL").

### Kết quả mong đợi
Toolbar hiện **4 nút** đúng spec line 1663:
```
[+ Thêm mới] [+ Nhập thủ công] [Xuất Excel] [Làm mới]
```
Nút `[+ Thêm mới]` → mở SCR-V.I-02 (UC52). Nút `[+ Nhập thủ công]` → mở SCR-V.I-02 chế độ nhập thủ công (UC54).

### Kết quả thực tế
Toolbar chỉ hiện **3 nút**: `[+ Nhập thủ công]` `[Xuất Excel]` `[Làm mới]`. **Thiếu hoàn toàn `[+ Thêm mới]`**.

### Bằng chứng
- Snapshot Playwright: toolbar buttons enumerated qua `evaluate_script` ở `/vu-viec/danh-sach` 2026-05-10:
  ```
  visible buttons (toolbar): "Nhập thủ công", "Xuất Excel", "Làm mới"
  ```
- File: `.playwright-mcp/page-2026-05-10T09-00-21-958Z.yml`

### So sánh SRS
- SRS line 1663 (SCR-V.I-01 row 2 Toolbar):
  > `"Quản lý Vụ việc HTPL" + [+ Thêm mới] [+ Nhập thủ công] [Xuất Excel] [Làm mới] | click → MH-05.2 / export / reload`
- SRS line 1691 (Quy tắc tương tác):
  > `Nút [+ Thêm mới] → MH-05.2 (UC52). Nút [+ Nhập thủ công] → MH-05.2 chế độ nhập thủ công (UC54)`

→ Spec rõ ràng yêu cầu 2 nút riêng cho 2 UC khác nhau. UI chỉ implement 1.

---

## BUG-VV-DS-002 — Tab DS không hiển thị số đếm realtime (Medium)

### Mô tả
6 tab phân loại trên `/vu-viec/danh-sach` (Tất cả / Chờ tiếp nhận / Đang xử lý / Chờ phê duyệt / Hoàn thành / Từ chối) chỉ hiển thị tên tab, **không có badge/counter** số lượng record realtime. Spec SCR-V.I-01 row 3 yêu cầu "Mỗi tab hiển thị số đếm realtime".

### Bước tái hiện
1. Login `cb_nv_tw_01`, vào `/vu-viec/danh-sach`.
2. Quan sát 6 tab tablist phía trên action toolbar.

### Kết quả mong đợi
Mỗi tab có badge số format ví dụ:
```
Tất cả (17) | Chờ tiếp nhận (0) | Đang xử lý (14) | Chờ phê duyệt (0) | Hoàn thành (2) | Từ chối (1)
```
Số cập nhật realtime sau action (vd tiếp nhận 1 VV → "Chờ tiếp nhận" giảm, "Đang xử lý" tăng).

### Kết quả thực tế
Tab chỉ có text label, không có số:
```
Tất cả | Chờ tiếp nhận | Đang xử lý | Chờ phê duyệt | Hoàn thành | Từ chối
```

### Bằng chứng
- HTML snippet captured 2026-05-10 09:04:
  ```html
  <div data-node-key="TAT_CA" class="ant-tabs-tab ant-tabs-tab-active">
    <div role="tab">Tất cả</div>
  </div>
  <div data-node-key="CHO_TIEP_NHAN"><div role="tab">Chờ tiếp nhận</div></div>
  ...
  ```
  Không có element nào chứa số count trong tab buttons.

### So sánh SRS
- SRS line 1664 (SCR-V.I-01 row 3 Tab):
  > `6 tab phân loại trạng thái | Tất cả / Chờ tiếp nhận (CHO_TIEP_NHAN) / Đang xử lý (DA_TIEP_NHAN → DANG_XU_LY) / Chờ PD (CHO_PHE_DUYET) / Hoàn thành (DA_DUYET + HOAN_THANH + DA_DANH_GIA) / Từ chối (TU_CHOI). **Mỗi tab hiển thị số đếm realtime**`

→ Spec mandate count realtime, UI miss completely.

---

## BUG-VV-DS-003 — Tab "Đang xử lý" filter sai composite states (Critical)

### Mô tả
Tab "Đang xử lý" trên `/vu-viec/danh-sach?tab=DANG_XU_LY` hiển thị **0 record** ("Không có dữ liệu") trong khi DS "Tất cả" có **14 VV** thuộc composite group spec define cho tab này. Spec yêu cầu tab này map **5 states**: `DA_TIEP_NHAN` + `DANG_KIEM_TRA` + `YEU_CAU_BO_SUNG` + `DA_PHAN_CONG` + `DANG_XU_LY`. UI thực tế chỉ filter `trang_thai='DANG_XU_LY'` (single value bằng đúng key data-node-key) → **bỏ sót 4 states** = mất visibility cho 99% VV trong vòng đời xử lý.

### Bước tái hiện
1. Login `cb_nv_tw_01`, vào `/vu-viec/danh-sach`.
2. Trong tab "Tất cả": ghi nhận state distribution của 17 VV: 6 "Đã tiếp nhận" + 7 "Đã phân công" + 1 "Yêu cầu bổ sung" + 1 "Hoàn thành" + 1 "Đã đánh giá" + 1 "Từ chối".
3. Click tab "Đang xử lý" (URL `?tab=DANG_XU_LY`).
4. Quan sát table.

### Kết quả mong đợi
Table hiển thị **14 VV** (= 6 DA_TIEP_NHAN + 7 DA_PHAN_CONG + 1 YEU_CAU_BO_SUNG; 0 DANG_KIEM_TRA + 0 DANG_XU_LY trong env).

### Kết quả thực tế
Table hiển thị **0 record** với placeholder "Trống / Không có dữ liệu". Button [Xuất Excel] cũng bị disabled (do empty).

### Bằng chứng
- URL: `/vu-viec/danh-sach?tab=DANG_XU_LY&page=1`
- Snapshot tab "Đang xử lý" empty: `.playwright-mcp/page-2026-05-10T09-04-34-852Z.yml`
- Snapshot tab "Tất cả" có 17 VV với multi-state: `.playwright-mcp/page-2026-05-10T09-00-21-958Z.yml`

### So sánh SRS
- SRS line 1664 (SCR-V.I-01 row 3):
  > `Đang xử lý (DA_TIEP_NHAN → DANG_XU_LY)` ← spec viết tắt, mô tả chuỗi states
- TC file 01-TC-quan-ly-vu-viec-DS.md TC-VV-DS-102 expected:
  > `Backend filter trang_thai IN ('DA_TIEP_NHAN','DANG_KIEM_TRA','YEU_CAU_BO_SUNG','DA_PHAN_CONG','DANG_XU_LY')`

→ FE/BE chỉ filter single state, vi phạm spec.

### Mức độ
**Critical** — Tab "Đang xử lý" là 1 trong 6 tab core của module VV. CB nghiệp vụ dùng tab này để xem các VV đang trong vòng xử lý. Bug này khiến CB không thấy được 99% VV active → ảnh hưởng nghiệp vụ trực tiếp.

---

## BUG-VV-DS-004 — Tab "Hoàn thành" filter sai composite states (Critical)

### Mô tả
Tab "Hoàn thành" hiển thị **1 record** (chỉ VV state HOAN_THANH) trong khi spec yêu cầu tab này map **3 composite states**: `DA_DUYET` + `HOAN_THANH` + `DA_DANH_GIA`. DS "Tất cả" có **2 VV** thuộc nhóm này (1 HOAN_THANH + 1 DA_DANH_GIA = VV-509-009). Tab "Hoàn thành" filter SAI → bỏ sót DA_DANH_GIA + DA_DUYET states.

### Bước tái hiện
1. Login `cb_nv_tw_01`, vào `/vu-viec/danh-sach`.
2. Tab "Tất cả": ghi nhận VV-BTP-TW-20260509-009 state "Đã đánh giá" (DA_DANH_GIA), VV-BTP-TW-20260509-008 state "Hoàn thành" (HOAN_THANH).
3. Click tab "Hoàn thành" (URL `?tab=HOAN_THANH`).
4. Quan sát table count.

### Kết quả mong đợi
Table hiển thị **2 records**: VV-509-008 (HOAN_THANH) + VV-509-009 (DA_DANH_GIA). Nếu env có DA_DUYET state → cũng hiện trong tab này.

### Kết quả thực tế
Table chỉ hiển thị **1 record** (VV-509-008 HOAN_THANH). VV-509-009 (DA_DANH_GIA) bị filter ra.

### Bằng chứng
- URL: `/vu-viec/danh-sach?tab=HOAN_THANH&page=1`
- Evaluate result 2026-05-10: `{rowCount: 1, states: ["Hoàn thành"]}`
- Snapshot DS Tất cả thấy VV-509-009 "Đã đánh giá" tồn tại: dòng `[ref=e762]` trong page-2026-05-10T09-00-21-958Z.yml.

### So sánh SRS
- SRS line 1664 (SCR-V.I-01 row 3):
  > `Hoàn thành (DA_DUYET + HOAN_THANH + DA_DANH_GIA)` ← spec rõ ràng 3 states OR
- TC file TC-VV-DS-107 expected:
  > `(Hoàn thành) filter trang_thai IN ('DA_DUYET','HOAN_THANH','DA_DANH_GIA') (3 state — srs-fr-05:1664)`

→ FE/BE chỉ filter `trang_thai='HOAN_THANH'`, vi phạm spec.

### Mức độ
**Critical** — Tab "Hoàn thành" là tab xem KQ cuối. CB nghiệp vụ dùng để track VV đã đóng + đã đánh giá. Miss DA_DANH_GIA = miss VV evaluated → ảnh hưởng báo cáo + tracking SLA.

---

## Pattern phổ biến (root cause hypothesis)

3/4 bug (BUG-002, 003, 004) cùng pattern: **FE tab UI bind `data-node-key` = single enum value vào URL query param `tab=`, BE filter theo single value → không support composite states cho 2 tab "Đang xử lý" + "Hoàn thành"**. BUG-002 cùng category UI tab logic miss feature.

→ Recommend dev fix mapping `data-node-key=DANG_XU_LY` → backend filter array `['DA_TIEP_NHAN','DANG_KIEM_TRA','YEU_CAU_BO_SUNG','DA_PHAN_CONG','DANG_XU_LY']`; tương tự với `HOAN_THANH` → `['DA_DUYET','HOAN_THANH','DA_DANH_GIA']`. Đồng thời thêm count realtime per tab.
