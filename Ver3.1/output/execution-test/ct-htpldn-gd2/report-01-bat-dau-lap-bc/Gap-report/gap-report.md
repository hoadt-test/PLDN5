# Gap Report — 01-TC-bat-dau-lap-bc

## GAP-CT-GD2-001 — Minimum số liệu cho /start không định nghĩa

| | |
|---|---|
| **TC liên quan** | TC-LBC-001, TC-LBC-002 |
| **Spec ref** | srs-fr-15:1392 (SM-DOT-BC guard "Đợt đã hoàn chỉnh thông tin"), srs-fr-15:748 (ERR-XI-06-01) |

**Câu hỏi BA:**

1. POST `/start` (FR-XI-05a → DANG_LAP_BC) có yêu cầu nhập số liệu BC ngay không? Nếu KHÔNG → BE bug (xem `BUG-CT-GD2-001`). Nếu CÓ → cần bổ sung:
   - Spec FR-XI-05a step list "nhập số liệu khởi tạo" trước transition.
   - Error code `ERR-XI-05a-XX` riêng (không reuse XI-06-02 cho 2 step khác nhau).
2. Nếu BE giữ behavior: minimum schema `soLieuTongHop` là gì? (Chỉ cần object non-empty với bất kỳ key nào? Hay phải có schema chuẩn 21a/21b cột bắt buộc?)

**Tác động test:** Không biết nên test với input nào hợp lệ cho minimum case → TC happy path phụ thuộc vào interpretation.

---

## GAP-CT-GD2-002 — SoD rule "author cannot self-approve" không tồn tại trong SRS

| | |
|---|---|
| **TC liên quan** | TC-PD-BC-001 (file 04), suy luận TC-PERM-002 |
| **Spec ref** | srs-fr-15:878-880 (FR-XI-07a Error Handling — chỉ E1/E2/E3) |

**Câu hỏi BA:**

1. Backend reject `cb_nv_tw_01` tự duyệt BC mình tạo với `ERR-PERM-XI-07a-04` "Người tạo không được phê duyệt chính bản ghi của mình". **ERR code XI-07a-04 KHÔNG có trong SRS.** Đây là implicit Segregation of Duties rule.
2. Nếu BE giữ rule SoD (đúng nghiệp vụ) → bổ sung:
   - ERR-XI-07a-04 vào danh sách error codes FR-XI-07a (srs-fr-15:878-880).
   - BR-AUTH-XX (mới) "Người tạo bản ghi không được tự phê duyệt".
   - AC FR-XI-07a "Author user-id ≠ Approver user-id".
3. Nếu BE không nên enforce SoD → BUG, cần fix.

**Tác động test:** Theo SRS hiện tại, cb_nv_tw_01 có role CB_PD_TW (multi-role) — về lý thuyết được duyệt BC của mình. BE block → TC pass-fail tùy interpretation.

---

## GAP-CT-GD2-003 — Tab "Đợt báo cáo" UI trigger session logout

| | |
|---|---|
| **TC liên quan** | All TC require UI verify (file 01-07) |
| **Severity** | Investigate (chưa xác định root cause) |

**Quan sát:** Sau khi navigate vào detail page CT (`/ct-htpldn/{id}`) + click tab "Đợt báo cáo", session bị clear → redirect login. Reproduce trên cb_nv_tw_01 (2 lần khác nhau).

**Nghi vấn:**
- Tab fetch endpoint không tồn tại trên BE → 404 → FE auto-logout trigger.
- HOẶC fetch endpoint return 401 do scope sai → FE clear auth store.

**Tác động:** Tab UI trở thành **death trap** cho test. Phải dùng API direct.

**Cần điều tra:** Mở DevTools network panel, click tab → capture HTTP exchanges → identify offending request. (Chưa thực hiện do mỗi attempt mất ~30s re-login + rate limit risk.)

---

*Generated 2026-05-11.*
