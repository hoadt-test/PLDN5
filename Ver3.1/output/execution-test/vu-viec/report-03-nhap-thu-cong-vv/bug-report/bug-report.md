# Bug Report — B3: CB NV nhập VV thủ công (UC54)

> **TC file:** `03-TC-nhap-thu-cong-vv.md` · **Ngày:** 2026-05-10
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec-v3.1.md`

| Bug ID | Severity | Title |
|--------|----------|-------|
| BUG-VV-NH-001 | Major | Action-bar SCR-V.I-02 chỉ có 2 nút [Hủy][Lưu] thay 3 nút theo spec |
| BUG-VV-NH-002 | **Critical** | Form Accordion-2 SCR-V.I-02 thiếu field `uu_tien` + `ly_do_uu_tien` |

---

## BUG-VV-NH-001 — Action-bar SCR-V.I-02 thiếu nút phân biệt Lưu nháp vs Tiếp nhận (Major)

### Mô tả
Action-bar trang `/vu-viec/tao-moi` chỉ hiển thị 2 nút: `[Hủy]` `[Lưu]`. Spec SCR-V.I-02 row 27 yêu cầu **3 nút riêng**: `[Hủy] [Lưu nháp] [Lưu & Tiếp nhận]`. Sự thiếu phân biệt giữa "Lưu nháp" (state MOI_TAO) và "Lưu & Tiếp nhận" (state DA_TIEP_NHAN) khiến CB NV **không kiểm soát được trạng thái VV mới tạo** — UC54 spec cần state DA_TIEP_NHAN trực tiếp (srs-fr-05:333) còn drafting cần MOI_TAO.

### Bước tái hiện
1. Login `cb_nv_tw_01` → `/dashboard`.
2. Click sidebar "Quản lý vụ việc hỗ trợ pháp lý" → `/vu-viec/danh-sach`.
3. Click toolbar [+ Nhập thủ công] → `/vu-viec/tao-moi`.
4. Quan sát action-bar dưới cùng form.

### Kết quả mong đợi (SRS srs-fr-05:1738)
```
[Hủy] [Lưu nháp] [Lưu & Tiếp nhận]
```
Trong đó `[Lưu nháp]` → INSERT VU_VIEC trang_thai='MOI_TAO' (validate tối thiểu); `[Lưu & Tiếp nhận]` → INSERT trang_thai='DA_TIEP_NHAN' + tính deadline_sla (validate full BR-CALC-04).

### Kết quả thực tế
Chỉ 2 nút: `[Hủy]` + `[Lưu]`. Không rõ click [Lưu] → trạng thái MOI_TAO hay DA_TIEP_NHAN.

### Bằng chứng
- `evaluate_script` 2026-05-10 09:53:30 trên `/vu-viec/tao-moi`:
  ```
  visible buttons (action-bar): "Tìm doanh nghiệp", "Hủy", "Lưu"
  ```

### So sánh SRS
- SRS line 1738 (SCR-V.I-02 row 27 Action-bar):
  > `Action-bar | [Hủy] [Lưu nháp] [Lưu & Tiếp nhận] | click → reset / save draft (UC54 step 7) / save + transition DA_TIEP_NHAN`
- SRS line 333 (UC54 step 7):
  > `INSERT VU_VIEC trang_thai='DA_TIEP_NHAN'`

→ Spec define rõ 2 nút riêng, UI gộp thành 1.

---

## BUG-VV-NH-002 — Form Accordion-2 thiếu field uu_tien + ly_do_uu_tien (Critical)

### Mô tả
Form SCR-V.I-02 chế độ CB NV nhập thủ công (`/vu-viec/tao-moi`) **hoàn toàn không có** 2 field mandatory cho UC54: `uu_tien` (dropdown 1-5, default tính theo BR-CALC-04) và `ly_do_uu_tien` (textarea conditional khi user override). Thiếu 2 field này khiến:
- UC54 step 6 "Auto-calc uu_tien theo BR-CALC-04" không có UI feedback
- CB NV không thể override priority (vd VV khẩn cấp lifesaving) — chỉ có thể chấp nhận giá trị BR-CALC-04 ngầm
- Spec srs-fr-05:318-319 + 332 quote rõ 2 input + override flow → vi phạm spec

### Bước tái hiện
1. Login `cb_nv_tw_01`.
2. Mở `/vu-viec/tao-moi` qua [+ Nhập thủ công].
3. Quan sát Accordion-2 "Nội dung Yêu cầu".

### Kết quả mong đợi
Accordion-2 chứa các field theo spec srs-fr-05:1722-1728:
```
- tieu_de (textbox *)
- linh_vuc_id (dropdown *)
- loai_hinh_ht_id (dropdown *)
- noi_dung_yeu_cau (rich-text *)
- vu_viec_vuong_mac (rich-text)
- ghi_chu (textarea)
- uu_tien (dropdown 1-5, auto-default BR-CALC-04)   ← MISSING
- ly_do_uu_tien (textarea, hidden default, hiện khi override) ← MISSING
```

### Kết quả thực tế
Accordion-2 chỉ có **6 field**: Tiêu đề vụ việc, Nội dung yêu cầu, Lĩnh vực pháp luật, Loại hình hỗ trợ, Vướng mắc, Ghi chú. **Không có** field `uu_tien` hoặc `ly_do_uu_tien` ở bất kỳ Accordion nào.

### Bằng chứng
- `evaluate_script` labels query 2026-05-10 09:54 trên `/vu-viec/tao-moi`:
  ```
  labels: ["Tiêu đề vụ việc", "Nội dung yêu cầu", "Lĩnh vực pháp luật", "Loại hình hỗ trợ", "Vướng mắc", "Ghi chú", "Kênh tiếp nhận", "Người tiếp nhận"]
  hasUuTien: false (full main text grep)
  ```

### So sánh SRS
- SRS line 318-319 (FR-V.I-04 UC54 Inputs #10-11):
  > `10 | uu_tien | int | N | Default theo BR-CALC-04. CB NV có thể override 1-5`
  > `11 | ly_do_uu_tien | text | N | Required khi uu_tien override khác BR-CALC-04. Max 500 ký tự`
- SRS line 332 (UC54 step 6):
  > `Auto-calc uu_tien theo BR-CALC-04 (lookup BR_CALC_04_INPUTS từ DOANH_NGHIEP). Nếu CB NV override → require ly_do_uu_tien`
- SRS line 1722-1728 (SCR-V.I-02 Accordion-2 components):
  > Mention 8 component cho UC54 instance, including uu_tien dropdown + ly_do_uu_tien.

### Mức độ
**Critical** — UC54 BR-CALC-04 priority logic là yếu tố cốt lõi nghiệp vụ TGPL (DN ưu tiên: nữ làm chủ + KT ≥30% + lao động nữ + ngành ưu tiên...). Thiếu UI = CB NV không thể manage priority = mọi VV nhập tay đều dùng priority default = ảnh hưởng SLA tracking + phân công logic + BR-CALC-04 entire policy.
