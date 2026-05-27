# Bug Report — File 03 Tiếp nhận xử lý (FR-II-03)

> **Ngày**: 2026-05-10 (Session #2)

---

## OBS-FR03-001 (Major) — Modal Tiếp nhận MISSING textarea ghi_chu_tiep_nhan

**Status**: VALID (2-source verified — to verify NotebookLM)

**Severity**: 🟡 Major — UX gap, không block transition

**TC liên quan**: TC-TN-004 (BLOCKED), TC-TN-202/203 (BLOCKED)

**Mô tả**: Modal "Xác nhận tiếp nhận" mở khi click [Tiếp nhận] chỉ chứa:
- Tiêu đề "Xác nhận tiếp nhận"
- Text "Bạn có chắc chắn muốn tiếp nhận hỏi đáp này?"
- Nút "Hủy" + nút "Tiếp nhận"

THIẾU:
- Textarea `ghi_chu_tiep_nhan` (max 1000 ký, counter `{n}/1000`, F-14)

**SRS reference**:
- Line 290 (FR-II-03 Inputs #2): `ghi_chu_tiep_nhan | text | N | — | — | user input`
- Line 1130 (SCR-II-02 dòng 9): "modal xác nhận nhỏ (ref F-06): ... textarea không bắt buộc 'Ghi chú tiếp nhận' với counter `{n}/1000` góc dưới phải, đỏ + block submit khi vượt"

**Impact**: CB NV không lưu được context thông tin thêm khi tiếp nhận (vd "Đã chuyển PCC xem trước"). Audit log không có ghi_chu_tiep_nhan field.

**Suggested fix**: Add textarea vào modal C12 confirm với counter 1000 ký.

---

## OBS-TN-001 (Major) — env CAU_HINH_SLA[HOI_DAP_THUONG] = 5 ngày LV thay vì 15 ngày LV

**Status**: GAP — config issue, not code bug

**Severity**: 🟡 Major — vi phạm BR-CALC-03 spec mới (nhưng đúng seed cũ + có thể QTHT cấu hình)

**TC liên quan**: TC-TN-001 (PASS w/ obs), TC-TN-002 (PHUC_TAP — BLOCKED separately)

**Mô tả**: Sau khi tiếp nhận HD-20260510-002 (default `muc_do_phuc_tap=THUONG`), deadline tính = NOW + 5 ngày LV (10/05 → 15/05). Spec mới yêu cầu 15 ngày LV.

**SRS reference (NotebookLM conv `eb128870` cited):**
- BR-CALC-03 line 1663: `N = 15 nếu THUONG`
- NĐ55/2019 Đ.8 K.1: "trả lời vướng mắc pháp lý cho DNNVV trong 15 ngày làm việc"
- Seed legacy: `HOI_DAP_THUONG = 5 ngày làm việc` (đã có trong dataset cũ)

**Reasoning bug bị giảm severity**: NotebookLM citation #5/6: "QTHT có thể cấu hình một giá trị khác thông qua UC108. Nếu QTHT cấu hình `CAU_HINH_SLA[HOI_DAP_THUONG] = 5`, **không vi phạm pháp luật** — pháp luật quy định 15 ngày là mức trần. Việc đặt SLA nội bộ là 5 ngày có nghĩa hệ thống yêu cầu xử lý nhanh hơn."

**Impact**:
- BR-CALC-03 explicit nói N=15 default — env có thể đang dùng seed legacy
- BA đã có note: "v3 dòng 33 ghi 'SLA 10 ngày' là LỖI nội bộ" → cần update spec mới
- TC-DXL test deadline boundary sẽ fail nếu so với 15 ngày LV

**Suggested fix**: QTHT update CAU_HINH_SLA[HOI_DAP_THUONG] = 15 (UC108) trước khi go-live, hoặc dev migrate seed.

---

## BUG-PH-001 candidate — Lưu nháp/Gửi phản hồi click không trigger API

**Status**: ⚠️ NEED RE-VERIFY (session expired race possible)

**Severity**: 🔴 Critical NẾU confirmed — block toàn bộ FR-II-07 phản hồi

**Mô tả**: Sau Phân công xong (state DANG_XU_LY), form Soạn phản hồi xuất hiện. Nhập nội dung 305-340 ký vào textarea `noi_dung_phan_hoi` (verified value persisted in DOM). Click [Lưu nháp] x2 lần — KHÔNG có POST /phan-hoi network request. Click [Gửi phản hồi] — session expired race (401 auth/me trả về).

**Possible causes**:
1. Button onClick handler bị React lỗi
2. Form validation hidden block submission
3. Fill via evaluate_script (native setter + input event) chưa update React state đầy đủ
4. Session expired during click race (most likely)

**Defer**: Re-verify ở session #3 với fresh login + manual click qua snapshot uid.

---

## Tổng kết bug-report file 03

- **VALID OBS**: 2 (OBS-FR03-001 + OBS-TN-001)
- **BUG candidate**: 1 (BUG-PH-001 — need re-verify session #3)
- **Block bug**: 0 (cả 2 OBS đều không block transition)

*Generated 2026-05-10*
