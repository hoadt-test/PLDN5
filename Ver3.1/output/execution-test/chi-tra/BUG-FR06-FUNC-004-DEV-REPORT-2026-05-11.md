# BUG-FR06-FUNC-004 — Spinbox "Số tiền duyệt" khóa cứng khi hồ sơ vượt trần năm

> **Ngày báo cáo**: 2026-05-11
> **Reporter**: QA (verify dev fix round 2)
> **Module**: FR-V.II Chi trả · UC79 Phê duyệt hồ sơ
> **Component**: Frontend — Form Phê duyệt (SCR-V.II-02 Section 6)
> **Severity**: 🟡 **Medium** — Block phê duyệt qua UI khi DN vượt trần
> **Status**: ⚠️ **PARTIAL FIX** (vẫn còn bug sau lần fix trước)

---

## 1. Tóm tắt 1 dòng

Khi `soTienDuocDuyet = 0` (hồ sơ vượt trần năm), spinbox FE đang set `valuemax = 0` nên CB Phê duyệt **không thể gõ số > 0** qua UI để duyệt đặc cách. Fix: fallback `valuemax = soTienDeNghi` khi `soTienDuocDuyet = 0` hoặc `null`.

---

## 2. Môi trường

| Thông tin | Giá trị |
|---|---|
| URL | `http://103.172.236.130:3000` |
| Browser | Chromium (Chrome DevTools MCP) |
| Account test | `cb_pd_dp_01` / `Secret@123` (role CB_PD_DP, AG scope) |
| HSCT mẫu | **HSCT200001** (Công ty TNHH Bình Minh AG, Siêu nhỏ) |
| URL chi tiết | `/chi-tra/e3001000-0000-4000-8000-000000000001` |
| Ngày verify | 2026-05-11 |

---

## 3. Tình huống nghiệp vụ

- DN "Công ty TNHH Bình Minh AG" (quy mô **Siêu nhỏ**, trần năm = 10.000.000đ) đã **dùng hết quota trong năm**.
- DN nộp HSCT200001 đề nghị thêm **8.000.000đ**.
- Hệ thống tính: nếu duyệt thêm → tổng vượt trần → set `soTienDuocDuyet = 0` + hiển thị cảnh báo `"Hồ sơ vượt trần hỗ trợ trong năm. CB Phê duyệt vui lòng xem xét trước khi nhập số tiền duyệt."`
- CB Phê duyệt cần **duyệt đặc cách 1 phần** (ví dụ 3.000.000đ) → nhưng UI khóa cứng.

---

## 4. Steps to reproduce

1. Login `cb_pd_dp_01` / `Secret@123` / OTP `666666`
2. Vào `Quản lý chi trả chi phí` → mở HSCT200001 (state `Chờ phê duyệt`)
3. Scroll xuống section "Phê duyệt hồ sơ"
4. Quan sát alert vàng: *"Hệ thống chưa tính được số tiền dự kiến — Hồ sơ vượt trần hỗ trợ trong năm..."*
5. Click vào ô spinbox "Số tiền duyệt" → thử **bấm mũi tên ↑** hoặc **gõ "3000000"**

### Expected
- Spinbox cho phép nhập tự do từ `1` đến `soTienDeNghi` (8.000.000đ)
- CB PD nhập 3.000.000đ → click "Phê duyệt" → backend chấp nhận → HSCT chuyển `DA_DUYET`

### Actual
- Spinbox **khóa cứng tại `0`**, không tăng được
- Nếu gõ trực tiếp, giá trị bị reset về `0` khi blur ô
- CB PD **không có cách nào duyệt qua UI**

---

## 5. Evidence (chụp từ DOM)

Spinbox attributes thực tế (verify qua Chrome DevTools MCP):

```html
<input type="number"
       role="spinbutton"
       aria-label="Số tiền duyệt"
       value="8000000"
       valuemax="0"        ← LỖI: max = 0
       valuemin="0"
       valuetext="8000000">
```

**Console verify**:
```javascript
document.querySelector('input[role="spinbutton"][aria-label*="Số tiền duyệt"]').getAttribute('aria-valuemax')
// → "0"
```

---

#