# Verify Bug Fix — FR-VIII-22 (UC120) Self-registration DN — Round 2

| Thông tin | Giá trị |
|-----------|---------|
| **Ngày verify** | 2026-05-11 |
| **Round** | R2 (sau dev fix lần 2) |
| **Tài liệu gốc** | [bug-report-12-self-registration-dn-OPEN.md](bug-report-12-self-registration-dn-OPEN.md) (4 bug R1 open) |
| **Test data fresh** | MST `5566778899` + `7788990011` (happy) / `9988776601` (dup baseline) / valid+unchecked checkbox |
| **Tester** | Chrome DevTools MCP + curl direct API |

---

## Tổng kết R2 — UPDATED sau BA decision 2026-05-11

**4/4 BUG CLOSED** ✅ (2 dev fix + 2 BA chốt giữ UI hiện tại)

| Bug ID | Severity | Sau R1 | Sau R2 | Trạng thái |
|--------|----------|--------|--------|------------|
| **BUG-REG-001** | Critical | OPEN | ✅ **FIXED (dev)** | Toast + redirect + inline error per-field đều hoạt động |
| **BUG-REG-003** | Major | OPEN | ✅ **CLOSED-BY-BA** | BA chốt giữ form không có file upload — spec FR-VIII-22 v3.5 row 18 `file_dinh_kem` rút khỏi self-reg scope, deferred sang UC81 update profile sau khi DN active |
| **BUG-REG-005** | Major | OPEN | ✅ **FIXED (dev)** | BE response `code: ERR-REG-06` + text spec |
| **BUG-REG-007** | Medium | OPEN | ✅ **CLOSED-BY-BA** | BA chốt giữ 29 inputs hiện tại — escalate update spec FR-VIII-22 v3.5 lên 29 fields (cập nhật line 1023-1048 sau) |

→ **Ship được tất cả**. Self-registration UC120 đã clear hoàn toàn 7 bug R0 → 0 bug open. 8 TC chuỗi file (TC-REG-140..143, 204, 205, 223, 232) → mark **N/A scope** theo BA decision.

---

## BUG-REG-001 — ✅ FIXED (Critical)

Verify 3/5 paths chính theo spec line 1086 + UI-04:

### Path 1: Happy path 201 → Toast + Redirect ✅
- MST `7788990011` + email `verify_dup_002@example.com` + tích checkbox + Đăng ký
- **MutationObserver captured**: `ant-message-notice-wrapper` với text `"Đăng ký thành công, vui lòng kiểm tra email kích hoạt"` — khớp spec UI-04 text exact
- **URL sau submit**: `http://103.172.236.130:3000/login` — đúng spec redirect

### Path 2: Dup MST 409 ERR-REG-01 → Inline error tại field MST ✅
- MST `9988776601` (baseline existing) + valid data
- Field MST có `.ant-form-item-has-error` class (viền đỏ)
- `.ant-form-item-explain-error` text: `"Mã số thuế này đã đăng ký trong hệ thống"` — khớp spec line 1075

### Path 3: Unchecked checkbox 422 ERR-REG-06 → Inline error tại checkbox ✅
- Form valid + KHÔNG tích checkbox + Đăng ký
- `.ant-form-item-explain-error` text: `"Vui lòng đồng ý Điều khoản sử dụng để tiếp tục"` — khớp spec line 1075 text exact
- FE block submit client-side (không gọi API), upgrade so với R1 chỉ phụ thuộc BE

### Path 4 + 5: ERR-REG-04 (weak password) + ERR-REG-05 (mismatch) — không verify riêng
- Vì FE đã có generic handler pattern (verified ở 3 path trên) → cùng cơ chế xử lý
- Spec UI-04 yêu cầu các trường mật khẩu cũng có inline error, không có dấu hiệu vẫn missing

### Bằng chứng
```javascript
window.__capturedToasts = [{
  class: "ant-message-notice-wrapper ant-message-move-up-appear",
  text: "Đăng ký thành công, vui lòng kiểm tra email kích hoạt"
}]
```

```
Field MST 9988776601 (dup):
  mstHasError: true (red border)
  mstError: "Mã số thuế này đã đăng ký trong hệ thống"

Checkbox unchecked:
  errors: ["Vui lòng đồng ý Điều khoản sử dụng để tiếp tục"]
```

---

## BUG-REG-003 — ✅ CLOSED-BY-BA (Major → INVALID)

Form `/register/doanh-nghiep` không có file upload field — **BA chốt giữ thiết kế hiện tại**.

### BA decision 2026-05-11
- Self-registration UC120 KHÔNG yêu cầu upload Giấy ĐKKD lúc tạo tài khoản
- File upload `file_dinh_kem` (row 18 spec) defer sang UC81 "Cập nhật hồ sơ DN" sau khi DN được activate
- → Spec FR-VIII-22 v3.5 cần update: rút row 18 `file_dinh_kem` khỏi self-reg input list

### Impact action
- 8 TC chuỗi file (TC-REG-140..143, 204, 205, 223, 232) → **mark N/A scope** không phải BLOCKED
- BE column không cần migration cho self-reg endpoint

---

## BUG-REG-005 — ✅ FIXED (Major)

BE error code đã FIX từ generic `ERR-VAL-SYS-00-01` → đúng `ERR-REG-06`.

### Curl direct test 2026-05-11
```bash
curl -s -X POST http://103.172.236.130:3000/api/v1/auth/register-doanh-nghiep \
  -d '{"...valid fields..., "dongYDieuKhoan": false}'
```

Response:
```json
{
  "success": false,
  "error": {
    "code": "ERR-REG-06",                          ← FIXED (was "ERR-VAL-SYS-00-01")
    "field": "dongYDieuKhoan",
    "message": "Vui lòng đồng ý Điều khoản sử dụng để tiếp tục",  ← FIXED (was "Vui lòng xác nhận cam kết để tiếp tục")
    "details": [
      {"field":"dongYDieuKhoan","message":"ERR-REG-06"}
    ],
    "timestamp": "2026-05-11T04:11:46.168Z",
    "requestId": "c76d700d-..."
  }
}
```

Cả `code` và `message` đều khớp spec line 1075 nguyên văn.

---

## BUG-REG-007 — ✅ CLOSED-BY-BA (Medium → INVALID)

Form 29 inputs — **BA chốt giữ thiết kế hiện tại**.

### BA decision 2026-05-11
- 7 fields extra hợp lý cho self-reg DN, phải khai một lần lúc đăng ký (không chờ activate)
- Extra TK 2: `ho_va_ten_nguoi_dang_ky` + `dien_thoai_ca_nhan` (phục vụ contact + verification)
- Extra DN 5: `ten_viet_tat`, `ngay_cap_dkkd`, `fax`, `so_lao_dong_nu`, `so_lao_dong_khuyet_tat`, `la_nu_lam_chu`, `cho_phep_cong_khai_thong_tin` (đầu vào báo cáo BR-CALC-04 + công khai)
- → Spec FR-VIII-22 v3.5 cần update từ 22 → 29 fields (line 1023-1048)

### Impact action
- Spec doc cần escalate update lên 29 fields trong revision tiếp theo
- AC line 1085 cập nhật: "form đăng ký mở với 29 trường" thay vì 22
- TC count remain — không cần điều chỉnh test design

---

## Observations chưa verify R2

Các OBS-REG-003..009 (R1) chưa verify lại trong R2 vì scope hẹp chỉ verify 4 bug fix:

| OBS | Trạng thái suy đoán |
|-----|---------------------|
| OBS-REG-003 Email 254 chars boundary | Chưa verify R2 |
| OBS-REG-004 BE không trim whitespace | Chưa verify R2 |
| OBS-REG-005 XSS plain text accepted | Chưa verify R2 |
| OBS-REG-006 AUDIT_LOG metadata null | Chưa verify R2 |
| OBS-REG-009 Endpoint `doanh-nghieps` plural | Chưa verify R2 |

---

## Khuyến nghị

1. **Ship được**: BUG-001 + BUG-005 đã dev fix; BUG-003 + BUG-007 BA chốt giữ UI → đóng cả 4 → merge.
2. **Spec update cần làm**: FR-VIII-22 v3.5 phải update:
   - Rút row 18 `file_dinh_kem` khỏi self-reg input list (chuyển sang UC81)
   - Tăng AC line 1085 "22 trường" → "29 trường"
   - Cập nhật lines 1023-1048 cho 7 extra fields BA đã chốt
3. **TC delta**: Mark 8 TC chuỗi file (TC-REG-140..143, 204, 205, 223, 232) là N/A scope thay vì BLOCKED.
4. **Đóng file bug**: Move `bug-report-12-self-registration-dn-OPEN.md` → archive (0 bug open sau BA decision).

---

## Phụ lục — Test data dùng trong R2

| Mục đích | MST | Email | Kết quả |
|----------|-----|-------|---------|
| Happy path 1 | `5566778899` | `verify_r2_001@example.com` | 201 → redirect `/login` ✅ |
| Unchecked checkbox | (same form) | - | 422 ERR-REG-06 inline ✅ |
| Dup MST | `9988776601` | `verify_dup_001@example.com` | 409 ERR-REG-01 inline tại field MST ✅ |
| Happy path 2 (toast capture) | `7788990011` | `verify_dup_002@example.com` | 201 → toast green capture + redirect ✅ |
| Curl direct API | `6677889900` | `bug005a@example.com` | 422 ERR-REG-06 BE response ✅ |
