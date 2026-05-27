# BUG-KHO-001 — Modal Thêm câu hỏi thiếu 3 field upload/text

> **Severity:** Major (block TC-KHO-201/202/203 và workflow công khai sau)
> **Module:** FR-13 / SCR-X2-01 / UC154
> **TC Trace:** TC-KHO-004 / TC-KHO-201 / TC-KHO-202 / TC-KHO-203 + spec SRS §FR-X.2-01 Inputs

## Mô tả

Modal "Thêm câu hỏi" hiện chỉ render 4/7 field theo SRS Inputs list:

| # | Field | SRS line | Trong modal? |
|---|-------|----------|--------------|
| 2 | cau_hoi | 103 | ✅ |
| 3 | cau_tra_loi | 104 | ✅ |
| 4 | linh_vuc_id | 105 | ✅ |
| 5 | tu_khoa | 106 | ✅ |
| 9 | **anh_dai_dien** (jpg/png/gif, max 5MB) | 109 | ❌ MISSING |
| 10 | **mo_ta_cong_khai** (text long) | 110 | ❌ MISSING |
| 11 | **file_dinh_kem_cong_khai** (PDF/DOC/DOCX/XLS/XLSX, max 20MB/file, multi) | 111 | ❌ MISSING |

## 2-source verify

1. **SRS local** `srs-fr-13-tv-nhanh-v3.1.md` line 109-111: 3 field đều khai báo trong Inputs, kèm ràng buộc kích thước/định dạng.
2. **NotebookLM** 4dd0675e cross-check: UC154 nguồn THU_CONG cần đủ Inputs CSV — không có ghi chú "input only at Công khai stage".
3. **TC-KHO-004 spec** rõ ràng kỳ vọng UI upload trong modal Thêm Q&A.

→ Đây là BUG, không phải SPEC-CLARIFY. Dù 3 field KBB, vẫn cần UI input để CB NV nhập trước khi gửi duyệt — chuẩn bị cho bước Công khai (UC156 / FR-X.2-06 §4.1 payload yêu cầu các field này).

## Bước tái hiện

1. Login `cb_nv_tw_01` / Secret@123 / OTP 666666.
2. Navigate `/tv-nhanh/kho-cau-hoi`.
3. Click `[+ Thêm câu hỏi]`.
4. Modal mở.

## Hiện trạng

Modal có 4 control:
- `* Câu hỏi` (textarea)
- `* Câu trả lời` (textarea — KHÔNG phải Rich Text Editor như spec SCR-X2-01 row C16)
- `* Lĩnh vực` (select)
- `Từ khóa` (tag input)

Bottom: `[Hủy] [Lưu]`.

## Kỳ vọng

Modal cần có thêm:
- Upload `Ảnh đại diện` (jpg/png/gif, max 5MB) — single image preview thumb
- `Mô tả công khai` (textarea long — khác cau_hoi/cau_tra_loi nội bộ)
- Upload `Tệp đính kèm công khai` (PDF/DOC/DOCX/XLS/XLSX, max 20MB/file, multiple) — preview list

API contract `POST /api/v1/kho-cau-hois` hiện chấp nhận body `{cauHoi, cauTraLoi, linhVucId, tuKhoa}` — BE có cột `anhDaiDien`, `moTaCongKhai`, `fileDinhKemCongKhai` (sample GET trả) nhưng chưa expose qua POST UI.

## Tác động

- Block TC-KHO-004, 201, 202, 203 (boundary upload).
- Block luồng Công khai UC156 (FR-X.2-06) đầy đủ payload — Cổng PLQG nhận thiếu ảnh + mô tả + tệp đính kèm.
- Buộc CB NV phải gọi API trực tiếp hoặc dùng PATCH sau khi tạo — workaround thiếu UX.

## Ship-blocker?

Có. Block file 05 (UC156 Công khai) workflow đầy đủ.
