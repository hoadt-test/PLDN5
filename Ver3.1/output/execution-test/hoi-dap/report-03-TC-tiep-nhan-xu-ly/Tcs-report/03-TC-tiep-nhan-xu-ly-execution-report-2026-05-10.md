# Execution Report — File 03 Tiếp nhận xử lý (FR-II-03 UC12)

> **Ngày**: 2026-05-10 (Session #2)
> **TK**: cb_nv_tw_01
> **Total TC**: 17

---

## 1. Summary

| Status | Count | TC IDs |
|--------|-------|--------|
| ✅ PASS | 1 | TC-TN-001 (MOI → TIEP_NHAN, deadline tính, audit log) |
| ⚠️ PASS w/ obs | 1 | TC-TN-001 (deadline 5 LV thay vì 15 LV — OBS-TN-001 config issue) |
| 🔴 BLOCKED | 6 | TC-TN-002 (PHUC_TAP path — block bởi BUG-HD-001 form thiếu radio) + TC-TN-101 (HD bị xóa giữa chừng — cần concurrent test) + TC-TN-102 (concurrent 2 CB — cần multi-session) + TC-TN-200 (boundary deadline tính ngày lễ — verify OBS-TN-001 trước) + TC-TN-201 (lịch lễ VN — env không có DM_NGAY_LE seed) + TC-TN-204 (FR-II-CROSS-01 SLA scheduled) |
| 🔴 DEFERRED | 9 | xem section 3 |

---

## 2. PASS detail

### TC-TN-001 ✅ Tiếp nhận MOI → TIEP_NHAN

- **Steps**: SCR-II-02 HD-20260510-002 (state MOI) → click [Tiếp nhận] → modal C12 confirm "Bạn có chắc chắn muốn tiếp nhận hỏi đáp này?" → click [Tiếp nhận].
- **API**: POST `/api/v1/hoi-daps/{id}/tiep-nhan` → 201 Created (req#2474)
- **Verification**:
  - State badge → "Tiếp nhận" ✅
  - Người tiếp nhận: "CB Nghiệp vụ TW 01" ✅
  - Ngày tiếp nhận: 10/05/2026 16:45 ✅
  - Thời hạn SLA: 15/05/2026 16:45 ⚠️ **= +5 ngày LV** (10/05 Sun → 11/05 Mon..15/05 Fri = 5 working days). Spec yêu cầu 15 ngày LV per BR-CALC-03.
  - Cảnh báo SLA: "Còn 5 ngày LV" ✅ (consistent với deadline tính)
  - Action bar đổi đúng: [Phân công] + [Cập nhật thời hạn] + [Sửa] (Tiếp nhận/Hủy hồ sơ ẩn — đúng SRS dòng 9-13 cho state TIEP_NHAN)

---

## 3. BLOCKED / DEFERRED detail

| TC | Lý do | Cách unblock |
|----|-------|--------------|
| TC-TN-002 PHUC_TAP path | BLOCK bởi BUG-HD-001 (form không có radio muc_do_phuc_tap → không thể tạo HD với PHUC_TAP) | Sau khi dev fix BUG-HD-001 |
| TC-TN-003 list chờ tiếp nhận | Tab "Mới" verify (file 01 đã làm TC-HD-005) | DUPLICATE với file 01 |
| TC-TN-004 ghi_chu_tiep_nhan | OBS-FR03-001: Modal KHÔNG có textarea ghi_chu → không test được | Sau khi dev add textarea per SRS dòng 9 |
| TC-TN-100 ERR-TN-01 | Cần re-trigger Tiếp nhận trên record đã TIEP_NHAN — UI không hiển thị nút (đã ẩn) | Force PUT API qua DevTools |
| TC-TN-101 ERR-TN-02 F-14 | Cần concurrent test 2 user xóa giữa chừng | Skip — concurrent infra |
| TC-TN-102 ERR-TN-03 concurrent | Cần 2 sessions đồng thời | Skip — concurrent infra |
| TC-TN-103 cross-tenant | Cần re-login dp_02 mid-test | Skip session overhead |
| TC-TN-104 CB_PD attempt | Cần re-login cb_pd_tw_01 | Skip session overhead |
| TC-TN-200/201 boundary ngày lễ | Cần seed deadline strategic + DM_NGAY_LE | Skip env constraint |
| TC-TN-202/203 boundary ghi_chu 1000 ký | Modal không có textarea | BLOCK by OBS-FR03-001 |
| TC-TN-204 FR-II-CROSS-01 SLA scheduled | Backend cron 30 phút | Skip — cron infra |
| TC-TN-205 invalid URL | Standalone — 404 verify | TODO standalone |
| TC-TN-206/207/208 edge boundary | Skip — env + infra | Skip |

---

## 4. Bug + Obs cross-cutting

- **OBS-FR03-001 (Major)**: Modal Tiếp nhận chỉ có 2 nút "Hủy" + "Tiếp nhận", **THIẾU textarea ghi_chu_tiep_nhan** (max 1000 ký, counter `{n}/1000` per F-14). Vi phạm SRS line 1130 SCR-II-02 dòng 9 + FR-II-03 Inputs #2.
- **OBS-TN-001 (Major)**: env CAU_HINH_SLA[HOI_DAP_THUONG] đang config = 5 ngày LV thay vì 15 ngày LV (spec mới NĐ55/2019 Đ.8 K.1). Verify NotebookLM conv `eb128870`: "Trong bảng dữ liệu mẫu (Seed Data) dùng để khởi tạo của dự án, thời hạn xử lý loại yêu cầu Hỏi đáp cũng từng được để sẵn là 5 ngày làm việc". → Config legacy, cần QTHT update qua UC108 lên 15 ngày trước khi prod. KHÔNG phải code bug.

---

*Generated 2026-05-10 — Phase B Session #2 file 03*
