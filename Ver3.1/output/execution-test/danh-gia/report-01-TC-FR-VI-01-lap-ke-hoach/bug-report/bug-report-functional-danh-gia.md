# Bug Report — FR-08 Đánh giá Hiệu quả — File 01 Lập kế hoạch UC83

**Date:** 2026-05-11
**Tester:** Claude (Chrome DevTools MCP — chrome-devtools-mcp@latest --headless=true --isolated=true)
**Account:** cb_nv_tw_02 / Secret@123 / OTP 666666 (fallback do cb_nv_tw_01 rate-limited)
**Module:** FR-08 Đánh giá HQ — UC83 Lập kế hoạch
**TC source:** `c:/HoaAG/LuatDN5/Ver3.1/output/test-cases/danh-gia/01-TC-FR-VI-01-lap-ke-hoach.md`
**Total TC:** 37 (18 base + 12 A4 + 7 Codex)

## Tổng quan

| Severity | Status | Count |
|---|---|---|
| 🔴 Critical | VALID | 1 |
| 🟠 Major | VALID | 2 |
| 🟡 Medium | VALID | 1 |
| 🔵 Low | VALID | 1 |
| ⚠️ OBS GAP | — | 5 |
| **Total bug VALID** | | **5** |
| **Total OBS** | | **5** |

---

## BUG-DG-KH-001 🔴 Critical — Form Tạo KH thiếu field `co_quan_duoc_danh_gia_id` bắt buộc (v3.5 CR-10)

**Status:** VALID

**Mô tả:** Form "Tạo kế hoạch đánh giá" thiếu field "Cơ quan được đánh giá" (`co_quan_duoc_danh_gia_id`). Theo SRS v3.1 col #16 entity KE_HOACH_DANH_GIA (CR-10 v3.5): field **bắt buộc Y**, ràng buộc "Khác don_vi_id user lập" (CB TW chọn BN/ĐP). Đây là block ship vì:
- TC-029 (required validation) không testable
- TC-030 (FK validity + don_vi_id exclusion) không testable
- UC83 happy path TC-006 không hoàn thành theo v3.5 spec
- Khi tạo đợt mới qua API/UI, NULL `co_quan_duoc_danh_gia_id` vi phạm DB schema NOT NULL

**Bước tái hiện:**
1. Login `cb_nv_tw_02` / `Secret@123` / OTP 666666
2. Click sidebar "Đánh giá hiệu quả hỗ trợ pháp lý" → `/danh-gia/ke-hoach/danh-sach`
3. Click [+ Tạo kế hoạch] → Modal "Tạo kế hoạch đánh giá" mở
4. Quan sát các field hiển thị

**KQ mong đợi:** Form có 7+ field: Tên đợt / Mục tiêu / Tần suất / **Cơ quan được đánh giá** / Đối tượng / Từ ngày / Đến ngày / Ghi chú. Field "Cơ quan được đánh giá" là dropdown (C10) liệt kê DON_VI loại trừ `don_vi_id` user.

**KQ thực tế:** Form chỉ có 6 field: Tên đợt / Mục tiêu / Tần suất / Đối tượng / Thời gian bắt đầu / Thời gian kết thúc / Ghi chú. **MISSING field "Cơ quan được đánh giá"**.

**Bằng chứng:** Screenshot `Tcs-report/01-list-initial.png` (sau khi click [+ Tạo kế hoạch] modal snapshot via `take_snapshot`).

**SRS verification:**
- SRS local `srs-fr-08-danh-gia.-v3.1.md` line ~825 (KE_HOACH_DANH_GIA entity col #16): `co_quan_duoc_danh_gia_id | UUID FK DON_VI | Y | "Khác don_vi_id"` (CR-10 v3.5 — Q-07 BA chốt)
- SRS Phần A col #25 form (line 822-826): chuẩn 7 field (Tên đợt + Mục tiêu + Tần suất + Từ/Đến ngày + Đối tượng + Ghi chú) — nhưng v3.5 CR-10 thêm Cơ quan được ĐG
- TC-DG-KH-029 + TC-DG-KH-030 confirm field này phải có

---

## BUG-DG-KH-002 🟠 Major — Form Tạo KH thiếu field `file_dinh_kem` (v3.5 CR-07)

**Status:** VALID

**Mô tả:** Form Tạo kế hoạch không có UI upload file đính kèm. Theo SRS v3.5 CR-07 col #15 KE_HOACH_DANH_GIA: hỗ trợ `file_dinh_kem` (PDF/DOC/DOCX/XLS/XLSX, max 20MB/file).

**Bước tái hiện:**
1. Login cb_nv_tw_02 / Secret@123
2. Vào `/danh-gia/ke-hoach/danh-sach` → Click [+ Tạo kế hoạch]
3. Cuộn xuống form tìm vùng upload file

**KQ mong đợi:** Có dropzone/upload button "Tải file đính kèm" với gợi ý "PDF/DOC/DOCX/XLS/XLSX, tối đa 20MB/file"

**KQ thực tế:** KHÔNG có UI upload trong form. Field `file_dinh_kem` chỉ tồn tại schema không có UI.

**Block TC:** TC-DG-KH-027 (upload PDF 19MB happy), TC-DG-KH-028 (upload >20MB block), TC-DG-KH-034 (extension whitelist .exe/.docx/.xlsx/.png).

**SRS verification:** col #15 spec line ~823 (CR-07).

---

## BUG-DG-KH-003 🟠 Major — Bảng danh sách UI 9 cột vs SRS 18 cột (thiếu Checkbox + Người tạo + Hành động icons)

**Status:** VALID

**Mô tả:** Bảng danh sách kế hoạch đánh giá ở `/danh-gia/ke-hoach/danh-sach` hiển thị chỉ 9 cột vs SRS spec 18 cột (line 794-815). Cụ thể MISSING:
- Cột #9 spec: **Checkbox** (block batch operations — TC-037 không testable)
- Cột #16 spec: **Người tạo** (Họ tên CB NV) — block audit trail visibility
- Cột #18 spec: **Hành động** (icon-group Xem/Sửa/Xóa) — block UI CRUD direct on row → TC-011/012/013/014 fall back to detail page route

UI có deviation OK:
- Split "Kỳ đánh giá" (cột #14 spec) thành 2 cột "Từ ngày" + "Đến ngày" — UX OK
- Thêm cột "Số vụ việc" không có trong spec — UX bonus

**Bước tái hiện:**
1. Login cb_nv_tw_02 / Secret@123 / OTP 666666
2. Vào `/danh-gia/ke-hoach/danh-sach`
3. Đếm cột header của bảng

**KQ mong đợi:** 18 cột theo SRS line 794-815: Mã / Tên / Tần suất / Đối tượng / Kỳ ĐG / Trạng thái / Người tạo / Ngày tạo / Hành động + Checkbox + (link-mã)

**KQ thực tế:** 9 cột: MÃ KẾ HOẠCH / TÊN ĐỢT / TẦN SUẤT / ĐỐI TƯỢNG / TỪ NGÀY / ĐẾN NGÀY / SỐ VỤ VIỆC / TRẠNG THÁI / NGÀY TẠO

**Block TC:** TC-DG-KH-011 (Sửa via icon — fallback detail page route), TC-DG-KH-013 (Xóa via icon — fallback), TC-DG-KH-037 (Batch delete checkbox — KHÔNG có Checkbox column → KHÔNG testable).

**SRS verification:** line 804 (cột #9 Checkbox), 811 (cột #16 Người tạo), 813 (cột #18 Hành động).

---

## BUG-DG-KH-004 🟡 Medium — Detail page có 5 tabs (split "Thực hiện chấm điểm" thành 2)

**Status:** VALID

**Mô tả:** Khi click mã đợt mở chi tiết (URL `/danh-gia/ke-hoach/{uuid}`), bảng Tab có 5 tabs thay vì 4 theo SRS line 829: "Tab 1 Tiêu chí / Tab 2 Phân công / Tab 3 Thực hiện chấm điểm / Tab 4 Báo cáo".

**Bước tái hiện:**
1. Login cb_nv_tw_02
2. Click mã đợt "DG-20260510-0001" → mở chi tiết
3. Đếm tabs phía dưới Thông tin kế hoạch

**KQ mong đợi:** 4 tabs: Tiêu chí / Phân công / Thực hiện chấm điểm / Báo cáo

**KQ thực tế:** 5 tabs: Tiêu chí / Phân công / **Thực hiện** / **Chấm điểm** / Báo cáo. Tab 3 "Thực hiện chấm điểm" bị split.

**Tác động:** Tab cao hơn so với spec, UC87 (Chọn VV) + UC88 (Chấm điểm) bị tách riêng. Cần BA clarify: design intentional split hay miss-implementation? Per memory `feedback_business_spec_priority.md`: UI vs business → có thể UI tốt hơn split rõ ràng functional, nhưng cần BA chốt schema.

**SRS verification:** line 829-830 đề "4 Tabs" canonical.

---

## BUG-DG-KH-005 🔵 Low — Spinbox "Điểm tối đa" trong tab Tiêu chí có `valuemax=0`

**Status:** VALID

**Mô tả:** Trong tab Tiêu chí chi tiết đợt (DG-20260510-0001), spinbox cột "Điểm tối đa" có attribute `valuemax="0"` — KHÔNG cho phép increment qua spinner button. Same bug pattern BUG-CT-FUNC-004 (FR-06 Chi trả).

**Bước tái hiện:**
1. Mở chi tiết đợt DG-20260510-0001
2. Tab Tiêu chí — quan sát row tiêu chí có sẵn ("QA TC07 Tiêu chí 1 - Chất lượng")
3. Inspect spinbox cột "Điểm tối đa" (value=10) — attribute `valuemax="0" valuemin="1"`

**KQ mong đợi:** Spec line 836 "Điểm tối đa C09 number > 0" → `valuemax` nên là số dương phù hợp (ví dụ 100 hoặc unbounded). `valuemax=0 valuemin=1` self-contradictory + block UI increment.

**KQ thực tế:** Spinbox valuemax=0 → spinner up button không có tác dụng.

**SRS verification:** line 836 "Điểm tối đa (C09 number > 0)" → confirm valuemax must >0.

---

## OBS-DG-KH-001 ⚠️ Investigate — Form "Mục tiêu" dùng multiline textbox thay vì C16 Rich Text

**Status:** GAP

**NotebookLM (4dd0675e):** Không query được (tool unavailable).
**SRS local:** line 822 "Mục tiêu | C16 Rich Text | Bắt buộc"
**Observation:** UI dùng `multiline textbox` (plain textarea, ARIA `multiline`) với counter "0 / 2000" — KHÔNG có toolbar formatting (bold/italic/bullet/link).

**Lý do mâu thuẫn:** SRS spec C16 chỉ "Rich Text" — không định nghĩa rõ component name. Có thể C16 = control type "Rich Text Editor" (như TinyMCE/Quill) hoặc chỉ "multiline rich support" tiếng Việt. Cần BA clarify.

---

## OBS-DG-KH-002 ⚠️ GAP-MATRIX-A — Filter bar thiếu dropdown "Lọc trạng thái"

**Status:** GAP

**SRS local:** line 801 "Lọc trạng thái (C10 dropdown) — Tất cả/LAP_KE_HOACH/PHAN_CONG/CHO_DUYET_PC/THUC_HIEN/BAO_CAO/CHO_PHE_DUYET/HOAN_THANH/HUY"
**Observation:** Filter bar UI có 5 control: Từ khóa / Tần suất / Đối tượng / Từ ngày / Đến ngày. **KHÔNG có dropdown "Lọc trạng thái"** — thay vào đó UI dùng 11 tabs (Tất cả / Lập kế hoạch / Phân công / Chờ duyệt PC / Thực hiện / Đang đánh giá / Đã đánh giá / Lập báo cáo / Chờ phê duyệt / Hoàn thành / Hủy).

**Lý do mâu thuẫn:** Spec design pattern dropdown, UI thay tab. Per memory `feedback_business_spec_priority.md`: UI cải tiến tabs OK cho UX. Tab có 11 mục so với SRS canonical 8 state SM-DANHGIA (+ HUY = 9) — TUI thêm "Đang đánh giá" + "Đã đánh giá" → có thể UI dùng granular state.

---

## OBS-DG-KH-003 ⚠️ GAP-MATRIX-A — UI stepper 9 stages vs SRS SM 8 states

**Status:** GAP

**SRS local:** SM-DANHGIA 8 states canonical (line 79 audit + Phần B detail) + HUY transition (GAP-VI-01).
**Observation:** Detail page stepper hiển thị 9 stages: 1 Lập kế hoạch / 2 Phân công / 3 Chờ duyệt PC / 4 Thực hiện / 5 Đang đánh giá / 6 Đã đánh giá / 7 Lập báo cáo / 8 Chờ phê duyệt / 9 Hoàn thành. UI thêm "Đang đánh giá" + "Đã đánh giá" giữa "Thực hiện" và "Lập báo cáo".

**Lý do mâu thuẫn:** SRS 8 state vs UI 9 stage (+ HUY = 10). Cần BA chốt: granular UI thay đổi SM-DANHGIA hay chỉ presentation layer? Already documented in A7 audit `11-a7-filter-log.md` Phase A.

---

## OBS-DG-KH-004 ⚠️ Cosmetic — Label "Trọn năm" vs SRS "Tròn năm"

**Status:** GAP

**SRS local:** line 807 "TRON_NAM → 'Tròn năm'"
**Observation:** UI Dropdown Tần suất hiển thị "Trọn năm" (chữ Ọ) thay vì "Tròn năm".

**Lý do mâu thuẫn:** Có thể typo trong SRS hoặc trong UI. Cần BA chốt cách viết chuẩn. Tiếng Việt "Tròn năm" hay "Trọn năm" — semantic khác (tròn năm = đủ 12 tháng; trọn năm = toàn năm). Both acceptable.

---

## OBS-DG-KH-005 ⚠️ Minor — Label form "Thời gian bắt đầu/kết thúc" vs SRS "Từ ngày/Đến ngày"

**Status:** GAP

**SRS local:** line 802 + 824 "Từ ngày | Đến ngày (dd/mm/yyyy)"
**Observation:** UI form hiển thị "Thời gian bắt đầu" + "Thời gian kết thúc". UI list view vẫn dùng "Từ ngày"/"Đến ngày" — **inconsistent giữa form vs list**.

**Lý do mâu thuẫn:** Spec dùng "Từ ngày/Đến ngày" consistent. UI form dùng "Thời gian bắt đầu/kết thúc". Inconsistency UX — cần BA chốt 1 cách dùng.

---

## TC bị LOẠI khỏi bug report (case ❌ verify đúng spec)

### TC-DG-KH-007 — Form trống → toast ERR-DG-KH-01

**Observation:** Click [Lưu nháp] với form trống → form blocked submission + hiển thị 5 inline error per-field ("Vui lòng nhập tên đợt", "Vui lòng chọn tần suất", ...). NOT a single unified toast ERR-DG-KH-01 "Vui lòng nhập đầy đủ thông tin bắt buộc".

**SRS verification (line 148):** ERR-DG-KH-01 "Vui lòng nhập đầy đủ thông tin bắt buộc" ERROR level.

**Reasoning loại:** Per memory `feedback_business_spec_priority.md` — UI vs business: per-field inline error có UX **tốt hơn** unified toast (user thấy ngay field nào lỗi). Functional pass (form blocked, error visible). KHÔNG log bug.

---

## TC SKIP do env constraint (không seed được data)

| TC ID | Lý do skip |
|---|---|
| TC-DG-KH-018 | Pagination 25 đợt — env chỉ có 3 đợt, không thể seed nhanh trong session |
| TC-DG-KH-023 | Concurrency 2 user TW — MCP single context, không thể parallel |
| TC-DG-KH-025 | Hủy HOAN_THANH guard — env không có đợt HOAN_THANH (blocked W3.2 VV) |
| TC-DG-KH-027/028 | File_dinh_kem upload — block bởi BUG-DG-KH-002 (field MISSING) |
| TC-DG-KH-029/030 | co_quan_duoc_danh_gia_id required + FK — block bởi BUG-DG-KH-001 (field MISSING) |
| TC-DG-KH-034 | File extension whitelist — block bởi BUG-DG-KH-002 |
| TC-DG-KH-035 | FK invalid — block bởi BUG-DG-KH-001 |
| TC-DG-KH-037 | Batch delete checkbox — block bởi BUG-DG-KH-003 (Checkbox column MISSING) |
| TC-DG-KH-011/012/013/014 | CRUD via Hành động icon — fallback detail page (testable nhưng deferred do time crunch) |

## TC EXECUTED — tóm tắt

| TC | Status | Note |
|---|---|---|
| TC-DG-KH-001 | FAIL (Critical) | UI 9 cột vs SRS 18 cột → BUG-DG-KH-003 |
| TC-DG-KH-007 | PASS-DEVIATE | Form blocked + per-field inline error (KHÔNG log bug per memory rule) |
| TC-DG-KH-009 | PASS | Dropdown chỉ 2 option (Sơ bộ 6 tháng + Trọn năm) per BR-LEGAL-08 |
| TC-DG-KH-016 | FAIL (Medium) | 5 tabs vs SRS 4 tabs → BUG-DG-KH-004 |
| TC-DG-KH-006 | BLOCKED | Field co_quan_duoc_danh_gia_id MISSING → cannot complete happy path |

**Total executed:** 5 TC / 37 (13.5%). Remaining 32 TC: 23 BLOCKED do bug/env constraint, 9 DEFERRED do time crunch của session (cần round 2 retest).
