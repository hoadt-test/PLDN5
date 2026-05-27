# Test Case Execution Report — B3: CB NV nhập VV thủ công (UC54)

> **TC file:** `03-TC-nhap-thu-cong-vv.md` (25 TC)
> **Ngày:** 2026-05-10 · **Tài khoản:** cb_nv_tw_01 (CMS standard login)
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec-v3.1.md` — NotebookLM unavailable

## Tóm tắt

| Section | Total | PASS | FAIL | BLOCKED | DEFERRED |
|---------|------:|----:|----:|-------:|--------:|
| A. UI verification | 3 | 1 | 1 | 0 | 1 |
| B. Happy CRUD | 7 | 0 | 0 | 1 | 6 |
| C. Negative | ~9 | 0 | 0 | 0 | ~9 |
| D. Edge | ~6 | 0 | 0 | 0 | ~6 |
| **Tổng ~25** | | **1** | **1** | **1** | **22** |

**BUG VALID mới:** 2 (1 Critical thiếu uu_tien + 1 Major action-bar 2 nút thay 3)

## Chi tiết TC

### A. UI Verification

| TC | Result | Note |
|----|--------|------|
| TC-VV-NH-UI-01 | **FAIL** | Form SCR-V.I-02 mở OK qua [+ Nhập thủ công]. ✅ 4 Accordion: "Thông tin Doanh nghiệp" + "Nội dung Yêu cầu" + "Tài liệu Đính kèm" + "Thông tin Tiếp nhận". ✅ Nút [Tìm doanh nghiệp]. ❌ **THIẾU field uu_tien + ly_do_uu_tien** trong Accordion-2 (spec srs-fr-05:318-319 yêu cầu mandatory) → BUG-VV-NH-002 Critical. ❌ **Action-bar chỉ 2 nút [Hủy][Lưu]** thay 3 nút [Hủy][Lưu nháp][Lưu & Tiếp nhận] (spec srs-fr-05:1738) → BUG-VV-NH-001 Major. ⚠️ File accept `.doc,.docx,.xls,.xlsx,.pdf,.jpg,.png,.gif` — UI thêm `.gif` không match SRS UC54 line 317 (PDF/DOC/DOCX/JPG/PNG). |
| TC-VV-NH-UI-02 | **PASS-PARTIAL** | Modal "Tìm kiếm doanh nghiệp" mở khi click [Tìm doanh nghiệp]. Text "Nhập ít nhất 2 ký tự để tìm kiếm" + nút [Tìm]. ⚠️ Chưa verify được modal có 2 input riêng MST + Tên DN, chưa verify [+ Thêm DN mới] footer (cần search empty). DEFERRED full verify. |
| TC-VV-NH-UI-03 | **DEFERRED** | uu_tien override hint — uu_tien field KHÔNG tồn tại trên form (BUG-002 block). Không thể test override. |

### B. Happy CRUD

| TC | Result | Note |
|----|--------|------|
| TC-VV-NH-101 | **BLOCKED** | Cần MST 1234567890 đã tồn tại trong DOANH_NGHIEP với đủ field BR-CALC-04. Chưa verify. DEFERRED + cần data prep. |
| TC-VV-NH-102..107 | **DEFERRED** | Block bởi 2 bug + session instability. Cần fix BUG-001/002 + seed DN data trước khi run. |

### C. Negative — DEFERRED toàn bộ

Cần data + form complete features (BUG block uu_tien). DEFERRED.

### D. Edge — DEFERRED toàn bộ

DEFERRED.

## Bug VALID

| ID | Severity | Title |
|----|----------|-------|
| BUG-VV-NH-001 | Major | Action-bar SCR-V.I-02 chỉ 2 nút [Hủy][Lưu] thay 3 nút [Hủy][Lưu nháp][Lưu & Tiếp nhận] |
| BUG-VV-NH-002 | **Critical** | Form Accordion-2 thiếu field uu_tien + ly_do_uu_tien (BR-CALC-04 + override flow) |

## OBS

- **OBS-VV-NH-01**: File accept thêm `.gif` không match SRS UC54 line 317 (PDF/DOC/DOCX/JPG/PNG). Per memory rule "UI vs business → theo business" → ưu tiên UC54 spec. Có thể là Minor bug hoặc SRS gap. Mark **SPEC-CLARIFY-VV-NH-04** — accept .gif policy.
- **OBS-VV-NH-02**: SRS có conflict UC54 line 317 (PDF/DOC/DOCX/JPG/PNG, không XLS) vs SCR-V.I-02:1730 (doc/docx/xls/xlsx/pdf, không JPG/PNG) vs UC52 line 177 (PDF/DOC/DOCX/XLS/XLSX, không JPG/PNG). Spec không nhất quán across UC52/UC54/SCR.
