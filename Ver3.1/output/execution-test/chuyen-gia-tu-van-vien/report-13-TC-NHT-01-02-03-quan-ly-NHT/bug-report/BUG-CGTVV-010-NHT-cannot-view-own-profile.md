# BUG-CGTVV-010 — NHT KHÔNG xem được hồ sơ chính mình (403 ERR-PERM-SYS-00-01)

**Severity:** 🔴 Critical · **Status:** OPEN · **Detected:** 2026-05-09 · **Tester:** Claude
**Module:** FR-IV-NHT-03 (Xem hồ sơ Người hỗ trợ pháp lý) · **Entity:** NGUOI_HO_TRO

---

## Steps to reproduce

1. Đăng nhập với account NHT: `nht_01` / `Secret@123` (OTP `666666`)
   - Họ tên: Phùng Thị NHT An Giang
   - Vai trò: NGUOI_HO_TRO (NHT)
   - Cấp: ĐP — donViId: `00000000-0000-4000-8002-000000000006` (Sở Tư pháp An Giang)
   - own NHT id: `22e9748b-...` (NHT-STP-AG-0001)

2. Gọi API `GET /api/v1/nguoi-ho-tro/{own-id}` với JWT của nht_01
   ```
   GET /api/v1/nguoi-ho-tro/22e9748b-... HTTP/1.1
   Authorization: Bearer <nht_01-jwt>
   ```

## Expected (theo SRS)

- **HTTP 200** trả về hồ sơ chi tiết NHT-STP-AG-0001
- 3 tab: Thông tin / Bồi dưỡng / Vụ việc đã hỗ trợ
- Hiển thị URL `/chuyen-gia-tvv/nguoi-ho-tro/{id}`

## Actual

- **HTTP 403** với error code `ERR-PERM-SYS-00-01` "Forbidden"
- nht_01 KHÔNG có permission `read_nguoi_ho_tro` trong grant list khi decode JWT

---

## 2-source verify (NotebookLM + SRS local)

### Source 1 — NotebookLM citation

> **§3.4.2 Permission Matrix** — Entity `NGUOI_HO_TRO` cột NHT = **`R* (own)`** (Read scope chỉ hồ sơ của mình)

### Source 2 — SCR-IV-NHT-03 (NotebookLM citation)

> **SCR-IV-NHT-03: Hồ sơ chi tiết Người hỗ trợ pháp lý**
> Đường dẫn: `/chuyen-gia-tvv/nguoi-ho-tro/:id`
> **Quyền truy cập: Người hỗ trợ pháp lý (chủ hồ sơ): xem hồ sơ của mình**
> CB Nghiệp vụ: xem + sửa + cập nhật trạng thái NHT cùng đơn vị
> CB Phê duyệt: xem
> Quản trị hệ thống: xem toàn bộ

### Source 3 — FR-IV-NHT-03 AC1

> **FR-IV-NHT-03: Xem hồ sơ Người hỗ trợ pháp lý**
> Acceptance Criteria: Given NHT đăng nhập **When** xem hồ sơ của mình **Then** hiển thị 3 tab: Thông tin (tài khoản + đơn vị + chức vụ + lĩnh vực chuyên môn), Bồi dưỡng (lịch sử các khóa bồi dưỡng theo NĐ 55/2019 Đ.7), Vụ việc đã hỗ trợ (lịch sử UC60/UC65)

→ **Spec yêu cầu nguyên văn 3 nguồn xác nhận NHT phải xem được hồ sơ của mình.**

---

## Impact

- 🔴 **Block FR-IV-NHT-03 chính** — NHT không thể tự xem hồ sơ → mất chức năng "trang chuyên trang NHT" theo SRS
- Block các tab Bồi dưỡng / Vụ việc đã hỗ trợ (NHT cần xem lịch sử bồi dưỡng NĐ 55/2019 Đ.7)
- Permission Matrix bị vi phạm → có khả năng còn nhiều entity khác cũng thiếu grant `(own)` cho NHT (cần audit toàn permission grant)
- Cross-effect: BR-PUBLIC-01 share trang chi tiết NHT (nếu có) cũng bị ảnh hưởng

---

## Root cause analysis (suspect)

- Backend role NHT thiếu permission `read_nguoi_ho_tro` (hoặc `read_nguoi_ho_tro_own`) trong DB seed `vai_tro_quyen_han` cho vai trò `NGUOI_HO_TRO`
- Hoặc API `/api/v1/nguoi-ho-tro/{id}` không implement filter scope `R* (own)` mà gate full perm `R` (yêu cầu Read all)
- Cần check endpoint pattern: có thể app dùng endpoint riêng `/api/v1/nguoi-ho-tro/me` cho self-view (chưa thấy trong network log)

---

## Suggested fix

1. Backend: thêm permission `read_nguoi_ho_tro` (scope own) vào role `NGUOI_HO_TRO` (DB migration `vai_tro_quyen_han`)
2. Implement scope filter trong API `GET /api/v1/nguoi-ho-tro/{id}`:
   - Nếu user role = NGUOI_HO_TRO → check `id == auth.userInfo.nguoiHoTroId`, nếu match → 200, không match → 403
3. Hoặc tạo endpoint `/api/v1/nguoi-ho-tro/me` returning own profile cho NHT
4. Test regression: ensure CB NV (cùng đơn vị) vẫn xem được, CB NV khác đơn vị vẫn 403, NHT khác xem NHT khác vẫn 403

---

## Test artifacts

- Login response nht_01: JWT decode → `permissions: [...]` không chứa `read_nguoi_ho_tro`
- API call evidence: GET `/api/v1/nguoi-ho-tro/22e9748b-...` → 403 `{"error":"ERR-PERM-SYS-00-01","message":"Forbidden"}`
- Comparison: cb_nv_tw_01 (CRU* trên NGUOI_HO_TRO) → cùng GET → 200 OK ✅ (TC-NHT-302 PASS chứng minh endpoint hoạt động)

---

## Related

- TC-NHT-301 (test case bị FAIL bởi bug này)
- TC-NHT-302 (PASS — CB NV cùng đơn vị xem OK → endpoint OK, chỉ thiếu permission cho NHT)
- TC-NHT-303 (PASS — cross-tenant block đúng → BR-AUTH-08 OK)
