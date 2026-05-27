# BUG SUMMARY — FR-05 Vụ việc HTPL (Trụ A R7.4.A3)

**Date:** 2026-05-07
**Reporter:** QA Team
**Module:** FR-05 Vụ việc HTPL Doanh nghiệp
**Spec ref:** `7.5-vu-viec-htpl.md v3.0` + `6.5-sm-vuviec.md` (sync 2026-05-06)
**Test session:** Wave 2 R7.4.A3 happy path + cascade

---

## 📊 EXECUTIVE SUMMARY

| Metric | Value |
|---|---|
| **Tổng bug** | 5 (3 FR-05 trực tiếp + 2 FR-IV cascade) |
| **Critical** | 1 |
| **Major** | 3 |
| **Medium** | 1 |
| **Minor** | 1 (cascade FR-IV) |
| **Block toàn bộ Wave 2-5** | ✅ Yes (do BUG #5) |
| **Cần dev fix gấp** | 3 (BUG #5 + #1 + #3) |

### Tình trạng module Vụ việc
- ✅ **Tạo VV (Nhập thủ công)**: PASS — 6 VV `DA_TIEP_NHAN` cover 6 LV
- ✅ **Transition #1**: `DA_TIEP_NHAN → DANG_KIEM_TRA` (Kiểm tra hồ sơ ĐẠT) — PASS
- ✅ **Transition #2**: `DANG_KIEM_TRA → DA_PHAN_CONG` (Phân công CG) — PASS với deviation UI
- ❌ **Transition #3**: `DA_PHAN_CONG → DANG_XU_LY` — **BLOCK** (CG không có quyền)
- ❌ **Transition #4-5**: Không test được do block #3

---

## 🔴 BUG #1 (Critical) — CG không có quyền truy cập module Vụ việc

**ID:** `BUG-VV-A3-003`
**FR:** FR-05 (Vụ việc) + FR-X (permission matrix)
**Screen:** SCR-V.I-01 (list VV) + SCR-V.I-03 (chi tiết VV)
**Status:** 🚫 Open — chờ dev fix

### Mô tả
Sau khi CB Nghiệp vụ phân công Vụ việc cho CG (Chuyên gia) thành công (state `DA_PHAN_CONG`):
- CG login (vd `ngo_15` HOAT_DONG) → landed `/403` thay vì dashboard.
- Sidebar CG **chỉ hiện 2 module**: Quản lý đào tạo, tập huấn + Quản lý tư vấn. **THIẾU "Quản lý vụ việc HTPL"**.
- Navigate trực tiếp `/vu-viec/<id>` → vẫn redirect `/403` "Bạn không có quyền truy cập trang này".

### Tác động
**Workflow VV gãy hoàn toàn tại bước CG xử lý.** CG không thể:
- READ Vụ việc đã được phân công cho mình
- Chuyển state `DA_PHAN_CONG → DANG_XU_LY` ("Bắt đầu xử lý")
- Submit kết quả tư vấn → `CHO_DUYET_KQ`

### Cascade block
- Wave 2 R7.4.A3 (workflow VV) — 100% BLOCK
- Wave 3 R7.7.3-PRIVACY (2 TC P0) — BLOCK (cần VV `cong_khai=1`)
- Wave 4.1 R7.4.A3-PUBLIC — BLOCK (cần VV `DA_DUYET`)
- Wave 4.2 R7.4.A3-DN-BS — BLOCK (cần VV `YEU_CAU_BO_SUNG`)
- Wave 5 R7.7.3 (72 TC functional) — BLOCK
- Trụ D R7.4.D1/D2 Đánh giá HQ — BLOCK (cần ≥3 VV `HOAN_THANH`)
- R7.6.1 Chi trả — BLOCK (cần VV `HOAN_THANH`)
- R7.5.1 Dashboard KPI VV — BLOCK
- R7.7.13 Báo cáo / R7.7.16 API — partial BLOCK

### Reproduce
```
1. Login cb_nv_tw_01 → tạo VV qua "Nhập thủ công"
2. Vào VV detail → click "Kiểm tra hồ sơ" → Xác nhận
3. Click "Phân công" → chọn CG (vd Ngô Thị Mười Lăm) → Xác nhận
4. Logout cb_nv_tw_01
5. Login as CG: username=ngo_15, password=Secret@123, OTP=666666
6. → Landed /403 (Expected: dashboard với module VV)
7. Navigate /vu-viec/danh-sach hoặc /vu-viec/<id>
8. → /403 "Bạn không có quyền truy cập trang này"
```

### Expected behavior
CG được phân công VV phải có 3 permission:
- `read_vu_viec` (xem VV thuộc về mình)
- `update_vu_viec_state` từ `DA_PHAN_CONG → DANG_XU_LY`
- `update_ket_qua_vu_viec` để submit kết quả → `CHO_DUYET_KQ`

### Possible root cause
1. **Spec FR-05 v3.5 đã đổi role** từ TVV/CG sang **NHT (Người hỗ trợ)** nhưng:
   - Modal Phân công UI vẫn list CG (Ngô Thị Mười Lăm)
   - BE permission đã chỉ cho NHT → mismatch FE/BE
2. **Hoặc**: dev quên gán `read_vu_viec`, `update_vu_viec` cho role CG

### Action items dev
- [ ] **#1.1** Confirm với BA: theo FR-05 v3.5, role nào xử lý VV (TVV / CG / NHT)?
- [ ] **#1.2** Nếu CG vẫn xử lý VV → cấp 3 permission trên cho role CG
- [ ] **#1.3** Nếu chuyển sang NHT → sửa modal Phân công UI: bỏ CG, chỉ list NHT
- [ ] **#1.4** Test lại happy path sau fix

### Reference files
- `bug-report-r7-4-a3-cg-permission-403.md` (full detail)
- Screenshot chứng cứ: `seed\r7-2-5-env-vv-empty-2026-05-07.png` + log network

---

## 🔴 BUG #2 (Major) — Modal Phân công thiếu 3 cột + 2 thẻ theo spec FR-05 v3.5

**ID:** `BUG-VV-A3-001`
**FR:** FR-05 v3.5
**Screen:** SCR-V.I-03 modal "Phân công tư vấn viên" (state `DANG_KIEM_TRA → DA_PHAN_CONG`)
**Status:** 🚫 Open

### Mô tả
Spec FR-05 v3.5 (sync 2026-05-06) ghi rõ refactor:
> "Bỏ field `nguoi_ho_tro_id`, thay bằng **3 cột phân công** + **2 thẻ Cá nhân/Tổ chức**"

Thực tế UI khi click "Phân công":
- Modal chỉ có **1 dropdown đơn** "Chọn tư vấn viên" (combobox autocomplete)
- KHÔNG có 3 cột phân công riêng biệt
- KHÔNG có 2 thẻ chuyển đổi Cá nhân ↔ Tổ chức
- Chỉ có 1 textarea Ghi chú

### Tác động
- Không support 1 VV phân công cho **nhiều TVV/CG cùng lúc** (Cluster N:N của R7.7.3)
- Không cover được phân công cho **tổ chức** (TC TV) thay vì cá nhân
- BR-AUTH liên quan phân công đa role không kiểm thử được
- Block ~30-40% TC functional R7.7.3 (Cluster 1-3 phân công)

### Reproduce
```
1. Login cb_nv_tw_01 → vào VV detail (state DANG_KIEM_TRA)
2. Click button "Phân công"
3. Quan sát modal: chỉ 1 dropdown + 1 textarea ghi chú
```

### Expected
Modal Phân công phải có:
- **Cột 1**: Người chính (TVV/CG chính)
- **Cột 2**: Người phối hợp (optional, multi-select)
- **Cột 3**: Người quan sát (optional)
- **2 thẻ tab**: "Cá nhân" / "Tổ chức tư vấn"
- Logic gợi ý theo lĩnh vực giữ nguyên

### Action items dev
- [ ] **#2.1** Refactor modal Phân công theo spec FR-05 v3.5 (3 cột + 2 thẻ)
- [ ] **#2.2** Schema DB: bỏ `nguoi_ho_tro_id`, thay bằng cấu trúc N:N (bảng `phan_cong_vu_viec`)
- [ ] **#2.3** API endpoint POST/PATCH phân công support multi assignee

### Reference files
- `bug-report-r7-4-a3-fr05-v35-deviation.md`

---

## 🔴 BUG #3 (Major) — Form Thêm TVV combobox Tổ chức KHÔNG link entity TC TV mới

**ID:** `BUG-FORM-TVV-TC-001`
**FR:** FR-IV-01 (TVV) — **cascade block FR-05** (cần TVV active để workflow VV chạy theo spec gốc)
**Screen:** SCR-IV-02 form Thêm TVV → section "Tổ chức & Mạng lưới"
**Status:** 🚫 Open

### Mô tả
Sau SRS update 2026-05-05, FR-IV-NEW-01 thêm entity `TO_CHUC_TU_VAN` (CRUD + SM 6 state). Đã seed 5 TC `TC-BTP-TW-0001..0005` `HOAT_DONG` qua R7.2.2/R7.2.3.

Tuy nhiên FE form Thêm TVV (SCR-IV-02) combobox "Tổ chức hành nghề chính" vẫn gọi:
```
GET /api/v1/danh-muc?loaiDanhMuc=TO_CHUC_TU_VAN&pageSize=100&trangThai=KICH_HOAT
```
Trả về 3 record DM cũ hardcoded:
1. Trung tâm trợ giúp pháp lý
2. Chi nhánh trợ giúp pháp lý
3. Tổ chức tham gia trợ giúp pháp lý

→ KHÔNG hiện entity `TC-BTP-TW-0001..0005` đã `HOAT_DONG`.

### Tác động
- TVV/CG mới tạo có `to_chuc_chinh_id` trỏ tới ID DM cũ chứ không phải entity mới
- Mâu thuẫn nghiệp vụ: TVV không thuộc tổ chức tư vấn thực sự
- BR-AUTH theo TC TV (cấp công nhận, kiểm soát phạm vi LV) không hoạt động
- **Block R7.2.5** seed TVV → cascade Wave 1 (R7.4.A1/A2/A1.5) → cascade Wave 2 (R7.4.A3 nếu spec yêu cầu TVV xử lý)

### Reproduce
```
1. Login cb_nv_tw_02 → Mạng lưới TVV → Thêm TVV
2. Cuộn xuống section "Tổ chức & Mạng lưới"
3. Click combobox "Tổ chức hành nghề chính"
4. Quan sát: chỉ 3 mục DM cũ, KHÔNG có TC-BTP-TW-0001..0005
```

### Expected
Combobox phải fetch endpoint mới:
```
GET /api/v1/to-chuc-tu-van?trangThai=HOAT_DONG&pageSize=100
```
Trả về entity TC TV đã phê duyệt R7.2.3.

### Action items dev
- [ ] **#3.1** Refactor combobox endpoint từ DM cũ → entity `TO_CHUC_TU_VAN` mới
- [ ] **#3.2** BA confirm fixture v2.7.1 mapping `to_chuc_chinh_id` (tên fixture "Đoàn Luật sư Hà Nội" không match — cần adapt)
- [ ] **#3.3** Migration DB: TVV/CG cũ có `to_chuc_chinh_id` trỏ DM cũ → cần convert sang entity mới?

### Reference files
- `bug-report-r7-2-5-form-tvv-tc.md`

---

## 🟠 BUG #4 (Medium) — UI VV có 10 state, spec critical path chỉ liệt kê 6

**ID:** `BUG-VV-A3-002`
**FR:** FR-05 v3.5
**Screen:** SCR-V.I-03 timeline header
**Status:** 📝 Doc-only — không block test

### Mô tả
Spec critical path R7.4.A3 (todo.md + plan.md) ghi:
> `DA_TIEP_NHAN → DANG_KIEM_TRA → DA_DUYET → DANG_XU_LY → CHO_DUYET_KQ → HOAN_THANH` (6 state)

UI thực tế hiển thị **10 state** ở timeline header:
```
Mới tạo / Chờ tiếp nhận / Đã tiếp nhận / Đang kiểm tra /
Đã phân công / Đang xử lý / Chờ phê duyệt / Đã duyệt /
Hoàn thành / Đã đánh giá
```

→ Có thêm state `DA_PHAN_CONG` giữa `DANG_KIEM_TRA` và `DANG_XU_LY` mà spec critical path không list.

### Tác động
- Không block test (UI vẫn flow đúng theo 10 state)
- Spec doc cần update để khớp impl

### Action items
- [ ] **#4.1** BA: confirm 10 state là chuẩn — nếu đúng thì update spec critical path từ 6 → 10 state (hoặc clarify "6 state là rút gọn cho CB NV view")
- [ ] **#4.2** QA: update plan.md + 6.5-sm-vuviec.md theo confirm BA

### Reference files
- `bug-report-r7-4-a3-fr05-v35-deviation.md`

---

## 🟡 BUG #5 (Minor) — Combobox Tổ chức unmount sau search rỗng

**ID:** `BUG-FORM-TVV-TC-002`
**FR:** FR-IV (cascade)
**Screen:** SCR-IV-02 combobox "Tổ chức hành nghề chính"
**Status:** ✏️ Open — có workaround

### Mô tả
Combobox autocomplete behavior:
1. Mở dropdown lần 1 → 3 options hiện
2. Type "Đoàn" search → 0 result (đúng)
3. Clear text → listbox empty
4. Click combobox lần 2 → expanded=true nhưng listbox không có options

Phải reload page mới thấy lại 3 options ban đầu.

### Tác động
Slow tester nhưng có workaround (reload). Không block.

### Action items dev
- [ ] **#5.1** Fix listbox state — sau clear search, refetch options từ cache hoặc API

### Reference files
- `bug-report-r7-2-5-form-tvv-tc.md`

---

## 🌐 IMPACT MAP

```
BUG #1 BUG-VV-A3-003 (Critical CG /403)
  └── Wave 2 R7.4.A3 (workflow VV) BLOCK
        ├── Wave 3 R7.7.3-PRIVACY BLOCK
        ├── Wave 4.1 R7.4.A3-PUBLIC BLOCK
        ├── Wave 4.2 R7.4.A3-DN-BS BLOCK
        ├── Wave 5 R7.7.3 (72 TC) BLOCK
        ├── Trụ D R7.4.D1/D2 Đánh giá HQ BLOCK (cần ≥3 HOAN_THANH)
        ├── R7.6.1 Chi trả BLOCK (cần HOAN_THANH)
        ├── R7.5.1 Dashboard KPI BLOCK
        └── R7.7.13 Báo cáo + R7.7.16 API partial BLOCK

BUG #2 BUG-VV-A3-001 (Major modal 1 dropdown)
  └── R7.7.3 (72 TC) ~30-40% BLOCK
        ├── Cluster 1 phân công đa role
        ├── Cluster 2 N:N TVV/CG
        └── Cluster 3 phân công tổ chức

BUG #3 BUG-FORM-TVV-TC-001 (Major TVV form)
  └── R7.2.5 BLOCK
        ├── R7.4.A1 TVV workflow BLOCK
        ├── R7.4.A2 Tiếp nhận TVV BLOCK
        ├── R7.4.A1.5 PC backfill BLOCK
        └── R7.7.2 CG/TVV functional 31 TC BLOCK

BUG #4 (Medium) → Doc update only
BUG #5 (Minor) → Workaround OK
```

---

## 🎯 PRIORITY DEV FIX

| Priority | Bug | Lý do | ETA estimate |
|:-:|---|---|---|
| **P0** | #1 BUG-VV-A3-003 | Critical, block 100% Wave 2-5 + Trụ D + Chi trả | 1-2 ngày |
| **P1** | #3 BUG-FORM-TVV-TC-001 | Major, block Wave 1 + R7.2.5 + cascade | 1 ngày |
| **P2** | #2 BUG-VV-A3-001 | Major, block ~30-40% TC R7.7.3 | 2-3 ngày (refactor) |
| **P3** | #4 BUG-VV-A3-002 | Medium, doc update | 30 phút |
| **P4** | #5 BUG-FORM-TVV-TC-002 | Minor, có workaround | 1-2h |

**Khuyến nghị:** Fix P0 + P1 song song trước → unblock toàn bộ luồng VV → QA re-test happy path → tiếp tục P2/P3/P4.

---

## 📁 ATTACHMENTS

### Bug-report markdown chi tiết
```
output\qa-reports\round7-2026-05-06\bug-reports\
├── bug-report-r7-2-5-form-tvv-tc.md            (BUG #3 + #5)
├── bug-report-r7-4-a3-fr05-v35-deviation.md    (BUG #2 + #4)
└── bug-report-r7-4-a3-cg-permission-403.md     (BUG #1 Critical)
```

### Screenshot bằng chứng
```
output\qa-reports\round7-2026-05-06\seed\
├── r7-2-5-tvv-form-tc-gap.png            (BUG #3 — combobox 3 DM cũ)
├── r7-2-5-env-vv-empty-2026-05-07.png    (Env wipe overnight)
└── r7-3-2-reseed-6-vv-2026-05-07.png     (6 VV re-seed PASS)
```

---

## 📞 CONTACT

- **QA Reporter**: ngocbich4686@gmail.com
- **Test session**: 2026-05-07 (cb_nv_tw_01 + ngo_15 CG)
- **Spec ref**: `srs-update-2026-05-04/srs-fr-05-vu-viec-htpl.md` v3.5
- **Test data**: 6 VV `DA_TIEP_NHAN` (VV-BTP-TW-20260507-001..006), 6 CG HOAT_DONG, 36 DN

---

**Trạng thái:** Đang chờ dev confirm + fix P0/P1 để unblock Wave 2.
