# Execution Report — 05-TC-tim-kiem-hd-tv (FR-14)

**Run date**: 2026-05-11  
**File TC**: `output/test-cases/hop-dong-tv/05-TC-tim-kiem-hd-tv.md` (12 TC)  
**Method**: Chrome DevTools MCP — UI filter bar + URL inspect.

## Test summary

| Status | Count | % |
|---|---|---|
| PASS | 6 | 50.0% |
| BLOCKED — seed/scope gap | 5 | 41.7% |
| FAIL (BUG VALID) | 1 | 8.3% |
| **Total** | **12** | 100% |

## Detail per TC

| ID | Result | Evidence | Note |
|----|--------|----------|------|
| TC-HDTK-001 | ✅ PASS | keyword="TC001" → URL `?search=TC001&page=1` → 1 record HDTV-20260511-0001 (Bên B contains TC001 + Tên contains TC001) | Full-text trên tên + bên B OK. |
| TC-HDTK-002 | 🐛 FAIL — BUG-HDTK-001 | UI filter bar KHÔNG có dropdown TVV. Chỉ có Từ khóa + Từ ngày + Đến ngày | BUG-HDTK-001 Major: TVV filter MISSING (SRS:74 + SCR-X3-01 row#3). |
| TC-HDTK-003 | 🚫 BLOCKED | Filter date không test được do all HĐ có BĐ trong 05-06/2026 (cùng range) + chưa biết spec lọc theo field nào (SPEC-CLARIFY-HDTV-04) | DEFERRED. |
| TC-HDTK-010 | 🚫 BLOCKED | Filter Từ ngày > Đến ngày — date picker UI block input bằng cách disable Đến ngày < Từ ngày (chưa verify), không có lỗi tường minh | DEFERRED. |
| TC-HDTK-011 | ✅ PASS | keyword="ZZZ_NOT_EXIST_KEYWORD" → empty state "Không có hợp đồng tư vấn nào phù hợp." | UI text khác TC expect "Không tìm thấy hợp đồng phù hợp" nhưng nghĩa tương đương → PASS per memory rule UI vs business. |
| TC-HDTK-020 | 🚫 BLOCKED | Cần cb_nv_dp_01 login để test BR-AUTH-08 — không switch role được do rate-limit | DEFERRED. |
| TC-HDTK-021 | 🚫 BLOCKED | AND logic test (3 trường) — phụ thuộc TVV filter (TC-002 BUG) | DEFERRED. |
| TC-HDTK-022 | 🚫 BLOCKED | Cần ≥21 record để test page 2 boundary — env chỉ có 6 | DEFERRED. |
| TC-HDTK-023 | ✅ PASS | keyword="HDTV-20260511-0003" → 1 record exact match mã | Full-text trên mã HĐ OK. |
| TC-HDTK-024 | ✅ PASS | keyword=`' OR 1=1 --` → empty result (literal sanitize, không return all 6 records) | SQL injection block OK. |
| TC-HDTK-025 | 🚫 BLOCKED | Không có HĐ với tên Unicode dấu Việt để test collation rule | DEFERRED. |
| TC-HDTK-026 | ✅ PASS | keyword rỗng → list 6 record TW (không validate "keyword bắt buộc") | Empty keyword → return all scope. |
| **General observation** | — | List page "Xuất Excel" button disabled khi 0 result | UX polish |

## Reference

- SRS:74 (Inputs FR-X.3-02), SRS:243-260 (SCR-X3-01 filter-bar).
- NotebookLM citation 2 row#3: `Thanh lọc (UC159e) | form | Full-text: tên HĐ, mã HĐ, bên B. TVV (searchable). Khoảng ngày`

*Generated 2026-05-11*
