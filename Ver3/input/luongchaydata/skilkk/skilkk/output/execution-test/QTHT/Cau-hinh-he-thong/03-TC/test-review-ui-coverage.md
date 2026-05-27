# Test Review — UI Coverage Audit cho `03-TC-mau-phan-hoi.md`

| Thông tin | Giá trị |
|-----------|---------|
| **File review** | [03-TC-mau-phan-hoi.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) (19 TC: TC-MPH-001..018 + TC-MPH-019) |
| **Scope review** | UI field coverage — đối chiếu TC với các UI element thực tế trên Tab 3 Mẫu phản hồi |
| **Reviewer** | QA Automation via Claude Code (Master Test Architect mode) |
| **Ngày** | 2026-04-21 |
| **Môi trường tham chiếu** | http://103.172.236.130:3000/quan-tri/cau-hinh?tab=mau-phan-hoi (verify qua qtht_tw_5 Round 1+2) |
| **Câu hỏi review** | "Có TC check UI cho các trường có trên màn hình không? (các trường tìm kiếm, các cột bảng)" |

---

## 0. Verdict (đọc 10 giây)

**⚠️ UI COVERAGE GAP — 40% UI element CÓ TC, 60% CHƯA CÓ TC.**

| Nhóm UI | Số element | Có TC | Chưa có TC | Độ phủ |
|---------|-----------:|------:|-----------:|-------:|
| Search toolbar (ngoài spec) | 7 | 0 | 7 | **0%** |
| Table columns | 7 | 4 | 3 | **57%** |
| Form Modal fields | 5 | 5 | 0 | **100%** |
| Modal buttons | 2 | 1 | 1 | **50%** |
| Row actions | 2 | 2 | 0 | **100%** |
| Table behaviors (sort/pagination) | 3 | 1 | 2 | **33%** |
| **Tổng** | **26** | **13** | **13** | **50%** |

**Gap chính (must-add):** Toàn bộ search + filter UI đang tồn tại trên Tab 3 (7 element) đều không có TC. TC-MPH-010 chỉ check **absence** (phủ định) theo spec L6, không cover behavior của 7 element nếu BA-FE decide accept search vào spec.

**Khuyến nghị:** Bổ sung tối thiểu **9 TC mới** (liệt kê ở §4) để đạt UI coverage ≥ 85%.

---

## 1. UI Elements Inventory (từ verify thực tế)

Dữ liệu từ `evaluate_script` Round 1+2 session test:

### 1.1 Search/Filter toolbar (7 element)

| # | UI Element | Attributes (verified) |
|--:|-----------|----------------------|
| 1 | Input keyword | `<input id="keyword" placeholder="Nhập từ khóa tìm kiếm..." maxlength="200" type="text">` |
| 2 | Select "Lĩnh vực PL" | combobox, 10 options (7 nghiệp vụ + 3 test-data leak) |
| 3 | Select "Loại mẫu" | combobox, 2 options: "Mẫu câu hỏi", "Mẫu phản hồi" |
| 4 | Select "Trạng thái" | combobox, 2 options: "Kích hoạt", "Vô hiệu hóa" |
| 5 | Button "Tìm kiếm" | `ant-btn-primary`, submit filter + update URL |
| 6 | Button "Xóa bộ lọc" | `ant-btn-default`, reset state |
| 7 | Button "Làm mới" | `ant-btn-default`, refresh data |

### 1.2 Table columns (7 cột)

| # | Cột | Có trong SRS L21? | Có trong SRS L11-19 (bảng Trường dữ liệu)? |
|--:|-----|:-:|:-:|
| 1 | Tên mẫu | ✅ | ✅ (ten_mau) |
| 2 | Lĩnh vực PL | ✅ (spec ghi "Lĩnh vực") | ✅ (linh_vuc_id) |
| 3 | Loại | ❌ (spec L21 nói thiếu Loại) | ✅ (loai) |
| 4 | Số lần sử dụng | ❌ | ❌ |
| 5 | Trạng thái | ✅ | ✅ (trang_thai) |
| 6 | Ngày tạo | ❌ | ❌ |
| 7 | Hành động | ✅ | — (action column) |

### 1.3 Form Modal fields (5 field theo SRS L11-19)

Chưa verify được trên UI thực tế do BUG-MPH-001 block Modal. Dưới đây là theo spec:

| # | Field | Kiểu | Required | SRS ref |
|--:|-------|------|:-:|---------|
| 1 | ten_mau | text input | ✅ | L15 |
| 2 | linh_vuc_id | select dropdown | ✅ | L16 |
| 3 | noi_dung_mau | Rich Text editor | ✅ | L17 |
| 4 | loai | enum (MAU_CAU_HOI / MAU_PHAN_HOI) | ✅ | L18 |
| 5 | trang_thai | toggle (KICH_HOAT / VO_HIEU_HOA) | ✅ | L19 |

### 1.4 Modal buttons (2)

- [Hủy] — đóng modal không lưu (L7 spec)
- [Lưu] — submit form (L7 spec)

### 1.5 Row actions (2 — khi có data)

- [Sửa] — mở Modal Edit (L21 spec "Hành động")
- [Xóa] — confirm + soft delete (L21 spec)

### 1.6 Table behaviors

- Sort theo cột (click header)
- Pagination (BR-DATA-07, default 20/page)
- Empty state ("Không có dữ liệu")

---

## 2. TC Coverage Matrix (19 TC hiện có vs 26 UI element)

### 2.1 Ma trận chi tiết

Legend: ✅ Có TC direct · ⚠️ Có TC indirect/partial · ❌ Không có TC.

| UI Element | TC phủ | Status | Gap |
|-----------|--------|:-:|-----|
| **SEARCH TOOLBAR** | | | |
| 1. Keyword input | TC-MPH-010 (verify absence), TC-MPH-019 step 6 (verify absence) | ⚠️ | Chỉ verify KHÔNG có (per spec L6). Chưa cover: search với keyword hợp lệ, keyword rỗng, keyword >200 char, keyword đặc biệt (SQL injection, Unicode), keyword match 0 kết quả, keyword match nhiều |
| 2. Filter Lĩnh vực PL | — | ❌ | Không có TC nào |
| 3. Filter Loại mẫu | — | ❌ | Không có TC nào |
| 4. Filter Trạng thái | — | ❌ | Không có TC nào |
| 5. Button Tìm kiếm | — | ❌ | Không có TC nào |
| 6. Button Xóa bộ lọc | — | ❌ | Không có TC nào |
| 7. Button Làm mới | — | ❌ | Không có TC nào |
| **TABLE COLUMNS** | | | |
| 8. Cột Tên mẫu | TC-MPH-019 step 1 | ✅ | — |
| 9. Cột Lĩnh vực PL | TC-MPH-019 step 1, TC-MPH-013 (orphan) | ✅ | Minor: rename "Lĩnh vực" → "Lĩnh vực PL" không phải TC, chỉ observation |
| 10. Cột Loại | TC-MPH-009, TC-MPH-019 step 1 | ✅ | Cần TC kiểm tra format hiển thị: raw enum (`MAU_CAU_HOI`) hay localized (`Mẫu câu hỏi`)? |
| 11. Cột Số lần sử dụng | — | ❌ | Cột mới không có trong SRS, 0 TC. Thiếu TC: format number, edge = 0, increment khi CB NV prefill, cascade khi xóa mẫu |
| 12. Cột Trạng thái | TC-MPH-017 (toggle) | ✅ | Cần TC kiểm tra visual render: "Kích hoạt" vs "Vô hiệu hóa" có color/icon khác? |
| 13. Cột Ngày tạo | — | ❌ | Cột mới không có trong SRS, 0 TC. Thiếu: format (dd/MM/yyyy vs ISO), timezone UTC+7, sort ASC/DESC |
| 14. Cột Hành động | TC-MPH-019 step 2, TC-MPH-003 (Sửa), TC-MPH-004 (Xóa) | ✅ | Cần TC hover state, tooltip |
| **FORM MODAL FIELDS** | | | |
| 15. ten_mau | TC-MPH-005 (empty), TC-MPH-008 (duplicate), TC-MPH-019 step 4 | ⚠️ | Có empty + duplicate. Thiếu: max length, min length, whitespace trim, leading/trailing space, special chars, XSS trong ten_mau |
| 16. linh_vuc_id | TC-MPH-018 (empty), TC-MPH-013 (orphan), TC-MPH-019 step 4 | ✅ | Thiếu: change linh_vuc khi Sửa, Lĩnh vực VO_HIEU_HOA có filter khỏi dropdown không |
| 17. noi_dung_mau | TC-MPH-006 (empty), TC-MPH-011 (max length 100k), TC-MPH-012 (XSS), TC-MPH-019 step 4 | ✅ | Excellent coverage |
| 18. loai | TC-MPH-001 (MAU_PHAN_HOI), TC-MPH-002 (MAU_CAU_HOI), TC-MPH-019 step 4 | ⚠️ | Thiếu: change loai khi Sửa, loai bỏ trống required validation |
| 19. trang_thai | TC-MPH-017 (toggle), TC-MPH-019 step 4 | ✅ | Minor: thiếu default value khi tạo mới (spec default = KICH_HOAT?) |
| **MODAL BUTTONS** | | | |
| 20. Button [Lưu] | TC-MPH-001..007, 011, 012, 017, 018 (implicit qua submit flow) | ✅ | — |
| 21. Button [Hủy] | — | ❌ | Không có TC: click Hủy → modal đóng, data không lưu, có/không prompt unsaved |
| **ROW ACTIONS** | | | |
| 22. Action [Sửa] | TC-MPH-003, TC-MPH-017 | ✅ | — |
| 23. Action [Xóa] | TC-MPH-004 | ✅ | Cần TC: click [Hủy] trong confirm popup, click [Đồng ý] |
| **TABLE BEHAVIORS** | | | |
| 24. Sort columns | — | ❌ | Không có TC nào |
| 25. Pagination | TC-CHUNG-001 | ⚠️ | Chỉ cover edge < 20 records. Thiếu: > 20 records, page navigation, page size selector |
| 26. Empty state | TC-MPH-019 step 1 (implicit — table render empty) | ✅ | — |

### 2.2 Thống kê

- **Tổng UI element:** 26
- **Có TC direct (✅):** 13 (50%)
- **Có TC indirect/partial (⚠️):** 4 (15%)
- **Không có TC (❌):** 9 (35%)

**UI coverage thực chất: ≈ 50-65%** (tùy cách tính ⚠️).

---

## 3. Critical Gaps (phân theo severity)

### 🔴 P0 — Must fix (block release nếu BA accept search UI)

Các gap này áp dụng **nếu BA quyết định accept search UI** (thay vì remove). Nếu BA decide remove → các gap chuyển thành irrelevant.

| # | Gap | Tác động |
|--:|-----|---------|
| G1 | **0 TC cho filter Lĩnh vực PL** | User không biết filter hoạt động đúng không khi có >20 mẫu đa lĩnh vực. Rủi ro: filter sai, miss mẫu |
| G2 | **0 TC cho filter Loại mẫu** | Rủi ro mix MAU_CAU_HOI/MAU_PHAN_HOI không filter đúng |
| G3 | **0 TC cho filter Trạng thái** | Quan trọng vì FR-II-07 chỉ load mẫu KICH_HOAT → filter sai = user không thấy mẫu khả dụng |
| G4 | **0 TC combined filters** | Rủi ro AND/OR logic sai giữa các filter |
| G5 | **0 TC cho button Xóa bộ lọc** | OBS-03 đã verify manual OK, nhưng cần TC chính thức |

### 🟠 P1 — Should fix (data integrity)

| # | Gap | Tác động |
|--:|-----|---------|
| G6 | **0 TC cho cột "Số lần sử dụng"** | Metric business-critical cho QTHT đánh giá mẫu. Cần định nghĩa công thức + TC verify |
| G7 | **0 TC cho cột "Ngày tạo"** | Format/timezone chưa spec. Thiếu TC sort theo ngày tạo |
| G8 | **0 TC cho sort columns** | BR-DATA-07 implicit về data display. Thiếu TC sort ASC/DESC các cột |
| G9 | **0 TC cho button [Hủy] Modal** | Spec L7 có [Hủy] nhưng không có TC kiểm hành vi |

### 🟡 P2 — Nice to have

| # | Gap | Tác động |
|--:|-----|---------|
| G10 | Thiếu TC cho ten_mau: max length, trim whitespace, XSS in title | Data integrity |
| G11 | Thiếu TC cho change loai khi Sửa | Business rule: loai có thể đổi sau khi tạo? |
| G12 | Thiếu TC trang_thai default khi tạo mới (KICH_HOAT vs VO_HIEU_HOA) | Spec không rõ default |
| G13 | Thiếu TC localization cột Loại (raw enum vs localized text) | UX consistency |

---

## 4. Recommended New TCs (tối thiểu 9 + optional 4)

Đặt priority theo impact business + risk. Đề xuất bổ sung vào cuối file `03-TC-mau-phan-hoi.md`:

### 4.1 Must-add (9 TC P0+P1) — áp dụng nếu BA accept search UI

| Proposed ID | Tên TC | Type | Priority | SRS impact |
|-------------|--------|------|----------|-----------|
| TC-MPH-020 | Search keyword match 1+ mẫu → filter chính xác | Happy | P0 | Mới — align spec sau BA decision |
| TC-MPH-021 | Search keyword không match → hiển thị empty state đúng | Negative | P0 | Mới |
| TC-MPH-022 | Filter Lĩnh vực PL = X → chỉ hiển thị mẫu có linh_vuc_id=X | Happy | P0 | Mới |
| TC-MPH-023 | Filter Loại = MAU_CAU_HOI → chỉ show MAU_CAU_HOI | Happy | P0 | Mới |
| TC-MPH-024 | Filter Trạng thái = VO_HIEU_HOA → chỉ show mẫu vô hiệu | Happy | P0 | Mới |
| TC-MPH-025 | Combined filter (Lĩnh vực + Loại + Trạng thái + keyword) | Edge | P1 | Mới — verify AND logic |
| TC-MPH-026 | Click [Xóa bộ lọc] → reset input + URL + rerun search | Happy | P1 | Mới |
| TC-MPH-027 | Click [Hủy] Modal với data đã nhập → modal đóng, data mất, KHÔNG prompt unsaved | Edge | P1 | SRS §2.5 (không có unsaved warning) |
| TC-MPH-028 | Sort ASC/DESC cột Tên mẫu + Ngày tạo | Edge | P2 | BR-DATA-07 |

### 4.2 Optional (4 TC P2+P3) — data integrity & UX

| Proposed ID | Tên TC | Type | Priority |
|-------------|--------|------|----------|
| TC-MPH-029 | ten_mau = chuỗi 5000 ký tự → verify max length FE + BE | Edge | P2 |
| TC-MPH-030 | Sửa mẫu đổi loai MAU_CAU_HOI → MAU_PHAN_HOI | Happy | P2 |
| TC-MPH-031 | Verify cột "Số lần sử dụng" = COUNT(phản hồi dùng mẫu) | Edge | P2 |
| TC-MPH-032 | Verify cột "Ngày tạo" format dd/MM/yyyy HH:mm UTC+7 + sort theo ngày | Edge | P3 |

### 4.3 Prerequisite cho BA-QA-FE

Trước khi viết TC-MPH-020..032, **QA phải đợi BA decision** về 3 vấn đề:

1. **Search UI**: Accept (→ update SRS L6) hay Remove (→ FE xóa component)?
2. **Cột mới "Số lần sử dụng" + "Ngày tạo"**: Accept (→ add BR định nghĩa) hay Remove?
3. **Cột "Nội dung mẫu" trong bảng**: Add (match spec L21) hay Remove khỏi spec?

→ **BA decision cần trước Round 3 QA**. Nếu không sẽ viết TC dựa trên assumption sai → waste effort.

---

## 5. Observations — Best Practices trong TC spec hiện có

Positive findings (để tiếp tục pattern này):

- ✅ **TC-MPH-012** (XSS Rich Text) — flag 🔴 Security + reference SRS Gap G12 → model pattern cho security TC.
- ✅ **TC-MPH-013** (orphan data) — cross-reference FR-VIII-01 và liệt kê entity bị bỏ sót khỏi FK-check → excellent risk-based test design.
- ✅ **TC-MPH-014** (prefill copy) — test cross-module behavior (QTHT sửa mẫu ≠ ảnh hưởng CB NV đã gửi) → edge case quan trọng.
- ✅ **TC-MPH-016** (optimistic locking) — cover race condition 2 user sửa đồng thời.
- ✅ **TC-MPH-019** — meta-verification TC mới bổ sung → cross-check toàn bộ UI, rất hữu ích.

Areas hiện mạnh của file:
- Form field validation coverage (5/5 field đều có TC empty + negative)
- Edge case thinking (15/19 TC là Edge/Negative)
- SRS traceability column rõ ràng

---

## 6. Summary

### 6.1 Quality Score

| Dimension | Score | Note |
|-----------|------:|------|
| Form field coverage | 100% | 5/5 field có TC |
| Row action coverage | 100% | Sửa + Xóa đủ |
| Table column coverage | 57% | 3 cột mới không có TC |
| Search/Filter coverage | **0%** | 7/7 element không có TC behavior |
| Workflow/Edge case | 85% | XSS, orphan, race, locking đều có |
| **Overall UI coverage** | **~50%** | **Gap lớn ở search + 2 cột mới** |

### 6.2 Verdict

**Status:** ⚠️ **REQUEST CHANGES** — file TC cần bổ sung 9 TC must-have để đạt ≥85% UI coverage.

**Blocker pre-condition:** BA-QA-FE phải align spec (search UI + 2 cột mới) TRƯỚC khi QA viết TC mới. Hiện spec và UI bất nhất ở 3 điểm (BUG-MPH-002, BUG-MPH-003). Nếu viết TC ngay bây giờ → risk invalid TC phải rewrite.

### 6.3 Next Steps

1. **QA + BA meeting** (blocking): chốt 3 vấn đề ở §4.3 trước khi làm gì khác.
2. **QA viết 9 TC must-add** (§4.1) sau BA decision. Chọn pattern: extend file `03-TC-mau-phan-hoi.md` thêm 9 dòng với TC-MPH-020..028.
3. **QA viết 4 TC optional** (§4.2) khi có thời gian.
4. **Dev**:
   - Fix BUG-MPH-001 (Critical) trước.
   - Implement feedback từ BA decision (accept/remove search, 2 cột mới, cột Nội dung mẫu).
5. **Re-test Round 3** với TC đã expand (19 → 28 TC) sau khi dev deploy fix.

---

## 7. Appendix

### A — Knowledge Base References (ứng dụng trong review này)

- **UI Coverage**: mỗi UI element visible phải có ≥1 TC cover hành vi (không chỉ verify existence).
- **Negative test pattern**: TC-MPH-010 (verify absence) là valid khi spec nói KHÔNG có, nhưng nếu UI có → cần đổi từ absence-check sang behavior-check.
- **Risk-based prioritization**: Security (XSS) + data integrity (race, orphan) P0; metric fields (Số lần sử dụng) P1; cosmetic (tooltip) P3.
- **Cross-module testing**: TC phủ tương tác giữa Tab 3 với FR-II-07 (prefill), FR-VIII-01 (orphan Lĩnh vực), BR-EC-01 (optimistic locking) → excellent.

### B — Related reports

- [test-case-execution-report.md](test-case-execution-report.md) — QA Round 1+2 execution results
- [bug-report-mau-phan-hoi.md](bug-report-mau-phan-hoi.md) — 3 bug BUG-MPH-001/002/003
- [03-TC-mau-phan-hoi.md](../../../../test-cases/QTHT/Cau-hinh-he-thong/03-TC-mau-phan-hoi.md) — TC spec file được review

### C — Cross-reference với SRS dòng cụ thể

| TC/Gap | SRS line ref (file 03-TC-mau-phan-hoi.md) |
|--------|-------------------------------------------|
| TC-MPH-019 | — (meta verification, TC mới) |
| TC-MPH-010 | L6 "KHÔNG có ô tìm kiếm" |
| Button Thêm | L7 `[+ Thêm mẫu phản hồi]` |
| Modal buttons | L7 `[Hủy]` + `[Lưu]` |
| 5 field Modal | L11-19 Trường dữ liệu |
| 5 cột bảng | L21 "Tên mẫu / Lĩnh vực / Nội dung mẫu / Trạng thái / Hành động" |
| BR-DATA-07 pagination | test-plan-overview §2.1 |
| BR-EC-01 optimistic lock | test-plan-overview §2.1 |

---

*Review generated: 2026-04-21 | Master Test Architect mode via Claude Code*
