# Bug Report — File 01 Quản lý Hỏi đáp (FR-II-01)

> **Ngày**: 2026-05-10
> **Module**: FR-II Hỏi đáp (W3.1)
> **Conv NotebookLM**: `eb128870-2842-4853-a2bf-19fbd0ed60e0`
> **SRS local**: `c:/HoaAG/LuatDN5/Ver3.1/input/srs-v3/srs-fr-02-hoi-dap-v3.1.md`

---

## BUG-HD-001 (Critical) — Form Thêm mới + Chi tiết MISSING field "Mức độ phức tạp"

**Status**: VALID (2-source verified)

**Severity**: 🔴 Critical — Block ship

**TC liên quan**: TC-HD-001 (PASS workaround vì BE default THUONG), TC-HD-002 (BLOCKED — không test được radio PHUC_TAP UI), TC-HD-003 (impacted), AC #2 #3 #4

**Mô tả bug**:
1. **Form Thêm mới** (SCR-II-01 drawer): KHÔNG hiển thị radio-group `muc_do_phuc_tap` (THUONG/PHUC_TAP). User không thể chọn mức độ khi tạo mới.
2. **Chi tiết** (SCR-II-02): KHÔNG hiển thị `Mức độ phức tạp` trong khối "Thông tin câu hỏi" hoặc "Thông tin xử lý".
3. **Hệ quả**: BE default `THUONG` → tất cả HD mới = SLA 15 ngày LV. Không test được PHUC_TAP path (SLA 30 ngày LV NĐ55/2019 Đ.8 K.1).

**Steps to reproduce**:
1. Login cb_nv_tw_01 (OTP 666666).
2. Vào "Quản lý hỏi đáp pháp lý" → Tab Tất cả.
3. Click [+ Thêm mới] → drawer mở.
4. Verify form fields: Mã hỏi đáp / Nội dung* / Lĩnh vực pháp lý* / Kênh tiếp nhận* / Đơn vị xử lý* / Tên người gửi / Email / SĐT / Doanh nghiệp / File đính kèm / Ghi chú.
5. **Expected**: Radio "Mức độ phức tạp *" với 2 options THUONG/PHUC_TAP, default THUONG.
6. **Actual**: KHÔNG có field này.
7. Lưu HD mới → mở chi tiết HD-20260510-002.
8. Verify section "Thông tin câu hỏi": Mã, Lĩnh vực PL, Kênh tiếp nhận, Nội dung, Ngày tạo, Tên người gửi, Email, SĐT.
9. **Expected**: Hiển thị "Mức độ phức tạp: Thường" badge.
10. **Actual**: KHÔNG có.

**Evidence**:
- Form snapshot 16:00: drawer fields list (uid 7_8 → 7_41), không có radio.
- Detail snapshot 16:00: HD-20260510-002 chi tiết, section "Thông tin câu hỏi" không có muc_do_phuc_tap.

**SRS reference (NGUYÊN VĂN 2-source)**:

| Source | Citation |
|--------|----------|
| **NotebookLM** conv eb128870 | "Trường Mức độ phức tạp (`muc_do_phuc_tap`) định dạng radio-group là trường thông tin **bắt buộc (Y)** phải có khi thêm mới hoặc chỉnh sửa hỏi đáp [1, 2]" + "Given CB NV xem chi tiết When chọn hỏi đáp Then hiển thị đầy đủ: nội dung, người gửi, lĩnh vực, thời gian, trạng thái, **mức độ phức tạp**" |
| **SRS local** line 108 | `\| 11 \| muc_do_phuc_tap \| text (enum) \| **Y** \| CHECK IN ('THUONG','PHUC_TAP'). Mặc định 'THUONG'. CB NV phân loại khi tiếp nhận theo NĐ55/2019 Đ.8 K.1` |
| **SRS local** line 1088 (SCR-II-01 dòng 44b) | `\| 44b \| form \| Mức độ phức tạp * \| radio-group \| Bắt buộc. Options: THUONG → "Thường" (mặc định, 15 ngày làm việc) / PHUC_TAP → "Phức tạp" (30 ngày làm việc). Tooltip "Theo NĐ55/2019 Đ.8 K.1..." \| change → cập nhật muc_do_phuc_tap + tính lại hạn xử lý \| luôn hiển thị` |
| **SRS local** line 203 (AC #2) | `Given CB NV xem chi tiết When chọn hỏi đáp Then hiển thị đầy đủ: nội dung, người gửi, lĩnh vực, thời gian, trạng thái, **mức độ phức tạp**` |
| **SRS local** line 205 (AC #4) | `Given CB NV chọn muc_do_phuc_tap=PHUC_TAP khi tạo mới hoặc tiếp nhận When Lưu Then deadline tính theo CAU_HINH_SLA[HOI_DAP_PHUC_TAP] (30 ngày LV) — NĐ55/2019 Đ.8 K.1` |

**Impact**:
- 🔴 BR-CALC-03 không enforce 2 mức SLA — user không quyết định được THUONG/PHUC_TAP
- 🔴 NĐ55/2019 Đ.8 K.1 không tuân thủ (vướng mắc phức tạp 30 ngày LV không có UI)
- 🔴 AC #2 và AC #4 fail
- 🔴 Block file 03 TC-TN-002 (test PHUC_TAP path), file 04 TC-DXL-110 (đổi mức độ — phụ thuộc field tồn tại)

**Suggested fix**:
- Thêm radio-group "Mức độ phức tạp *" vào drawer Thêm mới (sau field Cơ quan tiếp nhận, trước Tên người gửi).
- Thêm row "Mức độ phức tạp" trong khối "Thông tin câu hỏi" SCR-II-02 (badge "Thường" xám hoặc "Phức tạp" cam).
- Thêm cột "Mức độ" trong bảng SCR-II-01 (per dòng 22a).
- Thêm filter "Mức độ" trong filter bar (per dòng 15a).

---

## OBS-HD-001 (Low) — File upload UI cho phép định dạng ngoài SRS spec

**Status**: GAP — chờ BA confirm rule

**Mô tả**: Drawer file upload hiển thị accept formats ".doc, .docx, .xls, .xlsx, .pdf, .jpg, .png, .gif". SRS line 106 chỉ liệt kê "doc/docx/xls/xlsx/pdf".

**Reasoning**:
- NotebookLM citation #1 row #9: `file_dinh_kem | binary[] | N | ... Định dạng: doc/docx/xls/xlsx/pdf`
- UI label hiển thị thêm jpg/png/gif (image formats).
- Không rõ là (a) UI sai spec hoặc (b) BA mở rộng SRS chưa update.

**Action**: Forward Gap-report → BA clarify.

---

## Tổng kết bug-report file 01

- **VALID bugs**: 1 (BUG-HD-001 Critical)
- **GAP observations**: 1 (OBS-HD-001 file format Low)
- **Bug bị loại sau 2-source check**: 0 (toàn bộ findings đều có SRS evidence rõ)

*Generated 2026-05-10 — Phase B file 01 bug verify*
