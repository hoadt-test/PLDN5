# BUG REPORT — Module FR-03 Đào tạo, Tập huấn

**Phát hiện trong:** Smoke test 13-step golden path SM-KHOAHOC
**Ngày:** 2026-04-29 10:05–10:18
**Tester:** QA Automation (Chrome DevTools MCP — headless, isolated)
**Build:** http://103.172.236.130:3000
**SRS ref:** `input/srs/srs-v3/srs-fr-03-dao-tao.md`
**Tổng số bug:** 2 (1 Critical / 1 Medium)

---

## BUG-FR03-002 — Publish khóa học trả 502 Bad Gateway

| Field | Value |
|-------|-------|
| **Severity** | 🔴 Critical (BLOCKER) |
| **Priority** | P0 — Must fix trước khi tiếp tục test |
| **Status** | Open |
| **Component** | Backend — `POST /api/v1/khoa-hocs/{id}/publish` |
| **FR liên quan** | FR-III-16 (Công khai kế hoạch / khóa học) |
| **State machine** | SM-KHOAHOC transition `DA_DUYET → DA_CONG_KHAI` |
| **Phát hiện lúc** | 2026-04-29 10:11–10:14 |
| **Reproduce rate** | 2/2 records (100%) |

### Mô tả

Khi CB NV nhấn "Công khai" trên khóa học đang ở trạng thái `DA_DUYET`, API endpoint `POST /api/v1/khoa-hocs/{id}/publish` trả về **502 Bad Gateway**. Khóa học giữ nguyên ở state `DA_DUYET` sau reload — không có transition nào diễn ra phía DB.

### Steps to reproduce

1. Đăng nhập với `cb_nv_tw_01` / `Secret@123` / OTP `666666`.
2. Vào sidebar **Quản lý đào tạo, tập huấn → Khóa học**.
3. Mở 1 khóa học bất kỳ ở state `Đã duyệt` (ví dụ `KH-20260427-001`).
4. Click nút **Công khai** ở footer.
5. Click **Công khai** trong dialog xác nhận.

### Expected

- API trả `200 OK`.
- Khóa học transition sang `DA_CONG_KHAI`.
- Stepper UI tick state "Đã duyệt", chuyển highlight sang "Đã công khai".
- Toast thông báo công khai thành công.
- Khóa học hiển thị trên chuyên trang DN/NHT để đăng ký.

### Actual

- API trả `502 Bad Gateway`.
- Console error: `Failed to load resource: the server responded with a status of 502 (Bad Gateway)`.
- Khóa học giữ state `DA_DUYET` (sau reload vẫn vậy).
- UI không có toast lỗi rõ ràng cho user.

### Evidence

**Network logs:**

```
reqid=572 POST /api/v1/khoa-hocs/68c7e804-c932-40fc-91fa-60dac09b8f0a/publish → 502
   (record: KH-20260429-001 / SMOKE-KH-20260429 / cb_nv_tw_01)

reqid=741 POST /api/v1/khoa-hocs/a01bb27c-8e7f-4392-935f-d98e6950af0a/publish → 502
   (record seed: KH-20260427-001 / Pháp luật doanh nghiệp căn bản / cb_nv_tw_01)
```

**Console:**

```
[error] Failed to load resource: the server responded with a status of 502 (Bad Gateway)
```

**Test data DB observation:**

Trong 8 khóa học seed có sẵn: 1 ở `Dự thảo`, 7 ở `Đã duyệt`, **0 ở `Đã công khai` hoặc xa hơn** → nghi ngờ bug đã tồn tại từ ngày seed data, chưa từng có khóa nào publish thành công.

---

## BUG-FR03-001 — UI không hide nút action theo role/quyền

| Field | Value |
|-------|-------|
| **Severity** | 🟡 Medium (UX, không phải security) |
| **Priority** | P2 — Có thể fix sau release |
| **Status** | Open |
| **Component** | Frontend — Khóa học detail page (`/dao-tao/khoa-hoc/{id}`) |
| **FR liên quan** | BR-AUTH-05 (Phê duyệt cùng cấp), BR-FLOW-03 |
| **Reproduce rate** | 2/2 scenarios (100%) |

### Mô tả

Khóa học detail page hiển thị **tất cả nút workflow action** cho mọi user cùng cấp đơn vị, bất kể role. Click vào nút không thuộc quyền → API trả 403 nhưng UX không có toast/modal lỗi rõ ràng cho người dùng. API enforce đúng nhưng UI rò rỉ — không phải lỗ hổng bảo mật, là vấn đề UX/UI consistency.

### Scenario 1 — CB NV thấy nút "Phê duyệt"

**Steps:**
1. Đăng nhập `cb_nv_tw_01`.
2. Tạo khóa học, gửi phê duyệt → state `CHO_DUYET`.
3. Vẫn ở session `cb_nv_tw_01`, ở lại trang detail.

**Expected:** Chỉ thấy nút "Hủy khóa học" hoặc "Rút trình duyệt" (creator có thể rút lại đăng ký).

**Actual:** Hiển thị 3 nút: **Phê duyệt** + **Từ chối** + **Hủy khóa học** — như thể CB NV có quyền duyệt chính work của mình. Vi phạm separation of duties (BR-AUTH-05 cùng cấp duyệt nghĩa là DIFFERENT user, không phải same user).

### Scenario 2 — CB PD thấy nút "Công khai"

**Steps:**
1. Đăng nhập `cb_pd_tw_01`.
2. Mở khóa học state `DA_DUYET`.
3. Thấy nút "Công khai".
4. Click → confirm dialog → click "Công khai".

**Evidence:**
```
reqid=492 POST /api/v1/khoa-hocs/68c7e804-c932-40fc-91fa-60dac09b8f0a/publish → 403
   (Forbidden — cb_pd_tw_01 không có quyền publish)
```

**Expected:** CB PD chỉ thấy nút "Phê duyệt" / "Từ chối" / "Hủy khóa học" — không thấy "Công khai" (vì publish thuộc CB NV theo workflow).

**Actual:** Nút "Công khai" hiển thị, click bị API chặn 403, dialog đóng nhưng UI không có toast/error message cho user.

---

## Tham chiếu

- Smoke report đầy đủ: [SMOKE-REPORT.md](SMOKE-REPORT.md)
- SRS gốc: [srs-fr-03-dao-tao.md](../../../input/srs/srs-v3/srs-fr-03-dao-tao.md)
- Test accounts dùng:
  - `cb_nv_tw_01` (CB_NV_TW, đơn vị BTP-TW)
  - `cb_pd_tw_01` (CB_PD_TW, đơn vị BTP-TW)
- Test data tạo trong smoke (chưa cleanup):
  - CTDT `bcb93113-7a84-49d2-aa43-989a1a75a850` / mã `CTDT-BTP-TW-2026-0007`
  - KHOA_HOC `68c7e804-c932-40fc-91fa-60dac09b8f0a` / mã `KH-20260429-001` (kẹt ở DA_DUYET vì BUG-FR03-002)

---

## Lịch sử cập nhật

| Ngày | Tác giả | Thay đổi |
|------|---------|----------|
| 2026-04-29 | QA Automation | Tạo report sau smoke FR-03 |
