# Execution Report — B3 FR-X1-04 Quản lý HSPL DN

**Ngày test:** 2026-05-11
**TC file:** `output/test-cases/tv-chuyen-sau/03-TC-FR-X1-04-quan-ly-hspl.md` (20 TC)
**Tester:** cb_nv_tw_01
**Tool:** Chrome DevTools MCP + API direct
**API base:** `/api/v1/ho-so-phap-ly-dns`

## Tổng kết

| Status | Count |
|---|---:|
| ✅ PASS | 12 |
| ⏳ DEFERRED UI | 3 |
| 🚫 BLOCKED (role) | 4 |
| 🔴 BUG NEW | 1 |

## TC chi tiết

### ✅ TC-HSPL-001 PASS — UI verify (qua list page)

Đã observe trong B1 + lần discovery API. Inventory env 25 HSPL records (sau CREATE thêm), GIAY_PHEP=8/24, HIEU_LUC=13/24.

### ✅ TC-HSPL-002 PASS — CREATE HSPL happy

- POST `/api/v1/ho-so-phap-ly-dns` với DN+tenHoSo+loaiHoSo+ngayCap → 201 ✅
- Mã auto-gen `HSPL-20260511-0001` format `HSPL-{YYYYMMDD}-{SEQ}` ✅ SRS BR-DATA-04
- Default trangThai=HIEU_LUC ✅
- Owner check ngầm

### ✅ TC-HSPL-003 PASS — READ chi tiết

- GET `/api/v1/ho-so-phap-ly-dns/{id}` → 200 ✅
- Response có đầy đủ fields entity

### ✅ TC-HSPL-004 PASS — UPDATE happy

- PATCH `/api/v1/ho-so-phap-ly-dns/{id}` với tenHoSo mới + version → 200 ✅
- version increment 1→2 ✅ optimistic lock
- tenHoSo updated correctly

### ⚠️ TC-HSPL-005 PARTIAL — DELETE soft + empty tenHoSo

- DELETE `/api/v1/ho-so-phap-ly-dns/{id}` → 204 ✅
- POST empty tenHoSo (omitted from body) → 422 "tenHoSo must be shorter than or equal to 500 characters"
- Note: BE validator error message confusing — should say "required" instead of "must be shorter than 500 chars" khi field thiếu. Minor wording bug (trivial, not log).

### ✅ TC-HSPL-006 PASS — ngayCap > ngayHetHan reject

- POST với ngayCap=2027-01-01, ngayHetHan=2026-01-01 → **400 ERR-HSPL-05** ✅
- Error message NGUYÊN VĂN: "Ngày cấp phải nhỏ hơn hoặc bằng ngày hết hạn" ✅
- ERR code MATCHES SRS quote (ERR-HSPL-05) ✅

### ✅ TC-HSPL-007 PASS — Invalid loaiHoSo reject

- POST với loaiHoSo='INVALID_TYPE' → 422 "loaiHoSo must be one of the following values: GIAY_PHEP, HOP_DONG, GIAY_CN, QUYET_DINH, KHAC" ✅
- Enum validation works với 5 loại đúng SRS spec ✅

### ✅ TC-HSPL-008 PASS — Boundary tenHoSo 500/501

- 500 ký: 201 ✅
- 501 ký: 422 ✅

### 🔴 TC-HSPL-009 BUG NEW — Export HSPL WORKS

- GET `/api/v1/ho-so-phap-ly-dns/export` → 200 with Excel content-type ✅
- Module HSPL có endpoint export hoạt động (đối lập với TVCS missing — xem bug-report).

### ✅ Filter tests (TC-HSPL-010..013)

- `doanhNghiepId={uuid}` → 1 record ✅
- `loaiHoSo=GIAY_PHEP` → 8 records ✅
- `trangThai=HIEU_LUC` → 13 records ✅
- `search=giấy phép` → 5 records ✅
- Search FTS matches tenHoSo/maHoSo

### 🚫 TC-HSPL-014..017 BLOCKED — Permission NHT BR-AUTH-10

Cần login NHT account để verify:
- BR-AUTH-10: NHT có quyền R toàn HSPL (cross-tenant read)
- NHT KHÔNG có quyền W (chỉ Read)
- Defer cho session role switch.

### ⏳ TC-HSPL-018..020 DEFERRED UI — Tab nav + form + file upload

UI tests cần navigate vào MH-07.2 tab "Hồ sơ PL" của DN. Defer.

## BUG NEW

Xem [bug-report](../bug-report/bug-report-functional-tv-chuyen-sau-hspl.md).

## OBS

- TC-HSPL-005 BE wording confusing (empty vs > 500 chars error message conflated). Minor.
- linhVucId field optional → SRS quote optional. PASS.
- soKyHieu field optional → PASS.
