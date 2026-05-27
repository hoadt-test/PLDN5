# Bug Report — QTHT / Danh mục dùng chung / Chương trình hỗ trợ (Round 3)

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN — Phần mềm Hỗ trợ Pháp lý Doanh nghiệp |
| **Phiên bản** | Round 3 (regression verify sau Round 1 / Round 2) |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation via Claude Code |
| **Ngày** | 2026-04-21 |
| **Loại test** | Functional + Regression (TC folder `02-TC-chuong-trinh-ho-tro.md` — 12 TC) |
| **Round** | Round 3 |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) · [02-TC-chuong-trinh-ho-tro.md](../../../test-cases/QTHT/DM_dung-chung/02-TC-chuong-trinh-ho-tro.md) · [test-strategy.md §3,§5,§9,§10](../../../test-strategy.md) · [SRS FR-VIII-03](../../../../input/srs-v3/) |

---

## Tổng hợp

Phát hiện **2** lỗi trong quá trình test regression Round 3. Cả 2 lỗi là **regression Round 1 + Round 2 chưa fix** — dev đã có 2 ngày (2026-04-20 → 2026-04-21 sáng) nhưng không extend `DanhMucFormDrawer` và `DanhMucTable` theo `loai_danh_muc === 'CHUONG_TRINH_HT'`.

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 2    | 0        | 2     | 0      | 0     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref | Title | Status |
|--------|----------|----------|------|--------|--------|-------|--------|
| BUG-CTHT-R3-001 | Major | P0 | UI/UX + Data | QTHT / DM / CT hỗ trợ | TC-CTHT-001, 002, 003, 009, 010, 011, 012 | Form Thêm/Sửa "Chương trình hỗ trợ" THIẾU 3 trường đặc thù (thoi_gian_bat_dau, thoi_gian_ket_thuc, don_vi_chu_tri) theo SRS FR-VIII-03 | Open (Regression R1+R2) |
| BUG-CTHT-R3-002 | Major | P1 | UI/UX | QTHT / DM / CT hỗ trợ | TC-CTHT-007 | Bảng danh sách "Chương trình hỗ trợ" THIẾU 3 cột hiển thị (Thời gian bắt đầu, Thời gian kết thúc, Đơn vị chủ trì) | Open (Regression R1+R2) |

> **Type**: `UI/UX + Data` — thiếu field UI nhưng cũng ảnh hưởng toàn vẹn dữ liệu (BE accept POST thiếu field bắt buộc → dữ liệu không đầy đủ).
> **Severity Major**: Tính năng quan trọng lỗi nhưng có workaround (tạo được bản ghi stub, chỉ thiếu 3 field đặc thù — user không điền được nhưng vẫn lưu được).

---

## BUG-CTHT-R3-001 — Form Thêm/Sửa "Chương trình hỗ trợ" thiếu 3 trường đặc thù FR-VIII-03

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CTHT-R3-001 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | UI/UX + Data |
| **Status** | Open (Regression — Round 1 + Round 2 chưa fix) |
| **Module** | QTHT — Danh mục dùng chung — tab "Chương trình hỗ trợ" (`loai_danh_muc=CHUONG_TRINH_HT`) |
| **Thành phần** | Frontend — component dùng `DanhMucFormDrawer` (template chung TPL-DM-CRUD) chưa extend theo `loai_danh_muc` |
| **URL** | http://103.172.236.130:3000/quan-tri/danh-muc/CHUONG_TRINH_HT |
| **Trình duyệt** | Chromium 146 (headless, via Playwright $B chain) |
| **Tài khoản** | qtht_dp_4 (Quản trị hệ thống ĐP 4) — QTHT cấp ĐP |
| **TC Reference** | TC-CTHT-001, TC-CTHT-002, TC-CTHT-003, TC-CTHT-009, TC-CTHT-010, TC-CTHT-011, TC-CTHT-012 |
| **SRS Reference** | FR-VIII-03 (UC101) — Input #3 `thoi_gian_bat_dau` (bắt buộc), #4 `thoi_gian_ket_thuc` (không bắt buộc), #5 `don_vi_chu_tri` (bắt buộc); I18N-03 |
| **Assignee** | Frontend Team (xử lý chính) + Backend Team (validation) |
| **Found by** | QA Automation (Round 1: 2026-04-20, Round 2: 2026-04-21, Round 3: 2026-04-21) |

### Mô tả

Khi mở drawer "Thêm mới danh mục" (hoặc Sửa) trong tab "Chương trình hỗ trợ", form chỉ render **6 trường chung của TPL-DM-CRUD** (Mã, Tên, Mô tả, Thứ tự, Danh mục cha, Trạng thái), **KHÔNG render 3 trường đặc thù của FR-VIII-03**: `thoi_gian_bat_dau`, `thoi_gian_ket_thuc`, `don_vi_chu_tri`.

Hệ quả: QTHT không thể nhập ngày bắt đầu / kết thúc chương trình + đơn vị chủ trì → dữ liệu bản ghi tạo ra thiếu 3 trường bắt buộc/hỗ trợ theo SRS.

### Các bước tái hiện

1. Mở http://103.172.236.130:3000/login
2. Đăng nhập bằng tài khoản `qtht_dp_4` / `Test@1234` / OTP `666666`
3. Click sidebar `Quản trị hệ thống` → `Danh mục dùng chung`
4. Click tab trái `Chương trình hỗ trợ` (URL chuyển sang `/quan-tri/danh-muc/CHUONG_TRINH_HT`)
5. Click nút `[+ Thêm mới]` → Drawer "Thêm mới danh mục" mở bên phải
6. Quan sát các trường trong drawer

### Kết quả mong đợi (theo SRS FR-VIII-03)

Drawer phải hiển thị **9 trường** (6 chung + 3 đặc thù):
- Mã (bắt buộc, input)
- Tên (bắt buộc, input)
- Mô tả (tùy chọn, textarea)
- Thứ tự (số)
- Danh mục cha (tùy chọn, select)
- Trạng thái (radio: Kích hoạt / Vô hiệu hóa)
- **Thời gian bắt đầu** (bắt buộc, date picker, format `dd/MM/yyyy`)
- **Thời gian kết thúc** (không bắt buộc, date picker, format `dd/MM/yyyy`)
- **Đơn vị chủ trì** (bắt buộc, input text)

### Kết quả thực tế

Drawer chỉ hiển thị **6 trường chung** — thiếu 3 trường đặc thù.

**Bằng chứng DOM query** (chụp lúc drawer mở):
```
labels: ["Mã","Tên","Mô tả","Thứ tự","Danh mục cha","Trạng thái","Kích hoạt","Vô hiệu hóa"]
datepickers (.ant-picker count): 0
inputs placeholders: ["(no-ph)","Nhập mã danh mục","Nhập tên danh mục","0","(no-ph)","trangThai","trangThai"]
footer buttons: ["Hủy","Đồng ý"]
```

### Bằng chứng

![Drawer Thêm mới — chỉ có 6 trường chung, không có 3 trường đặc thù](image/08-drawer-final.png)

Đối chiếu với drawer Danh mục khác (không đặc thù) — cùng y hệt layout → khẳng định chưa extend theo `loai_danh_muc`.

### Tác động (Impact)

- **100% TC Happy/Negative của FR-VIII-03 (TC-CTHT-001, 002, 003, 009, 010, 011, 012) KHÔNG thể thực hiện** — user không có UI để nhập 3 field đặc thù.
- **Dữ liệu không toàn vẹn:** bản ghi CT tạo ra qua UI hiện tại sẽ có `thoi_gian_bat_dau = NULL`, `thoi_gian_ket_thuc = NULL`, `don_vi_chu_tri = NULL` (hoặc default stub). Vi phạm constraint NOT NULL của SRS Input #3 và #5 → module downstream (Vụ việc / Hồ sơ đề nghị) tham chiếu CT sẽ không có thông tin thời hạn + đơn vị quản lý.
- **BE validation cũng lỗi** (xem Round 2 memory): BE accept POST thiếu `thoi_gian_bat_dau` với response "Thêm mới thành công" → cả FE + BE đều chưa implement validation cho field bắt buộc này.

### Nguyên nhân nghi ngờ (Root Cause)

Component `DanhMucFormDrawer` (hoặc tương đương) chỉ implement template chung TPL-DM-CRUD. Chưa có nhánh conditional render theo `loai_danh_muc`:

```tsx
// Thiếu code này (giả định):
{loai_danh_muc === 'CHUONG_TRINH_HT' && (
  <>
    <Form.Item label="Thời gian bắt đầu" name="thoi_gian_bat_dau" rules={[{required: true}]}>
      <DatePicker format="DD/MM/YYYY" />
    </Form.Item>
    <Form.Item label="Thời gian kết thúc" name="thoi_gian_ket_thuc">
      <DatePicker format="DD/MM/YYYY" />
    </Form.Item>
    <Form.Item label="Đơn vị chủ trì" name="don_vi_chu_tri" rules={[{required: true}]}>
      <Input placeholder="Nhập đơn vị chủ trì" />
    </Form.Item>
  </>
)}
```

Tương tự, BE validator `DanhMucCreateDTO` chưa có nhánh validation riêng theo `loai_danh_muc`.

### Gợi ý sửa (Suggested Fix)

**FE:**
1. Thêm conditional render 3 Form.Item trong `DanhMucFormDrawer` khi `loai_danh_muc === 'CHUONG_TRINH_HT'`.
2. Sử dụng `DatePicker` Antd với `format="DD/MM/YYYY"` (I18N-03).
3. Hiển thị marker `*` cho `thoi_gian_bat_dau` và `don_vi_chu_tri` (bắt buộc), không có cho `thoi_gian_ket_thuc`.

**BE:**
1. Validation DTO: khi `loai_danh_muc=CHUONG_TRINH_HT`, require `thoi_gian_bat_dau` và `don_vi_chu_tri`.
2. Reject POST trả `ERR-DM-02` hoặc tương tự nếu thiếu.
3. (Optional edge) Validate `thoi_gian_ket_thuc > thoi_gian_bat_dau` (TC-CTHT-005, TC-CTHT-011).

**DB:**
- Schema `DANH_MUC` đã có các field này (giả định theo SRS Entity DANH_MUC). Nếu thiếu → ALTER TABLE thêm cột hoặc dùng bảng extension.

---

## BUG-CTHT-R3-002 — Bảng danh sách "Chương trình hỗ trợ" thiếu 3 cột hiển thị đặc thù

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CTHT-R3-002 |
| **Severity** | Major |
| **Priority** | P1 |
| **Type** | UI/UX |
| **Status** | Open (Regression — Round 1 + Round 2 chưa fix) |
| **Module** | QTHT — Danh mục dùng chung — tab "Chương trình hỗ trợ" |
| **Thành phần** | Frontend — component dùng `DanhMucTable` (template chung TPL-DM-CRUD) chưa extend columns theo `loai_danh_muc` |
| **URL** | http://103.172.236.130:3000/quan-tri/danh-muc/CHUONG_TRINH_HT |
| **Trình duyệt** | Chromium 146 (headless, Playwright $B chain) |
| **Tài khoản** | qtht_dp_4 |
| **TC Reference** | TC-CTHT-007 (Kiểm tra định dạng ngày hiển thị dd/MM/yyyy trên danh sách) |
| **SRS Reference** | FR-VIII-03, I18N-03, DG-01 |
| **Assignee** | Frontend Team |
| **Found by** | QA Automation (Round 1: 2026-04-20, Round 2: 2026-04-21, Round 3: 2026-04-21) |

### Mô tả

Bảng danh sách "Chương trình hỗ trợ" chỉ hiển thị **6 cột chung** của TPL-DM-CRUD (Mã, Tên, Mô tả, Thứ tự, Trạng thái, Hành động), **KHÔNG hiển thị 3 cột đặc thù** của FR-VIII-03: Thời gian bắt đầu, Thời gian kết thúc, Đơn vị chủ trì.

Hệ quả: QTHT không xem được ngày + đơn vị chủ trì trực tiếp trên list → phải mở từng bản ghi để xem (kể cả nếu BUG-CTHT-R3-001 được fix).

### Các bước tái hiện

1. Login `qtht_dp_4` → QTHT → Danh mục dùng chung → tab "Chương trình hỗ trợ"
2. Quan sát bảng danh sách

### Kết quả mong đợi

Bảng hiển thị ít nhất **9 cột**: Mã, Tên, Mô tả, Thứ tự, **Thời gian bắt đầu**, **Thời gian kết thúc**, **Đơn vị chủ trì**, Trạng thái, Hành động. Ngày theo định dạng `dd/MM/yyyy` (I18N-03).

### Kết quả thực tế

Bảng chỉ có **6 cột**: `["MÃ","TÊN","MÔ TẢ","THỨ TỰ","TRẠNG THÁI","HÀNH ĐỘNG"]`.

**Bằng chứng DOM query**:
```
headers: ["Mã","Tên","Mô tả","Thứ tự","Trạng thái","Hành động"]
rowCount: 4
Sample rows:
  ["SPACE_NAME","","-","0","","SửaXóa"]
  ["QA_CT_2026","QA CT Hỗ trợ DN 2026","Test created by QA round 2 - evidence for FR-VIII-03 missing fields","0","","SửaXóa"]
  ["CT_NGUOI_NGHEO","Chương trình trợ giúp pháp lý cho người nghèo","-","1","","SửaXóa"]
  ["CT_DTTS","Chương trình trợ giúp pháp lý cho đồng bào dân tộc thiểu số","-","2","","SửaXóa"]
```

### Bằng chứng

![Bảng CT hỗ trợ — thiếu 3 cột đặc thù](image/03-cthtro-list.png)

### Tác động (Impact)

- TC-CTHT-007 **FAIL cứng** — không có cột ngày để kiểm tra định dạng `dd/MM/yyyy`.
- UX: QTHT/CB muốn nhanh chóng xem danh sách CT theo thời gian hiệu lực → phải click từng record → tăng thao tác.
- Làm giảm hiệu quả của chức năng "Tìm kiếm" (hiện chỉ tìm theo mã/tên, không lọc theo ngày/đơn vị — nhưng ngay cả nếu có, không hiển thị được ở list).

### Nguyên nhân nghi ngờ (Root Cause)

Component `DanhMucTable` chỉ implement 6 columns chung. Chưa có conditional columns theo `loai_danh_muc`:

```tsx
// Thiếu code này (giả định):
const extraColumns = loai_danh_muc === 'CHUONG_TRINH_HT'
  ? [
      { title: 'Thời gian bắt đầu', dataIndex: 'thoi_gian_bat_dau', render: (v) => formatDate(v, 'dd/MM/yyyy') },
      { title: 'Thời gian kết thúc', dataIndex: 'thoi_gian_ket_thuc', render: (v) => v ? formatDate(v, 'dd/MM/yyyy') : '—' },
      { title: 'Đơn vị chủ trì', dataIndex: 'don_vi_chu_tri' },
    ]
  : [];
```

### Gợi ý sửa

1. Thêm conditional columns khi `loai_danh_muc === 'CHUONG_TRINH_HT'`.
2. Format ngày bằng `dayjs(value).format('DD/MM/YYYY')` (I18N-03).
3. Cột `thoi_gian_ket_thuc` có thể null → render `—` hoặc "Chưa xác định".
4. Insert vào bảng trước cột `Trạng thái` để cân đối UX.

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass tạm) |
| MailHog (OTP inbox) | http://103.172.236.130:8025 |
| API base | http://103.172.236.130:3000/api/v1 (chưa test API trong Round 3 này) |
| Frontend | React + Vite + Ant Design (xác định qua DOM: `.ant-drawer`, `.ant-picker`, `.ant-table`) |
| Xác thực | JWT + OTP (bypass `666666`) |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Dùng cho bug nào |
|---------------|---------|-----|------------------|
| qtht_dp_4 | Quản trị hệ thống ĐP | ĐP | BUG-CTHT-R3-001, BUG-CTHT-R3-002 |
| qtht_tw_4 | Quản trị hệ thống TW | TW | Primary account — **đã lock 401** (không login được) → fallback `qtht_dp_4` |

### C — Danh mục ảnh chụp

| File | Mô tả | Dùng cho bug |
|------|-------|--------------|
| [01-dm-landing.png](image/01-dm-landing.png) | Landing page QTHT › Danh mục dùng chung (tab đầu Lĩnh vực pháp lý) | Context |
| [03-cthtro-list.png](image/03-cthtro-list.png) | Bảng danh sách CT hỗ trợ — 4 record, 6 cột | **BUG-CTHT-R3-002** |
| [08-drawer-final.png](image/08-drawer-final.png) | Drawer "Thêm mới danh mục" — 6 trường chung, thiếu 3 đặc thù | **BUG-CTHT-R3-001** |
| [05-cthtro-direct.png](image/05-cthtro-direct.png) | Goto trực tiếp URL tab CT (bị auth redirect — phục vụ context) | Context |
| [login-err.png](image/login-err.png) | Login qtht_tw_4 failed 401 — context account lockout | Context |

### D — So sánh với SRS FR-VIII-03

**SRS Input table (FR-VIII-03 / UC101)**:

| # | Field | Type | Bắt buộc | UI hiện tại |
|---|-------|------|----------|-------------|
| 1 | ma | text | Y | ✅ hiển thị |
| 2 | ten | text | Y | ✅ hiển thị |
| 3 | **thoi_gian_bat_dau** | date | **Y** | ❌ **THIẾU** |
| 4 | **thoi_gian_ket_thuc** | date | N | ❌ **THIẾU** |
| 5 | **don_vi_chu_tri** | text | **Y** | ❌ **THIẾU** |

### E — Regression confirmation

| Round | Date | Verdict | Bugs | Gap between rounds |
|-------|------|---------|------|-------------------|
| Round 1 | 2026-04-20 | FAIL | 2 Major (BUG-QTHT-DMCT-001, -002) | — |
| Round 2 | 2026-04-21 (sáng) | FAIL | 2 Major LẶP (BUG-CTHT-001 = R1-001, BUG-CTHT-002 = R1-002) | ~1 ngày dev, 0 fix |
| **Round 3** | **2026-04-21 (chiều)** | **FAIL** | **2 Major LẶP lần 3 (BUG-CTHT-R3-001, -R3-002)** | **~few giờ dev, 0 fix** |

⚠️ **Dev cần ưu tiên P0/P1 fix 2 bug này trước Round 4** — tất cả TC Happy/Negative của FR-VIII-03 đang blocked bởi thiếu UI field.

---

*Bug report generated: 2026-04-21 | QA Automation via Claude Code*
