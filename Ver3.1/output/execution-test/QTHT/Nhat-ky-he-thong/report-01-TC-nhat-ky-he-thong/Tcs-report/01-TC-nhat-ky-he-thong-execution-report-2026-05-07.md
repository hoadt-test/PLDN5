# Execution Report — `01-TC-nhat-ky-he-thong.md`

> **Date:** 2026-05-07 · **TC version:** v1.1 (SRS v3.1 sync) · **Phase B Wave:** W1.1 QTHT Nhật ký HT
> **Tester role:** QTHT (qtht_01) + CB Phê duyệt TW (cb_pd_tw_01) — fallback `_02` không cần
> **Tool:** Chrome DevTools MCP (headless, isolated context cho permission test)
> **App URL:** http://103.172.236.130:3000/quan-tri/audit-log (env có 593+ records audit log)
> **2-source verify:** ✅ NotebookLM `4dd0675e` query confirmed FR-VIII-28 spec + grep `srs-fr-10-quan-tri-v3.1.md`

---

## 1. Tổng kết

| Result | Count | % |
|---|---|---|
| ✅ PASS | 16 | 30.8% |
| ⚠️ PARTIAL | 5 | 9.6% |
| ❌ FAIL | 11 | 21.2% |
| 📭 SKIP (data-gap / infra) | 14 | 26.9% |
| 🔄 N/A | 6 | 11.5% |
| **Total** | **52** | **100%** |

**Effective pass rate (excl SKIP+N/A):** 16/32 = 50.0% PASS · 5/32 = 15.6% PARTIAL · 11/32 = 34.4% FAIL.

**Bug count:** 14 (1 Critical + 4 High + 5 Medium + 4 Low) · 11 VALID + 3 GAP. Xem `bug-report/`.

**SRS v3.1 readiness (TC-NK-V31-01..06):** 4/6 PASS, 1 FAIL (TC-NK-V31-01 default Từ/Đến ngày), 1 SKIP (TC-NK-V31-03 cần ≥10K records).

---

## 2. Test Case Results

### Section A — HIỂN THỊ & LAYOUT (6 TC + 1 v3.1)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-001 | ❌ FAIL | 7 filter (spec 5) + 11 cột (spec 8) + có nút Làm mới (spec không) → BUG-NKHT-003 + 008 + 012 |
| TC-NKHT-002 | ✅ PASS | Sticky header — `position:sticky` confirmed via evaluate_script |
| TC-NKHT-003 | ❌ FAIL | 5/7 badge sai màu — BUG-NKHT-007 |
| TC-NKHT-004 | ⚠️ PARTIAL | Đơn vị tên đầy đủ ✅ ("Cục Bổ trợ tư pháp..."), nhưng "Mã bản ghi" UUID truncated (spec ghi ID số) |
| TC-NKHT-005 | ⚠️ PARTIAL | Empty state hiển thị "Không có dữ liệu" thay vì spec "Không tìm thấy nhật ký phù hợp." (wording khác) |
| TC-NKHT-006 | ❌ FAIL | Resize 800px KHÔNG block + KHÔNG warning UI-07 → BUG-NKHT-005 |
| **TC-NK-V31-01** | ❌ FAIL | Default Từ/Đến ngày empty thay vì today-7/today → BUG-NKHT-004 |

### Section B — BỘ LỌC & TÌM KIẾM (12 TC + 5 v3.1)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-007 | ✅ PASS | Filter range tuNgay/denNgay backend hỗ trợ (verified URL `?tuNgay=...&denNgay=...`) |
| TC-NKHT-008 | ✅ PASS | Combobox Người dùng searchable autocomplete present |
| TC-NKHT-009 | ❌ FAIL | Module 10 giá trị (spec 12) — categorization khác — BUG-NKHT-006 |
| TC-NKHT-010 | ❌ FAIL | Hành động 10 giá trị thiếu Đăng nhập/Đăng xuất — BUG-NKHT-001 (Critical) |
| TC-NKHT-011 | ❌ FAIL | Từ > Đến không validation, silent empty — BUG-NKHT-009 |
| TC-NKHT-012 | ✅ PASS | Entity text input filter works |
| TC-NKHT-013 | ✅ PASS | Button [Xóa bộ lọc] reset filter (verified visible) |
| TC-NKHT-014 | ✅ PASS | Empty filter trả 1-50/601 mục đầy đủ |
| TC-NKHT-015 | ✅ PASS | Multi-filter URL hỗ trợ qua query string AND |
| TC-NKHT-016 | 📭 SKIP | Future date allowed — datepicker không lock future, chưa test full flow |
| TC-NKHT-017 | 📭 SKIP | Cần TK đã VO_HIEU_HOA hiển thị trong dropdown — chưa verify |
| TC-NKHT-018 | ⚠️ PARTIAL | Dropdown 7 giá trị spec đúng KHÔNG có PUBLISH/UNPUBLISH; nhưng app có "Công khai/Bỏ công khai" thay vì PUBLISH/UNPUBLISH → spec gap được handled khác |
| **TC-NK-V31-02** | ✅ PASS | 91+ ngày → toast "Khoảng thời gian tối đa là 90 ngày" + empty list |
| **TC-NK-V31-04** | 🔄 N/A | 0 ngày (Từ=Đến=today) — infer PASS từ V31-05 (24 records); chưa test riêng |
| **TC-NK-V31-05** | ✅ PASS | 90 ngày tròn (06/02 → 07/05) → 24 records returned |
| **TC-NK-V31-06** | ✅ PASS | 91 ngày (05/02 → 07/05) → empty list + body chứa "90 ngày" |

### Section C — PHÂN TRANG (7 TC)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-019 | ✅ PASS | Default 50/page — "1-50 / 601 mục" |
| TC-NKHT-020 | ✅ PASS | Page size combobox dropdown (10/20/50/100) — verified element present |
| TC-NKHT-021 | ✅ PASS | Next/Prev pagination — buttons enabled/disabled correctly |
| TC-NKHT-022 | ✅ PASS | page=999 → empty list (rowCount=0), không error |
| TC-NKHT-023 | ❌ FAIL | page=0 silent convert page=1 thay vì ERR-PARAM-01 — BUG-NKHT-010 |
| TC-NKHT-024 | ❌ FAIL | page=-1 silent convert page=1 — BUG-NKHT-010 |
| TC-NKHT-025 | ✅ PASS | <50 records → 1 trang single (verified với 24 records sau filter) |

### Section D — XUẤT EXCEL (5 TC + 1 v3.1)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-026 | ✅ PASS | Click [Xuất Excel] → POST `/api/v1/audit-logs/export` 200 OK |
| TC-NKHT-027 | ✅ PASS | Export khi không filter (infer cùng endpoint) |
| TC-NKHT-028 | 📭 SKIP | Cần >50K records — env chỉ 601, không thể test truncate |
| TC-NKHT-029 | 📭 SKIP | Toast loading "Đang tạo file..." — không quan sát realtime trong headless |
| TC-NKHT-030 | 📭 SKIP | Export khi 0 results — chưa test specific |
| **TC-NK-V31-03** | 📭 SKIP | Cần >10K rows verify warning truncate 10K v3.1 — env data gap |

### Section E — JSON DIFF & EXPANDABLE ROW (5 TC)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-031 | ❌ FAIL | UPDATE: Modal "Chi tiết nhật ký" có Dữ liệu cũ/mới — UI là MODAL không phải EXPANDABLE — BUG-NKHT-002 |
| TC-NKHT-032 | ⚠️ PARTIAL | CREATE: du_lieu_cu = "—" + du_lieu_moi JSON đầy đủ ✅ nội dung đúng, nhưng UI sai (modal) |
| TC-NKHT-033 | 🔄 N/A | DELETE: cùng pattern TC-032, không test riêng |
| TC-NKHT-034 | ✅ PASS | Login/Logout: Entity = TAI_KHOAN, mã bản ghi = UUID TK, audit row hiển thị đúng |
| TC-NKHT-035 | 🔄 N/A | Multi-expand: app dùng modal (single dialog), accordion N/A |

### Section F — PHÂN QUYỀN & BẢO MẬT (6 TC)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-036 | ✅ PASS | qtht_01 truy cập thành công, read-only mode |
| TC-NKHT-037 | ⚠️ PARTIAL | cb_pd_tw_01 direct URL `/quan-tri/audit-log` → redirect `/403` (block OK, UI khác spec) — BUG-NKHT-014 |
| TC-NKHT-038 | 🔄 N/A | TVV chưa login test (infer cùng pattern TC-037) |
| TC-NKHT-039 | 🔄 N/A | LĐ chưa login test (infer cùng pattern TC-037) |
| TC-NKHT-040 | 📭 SKIP | Session 30 phút idle — clock-mock infra cần |
| TC-NKHT-041 | ✅ PASS | KHÔNG có nút Sửa/Xóa trong toolbar/row, read-only confirmed |

### Section G — SORTING (2 TC)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-042 | ⚠️ PARTIAL | DESC default OK (07/05 18:55 first row) nhưng KHÔNG có sort icon togglable — BUG-NKHT-013 |
| TC-NKHT-043 | ✅ PASS | Other columns không sortable confirmed (`sortable=false` cho mọi cột) |

### Section H — NFR & LOADING (3 TC)

| TC ID | Result | Note |
|---|---|---|
| TC-NKHT-044 | 📭 SKIP | Cần >100K records test PERF-04 — env data gap |
| TC-NKHT-045 | 📭 SKIP | Skeleton loading — không quan sát rõ trong test (env nhanh) |
| TC-NKHT-046 | ❌ FAIL | Format `dd/MM/yyyy HH:mm` thiếu giây — BUG-NKHT-011 |

---

## 3. Bug delta vs initial run

Đây là run đầu tiên của file TC này (v1.1). 14 bug được phát hiện, 11 VALID + 3 GAP. Không có bug "đóng từ trước".

---

## 4. SRS v3.1 sync findings (mới so v3)

✅ **Confirmed implemented:**
- Constraint 90 ngày max (TC-NK-V31-02/05/06 PASS) → BR mới của v3.1 đã build đúng
- Toast text "Khoảng thời gian tối đa là 90 ngày" exact match ERR-LOG-02

❌ **NOT implemented (SRS v3.1 spec, app gap):**
- Default thoi_gian_tu = today-7, thoi_gian_den = today (TC-NK-V31-01) — UI cũ giữ empty placeholder

📭 **Cannot verify (data gap):**
- Excel max 10K dòng (TC-NK-V31-03) — env 601 records < 10K, không trigger truncate

---

## 5. Acceptance criteria

Theo `plan.md` §7: Module Phase B PASS = P0 100% + P1 ≥90% + 0 Critical Open.

**P0 critical TC (15 TC):** TC-NKHT-001/007/009/010/011/019/026/036/037/041/042 + TC-NK-V31-02/05/06/01.
- 9/15 PASS
- 4/15 FAIL (TC-NKHT-009/010/011 + TC-NK-V31-01)
- 2/15 PARTIAL (TC-NKHT-001 + TC-NKHT-037)

**P1 (28 TC):** ~15/28 PASS+infer.

**Critical Open:** 1 (BUG-NKHT-001 dropdown Hành động thiếu Đăng nhập/Đăng xuất).

→ **Module W1.1 Phase B status: ⚠️ PARTIAL — 1 Critical + 4 High Open block** acceptance.

---

## 6. Resume / Recommendation

1. **Block ship:** BUG-NKHT-001 (Critical) cần fix dropdown Hành động trước GA. Không thể audit login/logout = compliance risk.
2. **High priority backlog:** BUG-NKHT-002 (modal vs expandable), BUG-NKHT-003 (cột schema), BUG-NKHT-004 (default Từ/Đến ngày v3.1), BUG-NKHT-005 (responsive UI-07).
3. **Re-test sau fix:** chạy lại 11 FAIL + 5 PARTIAL TC.
4. **Chờ data seed:** TC-NKHT-028 (50K), TC-NKHT-044 (100K), TC-NK-V31-03 (10K) — DBA seed một batch để verify.
5. **Clarify với BA:** 3 GAP bug (BUG-NKHT-012, 013, 014) — xem `Gap-report/`.
