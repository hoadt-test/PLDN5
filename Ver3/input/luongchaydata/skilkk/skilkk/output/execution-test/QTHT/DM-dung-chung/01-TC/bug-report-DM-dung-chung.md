# Bug Report — QTHT / Danh mục dùng chung

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | Phần mềm Hỗ trợ Pháp lý Doanh nghiệp (PM HTPLDN) |
| **Phiên bản** | 1.0 |
| **Môi trường** | http://103.172.236.130:3000/ |
| **Người test** | QA Automation via Claude Code |
| **Ngày** | 21:55 21:55:00 [2026-04-20] |
| **Loại test** | Functional (UI) — Report-only (no fix) |
| **Round** | Round 1 |
| **Tài liệu tham chiếu** | [test-execution-report.md](test-case-execution-report.md), [00-test-plan-overview.md](../../../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md), [test-strategy.md](../../../test-strategy.md) |

---

## Tổng hợp

Phát hiện **3** lỗi trong quá trình test module Quản trị hệ thống → Danh mục dùng chung (SCR-VIII-01). Chỉ 6/47 test cases chạy được do browse environment instability — xem [test-case-execution-report.md §5](test-case-execution-report.md#5-blocked--not-run--lý-do).

> **Update 2026-04-21 sau dev feedback:**
> - BUG-DM-001 → **Closed "Not a bug"**: lỗi QA test plan tự suy luận "KHÔNG áp dụng BR-DATA-06 cho SCR-VIII-01" trái với SRS §3977 (áp dụng "Toàn bộ CRUD list"). Xem [Dev Feedback Resolution](#dev-feedback-resolution---bug-dm-001) dưới.
> - BUG-DM-003 → **Reclassified**: không phải product bug, move sang QA/DevOps tracker (test harness issue).
> - **Bug thật còn lại: 1** (BUG-DM-002 — Antd deprecations, Minor).

| Tổng ban đầu | Critical | Major | Medium | Minor | Trivial | Sau triage |
|--------------|----------|-------|--------|-------|---------|-----------|
| 3            | 0        | 1     | 0      | 2     | 0       | **1 product bug** (BUG-DM-002 Minor) + 1 test-harness ticket (BUG-DM-003) + 1 closed (BUG-DM-001) |

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref | Title | Status |
|--------|----------|----------|------|--------|--------|-------|--------|
| ~~BUG-DM-001~~ | ~~Major~~ | ~~P1~~ | ~~UI/UX~~ | QTHT / DM dùng chung | SCR-VIII-01 | ~~Nút [Xuất Excel] deviation~~ → **Closed 2026-04-21: NOT A BUG** (lỗi QA test plan, xem Dev Feedback Resolution dưới) | **Closed** |
| BUG-DM-002 | Minor | P3 | UI/UX (dev console) | QTHT / DM dùng chung | Console warning | Antd deprecated API: `Drawer.width`, `Notification.message`, `Spin.tip` | Open |
| BUG-DM-003 | Minor | P4 | Infrastructure (test harness) | Harness / browse | — | Login flow khiến playwright chromium crash reproducibly → blocker cho automation test | Open (moved to QA/DevOps tracker — not product bug) |

> **Chú thích Type:** `UI/UX` — giao diện, hiển thị, tương tác
> **Chú thích Severity:**
> - `Major` — tính năng quan trọng lỗi nhưng có workaround
> - `Minor` — lỗi nhỏ, không ảnh hưởng nghiệp vụ
> **Chú thích Priority:**
> - `P1` — fix trong sprint hiện tại
> - `P3` — fix khi có thời gian
> - `P4` — backlog

---

## ~~BUG-DM-001~~ — Toolbar Danh mục dùng chung hiện nút [Xuất Excel] ~~trái với SRS~~

> 🔒 **CLOSED 2026-04-21 — NOT A BUG** (lỗi QA test plan, không phải code bug). Xem [Dev Feedback Resolution](#dev-feedback-resolution---bug-dm-001) cuối section này.

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-DM-001 |
| **Severity** | ~~Major~~ → **N/A (closed)** |
| **Priority** | ~~P1~~ → **N/A (closed)** |
| **Type** | ~~UI/UX (SRS deviation)~~ → **QA process error** (test plan inference) |
| **Status** | **Closed — Not a bug** (resolved 2026-04-21) |
| **Module** | Quản trị hệ thống → Danh mục dùng chung |
| **Thành phần** | Toolbar trang Danh mục — component/trang dashboard `SCR-VIII-01` (FE) |
| **URL** | http://103.172.236.130:3000/quan-tri/danh-muc/LINH_VUC_PL (và các tab loai_danh_muc khác) |
| **Trình duyệt** | Chromium headless (via gstack browse), kích thước 1280x720 |
| **Tài khoản** | qtht_tw_4 (QTHT, TW) |
| **TC Reference** | Observation OBS-001 (không có TC cụ thể — đây là deviation phát hiện qua visual QA TC-033/TC-037) |
| **SRS Reference** | SCR-VIII-01 — mục "KHÔNG có: Import/Export trên UI" ([00-test-plan-overview.md §2.4 UI Layout](../../../test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md)) |
| **Assignee** | FE Team / Product Owner |
| **Found by** | QA Automation (Claude Code) |

### Mô tả

Trang danh sách Danh mục dùng chung (SCR-VIII-01) hiển thị nút **[↓ Xuất Excel]** trên toolbar bên trái nút [+ Thêm mới]. Tuy nhiên, tài liệu SRS/test-plan quy định rõ: "**KHÔNG có**: Import/Export trên UI". Đây là deviation cần xác minh với BA/PO.

### Các bước tái hiện

1. Login với tài khoản QTHT (qtht_tw_4 / Test@1234, OTP 666666)
2. Truy cập menu **Quản trị hệ thống > Danh mục dùng chung** (URL sẽ tự về `/quan-tri/danh-muc/LINH_VUC_PL`)
3. Quan sát toolbar phía trên bảng danh sách — bên cạnh ô tìm kiếm và nút [Tìm kiếm]
4. [Quan sát: nút **"↓ Xuất Excel"** hiện rõ trên toolbar, bên trái nút "+ Thêm mới"]

### Kết quả mong đợi

- Theo SRS SCR-VIII-01 UI Layout (trong 00-test-plan-overview.md §2.4): toolbar chỉ có **Breadcrumb + nút [+ Thêm mới]**
- KHÔNG có nút Import hoặc Export nào trên UI module này
- BR-DATA-06 ("Mọi danh sách có xuất Excel. Max 10,000 rows/file") được SRS **loại trừ** áp dụng cho SCR-VIII-01 (spec test plan §2.1 ghi rõ: "BR-DATA-06 — KHÔNG áp dụng cho SCR-VIII-01")

### Kết quả thực tế

- Nút **[↓ Xuất Excel]** hiện hữu trên toolbar trang Danh mục dùng chung, cả trên tab `Lĩnh vực pháp lý` và nhiều khả năng áp dụng cho cả 14 tab còn lại
- Chưa verify được chức năng Export thực sự hoạt động như thế nào vì không click được (browse crash blocker — xem BUG-DM-003)

### Bằng chứng

Ảnh chụp:

![BUG-DM-001 — Nút Xuất Excel hiện trên toolbar SCR-VIII-01](screenshots/01-dm-list-initial.png)

Vị trí nút: hàng toolbar thứ 2 (trên đầu bảng danh sách), dãy bên phải sau ô search và trước nút `+ Thêm mới`. Nút có icon download (↓) và text "Xuất Excel".

### Tác động (Impact)

- **Functionality drift khỏi spec:** Nếu SRS là nguồn đúng → feature thừa, cần gỡ. Nếu business thực sự cần Export → cần update SRS + test plan + bổ sung TC cho Export.
- **Test coverage gap:** Hiện test plan KHÔNG có TC cho chức năng Export → nếu giữ nút, module này thiếu test:
  - Happy: Export → download file .xlsx, verify cột/rows đúng
  - BR-DATA-06: Max 10,000 rows/file (nếu áp dụng)
  - Permission: role nào được export (SRS hiện không quy định cho SCR-VIII-01)
  - Edge: Export khi search filter active → chỉ export rows matching?
  - Security: Có thể bypass URL trực tiếp để export data ngoài scope đơn vị?
- **Data leak risk (nếu permission không đúng):** Nếu Export không check role, CB_NV có thể dùng UI khác để lộ data QTHT quản lý.

### So sánh (Comparison)

| Role | Button visible | Export hoạt động? | Export có bị permission check? |
|------|---------------|-------------------|-------------------------------|
| qtht_tw_4 (QTHT TW) | ✅ Hiện | ❓ Chưa verify (browse crash) | ❓ Chưa verify |
| canbo_tw_4 (CB_NV TW) | ❓ Chưa verify | ❓ Chưa verify | ❓ Chưa verify |

(Cần re-test sau khi BUG-DM-003 được fix)

### Nguyên nhân nghi ngờ (Root Cause)

1 trong 3 kịch bản:
1. **Dev implement dư feature** — FE team thêm Export button copy-paste từ template module khác (nhiều module có Export), không check SRS đặc thù SCR-VIII-01
2. **SRS outdated** — BA đã đổi ý sau khi viết SRS gốc, thêm Export nhưng chưa update SRS/test-plan
3. **FE common component** — component Table wrapper toàn app tự động render Export, không có flag tắt

### Gợi ý sửa (Suggested Fix)

**Bước 1 — Xác minh với BA/PO** về đúng/sai:
- Nếu đúng spec (KHÔNG Export): gỡ button khỏi toolbar SCR-VIII-01. Kiểm tra component render table: nếu dùng common component, thêm prop `showExport={false}` cho SCR-VIII-01.
- Nếu sai spec (cần Export): update SRS + test-plan + thêm TC Export cho module này (≥5 TC: happy/permission/boundary 10k rows/security/filter-aware).

**Bước 2 — Fix permission + audit (nếu giữ Export):**
```diff
  // FE: SCR-VIII-01 toolbar component
- showExport={true}  // remove if spec says NO
+ showExport={userCan('export', 'DANH_MUC')}  // respect permission matrix
```

Backend: endpoint `/api/v1/danh-muc/export` (nếu có) phải check role QTHT + audit log entry `hanh_dong='EXPORT'`.

### Dev Feedback Resolution — BUG-DM-001

**Ngày resolve:** 2026-04-21
**Trạng thái:** **Closed — Not a bug (QA test plan inference error)**

**Dev feedback (2026-04-21):**
> Verify codebase (DanhMucTable.tsx, package.json, SRS):
> - Code DanhMucTable.tsx:157-164 có button [Xuất Excel] thật
> - BR-DATA-06 (srs-v3.md:3975/3977) quy định "Mọi danh sách có xuất Excel" áp dụng cho **toàn bộ CRUD list**
> - Các module FR-II/III/IV/V.II/XI và SCR-VIII-10 đều có Export — đây là pattern chuẩn
> - Dev làm **đúng** quy tắc chung. Bug report chỉ căn cứ §2.4 test plan, bỏ qua BR-DATA-06.

**QA verify (2026-04-21):**

| Nguồn | Content | Kết luận |
|-------|---------|----------|
| [srs-v3.md:3977](../../../../input/srs-v3/srs-v3.md) | `BR-DATA-06: Export Excel — Mọi danh sách có tính năng xuất Excel... Áp dụng: Toàn bộ CRUD list. Ngoại lệ: Báo cáo nhóm IX có xuất Word` | **Toàn bộ CRUD list** bao gồm SCR-VIII-01. Ngoại lệ duy nhất là nhóm IX. |
| [srs-fr-10-quan-tri.md:1210-1236](../../../../input/srs-v3/srs-fr-10-quan-tri.md) | SCR-VIII-01 UI Layout liệt kê 16 components, không có Export button | UX spec là visual spec, **không exhaustive về feature**. Absence ≠ không có. |
| Sibling modules | [SCR-VIII-10 Nhật ký](../../../../output/test-cases/QTHT/Nhat-ky-he-thong/00-test-plan-overview.md) + [SCR-VIII-03 Tài khoản](../../../../output/test-cases/QTHT/Tai-khoan-phan-quyen/02-TC-quan-ly-tai-khoan.md) + [Hỏi đáp](../../../../output/test-cases/hoi-dap/00-test-plan-overview.md) | **ĐỀU có Export** — confirm pattern chuẩn |

**Root cause (QA side):**

[Test plan overview line 48 + 78](../../../../output/test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) của QA viết:
- Line 48: `BR-DATA-06 (KHÔNG áp dụng cho SCR-VIII-01)` — annotation **không có trong SRS**
- Line 78: `**KHÔNG có**: Import/Export trên UI` — infer từ SCR-VIII-01 UI spec thiếu component

**3 anti-pattern dẫn đến bug sai:**

1. **Absence-of-evidence inference:** UX spec SCR-VIII-01 list 16 components không có Export → kết luận "không có Export". Nhưng UX spec chỉ list visual, không exhaustive về feature.
2. **Tự thêm ngoại lệ không có SRS:** Viết "KHÔNG áp dụng cho SCR-VIII-01" cho BR-DATA-06 mà không quote SRS line backup.
3. **Skip sibling-check:** Không so với Nhat-ky/Tai-khoan/Hỏi-đáp (đều có Export) → nếu check sẽ thấy DM_dung-chung là outlier.

**Actions taken 2026-04-21:**

1. ✅ Fix test plan [QTHT/DM_dung-chung/00-test-plan-overview.md](../../../../output/test-cases/QTHT/DM_dung-chung/00-test-plan-overview.md) line 48 + 78 (BR-DATA-06 áp dụng + thêm [Xuất Excel] vào UI Layout)
2. ✅ Update file chiến lược (module-agnostic):
   - [test-strategy.md §4.4](../../../../output/test-strategy.md) — thêm nguyên tắc cross-cutting BR
   - [scaling-test-strategy.md §4.1 Bước 3](../../../../output/scaling-test-strategy.md) — thêm sub-step grep SRS + sibling + BA sign-off
3. ✅ Tạo [template/test-plan-overview-template.md](../../../../output/template/test-plan-overview-template.md) cho module mới
4. ✅ [audit-findings-2026-04-21.md](audit-findings-2026-04-21.md) — audit 5 test plan hiện có (cạnh file này)
5. ☐ Pending: bổ sung 5 TC Export vào [01-TC-TPL-CRUD-chung.md](../../../test-cases/QTHT/DM_dung-chung/01-TC-TPL-CRUD-chung.md) (happy / permission / 10k boundary / filter-aware / security)

---

## BUG-DM-002 — Antd deprecated API warnings trên dev console

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-DM-002 |
| **Severity** | Minor |
| **Priority** | P3 |
| **Type** | UI/UX (technical debt) |
| **Status** | Open |
| **Module** | App-wide (detected ở trang Danh mục) |
| **Thành phần** | Components dùng Antd Drawer, Notification, Spin |
| **URL** | http://103.172.236.130:3000/quan-tri/danh-muc/LINH_VUC_PL (và nhiều trang khác app) |
| **Trình duyệt** | Chromium headless |
| **Tài khoản** | qtht_tw_4 |
| **TC Reference** | — (phát hiện qua `$B console --errors`) |
| **SRS Reference** | — (technical debt, không liên quan functional req) |
| **Assignee** | FE Team |
| **Found by** | QA Automation |

### Mô tả

Console của browser (dev mode) phát 3 warnings liên quan Antd 5.x deprecated props. Không block user nhưng là nợ kỹ thuật, cần cleanup.

### Các bước tái hiện

1. Mở DevTools → Console tab
2. Login + truy cập trang Danh mục (hoặc trang login)
3. Quan sát warnings in ra

### Kết quả mong đợi

Console không có deprecation warnings.

### Kết quả thực tế

Các warnings sau xuất hiện:
```
[antd: Drawer] `width` is deprecated. Please use `size` instead.
[antd: Notification] `message` is deprecated. Please use `title` instead.
[antd: Spin] `tip` is deprecated. Please use `description` instead.
```

### Bằng chứng

Output từ `$B console --errors` khi truy cập trang:

```
[2026-04-20T14:25:17.587Z] [error] Warning: [antd: Drawer] `width` is deprecated. Please use `size` instead.
[2026-04-20T14:32:36.353Z] [error] Warning: [antd: Notification] `message` is deprecated. Please use `title` instead.
[2026-04-20T14:32:45.013Z] [error] Warning: [antd: Spin] `tip` is deprecated. Please use `description` instead.
```

### Tác động

- Không ảnh hưởng user thực tế.
- Tăng noise trong console dev, khó phát hiện lỗi thật.
- Khi upgrade Antd lên version major tiếp theo, các props deprecated có thể bị xóa → runtime error.

### Gợi ý sửa

Tìm và thay thế các chỗ dùng:
```diff
- <Drawer width={520} />
+ <Drawer size="default" />  // hoặc specific size
- notification.info({ message: '...' })
+ notification.info({ title: '...' })
- <Spin tip="Đang tải..." />
+ <Spin description="Đang tải..." />
```

Global grep trong source:
```bash
grep -rn "Drawer.*width=" src/
grep -rn "notification\.\(info\|success\|error\|warning\).*message:" src/
grep -rn "Spin.*tip=" src/
```

---

## BUG-DM-003 — Browse automation crash reproducibly sau click login submit

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-DM-003 |
| **Severity** | Minor (infrastructure — không ảnh hưởng end-user) |
| **Priority** | P4 |
| **Type** | Test harness / Infrastructure |
| **Status** | Open |
| **Module** | gstack browse + app HTPLDN login flow |
| **Thành phần** | Server response `POST /api/v1/auth/login` + Playwright chromium |
| **URL** | http://103.172.236.130:3000/login |
| **Trình duyệt** | Playwright Chromium (headless + headed đều crash) — thông qua gstack browse binary |
| **Tài khoản** | Reproducible với cả `qtht_tw_4` và `canbo_tw_4` (tested) |
| **TC Reference** | Blocker cho TC-003..047 (xem test-execution-report §5) |
| **SRS Reference** | — (test infrastructure) |
| **Assignee** | Team gstack / DevOps (tái hiện root cause) |
| **Found by** | QA Automation |

### Mô tả

Sau khi click nút **[Đăng nhập]** trên trang login, Playwright browser crash ("Target page, context or browser has been closed") với xác suất ~80% trong session hiện tại. Lần login đầu tiên thường work (cold start), nhưng các login retry sau crash liên tiếp.

### Các bước tái hiện

1. `pkill -9 -f chromium|playwright|browse-server`, sleep 10s
2. `$B chain < login.json` với login.json chứa pattern chuẩn R3.1 từ CLAUDE.md
3. Lần 1 — chain chạy được, verify UI OK
4. Lần 2+ (bash invocation mới) — crash:
   - `[browse] The operation timed out.` trước cả khi chain chạy, HOẶC
   - `click button[type="submit"]` OK, nhưng ngay sau: `wait input[inputmode="numeric"]` báo **"Target page, context or browser has been closed"**

### Kết quả mong đợi

Login chain chạy consistent ≥95% lần, không crash.

### Kết quả thực tế

- Lần đầu chain thành công ~30%
- Các lần sau trong cùng session (bash exit, new server) → crash ~80%
- Đã thử đầy đủ Rule 6 cleanup + Rule 7 retry (max 1) + Rule 9 phân loại diagnostic
- Error loại: "Target page, context or browser has been closed" → theo Rule 9 bảng phân loại = REAL CRASH
- Screenshot + HTML snapshot cho thấy browser bị destabilize, page state lost → reset về about:blank

### Bằng chứng

Log từ chain execution (sample):
```
[click] Clicked button[type="submit"] → now at http://103.172.236.130:3000/login
[wait] ERROR: for: Target page, context or browser has been closed
Call log:
  - waiting for locator('input[inputmode="numeric"][maxlength="1"]') to be visible
[type] ERROR: No active page. Use "browse goto <url>" first.
```

Với user `canbo_tw_4`, login submit không crash nhưng type OTP crash:
```
Typed 6 characters
[browse] Starting server...   ← server restart = browser chết
about:blank
```

### Tác động

- **Block 41/47 test cases** trong session này (xem [test-case-execution-report.md](test-case-execution-report.md))
- Time wasted: ~30 phút cố gắng retry + cleanup
- Module Danh mục dùng chung không được test full CRUD/search/permission/edge — phải test bổ sung round sau hoặc manual
- Blocker tương tự có thể xuất hiện với module khác cùng login pattern

### Nguyên nhân nghi ngờ (Root Cause)

Giả thuyết ưu tiên:
1. **App response `/api/v1/auth/login` hoặc `/api/v1/auth/verify-otp` có payload bất thường** (chunked encoding sai, header conflict với CORS/websocket, response body quá to lần đầu) → playwright chromium receiver crash
2. **Vite HMR websocket** reconnect sau navigation gây race với playwright CDP
3. **Chrome profile `~/.gstack/chromium-profile` bị corrupted** sau nhiều lần kill bất thường → cần rebuild profile

Giả thuyết phụ:
- Memory leak trong playwright-go bridge (theo CLAUDE.md Rule 6 đã note case 10 zombie leak)

### Gợi ý sửa (test harness)

**Bước 1 — Diagnostic:**
- Chạy browse với `--verbose` / enable playwright `PWDEBUG=1` để có trace chi tiết moment crash
- Capture network log của login flow từ browser native Chrome DevTools + so với playwright → có khác biệt?
- Check `curl -v http://.../api/v1/auth/login` response headers — có transfer-encoding lạ không?

**Bước 2 — Workaround ngắn hạn:**
- Test manual UI trên real Chrome cho module này, không dùng automation
- Hoặc dùng browser khác (firefox) với playwright

**Bước 3 — Fix:**
- Nếu do app response: escalate dev check CORS/chunked headers
- Nếu do browse profile: rebuild chromium-profile, test lại
- Nếu do playwright-go: upgrade playwright binary

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | http://103.172.236.130:3000/ |
| OTP login | `666666` (bypass tạm active) |
| MailHog (OTP fallback) | http://103.172.236.130:8025 |
| API base | http://103.172.236.130:3000/api |
| Frontend | React + Vite dev mode + Ant Design 5.x |
| Xác thực | JWT + OTP (bypass `666666`) |
| Đường dẫn source | (không có — chỉ test black-box UI) |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Dùng cho bug nào |
|---------------|---------|-----|------------------|
| qtht_tw_4 | QTHT | TW | BUG-DM-001, BUG-DM-002, BUG-DM-003 |
| canbo_tw_4 | CB_NV | TW | BUG-DM-003 (reproduce) |

### C — Danh mục ảnh chụp

| File | Mô tả | Dùng cho bug |
|------|-------|--------------|
| [screenshots/01-dm-list-initial.png](screenshots/01-dm-list-initial.png) | Trang Danh mục dùng chung full UI — QTHT_TW login | BUG-DM-001 |
| [screenshots/canbo-otp.png](screenshots/canbo-otp.png) | Trang OTP input 6 ô khi login canbo_tw_4 | BUG-DM-003 context |
| [screenshots/post-submit-canbo.png](screenshots/post-submit-canbo.png) | Post-submit login canbo_tw_4 → OTP page render OK | BUG-DM-003 context |
| [screenshots/direct-access-dm.png](screenshots/direct-access-dm.png) | Truy cập thẳng URL `/quan-tri/danh-muc/LINH_VUC_PL` khi chưa auth → redirect `/login` | Auth guard verify (phụ) |

---

*Bug report generated: 2026-04-20 21:55 (UTC+7) | QA Automation via Claude Code*
