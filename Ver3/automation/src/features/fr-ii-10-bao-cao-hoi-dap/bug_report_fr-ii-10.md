# Bug Report — FR-II-10 (Báo cáo thống kê hỏi đáp pháp lý)

## BUG-FR2-10-01 — Dropdown "Loại báo cáo" rỗng dù backend trả data

| Field | Value |
|---|---|
| **Severity** | High |
| **Priority** | High |
| **Module** | M2 — Filter Bar |
| **Spec REQ** | FR-IX-01 / SCR-IX-01 — Dropdown loại BC (#3 trong filter-bar) |
| **Trạng thái** | Active — chưa fix |
| **Ngày phát hiện** | 2026-04-19 |
| **Phát hiện qua** | TC-LBC-01, TC-LBC-02 (`m2-filter-bar.spec.ts`) |

### Mô tả

Trang `/bao-cao` (SCR-IX-01) có dropdown "* Loại báo cáo" để user chọn 1 trong 23 loại BC. Khi click vào dropdown, **UI hiển thị empty state "Trống"** — không có option nào để chọn → user **không thể** chuyển sang bước "Xem báo cáo".

### Evidence

**Backend response** (verified qua Performance API + direct fetch):

| URL | Status | Decoded body size | Conclusion |
|---|---|---:|---|
| `GET /api/v1/bao-cao/loai` | 200 OK | **6076 bytes** | Backend CÓ trả data — không phải data gap |

**UI behavior** (verified qua MCP `browser_snapshot` + screenshot):

```
.ant-select-dropdown:not(.hidden) .ant-select-item-empty
  → text "Trống"
.ant-select-item-option count = 0
```

**Screenshots:**
- Recon evidence: `automation/recon-bao-cao-empty-dropdown.png`
- Test failure: `test-results/m2-filter-bar-FR-II-10-M2--7919e-*/test-failed-1.png`
- Test failure: `test-results/m2-filter-bar-FR-II-10-M2--e62b6-*/test-failed-1.png`

### Reproduce steps

1. Login `canbo_tw` (CB TW) qua `/login` (OTP 666666)
2. Click sidebar "Báo cáo thống kê" → vào `/bao-cao`
3. Click combobox "* Loại báo cáo" → dropdown panel hiện ra
4. **Quan sát:** panel chỉ hiển thị "Trống" — KHÔNG có option

### Expected

Dropdown hiển thị 23 options (theo SRS section "Mapping 23 loại BC trong Dropdown"), nhóm theo optgroup:
- Hỏi đáp: UC120 — BC Số lượng hỏi đáp/vướng mắc
- Vụ việc: UC121-UC124
- Đào tạo: UC125-UC126
- ... (xem SRS Section FR-IX)

### Phân tích nghi ngờ

Vì backend trả 6 KB data nhưng UI render empty, khả năng:
1. **Response shape mismatch** — App đang đọc field sai (vd `data.items` thay vì `data.data` hoặc tương tự)
2. **Error in parser** — JSON parse exception bị nuốt, fallback empty
3. **Filter logic** — App lọc theo role/cấp đơn vị mà loại bỏ hết options cho `canbo_tw` (capDonVi=DP, vaiTro=CB_TW)

→ Cần FE/BE team check Network tab + console khi mở dropdown.

### Impact

- **Block toàn bộ** chức năng Báo cáo Thống kê — user không xem/xuất được bất kỳ BC nào
- Block các TC: TC-014 (KPI), TC-015 (formula), TC-020/021 (data table), TC-027 (export Excel), TC-028 (export Word), TC-029 (50K limit)
- **Khoảng 30+ TC manual** phụ thuộc vào việc chọn được loại BC

### Liên hệ

Bug này KHÔNG phải test infrastructure (đã verify qua MCP recon trước test run). Đã đi qua Decision Tree:

- ✅ Element CÓ trong DOM (`combobox` render)
- ✅ Click trigger backend call (200 OK + 6KB body)
- ✅ Manual reproduce qua MCP browser xác nhận empty state
- ✅ Network response confirm có data
- → Kết luận: **App bug** — UI không render data từ response

---

## Withdrawn / Non-bugs

_(Chưa có)_

## Test infrastructure issues — KHÔNG phải app bug

| Issue | Cause | Resolution |
|---|---|---|
| TC-038 ban đầu fail timeout | Dùng `page.goto('/bao-cao')` direct làm AuthGuard drop session | Fixed — dùng `gotoViaSidebar()` (SPA navigation) |
| TC-039 ban đầu lỗi `username undefined` | `dn_user` không có trong `ACCOUNTS` map | Fixed — thêm entry vào `accounts.ts` |
