# Seed Gap — W4.2 B1 Chi trả

**Run date:** 2026-05-10

## Env state distribution

```
GET /api/v1/ho-so-chi-tras?pageSize=100 (qtht_01 = R toàn HT)
→ Total: 5 HSCT
```

| HSCT | State | Quy mô | Đơn vị xử lý | DN ID |
|---|---|---|---|---|
| HSCT000066 | YEU_CAU_BO_SUNG | NHO | BTP-TW (00000000-0000-4000-8000-000000000001) | e0000000-0000-4000-8000-000000000011 |
| HSCT000067 | TU_CHOI | NHO | BTP-TW | e0000000-0000-4000-8000-000000000011 |
| HSCT000068 | CHO_PHE_DUYET | NHO | BTP-TW | e0000000-0000-4000-8000-000000000011 |
| HSCT000069 | DA_THANH_TOAN | NHO | BTP-TW | e0000000-0000-4000-8000-000000000011 |
| HSCT000070 | DA_THANH_TOAN | NHO | BTP-TW | e0000000-0000-4000-8000-000000000011 |

## State gap

| State | Count | Block TC |
|---|---|---|
| CHO_TIEP_NHAN | 0 | TC-CT-TIEP-NHAN-001/002/003, LIST-010, RUT-001/002/004 |
| DANG_KIEM_TRA | 0 | TC-CT-TIEP-NHAN-002 (sau khi tiếp nhận) |
| YEU_CAU_BO_SUNG | 1 | TC-CT-LIST-002 OK |
| DANG_DANH_GIA | 0 | Tab Đang đánh giá empty |
| DANG_THAM_DINH | 0 | Tab Đang đánh giá empty |
| CHO_PHE_DUYET | 1 | TC-CT-LIST-002 OK |
| DA_DUYET | 0 | Tab Đã xử lý thiếu state này |
| DA_THANH_TOAN | 2 | OK |
| TU_CHOI | 1 | OK |
| HUY | 0 | Tab Đã xử lý thiếu |

## Admin endpoint trial (all 404)

```
/api/v1/ho-so-chi-tras/admin/seed → 404
/api/v1/admin/ho-so-chi-tras/seed → 404
/api/v1/ho-so-chi-tras/_seed → 404
/api/v1/_admin/seed-ho-so-chi-tra → 404
/api/v1/ho-so-chi-tras/test/create → 404
/api/v1/lgsp/inbound/ho-so-chi-tra → 404
```

→ **Không có UI/API entry point** để seed thêm HSCT (DVC/LGSP là external system).

## DN owner mismatch

5 HSCT đều thuộc `Cty Hữu Nghị TW` (DN ID `e0000000-0000-4000-8000-000000000011`). users.csv chỉ có:
- `dn_01` (STP-AG)
- `dn_02` (STP-BG)
- `dn_03` (STP-BNI)

→ DN trong HSCT là TW, không khớp dn_01..03 → **không thể login DN owner để test rút HS**.

## Impact tổng

- B1 BLOCKED: 8/19 TC
- B2 BLOCKED: gần như 100% (cần DANG_KIEM_TRA)
- B3 BLOCKED: 100% (cần DANG_DANH_GIA)
- B4 BLOCKED: 100% (cần DANG_THAM_DINH)
- B5 PARTIAL: HSCT000068 (CHO_PHE_DUYET) cho phép test UC79 happy path, nhưng các TC reject/multi-loop block
- B6 BLOCKED: 100% nếu B5 không tạo được DA_DUYET (HSCT000068 → DA_DUYET sau B5 PASS)
- B7 BLOCKED: 100% (DN account mismatch + YEU_CAU_BO_SUNG flow qua DVC external)
- B8 PARTIAL: Verify TVV nhận TB DA_THANH_TOAN từ HSCT000069/070 (cần TVV account match HSCT)
- B9 BLOCKED: 100% (LGSP API endpoint không exposed)
- B10 PARTIAL: Permission scope test với cb_nv_dp_01 → expect 0 records (vì env 100% HSCT thuộc TW)
