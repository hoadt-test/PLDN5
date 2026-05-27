# Execution Report — `04-TC-phan-quyen-chuc-nang.md`

> **Date:** 2026-05-07 · **TC count:** 22 · **TC version:** v1.0
> **Tester role:** QTHT (qtht_01) · **App URL:** `/quan-tri/vai-tro/{id}/quyen-han`

## 1. Tổng kết

| Result | Count |
|---|---|
| ✅ PASS | 2 |
| ❌ FAIL | 1 (design difference) |
| 📭 SKIP (mutation/permission) | 19 |

## 2. Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-PQCN-001 | ❌ FAIL | **Design lệch spec hoàn toàn** — App dùng **flat fine-grained permission list** (309 checkbox grouped by 15 module), KHÔNG phải ma trận 6 cột (Xem/Thêm/Sửa/Xóa/Phê duyệt/Xuất) như spec → BUG-PQCN-001 |
| TC-PQCN-002 | 📭 SKIP | Cần pre-assigned role với permissions |
| TC-PQCN-003 | ✅ PASS | Verified W1.1 — non-QTHT direct URL → /403 |
| TC-PQCN-004..006 | 📭 SKIP | Mutation check/uncheck cha-con (BR-PQ-03) — design khác spec, không có "cha menu" trong UI |
| TC-PQCN-007 | 🔄 N/A | Không có dependency Xem/Thêm trong design fine-grained (mỗi permission độc lập) |
| TC-PQCN-008..011 | 📭 SKIP | Save mutation |

## 3. App design observation

**15 module groups** với fine-grained permissions:
| Module | Số quyền |
|---|---|
| Đào tạo | 70 |
| Tư vấn viên | 57 |
| Quản trị hệ thống | 36 |
| Vụ việc HTPL | 22 |
| HTPL địa phương | 21 |
| Đánh giá | 20 |
| Hỏi đáp pháp luật | 17 |
| Chi trả | 16 |
| Báo cáo | 11 |
| BIEU_MAU | 10 |
| DOANH_NGHIEP | 6 |
| NGUOI_HO_TRO | 4 |
| TU_VAN | 4 |
| CT_HTPLDN | 1 |
| (other) | 14 |
| **Total** | **309** |

Permission naming: `{action} {entity}` (vd `Cap nhat bao cao update_bao_cao`, `Duyet ho so chi tra approve_ho_so_chi_tra`)

## 4. Bug found

**BUG-PQCN-001 (High, VALID promoted 2026-05-07 sau NotebookLM verify):** Design ma trận chức năng KHÁC spec FR-VIII-17. App dùng fine-grained permission codes (309 quyền across 15 module group), spec ghi "ma trận hàng = module × cột = 6 quyền".
- NotebookLM confirm: **"UI BẮT BUỘC dạng ma trận (Checkbox Matrix) với đúng 6 cột thao tác"** + cây menu cột trái
- Backend fine-grained codes OK (đúng pattern `{ENTITY}_{ACTION}`), nhưng **UI vi phạm spec**
- **Status:** VALID — cần dev refactor UI thành ma trận 6 cột giữ backend permission codes nguyên

## 5. v3.1 SRS sync findings

(Không có change v3.1 cho UC115 — TC v1.0 không bị impact bởi BR đổi v3.1)

## 6. OBS

- **OBS-PQCN-001:** Mỗi role có số quyền khác nhau (system roles 100-245 quyền, QTHT 83 quyền, custom role 0 quyền) — match data quan sát từ vai trò list page.
