# Seed Report — W1.3 QTHT DM dùng chung (10 TC files consolidated)

> **Phase B Seed** · **Date:** 2026-05-07 · **App URL:** `/quan-tri/danh-muc/{LOAI_DM}`

## App page structure

**Sidebar 13 sub-tabs (KHÁC spec 14):**
| App tab (LOAI_DM URL) | Records | Spec FR |
|---|---|---|
| Lĩnh vực pháp lý (LINH_VUC_PL) | 10 | FR-VIII-01 ✅ |
| Loại hình hỗ trợ | TBD | FR-VIII-02 ✅ |
| Chương trình hỗ trợ | TBD | FR-VIII-03 ✅ |
| Tình trạng vụ việc | TBD | FR-VIII-04 ✅ |
| Cơ quan đơn vị (DON_VI) | tree | FR-VIII-05 ✅ |
| ❌ (THIẾU) | — | FR-VIII-06 Tổ chức tư vấn (TO_CHUC_TU_VAN) |
| Loại doanh nghiệp (LOAI_DOANH_NGHIEP) | 5 | FR-VIII-07 ✅ |
| Hồ sơ đề nghị hỗ trợ | TBD | FR-VIII-08 ✅ |
| Hồ sơ đề nghị thanh toán | TBD | FR-VIII-09 ✅ |
| Tiêu chí đánh giá hiệu quả | TBD | FR-VIII-11 ✅ |
| Tiêu chí đánh giá chi phí | TBD | FR-VIII-12 ✅ |
| Loại tài khoản (LOAI_TAI_KHOAN) | 6 | FR-VIII-13 ✅ |
| Loại hình tiếp nhận | TBD | FR-VIII-18 ✅ |
| Kênh tiếp nhận | TBD | FR-VIII-19 ✅ |

> 🚫 **BUG-DM-001 (High):** Sidebar **THIẾU "Tổ chức tư vấn"** (FR-VIII-06 / TO_CHUC_TU_VAN). 13 vs 14 spec.

## Common UI pattern (TPL-DM-CRUD verified)

- 6 cột: **Mã / Tên / Mô tả / Thứ tự / Trạng thái / Hành động** ✅ MATCH spec SCR-VIII-01
- 3 toolbar buttons: **Tìm kiếm / Xuất Excel / Thêm mới** ✅ MATCH spec
- Form modal "Thêm mới danh mục" với required validation:
  - "Vui lòng nhập mã"
  - "Vui lòng nhập tên"
- Pagination 20/page (default)

## Cây đơn vị (TC-04)

Cơ quan đơn vị page có tree view với TW root collapsable. Cây 2 tầng v3.1 ✅ verified ở W1.4 (1 TW + 18 BN + 63 ĐP cùng level).

## Acceptance B-Seed

✅ TPL-DM-CRUD pattern consistent across DMs verified. App pattern match spec, wording validation khác minor.
