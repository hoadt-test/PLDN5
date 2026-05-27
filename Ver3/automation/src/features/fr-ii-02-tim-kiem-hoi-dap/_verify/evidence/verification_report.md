# Bug Verification Results

Ngày verify: 2026-04-19T16:03:15.959Z

## BUG-FR2-02-12 — CONFIRMED
**Title:** Ngang cấp BN/ĐP cùng thấy HD
**Severity:** Critical
**Verdict:** `CONFIRMED`
**Observed:** BN (canbo_bn/Bộ KH-ĐT): 20 HD; ĐP (canbo_tinh/Sở TP HN): 20 HD; overlap: 20 HD (HD-20260419-005, HD-20260419-004, HD-20260419-003, HD-20260419-002, HD-20260419-001...)
**Expected:** overlap = 0 (ngang cấp không thấy nhau theo BR-AUTH-03/08)
**Notes:** Vi phạm BR-AUTH-03/08. Cần BE verify query có filter WHERE don_vi_id = session.don_vi_id
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug12-canbo_bn.png`, `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug12-canbo_tinh.png`

## BUG-FR2-02-13 — CONFIRMED
**Title:** QTHT thấy nút [Thêm mới]
**Severity:** High
**Verdict:** `CONFIRMED`
**Observed:** QTHT (qtht_tw) load SCR-II-01: số nút "Thêm mới" = 1, visible = true
**Expected:** QTHT có quyền R only (permission matrix HOI_DAP=R) → không thấy nút Thêm mới
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug13-qtht.png`

## BUG-FR2-02-11 — NOT_A_BUG
**Title:** TW scope < BN scope
**Severity:** High
**Verdict:** `NOT_A_BUG`
**Observed:** canbo_tw: 20 rows (page 1); canbo_bn: 20 rows (page 1)
**Expected:** TW scope ≥ BN scope (BR-AUTH-04 "TW thấy toàn bộ TW+BN+ĐP")
**Notes:** Note: so sánh chỉ trên page 1 (20/page). Để verify chính xác cần so sánh total_count qua API/pagination.
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug11-canbo_tw.png`, `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug11-canbo_bn.png`

## BUG-FR2-02-03 — CONFIRMED
**Title:** Dropdown Lĩnh vực không apply filter
**Severity:** Critical
**Verdict:** `CONFIRMED`
**Observed:** Sau khi chọn Lĩnh vực="Hành chính": 20 rows, unique values = [Dân sự, Hành chính, Đất đai], 6 rows không phải Hành chính
**Expected:** Tất cả rows phải có lĩnh vực = "Hành chính"
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug03-linh-vuc.png`

## BUG-FR2-02-05 — CONFIRMED
**Title:** Date validation tu>den không chặn
**Severity:** High
**Verdict:** `CONFIRMED`
**Observed:** tu=20/04/2026, den=01/04/2026: toasts=0, inline errors=0, rows returned=20
**Expected:** ERR-HD-TK-01 "Ngày bắt đầu phải trước ngày kết thúc" — chặn request hoặc trả empty
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug05-date-validation.png`

## BUG-FR2-02-01 — NOT_A_BUG
**Title:** FTS không unaccent + không case-insensitive
**Severity:** High
**Verdict:** `NOT_A_BUG`
**Observed:** "Test"→20, "test"→20 (case-insensitive=true); "thuế"→20, "thue"→20 (unaccent=true)
**Expected:** upperCount === lowerCount AND thueNoDauCount === thueCoDauCount
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug01-fts.png`

## BUG-FR2-02-09 — PARTIAL
**Title:** URL Sync Filter (BR-UX-01) chưa implement
**Severity:** Medium
**Verdict:** `PARTIAL`
**Observed:** URL before: http://103.172.236.130:3000/hoi-dap → after keyword: http://103.172.236.130:3000/hoi-dap?keyword=Test&page=1 → after lĩnh vực: http://103.172.236.130:3000/hoi-dap?keyword=Test&linhVucId=f29f7d36-8779-47e8-9afe-4e9f4d00d3e6&page=1
**Expected:** URL sync: ?keyword=Test&linh_vuc_id=HANH_CHINH sau khi search
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug09-url-sync.png`

## BUG-FR2-02-06 — CONFIRMED
**Title:** Click Tab "Mới" không chuyển tab
**Severity:** Medium
**Verdict:** `CONFIRMED`
**Observed:** Tab "Mới" tồn tại: YES (2); active tab before click: "Tất cả" → after: "Tất cả"
**Expected:** Click tab "Mới" → active tab chuyển thành "Mới"
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug06-tab-moi.png`

## BUG-FR2-02-08 — INCONCLUSIVE
**Title:** Page size mặc định ≠ 20
**Severity:** Medium
**Verdict:** `INCONCLUSIVE`
**Observed:** Page size selector tồn tại: false; giá trị hiện tại: null/ẩn
**Expected:** Page size mặc định = 20 (BR-DATA-07)
**Notes:** Selector ẩn khi data ít — không verify được mặc định
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug08-page-size.png`

## BUG-FR2-02-10 — CONFIRMED
**Title:** URL invalid param crash tabs
**Severity:** Medium
**Verdict:** `CONFIRMED`
**Observed:** Tabs visible: 0; JS errors: 0 (); body text: "Phần mềm Hỗ trợ Pháp lý Doanh nghiệp Tên đăng nhập * Mật khẩu * Ghi nhớ đăng nhập Quên mật khẩu? Đăn..."
**Expected:** Tabs visible > 0 (trang render bình thường, ignore invalid params)
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug10-tamper-url.png`

## BUG-FR2-02-02 — CONFIRMED
**Title:** Enter trong ô search không trigger search
**Severity:** Low
**Verdict:** `CONFIRMED`
**Observed:** Sau khi nhấn Enter: API call = false
**Expected:** Enter phải trigger search API call (tương đương click [Tìm kiếm])
**Evidence:** `C:\HoaAG\LuatDN5\automation\src\features\fr-ii-02-tim-kiem-hoi-dap\_verify\evidence\bug02-enter.png`
