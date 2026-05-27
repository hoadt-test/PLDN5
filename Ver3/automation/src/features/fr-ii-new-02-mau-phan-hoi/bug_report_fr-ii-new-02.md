# Bug Report — FR-II-NEW-02

| Thông tin | Chi tiết |
|-----------|----------|
| **FR** | FR-II-NEW-02 — Quản lý mẫu câu hỏi/phản hồi |
| **Phát hiện bởi** | Automation suite (Playwright) |
| **Ngày** | 2026-04-19 |
| **Môi trường** | http://103.172.236.130:3000 |

---

## 🟥 BUG-NEW02-01 · [BLOCKER] FR-II-NEW-02 chưa implement trong app

| Field | Value |
|-------|-------|
| **Severity** | Blocker |
| **Priority** | P0 |
| **Component** | UI + API |
| **Affected TC** | 36/42 (TC-001→015, 020→028, 031, 035→037, 046, 052, 016→019, 057, 058) |

### Mô tả

FR-II-NEW-02 được SRS v3.0 mô tả là **UC mới (feedback Q48 của CĐT)**, dùng để quản lý kho mẫu phản hồi/câu hỏi theo lĩnh vực pháp lý tại màn hình **SCR-VIII-06 Tab 3 "Mẫu phản hồi"**, và tích hợp dropdown "Chèn mẫu" vào màn hình soạn phản hồi **SCR-II-02**. Hiện tại **cả UI lẫn API đều chưa tồn tại** trong codebase deploy tại môi trường test.

### Bằng chứng

1. **URL probe — tất cả redirect về `/login` hoặc `/403`:**
   - `/quan-tri/cau-hinh?tab=mau-phan-hoi`
   - `/quan-tri-he-thong/mau-phan-hoi`
   - `/quan-tri/mau-phan-hoi`
   - `/cau-hinh/mau-phan-hoi`
   - `/admin/mau-phan-hoi`

2. **Sidebar "Quản trị hệ thống" (qtht_bn) KHÔNG có mục "Mẫu phản hồi":**
   - Danh mục dùng chung ✓
   - Cấu hình SLA ✓
   - Cấu hình phân công ✓ (FR-II-NEW-01)
   - Ngày lễ ✓
   - Tiêu chí đánh giá hiệu quả ✓
   - Tiêu chí đánh giá chi phí ✓
   - Tài khoản & phân quyền ✓
   - Quản lý API Consumer ✓
   - **Mẫu phản hồi ❌**

3. **Recon screenshots** — xem `src/features/fr-ii-new-02-mau-phan-hoi/_recon/*.png` (lưu full-page HTML + screenshot).

### Tác động

- Toàn bộ các TC liên quan tới CRUD mẫu + dropdown chèn + XSS sanitize + audit log + permission đều KHÔNG thể execute đầy đủ trên app hiện tại.
- Business impact: CB Nghiệp vụ không có công cụ chuẩn hoá câu trả lời hỏi đáp → thời gian xử lý trung bình cao hơn kỳ vọng (SRS nói muốn giảm ~30%).

### Đề xuất fix

1. Implement back-end:
   - Bảng `MAU_PHAN_HOI` với đủ cột theo SRS mục 3.4.3 (id, ten_mau, noi_dung, linh_vuc_id, trang_thai, so_lan_su_dung, mo_ta, tu_khoa, don_vi_id, + common fields).
   - 5 endpoint REST: `GET /api/mau-phan-hoi`, `POST /api/mau-phan-hoi`, `GET /:id`, `PATCH /:id`, `DELETE /:id` (soft delete).
   - Endpoint tăng counter: `POST /api/mau-phan-hoi/:id/use` (khi chèn).
   - Row-level security filter theo `don_vi_id` từ JWT claim (BR-AUTH-08).
   - Sanitize rich-text 2 lớp (input + render): DOMPurify hoặc Jsoup whitelist mode (SEC-06).
   - Audit log mỗi thao tác CUD (BR-DATA-05).

2. Implement front-end:
   - SCR-VIII-06 Tab 3 — CRUD grid + modal.
   - Dropdown "Chèn mẫu" tại SCR-II-02 vùng soạn phản hồi — chỉ hiển thị khi `trang_thai_hoi_dap === 'DANG_XU_LY'` và load mẫu theo `linh_vuc_id + don_vi_id + KICH_HOAT + loai=MAU_PHAN_HOI`.

3. Sau khi DEV xong:
   - Chạy `npm run fr-ii-new-02` để tái kiểm chứng (automation đã ready).
   - Confirm 12 Ambiguities (Q1-Q12) với PO trước khi release.

---

## 🟨 Minor findings (không phải bug, chỉ note)

### LIMIT-NEW02-01 — Thiếu test account cho phủ TC-048

**Vấn đề:** `src/shared/utils/accounts.ts` chưa có account role Doanh nghiệp (DN), CBPD_BN, CBPD_DP. TC-048 (DN không truy cập màn hình) hiện SKIP.

**Đề xuất:** Admin bổ sung account vào `test-accounts.csv` + sync sang `accounts.ts`.

### LIMIT-NEW02-02 — Không verify được toggle nhanh (TC-031)

**Vấn đề:** SRS không mô tả rõ có quick toggle inline hay không (chỉ ghi edit modal). TC-031 đã fallback skip hợp lý.

**Đề xuất:** PO clarify yêu cầu UX — có inline toggle trạng thái hay chỉ sửa qua modal Edit?
