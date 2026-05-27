# Bug Report — B4 UC109 Tiêu chí ĐG hiệu quả

**Ngày:** 2026-05-09

## OBS-DM-010 — BR-CALC-04 enforce mode unclear [GAP]

**TC:** TC-DG-HQ-010
**Severity:** Medium (depends on BA decision)
**Mô tả:** TC_HQ_NEW tạo với trọng số 25% → tổng 125% > 100%. BE accept POST 201, lưu record. Indicator hiển thị warning "Tổng trọng số: 125% (cần đúng 100%)" nhưng KHÔNG block save.

**2-source verify pending:**
- SRS local line 508: "Trọng số tổng = 100%" — không rõ enforce mode (warning vs hard-reject)
- NotebookLM cần query: BR-CALC-04 phải reject save không?

**Tác động:** Nếu BR-CALC-04 enforce on save (hard-reject), reality bug Medium. Nếu chỉ là warning advisory (admin tự responsibility cân tổng), reality OK.

**Status:** GAP → BA confirm:
- (a) BR-CALC-04 hard-reject save khi total ≠ 100% → bug
- (b) Warning advisory → PASS

## OBS-DM-011 — Table column TRỌNG SỐ không hiển thị [GAP]

**TC:** TC-DG-HQ-011
**Severity:** Low (UX)
**Mô tả:** Column 4 trên list table là "THỨ TỰ" (value 0 cho cả 3 record), không hiển thị trọng số per-record. Indicator tổng có ("100% ✓") nhưng không thấy contribution từng row.

**Spec verify:**
- SRS UC109 list output spec line 488: cột Mã, Tên, Trọng số, Thang điểm, Trạng thái — kỳ vọng có cột Trọng số riêng

**Status:** GAP → BA confirm UC109 table layout.
