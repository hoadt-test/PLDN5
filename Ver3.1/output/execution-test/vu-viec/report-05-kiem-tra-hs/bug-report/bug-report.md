# Bug Report — B5: Kiểm tra HS Vụ việc (UC56)

> **TC file:** `05-TC-kiem-tra-hs.md` · **Ngày:** 2026-05-10
> **Verify nguồn:** SRS local `srs-fr-05-vu-viec-v3.1.md` line 516-522 + 1765

## BUG-VV-KT-001 — Modal Kiểm tra HS thiếu checklist tương tác (Critical)

### Mô tả
Modal "Kiểm tra hồ sơ" của UC56 chỉ hiện 6 hạng mục Mẫu 01 NĐ55 dưới dạng **`<ul>` text liệt kê tĩnh** + 1 nút [Xác nhận] mặc định toàn bộ "ĐẠT". UI **không cho phép** CB NV mark từng item kết quả riêng (Đạt/Không đạt + ghi chú), không cho chọn ket_luan tổng hợp (3 enum DAT/KHONG_DAT/YEU_CAU_BO_SUNG), không hiển thị counter "Lần bổ sung". Vi phạm spec FR-V.I-06 + BR-EC-15.

### Bước tái hiện
1. Login `cb_nv_tw_01`. Vào VV-BTP-TW-20260510-002 (state DA_TIEP_NHAN).
2. Click nút [Kiểm tra hồ sơ] trong action-bar.
3. Quan sát modal "Kiểm tra hồ sơ".

### Kết quả mong đợi (SRS srs-fr-05:516-522 + 1765)
Modal có 4 nhóm input:
1. **Checklist 6 hạng mục** (Mẫu 01 NĐ55), mỗi hạng mục có:
   - 2 radio: Đạt / Không đạt
   - Ô textbox `ghi_chu` (text optional)
2. **Dropdown `ket_luan`** với 3 option: DAT / KHONG_DAT / YEU_CAU_BO_SUNG
3. **Field `ly_do`** textarea (initially không bắt buộc, bắt buộc khi YCBS hoặc KHONG_DAT)
4. **Counter** "Lần bổ sung: {n}/3" (highlight đỏ khi n≥2)
5. Action: [Hủy] [Lưu] / [Xác nhận]

### Kết quả thực tế
Modal "Kiểm tra hồ sơ" chỉ chứa:
- Text static: "Xác nhận hồ sơ đã kiểm tra **ĐẠT** các điều kiện:"
- 6 hạng mục dưới dạng `<ul><li>...</li></ul>` không tương tác
- Text: "Vụ việc sẽ sẵn sàng để phân công tư vấn viên."
- Action: [Hủy] [Xác nhận]

KHÔNG có 4 input groups spec yêu cầu. Click [Xác nhận] sẽ luôn submit ket_luan='DAT' default → CB NV không bao giờ mark được từng item Không đạt hoặc YCBS từ modal này.

(Note: VV chuyển sang DANG_KIEM_TRA state sau Xác nhận, sau đó action toolbar có 3 nút [Phân công] / [Yêu cầu bổ sung] / [Không đạt]. Có thể đây là implementation split ket_luan vào next step UI thay vì trong modal — **NHƯNG** vẫn vi phạm spec line 516-522 yêu cầu **per-item checklist + ket_luan dropdown** trong cùng modal.)

### Bằng chứng
- Modal snapshot `.playwright-mcp/page-2026-05-10T10-12-55-346Z.yml`:
  ```yaml
  - dialog "Kiểm tra hồ sơ":
      - generic: "Xác nhận hồ sơ đã kiểm tra ĐẠT các điều kiện:"
      - list:
          - listitem: "Văn bản đề nghị hỗ trợ (Mẫu 01 NĐ55)"
          - listitem: "Bản chụp Giấy CNĐKKD"
          - listitem: "Tờ khai xác định quy mô DN (NĐ39/2018)"
          - listitem: "Hợp đồng dịch vụ TVPL"
          - listitem: "Văn bản TVPL (bản đầy đủ)"
          - listitem: "Văn bản TVPL (bản loại bỏ bí mật KD)"
      - button: "Hủy"
      - button: "Xác nhận"
  ```
- 0 radio/textbox input trong dialog `evaluate` 2026-05-10 10:12:55

### So sánh SRS
- SRS line 516-522 (FR-V.I-06 Inputs UC56):
  > `Inputs: vu_viec_id + checklist[6_items] + ket_luan(DAT/KHONG_DAT/YEU_CAU_BO_SUNG) + ly_do(text) + bo_sung_count`
  > `Mỗi item checklist: dat (boolean) + ghi_chu (text)`
- SRS line 1765 (SCR-V.I-03 Accordion 4):
  > `Checklist 6 hạng mục Mẫu 01 NĐ55 với radio/checkbox + dropdown ket_luan + counter "Lần bổ sung: {n}/3"`
- BR-EC-15 (srs-fr-05:2487):
  > `bo_sung_count tăng mỗi lần YEU_CAU_BO_SUNG. Lần thứ 4 KHONG_DAT → tự động TỪ CHỐI`

### Mức độ
**Critical** — UC56 kiểm tra HS là gate quan trọng SM-VUVIEC: chỉ VV ĐẠT mới được phân công tiếp; YCBS gửi DN bổ sung; KHÔNG ĐẠT chuyển TỪ CHỐI. Thiếu UI per-item checklist khiến:
- CB NV không track được hạng mục cụ thể nào không đạt
- Không thể ghi chú per-item cho audit trail
- BR-EC-15 counter "Lần bổ sung" không hiển thị → CB NV không biết VV đang ở lần bổ sung mấy / 3
- ly_do field cho YCBS/KHONG_DAT không có form input (mặc dù có nút [Yêu cầu bổ sung] [Không đạt] sau — nhưng chưa verify modal nhập ly_do)
