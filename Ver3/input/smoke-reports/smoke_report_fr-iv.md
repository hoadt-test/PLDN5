# Smoke Report — FR-IV Chuyên gia & Tư vấn viên

- **Ngày**: 2026-04-20
- **Module**: FR-IV (12 FR + 1 Cross, 3 screen SCR-IV-01/02/03)
- **App**: http://103.172.236.130:3000/
- **Method**: /gstack browse (headless Chromium)
- **Go/No-go**: **NO-GO cho automation detail** — có 1 BLOCKER backend chặn 50% workflow

---

## Kết quả 6 bước

| # | Bước | Kết quả | Ghi chú |
|---|------|---------|---------|
| 1 | Recon route | ✅ PASS | Route list = `/chuyen-gia-tvv/danh-sach`, form = `/chuyen-gia-tvv/tao-moi`, detail = `/chuyen-gia-tvv/{uuid}` |
| 2 | Auth matrix (4 role) | ✅ PASS với 2 anomaly | 4/4 login OK bằng OTP=666666; landing mặc định /403, phải navigate sidebar |
| 3 | SCR-IV-01 reachability | ✅ PASS | 5 tab + filter bar + bảng đúng SRS §809 |
| 4 | Happy path tạo TVV | ✅ PASS | POST `/tu-van-viens` 2xx, record `TVV-BTP-TW-0011` hiện tab "Mới đăng ký", state=MOI_DANG_KY |
| 5 | Workflow thẩm định → phê duyệt | ❌ BLOCKED | GET `/tu-van-viens/{id}` 500 → SCR-IV-03 không mở |
| 6 | Phân quyền BR-AUTH-05/08 | ❌ BLOCKED | Dựa vào action button ẩn/hiện trên SCR-IV-03 → phụ thuộc bước 5 |

---

## BUG phát hiện trong smoke

### BUG-FRIV-SMOKE-01 — CRITICAL — SCR-IV-03 detail API 500

**Endpoint**: `GET /api/v1/tu-van-viens/{id}`
**Reproduce**: Login bất kỳ role (CB_TW/CB_BN/CB_TINH), click họ tên TVV từ SCR-IV-01 → chuyển `/chuyen-gia-tvv/{uuid}` → màn hình "Không thể tải hồ sơ" + nút "Quay lại danh sách"
**Console**: `Failed to load resource: 500 Internal Server Error` (frontend retry 3 lần, đều 500)
**Scope**: universal — cả record vừa tạo (`b3506d95...`) lẫn record có sẵn (`818fc074...` = Congnt)
**Evidence**: `screenshots/08-detail-scr-iv-03.png`, `09-existing-tvv-detail.png`
**Impact**: block toàn bộ FR-IV-04/05/06/07/08/09/10/12 (đều thao tác trên SCR-IV-03)

### Anomaly — Phân quyền dữ liệu & seed data

1. **canbo_bn** có `vaiTro: ["CB_BN"]` nhưng `capDonVi: "DP"` — seed data bất nhất (SRS yêu cầu CB_BN → cấp BN).
2. **Landing mặc định = /403** với mọi role sau login. User phải click sidebar menu để vào module. Chưa rõ do thiếu quyền vào /dashboard hay default route sai.
3. **NHT** thấy sidebar có menu admin (Quản lý hỏi đáp/vụ việc/chi trả/...) nhưng data scope chưa verify — có thể phân quyền UI-only không enforce backend.

---

## Thông số đã xác thực

**SCR-IV-01 (PASS)**:
- 5 tab đúng thứ tự: Đang hoạt động (default selected) / Tạm dừng / Mới đăng ký (badge count) / Chờ thẩm định / Chờ phê duyệt
- Filter: Từ khóa, Lĩnh vực, Địa bàn, Tổ chức, Ngày công nhận từ/đến, Tìm kiếm, Xóa bộ lọc
- Cột bảng: Ảnh, Mã TVV, Họ tên (link), Loại, Lĩnh vực (tags), Tổ chức, Điểm ĐG, Trạng thái, Hành động (Xem/Sửa/Xóa)
- Pagination 20/trang, badge "9 mục"
- Data scope khác nhau theo role: CB_TW 9 records, CB_BN 10 records, CB_TINH 2 records tại tab "Mới đăng ký"

**SCR-IV-02 (PASS)**:
- URL `/chuyen-gia-tvv/tao-moi`
- 5 accordion SRS §855 đủ: Thông tin cá nhân / Nghề nghiệp / Tổ chức & Mạng lưới / File đính kèm / Ghi chú
- Field required markers (*) khớp SRS
- Combobox ID: `#gioiTinh` / `#trinhDo` / `#toChucChinhId` / `#toChucDoiTacIds` / `#linhVucIds` / `#diaBanIds`
- Submit tạo record mới, auto-assign mã `TVV-BTP-TW-0011`, trạng thái=MOI_DANG_KY, redirect về detail page

**Auth**:
- Login 2 bước: username+password → 6-digit OTP (auto-submit khi đủ 6 chữ số)
- OTP fix cứng = 666666
- Session lưu ở `sessionStorage.auth-store` + cookie `refresh_token` (httpOnly, path=/api/v1/auth)
- **Access token trong memory (Zustand), mất khi full page reload** → test automation phải dùng SPA navigation (click sidebar), KHÔNG dùng `goto /chuyen-gia-tvv/...` trực tiếp sau login

---

## Khuyến nghị

1. **Gửi BUG-FRIV-SMOKE-01 cho backend team fix trước khi generate automation chi tiết** — nếu không, 60%+ TC của FR-IV-04 đến FR-IV-12 sẽ phải mark `test.fixme()` do không mở được detail page.
2. **Khi backend fix xong**, chạy lại bước 5 & 6 trước khi bắt đầu `generate_automation_from_testcases`.
3. **Test automation pattern cần lưu ý**:
   - Sau login phải navigate bằng cách **click menu sidebar** (SPA internal), không dùng `page.goto(detail_url)` vì sẽ mất access token in memory → AuthGuard redirect /login.
   - Custom antd select không dùng `.ant-select-selector`; phải click vào `input#<fieldName>` trực tiếp (các ID đã capture ở §SCR-IV-02).
   - Giới tính bị reset khi thao tác các select khác → có thể do Form re-validate; test phải verify field state trước submit.
4. **Verify lại seed `canbo_bn.capDonVi`** — nếu sai, BR-AUTH-05 (phê duyệt cùng cấp) sẽ có TC kỳ vọng mâu thuẫn thực tế.

---

## Evidence

Đường dẫn: `C:/Users/admin/AppData/Local/Temp/smoke-fr-iv/`

| File | Mô tả |
|------|-------|
| `01-403.png` | /403 landing sau login CB_TW |
| `02-scr-iv-01-default.png` | SCR-IV-01 tab "Đang hoạt động" rỗng |
| `03-tab-moi-dang-ky.png` | SCR-IV-01 tab "Mới đăng ký" — 9 records |
| `04-canbo-bn-list.png` | CB_BN view SCR-IV-01 (10 records) |
| `05-form-filled-pt1.png` | SCR-IV-02 sau khi fill thông tin cá nhân |
| `06-form-filled-complete.png` | SCR-IV-02 sau khi fill đủ 5 accordion |
| `07-tvv-created-detail.png` | **BUG** — detail page "Không thể tải hồ sơ" sau khi tạo |
| `08-detail-scr-iv-03.png` | **BUG** — repro trên record vừa tạo |
| `09-existing-tvv-detail.png` | **BUG** — repro trên record Congnt có sẵn |
