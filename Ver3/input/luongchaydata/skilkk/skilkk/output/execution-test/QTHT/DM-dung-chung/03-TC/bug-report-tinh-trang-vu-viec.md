# Bug Report — QTHT / Danh mục dùng chung / Tình trạng vụ việc (FR-VIII-04)

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN — Phần mềm Hỗ trợ Pháp lý Doanh nghiệp |
| **Phiên bản** | 1.0 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation (Claude Code) |
| **Ngày** | 2026-04-21 01:25–01:50 UTC+7 |
| **Loại test** | Functional — CRUD Tình trạng vụ việc (Drawer form) |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | [03-TC-tinh-trang-vu-viec.md](../../../../test-cases/QTHT/DM_dung-chung/03-TC-tinh-trang-vu-viec.md), [test-strategy.md](../../../../test-strategy.md) §3 §5 §9 §10 |

---

## Tổng hợp

Phát hiện **3** lỗi trong quá trình test module *Tình trạng vụ việc*. **100% (7/7) test cases bị BLOCKED** bởi BUG-TTVV-001 (Critical).

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 3    | 1        | 1     | 1      | 0     | 0       |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref | Title | Status |
|--------|----------|----------|------|--------|--------|-------|--------|
| BUG-TTVV-001 | **Critical** | P0 | UI/UX + Stability | QTHT / DM / TTVV | TC-TTVV-001..007 | Click [+ Thêm mới] crash Chromium khi mở Drawer — toàn bộ CRUD bị chặn | Open |
| BUG-TTVV-002 | **Major** | P1 | Data | QTHT / DM / TTVV | TC-TTVV-001 / 002 | Bảng danh sách không có cột `MÀU HIỂN THỊ` (`mau_hien_thi`) — không audit được field đặc thù FR-VIII-04 | Open |
| BUG-TTVV-003 | **Medium** | P2 | UI/UX | Auth | N/A (phát hiện phụ) | Account `qtht_tw_4` trả `ERR-AUTH-LOCKED-01` nhưng message hiển thị `"0 phút"` → UX mâu thuẫn | Open |

> **Chú thích Severity (theo test-strategy §10.2):**
> - Critical — chức năng chính không hoạt động (Drawer Thêm mới crash = toàn bộ CRUD bị chặn)
> - Major — chức năng phụ lỗi / logic sai (thiếu cột → missing audit surface)
> - Medium — lỗi UX không ảnh hưởng nghiệp vụ chính

---

## BUG-TTVV-001 — Click nút "+ Thêm mới" làm crash trình duyệt Chromium reproducibly 4/4 lần

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-TTVV-001 |
| **Severity** | Critical |
| **Priority** | P0 |
| **Type** | UI/UX + Stability |
| **Status** | Open |
| **Module** | QTHT — Danh mục dùng chung — Tình trạng vụ việc (và cả Lĩnh vực pháp lý — xem §Comparison) |
| **Thành phần nghi ngờ** | Component Drawer form CRUD (TPL-DM-CRUD) — `src/pages/quan-tri/danh-muc/` + `src/components/DanhMucDrawer*` (hoặc tương tự) |
| **URL** | http://103.172.236.130:3000/quan-tri/danh-muc/TINH_TRANG_VU_VIEC |
| **Trình duyệt** | Chromium headless (Playwright 1208, chrome-headless-shell arm64) |
| **Tài khoản** | admin (QTHT, TW) |
| **TC Reference** | TC-TTVV-001 (primary), kèm block toàn bộ TC-TTVV-002..007 |
| **SRS Reference** | FR-VIII-04, SCR-VIII-01, TPL-DM-CRUD |
| **Assignee** | FE Team |
| **Found by** | QA Automation |

### Mô tả

Sau khi login `admin` + navigate tới **QTHT > Danh mục dùng chung > Tình trạng vụ việc** (bảng 12 records load thành công), **click nút `[+ Thêm mới]`** → Drawer bắt đầu mount (`.ant-drawer-content-wrapper` xuất hiện 1 lần trong 1 lần thử) NHƯNG **browser context bị kill ngay sau đó** với error `Target page, context or browser has been closed`. Lần thử tiếp theo ngay cả `.ant-drawer-content-wrapper` cũng không kịp mount — click trigger → crash ngay. Đã thử **4/4 lần** (có cleanup đầy đủ playwright zombies + fresh browser instance giữa các lần), crash reproducible 100%.

### Các bước tái hiện

1. Login `admin / Test@1234` tại http://103.172.236.130:3000/login
2. Nhập OTP `666666` (bypass)
3. Click sidebar **"Quản trị hệ thống"** → Click **"Danh mục dùng chung"**
4. Click sub-tab **"Tình trạng vụ việc"** → bảng 12 records hiển thị (verify: URL = `/quan-tri/danh-muc/TINH_TRANG_VU_VIEC`, thấy MOI_TAO, CHO_TIEP_NHAN, …)
5. Click nút **`[+ Thêm mới]`** (selector `button.ant-btn-primary:has-text("Thêm mới")`)
6. **Quan sát:** trang crash — Playwright báo `evaluate: Target page, context or browser has been closed`. Browser context không thể recover nếu không `$B stop` + kill `chromium`/`playwright-go` zombies + khởi động lại.

### Kết quả mong đợi

Theo spec SCR-VIII-01 / TPL-DM-CRUD:
- Sau click `[+ Thêm mới]`, Drawer CRUD mở ra với form gồm: Mã, Tên, Mô tả, Thứ tự (bắt buộc, number), Màu hiển thị (optional, HEX), Trạng thái (radio), nút [Hủy] / [Đồng ý]
- Không có side effect lên browser

### Kết quả thực tế

- Browser crash reproducibly (4/4)
- Không mount được form hoặc mount tạm thời rồi kill page
- Error log Playwright:
  ```
  [click] Clicked button.ant-btn-primary:has-text("Thêm mới") → now at http://103.172.236.130:3000/quan-tri/danh-muc/TINH_TRANG_VU_VIEC
  [js] ERROR: evaluate: Target page, context or browser has been closed
  [url] ERROR: No active page. Use "browse goto <url>" first.
  ```

### Bằng chứng

- **Chromium renderer process died** ngay sau click (ko có core dump nổi trên macOS headless, nhưng process bị remove khỏi `ps -ax | grep chromium`)
- **Console errors trước crash (reproduce chain bất kỳ):**
  ```
  [error] Warning: [antd: Notification] `message` is deprecated. Please use `title` instead.
  [error] Failed to load resource: the server responded with a status of 401 (Unauthorized)   ← từ /auth/login thử đầu với qtht_tw_4 locked
  ```
  (Không có log fatal trước crash — crash là hard kill renderer, không JS error thấy được)

- **Screenshots:**
  - ![Danh sách trước khi click](image/00-initial-state.png) — baseline OK
  - ![Full viewport 6 cột bảng](image/02-full-viewport.png) — thấy THỨ TỰ column nhưng KHÔNG có MÀU HIỂN THỊ (→ BUG-TTVV-002)
  - ![Drawer attempt — file empty vì browser crash trước khi save screenshot](image/01-drawer-form.png) (4KB, screenshot của `about:blank` sau crash)

### Tác động (Impact)

- **100% TC CRUD cho Tình trạng vụ việc BLOCKED** (7/7)
- **Nghi ngờ ảnh hưởng TOÀN BỘ 14 DM dùng chung** (reproduce trên "Lĩnh vực pháp lý" → cùng pattern → xem Comparison). Nếu đúng: toàn module QTHT/DM (32 TC Tuần 1 theo test-strategy §12.1) = BLOCKED
- **Chặn release** — không thể release feature QTHT khi user thực không tạo/sửa được DM
- **Regression nghi ngờ:** theo memory `qa_htpldn_dmdc_ct_round2.md` (2026-04-21), round 2 CRUD đã chạy được Drawer với `qtht_tw_4`. Hôm nay cùng ngày, cùng env: crash. → có thể FE deploy mới / account lock / browser version mismatch.

### So sánh (Comparison)

| Thao tác | Tab Lĩnh vực pháp lý | Tab Tình trạng vụ việc |
|----------|---------------------|------------------------|
| Load list | ✅ | ✅ |
| Click [+ Thêm mới] | ❌ CRASH | ❌ CRASH |

→ Crash **không phải** bug specific Tình trạng vụ việc mà là **generic Drawer CRUD component bug**.

### Nguyên nhân nghi ngờ (Root Cause)

Các hypothesis theo thứ tự khả năng:

1. **React infinite render loop** trong Drawer form (vd `useEffect` phụ thuộc vào state object không memoized → stack overflow → renderer crash)
2. **AntD Drawer v5.x + React 18 concurrent mode incompatibility** — một số issue trên AntD GitHub có pattern tương tự (search issue "Drawer crash React 18")
3. **Memory exhaustion khi mount Drawer** — nếu Drawer fetch toàn bộ danh sách cha (vd "Danh mục cha" dropdown preload 10K items), renderer OOM kill
4. **Vite dev HMR race condition** — nếu test env chạy `vite dev` thay vì build prod, HMR có thể inject code sai thời điểm Drawer mount

### Gợi ý sửa (Suggested Fix)

**Cho dev FE:**
1. Reproduce local: mở browser DevTools Memory tab → record heap khi click Thêm mới → tìm leak
2. Wrap Drawer form trong `<ErrorBoundary>` để ít nhất không kill cả page
3. Check network tab: lúc click có API request nào fire không? Nếu có request preload dropdown → limit `size=100` default
4. Build prod + deploy staging → test lại để loại trừ Vite HMR
5. Check AntD version, đối chiếu issue `ant-design/ant-design` về Drawer crash

**Cho QA:**
- Sau khi dev fix, re-test TC-TTVV-001..006 bằng Playwright chain, **ưu tiên TC-005 Edit** để confirm Edit drawer cùng component với Create drawer

---

## BUG-TTVV-002 — Bảng danh sách không render cột `MÀU HIỂN THỊ` (mau_hien_thi)

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-TTVV-002 |
| **Severity** | Major |
| **Priority** | P1 |
| **Type** | Data / UI |
| **Status** | Open |
| **Module** | QTHT / DM / Tình trạng vụ việc |
| **Thành phần** | `columns[]` config của bảng DM Tình trạng vụ việc (không có cột mau_hien_thi) |
| **URL** | http://103.172.236.130:3000/quan-tri/danh-muc/TINH_TRANG_VU_VIEC |
| **Trình duyệt** | Chromium headless 1920×1080 |
| **Tài khoản** | admin (QTHT, TW) |
| **TC Reference** | TC-TTVV-001 (verify #FF0000 displayed with color), TC-TTVV-002 (verify null = default color) |
| **SRS Reference** | FR-VIII-04 (field `mau_hien_thi` — text, optional, HEX) |
| **Assignee** | FE Team |

### Mô tả

Bảng danh sách "Tình trạng vụ việc" chỉ render 6 cột: `MÃ | TÊN | MÔ TẢ | THỨ TỰ | TRẠNG THÁI | HÀNH ĐỘNG`. Thiếu cột **`MÀU HIỂN THỊ`** — trong khi spec FR-VIII-04 định nghĩa `mau_hien_thi` là field đặc thù của DM này (cùng với `thu_tu`). Thiếu cột → QA/user không thể verify giá trị HEX đã lưu có đúng, không thấy được màu preview trực quan trên danh sách.

### Các bước tái hiện

1. Login admin → QTHT > DM dùng chung > Tình trạng vụ việc
2. Chụp full viewport 1920×1080 → quan sát bảng
3. Chạy JS eval để lấy headers:
   ```js
   Array.from(document.querySelectorAll('.ant-table-thead th')).map(h => h.textContent.trim())
   ```
4. **Quan sát:** kết quả `["Mã","Tên","Mô tả","Thứ tự","Trạng thái","Hành động"]` — 6 headers, không có "Màu hiển thị"

### Kết quả mong đợi

Bảng hiển thị 7 cột: `Mã | Tên | Mô tả | Thứ tự | Màu hiển thị | Trạng thái | Hành động`.
Cột "Màu hiển thị" render:
- Swatch màu (hình vuông) với background = giá trị `mau_hien_thi`
- Kèm text HEX bên cạnh (vd `#FF0000`)
- Nếu `mau_hien_thi = null` → hiển thị `-` hoặc placeholder "(mặc định)"

### Kết quả thực tế

Chỉ 6 cột. Không có surface để audit `mau_hien_thi`.

### Bằng chứng

- ![Full viewport bảng — 6 cột](image/02-full-viewport.png)
- JS eval output: `["Mã","Tên","Mô tả","Thứ tự","Trạng thái","Hành động"]`

### Tác động

- QA không verify được **TC-TTVV-001** (HEX hợp lệ #FF0000 → kỳ vọng "Trạng thái hiển thị với màu đỏ (#FF0000) trên giao diện"): không có swatch nào để xác nhận
- QA không verify được **TC-TTVV-002** (không nhập màu → kỳ vọng "Hệ thống hiển thị trạng thái với màu mặc định"): không thấy default color
- User sau deploy không biết DM có màu gì nếu không mở Drawer từng record → UX kém

### Gợi ý sửa

Thêm cột `mau_hien_thi` vào column config của bảng khi `loai_danh_muc === "TINH_TRANG_VU_VIEC"`:

```tsx
columns.push({
  title: 'Màu hiển thị',
  dataIndex: 'mau_hien_thi',
  key: 'mau_hien_thi',
  render: (val) => val
    ? <span style={{display:'flex',alignItems:'center',gap:8}}>
        <span style={{background:val,width:16,height:16,borderRadius:2,border:'1px solid #ddd'}}/>
        <code>{val}</code>
      </span>
    : <span style={{color:'#999'}}>—</span>
});
```

---

## BUG-TTVV-003 — Account lock message hiển thị "0 phút" mâu thuẫn

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-TTVV-003 |
| **Severity** | Medium |
| **Priority** | P2 |
| **Type** | UI/UX |
| **Status** | Open |
| **Module** | Auth |
| **Thành phần** | Login API response shape / lock countdown service |
| **URL** | POST /api/v1/auth/login |
| **Tài khoản** | qtht_tw_4 (QTHT, TW) |
| **Assignee** | BE Team (ưu tiên) / FE Team |

### Mô tả

Khi login `qtht_tw_4 / Test@1234`, API trả:
```json
{
  "success": false,
  "error": {
    "code": "ERR-AUTH-LOCKED-01",
    "message": "Tài khoản tạm khóa. Vui lòng thử lại sau 0 phút.",
    "timestamp":"2026-04-20T18:38:37.631Z",
    "requestId":"edff2b89-523f-4c54-a3e6-256bcff17f68"
  }
}
```

Message nói **"thử lại sau 0 phút"** nhưng tài khoản **vẫn bị khóa** (try lại ngay vẫn 401). Mâu thuẫn: nếu "0 phút" thì lẽ ra unlock ngay rồi. Hai khả năng:
1. BE tính remaining duration sai (floor về 0 dù thực tế còn ~1 phút)
2. FE nhận `ttl_seconds` nhưng convert sang phút bằng `Math.floor(ttl/60)` → 30s hiển thị 0

### Các bước tái hiện

1. Spam 5 lần login sai `qtht_tw_4` trước đó (để trigger lock) — đã xảy ra ở session trước
2. Sau đó login lại với password đúng → `ERR-AUTH-LOCKED-01` + "0 phút"
3. Đợi vài giây, retry → vẫn LOCK
4. Reproduce: `curl -X POST http://103.172.236.130:3000/api/v1/auth/login -H "Content-Type: application/json" -d '{"username":"qtht_tw_4","password":"Test@1234"}'`

### Kết quả mong đợi

- Nếu còn remaining > 0 → hiển thị số phút/giây thực tế (vd "Vui lòng thử lại sau 1 phút 23 giây")
- Nếu remaining = 0 → unlock account, login thành công

### Kết quả thực tế

Message nói 0 phút nhưng account vẫn locked. User confuse "0 phút nhưng sao không vào được?".

### Gợi ý sửa

**BE:**
- Dùng `Math.ceil(ttl_seconds / 60)` thay `Math.floor` để min 1 phút khi còn remaining
- Hoặc return `remaining_seconds` thẳng để FE format smart

**FE:**
- Format smart: `remaining < 60 ? "${remaining} giây" : "${Math.ceil(remaining/60)} phút"`

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` bypass tạm |
| MailHog (OTP inbox) | http://103.172.236.130:8025 (fallback) |
| API base | http://103.172.236.130:3000/api/v1 |
| Frontend | React 18 + Vite (dev) + Ant Design 5.x |
| Xác thực | JWT + OTP (bypass 666666 active) |
| Platform | macOS 24.5.0 (Darwin arm64), Chromium headless 1208 (Playwright) |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Dùng cho bug nào |
|---------------|---------|-----|------------------|
| admin | QTHT | TW | BUG-TTVV-001, BUG-TTVV-002 |
| qtht_tw_4 | QTHT | TW | BUG-TTVV-003 (account locked) |

### C — Danh mục ảnh chụp

| File | Mô tả | Dùng cho bug |
|------|-------|--------------|
| [image/00-initial-state.png](image/00-initial-state.png) | Danh sách 12 records TINH_TRANG_VU_VIEC — baseline trước test | BUG-TTVV-001, BUG-TTVV-002 |
| [image/02-full-viewport.png](image/02-full-viewport.png) | Full viewport 1920×1080 — 6 cột bảng, thiếu MÀU HIỂN THỊ | BUG-TTVV-002 |
| [image/01-drawer-form.png](image/01-drawer-form.png) | Screenshot attempt sau click [+ Thêm mới] — file ~4KB (browser đã crash) | BUG-TTVV-001 (evidence gián tiếp) |

### D — Env diagnostic

Log Playwright chain attempt 4 (cuối cùng):
```
[click] Clicked ul.side-tabs li.tab-item:has-text("Tình trạng vụ việc") → now at /quan-tri/danh-muc/TINH_TRANG_VU_VIEC
[js] OK (sleep 3000ms)
[click] Clicked button.ant-btn-primary:has-text("Thêm mới") → now at /quan-tri/danh-muc/TINH_TRANG_VU_VIEC
[js] ERROR: evaluate: Target page, context or browser has been closed
[url] ERROR: No active page.
[screenshot] ERROR: No active page.
```

---

*Bug report generated: 2026-04-21 01:50 UTC+7 | QA Automation via Claude Code*
