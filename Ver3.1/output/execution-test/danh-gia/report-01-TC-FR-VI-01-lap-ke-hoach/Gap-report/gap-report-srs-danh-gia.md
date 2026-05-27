# Gap Report — FR-08 Đánh giá HQ — File 01 Lập kế hoạch

**Date:** 2026-05-11
**Module:** FR-08 Đánh giá HQ UC83

## SPEC-CLARIFY pending BA

### SPEC-CLARIFY-DG-LKHB1-01 — Form "Mục tiêu" C16 Rich Text component definition

**Source:** SRS local `srs-fr-08-danh-gia.-v3.1.md` line 822
**Spec quote:** "Mục tiêu | C16 Rich Text | Bắt buộc"
**UI observed:** Plain multiline textbox với character counter "0/2000", KHÔNG có toolbar formatting
**Question:** "C16 Rich Text" có nghĩa là Rich Text Editor (TinyMCE/Quill toolbar) hay multiline plain text? Nếu Rich Text Editor → cần FE add toolbar.
**Suggestion:** BA chốt control C16 spec, có thể bổ sung column "Component name" trong SRS để rõ ràng.

---

### SPEC-CLARIFY-DG-LKHB1-02 — UI 9-stage stepper vs SRS 8-state SM-DANHGIA

**Source:** SRS local SM-DANHGIA canonical 8 states (LAP_KE_HOACH / PHAN_CONG / CHO_DUYET_PC / THUC_HIEN / BAO_CAO / CHO_PHE_DUYET / HOAN_THANH + HUY = 8 functional)
**UI observed:** Detail page stepper render **9 stages**: Lập kế hoạch / Phân công / Chờ duyệt PC / Thực hiện / **Đang đánh giá** / **Đã đánh giá** / Lập báo cáo / Chờ phê duyệt / Hoàn thành. UI thêm "Đang đánh giá" + "Đã đánh giá" giữa THUC_HIEN và BAO_CAO.
**Question:** UI đại diện 2 sub-state mới (DANG_DANH_GIA / DA_DANH_GIA) hay chỉ presentation breakdown của THUC_HIEN/BAO_CAO? Nếu SM thực sự 10 state → cần update SRS SM-DANHGIA + v3.5 changelog.
**Note:** Already documented A7 `11-a7-filter-log.md` Phase A (GAP-MATRIX-A).

---

### SPEC-CLARIFY-DG-LKHB1-03 — Detail page 5 tabs vs SRS 4 tabs

**Source:** SRS line 829 "Phần B — Chi tiết đợt đánh giá (4 Tabs)"
**UI observed:** 5 tabs: Tiêu chí / Phân công / **Thực hiện** / **Chấm điểm** / Báo cáo. Tab "Thực hiện chấm điểm" (combined per SRS) → bị split thành "Thực hiện" + "Chấm điểm".
**Question:** Split intentional (UC87 Chọn VV + UC88 Chấm điểm tách rõ) hay miss-implementation? Nếu intentional → cần update SRS line 829 "5 Tabs", line 381 + 447 mapping rõ.

---

### SPEC-CLARIFY-DG-LKHB1-04 — Filter trạng thái dropdown vs Tab UI

**Source:** SRS line 801 "Lọc trạng thái (C10 dropdown)"
**UI observed:** KHÔNG có dropdown filter trạng thái — thay bằng 11 tabs trên page (Tất cả + 10 stages).
**Question:** Per memory `feedback_business_spec_priority.md` UI cải tiến OK, NHƯNG TC-002 spec requirement "URL có query param `?trang_thai=LAP_KE_HOACH`" cần verify. Tab pattern có persist trạng thái filter vào URL không?
**Reasoning loại bug:** Per memory rule (UI vs business priority business) — tab UI vẫn cover function filter. Đây là design choice không vi phạm functional.

---

### SPEC-CLARIFY-DG-LKHB1-05 — Form label "Thời gian bắt đầu/kết thúc" vs SRS "Từ ngày/Đến ngày"

**Source:** SRS line 802 (filter bar) + 824 (form) "Từ ngày / Đến ngày (dd/mm/yyyy)"
**UI observed:** Form Tạo dùng "Thời gian bắt đầu" + "Thời gian kết thúc". List view + Filter bar vẫn dùng "Từ ngày" + "Đến ngày" → **inconsistent**.
**Question:** Chốt 1 cách viết: "Từ ngày/Đến ngày" (theo SRS) hay "Thời gian bắt đầu/kết thúc" (UI form hiện tại)?
**Suggestion:** Align list view + filter + form về cùng wording để consistent.

---

### SPEC-CLARIFY-DG-LKHB1-06 — Tần suất "Trọn năm" vs "Tròn năm"

**Source:** SRS line 807 "TRON_NAM → 'Tròn năm'"
**UI observed:** Dropdown "Trọn năm" (chữ Ọ).
**Question:** Chính tả: "Trọn năm" (toàn năm) hay "Tròn năm" (đủ 12 tháng) — semantic khác. BA chốt.

---

## Reasoning cho TC ❌ bị LOẠI khỏi bug report

### TC-DG-KH-007 — Form trống → expect toast ERR-DG-KH-01

**SRS verification:** line 148 ERR-DG-KH-01 "Vui lòng nhập đầy đủ thông tin bắt buộc" — ERROR level.
**UI observed:** Form blocked submission + per-field inline error trên 5 trường ("Vui lòng nhập tên đợt" / "Vui lòng chọn tần suất" / "Vui lòng chọn đối tượng" / "Vui lòng chọn ngày bắt đầu" / "Vui lòng chọn ngày kết thúc"). KHÔNG có unified toast ERR-DG-KH-01.
**Reasoning loại:**
- Per memory `feedback_business_spec_priority.md` — mâu thuẫn UI spec vs FR/BR ưu tiên business → per-field inline error có UX tốt hơn unified toast (user thấy ngay field nào sai).
- Functional pass (form blocked, error visible đầy đủ).
- KHÔNG log bug.

**Recommendation BA:** Có thể chốt SRS chấp nhận pattern per-field inline error là valid implementation của ERR-DG-KH-01 — không yêu cầu literal toast wording.

---

## Source verification methodology

**NotebookLM (4dd0675e-a4fa-4ea6-80ae-48e76b3fa264):** Tool `mcp__notebooklm__ask_question` thất bại trong session này ("Could not find NotebookLM chat input. Please ensure the notebook page has loaded correctly."). Verify chỉ qua SRS local.
**SRS local:** `C:/HoaAG/LuatDN5/Ver3.1/input/srs-v3/srs-fr-08-danh-gia.-v3.1.md` — grep verified cho mọi bug.

**Single-source verify warning:** Tất cả VALID bug đều verify qua SRS local (1 source). Bug nên được re-verify với NotebookLM khi tool active để đảm bảo 2-source rule per Template `B-Verify`. Hiện tại đánh dấu VALID với note "single-source" để BA review.
