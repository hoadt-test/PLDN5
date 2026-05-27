# Execution Report — `03-TC-mau-phan-hoi.md` (FR-II-NEW-02)

> **Date:** 2026-05-07 · **TC count:** ~12
> **App URL:** `/quan-tri/cau-hinh` Tab Mẫu phản hồi
> **Status:** ⚠️ PARTIAL — re-test needed với CB_NV role

## Update 2026-05-07 sau 2-source verify

⚠️ **BUG-MPH-001 WITHDRAW (INVALID).** Tester (qtht_01) bản chất KHÔNG có quyền MPH_CREATE theo Mô hình B Hybrid 2 tầng — button [Thêm mới] disabled cho QTHT là ĐÚNG spec.

**NotebookLM verify:** quote SCR-VIII-06 Tab 3:
> "Nút '+ Thêm mẫu phản hồi': **disabled cho QTHT và CB_PD (chỉ READ)**. Nút 'Sửa' / 'Xóa' per-row: chỉ hiện cho mẫu thuộc đơn vị user (record.don_vi_id = user.don_vi_id)."

Permission codes (action-level):
- MPH_CREATE_TW: **CB_NV_TW** only
- MPH_CREATE_BN: **CB_NV_BN** only
- MPH_CREATE_DP: **CB_NV_DP** only
- MPH_READ: QTHT + CB_NV_{cap} + CB_PD_{cap}
- MPH_UPDATE/DELETE: chỉ CB_NV_{cap} chủ sở hữu

## Critical TC Results

| TC ID | Result | Note |
|---|---|---|
| TC-MPH-001 | ✅ PASS | Tab tồn tại với 3 records, 9 cột schema match TPL pattern |
| TC-MPH-CRUD-Add (QTHT) | ✅ PASS | Button Thêm disabled cho QTHT — đúng spec Mô hình B Hybrid |
| TC-MPH-CRUD-Add (CB_NV_TW) | 📭 SKIP | Cần re-test với CB_NV_TW login |
| TC-MPH-CRUD-Add (CB_NV_BN) | 📭 SKIP | Cần re-test với CB_NV_BN login |
| TC-MPH-CRUD-Add (CB_NV_DP) | 📭 SKIP | Cần re-test với CB_NV_DP login |
| TC-MPH-Search | ✅ PASS | Search + Filter UI present |

**Action item:** Re-test với CB_NV_TW (cb_nv_tw_01) + CB_NV_BN + CB_NV_DP để verify MPH_CREATE/UPDATE/DELETE workflow. App đúng cho QTHT scope.
