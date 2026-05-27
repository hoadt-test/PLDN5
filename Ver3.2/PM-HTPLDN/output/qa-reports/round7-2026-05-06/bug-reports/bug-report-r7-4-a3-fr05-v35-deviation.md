# Bug Report — R7.4.A3 FR-05 v3.5 UI deviation

**Date:** 2026-05-07
**Reporter:** QA (cb_nv_tw_01 session)
**Trigger task:** R7.4.A3 Workflow VV happy path — VV-BTP-TW-20260507-001 LAO_DONG
**Spec:** `7.5-vu-viec-htpl.md v3.0` + `6.5-sm-vuviec.md` (FR-05 v3.5)

---

## BUG-VV-A3-001 — Major

**Tiêu đề:** Modal "Phân công tư vấn viên" UI thiếu 3 cột phân công + 2 thẻ Cá nhân/Tổ chức theo spec FR-05 v3.5

### Mô tả
Spec FR-05 v3.5 (sync 2026-05-06) ghi rõ: workflow VV bỏ field `nguoi_ho_tro_id`, thay bằng **3 cột phân công** + **2 thẻ Cá nhân/Tổ chức**.

Thực tế UI khi click "Phân công" ở VV state DANG_KIEM_TRA:
- Modal chỉ có **1 dropdown đơn** "Chọn tư vấn viên" (combobox autocomplete với listbox gợi ý)
- KHÔNG có 3 cột phân công, KHÔNG có 2 thẻ Cá nhân/Tổ chức
- Ghi chú text area duy nhất

### Hậu quả
- BR-AUTH liên quan phân công đa role không kiểm thử được
- Không support 1 VV phân công cho nhiều TVV/CG (tổ chức)
- Không cover được workflow phân công cá nhân vs tổ chức

### Severity
**Major** — không block test happy path 1-1 nhưng block phần lớn TC functional Cluster 1-8 trong R7.7.3 (72 TC).

---

## BUG-VV-A3-002 — Medium

**Tiêu đề:** State sau Phân công là `DA_PHAN_CONG` — không match SM spec critical path

### Mô tả
Spec critical path R7.4.A3: `DA_TIEP_NHAN → DANG_KIEM_TRA → DA_DUYET → DANG_XU_LY → CHO_DUYET_KQ → HOAN_THANH` (6 state).

UI thực tế hiện 10 state:
`Mới tạo / Chờ tiếp nhận / Đã tiếp nhận / Đang kiểm tra / Đã phân công / Đang xử lý / Chờ phê duyệt / Đã duyệt / Hoàn thành / Đã đánh giá`

→ Có thêm state `DA_PHAN_CONG` giữa `DANG_KIEM_TRA` và `DANG_XU_LY` mà spec critical path không liệt kê. Cần BA confirm spec đúng.

### Severity
**Medium** — không block; spec doc cần update để khớp 10 state thực tế (có thể spec list 6 state là rút gọn cho CB NV view).

---

## Note progress

VV-001 LAO_DONG đã đẩy 2/5 happy path transitions:
1. ✅ DA_TIEP_NHAN → DANG_KIEM_TRA (CB NV — Kiểm tra hồ sơ ĐẠT)
2. ✅ DANG_KIEM_TRA → DA_PHAN_CONG (CB NV — Phân công CG Ngô Thị Mười Lăm TVV-BTP-TW-0003)

Còn 3 transitions cần CG login + CB PD login.

---

## Action items
- [ ] BA: confirm UI thực tế simpler than spec (1 dropdown vs 3 cột) — spec rút gọn hay impl chậm?
- [ ] Dev: align UI Phân công với spec FR-05 v3.5 nếu chưa deploy.
- [ ] QA: tiếp tục push VV-001 happy path qua 3 transition còn lại sau confirm spec.
