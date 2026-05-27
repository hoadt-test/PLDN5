# Seed Report — B6 API Inbound

**Ngày:** 2026-05-11

## Endpoints discovered

| Endpoint | Status | Notes |
|---|---|---|
| `/api/v1/thong-baos/unread-count` | ✅ 200 | Returns `{count: 229}` |
| `/api/v1/thong-baos?page=1&pageSize=N` | ✅ 200 | List notifications, total=229 |
| `/api/v1/phien-tu-van*` | ❌ 404 (3 patterns) | UC149 backend missing |
| `/api/v1/danh-gia*` | ❌ 404 (4 patterns) | UC151 backend missing or inline |
| `/api/v1/noi-dung-tu-van-cs/{id}/nhat-ky` | ❌ 404 | UC153 backend missing |
| `/api/v1/noi-dung-tu-van-cs/{id}/audit-log` | ❌ 404 | Audit endpoint missing |

## Backend status

- ✅ Thông báo (notifications) module hoạt động
- ❌ Phiên TV, Đánh giá, Nhật ký modules backend MISSING

## Inline data candidates trên TVCS record

Schema TVCS có: `diemDanhGiaDn` + `nhanXetDn` → likely inline DG storage. Accordion "Đánh giá chất lượng" có thể hiển thị 2 field này thay vì load endpoint riêng.
