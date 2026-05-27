# Bug Report — Cấu hình hệ thống / Tab 2 Phân công mặc định (FR-II-NEW-01)

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN — Phần mềm Hỗ trợ Pháp lý Doanh nghiệp |
| **Phiên bản** | Build hiện tại trên 103.172.236.130 (2026-04-21) |
| **Môi trường** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=phan-cong |
| **Người test** | QA Automation via Claude Code |
| **Ngày** | 10:35 2026-04-21 |
| **Loại test** | Functional — Tab 2 Phân công mặc định (17 TC) |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | [02-TC-phan-cong.md](../../../test-cases/QTHT/Cau-hinh-he-thong/02-TC-phan-cong.md), test-strategy §10, CLAUDE.md |

---

## Tổng hợp

Phát hiện **9** lỗi khi test Tab 2 Phân công mặc định.

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 9    | 1        | 4     | 3      | 1     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref | Title | Status |
|--------|----------|----------|------|--------|--------|-------|--------|
| BUG-PC-003 | Critical | P0 | Performance/Stability | CH-Phân công | TC-001, TC-003 | Browser/page crash lặp lại sau click action button | Open |
| BUG-PC-001 | Major | P0 | UI/UX | CH-Phân công | TC-001 | Drawer không đóng + không toast sau tạo mapping thành công | Open |
| BUG-PC-002 | Major | P0 | Negative/Data | CH-Phân công | TC-002 | Default `uu_tien` = 1, không phải 99 theo SRS | Open |
| BUG-PC-005 | Major | P0 | Data/UI | CH-Phân công | TC-009, TC-014 | Form thiếu 3 field: `loai_yeu_cau`, `don_vi_id` display, `trang_thai` toggle | Open |
| BUG-PC-009 | Major | P0 | Negative/Validation | CH-Phân công | TC-016 | Input `uu_tien` chấp nhận value `0` và `-5` qua keyboard dù `aria-valuemin=1` | Open |
| BUG-PC-006 | Medium | P1 | UI/Data | CH-Phân công | OBS-01 | Header "Cấu hình phân công hỏi đáp" gợi ý module chỉ hỗ trợ HOI_DAP | Open |
| BUG-PC-007 | Medium | P1 | Permission | CH-Phân công | TC-011 | Unauthorized user bị đẩy `/login` thay vì `/403` + ERR-AUTH-01 | Open |
| BUG-PC-008 | Medium | P2 | UI | CH-Phân công | OBS-02 | Console warning `useForm is not connected to any Form element` | Open |
| BUG-PC-004 | Minor | P2 | Negative/Message | CH-Phân công | TC-005 | Error message duplicate generic, không phải ERR-CH-01 specific | Open |

---

## BUG-PC-003 — Browser/page crash lặp lại sau click action button

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-003 |
| **Severity** | Critical |
| **Priority** | P0 |
| **Type** | Performance / Stability |
| **Status** | Open |
| **Module** | Quản trị hệ thống / Cấu hình hệ thống / Tab 2 Phân công mặc định |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=phan-cong |
| **Trình duyệt** | Chromium headless (Playwright via gstack browse) |
| **Tài khoản** | qtht_tw_5 (QTHT TW) |
| **TC Reference** | TC-PC-001 (lần đầu), TC-PC-003 (lần hai), nhiều lần trong session |
| **SRS Reference** | — (stability bug) |
| **Found by** | QA Automation via Claude Code |

### Mô tả

Trong session test, browser/page bị **crash** (trả "Target page, context or browser has been closed") lặp lại sau khi click một số action button trên Tab 2 Phân công mặc định: submit [Đồng ý] tạo mapping lần đầu, click power toggle button trên row. Pattern repeatable, không phải flaky. Sau crash phải cleanup + re-login mới continue được.

### Các bước tái hiện

1. Login `qtht_tw_5` → OTP `666666` → vào `/quan-tri/cau-hinh`
2. Click tab "Phân công mặc định"
3. Click [+ Thêm cấu hình] → drawer mở
4. Chọn Lĩnh vực = "Kinh doanh thương mại", Người xử lý = "Giảng viên 3"
5. Click [Đồng ý] → data lưu OK (row xuất hiện) **NHƯNG** sau đó nếu tiếp tục click bất kỳ action nào (vd power toggle) → browser chết.
6. Quan sát: `[js] ERROR: evaluate: Target page, context or browser has been closed` trong Playwright log.

Tương tự với click power toggle (TC-003): state update OK trước khi crash, nhưng trang chết.

### Kết quả mong đợi

- Trang/browser ổn định sau khi click action. Cho phép chuỗi thao tác liên tiếp (create → toggle → delete) không cần reload.

### Kết quả thực tế

- Browser/page crashes sau 1-3 action. Cần reload/re-login để tiếp tục.
- Data đã được BE xử lý (BE call thành công trước khi crash).

### Bằng chứng

- Console warnings (nghi ngờ root cause): 
  ```
  Warning: Instance created by `useForm` is not connected to any Form element. Forget to pass `form` prop?
  Warning: [antd: Drawer] `width` is deprecated. Please use `size` instead.
  ```
- [Screenshot 09b-TC001-after-submit.png](screenshots/09b-TC001-after-submit.png) — drawer vẫn open, không toast. Sau đây click khác → crash.
- Log Playwright lặp lại "No active page. Use browse goto first" sau action → dấu hiệu browser context đã closed.

### Tác động (Impact)

- **Block chuỗi thao tác QA:** Tester không thể chạy liên tiếp create → toggle → delete trong 1 session, phải reload liên tục.
- **Production risk:** Nếu FE hosted real user cũng bị tương tự → người dùng gặp blank page / stuck sau action, phải F5. UX tồi tệ.
- Trong test session QA này, blocker cho 5+ TC (010, 013, 016, 017).

### Nguyên nhân nghi ngờ (Root Cause)

- Console warning `useForm is not connected to any Form element` gợi ý Ant Design `Form` instance được tạo nhưng không bind đúng với `<Form form={form}>`. Khi submit/toggle trigger trên form lỗi này → React re-render bị race / state corruption → page crash.
- Hoặc memory leak do event listener không cleanup trên Drawer unmount.
- Hoặc chain Promise sau BE response access DOM đã unmount → throw lỗi làm crash render tree.

### Gợi ý sửa (Suggested Fix)

1. Grep codebase file module CHPC (`src/pages/quan-tri/cau-hinh/phan-cong/*.tsx` hoặc tương tự):
   - Tìm `Form.useForm()` / `useForm()` hook → đảm bảo `<Form form={form}>` match.
   - Đảm bảo Drawer unmount cleanup form state.
2. Bọc async callbacks trong `useCallback` + check `isMounted` trước setState.
3. Update Antd Drawer `width` prop → `size` (theo warning).
4. Test regression với React Profiler để detect memory leak.

---

## BUG-PC-001 — Drawer không đóng + không toast sau tạo mapping thành công

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-001 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | UI/UX |
| **Status** | Open |
| **Module** | CH-Phân công |
| **URL** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=phan-cong |
| **Tài khoản** | qtht_tw_5 |
| **TC Reference** | TC-PC-001 |
| **SRS Reference** | FR-II-NEW-01 Processing §Xử lý → "Modal đóng + Toast thông báo thành công" |
| **Found by** | QA Automation |

### Mô tả

Sau khi user điền đủ fields (Lĩnh vực + Người xử lý + Ưu tiên) và click [Đồng ý], record ĐÃ được lưu thành công (row mới xuất hiện trong table) NHƯNG drawer **KHÔNG** tự đóng và **KHÔNG** có toast success. User mù mờ, nghĩ chưa save → dễ click [Đồng ý] thêm lần nữa → gây duplicate attempt (đã thấy thực tế khi test TC-PC-005).

### Các bước tái hiện

1. Login `qtht_tw_5` → tab "Phân công mặc định"
2. Click [+ Thêm cấu hình] → drawer mở
3. Chọn Lĩnh vực = "Kinh doanh thương mại"
4. Chọn Người xử lý = "Giảng viên 3"
5. Để nguyên Ưu tiên = 1 (default)
6. Click [Đồng ý]
7. **Quan sát:** Row "Kinh doanh thương mại | Giảng viên 3 | 1 | Kích hoạt" xuất hiện trong bảng BÊN TRÁI, nhưng drawer vẫn OPEN bên phải với dữ liệu cũ; không có toast success.

### Kết quả mong đợi

Theo SRS TC-PC-001 bước "Kết quả mong đợi":
1. Modal/Drawer đóng
2. Dòng mới xuất hiện trong table
3. Audit log ghi CREATE
4. Toast thông báo thành công

### Kết quả thực tế

- ✅ Dòng mới xuất hiện
- ❌ Drawer KHÔNG đóng
- ❌ KHÔNG có toast success
- ⚠️ Audit log: không verify được qua UI

### Bằng chứng

![BUG-PC-001 after submit](screenshots/09b-TC001-after-submit.png)

Dòng "Kinh doanh thương mại | Giảng viên 3 | 1" đã xuất hiện trong table, nhưng drawer bên phải vẫn hiển thị form đã điền với nút [Đồng ý] vẫn enabled.

### Tác động

- User nghĩ chưa save → click Đồng ý lần 2 → gặp toast error "Tạo cấu hình thất bại. Vui lòng thử lại." (BUG-PC-004 cùng lúc).
- Confusion cao với nghiệp vụ cần nhiều mapping — tester/user phải manually đóng drawer mỗi lần.
- Module Delete (TC-004) đã implement toast success đúng → chứng tỏ pattern chuẩn TỒN TẠI trong codebase, chỉ Create bị miss.

### Nguyên nhân nghi ngờ

Sau BE trả 201, FE không dispatch action: (a) close drawer, (b) notification.success(). Có thể liên quan tới BUG-PC-003 — nếu Promise callback crash trước khi close/toast được gọi.

### Gợi ý sửa

```tsx
// Pseudo-code — trong handler submit create mapping:
const handleSubmit = async (values) => {
  try {
    await api.createMapping(values);
+   message.success('Tạo cấu hình phân công thành công');
+   onClose();          // đóng drawer
+   refetch();          // refresh table (có thể đã có)
  } catch (err) {
    message.error(err.response?.data?.error?.message ?? 'Tạo cấu hình thất bại. Vui lòng thử lại.');
  }
};
```

---

## BUG-PC-002 — Default `uu_tien` = 1, không phải 99 theo SRS

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-002 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | Data / Default Value |
| **Status** | Open |
| **Module** | CH-Phân công |
| **TC Reference** | TC-PC-002, TC-PC-010 (blocked) |
| **SRS Reference** | FR-II-NEW-01 Entity `CAU_HINH_PHAN_CONG.uu_tien` DEFAULT 99 |

### Mô tả

Theo SRS, `uu_tien` default = 99 nếu user bỏ trống. Thực tế:
- Input form hiển thị **default=1** (visible value)
- Nếu user clear field (fill empty), input trả về `aria-valuenow=1` (min value)
- Submit thành công → record lưu với `uu_tien=1` (xem trên table)

### Các bước tái hiện

1. Login qtht_tw_5 → tab "Phân công mặc định"
2. Click [+ Thêm cấu hình]
3. Chọn Lĩnh vực = "Lao động", Người xử lý = "Giảng viên 4"
4. Dùng fill("") hoặc xóa trắng ô Ưu tiên (đang hiện "1")
5. Click [Đồng ý]

### Kết quả mong đợi

Row lưu với `uu_tien = 99` (SRS default). Bảng hiển thị cột Ưu tiên = 99.

### Kết quả thực tế

Row lưu với `uu_tien = 1`. Bảng hiển thị Ưu tiên = 1.

### Bằng chứng

![BUG-PC-002 after TC-002](screenshots/14-TC002-after.png) — Row "Lao động | Giảng viên 4 | **1** | Kích hoạt".

HTML form:
```html
<input role="spinbutton" aria-valuemin="1" aria-valuenow="1" step="1" 
       placeholder="Nhập số ưu tiên (mặc định: 1)" id="uuTien" value="1">
```

→ Placeholder cũng ghi "mặc định: 1", confirm ý định của dev là default=1 (sai spec).

### Tác động

- Tất cả mapping mới đều có `uu_tien=1` cao nhất → phân công tự động sẽ không prioritize đúng (các mapping cũ CB khác nhau đều ngang hàng).
- Block TC-PC-010 (sort ASC) vì không có giá trị khác nhau để verify.

### Gợi ý sửa

```tsx
// Form default
<Form.Item name="uuTien" label="Ưu tiên">
-  <InputNumber min={1} defaultValue={1} placeholder="Nhập số ưu tiên (mặc định: 1)" />
+  <InputNumber min={1} defaultValue={99} placeholder="Nhập số ưu tiên (mặc định: 99)" />
</Form.Item>

// Hoặc nếu muốn null-safe: khi submit, nếu field empty → send 99 to BE
const payload = { ...values, uuTien: values.uuTien ?? 99 };
```

Hoặc BE phải apply default 99 khi nhận `uu_tien=null`.

---

## BUG-PC-005 — Form thiếu 3 field: `loai_yeu_cau`, `don_vi_id` display, `trang_thai` toggle

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-005 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | UI / Data — Design Deviation |
| **Status** | Open |
| **Module** | CH-Phân công |
| **TC Reference** | TC-PC-009 (don_vi_id), TC-PC-014 (loai_yeu_cau), TC-PC-003 (trang_thai) |
| **SRS Reference** | FR-II-NEW-01 Entity `CAU_HINH_PHAN_CONG` — Tab 2 spec trường dữ liệu |

### Mô tả

Form drawer tạo mapping chỉ có 3 field: Lĩnh vực, Người xử lý, Ưu tiên. Theo SRS (02-TC-phan-cong.md §Trường dữ liệu Tab 2):

| SRS Field | Status trong form |
|-----------|-------------------|
| linh_vuc_id (bắt buộc) | ✅ Có |
| nguoi_xu_ly_id (bắt buộc) | ✅ Có |
| don_vi_id (auto-fill, read-only hiển thị) | ❌ THIẾU |
| uu_tien (mặc định 99) | ✅ Có (nhưng default sai — BUG-PC-002) |
| loai_yeu_cau (enum HOI_DAP/VU_VIEC/TU_VAN_CS/TAT_CA) | ❌ THIẾU |
| trang_thai (toggle KICH_HOAT/VO_HIEU_HOA) | ❌ THIẾU trên form create (chỉ có nút power trên row) |

### Các bước tái hiện

1. Login qtht_tw_5 → tab Phân công mặc định
2. Click [+ Thêm cấu hình] → drawer mở
3. Inspect form fields

### Kết quả mong đợi

Form có đủ 6 field theo SRS. `don_vi_id` hiển thị read-only với tên đơn vị QTHT đang đăng nhập (ví dụ "Cục Bổ trợ tư pháp"). `loai_yeu_cau` là select enum. `trang_thai` là toggle/radio KICH_HOAT/VO_HIEU_HOA, default KICH_HOAT.

### Kết quả thực tế

Form chỉ 3 field. `don_vi_id` không hiển thị ra UI (có thể BE auto-fill từ token nhưng user không biết scope). `loai_yeu_cau` không có → không thể setup mapping cho VU_VIEC/TU_VAN_CS/TAT_CA. `trang_thai` không có → phải tạo xong rồi mới toggle qua button power.

### Bằng chứng

![BUG-PC-005 form 3 fields](screenshots/03-modal-them.png) — Drawer chỉ có 3 fields.

HTML snapshot (đã capture): form element chỉ chứa 3 Form.Item.

### Tác động

- **Tính năng không đầy đủ**: Business rule TC-PC-001 nêu rõ user chọn `loai_yeu_cau` = VU_VIEC → impossible.
- **Header tab đã có signal**: "Cấu hình phân công **hỏi đáp**" (BUG-PC-006) — gợi ý module intentionally chỉ hỗ trợ HOI_DAP. Nhưng nếu scope design là chỉ HOI_DAP thì tên tab "Phân công mặc định" là misleading; ngược lại nếu 4 loại thì thiếu fields.
- UNIQUE constraint theo SRS là `(linh_vuc + nguoi_xu_ly + don_vi)` — hiện tại không test được scope vì don_vi không hiển thị.

### Gợi ý sửa

1. **Xác nhận scope với PM**: module có phải chỉ HOI_DAP hay full 4 loại?
2. Nếu full: thêm các field:
   ```tsx
   <Form.Item name="donViId" label="Đơn vị">
     <Input value={currentUser.donViName} disabled />  {/* read-only */}
   </Form.Item>
   <Form.Item name="loaiYeuCau" label="Loại yêu cầu">
     <Select options={[
       {value:'HOI_DAP', label:'Hỏi đáp'},
       {value:'VU_VIEC', label:'Vụ việc'},
       {value:'TU_VAN_CS', label:'Tư vấn chính sách'},
       {value:'TAT_CA', label:'Tất cả'},
     ]} />
   </Form.Item>
   <Form.Item name="trangThai" label="Trạng thái" initialValue="KICH_HOAT">
     <Radio.Group>
       <Radio value="KICH_HOAT">Kích hoạt</Radio>
       <Radio value="VO_HIEU_HOA">Vô hiệu hóa</Radio>
     </Radio.Group>
   </Form.Item>
   ```
3. Nếu scope chỉ HOI_DAP: update SRS + đổi tên tab thành "Phân công hỏi đáp" cho nhất quán.

---

## BUG-PC-009 — Input `uu_tien` chấp nhận `0` và `-5` qua keyboard

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-009 |
| **Severity** | Major |
| **Priority** | P0 |
| **Type** | Negative / Validation |
| **Status** | Open |
| **TC Reference** | TC-PC-016 |

### Mô tả

HTML input có `aria-valuemin="1"` nhưng khi user dùng keyboard (hoặc automation fill) nhập `0` hoặc `-5`, input accepts value. BE chưa verify được do BUG-PC-003 block.

### Các bước tái hiện

1. Mở drawer [+ Thêm cấu hình]
2. Focus input Ưu tiên
3. Xóa giá trị cũ, nhập `-5` → field hiển thị `-5`, `value=-5`
4. Nhập `0` → field hiển thị `0`

### Kết quả mong đợi

FE reject input khi value < aria-valuemin (= 1). Hoặc clamp về 1. Hoặc hiển thị validation error.

### Kết quả thực tế

Input accept value âm / 0 bình thường. Button spinner down disabled đúng (aria-disabled=true khi value=1) nhưng type trực tiếp bypass.

### Bằng chứng

![BUG-PC-009 input -5](screenshots/22-TC016-uu-tien-test.png)

### Tác động

- Nếu BE cũng không chặn → DB có record `uu_tien < 1` → sort ASC không dự đoán được (value âm sẽ ranked đầu → ảnh hưởng priority khi phân công tự động).
- SRS gap: không quy định min value, nhưng UI đã declare `aria-valuemin=1` → cần nhất quán.

### Gợi ý sửa

```tsx
<InputNumber min={1} onChange={v => v < 1 ? 1 : v} />
```
Kèm BE validate `uu_tien >= 1`.

---

## BUG-PC-006 — Header "Cấu hình phân công hỏi đáp" gợi ý scope chỉ HOI_DAP

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-006 |
| **Severity** | Medium |
| **Priority** | P1 |
| **Type** | UI / Data — Naming |

### Mô tả

Title section trên tab Phân công mặc định là "Cấu hình phân công **hỏi đáp**" — gợi ý module implement chỉ cho HOI_DAP. Tuy nhiên tên tab lại là "Phân công **mặc định**" (generic). Không nhất quán.

### Bằng chứng

![Header snapshot](screenshots/02-tab-phancong.png) — Đoạn "Cấu hình phân công hỏi đáp" hiển thị dưới tabs.

### Gợi ý sửa

- Nếu scope đúng chỉ HOI_DAP: đổi tên tab thành "Phân công hỏi đáp" và cập nhật SRS.
- Nếu scope 4 loại: đổi header thành "Cấu hình phân công mặc định" và thêm field `loai_yeu_cau` (BUG-PC-005).

---

## BUG-PC-007 — Unauthorized user bị redirect `/login` thay 403 + ERR-AUTH-01

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-007 |
| **Severity** | Medium |
| **Priority** | P1 |
| **Type** | Permission / Routing |
| **TC Reference** | TC-PC-011 |
| **SRS Reference** | ERR-AUTH-01 "Bạn không có quyền thực hiện chức năng này" |

### Mô tả

User `canbo_tw_4` (CB_NV, không có quyền QTHT) truy cập trực tiếp URL `http://103.172.236.130:3000/quan-tri/cau-hinh` → bị redirect về `/login` thay vì hiển thị 403 page với ERR-AUTH-01.

### Các bước tái hiện

1. Login `canbo_tw_4` → OTP 666666 → dashboard landing
2. Goto `/quan-tri/cau-hinh` trực tiếp
3. Quan sát URL cuối cùng

### Kết quả mong đợi

Hiển thị page 403 với message "Bạn không có quyền thực hiện chức năng này" (ERR-AUTH-01). KHÔNG sign-out user.

### Kết quả thực tế

User bị đẩy về `/login` — mất session. Để test lại chức năng khác phải login lại.

### Bằng chứng

![TC-011 canbo redirect login](screenshots/24-TC011-canbo-authz.png)

### Tác động

- UX kém: user chỉ thiếu quyền, không phải session expired → đáng lẽ thấy 403 để biết clicking vào link bị cấm.
- Khác hành vi các module khác (cần verify xem toàn app có nhất quán không — nếu tất cả modules đều đẩy login thì là design choice, nếu chỉ module này bất nhất → bug).

### Gợi ý sửa

Router guard phân biệt 2 case:
- `!session` → redirect `/login`
- `session && !permission` → redirect `/403` hoặc render inline ErrorPage với ERR-AUTH-01

---

## BUG-PC-008 — Console warnings: `useForm is not connected to any Form element` + Drawer width deprecated

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-008 |
| **Severity** | Medium |
| **Priority** | P2 |
| **Type** | UI |

### Mô tả

Mỗi lần vào tab Phân công mặc định, DevTools console ghi:
```
Warning: Instance created by `useForm` is not connected to any Form element. Forget to pass `form` prop?
Warning: [antd: Drawer] `width` is deprecated. Please use `size` instead.
```

Warning thứ nhất NGHI NGỜ là **root cause BUG-PC-003** (crash): form instance tạo ra nhưng không mount đúng → khi submit trigger → state inconsistency.

### Gợi ý sửa

1. Grep `useForm()` → đảm bảo pair với `<Form form={form}>`:
   ```tsx
   const [form] = Form.useForm();
   return <Form form={form}>...</Form>;  // pass form prop
   ```
2. Replace `<Drawer width={...} />` với `<Drawer size="large" />` hoặc custom className + style.

---

## BUG-PC-004 — Error message duplicate GENERIC (không phải ERR-CH-01 specific)

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-PC-004 |
| **Severity** | Minor |
| **Priority** | P2 |
| **Type** | Negative / Message |
| **TC Reference** | TC-PC-005 |
| **SRS Reference** | ERR-CH-01 "Cấu hình lĩnh vực '{linh_vuc}' ↔ CB '{nguoi_xu_ly}' đã tồn tại" |

### Mô tả

Khi tạo mapping trùng bộ 3 (linh_vuc + nguoi_xu_ly + don_vi), BE reject đúng (không tạo duplicate) nhưng toast hiển thị GENERIC:

> "Tạo cấu hình thất bại. Vui lòng thử lại."

Thay vì SRS ERR-CH-01 specific với tên lĩnh vực & CB.

### Bằng chứng

![BUG-PC-004 generic error](screenshots/11-TC005-duplicate.png) — Toast đỏ "Tạo cấu hình thất bại. Vui lòng thử lại." khi tạo dup.

### Tác động

User không biết vì sao thất bại — có thể nghĩ do network/server, thử lại nhiều lần vô ích. Nếu hiển thị ERR-CH-01 specific → user biết ngay lý do.

### Gợi ý sửa

BE trả về error code đầy đủ trong response body. FE map code → message:
```tsx
const errorMap = {
  'ERR-CH-01': (p) => `Cấu hình lĩnh vực '${p.linhVuc}' ↔ CB '${p.nguoiXuLy}' đã tồn tại`,
  // ...
};
message.error(errorMap[err.code]?.(err.params) ?? 'Tạo cấu hình thất bại. Vui lòng thử lại.');
```

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass fixed) |
| MailHog inbox | http://103.172.236.130:8025 (fallback) |
| Frontend | React + Vite + Ant Design (Drawer + Select + InputNumber + Form) |
| Xác thực | JWT + OTP |
| Module path | `/quan-tri/cau-hinh?tab=phan-cong` |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Đơn vị | Dùng cho bug |
|---------------|---------|-----|--------|--------------|
| qtht_tw_5 | QTHT TW | TW | Cục Bổ trợ tư pháp | BUG-PC-001..BUG-PC-006, BUG-PC-008, BUG-PC-009 |
| canbo_tw_4 | Cán bộ TW | TW | Cục Bổ trợ tư pháp | BUG-PC-007 (negative authz) |
| qtht_tw_4 | QTHT TW | TW | Cục Bổ trợ tư pháp | ❌ Locked — không dùng được |

### C — Danh mục ảnh chụp

| File | Mô tả | Bug/TC |
|------|-------|--------|
| [00-account-locked-qtht_tw_4.png](screenshots/00-account-locked-qtht_tw_4.png) | Account lock evidence | Pre-test |
| [02-tab-phancong.png](screenshots/02-tab-phancong.png) | Tab empty state + header "Cấu hình phân công hỏi đáp" | BUG-PC-006 |
| [03-modal-them.png](screenshots/03-modal-them.png) | Drawer 3 fields (thiếu loai_yeu_cau, don_vi_id, trang_thai) | BUG-PC-005 |
| [07-TC006-missing-linhvuc.png](screenshots/07-TC006-missing-linhvuc.png) | Validation error | TC-006 PASS |
| [08-TC007-missing-nguoixuly.png](screenshots/08-TC007-missing-nguoixuly.png) | Validation error | TC-007 PASS |
| [09b-TC001-after-submit.png](screenshots/09b-TC001-after-submit.png) | Drawer vẫn OPEN sau create success | BUG-PC-001 |
| [10-table-after-TC001.png](screenshots/10-table-after-TC001.png) | Row đã tạo (uu_tien=1) | TC-001 data PASS |
| [11-TC005-duplicate.png](screenshots/11-TC005-duplicate.png) | Toast generic error | BUG-PC-004 |
| [14-TC002-after.png](screenshots/14-TC002-after.png) | Row lưu uu_tien=1 (sai spec=99) | BUG-PC-002 |
| [18-state-check.png](screenshots/18-state-check.png) | Row Lao động → Vô hiệu hóa | TC-003 PASS |
| [19-TC004-delete-popup.png](screenshots/19-TC004-delete-popup.png) | Popconfirm Xóa | TC-004 |
| [21-TC004-deleted.png](screenshots/21-TC004-deleted.png) | Toast success + row removed | TC-004 PASS |
| [22-TC016-uu-tien-test.png](screenshots/22-TC016-uu-tien-test.png) | Input -5 accepted | BUG-PC-009 |
| [24-TC011-canbo-authz.png](screenshots/24-TC011-canbo-authz.png) | canbo redirect /login | BUG-PC-007 |

---

*Bug report generated: 2026-04-21 | QA Automation via Claude Code*
