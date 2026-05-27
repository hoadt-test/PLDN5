# Bug Report — W1.4 QTHT Tài khoản & Phân quyền (5 TC files consolidated)

> **Phase B Run** · **Date:** 2026-05-07 · **TC version:** v1.0 (file 01/03/04/05) · v1.1 (file 02 SRS v3.1 sync)
> **2-source verify (2026-05-07 update):** ✅ NotebookLM 4dd0675e session eb128870 + grep SRS local. **BUG-TK-001 WITHDRAW (INVALID)**, **BUG-PQCN-001 GAP→VALID** confirmed.

## Tóm tắt

| TC File | Severity | Count | Status |
|---|---|---|---|
| 01 vai trò | Medium | 1 | VALID |
| 02 tài khoản | — | 0 | ~~BUG-TK-001~~ WITHDRAW |
| 03 phân quyền dữ liệu | — | 0 | (TC outdated, không bug app) |
| 04 phân quyền chức năng | High | 1 | **VALID** (was GAP, promoted) |
| 05 quên MK / kích hoạt | Low | 1 | VALID |
| **Tổng** | **3 bug** | **3 VALID** (was 4 với 1 INVALID withdrawn) | |

---

## BUG-VT-001 (Medium, VALID): UI silent fail khi delete role có TK gán

**Mô tả:** Click [Xóa] trên role gán cho TK → confirm dialog → click [Xóa] confirm → backend trả 409 (đúng spec ERR-VT-02), nhưng UI **KHÔNG show toast error**. Role vẫn hiện trong list, user không biết delete failed.

**Bước tái hiện:**
1. Login `qtht_01` → `/quan-tri/vai-tro`
2. Click [delete] icon trên role có Số tài khoản > 0 (vd `QA_VT_DEL_TEST_R7` — 1 TK)
3. Confirm dialog xuất hiện → click [Xóa] (red button)
4. Quan sát UI

**KQ mong đợi (SRS v3.1 spec ERR-VT-02):** Toast lỗi "Không thể xóa. Vai trò đang gán cho 1 tài khoản"

**KQ thực tế:** Backend `DELETE /api/v1/vai-tro/{id}` → 409 Conflict ✅, nhưng UI silent: không toast, không error message.

**Bằng chứng:** Network log reqid=2488 DELETE 409. Toast list empty.

**Status:** VALID — cần dev add error toast handler cho DELETE 409 response.

**TC liên quan:** TC-VT-017

---

## ~~BUG-TK-001~~ — INVALID (WITHDRAW 2026-05-07)

**Original mô tả:** Modal "Thêm tài khoản mới" KHÔNG hiển thị note BR-AUTH-09 cho TK CB nội bộ.

**WITHDRAW reason:** NotebookLM 4dd0675e verify confirmed:
- **Spec form SCR-VIII-03 KHÔNG yêu cầu UI hiển thị note BR-AUTH-09**
- BR-AUTH-09 chỉ là **backend constraint** reject login VNeID + UC123 đồng bộ — không phải UI requirement
- Quote NotebookLM: "Trong đặc tả giao diện form tạo/sửa tài khoản (SCR-VIII-03), hệ thống KHÔNG có yêu cầu UI phải hiển thị dòng note cảnh báo này"
- Quote SCR-VIII-03 form fields list: Username / Email / Họ tên / Mật khẩu / Vai trò / Đơn vị / Loại tài khoản / CCCD — **không có note BR-AUTH-09**

**Decision:** Tôi misinterpret spec ban đầu. WITHDRAW. App đúng spec.

**TC liên quan:** TC-TK-V31-04 — cần re-write expected (chỉ test backend constraint qua API)

---

## BUG-PQCN-001 (High, VALID promoted from GAP): Design ma trận chức năng KHÁC spec

**Mô tả:** App design fine-grained permissions (309 checkbox grouped by 15 module). Spec FR-VIII-17 quy định "ma trận hàng = module × cột = 6 quyền (Xem/Thêm/Sửa/Xóa/Phê duyệt/Xuất)".

**Bước tái hiện:**
1. Login qtht_01 → vai trò list
2. Click [Số quyền] link trên 1 role → `/quan-tri/vai-tro/{id}/quyen-han`
3. Quan sát layout

**KQ mong đợi (SRS FR-VIII-17 + SCR-VIII-04):** Ma trận checkbox với 6 cột action + cây menu cột trái.

**KQ thực tế:** 15 module group (Báo cáo / BIEU_MAU / Chi trả / CT_HTPLDN / Đánh giá / Đào tạo / DOANH_NGHIEP / Hỏi đáp / HTPL địa phương / NGUOI_HO_TRO / Quản trị / TU_VAN / Tư vấn viên / Vụ việc), mỗi group có nhiều fine-grained permissions. Total 309 checkbox. KHÔNG có cây menu cột trái + 6 cột action header.

**Status:** **VALID** (promoted from GAP 2026-05-07 sau NotebookLM verify) — NotebookLM confirmed:
- Quote SCR-VIII-04 spec: **"UI BẮT BUỘC dạng ma trận (Checkbox Matrix) với đúng 6 cột thao tác"**
- Quote layout: "Cột trái: Cây menu phân cấp module... 6 cột checkbox hành động: Xem, Thêm, Sửa, Xóa, Phê duyệt, và Xuất"
- Backend fine-grained permission codes là OK (đã đúng pattern `{ENTITY}_{ACTION}`), nhưng **UI BẮT BUỘC ma trận**, không được flat list

App vi phạm UI spec dù backend đúng. Cần dev refactor UI thành ma trận 6 cột (giữ backend permission codes nguyên).

**TC liên quan:** TC-PQCN-001..006

---

## BUG-QMK-001 (Low, VALID): Email validation regex quá strict

**Mô tả:** Page `/auth/forgot-password` reject email "qtht_01@htpldn.test" với "Email không hợp lệ". Email này hợp lệ theo RFC 5322 (underscore + dot trong local part).

**Bước tái hiện:**
1. Mở `/auth/forgot-password`
2. Nhập email = "qtht_01@htpldn.test"
3. Click [Gửi link đặt lại mật khẩu]

**KQ mong đợi (SRS v3.1 FR-VIII-26 line 1262):** Email field "RFC 5322" — chấp nhận underscore + dot.

**KQ thực tế:** Form-level error "Email không hợp lệ" — block submit.

**Status:** VALID — regex validation không match RFC 5322. User production có email format này không reset MK được.

**TC liên quan:** TC-QMK-RST-01 (chặn full flow)

---

## v3.1 SRS sync findings (W1.4 module)

✅ **Implemented đúng:**
- SM-TAIKHOAN thêm trạng thái CHO_PHAN_QUYEN (TC-TK-V31-03 PASS exact)
- BR-AUTH-02 cây 2 tầng (verified seed phase 1 TW + 18 BN + 63 ĐP cùng level)
- FR-VIII-26 page `/auth/forgot-password` + anti-enumerate + token 30 phút
- Link "Quên mật khẩu?" trên SCR đăng nhập

❌ **NOT implemented:**
- BR-AUTH-09 note CB nội bộ trong form tạo TK (BUG-TK-001)
- BR-AUTH-09 disabled "Đồng bộ VNeID" cho TK CB (chưa verify, cần TK detail page)

📭 **Cannot verify (data/infra gap):**
- Workflow kích hoạt TVV/NHT lần đầu (FR-VIII-26)
- SM-TVV/NHT trigger HOAT_DONG đồng thời (TC-QMK-INT-01)
- Token vĩnh viễn vs 30 phút (cần real email flow)
