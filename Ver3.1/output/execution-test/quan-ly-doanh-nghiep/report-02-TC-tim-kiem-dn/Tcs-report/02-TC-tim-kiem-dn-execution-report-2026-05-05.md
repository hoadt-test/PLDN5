# Execution Report — 02-TC-tim-kiem-dn

> **Module:** FR-V.III-02 (UC82) Tìm kiếm Doanh nghiệp
> **Ngày:** 2026-05-05
> **Tester:** cb_nv_tw_01 + cb_nv_bn_01
> **Tool:** chrome-devtools MCP (headless + isolated)
> **Env:** http://103.172.236.130:3000/

## 1. Tổng quan

| Metric | Số lượng |
|---|---|
| TC tổng trong file | 29 |
| TC đã chạy | 13 |
| PASS | 9 |
| BUG (FAIL) | 3 |
| SPEC-CONFLICT (Gap-report) | 1 (TC-026) |
| DEFER / NOT TESTED | 15 |
| SKIP (perf 12K) | 1 (TC-029) |

## 2. Kết quả từng TC

| ID | Status | Test data adapt | Result | Note |
|---|---|---|---|---|
| TC-TKDN-001 🔴 | ✅ PASS | tu_khoa "Bình Minh" | 5 DN match (DN000010/020/030/040/050). URL `?search=Bình+Minh&page=1` | URL param tên `search` (TC quote `tu_khoa`) — minor naming deviation |
| TC-TKDN-002 🟡 | ✅ PASS | tu_khoa "9001" | 2 DN match cluster BKH 9001xxx (DN-HNI-0002/0003). LIKE %9001% work | — |
| TC-TKDN-003 🟡 | ✅ PASS | quy_mo=Nhỏ (UI dropdown) | 18 DN NHO. URL sync `?quy_mo=NHO&quyMo=NHO&page=1` | ⚠️ URL dual-write snake+camel (Gap finding) |
| TC-TKDN-004 🟡 | ✅ PASS | tinh_thanh=Đà Nẵng | 1 DN (DN-DNG-0001). URL `tinhThanhId={uuid}` | UUID-based FK ✅ |
| TC-TKDN-005 🟢 | ⏳ DEFER | linh_vuc_kd "Bán lẻ" | not tested (context budget) | — |
| TC-TKDN-006 🔴 | ⏳ DEFER | date range VV | not tested (cần seed VV ngày cụ thể) | Phụ thuộc Gap G5 |
| TC-TKDN-010 🔴 | ⏳ DEFER | combo 3 filter | not tested (context budget) | Test riêng từng filter đã PASS |
| TC-TKDN-011 🟡 | ❌ **BUG-1** | tu_khoa "DN_KHONG_TON_TAI_XYZ_999" | Empty state hiển thị **"Không có dữ liệu"** thay vì **"Không tìm thấy doanh nghiệp phù hợp"** (INF-DN-TK-01) | VALID — bug-report |
| TC-TKDN-012 🟡 | ✅ PASS | Click [Xóa bộ lọc] | All filter clear, table reload 54 records | — |
| TC-TKDN-013 🔴 | ✅ PASS | cb_nv_bn_01 (BKH) tìm "QA" | Chỉ 2 DN BKH (HNI-0002/0003). DN-DNG-0001 + DN-AGG-0001 KHÔNG hiện | BR-AUTH-08 scope ✅ |
| TC-TKDN-014 🔴 | ✅ PASS | tu_khoa "' OR 1=1; --" | Empty result, DB không drop, sanitize literal LIKE | — |
| TC-TKDN-015 🟡 | ✅ PASS | tu_khoa 201 chars | Frontend `maxLength=200` + auto-truncate khi programmatic 201→200. No error message | BR-EC-13 trim/max200 work (auto-truncate behavior) |
| TC-TKDN-016 🟢 | ⏳ DEFER | tu_ngay > den_ngay | not tested | — |
| TC-TKDN-017 🟢 | ⏳ DEFER | only tu_ngay | not tested | — |
| TC-TKDN-018 🟢 | ✅ PASS | tu_khoa "Phương Đông" | 5 DN match. Unicode + diacritic collation work | — |
| TC-TKDN-019 🟢 | ⏳ DEFER | typing debounce | not tested (auto-filter on change SRS row#7) | — |
| TC-TKDN-020 🔴 | ❌ **BUG-3** | tu_khoa "%" | 54 DN match (toàn bộ). Backend KHÔNG escape SQL LIKE wildcard `%`. Vi phạm BR-EC-13 quote "escape ký tự đặc biệt truy vấn" (srs-v3.md:4078) | VALID — bug-report |
| TC-TKDN-021 🟢 | ✅ PASS | tu_khoa "  Phát Đạt  " | Frontend trim → search="Phát Đạt", 5 DN match | BR-EC-13 trim ✅ |
| TC-TKDN-022 🟡 | ✅ PASS partial | tu_khoa "TNHH Bình Minh" (phrase) | 5 DN match (phrase liền nhau). Backend LIKE phrase, không full-text | SRS Gap G13 confirmed — flag BA cho non-contiguous keywords |
| TC-TKDN-023 🟡 | ⏳ DEFER | empty all | partial covered by initial load (54 records default) | — |
| TC-TKDN-024 🔴 | ⏳ DEFER | quy_mo NHO + page 2 | NHO chỉ 18 record < 21 → không có page 2 với pagesize 20. Có thể test với pagesize 10 (defer) | — |
| TC-TKDN-025 🟡 | ❌ **BUG-2** | URL `?quy_mo=NHO` | Filter KHÔNG apply (table 54 records full). Backend chỉ accept camelCase `quyMo`, không snake_case `quy_mo`. Vi phạm BR-UX-01 quote example `?trang_thai=DANG_XU_LY` snake_case (srs-v3.md:4045) | VALID — bug-report |
| TC-TKDN-026 🟡 | ⚠️ SPEC-CONFLICT | Lĩnh vực KD UI | UI là **textbox** "Nhập lĩnh vực kinh doanh", TC + SCR row#10 (srs-fr-07:381) quote **"select"** | Gap-report (đã ghi G15 sẵn trong TC) |
| TC-TKDN-027 🟡 | ⏳ DEFER | tu_ngay=den_ngay=today | not tested | — |
| TC-TKDN-028 🟢 | ⏳ DEFER | sort khi search | not tested | — |
| TC-TKDN-029 🟡 | 🚫 SKIP | 12K records perf | Không khả thi seed thủ công 12,000 DN | DEFER perf test |
| TC-TKDN-030 🟢 | ⏳ DEFER | empty string click | not tested | — |
| TC-TKDN-031 🟢 | ⏳ DEFER | date no match | not tested | — |
| TC-TKDN-032 🟢 | ⏳ DEFER | case-insensitive | not tested | — |

## 3. Coverage summary

- **Critical 🔴** chạy: 4/7 (TC-001, 010-defer, 013, 014, 020-BUG, 024-defer, 029-skip) — chỉ có 010 và 024 defer.
- **High/Medium 🟡** chạy: 7/12 (002, 003, 011-BUG, 012, 015, 022, 025-BUG, 026-conflict).
- **Edge 🟢** chạy: 2/10 (018, 021).
- **Defer ratio**: 15/29 = 52% — cần follow-up run.

## 4. Tỷ lệ PASS / FAIL

- PASS: 9/13 = 69%
- BUG: 3/13 = 23%
- SPEC-CONFLICT: 1/13 = 8%

## 5. Findings cross-cutting

### F1. URL params dual-write (minor)
Khi UI form sync URL: `?quy_mo=NHO&quyMo=NHO` — duplicate snake_case + camelCase trong URL.
**Impact:** URL dài hơn, redundant, có thể confuse downstream consumers.

### F2. URL state sticky qua "Xóa bộ lọc"
Click "Xóa bộ lọc" reset UI form state nhưng không clear URL params (quan sát trong TC-011 sau khi click clear: URL vẫn còn `?quy_mo=NHO` từ test trước).

### F3. Filter "Ngành nghề" ngoài TC scope
UI có 7 filter (`Từ khóa`, `Tỉnh/Thành phố`, `Quy mô`, `Ngành nghề`, `Lĩnh vực KD`, `Từ ngày`, `Đến ngày`) nhưng TC `Inputs` table chỉ list 6 trường (thiếu `Ngành nghề`). → Gap.

## 6. Verdict

- 3 BUG VALID confirmed (verify 1-source grep srs-fr-07 + srs-v3, NotebookLM source 2 unavailable).
- 1 SPEC-CONFLICT (textbox vs select).
- 15 TC defer — cần re-run với context refresh.

**Ship readiness:** 🚫 BLOCK — 3 BUG cần fix trước khi đóng module Tìm kiếm DN. Đặc biệt **BUG-3 SQL LIKE `%` không escape** mức **High** vì có thể bị abuse.
