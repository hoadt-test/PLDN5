# Gap Report — B3

**Ngày:** 2026-05-09

## SPEC-CLARIFY

### SPEC-CLARIFY-DM-NEW-11 — UC103 endpoint scope

UC103 quản lý DON_VI entity (§3.4.3) hay manage qua DANH_MUC table với loai='CO_QUAN_DON_VI'?

- (a) DON_VI riêng → endpoint `/api/v1/don-vi`, UC103 xây modal đặc thù
- (b) Tích hợp DANH_MUC + extension → mở rộng /api/v1/danh-muc accept loai='CO_QUAN_DON_VI'

BA + Architect quyết định.

→ BUG-DM-009 confirm.
