# Test Case Execution Report — B2: Tạo VV DN (UC52)

> **TC file:** `02-TC-tao-vu-viec-DN.md` (27 TC sau Codex)
> **Ngày:** 2026-05-10 · **Tài khoản required:** dn_01 (Tier 2 VNeID)
> **Result: BLOCKED toàn bộ 27 TC**

## Lý do BLOCKED

DN role yêu cầu **VNeID Tier 2 OAuth** flow (per SRS srs-fr-05:165 PRE-01 + TC-VV-DN-305). Test environment hiện tại **KHÔNG có** VNeID stub/mock endpoint.

**Bằng chứng:** Login `dn_01` / `Secret@123` qua `/login` form chuẩn → API `POST /api/v1/auth/login` trả `401` với `ERR-AUTH-LOGIN-01: "Tên đăng nhập hoặc mật khẩu không đúng"`. Network request id 163 timestamp 2026-05-10T09:50:13.

→ DN accounts trong `users.csv` (dn_01/dn_02/dn_03) **không thể login** qua kênh standard CMS. Phải qua chuyên trang DN với VNeID OAuth.

## TC distribution

| Section | Total | Status |
|---------|------:|--------|
| A. UI verification | 3 | BLOCKED — không vào được chuyên trang DN |
| B. Happy CRUD | 7 | BLOCKED |
| C. Negative | 9 | BLOCKED |
| D. Edge | 8 | BLOCKED |
| **Tổng** | **27** | **BLOCKED 100%** |

## Action items

1. **Setup VNeID test stub** hoặc DN test mode với mock auth → unblock 27 TC
2. **Alternative**: dùng B3 `03-TC-nhap-thu-cong-vv.md` UC54 (CB NV nhập thủ công thay DN) cover được flow tạo VV
