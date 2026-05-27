# Bug Report — FR-II-09 (Quản lý câu hỏi đã xử lý)

Baseline: 2026-04-19 | 64 TCs | 44 PASS / 11 FAIL / 9 SKIP

**Verify status:** Đã verify lại 6 bug qua `_recon/verify-bugs.spec.ts` (2026-04-19). Kết quả: **5 CONFIRMED**.

## Summary

| Bug ID | Severity | Module | Status | Title |
|---|---|---|---|---|
| BUG-FR2-09-01 | **Critical** | M1, M9 | NEW (dup BUG-FR2-02-12) | BR-AUTH-03 violation — CB BN và CB Tỉnh thấy chung HD (cross-unit leak) |
| BUG-FR2-09-02 | **Critical** | M7, M8 | NEW (dup BUG-FRII01-001) | Keyword search filter không apply |
| BUG-FR2-09-03 | High | M2, M7 | NEW | Date range validation thiếu — tu_ngay > den_ngay không chặn |
| BUG-FR2-09-04 | Medium | M3 | NEW | Click header "Ngày tạo" không đảo sort ASC |
| BUG-FR2-09-06 | Medium | M7 | NEW | Click "Làm mới" giữ keyword trong input nhưng API query không áp keyword |

---

## BUG-FR2-09-01 — Cross-unit data leak (BR-AUTH-03/08)

- **Severity**: Critical (SEC)
- **Priority**: P0
- **Module**: M1 Access, M9 NFR
- **Related TC**: LDN_FR2_09_ACC_06, LDN_FR2_09_NFR_07

### Steps

1. Login account `canbo_bn` (Cán bộ BN — Bộ Kế hoạch và Đầu tư)
2. Vào `/hoi-dap` → click tab **Hoàn thành**
3. Ghi lại danh sách Mã HD
4. Logout, login account `canbo_tinh` (Cán bộ Tỉnh — Sở Tư pháp Hà Nội)
5. Vào `/hoi-dap` → tab Hoàn thành
6. So sánh Mã HD của 2 user

### Expected (SRS BR-AUTH-03, FR-II-09 REQ-09-02)

Ngang cấp (BN ↔ ĐP cùng level nhưng khác đơn vị) **KHÔNG** được thấy chung HD. Kết quả giao: rỗng.

### Actual

CB BN và CB Tỉnh thấy chung **20 HD** (tất cả bản ghi HD-20260417-* và HD-20260419-*), ví dụ:
- `HD-20260419-005`, `HD-20260419-004`, …, `HD-20260417-001`, `HD-20260416-004`

### Evidence
- Screenshot: `test-results/m9-nfr-FR-II-09-M9-NFR-P-d1dab-đơn-vị-không-thấy-data-chéo-fr-ii-09/test-failed-1.png`
- Console log trong test run

### Impact
- Lộ dữ liệu hồ sơ pháp lý giữa các đơn vị hành chính cùng cấp → vi phạm **BR-AUTH-03** "ngang cấp không thấy nhau" + **BR-AUTH-08** "row-level security theo don_vi_id".
- Vi phạm cam kết SEC-04 "Row-level Security".

### Notes
Bug này đã xuất hiện ở FR-II-02 (BUG-FR2-02-12) — root cause backend ORM query không áp scope don_vi_id. FR-II-09 dùng chung endpoint → bug lan sang.

---

## BUG-FR2-09-02 — Keyword filter không apply

- **Severity**: Critical
- **Priority**: P0
- **Module**: M7 Error, M8 Export
- **Related TC**: LDN_FR2_09_ERR_02, LDN_FR2_09_EXP_03

### Steps

1. Login `canbo_tw`
2. `/hoi-dap` → tab Hoàn thành → thấy ví dụ 2 bản ghi
3. Gõ keyword = `__no_match_xyz_123` (chuỗi random không match nội dung nào)
4. Click Tìm kiếm

### Expected (SRS BR-DATA-08, REQ-09-04, INF-HD-TK-01)

- Empty state "Không tìm thấy hỏi đáp phù hợp" hoặc pagination "0-0 / 0"
- Bảng rỗng 0 dòng

### Actual

Bảng vẫn hiển thị 2 dòng nguyên thủy (keyword không được gửi hoặc backend bỏ qua).

### Evidence
- `test-results/m7-error-FR-II-09-M7-Emp-*-Empty-state-*/test-failed-1.png`
- `test-results/m8-export-FR-II-09-M8-Xu-*-có-cảnh-báo-hoặc-disabled-*/test-failed-1.png`

### Impact
- Tra cứu theo keyword/ma_hoi_dap không khả dụng — chức năng chính của FR-II-09 (phục vụ đối chiếu khiếu nại) bị hỏng.

### Notes
Đã log ở FR-II-01 (BUG-FRII01-001 High). Confirm lại ở FR-II-09 cùng page `/hoi-dap`.

---

## BUG-FR2-09-03 — Date range validation thiếu

- **Severity**: High
- **Priority**: P1
- **Module**: M2, M7
- **Related TC**: LDN_FR2_09_FIL_09, LDN_FR2_09_ERR_01

### Steps

1. Login `canbo_tw` → `/hoi-dap` → tab Hoàn thành
2. Nhập **Từ ngày** = `20/04/2026` (tương lai), **Đến ngày** = `18/04/2026` (trước Từ ngày)
3. Click Tìm kiếm

### Expected (SRS ERR-HD-TK-01)

- Toast đỏ hoặc inline message: "Ngày bắt đầu phải trước ngày kết thúc"
- Field `tu_ngay` border đỏ
- KHÔNG gọi API

### Actual

- Không có toast, không có inline error
- Form submit bình thường, API được gọi

### Impact
- UX khó chịu: user không biết input sai → backend có thể crash hoặc trả rỗng không rõ lý do
- Vi phạm cam kết validation client-side

---

## BUG-FR2-09-04 — Sort header "Ngày tạo" không đảo sort

- **Severity**: Medium
- **Priority**: P2
- **Module**: M3
- **Related TC**: LDN_FR2_09_LST_07

### Steps

1. Login `canbo_tw` → `/hoi-dap` → tab Hoàn thành (sort mặc định DESC — LST_06 PASS ✓)
2. Click header **Ngày tạo**
3. Kỳ vọng: thứ tự đảo ASC (13/04/2026 20:41 → 13/04/2026 21:50)

### Actual

Sau click, thứ tự vẫn DESC: 21:50 → 20:41 — header không đảo.

### Evidence
- Screenshot trong test-results folder
- Sort icon `▲/▼` có thể không có indicator

### Impact
- User không thể sort ASC theo ngày tạo → giới hạn khả năng tra cứu hồ sơ cũ

---

## BUG-FR2-09-06 — "Làm mới" không áp keyword filter hiện tại

- **Severity**: Medium
- **Priority**: P2
- **Module**: M7
- **Related TC**: LDN_FR2_09_ERR_04

### Steps

1. `/hoi-dap` → tab Hoàn thành
2. Gõ keyword = `HD` → Tìm kiếm → kết quả 2 dòng
3. Click **Làm mới**

### Expected (SRS MH-02.1 hàng 4, Ambiguity Q8)

"Làm mới" = re-query với filter hiện tại. Input keyword giữ "HD", results giữ 2 dòng.

### Actual

- Input keyword VẪN hiển thị "HD" (UI giữ)
- Nhưng results = 0 dòng (API call bỏ qua keyword param)

### Impact
- User hiểu lầm: nhìn input thấy còn keyword, nhưng data đã reset → trải nghiệm bối rối
- Inconsistency giữa UI state và query state

---

## Cross-FR bugs

| Bug | Shared với FR | Notes |
|---|---|---|
| BUG-FR2-09-01 | BUG-FR2-02-12 (FR-II-02) | Root: backend ORM query thiếu scope filter don_vi_id |
| BUG-FR2-09-02 | BUG-FRII01-001 (FR-II-01) | Root: search endpoint không áp keyword param |

## Recommendations

**Ưu tiên P0 (fix gấp):**
1. Fix cross-unit leak (BUG-FR2-09-01) — backend: áp `WHERE don_vi_id IN (user_scope)` trong query list HD
2. Fix keyword filter (BUG-FR2-09-02) — backend: đảm bảo query truyền keyword param vào WHERE clause FTS

**Ưu tiên P1:**
3. Date validation (BUG-FR2-09-03) — frontend: thêm validator khi submit form
4. Làm mới + filter (BUG-FR2-09-06) — frontend: ensure refresh button reuses current filter state

**Ưu tiên P2-P3:**
5. Sort header (BUG-FR2-09-04) — frontend: bind onClick header với sort state toggle

---

_Bug tracking: ghi nhận từ automation run 2026-04-19 trên commit app hiện tại._
