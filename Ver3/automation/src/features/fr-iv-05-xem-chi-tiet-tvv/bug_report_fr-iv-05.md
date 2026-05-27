# Bug Report — FR-IV-05 Xem chi tiết Tư vấn viên

**Ngày lập:** 21/04/2026
**Env:** http://103.172.236.130:3000 · Chromium 1920×1080

## Summary

| # | Bug ID | Severity | Title | Status |
|---|---|---|---|---|
| 1 | BUG-FR4-05-01 | Medium | Breadcrumb "Chuyên gia/TVV" không clickable | Open |

---

## BUG-FR4-05-01 — Breadcrumb "Chuyên gia/TVV" không phải link

**Severity:** Medium
**Priority:** Medium
**Module:** M1 Navigation (SCR-IV-03 header)
**TC liên quan:** LDN5_FR-IV-05_TC_004

### Steps to Reproduce

1. Login user `canbo_tw`.
2. Vào "Quản lý chuyên gia / tư vấn viên" → tab "Đang hoạt động".
3. Click "Xem" hoặc click tên TVV trên bất kỳ hàng nào → vào SCR-IV-03.
4. Tại breadcrumb ở đầu trang, click vào text "Chuyên gia/TVV".

### Expected Result

Navigate về SCR-IV-01 `/chuyen-gia-tvv/danh-sach`. Theo spec MH-04.3: breadcrumb giúp user quay lại các cấp trên.

### Actual Result

Click không có tác dụng — text "Chuyên gia/TVV" được render là `<span class="ant-breadcrumb-link">`, không phải `<a href="…">`. Chỉ item đầu "Trang chủ" là anchor thật sự.

### Evidence

Từ recon DOM (`_recon/recon-detail-findings.json`):

```html
<nav class="ant-breadcrumb ...">
  <ol>
    <li class="ant-breadcrumb-item">
      <a class="ant-breadcrumb-link" href="/">Trang chủ</a>
    </li>
    <li class="ant-breadcrumb-separator" aria-hidden="true">/</li>
    <li class="ant-breadcrumb-item">
      <span class="ant-breadcrumb-link">Chuyên gia/TVV</span>   <!-- ← SPAN, không phải <a> -->
    </li>
    <li class="ant-breadcrumb-separator" aria-hidden="true">/</li>
    <li class="ant-breadcrumb-item">
      <span class="ant-breadcrumb-link">Smoke V2 TVV</span>
    </li>
  </ol>
</nav>
```

### Impact

- User không thể dùng breadcrumb để quay lại list — bắt buộc click "Quay lại danh sách" hoặc sidebar.
- Giảm UX (breadcrumb là affordance chuẩn cho navigation).

### Fix Suggestion

Đổi renderer breadcrumb — với tất cả item trừ item cuối (current page), dùng `<a href="/chuyen-gia-tvv/danh-sach">` thay vì `<span>`. Sử dụng AntD `<Breadcrumb.Item href="…">` thay vì plain string.

### Workaround

Dùng nút "Quay lại danh sách" ở đầu content area, hoặc click sidebar "Quản lý chuyên gia / tư vấn viên".
