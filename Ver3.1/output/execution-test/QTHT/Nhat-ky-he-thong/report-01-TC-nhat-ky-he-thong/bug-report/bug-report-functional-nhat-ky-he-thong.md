# Bug Report — Nhật ký Hệ thống (FR-VIII-28)

> **Phase B Run** · **Date:** 2026-05-07 · **TC file:** `01-TC-nhat-ky-he-thong.md` · **TC version:** v1.1 (SRS v3.1 sync)
> **Tester role:** QTHT (qtht_01) + CB_PD_TW (cb_pd_tw_01) · **Total TC run:** 38/52 (data-gap skip 14)
> **2-source verify:** ✅ grep `srs-fr-10-quan-tri-v3.1.md` (line refs đính kèm). NotebookLM session limit — fallback grep + xref ngược SRS file.
> **App URL:** http://103.172.236.130:3000/quan-tri/audit-log

---

## Tóm tắt

> **2-source verify update 2026-05-07 (sau session):** 3 bug GAP đã được promoted → VALID sau khi query NotebookLM 4dd0675e. Xem `_bug-verify-2026-05-07.md` consolidated.

| Severity | Count | Status |
|---|---|---|
| Critical | 1 | VALID |
| High | 4 | VALID |
| Medium | 5 | **5 VALID** (BUG-NKHT-014 GAP→VALID) |
| Low | 4 | **4 VALID** (BUG-NKHT-012/013 GAP→VALID) |
| **Tổng** | **14 bug** | **14 VALID** (was 11+3 GAP) |

---

## BUG-NKHT-001 (Critical, VALID): Dropdown "Hành động" THIẾU Đăng nhập + Đăng xuất

**Mô tả:** Dropdown filter "Hành động" có 10 giá trị (Tạo mới / Xem / Cập nhật / Xóa / Gửi / Phê duyệt / Từ chối / Công khai / Bỏ công khai / Xuất dữ liệu) — KHÔNG có **Đăng nhập** + **Đăng xuất**. QTHT không thể filter audit log theo login/logout history → vi phạm chức năng audit core.

**Bước tái hiện:**
1. Login `qtht_01` → Quản trị hệ thống → Nhật ký hệ thống
2. Click dropdown "Hành động"
3. Verify danh sách option

**KQ mong đợi (SRS v3.1 line 1820 SCR-VIII-10):** 7 giá trị `Tạo / Sửa / Xóa / Phê duyệt / Từ chối / Đăng nhập / Đăng xuất`. Specifically Đăng nhập + Đăng xuất phải có.

**KQ thực tế:** 10 giá trị KHÁC: thêm "Xem / Gửi / Công khai / Bỏ công khai / Xuất dữ liệu", **THIẾU Đăng nhập + Đăng xuất**.

**Bằng chứng:** `screenshots/04-hanh-dong-dropdown-10items-no-login.png`

**Status:** VALID — SRS v3.1 line 1820 quy định rõ 7 giá trị bao gồm Đăng nhập/Đăng xuất.

**TC liên quan:** TC-NKHT-010

---

## BUG-NKHT-002 (High, VALID): Cột "Chi tiết thay đổi" expandable bị thay bằng MODAL

**Mô tả:** Mỗi dòng có nút [Xem chi tiết] mở **MODAL** popup hiển thị JSON cũ/mới. Spec yêu cầu **expandable row inline** (click row → mở rộng dòng kèm JSON diff, click lại → collapse).

**Bước tái hiện:**
1. Login `qtht_01` → trang Nhật ký HT
2. Click button "Xem chi tiết" trên một dòng UPDATE
3. Quan sát UI mở ra

**KQ mong đợi (SRS v3.1 line 1823 SCR-VIII-10):** Cột "Chi tiết thay đổi" expandable inline JSON diff `old_value → new_value`. TC-NKHT-031 ghi rõ "expanded row (KHÔNG phải modal/popup)".

**KQ thực tế:** Modal "Chi tiết nhật ký" mở popup với section "Dữ liệu cũ:" + "Dữ liệu mới:" — đúng nội dung nhưng SAI UI pattern.

**Bằng chứng:** `screenshots/07-xem-chi-tiet-modal.png`

**Status:** VALID — UX spec rõ "expandable" trong cột bảng, không phải modal.

**TC liên quan:** TC-NKHT-031, TC-NKHT-032, TC-NKHT-033, TC-NKHT-035

---

## BUG-NKHT-003 (High, VALID): Bảng có 11 cột thay vì 8 spec — thêm IP/Endpoint/Code, thiếu "Chi tiết thay đổi"

**Mô tả:** Bảng có 11 cột: Thời gian / Module / Entity type / Entity ID / Hành động / Người thực hiện / Đơn vị / IP / Endpoint / Code / Thao tác. Spec quy định 8 cột.

**Bước tái hiện:**
1. Mở Nhật ký HT
2. Đếm số cột header

**KQ mong đợi (SRS v3.1 line 1823 SCR-VIII-10):** 8 cột `Thời gian / Người dùng / Đơn vị / Module / Entity / Mã bản ghi / Loại thao tác / Chi tiết thay đổi`.

**KQ thực tế:** 
- THỪA: IP, Endpoint, Code (HTTP status), Thao tác (button column), Entity type rời (spec gộp Entity)
- THIẾU: Cột "Chi tiết thay đổi" (đã chuyển vào button [Xem chi tiết])
- WORDING khác: "Người thực hiện" (spec "Người dùng"), "Hành động" (spec "Loại thao tác"), "Entity ID" (spec "Mã bản ghi")

**Bằng chứng:** `screenshots/01-page-load-default.png` + evaluate_script result confirmed

**Status:** VALID — Schema cột vi phạm SRS v3.1.

**TC liên quan:** TC-NKHT-001, TC-NKHT-004

---

## BUG-NKHT-004 (High, VALID): Default Từ/Đến ngày EMPTY thay vì today-7/today

**Mô tả:** Mở trang lần đầu, 2 datepicker "Từ ngày" + "Đến ngày" có placeholder "Chọn từ ngày" / "Chọn đến ngày" — VALUE TRỐNG. Spec v3.1 quy định default `thoi_gian_tu = today-7, thoi_gian_den = today`.

**Bước tái hiện:**
1. Login `qtht_01` → Nhật ký HT (lần đầu vào, KHÔNG paste URL với query string)
2. Verify giá trị Từ/Đến ngày textbox

**KQ mong đợi (SRS v3.1 line 1333-1334 FR-VIII-28 Inputs):** 
- `thoi_gian_tu` mặc định = `ngày hiện tại - 7` (vd today=07/05/2026 → mặc định 30/04/2026)
- `thoi_gian_den` mặc định = `ngày hiện tại` (07/05/2026)

**KQ thực tế:** Cả 2 datepicker rỗng, hiển thị placeholder.

**Bằng chứng:** `screenshots/01-page-load-default.png`

**Status:** VALID — feature mới spec v3.1, app chưa implement.

**TC liên quan:** TC-NK-V31-01 (v3.1)

---

## BUG-NKHT-005 (High, VALID): UI KHÔNG block viewport <1024px

**Mô tả:** Resize trình duyệt xuống 800px width — app vẫn hiển thị bảng dữ liệu, KHÔNG có warning chặn UI.

**Bước tái hiện:**
1. Login `qtht_01` → Nhật ký HT
2. Resize browser viewport = 800px

**KQ mong đợi (TC-NKHT-006 + UI-07):** Hệ thống chặn giao diện. Hiển thị thông báo "Vui lòng sử dụng màn hình ≥ 1024px". Nội dung trang KHÔNG hiển thị.

**KQ thực tế:** Trang vẫn render đầy đủ, table visible, KHÔNG có warning. Body text không chứa "1024" hoặc "Vui lòng sử dụng".

**Bằng chứng:** `screenshots/02-resize-800px-no-warning.png`

**Status:** VALID — vi phạm UI-07 / TC-NKHT-006.

**TC liên quan:** TC-NKHT-006

---

## BUG-NKHT-006 (Medium, VALID): Dropdown Module có 10 giá trị KHÁC spec 12 giá trị

**Mô tả:** Dropdown Module: `Xác thực / Tài khoản / Vai trò / Đào tạo / Vụ việc / Chi trả / Đánh giá / Doanh nghiệp / Hỏi đáp / Tư vấn` (10 items, **categorization auth-centric**). Spec v3.1 yêu cầu 12 module business categorization.

**Bước tái hiện:**
1. Mở Nhật ký HT
2. Click dropdown Module
3. Verify danh sách

**KQ mong đợi (SRS v3.1 line 1819 + TC-NKHT-009):** 12 module `Hỏi đáp / Đào tạo / CG-TVV / Vụ việc / Chi trả / DN / Đánh giá / Biểu mẫu / Quản trị / Báo cáo / Tư vấn / CT HTPLDN`.

**KQ thực tế:**
- App có (không có trong spec): "Xác thực", "Tài khoản", "Vai trò" (auth-centric breakdown)
- App THIẾU: CG-TVV, Biểu mẫu, Quản trị, Báo cáo, CT HTPLDN

**Bằng chứng:** `screenshots/03-module-dropdown-10-items.png`

**Status:** VALID — Module categorization KHÔNG match SRS v3.1.

**TC liên quan:** TC-NKHT-009

---

## BUG-NKHT-007 (Medium, VALID): Badge màu loại thao tác sai 5/7 giá trị

**Mô tả:** Badge màu cho dropdown Loại thao tác KHÔNG khớp spec v3.1.

**Bước tái hiện:**
1. Mở Nhật ký HT
2. Quan sát badge màu cột "Hành động" trên các dòng khác hành động

**KQ mong đợi (SRS v3.1 line 1823 + TC-NKHT-003):** 7 màu badge:
- Tạo = **xanh dương** (blue)
- Sửa = **vàng** (yellow)
- Xóa = đỏ (red) ✅
- Duyệt = **xanh lá** (green)
- Từ chối = **cam** (orange)
- Đăng nhập = **xám** (gray)
- Đăng xuất = xám (gray) ✅

**KQ thực tế:**
| Hành động | App color | Spec color | Match? |
|---|---|---|---|
| Tạo mới | xanh lá | xanh dương | ❌ |
| Cập nhật (Sửa) | xanh dương | vàng | ❌ |
| Xóa | đỏ | đỏ | ✅ |
| PHE_DUYET | xám (default) | xanh lá | ❌ |
| TU_CHOI | xám | cam | ❌ |
| Đăng nhập | xanh lá | xám | ❌ |
| Đăng xuất | xám | xám | ✅ |

**Bằng chứng:** `evaluate_script result với class ant-tag-{color}` đã capture

**Status:** VALID — 5/7 badge sai màu. Lưu ý: enum text cũng raw "PHE_DUYET" / "TU_CHOI" / "DOWNLOAD" / "THAM_DINH" — chưa Việt hóa.

**TC liên quan:** TC-NKHT-003

---

## BUG-NKHT-008 (Medium, VALID): Toolbar có 7 filter thay vì 5 spec

**Mô tả:** Filter bar có 7 ô lọc. Spec v3.1 quy định 5.

**Bước tái hiện:**
1. Mở Nhật ký HT
2. Đếm số filter

**KQ mong đợi (SRS v3.1 line 1817-1822 SCR-VIII-10):** 5 filter
1. Từ ngày – Đến ngày (1 range)
2. Người dùng (searchable dropdown)
3. Module (dropdown)
4. Loại thao tác (dropdown)
5. Entity (text input)

**KQ thực tế:** 7 filter — thêm:
- "Endpoint / IP" (text input) — không có trong spec
- "Entity type" tách rời thay gộp vào "Entity"

**Bằng chứng:** `screenshots/01-page-load-default.png`

**Status:** VALID — schema filter SCR-VIII-10 vi phạm.

**TC liên quan:** TC-NKHT-001

---

## BUG-NKHT-009 (Medium, VALID): Validation `tu_ngay > den_ngay` KHÔNG enforce

**Mô tả:** Filter Từ ngày = 20/04/2026, Đến ngày = 10/04/2026 (Đến < Từ) → app KHÔNG báo lỗi validation, silently submit và trả empty list.

**Bước tái hiện:**
1. Navigate URL `?tuNgay=2026-04-20&denNgay=2026-04-10`
2. Quan sát kết quả

**KQ mong đợi (TC-NKHT-011 + SRS v3.1 line 1334 ràng buộc `den_ngay >= tu_ngay`):** Hệ thống chặn tìm kiếm + hiển thị validation error.

**KQ thực tế:** "Không có dữ liệu", KHÔNG có error message, KHÔNG block search. Date inputs không marked invalid.

**Status:** VALID — ràng buộc trong spec không được enforce.

**TC liên quan:** TC-NKHT-011

---

## BUG-NKHT-010 (Medium, VALID): page=0 và page=-1 silent convert thay vì ERR-PARAM-01

**Mô tả:** URL `?page=0` hoặc `?page=-1` → app tự convert thành page=1 thay vì reject với ERR-PARAM-01.

**Bước tái hiện:**
1. Navigate URL `?page=0` (hoặc `?page=-1`)

**KQ mong đợi (TC-NKHT-023/024 + EC-DATA-PAGE):** Lỗi ERR-PARAM-01 "Tham số phân trang không hợp lệ".

**KQ thực tế:** App hiển thị "1-50 / 601 mục" — silent convert page=0/-1 → page=1.

**Status:** VALID — không enforce EC-DATA-PAGE constraint `page >= 1`.

**TC liên quan:** TC-NKHT-023, TC-NKHT-024

---

## BUG-NKHT-011 (Low, VALID): Format thời gian thiếu giây — `dd/MM/yyyy HH:mm` thay vì `HH:mm:ss`

**Mô tả:** Cột Thời gian hiển thị `07/05/2026 18:55` (precision phút). Spec v3.1 yêu cầu `dd/mm/yyyy HH:mm:ss`.

**Bước tái hiện:**
1. Mở Nhật ký HT
2. Quan sát cell cột Thời gian

**KQ mong đợi (SRS v3.1 line 1823 + TC-NKHT-046 + DG-01):** Format `dd/mm/yyyy HH:mm:ss` (vd: 07/05/2026 18:55:32).

**KQ thực tế:** `07/05/2026 18:55` — chỉ HH:mm, mất 2 chữ số giây.

**Status:** VALID — format không match spec; mất precision khi tracking nhiều log cùng phút.

**TC liên quan:** TC-NKHT-046

---

## BUG-NKHT-012 (Low, GAP): Toolbar có nút [Làm mới] (spec ghi KHÔNG có)

**Mô tả:** Toolbar có 4 nút: [Tìm kiếm] [Xóa bộ lọc] **[Làm mới]** [Xuất Excel]. Spec TC-NKHT-001 ghi "KHÔNG có nút [Làm mới] trên toolbar".

**Bước tái hiện:** Quan sát toolbar khi mở trang.

**KQ mong đợi (TC-NKHT-001):** Chỉ 3 nút (Tìm kiếm + Xóa bộ lọc + Xuất Excel).

**KQ thực tế:** 4 nút có thêm [Làm mới].

**Status:** **VALID** (promoted from GAP 2026-05-07 sau NotebookLM verify) — NotebookLM xác nhận: "tại thành phần toolbar SCR-VIII-10 chỉ đặc tả duy nhất Tiêu đề và nút [Xuất Excel]. Theo nguyên tắc bám sát UI Spec, app không được tự ý thêm nút [Làm mới]".

**TC liên quan:** TC-NKHT-001

---

## BUG-NKHT-013 (Low, GAP): Cột Thời gian KHÔNG có sort icon

**Mô tả:** Cột Thời gian không có sort icon UI; click header không trigger ASC/DESC toggle. Tuy nhiên dòng vẫn ordered DESC default.

**Bước tái hiện:**
1. Mở Nhật ký HT
2. Inspect th cột Thời gian → tìm `.ant-table-column-sorter`

**KQ mong đợi (SRS v3.1 line 1823 "sortable DESC"):** Cột Thời gian có sort icon, user toggle được.

**KQ thực tế:** No sorter element. DESC default OK nhưng KHÔNG togglable. `evaluate_script` confirm `sortable=false` cho mọi cột.

**Status:** **VALID** (promoted from GAP 2026-05-07 sau NotebookLM verify) — NotebookLM xác nhận: "vì nó là thuộc tính 'sortable' nên hệ thống có yêu cầu cho phép toggle (đảo chiều) giữa ASC và DESC". App không có sort icon → vi phạm spec.

**TC liên quan:** TC-NKHT-042

---

## BUG-NKHT-014 (Medium, GAP): CB không phải QTHT bị redirect /403 thay vì toast error

**Mô tả:** CB Phê duyệt TW (cb_pd_tw_01) navigate direct URL `/quan-tri/audit-log` → app redirect sang trang `/403`. TC-NKHT-037 spec ghi "Hiển thị Toast lỗi ERR-AUTH-01: 'Bạn không có quyền thực hiện chức năng này'. **KHÔNG redirect về 403 page**".

**Bước tái hiện:**
1. Login `cb_pd_tw_01` (CB_PD)
2. Direct navigate `/quan-tri/audit-log`

**KQ mong đợi (TC-NKHT-037):** Toast ERR-AUTH-01, giữ URL hoặc redirect về dashboard, KHÔNG show /403 page.

**KQ thực tế:** App redirect sang `/403` page.

**Status:** **VALID** (promoted from GAP 2026-05-07 sau NotebookLM verify) — NotebookLM xác nhận: "TC ghi 'KHÔNG redirect 403' là ĐÚNG theo SRS. Quy ước thiết kế UI chung cho trạng thái 'Không có quyền truy cập' được hệ thống định nghĩa là hiển thị Toast error thay vì redirect sang một trang báo lỗi 403 chuyên biệt". App redirect /403 → vi phạm spec.

**TC liên quan:** TC-NKHT-037, TC-NKHT-038, TC-NKHT-039

---
