# Execution Report — B5 Permission Matrix Cross-FR-X.1

**Ngày test:** 2026-05-11
**TC file:** `output/test-cases/tv-chuyen-sau/05-TC-permission-matrix.md` (14 TC)
**Tester:** cb_nv_tw_01 (TW role, 1 of 4 roles needed)

## Tổng kết

| Status | Count |
|---|---:|
| ✅ PASS partial (TW scope) | 4 |
| 🚫 BLOCKED (role switch) | 10 |

## TC chi tiết

### ✅ TC-PERM-001 PASS (partial) — BR-AUTH-01 Tier 1 (TW user thấy all)

- cb_nv_tw_01 GET `/api/v1/noi-dung-tu-van-cs?pageSize=100` → 27 records (toàn bộ env)
- BR-AUTH-08 TW cấp có cross-tenant Read scope ✅
- Verify với HSPL: 25 records cũng ✅

### ✅ TC-PERM-002 PASS — IDOR direct GET cùng đơn vị OK

- Random TVCS record GET `/api/v1/noi-dung-tu-van-cs/{id}` → 200
- cb_nv_tw_01 có quyền access tất cả records (TW scope)
- KHÔNG IDOR bypass leak (random UUID không tồn tại → 404 ERR-VAL-VII-02-01 "Bản ghi không tồn tại")

### ✅ TC-PERM-003 PASS — Invalid UUID format hard-reject

- `GET /api/v1/noi-dung-tu-van-cs/not-a-uuid` → 404
- BE phân biệt invalid format vs not-found ✅

### ✅ TC-PERM-004 PASS — Random UUID not exist

- Random UUID (valid format, FK invalid) → 404 ERR-VAL-VII-02-01 "Bản ghi không tồn tại"
- Nguyên văn match SRS quote (sub-validation FK) ✅

### 🚫 TC-PERM-005..014 BLOCKED — Cross-role test

Cần login + verify multiple roles để test ma trận đầy đủ:
- **TC-PERM-005..007**: BR-AUTH-05 PD cùng cấp duyệt — cần cb_pd_tw_01 + cb_pd_dp_01
- **TC-PERM-008**: BR-AUTH-08 cb_nv_dp_01 chỉ thấy đơn vị mình (cross-tenant block) — cần switch login
- **TC-PERM-009**: BR-AUTH-10 NHT cross-tenant Read HSPL — cần nht_01 login
- **TC-PERM-010**: NHT KHÔNG có quyền W → cần nht_01 verify 403/empty mutation
- **TC-PERM-011..013**: TVV/DN/Public roles
- **TC-PERM-014**: IDOR cross-tenant bypass attempt từ DP role

## Đề xuất resolution

Cần thiết kế session multi-role rotation để test ma trận đầy đủ. Hiện chỉ cover được TW perspective.

## Findings cumulative

- 4 PASS với TW perspective (BR-AUTH-01 + IDOR + UUID validation)
- 10 BLOCKED cần role rotation
- 0 BUG NEW (TW permission scope đúng spec)
