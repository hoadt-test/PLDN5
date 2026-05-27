# B-Seed Report — File 01 Quản lý Hỏi đáp

> **Ngày**: 2026-05-10
> **TK seed**: cb_nv_tw_01 (CB_NV_TW + CB_PD_TW dual role per UI badge)
> **URL**: http://103.172.236.130:3000/hoi-dap (auto-redirect to dashboard) → SCR-II-01 inline trong tab "Quản lý hỏi đáp pháp lý"

---

## 1. Existing data assessment (B-Seed step 1+2a)

Login cb_nv_tw_01 → SCR-II-01 hiển thị **18 records sẵn có** (sau test create thêm 1 → 19). State distribution:

| State | Count | TC unblocked |
|-------|-------|--------------|
| MOI | 0 → 1 (sau TC-HD-001) | TC-HD-100..104, TC-HD-002..004 |
| TIEP_NHAN | 0 | — |
| DANG_XU_LY | 9 | TC-HD-103 (sửa state này), TC-HD-220..223 (batch xóa) |
| CHO_PHE_DUYET | 0 | — |
| DA_DUYET | 2 (HD-20260510-001, HD-20260509-010) | TC-HD-103/104 (cấm sửa/xóa) |
| CONG_KHAI | 0 | — |
| HOAN_THANH | 2 (HD-20260509-007, 006) | TC-HD-104 |
| HUY | 4 (HD-20260509-003, 002, HD-20260507-005, 004) | TC-HD-236 (banner HUY) |

**SLA badges observed**: "Còn 5 ngày LV", "Còn 9 ngày LV", "Đã hoàn thành", "—" (HUY).

## 2. Data created in B-Seed (step 2c)

| Record | Mã | State | Lĩnh vực | Kênh | Tạo bởi | Mục đích |
|--------|-----|-------|----------|------|---------|----------|
| 1 | HD-20260510-002 | MOI | Đất đai | Trực tiếp | cb_nv_tw_01 | TC-HD-001 happy CREATE seed (cũng dùng cho TC-HD-100 tham chiếu form) |

## 3. Seed gaps (B-Seed step 1 — TC blocked)

| State cần | TC blocked | Cách seed |
|-----------|------------|-----------|
| TIEP_NHAN | TC-TN-100 (state ≠ MOI), TC-PC-001 (phân công TIEP_NHAN), TC-DXL-001 (cập nhật thời hạn) | TC-TN-001 PASS sẽ tạo TIEP_NHAN từ MOI đầu tiên. Run sequence: TC-HD-001 → TC-TN-001 → unblock |
| CHO_PHE_DUYET | TC-PD-001 (phê duyệt), TC-PD-010 (từ chối), TC-PH-101 (state cấm phản hồi) | Sau khi TC-PH-005 PASS sẽ auto-create CHO_PHE_DUYET (BR-FLOW-01) |
| CONG_KHAI | TC-PD-022 (hủy CK), TC-PD-031 (đóng HS từ CONG_KHAI), TC-HD-104 (cấm xóa) | Sau khi TC-PD-020 PASS Công khai từ DA_DUYET. Cần mock API Cổng PLQG hoặc sandbox env |

## 4. NotebookLM queries trước seed

- ✅ Query ID conv `eb128870-...`: confirm muc_do_phuc_tap REQUIRED + default THUONG (FR-II-01 input #11 + SCR-II-01 row 44b + AC #2 chi tiết hiển thị mức độ phức tạp)

---

*Generated 2026-05-10 — B-Seed complete*
