# Bug Report Consolidated — Wave 1 QTHT (FR-10)

> **Date:** 2026-05-08 · **Scope:** 4 sub-modules (W1.1 + W1.2 + W1.3 + W1.4) · **TC files:** 20 (1 + 5 + 10 + 4) · **TC tổng:** ~492
> **Tester:** QTHT (qtht_01) + CB_PD_TW (cb_pd_tw_01) · **Tool:** Chrome DevTools MCP
> **2-source verify:** ✅ NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (session eb128870) + grep SRS `srs-fr-10-quan-tri-v3.1.md` + `srs-v3/srs-fr-10-quan-tri.md`
> **Verify history:** 24 bug initial → 5 INVALID withdraw → **19 VALID confirmed**

---

## 1. Tóm tắt

| Severity | Count | Block ship? |
|---|---|---|
| **Critical** | 1 | ✅ YES |
| **High** | 6 | ✅ YES (1 BLOCKED feature missing) |
| **Medium** | 8 | ⚠️ Should fix |
| **Low** | 4 | Should fix |
| **Tổng** | **19 VALID** | 2 must-fix-before-GA |

### Phân bố theo sub-module

| Sub-module | TC tổng | Bug VALID | Block ship |
|---|---|---|---|
| W1.1 Nhật ký HT (FR-VIII-28) | 52 | **14** | 1 Critical |
| W1.2 Cấu hình HT (FR-VIII-10/29) | ~75 | **2** | 1 High BLOCKED |
| W1.3 DM dùng chung (FR-VIII-01..19) | 187 | **0** | — |
| W1.4 TKPQ (FR-VIII-14..17 + FR-VIII-26 v3.1) | ~178 | **3** | — |
| **Total** | **~492** | **19** | **2** |

### v3.1 SRS Implementation Status

| v3.1 Feature | Status | Note |
|---|---|---|
| FR-VIII-26 Quên MK / Kích hoạt | ✅ Implemented | Page exists + anti-enumerate + token 30 phút |
| SM-TAIKHOAN thêm CHO_PHAN_QUYEN | ✅ Implemented | Tab + dropdown filter có |
| BR-AUTH-02 cây đơn vị 2 tầng | ✅ Implemented | TW + 18 BN + 63 ĐP cùng level |
| FR-VIII-29 Quản lý ngày lễ | ✅ Implemented đầy đủ | CRUD + Excel + calendar + bonus copy-prev-year |
| BR-SLA-02 nhãn "Bình thường" → "Trong hạn" | ❌ NOT updated | BUG-SLA-001 |
| BR-AUTH-09 CB nội bộ chỉ Tier 1 | (backend constraint) | Verify cần cb_nv login + thử VNeID |
| FR-V.I-NEW-01 Tab Quy trình hỗ trợ | ❌ NOT FOUND | BUG-QUYTRINH-001 |

---

## 2. Block ship — 2 bugs critical/high

### 🔴 BUG-NKHT-001 (Critical, VALID)
**Module:** W1.1 Nhật ký HT (FR-VIII-28)
**Tựa đề:** Dropdown filter "Hành động" THIẾU "Đăng nhập" + "Đăng xuất"

**Mô tả:** Dropdown filter "Hành động" trên SCR-VIII-10 có 10 giá trị (Tạo mới / Xem / Cập nhật / Xóa / Gửi / Phê duyệt / Từ chối / Công khai / Bỏ công khai / Xuất dữ liệu) — KHÔNG có **Đăng nhập** + **Đăng xuất**. QTHT không thể filter audit log theo login/logout history → vi phạm chức năng audit core.

**Bước tái hiện:**
1. Login `qtht_01` → Quản trị hệ thống → Nhật ký hệ thống
2. Click dropdown "Hành động"
3. Verify danh sách option

**KQ mong đợi (SRS v3.1 line 1820 SCR-VIII-10):** 7 giá trị `Tạo / Sửa / Xóa / Phê duyệt / Từ chối / Đăng nhập / Đăng xuất`.

**KQ thực tế:** 10 giá trị KHÁC, **THIẾU Đăng nhập + Đăng xuất**.

**2-source verify:**
- ✅ NotebookLM: "dropdown filter 'Loại thao tác' yêu cầu chính xác 7 giá trị... bộ lọc này có bao gồm cả hai giá trị 'Đăng nhập' và 'Đăng xuất' để Quản trị hệ thống tra cứu thao tác ra/vào hệ thống của người dùng"
- ✅ Grep SRS local line 1820 confirmed

**Bằng chứng:** `Nhat-ky-he-thong/report-01-TC-nhat-ky-he-thong/screenshots/04-hanh-dong-dropdown-10items-no-login.png`

**TC liên quan:** TC-NKHT-010

---

### 🟠 BUG-QUYTRINH-001 (High BLOCKED, VALID)
**Module:** W1.2 Cấu hình HT (FR-V.I-NEW-01)
**Tựa đề:** Tab "Quy trình hỗ trợ" KHÔNG TỒN TẠI trong app

**Mô tả:** App `/quan-tri/cau-hinh` chỉ có 3 tabs (SLA / Mẫu phản hồi / Quản lý ngày lễ v3.1). Tab "Quy trình hỗ trợ" (FR-V.I-NEW-01) — Tab 4 theo spec — KHÔNG được build.

**Bước tái hiện:**
1. Login `qtht_01` → Quản trị hệ thống → Cấu hình hệ thống
2. Đếm tabs

**KQ mong đợi (SRS v3.1):** Tab 4 "Quy trình hỗ trợ" với CRUD bảng bước quy trình.

**KQ thực tế:** 3 tabs, không có Quy trình.

**2-source verify:**
- ✅ NotebookLM: "FR-V.I-NEW-01 (Quy trình hỗ trợ): CÓ TRONG SCOPE — Tab 4"
- ✅ Grep SRS line 21-24 SCR-VIII-06 Tab 4

**Status:** Toàn bộ 13 TC `04-TC-quy-trinh.md` blocked.

**TC liên quan:** TC-QT-001..013

---

## 3. High severity — 5 bugs

### 🟠 BUG-NKHT-002 (High, VALID)
**Module:** W1.1 Nhật ký HT
**Tựa đề:** Cột "Chi tiết thay đổi" expandable bị thay bằng MODAL

**Mô tả:** Mỗi dòng có nút [Xem chi tiết] mở **MODAL** popup hiển thị JSON cũ/mới. Spec yêu cầu **expandable row inline** (click row → mở rộng dòng kèm JSON diff, click lại → collapse).

**KQ mong đợi (SRS v3.1 line 1823):** "Chi tiết thay đổi (JSON diff: old_value → new_value, **expandable**)"

**KQ thực tế:** Modal "Chi tiết nhật ký" — JSON content đúng nhưng UI pattern sai.

**Bằng chứng:** `Nhat-ky-he-thong/.../screenshots/07-xem-chi-tiet-modal.png`

**TC liên quan:** TC-NKHT-031..035

---

### 🟠 BUG-NKHT-003 (High, VALID)
**Module:** W1.1 Nhật ký HT
**Tựa đề:** Bảng có 11 cột thay vì 8 spec — thêm IP/Endpoint/Code, thiếu "Chi tiết thay đổi"

**Mô tả:** Bảng có 11 cột: Thời gian / Module / Entity type / Entity ID / Hành động / Người thực hiện / Đơn vị / IP / Endpoint / Code / Thao tác.

**KQ mong đợi (SRS v3.1 line 1823):** 8 cột `Thời gian / Người dùng / Đơn vị / Module / Entity / Mã bản ghi / Loại thao tác / Chi tiết thay đổi`.

**KQ thực tế:**
- THỪA: IP, Endpoint, Code (HTTP status), Entity type rời (spec gộp)
- THIẾU: Cột "Chi tiết thay đổi" (chuyển vào button [Xem chi tiết])
- WORDING khác: "Người thực hiện" vs "Người dùng", "Hành động" vs "Loại thao tác", "Entity ID" vs "Mã bản ghi"

**TC liên quan:** TC-NKHT-001, TC-NKHT-004

---

### 🟠 BUG-NKHT-004 (High, VALID)
**Module:** W1.1 Nhật ký HT
**Tựa đề:** Default Từ/Đến ngày EMPTY thay vì today-7/today

**Mô tả:** Mở trang lần đầu, 2 datepicker "Từ ngày" + "Đến ngày" có placeholder "Chọn..." — VALUE TRỐNG. Spec v3.1 quy định default `thoi_gian_tu = today-7, thoi_gian_den = today`.

**KQ mong đợi (SRS v3.1 line 1333-1334):** Default values today-7 / today.

**KQ thực tế:** Cả 2 datepicker rỗng.

**TC liên quan:** TC-NK-V31-01 (v3.1 mới)

---

### 🟠 BUG-NKHT-005 (High, VALID)
**Module:** W1.1 Nhật ký HT
**Tựa đề:** UI KHÔNG block viewport <1024px

**Mô tả:** Resize trình duyệt xuống 800px width — app vẫn hiển thị bảng dữ liệu, KHÔNG có warning chặn UI.

**KQ mong đợi (UI-07 spec):** "Dưới 1024px: hiển thị thông báo 'Vui lòng sử dụng màn hình ≥ 1024px'"

**KQ thực tế:** Trang vẫn render đầy đủ, table visible, KHÔNG có warning.

**2-source verify NotebookLM:** "đây không chỉ là target tối thiểu mà hệ thống BẮT BUỘC phải hiển thị cảnh báo chặn người dùng"

**Bằng chứng:** `screenshots/02-resize-800px-no-warning.png`

**TC liên quan:** TC-NKHT-006

---

### 🟠 BUG-PQCN-001 (High, VALID promoted from GAP)
**Module:** W1.4 TKPQ (FR-VIII-17 / SCR-VIII-04)
**Tựa đề:** Design phân quyền chức năng KHÁC spec — fine-grained 309 perm thay vì matrix 6 cột

**Mô tả:** App design fine-grained permissions (309 checkbox grouped by 15 module). Spec quy định "ma trận hàng = module × cột = 6 quyền (Xem/Thêm/Sửa/Xóa/Phê duyệt/Xuất)".

**KQ mong đợi (SRS SCR-VIII-04):**
- Cột trái: Cây menu phân cấp module
- 6 cột checkbox: Xem / Thêm / Sửa / Xóa / Phê duyệt / Xuất

**KQ thực tế:** 15 module group × N permissions per group (309 total). KHÔNG có cây menu cột trái + 6 cột header.

**2-source verify NotebookLM:** "UI BẮT BUỘC ma trận (Checkbox Matrix) với đúng 6 cột thao tác... cây menu phân cấp module cột trái"

**Note:** Backend fine-grained codes OK (đúng pattern `{ENTITY}_{ACTION}`), chỉ vi phạm UI spec.

**TC liên quan:** TC-PQCN-001..006

---

## 4. Medium severity — 8 bugs

### 🟡 BUG-NKHT-006 (Medium, VALID): Module dropdown 10 vs 12 spec
**Module:** W1.1 Nhật ký HT
- App có (không trong spec): Xác thực, Tài khoản, Vai trò
- App THIẾU: CG-TVV, Biểu mẫu, Quản trị, Báo cáo, CT HTPLDN
- **TC:** TC-NKHT-009

### 🟡 BUG-NKHT-007 (Medium, VALID): Badge màu sai 5/7
**Module:** W1.1 Nhật ký HT

| Hành động | App color | Spec color | Match |
|---|---|---|---|
| Tạo | xanh lá | xanh dương | ❌ |
| Sửa | xanh dương | vàng | ❌ |
| Xóa | đỏ | đỏ | ✅ |
| Phê duyệt | xám | xanh lá | ❌ |
| Từ chối | xám | cam | ❌ |
| Đăng nhập | xanh lá | xám | ❌ |
| Đăng xuất | xám | xám | ✅ |

**TC:** TC-NKHT-003

### 🟡 BUG-NKHT-008 (Medium, VALID): 7 filter vs 5 spec
**Module:** W1.1 Nhật ký HT
App có 7 filter (thêm Endpoint/IP + tách Entity type). Spec 5 filter.
**TC:** TC-NKHT-001

### 🟡 BUG-NKHT-009 (Medium, VALID): Validation Từ > Đến không enforce
**Module:** W1.1 Nhật ký HT
URL `?tuNgay=2026-04-20&denNgay=2026-04-10` (Đến < Từ) → app silently submit, trả empty list, KHÔNG báo error.
**TC:** TC-NKHT-011

### 🟡 BUG-NKHT-010 (Medium, VALID): page=0/-1 silent convert
**Module:** W1.1 Nhật ký HT
URL `?page=0` hoặc `?page=-1` → app tự convert thành page=1 thay vì reject với ERR-PARAM-01.
**2-source verify NotebookLM:** "Số trang >= 1... Giá trị ngoài phạm vi trả ERR-PARAM-01"
**TC:** TC-NKHT-023, TC-NKHT-024

### 🟡 BUG-NKHT-014 (Medium, VALID promoted from GAP): CB redirect /403 thay vì toast
**Module:** W1.1 Nhật ký HT
CB Phê duyệt direct URL `/quan-tri/audit-log` → redirect `/403`. Spec yêu cầu toast error giữ URL.
**2-source verify NotebookLM:** "Quy ước thiết kế UI chung cho trạng thái 'Không có quyền truy cập' được hệ thống định nghĩa là hiển thị Toast error thay vì redirect sang một trang báo lỗi 403 chuyên biệt"
**TC:** TC-NKHT-037, TC-NKHT-038, TC-NKHT-039

### 🟡 BUG-SLA-001 (Medium, VALID v3.1)
**Module:** W1.2 Cấu hình HT (BR-SLA-02 v3.1)
App SLA tab vẫn hiển thị label "Bình thường" cho vùng 0-50%. SRS v3.1 BR-SLA-02 (BA chốt 2026-05-04) đổi nhãn FE thành **"Trong hạn"**.
**Spec quote:** "Đồng bộ rename nhãn FE 'Bình thường' → 'Trong hạn' cho mức 1 cảnh báo SLA"
**TC:** TC-SLA-V31-01

### 🟡 BUG-VT-001 (Medium, VALID)
**Module:** W1.4 TKPQ (FR-VIII-14)
**Tựa đề:** UI silent fail khi delete role có TK gán

Click [Xóa] role → confirm dialog → click [Xóa] confirm → backend trả 409 (đúng spec ERR-VT-02), nhưng UI **KHÔNG show toast error**. Role vẫn hiện trong list, user không biết delete failed.

**KQ mong đợi:** Toast lỗi "Không thể xóa. Vai trò đang gán cho {N} tài khoản"
**KQ thực tế:** Network log DELETE `/api/v1/vai-tro/{id}` → 409 Conflict ✅, UI silent.

**2-source verify NotebookLM:** "UI bắt buộc phải hiển thị rõ ràng thông báo lỗi ERR-VT-02... KHÔNG được phép silent fail"

**TC:** TC-VT-017

---

## 5. Low severity — 4 bugs

### 🔵 BUG-NKHT-011 (Low, VALID): Format thời gian thiếu giây
**Module:** W1.1 Nhật ký HT
App hiển thị `07/05/2026 18:55` (HH:mm). Spec `dd/mm/yyyy HH:mm:ss`.
**TC:** TC-NKHT-046

### 🔵 BUG-NKHT-012 (Low, VALID promoted from GAP): Toolbar có nút Làm mới
**Module:** W1.1 Nhật ký HT
Toolbar có 4 nút: Tìm kiếm / Xóa bộ lọc / **Làm mới** / Xuất Excel. Spec line 1822 SCR-VIII-10 chỉ ghi `[Tìm kiếm] [Xóa bộ lọc]`.
**2-source verify NotebookLM:** "tại thành phần toolbar SCR-VIII-10 chỉ đặc tả duy nhất Tiêu đề và nút [Xuất Excel]. Theo nguyên tắc bám sát UI Spec, app không được tự ý thêm nút [Làm mới]"
**TC:** TC-NKHT-001

### 🔵 BUG-NKHT-013 (Low, VALID promoted from GAP): Cột Thời gian không có sort icon togglable
**Module:** W1.1 Nhật ký HT
DESC default OK (mới nhất trên đầu), nhưng KHÔNG có sort icon → user không click toggle ASC/DESC được.
**2-source verify NotebookLM:** "vì nó là thuộc tính 'sortable' nên hệ thống có yêu cầu cho phép toggle (đảo chiều) giữa ASC và DESC"
**TC:** TC-NKHT-042

### 🔵 BUG-QMK-001 (Low, VALID)
**Module:** W1.4 TKPQ (FR-VIII-26 v3.1)
**Tựa đề:** Email validation regex quá strict

Page `/auth/forgot-password` reject email "qtht_01@htpldn.test" với "Email không hợp lệ". Email này hợp lệ theo RFC 5322 (underscore + dot trong local part).

**KQ mong đợi (SRS v3.1 line 1262):** Email field "RFC 5322" — chấp nhận underscore + dot.
**KQ thực tế:** Form-level error block submit.

**Impact:** User production có email format `xxx_yy@htpldn.test` không reset MK được.

**TC:** TC-QMK-RST-01

---

## 6. Tổng hợp action items cho dev

### Block ship (must fix before GA)
1. **BUG-NKHT-001:** Thêm "Đăng nhập" + "Đăng xuất" vào dropdown Hành động Nhật ký HT
2. **BUG-QUYTRINH-001:** Implement Tab "Quy trình hỗ trợ" (FR-V.I-NEW-01)

### High priority (1 sprint)
3. **BUG-NKHT-002:** Đổi modal "Xem chi tiết" → expandable row inline
4. **BUG-NKHT-003:** Refactor schema bảng Nhật ký HT theo 8 cột spec
5. **BUG-NKHT-004:** Set default Từ/Đến ngày = today-7 / today (v3.1)
6. **BUG-NKHT-005:** Add UI block viewport <1024px (UI-07)
7. **BUG-PQCN-001:** Refactor SCR-VIII-04 thành ma trận 6 cột (giữ backend permission codes)

### Medium priority
8. **BUG-NKHT-006:** Update Module dropdown theo 12 spec
9. **BUG-NKHT-007:** Fix 5/7 badge màu cho dropdown Hành động
10. **BUG-NKHT-008:** Trim filter từ 7 → 5 (gộp Entity type vào Entity)
11. **BUG-NKHT-009:** Add validation Từ > Đến reject với toast error
12. **BUG-NKHT-010:** Reject page=0/-1 với ERR-PARAM-01
13. **BUG-NKHT-014:** Đổi /403 redirect → toast ERR-AUTH-01 giữ URL
14. **BUG-SLA-001:** Đổi label SLA "Bình thường" → "Trong hạn" (BR-SLA-02 v3.1)
15. **BUG-VT-001:** Add toast handler cho DELETE 409 vai trò

### Low priority
16. **BUG-NKHT-011:** Format thời gian thêm giây HH:mm:ss
17. **BUG-NKHT-012:** Remove nút [Làm mới] toolbar Nhật ký HT
18. **BUG-NKHT-013:** Add sort icon togglable cột Thời gian
19. **BUG-QMK-001:** Update email regex theo RFC 5322 chuẩn

---

## 7. Withdrawn bugs (5 INVALID — không phải bug app)

> Tham khảo `_bug-verify-2026-05-07.md` cho chi tiết verify.

| Bug | Lý do withdraw |
|---|---|
| BUG-PHANCONG-001 | Tab Phân công đã BA chốt bỏ 2026-05-07 Q11 |
| BUG-MPH-001 | QTHT spec chỉ READ-ONLY mẫu phản hồi (Mô hình B Hybrid) |
| BUG-TK-001 | SCR-VIII-03 form spec KHÔNG yêu cầu hiển thị note BR-AUTH-09 |
| BUG-DM-001 | FR-VIII-06 đã chuyển sang Nhóm IV (FR-IV-NEW-01 per CR-02) |
| OBS-NL-SCHEMA | Entity NGAY_LE spec dùng `ngay` single — app match |

---

## 8. Skip + Partial breakdown (~310 TC SKIP)

Per phân tích chi tiết — phần lớn KHÔNG phải data gap mà là test limitation:

| Lý do | % | Workaround |
|---|---|---|
| Mutation tránh pollute env | ~50% | Test env riêng + DB rollback |
| Multi-role login chưa execute | ~10% | Run thêm với CB_NV/TVV/DN/NHT |
| DB direct / API direct | ~10% | Cần DBA + Postman |
| Concurrent / Optimistic lock | ~5% | Multi-context Playwright |
| Real email/SMTP flow | ~5% | MailHog auto-fetch script |
| Workflow chain dependent | ~7% | Sequence test với fixture |
| **Data gap thật sự (volume)** | **~7%** | DBA seed batch records |
| TC outdated v3.1 | ~3% | Phase C re-sync TC file |
| Clock-mock infra | ~3% | Dev expose mock clock endpoint |

---

## 9. References

- **NotebookLM:** notebook `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` · session `eb128870-442a-4853-a2bf-19fbd0ed60e0`
- **Local SRS:** `Ver3.1/input/Srs-update-05-05-2026/srs-fr-10-quan-tri-v3.1.md` + `srs-v3/srs-fr-10-quan-tri.md`
- **Test cases:** `Ver3.1/output/test-cases/QTHT/` (4 sub-folder, 20 TC files)
- **Screenshots:** `Ver3.1/output/execution-test/QTHT/{sub}/report-NN/screenshots/`
- **Per-module reports:** `Ver3.1/output/execution-test/QTHT/{Nhat-ky-he-thong, Cau-hinh-he-thong, DM-dung-chung, tai-khoan-phan-quyen}/report-NN-TC-*/`
- **Verify history:** `_bug-verify-2026-05-07.md` (24 → 19 VALID + 5 INVALID)
- **Memory:** `fr10_w11_phase_b_progress.md`, `fr10_w12_w13_phase_b_progress.md`, `fr10_w14_phase_b_progress.md`, `fr10_w1_bug_verify_2026-05-07.md`

---

**Tổng kết:** Wave 1 QTHT có **19 bug VALID** (1 Critical + 6 High + 8 Medium + 4 Low) sau 2-source verify. **2 bug must-fix-before-GA**: BUG-NKHT-001 (dropdown thiếu login/logout) + BUG-QUYTRINH-001 (Tab Quy trình thiếu).
