# Seed Report — B3 HSPL

**Ngày:** 2026-05-11

## Inventory env

- 24 HSPL records ban đầu, 25 sau CREATE (1 thêm)
- Loại: GIAY_PHEP=8, ... (cần API distribution test)
- State: HIEU_LUC=13/24

## Records created/walked

- TC-HSPL-002: TVCS `HSPL-20260511-0001` created
- TC-HSPL-004: tenHoSo updated, version 1→2
- TC-HSPL-005: DELETE soft trên record vừa tạo
- TC-HSPL-008: 2 records boundary (500 OK + 501 reject)

## API base path

`/api/v1/ho-so-phap-ly-dns` (200, full CRUD + export support)

## DN sample dùng test

- `40fe147e-2bc7-41ed-9df6-807e7f91852c` (DN-AGG-0003 Demo An Giang)

## No seed gap

HSPL module có đầy đủ env. Có thể test full CRUD + filter mà không cần seed thêm.
