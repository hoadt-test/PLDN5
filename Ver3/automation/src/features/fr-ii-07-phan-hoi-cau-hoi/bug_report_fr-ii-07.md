# Bug Report — FR-II-07: Phản hồi câu hỏi (UC16)

Phát hiện trong baseline run 2026-04-19 — app `http://103.172.236.130:3000`.
**Đã verify lại bằng MCP browser + Playwright recon.**

---

## BUG-PH07-01 (REVISED) — FR-II-07 UI implement MỘT PHẦN, thiếu 4 thành phần

| Trường | Giá trị |
|--------|---------|
| **Severity** | 🟠 High (downgraded từ Critical sau verify) |
| **Priority** | P1 |
| **Module** | FR-II-07 — Soạn phản hồi |
| **Màn ảnh hưởng** | SCR-II-02 (chi tiết Hỏi đáp, phần "Soạn phản hồi") |
| **Test case bắt được** | TC-015/016 (XSS), TC-024/027/028 (file upload), TC-035/037 (checkbox), TC-042 (BR-FLOW-01) |
| **Evidence** | Playwright DOM recon log — verify run 2026-04-19 15:54 UTC |

### 🔍 Kết quả verify DOM (HD-20260417-014, trạng thái `Đang xử lý`)

**✅ ĐÃ có (PASS theo UX-Spec MH-02.2):**
- Heading `Soạn phản hồi` (section title trong nội dung)
- Textarea `Nhập nội dung phản hồi...` (field #2)
- Textarea `Trích dẫn văn bản pháp luật liên quan...` (field #3, row 21)
- Textarea `Gợi ý thêm cho doanh nghiệp...` (field #4, row 22)
- Nút `Lưu nháp` (row 25)
- Nút `Gửi phản hồi` (row 26)

**❌ THIẾU (so với UX-Spec MH-02.2 rows 19-24):**

| # | Thành phần | UX-Spec | Impact |
|---|-----------|---------|--------|
| 1 | **Dropdown chèn mẫu phản hồi** (row 19) | `select (searchable)` từ `MAU_PHAN_HOI` → prefill editor | CB không chèn được mẫu → workload ++ |
| 2 | **Rich-text editor** (row 20) | `rich-text-editor` WYSIWYG 5000 ký tự | Actual: plain `<textarea>` — không bold/list/VBPL format → vi phạm SEC-06 (XSS sanitize cần HTML layer), counter ký tự không có |
| 3 | **File đính kèm** (row 23) | `file-upload` max 20MB/file, doc/docx/xls/xlsx/pdf | CB không đính kèm được VBPL PDF/DOCX → blocker nghiệp vụ pháp lý |
| 4 | **Checkbox "Đã trả lời"** (row 24) | `checkbox` → tick → **BR-FLOW-01 auto-transition `DA_TRA_LOI → CHO_PHE_DUYET`** | 🚨 **Blocker critical**: không có cách chuyển `DANG_XU_LY → CHO_PHE_DUYET` qua UI — hồ sơ stuck, không thể gửi CB PD duyệt. |
| 5 | **Nút "Soạn phản hồi" trên action-bar** (row 11) | primary button | Actual: chỉ có `Quay lại`, `Phân công`, `Sửa`. Form phản hồi nằm dưới page mặc định — không fatal nhưng UX không khớp spec. |

### Business Impact (điều chỉnh)

- **Blocker critical**: Không tick được "Đã trả lời" = không kích hoạt BR-FLOW-01 = **hồ sơ stuck ở DANG_XU_LY vĩnh viễn**, không đi qua CHO_PHE_DUYET → CB PD không duyệt được → SLA vi phạm (BR-SLA-01).
- **High**: Thiếu file upload làm CB không đính kèm VBPL, giảm giá trị phản hồi pháp lý.
- **High**: Plain textarea thay rich-text = không format được response chất lượng (in đậm điều luật, link VBPL...).
- **Medium**: Không có dropdown mẫu = CB NV soạn tay toàn bộ, tăng thời gian xử lý.

### Expected Fix

1. Add rich-text-editor (tiptap/ProseMirror) cho field "Nội dung phản hồi" + counter `x/5000`.
2. Add file-upload input với whitelist `doc/docx/xls/xlsx/pdf`, max 20MB, ClamAV scan.
3. Add checkbox "Đã trả lời" + confirm C12 "Sẽ chuyển sang Chờ phê duyệt" + BR-FLOW-01 trigger.
4. Add dropdown chèn mẫu (searchable từ `MAU_PHAN_HOI` filter theo `linh_vuc_id + don_vi_id`).
5. Consider add nút "Soạn phản hồi" action-bar để align UX-Spec row 11.

---

## BUG-PH07-03 (Shared confirmed) — BUG-CROSS01-02 OTP bypass AuthGuard

Đã document trong registry dưới dạng shared bug. FR-II-07 cũng bị ảnh hưởng:
- Sau fresh login (OTP 666666) → landing `/dashboard` hoặc `/403` tuỳ phase.
- Direct `page.goto('/hoi-dap')` ngay sau login → session drop → redirect `/login`.
- **Workaround trong framework:** `HoiDapListLite.gotoDirect` check URL hiện tại, nếu trong app thì **click sidebar menu** `Quản lý hỏi đáp` thay vì goto URL. Xử lý xong session ổn định.

Không phải bug mới của FR-II-07 — workaround đã tích hợp trong POM.

---

## Summary (Post-Verify)

| Bug ID | Severity | Test Failing | Owner nghi ngờ | Trạng thái |
|--------|----------|-------------|----------------|-----------|
| BUG-PH07-01 | **High** (revised từ Critical) | 5 TC (TC-015/016/024/027/028/035/037/042 — 8 TC) | FE (bổ sung 4 thành phần) + BE (ClamAV scan, BR-FLOW-01 state transition) | **OPEN** — verified bằng DOM recon |
| BUG-PH07-03 | Medium (shared) | — (worked around) | Auth team | Open (shared với FR-CROSS-01) |

### Recommendation cho PM

FR-II-07 **KHÔNG phải "chưa implement"** — đội FE đã build được khung form cơ bản (3 textarea + Lưu nháp + Gửi phản hồi). **Cần bổ sung 4 thành phần critical** để đủ quy trình nghiệp vụ:

1. **Checkbox "Đã trả lời"** — BLOCKER, không có cái này thì workflow không hoàn chỉnh (BR-FLOW-01).
2. **Rich-text editor** — chất lượng phản hồi pháp lý.
3. **File upload** — đính kèm VBPL.
4. **Dropdown mẫu** — productivity.

Không cần redesign toàn bộ — chỉ add 4 field và wire BR-FLOW-01.
