# Bug Report — R7.2.5 Seed TVV form Tổ chức gap

**Date:** 2026-05-07
**Reporter:** QA (cb_nv_tw_02 session)
**Trigger task:** R7.2.5 Seed 6 TVV TW (MOI_DANG_KY) — fixture v2.7.1
**Screen:** SCR-IV-02 → /chuyen-gia-tvv/tao-moi
**Status:** 🚫 BLOCKED — chờ dev fix
**Evidence:** [r7-2-5-tvv-form-tc-gap.png](../seed/r7-2-5-tvv-form-tc-gap.png)

---

## BUG-FORM-TVV-TC-001 — Major

**Tiêu đề:** Form Thêm TVV combobox "Tổ chức hành nghề chính" KHÔNG link entity TC TV mới (FR-IV-NEW-01) — vẫn dùng DM TO_CHUC_TU_VAN cũ

### Mô tả
Sau SRS update 2026-05-05, FR-IV-NEW-01 đã thêm entity `TO_CHUC_TU_VAN` riêng (CRUD + SM 6 state). R7.2.2 đã seed 5 TC `TC-BTP-TW-0001..0005` → R7.2.3 đã phê duyệt `HOAT_DONG`. Tuy nhiên FE form Thêm TVV (SCR-IV-02) vẫn fetch combobox từ DM cũ:

```
GET /api/v1/danh-muc?loaiDanhMuc=TO_CHUC_TU_VAN&pageSize=100&trangThai=KICH_HOAT
```

Trả 3 hardcoded record:
1. Trung tâm trợ giúp pháp lý
2. Chi nhánh trợ giúp pháp lý
3. Tổ chức tham gia trợ giúp pháp lý

→ KHÔNG hiển thị entity `TC-BTP-TW-0001..0005` mặc dù trạng thái HOAT_DONG.

### Hậu quả
- TVV/CG mới tạo có `to_chuc_chinh_id` trỏ tới ID DM cũ chứ không phải entity mới → mâu thuẫn dữ liệu nghiệp vụ.
- BR-AUTH liên quan TC TV (cấp công nhận, kiểm soát phạm vi LV) không hoạt động qua entity mới.
- Block R7.2.5 (seed TVV theo fixture đã ghi tên TC TV thực).

### Reproduce
1. Login `cb_nv_tw_02` → Mạng lưới TVV → Tư vấn viên/Chuyên gia → Thêm TVV.
2. Form mở → cuộn xuống section "Tổ chức & Mạng lưới" → click combobox "Tổ chức hành nghề chính".
3. Quan sát dropdown chỉ list 3 DM cũ, không có TC TV nào trong số TC-BTP-TW-0001..0005.

### Expected
Combobox phải fetch từ entity TC TV (R7.2.2/R7.2.3 đã seed) với filter `trang_thai=HOAT_DONG`. Endpoint dự kiến: `GET /api/v1/to-chuc-tu-van?trangThai=HOAT_DONG&pageSize=100`.

### Severity
**Major** — block flow nghiệp vụ TVV/CG mới (Trụ A R7.4.A1) + R7.2.5 seed.

### Note SRS
Spec `srs-fr-04-chuyen-gia-tvv.md` FR-IV-NEW-01 line 1080-1188 + entity `TO_CHUC_TU_VAN` line 2254-2298 đã định nghĩa rõ. Test plan R7.4.A1.5 spec dropdown "Người xử lý" link TAI_KHOAN role NHT — ngụ ý chain `TVV.tai_khoan_id → TC TV` cần consistent end-to-end.

---

## BUG-FORM-TVV-TC-002 — Minor (UI quirk)

**Tiêu đề:** Combobox dropdown options unmount sau khi search rỗng, click lại không refetch

### Mô tả
Combobox "Tổ chức hành nghề chính" sau hành vi:
1. Mở dropdown → 3 options hiện.
2. Type "Đoàn" vào search → 0 result (đúng vì DM chỉ 3 record).
3. Clear search về rỗng → listbox empty.
4. Click combobox lần 2 → expanded=true nhưng listbox không có options nào.

Phải reload page mới thấy lại 3 options ban đầu.

### Severity
**Minor** — workaround bằng reload, không block tester.

### Reproduce
Như mô tả. DOM `.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option` rỗng dù dropdown expanded.

---

## Action items
- [ ] Dev #1: refactor combobox endpoint TVV form → entity `TO_CHUC_TU_VAN`.
- [ ] Dev #2: fix combobox refetch khi search clear.
- [ ] BA: confirm fixture mapping `to_chuc_chinh_id` v2.7.1 sau khi dev fix #1 (tên fixture "Đoàn Luật sư Hà Nội" không match seed entity nào — cần adapt sang TC-BTP-TW-0001..0005).
- [ ] QA: re-test R7.2.5 sau dev fix.
