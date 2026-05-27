# Bug Report — QTHT / Cấu hình hệ thống / Tab 1 SLA

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN — Phần mềm Hỗ trợ Pháp lý Doanh nghiệp |
| **Phiên bản** | 1.0 (per SRS v3.1 2026-04-03) |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation via Claude Code |
| **Ngày** | 09:20–10:10 2026-04-21 (UTC+7) |
| **Loại test** | Functional / Negative / Edge (UI only, Playwright `$B chain`) |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | [01-TC-SLA.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/01-TC-SLA.md) + [execution-report-01-TC-SLA.md](execution-report-01-TC-SLA.md) |

---

## Tổng hợp

Phát hiện **9** lỗi trong quá trình test Tab 1 (Thời hạn xử lý SLA / FR-VIII-10).

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 9    | 1        | 5     | 2      | 1     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref | Title | Status |
|--------|----------|----------|------|--------|--------|-------|--------|
| BUG-CHS-SLA-001 | Major | P0 | UI/UX | QTHT-CHS-SLA | TC-SLA-001 | UI workflow deviate SCR-VIII-06: thiếu nút [Lưu cấu hình], cột gộp, nhãn button khác | Open |
| BUG-CHS-SLA-002 | Major | P0 | Negative | QTHT-CHS-SLA | TC-SLA-006/007 | thoi_han_ngay ≤ 0 bị silently coerce thành 1 + save success (không ERR-SLA-01) | Open |
| BUG-CHS-SLA-003 | **Critical** | P0 | Data | QTHT-CHS-SLA | TC-SLA-011/021 | BE accept qua_han_he_so ≤ 1 (vi phạm DB CHECK > 1) — save success | Open |
| BUG-CHS-SLA-004 | Medium | P1 | Edge | QTHT-CHS-SLA | TC-SLA-017 | thoi_han=3.5 trigger generic "Dữ liệu không hợp lệ" thay vì ERR-SLA-01 cụ thể | Open |
| BUG-CHS-SLA-005 | Medium | P1 | Edge | QTHT-CHS-SLA | TC-SLA-010/019 | UI inconsistent: CB1 max=99, CB2 max=100, spec yêu cầu "< 100 strictly" | Open |
| BUG-CHS-SLA-006 | Minor | P2 | UI/UX | QTHT-CHS-SLA | TC-SLA-008/009 | Error wording ERR-SLA-02 khác spec: "Ngưỡng" vs "Mức", phát biểu từ CB2 vs CB1 | Open |
| BUG-CHS-SLA-007 | Major | P0 | UI/UX | QTHT-CHS-SLA | TC-SLA-001 | Thiếu alert banner snapshot rule cố định "Hồ sơ MỚI áp dụng cấu hình mới..." | Open |
| BUG-CHS-SLA-008 | Major | P1 | UI/UX | QTHT-CHS-SLA | TC-SLA-001/016 | Tab 1 SLA thiếu nút [Thêm mới] → không thể tạo SLA cho loại yêu cầu mới | Open |
| BUG-CHS-SLA-009 | Major | P0 | Workflow | QTHT-CHS-SLA | TC-SLA-002..022 | Workflow deviate: spec = inline batch-save, UI = per-row drawer → transaction model vỡ | Open |

---

## BUG-CHS-SLA-001 — UI Tab 1 SLA deviate spec: thiếu nút [Lưu cấu hình], cột gộp, nhãn button khác

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-001 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | UI/UX |
| **Status** | Open |
| **Module** | QTHT — Cấu hình hệ thống / Tab 1 SLA |
| **Thành phần** | FE component Tab 1 SLA (`/quan-tri/cau-hinh`) |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh |
| **Trình duyệt** | Chromium 147 (Playwright headless) |
| **Tài khoản** | admin (QTHT, TW) |
| **TC Reference** | TC-SLA-001 |
| **SRS Reference** | FR-VIII-10, SCR-VIII-06 (MH-10.7), UC108 |
| **Assignee** | FE Team |
| **Found by** | QA Automation |

### Mô tả
UI Tab 1 triển khai khác spec SCR-VIII-06 ở 3 điểm chính: (1) thiếu nút [Lưu cấu hình] ở cuối/đầu danh sách; (2) 4 cột CB1%/CB2%/QH%/QH_nghiêm_trọng% bị gộp thành 1 cột biểu đồ gradient "Vùng cảnh báo"; (3) button save trong drawer là "Đồng ý" thay vì "Lưu cấu hình".

### Các bước tái hiện
1. Login admin/Secret@123 → OTP 666666
2. Navigate sidebar: Quản trị hệ thống → Cấu hình hệ thống
3. Quan sát Tab 1 "Thời hạn xử lý (SLA)"

### Kết quả mong đợi (theo SCR-VIII-06)
- Bảng SLA hiển thị các cột riêng: Loại YC | Tên | Thời hạn ngày | **CB1(%)** | **CB2(%)** | **QH(%)** | **QH nghiêm trọng(%)** | Email | Thông báo App
- Có 1 nút **[Lưu cấu hình]** dưới bảng để batch save inline edits
- Inline-edit trên lưới dữ liệu

### Kết quả thực tế
- Cột hiển thị: Loại yêu cầu | Tên loại | Thời hạn (ngày LV) | **Vùng cảnh báo** (1 cột biểu đồ "0% | 50% | 90% | 100%") | Hệ số quá hạn | Email | Thông báo app | **Thao tác**
- KHÔNG có nút [Lưu cấu hình] (kiểm tra: 0 button chứa text "Lưu cấu hình")
- Nút edit per-row "Sửa" mở drawer "Chỉnh sửa cấu hình SLA" với button **[Đồng ý]** (không phải [Lưu cấu hình])
- Switch Email/Thông báo app trong bảng bị `[disabled]` — chỉ edit được trong drawer

### Bằng chứng

DOM inspection:
```json
{
  "cols": ["Loại yêu cầu","Tên loại","Thời hạn (ngày LV)","Vùng cảnh báo","Hệ số quá hạn","Email","Thông báo app","Thao tác"],
  "saveBtnCount": 0,
  "addBtnCount": 0
}
```

![Tab 1 SLA list — không có [Lưu cấu hình]](image/00-initial-chs.png)

![Drawer edit — button "Đồng ý" thay vì "Lưu cấu hình"](image/02-edit-drawer-HOI_DAP.png)

### Tác động (Impact)
- **QTHT** không thể batch-save nhiều SLA cùng lúc → mỗi lần sửa phải mở/đóng drawer từng dòng → chậm nếu cập nhật cả 4 loại
- **QA & Dev**: test case và spec không match UI → confusion, risk bỏ sót validate transaction model (TC-SLA-022)
- **Compliance**: nếu spec là hợp đồng giao việc, deviation này cần CR hoặc spec update

### Gợi ý sửa
Đề xuất 2 hướng:
- **Option A (match spec)**: Thêm inline-edit cho bảng + nút [Lưu cấu hình] ở cuối bảng. Drawer có thể giữ để sửa chi tiết Email/Thông báo.
- **Option B (update spec — recommended)**: Cập nhật SCR-VIII-06 theo workflow drawer thực tế. Update TC-SLA-022 (transaction test) cho phù hợp.

---

## BUG-CHS-SLA-002 — thoi_han_ngay ≤ 0 bị silently coerce thành 1 + save success

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-002 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | Negative / Data |
| **Status** | Open |
| **Module** | QTHT — Cấu hình hệ thống / Tab 1 SLA |
| **Thành phần** | FE `#thoiHanNgay` InputNumber (antd) + BE endpoint cập nhật SLA |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh |
| **Tài khoản** | admin |
| **TC Reference** | TC-SLA-006 (0), TC-SLA-007 (-5) |
| **SRS Reference** | FR-VIII-10 / ERR-SLA-01 (thoi_han_ngay > 0) |
| **Assignee** | FE Team + BE Team |
| **Found by** | QA Automation |

### Mô tả
Khi user nhập `thoi_han_ngay = 0` hoặc `thoi_han_ngay = -5` và nhấn [Đồng ý], hệ thống **KHÔNG trigger ERR-SLA-01**. Thay vào đó silently coerce giá trị thành 1 và hiển thị toast "Cập nhật cấu hình SLA thành công". Giá trị 1 được lưu vào DB.

### Các bước tái hiện
1. Login admin → vào Tab 1 SLA
2. Click "Sửa" dòng HOI_DAP
3. Xóa giá trị ô "Thời hạn (ngày làm việc)" (gốc = 10) và nhập **0**
4. Click [Đồng ý]
5. Quan sát: drawer đóng, toast "Cập nhật cấu hình SLA thành công" xanh, HOI_DAP dòng hiển thị "1"
6. Lặp lại step 2-5 với giá trị **-5** → kết quả tương tự (lưu thành 1)

### Kết quả mong đợi (per SRS)
- Hiển thị lỗi inline trong form: **ERR-SLA-01: "Thời hạn xử lý phải là số nguyên dương"**
- Drawer giữ nguyên (không đóng)
- Giá trị DB không thay đổi

### Kết quả thực tế
- Toast xanh "Cập nhật cấu hình SLA thành công"
- Drawer đóng (drawer:0)
- Không có form-item error
- Row hiển thị thoi_han = 1

### Bằng chứng

DOM sau save TC-006 (nhập 0):
```json
{"step":"TC-006-thoihan=0","drawer":0,"errors":[],"msgs":[]}
```

Row HOI_DAP sau TC-006: `"HOI_DAP","Hỏi đáp pháp luật","1","0%50%90%100%","2"`

Row HOI_DAP sau TC-007 (-5): `"HOI_DAP","Hỏi đáp pháp luật","1","0%50%90%100%","2"`

![TC-006: toast thành công khi nhập 0](image/TC-006-thoihan-0.png)
![TC-007: toast thành công khi nhập -5](image/TC-007-thoihan-neg5.png)

### Tác động
- **QTHT vô tình lưu SLA sai** → hệ thống tính deadline 1 ngày cho loại yêu cầu → hồ sơ quá hạn ngay sau tiếp nhận → ảnh hưởng toàn bộ pipeline xử lý
- Không có cảnh báo → QTHT không biết giá trị đã bị đổi ngầm → false confidence về dữ liệu

### Nguyên nhân nghi ngờ (Root Cause)
- antd `<InputNumber min={1} />` → khi user nhập 0, antd auto-clamp sang min=1 ngầm (no onChange warning)
- Hoặc BE API có logic `thoi_han_ngay = Math.max(1, input)` thay vì reject

### Gợi ý sửa
FE: Bỏ `min={1}` để cho phép 0/-5 đi qua validate, rồi thêm validate-on-submit:
```tsx
<Form.Item name="thoiHanNgay" rules={[
  { required: true },
  { type: 'integer', min: 1, message: 'Thời hạn xử lý phải là số nguyên dương' }
]}>
  <InputNumber />
</Form.Item>
```
BE: Thêm DB CHECK `thoi_han_ngay > 0` và API-layer guard trả HTTP 400 với body `{ code: 'ERR-SLA-01', message: 'Thời hạn xử lý phải là số nguyên dương' }`.

---

## BUG-CHS-SLA-003 — 🔴 BE accept qua_han_he_so ≤ 1 (vi phạm DB CHECK > 1)

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-003 |
| **Severity** | **Critical** |
| **Priority** | P0 |
| **Type** | Data / Business Rule |
| **Status** | Open |
| **Module** | QTHT — Cấu hình hệ thống / Tab 1 SLA |
| **Thành phần** | BE endpoint cập nhật SLA + DB constraint |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh |
| **Tài khoản** | admin |
| **TC Reference** | TC-SLA-011 (he_so=1), TC-SLA-021 (he_so=0.99) |
| **SRS Reference** | FR-VIII-10 / DB Constraint `qua_han_he_so CHECK > 1` |
| **Assignee** | BE Team (priority) |
| **Found by** | QA Automation |

### Mô tả
BE **ACCEPT** request với `qua_han_he_so = 1` và `qua_han_he_so = 0.99` — vi phạm DB constraint `CHECK > 1`. API trả thành công, toast "Cập nhật cấu hình SLA thành công" hiển thị. Dữ liệu lưu sai vào DB (có thể stored = 1, 1.1, hoặc 0.99 tùy BE).

### Các bước tái hiện (TC-SLA-011: he_so=1)
1. Login admin → Tab 1 SLA
2. Click "Sửa" dòng VU_VIEC (he_so gốc = 2.0)
3. Trong drawer, sửa ô "Hệ số quá hạn" = **1**
4. Click [Đồng ý]
5. Quan sát: drawer đóng, toast "Cập nhật cấu hình SLA thành công"

### Các bước tái hiện (TC-SLA-021: he_so=0.99)
1. Lặp lại với dòng HO_SO_HT (he_so gốc = 2.0)
2. Sửa ô "Hệ số quá hạn" = **0.99**
3. Click [Đồng ý]
4. Quan sát: toast "thành công", row hiển thị he_so = **1.1** (unclear — silent coerce?)

### Kết quả mong đợi (per SRS)
- BE reject với HTTP 400 + mã lỗi (gợi ý: ERR-SLA-04 "Hệ số quá hạn phải > 1")
- Drawer giữ nguyên
- DB không đổi

### Kết quả thực tế
TC-011:
```json
{"step":"TC-011-after","drawer":0,"errors":[],"msgs":["Cập nhật cấu hình SLA thành công"]}
```

TC-021:
```json
{"step":"TC-021-after","drawer":0,"errors":[],"msgs":["Cập nhật cấu hình SLA thành công"],
 "row":[["HO_SO_HT","Hồ sơ hỗ trợ chi phí","15","0%50%90%100%","1.1"]]}
```

![TC-011: he_so=1 lưu thành công](image/TC-011-heso-1.png)
![TC-021: he_so=0.99 lưu thành công, row hiển thị 1.1](image/TC-021-heso-099.png)

### Tác động (Impact) — CRITICAL
- **SLA 4 mức không hoạt động đúng**: Theo SRS BR-SLA-02, mức "Quá hạn nghiêm trọng" kích hoạt khi vượt qua_han_he_so × 100%. Nếu he_so = 1 (= 100%), mức "quá hạn nghiêm trọng" trùng với mức "quá hạn" → không phân biệt được → dashboard/báo cáo vỡ
- **Hệ số < 1** (vd 0.99) sẽ làm "quá hạn nghiêm trọng" kích hoạt TRƯỚC mức "quá hạn" — logic ngược
- **Audit log sai**: nếu BE coerce 0.99 → 1.1 silent, AUDIT_LOG ghi du_lieu_moi = 1.1 không đúng giá trị user gửi (vi phạm immutable accuracy BR-DATA-05)

### Nguyên nhân nghi ngờ
- Thiếu DB CHECK constraint trên cột `qua_han_he_so`
- Thiếu API validator cross-check `he_so > 1`
- FE InputNumber không có min > 1

### Gợi ý sửa
1. **DB**: `ALTER TABLE CAU_HINH_SLA ADD CONSTRAINT chk_he_so CHECK (qua_han_he_so > 1)` (nếu chưa có)
2. **BE API**: validator `if (qua_han_he_so <= 1) throw new BadRequest('ERR-SLA-04', 'Hệ số quá hạn phải > 1')`
3. **FE**: `<InputNumber min={1.01} step={0.1} />` với error rule
4. **Quan trọng**: audit dữ liệu hiện có trong DB (có thể có bản ghi he_so ≤ 1 từ test này) và rollback nếu cần

---

## BUG-CHS-SLA-004 — thoi_han=3.5 trigger generic "Dữ liệu không hợp lệ" thay vì ERR-SLA-01

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-004 |
| **Severity** | Medium |
| **Priority** | P1 |
| **Type** | Edge / UX |
| **Status** | Open |
| **Module** | QTHT — Cấu hình hệ thống / Tab 1 SLA |
| **TC Reference** | TC-SLA-017 |
| **SRS Reference** | FR-VIII-10 / ERR-SLA-01 |

### Mô tả
Khi user nhập `thoi_han_ngay = 3.5`, BE từ chối (drawer stays open) và hiển thị toast đỏ lỗi chung **"Dữ liệu không hợp lệ"** — KHÔNG phải ERR-SLA-01 "Thời hạn xử lý phải là số nguyên dương" theo spec.

### Các bước tái hiện
1. Login admin → Tab 1 SLA
2. Click "Sửa" dòng HOI_DAP
3. Nhập Thời hạn = **3.5**, click [Đồng ý]

### Kết quả mong đợi
Error message cụ thể: "Thời hạn xử lý phải là số nguyên dương"

### Kết quả thực tế
- Toast đỏ: "Dữ liệu không hợp lệ" (generic)
- Drawer vẫn mở (drawer:1)
- Input value giữ nguyên 3.5

### Bằng chứng
![TC-017: Generic error "Dữ liệu không hợp lệ"](image/TC-017-thoihan-35.png)

### Tác động
User phải tự đoán lỗi gì — chậm debug, UX kém. Không vi phạm business nhưng xấu về observability.

### Gợi ý sửa
BE map validation errors sang message cụ thể theo mã ERR-SLA-01..03.

---

## BUG-CHS-SLA-005 — UI inconsistent: CB1 max=99, CB2 max=100, spec yêu cầu "< 100 strictly"

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-005 |
| **Severity** | Medium |
| **Priority** | P1 |
| **Type** | Edge / Validation |
| **TC Reference** | TC-SLA-010 (CB1=105 clamp 99), TC-SLA-019 (CB2=100 accepted) |
| **SRS Reference** | FR-VIII-10 / DB Constraint CHECK BETWEEN 0 AND 100 + spec text "canh_bao_1 < canh_bao_2 < 100" |

### Mô tả
- Khi user nhập CB1 = 105, UI auto-clamp về **99** (không rõ tại sao 99 thay vì 100 hay 99.99)
- Khi user nhập CB2 = 100, UI accept + save success
- Spec SRS nói "canh_bao_1 < canh_bao_2 < 100" (strictly < 100 cho cả hai)

→ UI và spec không đồng bộ, và 2 InputNumber có max khác nhau là inconsistent.

### Bằng chứng
![TC-010: CB1=105 bị clamp 99](image/TC-010-CB1-105.png)
![TC-019: CB2=100 accepted](image/TC-019-CB2-100.png)

### Tác động
- Logic hiển thị mức SLA vùng "quá hạn" có thể overlap với CB2=100 (CB2=100 ≡ quá hạn_phan_tram=100 → vùng "cảnh báo 2" và "quá hạn" cùng kích hoạt ở cùng mốc)
- Inconsistent max → test data/boundary không nhất quán

### Gợi ý sửa
Thống nhất max cho cả CB1 và CB2:
- Option A (match spec strictly): `max=99` cho cả 2, hoặc `max=99.99` nếu support decimal
- Option B (DB constraint 0-100 inclusive): `max=100` cho cả 2

---

## BUG-CHS-SLA-006 — Error wording ERR-SLA-02 khác spec

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-006 |
| **Severity** | Minor |
| **Priority** | P2 |
| **Type** | UI/UX |
| **TC Reference** | TC-SLA-008 (CB1>CB2), TC-SLA-009 (CB1=CB2) |
| **SRS Reference** | FR-VIII-10 / ERR-SLA-02 |

### Mô tả
- Spec ERR-SLA-02: **"Mức cảnh báo 1 phải nhỏ hơn mức cảnh báo 2"**
- UI thực tế: **"Ngưỡng cảnh báo 2 phải lớn hơn ngưỡng cảnh báo 1"**

Khác biệt: (1) dùng "Ngưỡng" thay vì "Mức", (2) phát biểu từ CB2 thay vì CB1.

### Bằng chứng
![TC-008: Error wording khác spec](image/TC-008-CB1gtCB2.png)

### Tác động
Minor — semantic đúng nhưng thiếu nhất quán với spec/test case. Ảnh hưởng traceability tự động dựa trên match exact error string.

### Gợi ý sửa
Update UI message khớp spec, hoặc update spec theo UI. Không cần rush.

---

## BUG-CHS-SLA-007 — Thiếu alert banner snapshot rule cố định

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-007 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | UI/UX |
| **TC Reference** | TC-SLA-001 |
| **SRS Reference** | SCR-VIII-06 / BR-FLOW-06 |

### Mô tả
Spec SCR-VIII-06 yêu cầu Tab 1 SLA hiển thị alert banner cố định:
> "Hồ sơ MỚI áp dụng cấu hình mới. Hồ sơ đang xử lý giữ deadline cũ (snapshot SLA)"

UI thực tế KHÔNG có alert này (DOM `.ant-alert` count = 0 khi ở Tab 1).

### Bằng chứng
DOM check: `{"alertCount":0,"alerts":[]}`

![Tab 1 — không có alert banner](image/00-initial-chs.png)

### Tác động
QTHT không biết về "Snapshot Rule" khi sửa SLA → có thể hiểu nhầm rằng "sửa xong thì tất cả hồ sơ bị thay deadline" → gây lo lắng hoặc đưa ra quyết định sai.

### Gợi ý sửa
Thêm `<Alert type="info" showIcon>` ở đầu Tab 1:
```tsx
<Alert
  type="info"
  showIcon
  message="Hồ sơ MỚI áp dụng cấu hình mới. Hồ sơ đang xử lý giữ deadline cũ (snapshot SLA)"
  style={{ marginBottom: 16 }}
/>
```

---

## BUG-CHS-SLA-008 — Tab 1 SLA thiếu nút [Thêm mới]

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-008 |
| **Severity** | Major |
| **Priority** | P1 |
| **Type** | UI/UX / Functional |
| **TC Reference** | TC-SLA-001, TC-SLA-016 |
| **SRS Reference** | SCR-VIII-06 / ERR-SLA-03 |

### Mô tả
Tab 1 chỉ hiển thị 4 dòng SLA mặc định (HOI_DAP, VU_VIEC, HO_SO_HT, HO_SO_TT) và KHÔNG có nút [Thêm mới] / [Thêm cấu hình] để tạo SLA cho loại yêu cầu mới. Điều này làm ERR-SLA-03 ("Loại yêu cầu đã có cấu hình SLA") không thể trigger qua UI.

### Bằng chứng
DOM check: `{"addBtnCount":0}` (không có button chứa "Thêm")

### Tác động
Nếu tương lai enum `loai_yeu_cau` mở rộng (thêm HOP_DONG, TO_CAO, ...), QTHT không có đường tạo SLA cho loại mới — phải nhờ dev chạy migration DB. Không scale.

### Gợi ý sửa
Thêm nút [Thêm cấu hình SLA] → mở drawer với combobox "Loại yêu cầu" (hiển thị các loại chưa có SLA). Nếu chọn loại đã có, trigger ERR-SLA-03.

---

## BUG-CHS-SLA-009 — Workflow deviate: spec = inline batch-save, UI = per-row drawer

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-CHS-SLA-009 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | Workflow |
| **TC Reference** | TC-SLA-002 đến TC-SLA-022 (ảnh hưởng toàn bộ test) |
| **SRS Reference** | SCR-VIII-06 UI Layout |

### Mô tả
Spec mô tả workflow inline-edit + 1 batch save button. UI triển khai per-row drawer + per-save. Hệ quả:
- TC-SLA-022 (transaction test: 1 dòng lỗi + 3 dòng OK → all-or-nothing?) KHÔNG áp dụng được vì mỗi save chỉ tác động 1 dòng
- TC-SLA-015 (chuyển tab khi chưa lưu inline) → không rõ vì không có "chưa lưu inline"
- Test cases và spec đồng bộ lệch với implementation

### Bằng chứng
Xem BUG-CHS-SLA-001 — screenshot + DOM cols.

### Gợi ý sửa
Quyết định hướng (A) hoặc (B) ở BUG-CHS-SLA-001, rồi cập nhật:
- Spec (SCR-VIII-06) hoặc UI
- Test case 01-TC-SLA.md (TC-022 bỏ hoặc reshape, TC-015 update để test unsaved state trong drawer)

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` bypass (tài khoản `admin`) |
| MailHog (OTP inbox fallback) | http://103.172.236.130:8025 |
| API base | http://103.172.236.130:3000/api/ (tham khảo) |
| Frontend | React + Vite + Ant Design 5.x |
| Xác thực | JWT + OTP (bypass 666666) |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Dùng cho bug nào |
|---------------|---------|-----|------------------|
| admin | QTHT | TW | Tất cả 9 bug (do `qtht_tw_4` lock 401 từ Round 3 memory) |
| qtht_tw_4 | QTHT | TW | **LOCKED 401** — không dùng được, cần dev unlock |

### C — Danh mục ảnh chụp (sort theo TC)

| File | Mô tả | Dùng cho bug |
|------|-------|--------------|
| [image/00-initial-chs.png](image/00-initial-chs.png) | Trang Cấu hình hệ thống sau login admin — Tab 1 SLA hiển thị | BUG-001, BUG-007 |
| [image/01-TC-001-list.png](image/01-TC-001-list.png) | Danh sách 4 loại SLA (không có nút [Lưu cấu hình]) | BUG-001, BUG-007, BUG-008 |
| [image/01-TC-001-row-actions.png](image/01-TC-001-row-actions.png) | Cấu trúc row với cột "Sửa" + snapshot refs | BUG-001 |
| [image/02-edit-drawer-HOI_DAP.png](image/02-edit-drawer-HOI_DAP.png) | Drawer "Chỉnh sửa cấu hình SLA" 6 field + buttons [Hủy] [Đồng ý] | BUG-001 |
| [image/TC-002-fill-11.png](image/TC-002-fill-11.png) | Drawer với Thời hạn=11 trước khi save (happy path) | — (PASS case) |
| [image/TC-002-after-save.png](image/TC-002-after-save.png) | Sau save, drawer đóng | — |
| [image/TC-006-thoihan-0.png](image/TC-006-thoihan-0.png) | Toast "thành công" + row=1 khi nhập 0 | BUG-002 |
| [image/TC-007-thoihan-neg5.png](image/TC-007-thoihan-neg5.png) | Toast "thành công" + row=1 khi nhập -5 | BUG-002 |
| [image/TC-008-CB1gtCB2.png](image/TC-008-CB1gtCB2.png) | Error inline "Ngưỡng cảnh báo 2 phải lớn hơn ngưỡng cảnh báo 1" | BUG-006 |
| [image/TC-009-CB1eqCB2.png](image/TC-009-CB1eqCB2.png) | Same error khi CB1=CB2 | BUG-006 |
| [image/TC-010-CB1-105.png](image/TC-010-CB1-105.png) | CB1 input bị clamp về 99 sau fill 105 | BUG-005 |
| [image/TC-011-heso-1.png](image/TC-011-heso-1.png) | Toast "thành công" khi he_so=1 (critical bug) | BUG-003 |
| [image/TC-017-thoihan-35.png](image/TC-017-thoihan-35.png) | Error toast generic "Dữ liệu không hợp lệ" | BUG-004 |
| [image/TC-019-CB2-100.png](image/TC-019-CB2-100.png) | CB2=100 accepted, row hiển thị CB2 ở mốc 100% | BUG-005 |
| [image/TC-020-CB1-0.png](image/TC-020-CB1-0.png) | CB1=0 accepted (biên dưới) | — |
| [image/TC-021-heso-099.png](image/TC-021-heso-099.png) | he_so=0.99 lưu thành công → row 1.1 | BUG-003 |

---

*Bug report generated: 2026-04-21 | QA Automation via Claude Code*
