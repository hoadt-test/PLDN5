# Bug Report — R7.4.A3 CG không có quyền truy cập module Vụ việc

**Date:** 2026-05-07
**Reporter:** QA (ngo_15 CG session)
**Trigger task:** R7.4.A3 VV-001 LAO_DONG happy path — CG xử lý
**Severity:** **Critical** — block toàn bộ R7.4.A3 workaround dùng CG

---

## BUG-VV-A3-003 — Critical

**Tiêu đề:** CG (vai trò Chuyên gia) bị 403 khi truy cập module Vụ việc dù được phân công

### Mô tả
Sau khi CB NV (cb_nv_tw_01) phân công VV-BTP-TW-20260507-001 LAO_DONG cho CG `ngo_15` (Ngô Thị Mười Lăm — TVV-BTP-TW-0003) thành công (state DA_PHAN_CONG):

1. Login CG `ngo_15` (HOAT_DONG) → landed `/403` (không phải dashboard).
2. Sidebar CG chỉ hiện 2 module: **Quản lý đào tạo, tập huấn** + **Quản lý tư vấn**. KHÔNG có "Quản lý vụ việc HTPL".
3. Navigate trực tiếp `/vu-viec/<id>` → vẫn redirect `/403` "Bạn không có quyền truy cập trang này."

### Hậu quả
- **Workflow VV GÃY** tại step CG xử lý.
- CG không thể chuyển VV `DA_PHAN_CONG → DANG_XU_LY → CHO_DUYET_KQ`.
- Toàn bộ R7.4.A3 happy path block.
- Cascade: R7.4.A3-PUBLIC, R7.4.A3-DN-BS, R7.7.3-PRIVACY, R7.7.3 (72 TC), R7.5.1 Dashboard, R7.6.1 Chi trả, R7.4.D1/D2 Đánh giá HQ — tất cả phụ thuộc state HOAN_THANH của VV.

### Reproduce
1. CB NV: tạo VV → Kiểm tra hồ sơ ĐẠT → Phân công cho CG (modal hiện CG có lĩnh vực phù hợp).
2. Logout → Login as CG (`ngo_15` Secret@123 OTP 666666).
3. Quan sát landing page: **/403**.
4. Navigate `/vu-viec/danh-sach` hoặc `/vu-viec/<id>` → 403.

### Expected
CG được phân công VV phải có quyền:
- READ module Vụ việc (xem VV của mình)
- UPDATE state `DA_PHAN_CONG → DANG_XU_LY` ("Bắt đầu xử lý")
- UPDATE state `DANG_XU_LY → CHO_DUYET_KQ` (Submit kết quả tư vấn)

### Possible cause
1. Spec FR-05 v3.5 đã đổi role người xử lý từ TVV/CG sang **NHT (Người hỗ trợ)** — modal Phân công UI vẫn list CG nhưng BE permission đã chỉ cho NHT.
2. Hoặc dev quên gán permission `read_vu_viec`, `update_vu_viec` cho role CG.

### Severity
**Critical** — block toàn bộ luồng VV. Cần escalate dev fix permission ngay.

---

## Impact map

```
BUG-VV-A3-003 (CG no perm VV)
  → R7.4.A3 happy path BLOCK (CG không xử lý được)
    → R7.4.A3-PUBLIC BLOCK (cần VV DA_DUYET)
    → R7.4.A3-DN-BS BLOCK (cần VV YEU_CAU_BO_SUNG)
    → R7.7.3-PRIVACY BLOCK (cần VV cong_khai)
    → R7.7.3 72 TC BLOCK
    → R7.5.1 Dashboard KPI BLOCK
    → R7.6.1 Chi trả BLOCK (cần VV HOAN_THANH)
    → R7.4.D1/D2 Đánh giá HQ BLOCK (cần ≥3 VV HOAN_THANH)
    → R7.7.13 Báo cáo / R7.7.16 API / R7.4.B7 Khóa học (chuyên gia giảng dạy?) — partial block
```

## Workaround tested
- ❌ Login CG → 403, không có submodule VV.
- ❌ Direct URL `/vu-viec/<id>` → 403.

## Workaround ý kiến (chưa test)
- Try login NHT (`nht_01`) — có thể NHT mới là role mặc định FR-05 v3.5.
- Bypass UI: API direct call qua token cb_nv_tw_01 với endpoint `PATCH /api/v1/vu-viecs/<id>/transition` (cần dev confirm).
- Dev fix permission CG.

## Action items
- [ ] Dev #1 (Critical): Cấp permission CG truy cập module Vụ việc HOẶC clarify role nào xử lý VV theo FR-05 v3.5.
- [ ] BA: Confirm spec FR-05 v3.5 — TVV/CG/NHT ai là người xử lý VV?
- [ ] QA: Re-test sau dev fix.
