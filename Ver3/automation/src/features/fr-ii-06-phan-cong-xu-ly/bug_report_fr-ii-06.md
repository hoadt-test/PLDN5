# Bug Report — FR-II-06: Phân công xử lý câu hỏi (UC15)

> Phiên bản baseline v1.0 — 2026-04-19.
> 3 bug được xác nhận sau verify trên app thực `http://103.172.236.130:3000`.

| Bug ID | Severity | Status | Verified |
|---|---|---|---|
| BUG-FR2-06-01 | Medium | ✅ VALID | 2026-04-19 |
| BUG-FR2-06-02 | Low | ✅ VALID | 2026-04-19 |
| BUG-FR2-06-03 | High | ✅ VALID | 2026-04-19 |

Verification evidence: [`_verify/artifacts/`](_verify/artifacts/) + spec `_verify/verify-bugs.spec.ts`.
Command: `npx playwright test --project=fr-ii-06-verify --reporter=list`.

---

## BUG-FR2-06-01 — Bảng gợi ý thiếu cột "Đơn vị" và "Lĩnh vực chuyên môn" ✅ VALID

| Mục | Nội dung |
|---|---|
| **Severity** | Medium |
| **Priority** | High |
| **Module** | M3 Bảng gợi ý phân công |
| **TC liên quan** | TC-008 |
| **Verify status** | ✅ VALID (2026-04-19) |

### Mô tả

UX-Spec `MH-02.3` quy định Bảng gợi ý phân công có **6 cột**: Radio chọn, Họ tên, **Đơn vị**, **Lĩnh vực chuyên môn**, Workload hiện tại, Mức ưu tiên.

Trên app hiện tại, bảng chỉ có **5 cột**: Radio, Họ tên, **Email**, Workload, Ưu tiên.

### Verify evidence (live app)

```json
{
  "columns": ["", "Họ tên", "Email", "Workload", "Ưu tiên"],
  "hasDonVi": false,
  "hasLinhVucChuyenMon": false,
  "hasEmail": true
}
```

→ Thiếu "Đơn vị" + "Lĩnh vực chuyên môn". Cột "Email" thay thế (không có trong spec).

### Tác động

- CB Nghiệp vụ không nhìn thấy **Đơn vị** của CB được gợi ý → khó phân công khi cùng tên/khác đơn vị.
- Không thấy **Lĩnh vực chuyên môn** → không xác minh được CB gợi ý có đúng chuyên môn hay không.
- Cột **Email** thay vì Đơn vị/Lĩnh vực → không đúng ưu tiên thông tin ra quyết định.

### Evidence

- `_verify/artifacts/bug-01-columns.json` (live run 2026-04-19)

---

## BUG-FR2-06-02 — Trạng thái hiển thị mã thô enum ✅ VALID

| Mục | Nội dung |
|---|---|
| **Severity** | Low |
| **Priority** | Medium |
| **Module** | M2 Thông tin tóm tắt |
| **TC liên quan** | TC-006 |
| **Verify status** | ✅ VALID (2026-04-19) |

### Mô tả

Trường "Trạng thái" trong khối tóm tắt modal hiển thị giá trị **enum thô** (uppercase, snake_case). SRS bảng trạng thái quy định hiển thị **nhãn tiếng Việt** + badge màu tương ứng.

### Verify evidence (live app)

Verify chạy trên hồ sơ `TIEP_NHAN`:

```json
{
  "trangThaiText": "TIEP_NHAN",
  "isRawEnum": true,
  "isVnLabel": false
}
```

→ App hiển thị `"TIEP_NHAN"` (không phải `"Tiếp nhận"`). Confirm tương tự cho `"DANG_XU_LY"` từ lần recon trước.

### Expected

Trạng thái: `"Tiếp nhận"` / `"Đang xử lý"` kèm badge màu theo SRS.

### Evidence

- `_verify/artifacts/bug-02-trangthai.json` (live run 2026-04-19)

---

## BUG-FR2-06-03 — Không có dropdown searchable "Người xử lý" trong Modal ✅ VALID

| Mục | Nội dung |
|---|---|
| **Severity** | High |
| **Priority** | Critical |
| **Module** | M6 Dropdown Người xử lý |
| **TC liên quan** | TC-020, TC-021, TC-022 (block) |
| **Verify status** | ✅ VALID (2026-04-19) |

### Mô tả

SRS MH-02.3 thành phần #7 quy định có **"Dropdown Người xử lý (select searchable)"**, bắt buộc, tìm theo tên, lọc `trang_thai=HOAT_DONG`, auto-fill khi chọn radio từ bảng gợi ý.

Trên app hiện tại, Modal **KHÔNG có dropdown riêng** — chỉ có bảng gợi ý với radio. Khi `CAU_HINH_PHAN_CONG` chưa được cấu hình cho lĩnh vực của hồ sơ → bảng hiển thị empty state "Trống" và **không có cách nào chọn người xử lý** qua UI.

### Verify evidence (live app)

```json
{
  "selectCount": 0,
  "comboboxCount": 0,
  "searchInputCount": 0,
  "labeledSelect": 0
}
```

→ Modal KHÔNG có bất kỳ `.ant-select` / `[role="combobox"]` / `input[type="search"]` nào. Dump DOM: `_verify/artifacts/bug-03-modal.html`.

### Tác động (nghiệp vụ)

- Chặn nghiệp vụ: lĩnh vực mới/chưa cấu hình → CB Nghiệp vụ KHÔNG thể phân công qua UI.
- Phải đi qua FR-II-NEW-01 cấu hình mapping trước — gây friction khi có câu hỏi thuộc lĩnh vực chưa gặp.

### Expected (SRS MH-02.3 #7)

Có dropdown searchable "Người xử lý (*)" hiển thị toàn bộ CB/TVV `HOAT_DONG` trong phạm vi ĐV, cho phép tìm theo tên và chọn thủ công (độc lập với bảng gợi ý).

### Evidence

- `_verify/artifacts/bug-03-modal.html` (modal DOM dump)
- `_verify/artifacts/bug-03-selects.json` (selector counts)
