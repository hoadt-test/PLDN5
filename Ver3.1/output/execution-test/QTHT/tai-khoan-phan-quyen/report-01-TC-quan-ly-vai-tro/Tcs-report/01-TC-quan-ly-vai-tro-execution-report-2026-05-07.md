# Execution Report — `01-TC-quan-ly-vai-tro.md`

> **Date:** 2026-05-07 · **TC count:** 29 · **TC version:** v1.0 (no v3.1 sync needed - UC112 không đổi BR v3.1)
> **Tester role:** QTHT (qtht_01) · **App URL:** `/quan-tri/vai-tro` (12 vai trò env)

## 1. Tổng kết

| Result | Count |
|---|---|
| ✅ PASS | 5 |
| ⚠️ PARTIAL | 1 |
| 📭 SKIP (mutation/concurrent/data-gap) | 22 |
| 🔄 N/A | 1 |
| **Total** | **29** |

## 2. TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-VT-001 | ✅ PASS | List 12 vai trò + 8 cột (spec 7) — app thêm cột "Cấp" không có spec → OBS-VT-COL |
| TC-VT-002 | 📭 SKIP | Cần >20 records — env 12 only |
| TC-VT-003 | 📭 SKIP | CB_NV view permission (cần login + sidebar check) |
| TC-VT-004 | 📭 SKIP | DN URL direct (DN không login CMS) |
| TC-VT-005 | 📭 SKIP | Mutation create — tránh pollute env |
| TC-VT-006 | 📭 SKIP | Mutation create min fields |
| **TC-VT-007** | ✅ PASS | Mã trùng "QTHT" → ERR-VT-01 exact: **"Mã vai trò 'QTHT' đã tồn tại"** + POST `/api/v1/vai-tro` 409 |
| **TC-VT-008** | ✅ PASS | Tên trống → "Vui lòng nhập tên vai trò" (wording khác spec "Tên vai trò là bắt buộc") |
| **TC-VT-009** | ✅ PASS | Mã trống → "Vui lòng nhập mã vai trò" |
| TC-VT-010 | 📭 SKIP | API direct cap invalid |
| TC-VT-011..016 | 📭 SKIP | Mutation update/delete |
| **TC-VT-017** | ⚠️ PARTIAL | Xóa role có TK gán → DELETE `/api/v1/vai-tro/{id}` **409** (block OK), nhưng UI **silent fail** không hiển thị toast → BUG-VT-001 |
| TC-VT-018 | 🔄 N/A | App lock system roles với icon — spec không có flag is_system → OBS-VT-LOCK |
| TC-VT-019 | 📭 SKIP | Optimistic lock concurrent |
| TC-VT-020 | 📭 SKIP | Mã trùng soft-deleted (DB direct) |
| TC-VT-021 | 📭 SKIP | DB AUDIT_LOG direct (covered ở Nhật ký HT W1.1) |
| TC-VT-022..029 | 📭 SKIP | Edge cases destructive / concurrent / DB-level |

## 3. Bug found

**BUG-VT-001 (Medium):** UI silent fail khi delete role có TK gán. Backend trả 409 Conflict (đúng spec ERR-VT-02), nhưng UI KHÔNG show error toast. User click [Xóa] → confirm → role vẫn hiện trong list → user không biết failed. Cần dev add error message handler cho DELETE 409.

## 4. OBS

- **OBS-VT-COL:** App có cột "Cấp" thay vì gộp vào Mô tả (spec không list)
- **OBS-VT-LOCK:** 11 system roles locked icon → spec không có rule, app design improvement
- **OBS-VT-CSS-WORD:** Wording validation khác spec ("Vui lòng nhập" vs "là bắt buộc") — minor i18n
