# Bug Report — TVV UI gap (HDSD Embed Session R3)

| Thông tin | Giá trị |
|-----------|---------|
| **Dự án** | PM HTPLDN |
| **Môi trường** | `http://103.172.236.130:3000/` |
| **Người test** | QA Automation (`duynv050600@gmail.com`) |
| **Ngày** | 2026-05-13 |
| **Loại test** | UI Embed Screenshots (HDSD) — Round 3 sau khi dev seed batch A + account `tvv_dp_ag_01` |
| **Round** | 3 (post-seed batch A) |
| **Tài liệu tham chiếu** | `output/HDSD/seed-data-required.md` mục A.9, `output/HDSD/huong-dan-mang-luoi-tu-van.md` |

---

## Tổng hợp

Phát hiện **2 lỗi UI** liên quan đến role **TVV** (Tư vấn viên) sau khi dev đã seed batch A + tạo account `tvv_dp_ag_01`. Account login OK, data phân công đủ, nhưng FE thiếu wire UI cho role TVV: action bar chi tiết VV không có nút submit kết quả, sidebar không có menu Chi trả chi phí.

### Severity breakdown

| Tổng | Critical | Major | Medium | Minor | Trivial |
|------|----------|-------|--------|-------|---------|
| 2    | 0        | 2     | 0      | 0     | 0       |

> **Pattern chung:** Cả 2 bug đều cùng nguyên nhân: **role TVV chưa được wire đầy đủ vào UI** dù dev đã seed account + data. Có thể cùng 1 nhánh code FE bị thiếu (xử lý role `TVV` trong logic render menu + action bar). Dev nên check tất cả các file route guard + menu config + permission-based UI render → fix nhánh TVV để tránh phát sinh bug tương tự ở module khác.

## Bug Summary Table

| Bug ID | Severity | Priority | Type | TC Ref | **SRS Reference** | Title | Status |
|--------|----------|----------|------|--------|-------------------|-------|--------|
| BUG-HDSD-006 | Major | P1 | UI/UX | HDSD-TVCG-UC65-TVV | `FR-V.I-15` / `SCR-V.I-03 Accordion 6` | Action bar chi tiết VV thiếu nút "Cập nhật kết quả" cho role TVV | Open |
| BUG-HDSD-007 | Major | P1 | UI/UX · Permission | HDSD-TVCG-UC76-TVV | `FR-VI-XX` UC76 · `SCR-VI-XX` | Sidebar TVV không có menu "Chi trả chi phí" + route guard cấm TVV | Open |

---

## BUG-HDSD-006 — Action bar chi tiết VV thiếu nút "Cập nhật kết quả" cho role TVV

### Mô tả

Tư vấn viên (role `TVV`) đăng nhập thành công, vào được trang chi tiết vụ việc được phân công cho mình (API single-record `GET /api/v1/vu-viecs/{id}` trả 200 OK — TVV không bị 403 như NHT). Tuy nhiên trên trang chi tiết VV, **action bar không có nút "Cập nhật kết quả"** — chỉ có các nút view-only (Xem chi tiết / Tải tài liệu). TVV không có đường nào để submit kết quả tư vấn (nội dung tư vấn + tệp đính kèm + gửi cán bộ duyệt). Chặn nghiệp vụ chính UC65 (Accordion 6 trong SCR-V.I-03).

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/login`
2. Đăng nhập: `tvv_dp_ag_01` / `Secret@123` / OTP `666666`
3. Vào sidebar → **Vụ việc** → tab **Đang xử lý**
4. Bấm vào vụ việc `VV-HDSD-TVV-001` (state `DANG_XU_LY`, đã phân công cho `tvv_dp_ag_01`)
5. Trang chi tiết VV mở — cuộn xuống xem action bar cuối trang
6. **Quan sát**: action bar chỉ có nút view-only, KHÔNG có nút "Cập nhật kết quả"

### Kết quả mong đợi

- Theo SRS `FR-V.I-15` + `SCR-V.I-03 Accordion 6`: TVV được phân công VV phải thấy nút **"Cập nhật kết quả"** trong action bar chi tiết VV.
- Bấm vào nút → mở form/modal nhập:
  - Nội dung kết quả tư vấn (textarea, bắt buộc)
  - Vùng tải tệp đính kèm (tuỳ chọn)
  - Nút "Gửi cán bộ" để submit

### Kết quả thực tế

- DevTools → Network khi mở chi tiết VV: `GET /api/v1/vu-viecs/{id}` → **200 OK**, payload trả full chi tiết VV với `tu_van_vien_id == auth_user.id`.
- DOM action bar component: thiếu element `<button>Cập nhật kết quả</button>` hoặc tương đương.
- → FE đang ẩn nút sai cho role TVV (logic kiểm tra role/permission render UI thiếu nhánh TVV).

### Bằng chứng

> **Ghi chú**: Bug phát hiện qua Chrome DevTools MCP automation. Screenshot có thể chụp lại bằng cách reproduce theo bước 1-6.

**1. Permission trong `localStorage.auth-store` (verified qua `mcp__chrome-devtools__evaluate_script`):**

```json
{
  "permissions": [
    "update_ket_qua_vu_viec",
    "create_ket_qua_vu_viec",
    "cap-nhat-ket-qua_ket_qua_vu_viec",
    "..."
  ],
  "role": "TVV",
  "username": "tvv_dp_ag_01"
}
```

**2. API response (API call OK, chỉ thiếu UI):**

```http
GET /api/v1/vu-viecs/{VV-HDSD-TVV-001-id} HTTP/1.1
Authorization: Bearer <tvv-jwt>

HTTP/1.1 200 OK
{
  "success": true,
  "data": {
    "id": "...",
    "ma_vv": "VV-HDSD-TVV-001",
    "trang_thai": "DANG_XU_LY",
    "tu_van_vien_id": "<tvv_dp_ag_01-id>",
    ...
  }
}
```

**3. DOM action bar (DevTools Elements khi role TVV vào chi tiết VV):**

```html
<div class="vu-viec-detail-action-bar">
  <button>Xem chi tiết</button>
  <button>Tải tài liệu</button>
  <!-- KHÔNG có button "Cập nhật kết quả" -->
</div>
```

### So sánh (Comparison)

| Role | Vào được chi tiết VV? | Thấy nút "Cập nhật kết quả"? | Submit được KQ? |
|------|---|---|---|
| `NHT` (nht_01) | ❌ 403 (BUG-HDSD-001) | N/A | ❌ |
| `TVV` (tvv_dp_ag_01) | ✅ 200 | ❌ **Không thấy nút (BUG!)** | ❌ |
| `CB_NV_DP` (cb_nv_dp_01) | ✅ 200 | ✅ (view của CB, không phải TVV submit-side) | N/A |

**Deadlock hiện tại:** NHT vào được nhưng bị 403 (BUG-HDSD-001), TVV không bị 403 nhưng thiếu nút → cả 2 role chính của Accordion 6 đều không submit được KQ vụ việc.

---

## BUG-HDSD-007 — Sidebar TVV không có menu "Chi trả chi phí" + route guard cấm TVV

### Mô tả

Tư vấn viên (role `TVV`) được phân công thẩm định hồ sơ chi phí (HSCT) → cần truy cập module "Chi trả chi phí" để mở danh sách HSCT được giao → mở chi tiết → thẩm định (UC76 — `SCR-VI-XX` Trang thẩm định HSCT). Tuy nhiên:
1. **Sidebar TVV không có menu** "Chi trả chi phí" / "Hồ sơ chi phí của tôi".
2. **Truy cập URL trực tiếp** `/chi-tra/danh-sach` → bị FE router guard redirect ngay về `/dao-tao` (dashboard mặc định TVV).

→ TVV không có đường nào vào module Chi trả → chặn hoàn toàn nghiệp vụ UC76.

### Các bước tái hiện

1. Mở `http://103.172.236.130:3000/login`
2. Đăng nhập: `tvv_dp_ag_01` / `Secret@123` / OTP `666666`
3. **Cách 1 — quan sát sidebar:**
   - Sau khi vào hệ thống, xem sidebar bên trái.
   - **Quan sát**: chỉ thấy menu **Vụ việc** / **Đào tạo** (hoặc tương tự, scope limited). KHÔNG có menu **Chi trả chi phí** / **Hồ sơ chi phí**.
4. **Cách 2 — gõ URL trực tiếp:**
   - Nhập URL `http://103.172.236.130:3000/chi-tra/danh-sach` vào thanh address.
   - **Quan sát**: trình duyệt redirect ngay sang `/dao-tao`.

### Kết quả mong đợi

- Theo SRS UC76: TVV được phân công thẩm định HSCT phải có UI để vào danh sách + mở chi tiết HSCT thẩm định.
- Sidebar phải có menu **"Chi trả chi phí"** (hoặc "Hồ sơ chi phí của tôi") cho role TVV — filter HSCT theo `tu_van_vien_id == auth_user.id`.
- Route `/chi-tra/danh-sach` và `/chi-tra/:id` phải accept role `TVV`.

### Kết quả thực tế

- **Sidebar markup** khi login TVV (DevTools Elements):

  ```html
  <aside class="app-sidebar">
    <button>Vụ việc</button>
    <button>Đào tạo</button>
    <!-- KHÔNG có button "Chi trả chi phí" -->
  </aside>
  ```

- **Behavior khi truy cập URL trực tiếp:**

  ```http
  GET /chi-tra/danh-sach
  → FE router guard cấm TVV
  → redirect 302 → /dao-tao (dashboard TVV mặc định)
  ```

- → FE thiếu config:
  - Sidebar menu config cho role TVV.
  - Route allowed roles cho `/chi-tra/*`.

### Bằng chứng

**1. Permission trong `localStorage.auth-store`:**

```json
{
  "permissions": [
    "tham-dinh_ho_so_chi_phi",
    "view_ho_so_chi_phi",
    "..."
  ],
  "role": "TVV",
  "username": "tvv_dp_ag_01"
}
```

→ Permission có nhưng UI không expose → mâu thuẫn permission vs UI.

**2. Sidebar diff giữa các role:**

| Role | Menu trong sidebar |
|---|---|
| `CB_NV_DP` (cb_nv_dp_01) | Hỏi đáp / Đào tạo / Mạng lưới TV / Vụ việc / **Chi trả chi phí** / Đánh giá / Biểu mẫu / HSPL / CT HTPLDN |
| `TVV` (tvv_dp_ag_01) | Vụ việc / Đào tạo |
| `NHT` (nht_01) | Vụ việc / Đào tạo / Mạng lưới TV (limited scope) |

→ Menu TVV thiếu **ít nhất Chi trả chi phí** (có thể thiếu thêm menu khác — chưa scope hết trong session này).

### So sánh (Comparison)

| Role | Sidebar có "Chi trả chi phí"? | `/chi-tra/danh-sach` accessible? | Mở được chi tiết HSCT phân công? |
|------|---|---|---|
| `CB_NV_DP` (cb_nv_dp_01) | ✅ | ✅ 200 | ✅ |
| `CB_NV_TW` (cb_nv_tw_01) | ✅ | ✅ 200 | ✅ |
| `TVV` (tvv_dp_ag_01) | ❌ **Không có menu (BUG!)** | ❌ **Redirect `/dao-tao` (BUG!)** | ❌ |
| `CG` (huongcg) | ❌ (đúng spec — CG không thẩm định HSCT) | ❌ Redirect | N/A |

---

## Phụ lục — Môi trường test

| Thành phần | Giá trị |
|------------|---------|
| URL ứng dụng | `http://103.172.236.130:3000/` |
| OTP login | `666666` (hard-coded bypass) |
| MailHog (OTP inbox) | `http://103.172.236.130:8025` |
| API base | `http://103.172.236.130:3000/api/v1/` |
| Frontend | React + Vite + Ant Design |
| Xác thực | JWT + OTP |
| Tool test | Chrome DevTools MCP (`mcp__chrome-devtools__*`) |
| Account dùng | `tvv_dp_ag_01` / `Secret@123` (do dev seed batch A) |

---

## Thứ tự fix đề xuất

1. **BUG-HDSD-006** (Major / P1) — Sửa logic render action bar VV detail: thêm điều kiện `role === 'TVV' && vu_viec.tu_van_vien_id === auth_user.id` → render nút "Cập nhật kết quả". Mở form/modal theo SRS Accordion 6.
2. **BUG-HDSD-007** (Major / P1) — 3 chỗ cần sửa:
   - **FE sidebar config**: thêm menu "Chi trả chi phí" cho role TVV (filter HSCT theo `tu_van_vien_id`).
   - **FE router guard**: thêm `TVV` vào allowed roles của `/chi-tra/danh-sach` và `/chi-tra/:id`.
   - **BE policy** (nếu chưa có): cho phép TVV GET HSCT mà mình được phân công thẩm định.

> **Khuyến nghị bổ sung:** Cả 2 bug cùng nguyên nhân **FE thiếu wire role TVV vào UI**. Dev nên rà soát toàn bộ code FE (route guards + menu config + permission-based UI render) để tìm và fix tất cả nhánh thiếu role TVV cùng lúc — tránh phát sinh bug tương tự ở các module khác (Hỏi đáp / Đánh giá / Biểu mẫu / HSPL / CT HTPLDN khi có scope cho TVV).

---

*Bug report generated: 2026-05-13 | QA Automation via Claude Code*
