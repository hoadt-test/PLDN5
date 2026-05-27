# Bug Report — QTHT · Cấu hình hệ thống · Tab 3 Mẫu phản hồi

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM Hỗ trợ Pháp lý Doanh nghiệp (HTPLDN) |
| **Phiên bản** | 1.0 (test env) |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation via Claude Code (Chrome DevTools MCP) |
| **Ngày** | Round 1: 15:27 → 15:45 · Round 2: 16:15 → 16:30 [2026-04-21] |
| **Loại test** | Functional + UI field-structure verification — Tab 3 FR-II-NEW-02 Mẫu phản hồi |
| **Round** | Round 1 (discover) + Round 2 (re-verify + map SRS line) |
| **Tài liệu tham chiếu** | [00-test-plan-overview.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/00-test-plan-overview.md), [03-TC-mau-phan-hoi.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md), test-strategy §3, §5, §9, §10 |

---

## Tổng hợp

Phát hiện **3** lỗi trong Tab 3 Mẫu phản hồi (Round 1 + Round 2). Round 2 (TC-MPH-019 meta-verification) xác nhận lại 3 bug cũ, không phát sinh bug mới. Cả 3 bug đã được map với dòng SRS cụ thể trong file test-case (xem cột **SRS Ref** bảng dưới).

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 3    | 1        | 1     | 1      | 0     | 0       |

**Impact:** 1 Critical blocker chặn **17/21 TC** (17 cascade BLOCKED + 3 trực tiếp FAIL + 1 PARTIAL TC-MPH-019). TC-MPH-019 vừa bổ sung vào spec là meta-verification, verify được 3/6 bước → expose cả 3 bug một lần (cross-check).

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref (FAIL/PARTIAL) | SRS Ref (dòng) | Title | Status |
|--------|----------|----------|------|--------|----------------------|-----------------|-------|--------|
| BUG-MPH-001 | Critical | P0 | Functional / Missing-UI | QTHT · CHHT · Tab 3 Mẫu phản hồi | TC-MPH-001 (FAIL), TC-MPH-019 step 2 (FAIL) · cascade: TC-MPH-002..008, 011..018, TC-CHUNG-001/002 | [03-TC-mau-phan-hoi.md **L7**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) | Thiếu button "+ Thêm mẫu phản hồi" → 100% luồng CRUD không thực hiện được qua UI | Open |
| BUG-MPH-002 | Major | P1 | UI/UX · Spec-deviation | QTHT · CHHT · Tab 3 Mẫu phản hồi | TC-MPH-010 (FAIL), TC-MPH-019 step 6 (FAIL) | [03-TC-mau-phan-hoi.md **L6**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) | Tab 3 có ô tìm kiếm + 3 filter + 3 button toolbar trong khi SRS khẳng định "KHÔNG có ô tìm kiếm" | Open |
| BUG-MPH-003 | Medium | P2 | UI/UX · Spec-deviation | QTHT · CHHT · Tab 3 Mẫu phản hồi | TC-MPH-009 (FAIL), TC-MPH-019 step 1 (FAIL) | [03-TC-mau-phan-hoi.md **L21** + **L11-19**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) | Bảng có 7 cột (thêm Loại / Số lần sử dụng / Ngày tạo, thiếu "Nội dung mẫu") ≠ spec L21; Số lần sử dụng + Ngày tạo không có trong bảng Trường dữ liệu L11-19 | Open |

---

## BUG-MPH-001 — Thiếu button "+ Thêm mẫu phản hồi" trên Tab 3 — BLOCKER CRUD

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-MPH-001 |
| **Severity** | 🔴 **Critical** |
| **Priority** | P0 |
| **Type** | Functional · Missing-UI |
| **Status** | Open |
| **Module** | QTHT · Cấu hình hệ thống · Tab 3 Mẫu phản hồi |
| **Thành phần** | Nghi vấn FE component `MauPhanHoiTab` (hoặc tên tương tự) — file FE chưa xác định, component render search toolbar + table nhưng thiếu button action "Thêm mới" |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=mau-phan-hoi |
| **Trình duyệt** | Chromium 146 (via Chrome DevTools MCP) |
| **Tài khoản** | qtht_tw_5 (QTHT, TW — Cục BTTP) |
| **TC Reference** | **FAIL (direct expose):** TC-MPH-001, TC-MPH-019 step 2-5. **Cascade BLOCKED:** TC-MPH-002..008, 011..018, TC-CHUNG-001/002. |
| **SRS Reference** | FR-II-NEW-02 · [03-TC-mau-phan-hoi.md **dòng 7**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md): "Nút hành động: **[+ Thêm mẫu phản hồi]** → mở Modal CRUD. Modal có [Hủy] và [Lưu]." · Permission Matrix §2.4 test plan: "MAU_PHAN_HOI · QTHT · CRUD" |
| **Assignee** | FE Team |
| **Found by** | QA Automation (Chrome DevTools MCP) |

### Mô tả

Trên Tab 3 "Mẫu phản hồi" trong màn Cấu hình hệ thống (`/quan-tri/cau-hinh?tab=mau-phan-hoi`), UI render đầy đủ heading "Mẫu phản hồi", search toolbar (Từ khóa + 3 filter + 3 button) và bảng 7 cột với empty state "Không có dữ liệu", nhưng **hoàn toàn không render button "+ Thêm mẫu phản hồi"** (hoặc bất kỳ entry-point nào để mở Modal/Drawer Thêm mẫu). User QTHT không có cách nào để tạo mẫu mới qua UI.

Đây là lỗi chặn feature gốc: **100% luồng CRUD (Create/Update/Delete) không thực hiện được** vì không có data để sửa/xóa và không có button để tạo mới.

### Các bước tái hiện

1. Vào http://103.172.236.130:3000/login, đăng nhập với `qtht_tw_5 / Test@1234`, OTP `666666`.
2. Chờ dashboard render, click "Thu gọn menu" để expand sidebar, click "Quản trị hệ thống" → "Cấu hình hệ thống".
3. Khi Tab "Thời hạn xử lý (SLA)" hiện, click tab "Mẫu phản hồi" (tab thứ 3).
4. URL chuyển thành `?tab=mau-phan-hoi`, panel Mẫu phản hồi render: heading h4 "Mẫu phản hồi" + search form + bảng 7 cột trống.
5. Quan sát toàn bộ vùng `<main>` — TẤT CẢ button có trong panel: `[Tìm kiếm]`, `[Xóa bộ lọc]`, `[Làm mới]` (và 1 button vô hình là input-clear-icon của ô Từ khóa).
6. KHÔNG có button "+ Thêm mẫu phản hồi" / "Thêm mới" / "Tạo mẫu" / icon `+`.
7. Reload page (`/quan-tri/cau-hinh?tab=mau-phan-hoi`) → re-login (session reset theo sessionStorage) → navigate lại Tab 3 → verify lần 2: cùng kết quả, không có button Thêm.

### Kết quả mong đợi

Theo spec FR-II-NEW-02 ([03-TC-mau-phan-hoi.md dòng 7](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md)):

> "Nút hành động: [+ Thêm mẫu phản hồi] → mở Modal CRUD. Modal có [Hủy] và [Lưu]."

Và SCR-VIII-06 Permission Matrix §2.4:

> "MAU_PHAN_HOI · QTHT · CRUD (Create, Read, Update, Delete)"

→ Khi QTHT vào Tab 3, toolbar phải có button **"+ Thêm mẫu phản hồi"** (hoặc ít nhất "Thêm mới"). Click → mở Modal / Drawer với 5 field (ten_mau, linh_vuc_id, noi_dung_mau Rich Text, loai, trang_thai) + 2 button [Hủy] + [Lưu].

### Kết quả thực tế

- Toolbar Tab 3 chỉ render 3 button: `[Tìm kiếm]`, `[Xóa bộ lọc]`, `[Làm mới]` — toàn bộ là action tìm kiếm / filter, KHÔNG có action create.
- Bảng empty → không thể sửa/xóa row.
- Không có URL / shortcut / FAB nào dẫn đến Modal Thêm.
- QTHT bị tước khả năng Create trên entity MAU_PHAN_HOI qua UI — vi phạm Permission Matrix SRS.

### Bằng chứng

**DOM verification (evaluate_script):**

```js
// Query tất cả button trong vùng <main>
const main = document.querySelector('main');
const all = Array.from(main.querySelectorAll('button, a, [role="button"]'));
const addLike = all.filter(el => /thêm|\+|add|tạo|mới|create/i.test(el.textContent));
// Result:
[{"tag":"BUTTON","text":"Làm mới","visible":true,"className":"ant-btn ..."}]
```

Chỉ có 1 match duy nhất là button "Làm mới" — KHÔNG phải create button. Query theo substring "thêm"/"add"/"tạo"/"mới"/"+" đều không ra button "Thêm mẫu".

**Tất cả button trong tabpanel Mẫu phản hồi:**

```json
[
  {"text":"", "visible":true, "type":"button"},        // input-clear-icon (ẩn)
  {"text":"Tìm kiếm", "visible":true, "type":"button"},
  {"text":"Xóa bộ lọc", "visible":true, "type":"button"},
  {"text":"Làm mới", "visible":true, "type":"button"}
]
```

**Ảnh chụp:**

![BUG-MPH-001 — Tab 3 không có button Thêm (initial state)](screenshots/00-tab-3-initial-state.png)

![BUG-MPH-001 — Verify lần 2 sau re-login](screenshots/02-tab-3-no-add-button-verify.png)

**Console:** 0 lỗi, 0 warning suốt session → đây KHÔNG phải FE render crash, mà là component thiếu phần JSX render button Thêm.

### Tác động (Impact)

- **100% feature Mẫu phản hồi không dùng được:** QTHT không thể tạo mẫu mới → CB NV không có mẫu để copy/prefill khi phản hồi → toàn bộ luồng Prefill/Copy trong FR-II-07 (Tư vấn nhanh / Gửi phản hồi) mất tool tăng năng suất.
- **Block 17/20 TC của round QA này** (TC-MPH-001..008, 011..018 + TC-CHUNG-001, 002).
- **Vi phạm Permission Matrix SRS** (SCR-VIII-06 §2.4): QTHT có quyền CRUD trên MAU_PHAN_HOI nhưng UI không cho thực thi Create → inconsistency giữa BE authz và FE capability.
- **Security-follow-up bị trì hoãn:** TC-MPH-012 (Stored XSS qua noi_dung_mau Rich Text — SRS Gap G12) không thể test cho tới khi Modal Thêm tồn tại → dev nên ưu tiên fix + sanitize cùng 1 PR.

### So sánh (Comparison) — 4 Tab cùng màn SCR-VIII-06

| Tab | Entry-point action create | Actual |
|-----|--------------------------|--------|
| Tab 1 SLA | "Sửa" inline (4 row seed data) — không có Thêm (fixed enum) | ✅ Match spec |
| Tab 2 Phân công | Expected: "+ Thêm phân công" mở Modal | (Chưa trong scope round này) |
| **Tab 3 Mẫu phản hồi** | **Expected: "+ Thêm mẫu phản hồi"** → **Không có** | ❌ **BUG** |
| Tab 4 Quy trình | Expected: "+ Thêm bước" mở Modal | (Chưa trong scope round này) |

### Nguyên nhân nghi ngờ (Root Cause)

Nghi vấn 1: FE component `MauPhanHoiTab` bị thiếu khối JSX render header-action `<Button type="primary" icon={<PlusOutlined />}>Thêm mẫu phản hồi</Button>` — có thể do:
- Conditional render theo role bị sai (ví dụ check `role === 'QTHT_BN'` thay vì `role.startsWith('QTHT_')`) → qtht_tw bị ẩn button.
- Component bị `Tabs.TabPane` mount nhưng header action render ở parent bị scope nhầm.
- Dev chưa implement Create (do feature flag / ship PR thiếu).

Nghi vấn 2: Button có render nhưng `display:none` do CSS lỗi — đã verify qua `evaluate_script` full main area, không thấy element nào match pattern create → loại trừ.

Nghi vấn 3: Button nằm trong Drawer/Popover ẩn — chưa thấy trigger nào mở (click header "Mẫu phản hồi" h4 không có effect).

### Gợi ý sửa (Suggested Fix)

1. **Locate component render Tab 3** (nghi ngờ file `src/pages/quan-tri/cau-hinh/tabs/MauPhanHoiTab.tsx` hoặc tương tự).
2. **Thêm header-action button phía trên bảng** (đặt trong `<Flex justify="space-between">` cùng heading):
   ```tsx
   <Button
     type="primary"
     icon={<PlusOutlined />}
     onClick={() => setModalOpen(true)}
   >
     Thêm mẫu phản hồi
   </Button>
   ```
3. **Đảm bảo Modal/Drawer có 5 field** theo spec:
   - `ten_mau` (Input text, required, ERR-MPH-01 nếu trống)
   - `linh_vuc_id` (Select từ Danh mục LINH_VUC_PL, required, ERR khi bỏ trống)
   - `noi_dung_mau` (Rich Text editor, required, ERR-MPH-02 nếu trống, **cần sanitize HTML để chặn XSS — SRS Gap G12**)
   - `loai` (Radio / Select enum MAU_CAU_HOI / MAU_PHAN_HOI, required)
   - `trang_thai` (Toggle / Radio KICH_HOAT / VO_HIEU_HOA, default KICH_HOAT)
4. **Verify permission**: `ability.can('create', 'MauPhanHoi')` = true cho QTHT_TW / QTHT_BN / QTHT_DP; false cho các role khác (CB_NV, CB_PD, DN, NHT, TVV, CG).
5. **Sau khi fix, re-run** trọn bộ 18 TC-MPH + 2 TC-CHUNG (Round 2).

---

## BUG-MPH-002 — Tab 3 có ô tìm kiếm + 3 filter — Deviation vs SRS

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-MPH-002 |
| **Severity** | 🟠 **Major** |
| **Priority** | P1 |
| **Type** | UI/UX · Spec-deviation |
| **Status** | Open |
| **Module** | QTHT · Cấu hình hệ thống · Tab 3 Mẫu phản hồi |
| **Thành phần** | FE Tab 3 search toolbar (Ant Design Form với 4 ant-col) |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=mau-phan-hoi |
| **Trình duyệt** | Chromium 146 (Chrome DevTools MCP) |
| **Tài khoản** | qtht_tw_5 (QTHT, TW) |
| **TC Reference** | TC-MPH-010 (FAIL), TC-MPH-019 step 6 (FAIL) |
| **SRS Reference** | [03-TC-mau-phan-hoi.md **dòng 6**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) (đặc thù): "...**KHÔNG có ô tìm kiếm**. KHÔNG bắt trùng tên mẫu." · [TC-MPH-010 dòng 37](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) kết quả mong đợi: "KHÔNG có ô search-box / filter trên Tab 3. SRS không liệt kê thành phần tìm kiếm cho tab này." · [TC-MPH-019 dòng 27](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) step 6: "Kiểm tra có ô tìm kiếm không" |
| **Assignee** | BA ↔ FE (cần align spec) |
| **Found by** | QA Automation (Chrome DevTools MCP) |

### Mô tả

Spec và test plan khẳng định "Tab 3 KHÔNG có ô tìm kiếm". Thực tế UI render đầy đủ thanh search + filter phía trên bảng: 1 ô nhập từ khóa + 3 dropdown filter + 3 button. Có thể là improvement (dev thêm search hữu ích cho danh sách lớn) nhưng đã vi phạm rõ ràng định nghĩa SRS → cần BA xác nhận và điều chỉnh spec hoặc remove UI.

### Các bước tái hiện

1. Login `qtht_tw_5`, vào Tab 3 Mẫu phản hồi.
2. Quan sát vùng phía trên bảng danh sách: **có** 1 form với các field:
   - `[Từ khóa]` — input text, placeholder "Nhập từ khóa tìm kiếm...", maxlength 200
   - `[Lĩnh vực PL]` — combobox (Ant Select), options: Dân sự, Hình sự, Hành chính, Lao động, Đất đai, Hôn nhân gia đình, Kinh doanh thương mại + 3 seed QA ("Boundary 1 char", "Boundary 20 chars", "QA R3 required only")
   - `[Loại mẫu]` — combobox, options: "Mẫu câu hỏi", "Mẫu phản hồi"
   - `[Trạng thái]` — combobox, options: "Kích hoạt", "Vô hiệu hóa"
   - 3 button: `[search Tìm kiếm]`, `[clear Xóa bộ lọc]`, `[reload Làm mới]`
3. Nhập từ khóa `test-keyword-xyz123` → click Tìm kiếm → URL update `?tab=mau-phan-hoi&keyword=test-keyword-xyz123&page=1` → data vẫn rỗng (không có mẫu). Search submit hoạt động, không có lỗi console.

### Kết quả mong đợi

Theo 03-TC-mau-phan-hoi.md dòng 6 + TC-MPH-010:

> "KHÔNG có ô tìm kiếm"
> "KHÔNG có ô search-box / filter trên Tab 3. SRS không liệt kê thành phần tìm kiếm cho tab này."

→ Toolbar Tab 3 chỉ nên có button Thêm (BUG-MPH-001), không có search form.

### Kết quả thực tế

Toolbar render đầy đủ search form với 4 field + 3 button. Feature search hoạt động: nhập keyword + submit → query string append, API call (không verify API theo yêu cầu test-only-UI). Hành vi feature đúng (không crash), nhưng sự tồn tại của feature này đã vi phạm spec.

### Bằng chứng

**DOM query:**

```js
const kw = document.querySelector('#keyword');   // input text
// → {"hasSearchInput":true, "searchPlaceholder":"Nhập từ khóa tìm kiếm..."}

// 3 combobox filter
Array.from(document.querySelectorAll('.ant-select'))
// → 3 select (Lĩnh vực PL / Loại mẫu / Trạng thái)
```

**Ảnh chụp:**

![BUG-MPH-002 — Search form tồn tại trên Tab 3](screenshots/01-search-ui-present.png)

![BUG-MPH-002 — Initial state có toolbar search](screenshots/00-tab-3-initial-state.png)

### Tác động (Impact)

- QA test plan sai lệch với UI thực tế → TC-MPH-010 FAIL dù có thể UI hiện tại đúng về mặt UX (search hữu ích).
- BA chưa align với FE về scope feature → nếu giữ search, cần bổ sung TC cho filter, sorting, clear filter, keyword validation, max length, empty search behavior (`?keyword=` trim whitespace?).
- Nếu BA muốn remove search, FE phải revert UI → tốn công dev.

### Gợi ý xử lý

1. **BA-QA-FE align:** 3-way meeting quyết định giữ search hay remove. Khuyến nghị **GIỮ** (search hữu ích khi data >20 mẫu, và phù hợp với BR-DATA-07 pagination backend).
2. Nếu giữ: update SRS FR-II-NEW-02 + test plan 00-test-plan-overview.md + 03-TC-mau-phan-hoi.md để phản ánh, bổ sung TC search/filter/clear.
3. Nếu remove: FE ẩn toàn bộ form toolbar, chỉ giữ button Thêm (sau khi fix BUG-MPH-001).

---

## BUG-MPH-003 — Bảng có 7 cột (thêm Loại / Số lần sử dụng / Ngày tạo) — Deviation cột

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-MPH-003 |
| **Severity** | 🟡 **Medium** |
| **Priority** | P2 |
| **Type** | UI/UX · Spec-deviation |
| **Status** | Open |
| **Module** | QTHT · Cấu hình hệ thống · Tab 3 Mẫu phản hồi |
| **Thành phần** | FE Tab 3 table columns config |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=mau-phan-hoi |
| **Trình duyệt** | Chromium 146 (Chrome DevTools MCP) |
| **Tài khoản** | qtht_tw_5 |
| **TC Reference** | TC-MPH-009 (FAIL), TC-MPH-019 step 1 (FAIL) |
| **SRS Reference** | [03-TC-mau-phan-hoi.md **dòng 21**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md): "Trên bảng danh sách, cột hiển thị: **Tên mẫu / Lĩnh vực / Nội dung mẫu / Trạng thái / Hành động**. Thiếu cột 'Loại' trên UI (dù trường `loai` tồn tại trong data)." · [Bảng Trường dữ liệu **dòng 11-19**](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md): 5 trường — ten_mau · linh_vuc_id · noi_dung_mau · loai · trang_thai (SRS KHÔNG định nghĩa "Số lần sử dụng" hay "Ngày tạo" như business field) |
| **Assignee** | BA ↔ FE (cần align spec) |
| **Found by** | QA Automation (Chrome DevTools MCP) |

### Mô tả

Spec SRS nói bảng Tab 3 có 5 cột (Tên mẫu / Lĩnh vực / Nội dung mẫu / Trạng thái / Hành động) và **cố tình thiếu cột "Loại"** (TC-MPH-009 là edge để verify behavior này). Thực tế bảng render **7 cột**: Tên mẫu / Lĩnh vực PL / **Loại** / **Số lần sử dụng** / Trạng thái / **Ngày tạo** / Hành động. Có cột "Loại" (fix gap spec), thêm 2 cột mới ("Số lần sử dụng" + "Ngày tạo"), thiếu "Nội dung mẫu" (có vẻ đúng vì Rich Text dài không phù hợp preview trên list).

Deviation này nhìn tổng thể là **cải tiến** (có Loại để phân biệt MAU_CAU_HOI/MAU_PHAN_HOI, metric Số lần sử dụng hữu ích cho QTHT đánh giá mẫu tốt, Ngày tạo giúp sort mới-cũ), nhưng không trong spec → cần BA accept hoặc revert.

### Các bước tái hiện

1. Login `qtht_tw_5`, vào Tab 3 Mẫu phản hồi.
2. Quan sát header bảng:

```js
Array.from(document.querySelectorAll('.ant-table-thead th')).map(th => th.textContent.trim())
// → ["Tên mẫu", "Lĩnh vực PL", "Loại", "Số lần sử dụng", "Trạng thái", "Ngày tạo", "Hành động"]
```

### Kết quả mong đợi (theo spec)

5 cột: **Tên mẫu / Lĩnh vực / Nội dung mẫu / Trạng thái / Hành động**.

### Kết quả thực tế

7 cột: **Tên mẫu / Lĩnh vực PL / Loại / Số lần sử dụng / Trạng thái / Ngày tạo / Hành động**.

Khác biệt:
- ✅ Có cột "Loại" (spec nói thiếu, nhưng thêm Loại giúp user phân biệt trực quan → improvement)
- ❌ Không có cột "Nội dung mẫu" (có thể do Rich Text quá dài, không hợp preview trên list)
- ➕ Thêm cột "Số lần sử dụng" (metric mới, SRS không định nghĩa)
- ➕ Thêm cột "Ngày tạo" (metric mới, gần với BR-DATA-03 `created_at` nhưng SRS không liệt kê vào view column)
- Rename "Lĩnh vực" → "Lĩnh vực PL" (minor wording)

### Bằng chứng

**DOM:**

```js
columns: ["Tên mẫu","Lĩnh vực PL","Loại","Số lần sử dụng","Trạng thái","Ngày tạo","Hành động"]
```

**Ảnh chụp:**

![BUG-MPH-003 — Bảng 7 cột](screenshots/00-tab-3-initial-state.png)

### Tác động (Impact)

- Test plan + SRS khó verify TC-MPH-009 (edge case "thiếu cột Loại") — BUG về mặt spec vs UI, không phải functional bug.
- Metric "Số lần sử dụng" chưa có định nghĩa trong SRS (công thức đếm? snapshot hay realtime? cascade khi soft-delete mẫu?) → cần bổ sung BR.
- Metric "Ngày tạo" cần format chuẩn (dd/MM/yyyy? ISO?) + timezone (UTC+7?).

### Gợi ý xử lý

1. BA-QA-FE align: accept 7 cột hiện tại (khuyến nghị) → update SRS FR-II-NEW-02 table layout, update 03-TC-mau-phan-hoi.md dòng 21, cập nhật expected TC-MPH-009.
2. Bổ sung BR định nghĩa "Số lần sử dụng" (có thể là COUNT(HO_SO_PHAN_HOI WHERE template_id = X)).
3. Bổ sung format spec cho "Ngày tạo" (dd/MM/yyyy HH:mm UTC+7).
4. Nếu BA quyết revert về 5 cột → FE remove 3 cột mới (Loại, Số lần sử dụng, Ngày tạo) — không khuyến nghị (mất thông tin hữu ích).

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass — `process.env.TEST_OTP_BYPASS=true`) |
| MailHog (OTP inbox) | http://103.172.236.130:8025 (fallback) |
| API base | http://103.172.236.130:3000/api/v1/ (KHÔNG test API theo yêu cầu) |
| Frontend | React + Ant Design 5 (css-var / css-dev-only-do-not-override-ch9ese) |
| Xác thực | JWT + OTP, sessionStorage key `auth-store` |
| Tool QA | Chrome DevTools MCP (primary từ 2026-04-21) |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Dùng cho bug nào |
|---------------|---------|-----|------------------|
| qtht_tw_5 | QTHT TW | TW (Cục BTTP — Bộ Tư pháp) | BUG-MPH-001, 002, 003 (cả 3 bug phát hiện trong 1 session) |

### C — Danh mục ảnh chụp

| File | Mô tả | Dùng cho bug |
|------|-------|--------------|
| [screenshots/00-tab-3-initial-state.png](screenshots/00-tab-3-initial-state.png) | Tab 3 initial state sau login qtht_tw_5 — full page | BUG-MPH-001, 002, 003 |
| [screenshots/01-search-ui-present.png](screenshots/01-search-ui-present.png) | Search form với keyword test, URL đã update query | BUG-MPH-002 |
| [screenshots/02-tab-3-no-add-button-verify.png](screenshots/02-tab-3-no-add-button-verify.png) | Verify lần 2 sau re-login + re-navigate — consistent | BUG-MPH-001 |

### D — SRS Gaps phát hiện thêm

Các gap chưa test được do BUG-MPH-001 block, cần ưu tiên round 2:

| Gap | SRS Ref | TC liên quan |
|-----|---------|--------------|
| G12 — Rich Text không sanitize (Stored XSS) | TC-MPH-012 | 🔴 Security P0 — test ngay sau fix BUG-MPH-001 |
| G13 — MAU_PHAN_HOI bị bỏ sót khỏi FK reference check FR-VIII-01 (orphan data khi xóa LINH_VUC_PL) | TC-MPH-013 | Edge P1 |
| G14 — Race condition VO_HIEU_HOA mẫu khi CB NV đang prefill | TC-MPH-015 | Edge P2 |
| G15 — Không có auto-save / warning unsaved changes khi chuyển tab | TC-CHUNG-002 | Edge P2 |

---

*Bug report generated: 2026-04-21 15:45 (UTC+7) | QA Automation via Claude Code (Chrome DevTools MCP)*
