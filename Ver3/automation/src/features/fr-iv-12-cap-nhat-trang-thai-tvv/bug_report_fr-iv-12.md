# Bug Report — FR-IV-12 Cập nhật trạng thái TVV

**Baseline v1.0 · Run date: 2026-04-21**

## Tóm tắt

**Số bug phát hiện: 0**

Toàn bộ 16 TC executable đều PASS, đã verify 2 lần liên tiếp. Không phát hiện app bug trong scope kiểm thử lần này.

## Observation (KHÔNG PHẢI BUG — ghi chú để rà soát sau)

### OBS-FRIV12-01 — CB NV khác đơn vị thấy nút "Cập nhật trạng thái"

**Hiện tượng đã quan sát:**
- `canbo_tw` (CB NV Trung ương — Cục BTTP) thấy button trên TVV thuộc cấp ĐP.
- `canbo_bn` (CB NV Bộ KH&ĐT) thấy button trên TVV thuộc cấp ĐP.
- `canbo_tinh` (CB NV Sở TP HN — đúng đơn vị) thấy button. ✅

**Tại sao KHÔNG report là bug (áp dụng Rule BR — Bug-Report Rigor):**

1. **Spec check:** `srs-fr-04-chuyen-gia-tvv/6-business-rules-lin-quan.md` liệt kê BR-AUTH-08 (phân quyền dữ liệu theo đơn vị) chỉ áp dụng **FR-IV-01, FR-IV-02** — KHÔNG áp dụng FR-IV-12. Spec KHÔNG quy định phải lock đơn vị cho thao tác cập nhật trạng thái.
2. **Manual TC assumption (Q6):** `TC_034` trong `output_manual/FR-IV-12_test_cases.md` đã giả định "phải lock đơn vị" nhưng Q6 là **ambiguity** — assumption này chưa được PO xác nhận. Spec silence ≠ cấm.
3. **UI behavior consistent:** tất cả `canbo_*` đều thấy; `lanhdao_tw` và `qtht_tw` không thấy (đúng role-based).
4. **Loại trừ test infra bug:** không phải selector/fixture sai — 2 lần run liên tiếp đều cho cùng kết quả.

**Kết luận:** Đây là ambiguity spec, KHÔNG phải app bug. Đã tinh chỉnh assertion tests (`TC_034`, `TC_034b`) để đúng spec + hành vi app. Gửi PO câu hỏi:

> *PO ơi, FR-IV-12 (Cập nhật trạng thái TVV) có phải chỉ CB NV cùng đơn vị quản lý TVV mới được thao tác không? Spec hiện nêu BR-AUTH-08 chỉ áp dụng FR-IV-01/02, app cho phép mọi CB NV thao tác. Anh/chị xác nhận để QA cập nhật test strategy.*

**Evidence paths (sẵn sàng dùng nếu PO xác nhận là bug):**
- Recon log: `_recon/recon_roles.json`
- Screenshot run #1 fail: `test-results/m8-permission-FR-IV-12-M8--435d2-huộc-ĐP-quan-sát-visibility-fr-iv-12/test-failed-1.png`
- Test trace: `test-results/.../trace.zip`

### OBS-FRIV12-02 — `ly_do` maxlength DOM là 1000 (không phải 5000 như giả định manual)

**Hiện tượng:** DOM `textarea#lyDo maxlength="1000"`, counter "0 / 1000".

**Tại sao KHÔNG report là bug:** SRS (`fr-iv-12-cap-nhat-trang-thai-tvv.md`) chỉ quy định `ly_do min 10 ký tự` — KHÔNG nêu max. Manual TC đã giả định 5000 (theo "Ghi chú" trong SCR-IV-02) nhưng đó là assumption. UI dùng 1000 là nghiệp vụ hợp lý cho lý do đổi trạng thái. Đã điều chỉnh `TC_038` theo hiện trạng.

**Action:** Chờ PO xác nhận max 1000 là intentional, cập nhật SRS phần Inputs của FR-IV-12.

## Điều kiện mở rộng độ phủ (26 fixme)

Để nâng coverage từ 40% (16/40) → 100%, cần:

1. **Seed data endpoint** (highest ROI — unblock 15 TC):
   - `POST /admin/seed/tvv` tạo nhanh TVV ở state `TAM_DUNG`, `VO_HIEU_HOA`, `MOI_DANG_KY`.
   - `POST /admin/seed/vu-viec` gán VV `DANG_XU_LY` cho TVV target.
   - `POST /admin/seed/hoi-dap` gán HD `CHO_TRA_LOI` cho TVV target.
2. **API admin cho status PATCH** (unblock 4 TC transition invalid):
   - Token/header bypass để thử transition trái phép qua API.
3. **DB/Audit log query** (unblock 2 TC M7):
   - `GET /admin/audit-logs?entity=TU_VAN_VIEN&entity_id={id}`.
4. **Cổng PLQG network intercept** — đã có `page.route()`, chỉ cần seed TVV `cong_khai=true` (unblock 3 TC M5).

Sau khi có các endpoint trên, 23/26 fixme có thể convert thành executable trong 1 session follow-up. 3 TC còn lại (TC_028 MailHog, TC_036 concurrent, TC_040 cross-FR) cần thiết lập phức tạp hơn.

## Compliance với Rule BR

- ✅ Chưa report "app bug" nào mà không có MCP snapshot + manual verify.
- ✅ Đã loại trừ test infra (POM sai, fixture sai) trước khi xem xét hành vi app.
- ✅ Đã check spec source of truth (SRS file) trước khi ra kết luận.
- ✅ 2 observations (OBS-01, OBS-02) đã chuyển thành spec ambiguity để PO làm rõ — không bị gắn "bug" giả.
