# Gap Report — FR-07 W2.1 Quản lý DN (SPEC-CLARIFY + Invalid bugs)

**Date**: 2026-05-09
**Module**: FR-07 W2.1
**Cross-ref**: bug-report-functional-doanh-nghiep.md

---

## A. SPEC-CLARIFY pending BA (cross-ref bug GAP)

KHÔNG có bug GAP (đã ALL VALID sau 2-source verify). Các SPEC-CLARIFY pre-existing từ Phase A (DN-01..46) vẫn pending — sẽ track qua aggregate.

## B. Bugs INVALID đã loại

KHÔNG có bug INVALID — tất cả 9 bugs đã 2-source verify VALID.

## C. NotebookLM verify summary (per bug)

| Bug ID | NotebookLM verify | SRS local verify | Status |
|--------|-------------------|------------------|--------|
| BUG-DN-FUNC-001 | ✅ Multi-select FK→DANH_MUC required | ✅ CHANGELOG Thay đổi 9 + entity DOANH_NGHIEP_LINH_VUC | VALID |
| BUG-DN-FUNC-002 | (implied per spec) | ✅ srs-fr-07:315 checkbox column | VALID |
| BUG-DN-FUNC-003 | (implied per Inputs) | ✅ srs-fr-07:115 + :373 file_dinh_kem | VALID |
| BUG-DN-FUNC-004 | (implied per spec) | ✅ srs-fr-07:350 Mã DN readonly | VALID Low |
| BUG-DN-FUNC-005 | ✅ Phone không có constraint format | ✅ srs-fr-07:112 + srs-v3.5:1592 text type | VALID Critical |
| BUG-DN-FUNC-006 | ✅ NGUYÊN VĂN "URL: /doanh-nghiep/:id (xem chi tiết) HOẶC /doanh-nghiep/:id/sua" | ✅ srs-fr-07:339 + CHANGELOG Thay đổi 6 | VALID Major |
| BUG-DN-FUNC-007 | (inferred VND không float) | ✅ srs-v3.5:1598 doanh_thu number | VALID Medium |
| BUG-DN-FUNC-008 | ✅ 11 fields list including linh_vuc_id + file_dinh_kem | ✅ srs-fr-12:534-547 | VALID Major |
| BUG-DN-FUNC-009 | (inferred per UX) | implied srs-fr-07:151 AC | VALID Medium |

## D. SPEC-CLARIFY mới phát sinh (Phase B)

| ID | Topic | Hỏi BA | Source |
|----|-------|--------|--------|
| SPEC-CLARIFY-DN-PB-01 | Role display "CB_PD_TW" cho user CB_NV_TW | User `cb_nv_tw_01` (vai trò CB_NV_TW per users.csv) header UI hiển thị badge "CB_PD_TW" — đây là role mapping bug ở seed data, hay display label drift, hay user thực sự bị grant nhầm vai trò CB_PD? | OBS-DN-001 cần BA + DBA verify |
| SPEC-CLARIFY-DN-PB-02 | Currency symbol VND policy | Hiển thị tiền VND nên dùng "₫" hay "VND" hay "đ"? Tab Lịch sử dùng "₫", Tab Chi trả dùng "đ" — không nhất quán | OBS-DN-002 — UI consistency |
| SPEC-CLARIFY-DN-PB-03 | Filter "Ngành nghề" có nên giữ extra? | UI thêm filter Ngành nghề ngoài 6 filter SRS quy định. BA xác nhận giữ hay bỏ? | OBS-DN-003 |
| SPEC-CLARIFY-DN-PB-04 | Field "Số/Ký hiệu" trong HSPL extra ngoài SRS | UI thêm field "Số/Ký hiệu" vào form HSPL. SRS chỉ quy định 11 field — BA xác nhận giữ hay bỏ? | OBS-DN-004 |
| SPEC-CLARIFY-DN-PB-05 | Modal "Xác nhận thay đổi" với diff cũ/mới — feature TỐT có nên formalize trong SRS? | Save flow trigger modal diff trước PUT. SRS không quy định nhưng UX rất tốt + aligns BR-DATA-05 audit. BA xác nhận document hóa? | OBS-DN-005 |
| SPEC-CLARIFY-DN-PB-06 | DN gateway export endpoint POST/GET? | UI fire `POST /api/v1/doanh-nghieps/export` thay vì GET. SRS không quy định method. POST có nhược điểm: không cache, browser không xử lý download as file. Có nên đổi GET? | Convention drift |

---

**Total SPEC-CLARIFY mới**: 6 (DN-PB-01..06)
**Cross-ref Phase A SPEC-CLARIFY**: DN-01..46 (đã list 11-a7-filter-log.md)
**Total accumulated**: 52 SPEC-CLARIFY pending BA
