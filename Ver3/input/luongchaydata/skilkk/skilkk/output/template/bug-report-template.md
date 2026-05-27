# Bug Report — [TÊN MODULE]

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | [TÊN DỰ ÁN] |
| **Phiên bản** | [1.0] |
| **Môi trường** | [URL test] |
| **Người test** | [QA name / QA Automation] |
| **Ngày** | hh::mm::ss[YYYY-MM-DD] |
| **Loại test** | [Smoke / Functional / Regression / Permission / ...] |
| **Round** | [Round N] |
| **Tài liệu tham chiếu** | [link test-strategy / test cases] |

---

## Tổng hợp

Phát hiện **[N]** lỗi có SRS reference cụ thể trong quá trình test [module/phase].

> **Rule log bug (feedback 2026-04-23):** Bug chỉ log khi có SRS reference cụ thể (`FR-X`, `BR-X`, `SCR-X row Y`, `§Error Handling EN`, `Inputs row N`). Quan sát không map được clause SRS → ghi ở section `## Observations — ngoài SRS (không log bug)` cuối file, không tính vào severity count. Xem memory `feedback_bug_must_have_srs_ref`.

### Severity breakdown

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| N    | 0        | 0     | 0      | 0     | 0       |

### Test result breakdown theo Type (để tổng hợp multi-module)

> **Lưu ý:** Copy dữ liệu từ Section 1 của functional-test-report. Bảng này dùng để rollup multi-module report. Module CRUD thuần → đủ 4 row chính. Module có SM → thêm row `Workflow`. Module phân quyền → thêm row `Authorization`.
>
> **Cột `BLOCKED`** dùng khi có TC bị chặn do bug upstream / dependency / thiếu test data. Pass Rate = PASS / TC count (PARTIAL/FAIL/BLOCKED đều không tính PASS).

| Type | Mô tả | TC count | PASS | PARTIAL | FAIL | BLOCKED | **Pass Rate** |
|------|-------|----------|------|---------|------|---------|---------------|
| **Happy** | Luồng chính — seed fixture + CRUD thành công | N | 0 | 0 | 0 | 0 | **0%** |
| **Negative** | Validate input sai (required, duplicate, format) | N | 0 | 0 | 0 | 0 | **0%** |
| **Validation** | Business rule runtime (auto-suggest, auto-calc) | N | 0 | 0 | 0 | 0 | **0%** |
| **Workflow** | State transition (nếu module có SM) | N | 0 | 0 | 0 | 0 | **0%** |
| **Authorization** | Permission matrix (role × action × scope) | N | 0 | 0 | 0 | 0 | **0%** |
| **Edge / Guard** | Boundary value / business rule block | N | 0 | 0 | 0 | 0 | **0%** |
| **Integration** | Cross-module data link | N | 0 | 0 | 0 | 0 | **0%** |
| **Total** | | **N** | **0** | **0** | **0** | **0** | **0%** |

→ **Happy-path Pass Rate = X/N** — chỉ số chính cho rollup report multi-module.

## Bug Summary Table

| Bug ID | Severity | Priority | Type | Module | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|--------|-------------------|-------|--------|
| BUG-XXX-001 | Critical | P0 | Permission | [Module] | TC-XX | `FR-X.Y-NN §Processing Bước N` / `BR-XYZ-NN` | [Tóm tắt 1 dòng] | Open |
| BUG-XXX-002 | Major | P1 | Negative | [Module] | TC-XX | `SCR-X.Y-NN Thành phần row N` | [Tóm tắt 1 dòng] | Open |

> **Chú thích Type:**
> - `Happy` — luồng chính thành công (input hợp lệ, thao tác đúng)
> - `Negative` — input/thao tác sai (sai format, thiếu field, vượt giới hạn)
> - `Edge` — giá trị biên (min/max, boundary, giá trị đặc biệt)
> - `Workflow` — chuyển trạng thái (state machine transition)
> - `Permission` — phân quyền (role × action × data scope)
> - `Data` — toàn vẹn dữ liệu (soft delete, sync, duplicate)
> - `UI/UX` — giao diện, hiển thị, tương tác
> - `Performance` — thời gian phản hồi, tải trang

> **Chú thích Severity:**
> - `Critical` — hệ thống/tính năng chính không dùng được, lộ dữ liệu, sai nghiệp vụ nghiêm trọng
> - `Major` — tính năng quan trọng lỗi nhưng có workaround
> - `Medium` — tính năng phụ lỗi, không block nghiệp vụ chính
> - `Minor` — lỗi nhỏ, không ảnh hưởng nghiệp vụ
> - `Trivial` — lỗi hiển thị, typo, cảnh báo deprecated

> **Chú thích Priority:**
> - `P0` — phải fix ngay (block release)
> - `P1` — fix trong sprint hiện tại
> - `P2` — fix trong 2-3 sprint tới
> - `P3` — fix khi có thời gian
> - `P4` — backlog

---

## BUG-XXX-001 — [Tiêu đề ngắn gọn, mô tả rõ hiện tượng]

| Trường | Chi tiết |
|--------|----------|
| **Bug ID** | BUG-XXX-001 |
| **Severity** | Critical |
| **Priority** | P0 |
| **Type** | Permission |
| **Status** | Open |
| **Module** | [Tên module] |
| **Thành phần** | [File/class/component liên quan, ví dụ: `src/pages/login/index.tsx`] |
| **URL** | [URL cụ thể nơi gặp lỗi] |
| **Trình duyệt** | [Chrome 120 / Chromium 146 (headless) / ...] |
| **Tài khoản** | [username (role, cấp)] |
| **TC Reference** | [Mã test case, ví dụ: DN-014] |
| **SRS Reference** | **BẮT BUỘC** — trỏ đến mục cụ thể trong SRS, vd: `srs-fr-07-doanh-nghiep.md §2 FR-V.III-01 §Processing Thêm mới Bước 5` + `BR-CALC-05` / `SCR-V.III-02 Thành phần row 9` / `FR-V.III-01 §Error Handling E3 WRN-DN-01` / `Inputs row N`. Không có ref SRS → **không log bug**, chuyển sang section §Observations. |
| **Assignee** | [Backend Team / FE Team / ...] |
| **Found by** | [Tên QA / Automation] |

### Mô tả

[Mô tả ngắn gọn hiện tượng lỗi — 1-3 câu. Tránh diễn giải dài dòng. Nêu rõ **ai làm gì, ở đâu, ra sao**.]

### Các bước tái hiện

1. [Bước 1 — cụ thể, có thể làm theo ngay]
2. [Bước 2]
3. [Bước 3]
4. [Quan sát: ...]

### Kết quả mong đợi

- [Hệ thống phải làm gì — theo SRS/Spec/BR nào]
- [Có thể list nhiều expected behavior]

### Kết quả thực tế

- [Hệ thống thực sự làm gì — mô tả chính xác]
- [Trích lỗi console / API response nếu có]

### Bằng chứng

- [API response, log, error message nếu có:]
  ```json
  {
    "success": false,
    "error": {...}
  }
  ```
- Ảnh chụp:

![BUG-XXX-001 — Mô tả ảnh](image/bug-xxx-001-screenshot.png)

### Tác động (Impact)

[Lỗi ảnh hưởng đến ai, bao nhiêu người, mức độ nghiêm trọng. Quantify nếu có thể: "100% user CB_TW gặp lỗi này", "Dữ liệu DN có thể bị sửa trái phép".]

### So sánh (Comparison) — *optional, dùng cho bug phân quyền*

| Role | Action A | Action B | Action C |
|------|----------|----------|----------|
| Role 1 | ✅ | ✅ | ✅ |
| Role 2 | ✅ | ❌ 403 | ❌ 403 |
| Role 3 | ❌ (BUG!) | — | — |

### Nguyên nhân nghi ngờ (Root Cause)

[Phân tích kỹ thuật — dev đọc vào hiểu ngay phải sửa ở đâu. Ví dụ: "State `isSubmitting` không được reset về false trong nhánh `.catch()` của `handleLogin()`".]

### Gợi ý sửa (Suggested Fix)

[Cụ thể, kèm code snippet nếu được:]

```diff
- <Spin tip="Đang tải...">
+ <Spin description="Đang tải...">
```

Hoặc mô tả bước sửa:
1. Thêm role guard cho QTHT trên controller `/doanh-nghieps`
2. Kiểm tra CASL ability: `ability.can('create', 'DoanhNghiep')` phải trả false cho QTHT

---

## BUG-XXX-002 — [Tiêu đề bug 2]

[Copy structure từ bug 1]

---

## Observations — ngoài SRS (không log bug)

> **Mục đích:** Ghi lại các quan sát trong quá trình test nhưng **không có SRS reference cụ thể** — không đủ căn cứ log thành bug formal (dev có thể reject vì "không vi phạm spec"). Nếu quan sát quan trọng, BA cần bổ sung SRS clause trước, rồi log bug round sau.

| Observation | Chi tiết / Evidence | SRS có nói không? | Đề xuất |
|-------------|----------------------|-------------------|---------|
| [Vd: Dropdown X conflate 2 khái niệm] | Options: `[...]`. Fixture tier_0 yêu cầu khác | SRS chỉ nói `FK → DANH_MUC (UCXXX)`, không define enum cụ thể | BA confirm + bổ sung enum vào UC105 |
| [Vd: Field Y không validate precision] | Input `50_000_000_000` → lưu `49999998976` (float32 overflow) | SRS `Inputs row N: number, ≥ 0` — không có constraint precision | BA bổ sung constraint type=money trong SRS |
| [Vd: Tab Z render placeholder] | Đã log ở round QA trước [tham chiếu memory] — không duplicate | — | Link tới memory/bug-report cũ |

---

## Phụ lục

### A — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | [URL] |
| OTP login | [vd: `666666` bypass tạm — hoặc OTP từ MailHog] |
| MailHog (OTP inbox) | [URL — giữ để fallback khi bypass tắt] |
| API base | [URL] |
| Frontend | [Stack: React + Vite + Ant Design + ...] |
| Xác thực | [JWT + OTP / OAuth / ...] |
| Đường dẫn source | [path] |

### B — Tài khoản sử dụng

| Tên đăng nhập | Vai trò | Cấp | Dùng cho bug nào |
|---------------|---------|-----|------------------|
| admin | QTHT | TW | BUG-XXX-001, BUG-XXX-003 |
| canbo_tw | CB_NV | TW | BUG-XXX-002 |

### C — Danh mục ảnh chụp

| File | Mô tả | Dùng cho bug |
|------|-------|--------------|
| [00-login.png](image/00-login.png) | Trang đăng nhập trước khi nhập | BUG-XXX-001 |
| [01-error.png](image/01-error.png) | Lỗi hiển thị trên form | BUG-XXX-001 |

---

*Bug report generated: [YYYY-MM-DD] | [QA name / QA Automation via Claude Code]*
