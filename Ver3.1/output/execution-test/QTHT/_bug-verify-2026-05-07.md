# 2-Source Bug Verification Report — Wave 1 QTHT (24 bugs)

> **Date:** 2026-05-07 · **Method:** NotebookLM `4dd0675e-a4fa-4ea6-80ae-48e76b3fa264` (session eb128870) + grep SRS local `srs-fr-10-quan-tri-v3.1.md`
> **Reason:** Per memory `feedback_verify_spec_before_bug` — BẮT BUỘC verify trước khi log

## Summary

| Status | Count |
|---|---|
| ✅ VALID confirmed | **19** |
| ❌ INVALID (withdraw) | **5** |
| **Total** | **24** |

---

## ❌ INVALID — 5 bugs withdrawn

### W1.2 BUG-PHANCONG-001 — INVALID
**Original:** "Tab Phân công mặc định KHÔNG TỒN TẠI"
**NotebookLM verify:** Tab Phân công đã được **BA chốt bỏ chính thức 2026-05-07 Q11**. Cơ chế phân công tĩnh CAU_HINH_PHAN_CONG đã được thay bằng auto-filter động (FR-II-06 + FR-V.I-09 + FR-XII pattern). Entity CAU_HINH_PHAN_CONG cũng đã được gỡ.
**Decision:** App đúng spec mới (3 tabs). WITHDRAW.

### W1.2 BUG-MPH-001 — INVALID
**Original:** "Tab Mẫu phản hồi THIẾU button Thêm mới"
**NotebookLM verify:** Mô hình B Hybrid 2 tầng (CĐT chốt 2026-05-02). Quote spec SCR-VIII-06: **"Nút '+ Thêm mẫu phản hồi': disabled cho QTHT và CB_PD (chỉ READ)"**. QTHT chỉ có quyền MPH_READ — không phải MPH_CREATE. Tester (qtht_01) đương nhiên không thấy nút Thêm. Cần test lại với CB_NV_TW/BN/DP để verify CRUD có active.
**Decision:** App đúng spec. WITHDRAW. Re-test với CB_NV role để verify CRUD đầy đủ.

### W1.4 BUG-TK-001 — INVALID
**Original:** "Form tạo TK thiếu BR-AUTH-09 note"
**NotebookLM verify:** Form SCR-VIII-03 spec **KHÔNG yêu cầu** UI hiển thị note BR-AUTH-09. BR-AUTH-09 chỉ là backend constraint reject login VNeID + UC123 đồng bộ — không phải UI requirement.
**Decision:** Tôi misinterpret spec. WITHDRAW.

### W1.3 BUG-DM-001 — INVALID
**Original:** "Sidebar DM thiếu 'Tổ chức tư vấn' (FR-VIII-06)"
**NotebookLM verify:** **FR-VIII-06 đã chuyển sang Nhóm IV** (FR-IV-NEW-01) per CR-02. Sidebar SCR-VIII-01 spec hiện tại = **13 tab** (không bao gồm Tổ chức tư vấn). App match spec.
**Decision:** App đúng. WITHDRAW. TC file 05 (`05-TC-to-chuc-tu-van.md`) thuộc W1.3 không còn applicable — cần migrate sang FR-IV testing.

### W1.2 OBS-NL-SCHEMA — INVALID
**Original:** "Cột 'Ngày' single thay vì range"
**NotebookLM verify:** Entity NGAY_LE spec dùng `ngay` (single date) + `nam`. Form input dạng range (ngay_bat_dau + ngay_ket_thuc) → backend phân giải thành nhiều records single. App schema match spec.
**Decision:** Không phải bug. WITHDRAW.

---

## ✅ VALID confirmed — 19 bugs

### W1.1 Nhật ký HT (14 bugs)

#### Reclassified GAP → VALID (3 bugs)

| Bug | Original | Status mới | Verify |
|---|---|---|---|
| **BUG-NKHT-012 (Làm mới)** | Low GAP | **Low VALID** | NotebookLM: "app không được tự ý thêm nút [Làm mới]" — toolbar spec chỉ có Tiêu đề + [Xuất Excel] |
| **BUG-NKHT-013 (sort icon)** | Low GAP | **Low VALID** | NotebookLM: "vì nó là thuộc tính 'sortable' nên hệ thống có yêu cầu cho phép toggle ASC/DESC" |
| **BUG-NKHT-014 (CB /403 redirect)** | Medium GAP | **Medium VALID** | NotebookLM: "TC ghi 'KHÔNG redirect 403' là **ĐÚNG** theo SRS. Quy ước UI: Toast error, không redirect 403 page" |

#### VALID confirmed (11 bugs)

| Bug | Severity | Spec quote |
|---|---|---|
| BUG-NKHT-001 | **Critical** | SRS line 1820: dropdown 7 giá trị `Tạo / Sửa / Xóa / Phê duyệt / Từ chối / Đăng nhập / Đăng xuất` |
| BUG-NKHT-002 | High | SRS line 1823: "Chi tiết thay đổi (JSON diff... **expandable**)" |
| BUG-NKHT-003 | High | SRS line 1823: 8 cột spec |
| BUG-NKHT-004 | High | SRS line 1333-1334: default `today-7` / `today` |
| BUG-NKHT-005 | High | UI-07 spec confirmed: "Dưới 1024px: hiển thị thông báo 'Vui lòng sử dụng màn hình ≥ 1024px'" |
| BUG-NKHT-006 | Medium | SRS line 1819: 12 module spec |
| BUG-NKHT-007 | Medium | SRS line 1823: 7 màu badge cụ thể |
| BUG-NKHT-008 | Medium | SRS line 1817-1822: 5 filter spec |
| BUG-NKHT-009 | Medium | SRS line 1334: ràng buộc `den_ngay >= tu_ngay` |
| BUG-NKHT-010 | Medium | EC-DATA-PAGE confirmed: "Số trang >= 1... ngoài phạm vi trả ERR-PARAM-01" — KHÔNG silent convert |
| BUG-NKHT-011 | Low | SRS line 1823: format `dd/mm/yyyy HH:mm:ss` |

### W1.2 Cấu hình HT (2 bugs VALID)

| Bug | Severity | Spec quote |
|---|---|---|
| **BUG-QUYTRINH-001** | High BLOCKED | NotebookLM: "FR-V.I-NEW-01 (Quy trình hỗ trợ): CÓ TRONG SCOPE — Tab 4". App thiếu tab này |
| **BUG-SLA-001** | Medium | SRS BR-SLA-02 (BA chốt 2026-05-04): "Đồng bộ rename nhãn FE 'Bình thường' → 'Trong hạn'" |

### W1.4 TKPQ (3 bugs VALID)

| Bug | Severity | Spec quote |
|---|---|---|
| **BUG-VT-001** | Medium | NotebookLM FR-VIII-14: UI bắt buộc show toast "Không thể xóa. Vai trò đang gán cho {N} tài khoản", KHÔNG được silent fail |
| **BUG-PQCN-001** | **High VALID** (was GAP) | NotebookLM SCR-VIII-04: "UI BẮT BUỘC ma trận 6 cột thao tác" + "cây menu phân cấp module cột trái". App fine-grained 309 perm KHÔNG match UI spec dù backend đúng |
| **BUG-QMK-001** | Low | SRS line 1262: Email "RFC 5322". App regex strict reject email RFC valid |

---

## Tóm tắt cuối

**Wave 1 QTHT total: 19 VALID bugs (sau verify) thay vì 24 bug ban đầu.**

| Sub-module | Bug VALID |
|---|---|
| W1.1 Nhật ký HT | 14 (1 Critical + 4 High + 5 Medium + 4 Low) |
| W1.2 Cấu hình HT | 2 (1 High BLOCKED + 1 Medium) |
| W1.3 DM dùng chung | **0** |
| W1.4 TKPQ | 3 (1 High + 1 Medium + 1 Low) |
| **Total** | **19** |

**Critical/High block ship:** 2 bugs
- BUG-NKHT-001 (Critical): Dropdown Hành động thiếu Đăng nhập/Đăng xuất
- BUG-QUYTRINH-001 (High BLOCKED): Tab Quy trình hỗ trợ NOT FOUND

**v3.1 SRS verification (re-confirmed):**
- ✅ FR-VIII-26 forgot-password / SM CHO_PHAN_QUYEN / BR-AUTH-02 cây 2 tầng / FR-VIII-29 ngày lễ
- ❌ BR-SLA-02 nhãn "Trong hạn" / FR-V.I-NEW-01 tab Quy trình / 14 spec deviations Nhật ký HT

## Memory + Reports update

- Update bug-report files cross W1.1/W1.2/W1.3/W1.4 với re-classification
- Update todo.md sub-tables status reflect 5 INVALID withdrawn
