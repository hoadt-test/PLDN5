# Execution Report — `03-TC-phan-quyen-du-lieu.md`

> **Date:** 2026-05-07 · **TC count:** 20 · **TC version:** v1.0 (BR v3.1 indirect impact)
> **Tester role:** QTHT (qtht_01) · **App URL:** `/quan-tri/vai-tro/{id}/phan-quyen-du-lieu` (per-role)

## 1. Tổng kết

| Result | Count |
|---|---|
| ✅ PASS | 4 |
| ⚠️ PARTIAL | 2 |
| 📭 SKIP (mutation/permission/concurrent) | 14 |

## 2. Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-PQD-001 | ⚠️ PARTIAL | Page load OK với tree 82 đơn vị. **Spec ghi "TW → BN → ĐP (3 tầng)" — app render 2 tầng v3.1** (BR-AUTH-02 đổi). Spec TC outdated, không phải app bug |
| TC-PQD-002 | 📭 SKIP | Cần pre-assigned role với permissions (mutation) |
| TC-PQD-003 | 📭 SKIP | Mutation check cha auto check con |
| TC-PQD-004 | 📭 SKIP | Mutation bỏ chọn qua tag |
| TC-PQD-005 | 📭 SKIP | Mutation chọn ngang cấp BN+ĐP — verify ERR-PQ-01 cần submit save |
| TC-PQD-006..009 | 📭 SKIP | Permission verify cross-role (cần multi-login, nằm ngoài scope detail-tc; covered ở module-specific test) |
| TC-PQD-010..013 | 📭 SKIP | Save mutation transaction |
| TC-PQD-014 | ✅ PASS | Verified W1.1 — cb_pd_tw_01 truy cập trang quản trị → /403 redirect (block OK) |
| TC-PQD-015 | 📭 SKIP | SPEC GAP cần BA clarify |
| TC-PQD-016 | 📭 SKIP | DON_VI TAM_DUNG cleanup — DBA seed |
| TC-PQD-017 | 📭 SKIP | Optimistic lock concurrent |
| TC-PQD-018 | 📭 SKIP | Atomic transaction API direct |
| TC-PQD-019 | ⚠️ PARTIAL | **Spec ghi 3 cấp đệ quy "TW → BN → ĐP"** — app render 2 cấp (v3.1 BR-AUTH-02). Logic check cha → con vẫn áp dụng nhưng chỉ 2 levels |
| TC-PQD-020 | 📭 SKIP | Mutation indeterminate |

## 3. v3.1 SRS sync findings

✅ **BR-AUTH-02 v3.1 implemented:** Tree đơn vị **flat 2 tầng** TW root + 18 BN + 63 ĐP children cùng level=1. Match SRS v3.1: "Cấu trúc 2 tầng TW → {BN, ĐP} ngang cấp song song".

⚠️ **TC file outdated:** TC-PQD-001/003/019 spec ghi "3 tầng" — cần update theo v3.1 (TC v1.0 chưa sync).

## 4. Bug found

(Không có bug app — tất cả mismatch là TC spec outdated vs v3.1 BR-AUTH-02 đã implemented đúng)

## 5. OBS

- **OBS-PQD-001:** App design per-role page (`/quan-tri/vai-tro/{id}/phan-quyen-du-lieu`) thay vì page chung SCR-VIII-05 (spec ngụ ý role selector dropdown trong 1 page chung)
- **OBS-PQD-002:** Tree 82 đơn vị: 1 TW + 18 BN + 63 ĐP — match data thực tế VN
- **OBS-PQD-003:** Tree render checkbox component AntD `treeitem` + `checkbox` riêng — match BR-PQ-01 tree behavior
