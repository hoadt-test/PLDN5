# Test Report — FR-IV-01: Quản lý Tư vấn viên / Chuyên gia (UC39)

| | |
|---|---|
| **FR ID** | FR-IV-01 |
| **Use Case** | UC39 — Quản lý TVV |
| **Screens** | SCR-IV-01 (Danh sách `/chuyen-gia-tvv/danh-sach`), SCR-IV-02 (Form `/chuyen-gia-tvv/tao-moi`), SCR-IV-03 (Chi tiết `/chuyen-gia-tvv/{uuid}`) |
| **Baseline** | v1.0 — 2026-04-20 |
| **Duration** | ~5.5 phút |
| **Environment** | `http://103.172.236.130:3000` · viewport 1920×1080 · OTP 666666 |
| **Accounts** | `canbo_tinh` (ĐP Sở TP Hà Nội), `canbo_tw` (TW Cục BTTP), `qtht_dp` (QTHT ĐP) |

## Tổng kết

| Kết quả | Số lượng | Tỷ lệ |
|---|---:|---:|
| ✅ PASS | **51** | 65.4% |
| ❌ FAIL | **0** | 0.0% |
| ⏩ SKIP/fixme | **27** | 34.6% |
| **Tổng** | **78** | 100% |

**Pass rate trên TC runnable: 51/51 = 100%.**

**Cập nhật v1.1 (2026-04-21)** — Unblock 5 TC M05 đã skip sớm: TC_029 (Họ tên 200 chars), TC_032 (CCCD 9 số), TC_037 (SĐT 11 số), TC_038 (Ngày sinh tương lai reject), TC_040 (Lĩnh vực ≥ 1). Tất cả implement qua UI và PASS.

## Breakdown theo Module

| Module | Nội dung | PASS | FAIL | SKIP | Tổng |
|---|---|---:|---:|---:|---:|
| M01 | Truy cập & Phân quyền | 5 | 0 | 1 | 6 |
| M02 | Toolbar & 5 Tabs trạng thái | 5 | 0 | 0 | 5 |
| M03 | Filter Bar & Search | 8 | 0 | 0 | 8 |
| M04 | Data Table & Pagination | 6 | 0 | 0 | 6 |
| M05 | Thêm mới TVV (SCR-IV-02) | 14 | 0 | 4 | 18 |
| M06 | Chỉnh sửa TVV | 2 | 0 | 2 | 4 |
| M07 | Xoá mềm | 1 | 0 | 3 | 4 |
| M08 | Xuất Excel | 1 | 0 | 2 | 3 |
| M09 | Xem chi tiết SCR-IV-03 | 6 | 0 | 0 | 6 |
| M10 | Cập nhật trạng thái (MH-04.7 gộp) | 1 | 0 | 5 | 6 |
| M11 | Công khai Cổng PLQG (MH-04.8 gộp) | 1 | 0 | 5 | 6 |
| M12 | Upload & Security | 1 | 0 | 4 | 5 |
| M13 | Audit Log | 0 | 0 | 1 | 1 |
| **Tổng** | | **51** | **0** | **27** | **78** |

## Locator Collection (tổng hợp từ DOM recon)

### SCR-IV-01 — Danh sách `/chuyen-gia-tvv/danh-sach`

| Element | Locator | Verified |
|---|---|:-:|
| Sidebar "Quản lý chuyên gia / tư vấn viên" | `.nav-item:has-text("Quản lý chuyên gia / tư vấn viên")` | ✅ |
| Tabs trạng thái (5) | `.ant-tabs-tab` (Đang hoạt động / Tạm dừng / Mới đăng ký / Chờ thẩm định / Chờ phê duyệt) | ✅ |
| Input "Từ khóa" | `input[placeholder*="từ khóa" i]` (`Nhập từ khóa tìm kiếm...`) | ✅ |
| Select "Lĩnh vực" | `.ant-form-item:has(label:has-text("Lĩnh vực")) .ant-select` | ✅ |
| Select "Địa bàn" | `.ant-form-item:has(label:has-text("Địa bàn")) .ant-select` | ✅ |
| Input "Tổ chức" | `input[placeholder*="tổ chức" i]` | ✅ |
| Date "Từ ngày công nhận" | `input[placeholder*="công nhận từ" i]` | ✅ |
| Date "Đến ngày" | `input[placeholder*="đến ngày" i]` | ✅ |
| Button "Tìm kiếm" | `button.ant-btn-primary:has-text("Tìm kiếm")` | ✅ |
| Button "Xóa bộ lọc" | `button:has-text("Xóa bộ lọc")` | ✅ |
| Button "Thêm TVV" | `button:has-text("Thêm TVV")` (khác prototype "+ Thêm mới") | ✅ |
| Button "Xuất Excel" | `button:has-text("Xuất Excel")` | ✅ |
| Table headers (12 cột) | `.ant-table-thead th` → `"", Ảnh, Mã TVV, Họ tên, Loại, Lĩnh vực, Tổ chức, Điểm ĐG, Trạng thái, Ngày công nhận, Công khai, Hành động` | ✅ |
| Rows | `.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)` | ✅ |
| Link Họ tên → detail | `a[href*="/chuyen-gia-tvv/"]` trong cell Họ tên | ✅ |
| Pagination | `.ant-pagination` → "X-Y / N mục" + "20 / trang" | ✅ |

### SCR-IV-02 — Form Thêm/Sửa `/chuyen-gia-tvv/tao-moi`

| Field | Locator | Verified |
|---|---|:-:|
| Ảnh chân dung | `input[type="file"]` (thứ 1) | ✅ |
| Họ tên * | `input[placeholder="Nhập họ tên đầy đủ"]` | ✅ |
| Ngày sinh * | `.ant-form-item:has(label:has-text("Ngày sinh")) input` (placeholder "Vui lòng chọn") | ✅ |
| Giới tính * | `.ant-form-item:has(label:has-text("Giới tính")) .ant-select` | ✅ |
| CMND/CCCD * | `input[placeholder="9-12 chữ số"]` | ✅ |
| Email * | `input[placeholder="email@domain.com"]` | ✅ |
| SĐT * | `input[placeholder="10-11 chữ số"]` | ✅ |
| Địa chỉ * | `input[placeholder="Địa chỉ liên lạc"]` | ✅ |
| Trình độ * | `.ant-form-item:has(label:has-text("Trình độ")) .ant-select` | ✅ |
| Chứng chỉ hành nghề | `input[placeholder*="Luật dân sự" i]` | ✅ |
| Số thẻ | `input[placeholder="Số thẻ (nếu có)"]` | ✅ |
| Kinh nghiệm | `textarea[placeholder*="kinh nghiệm" i]` | ✅ |
| Tổ chức chính * | `.ant-form-item:has(label:has-text("Tổ chức hành nghề chính")) .ant-select` (searchable FK) | ✅ |
| Tổ chức đối tác | `.ant-form-item:has(label:has-text("Tổ chức đối tác")) .ant-select` (multi) | ✅ |
| Lĩnh vực PL * | `.ant-form-item:has(label:has-text("Lĩnh vực pháp luật")) .ant-select` (multi) | ✅ |
| Địa bàn * | `.ant-form-item:has(label:has-text("Địa bàn hoạt động")) .ant-select` (multi) | ✅ |
| File đính kèm | `input[type="file"]` (thứ 2) | ✅ |
| Ghi chú | `textarea[placeholder*="bổ sung" i]` | ✅ |

### SCR-IV-03 — Chi tiết `/chuyen-gia-tvv/{uuid}`

| Element | Locator | Verified |
|---|---|:-:|
| Tabs (6) | `main .ant-tabs-tab` → Hồ sơ / Thẩm định / Năng lực / Lịch sử hỗ trợ / HĐ tư vấn / Đánh giá | ✅ |
| Button "Quay lại danh sách" | `button:has-text("Quay lại danh sách")` | ✅ |
| Button "Sửa hồ sơ" | `button:has-text("Sửa hồ sơ")` | ✅ |
| Button "Cập nhật trạng thái" | `button:has-text("Cập nhật trạng thái")` | ✅ |
| Button "Công khai lên Cổng PLQG" | `button:has-text("Công khai lên Cổng PLQG")` (khi DANG_HOAT_DONG + la_cong_khai=false) | ✅ |
| Button "Hủy công khai" | `button:has-text("Hủy công khai")` (khi la_cong_khai=true) | — |
| Button "Phê duyệt" / "Từ chối" | `button:has-text("Phê duyệt")` / `button:has-text("Từ chối")` (khi CHO_PHE_DUYET + cùng cấp) | — |

> **Note:** App thực tế **6 tab chi tiết** (spec có 5) — thêm "HĐ tư vấn" vào bộ tab gốc.

## Assertion Strategy (Rule SF compliance)

- **Precondition assertion**: `await expect(table).toBeVisible()` + `rowCount >= 0` trước khi loop cells.
- **Count + content**: khi test text cell, guard `test.skip(rows === 0, ...)` trước khi assert value.
- **Multi-role verification**: M01 có 4 role (canbo_tinh, canbo_tw, qtht_dp, anonymous) — cover BR-AUTH-01/08.
- **State navigation**: POM `clickRowName` prioritize `a[href*="/chuyen-gia-tvv/"]` để tránh click phải anchor phụ (tag, link tổ chức).

## Điều kiện unblock 32 TC SKIP/fixme

| Module | TC | Điều kiện |
|---|---|---|
| M01 | TC_005 | Tài khoản DN có quyền CMS hoặc test direct API với token portal DN |
| M05 | TC_031 | Seed 2 TVV trùng CCCD để verify ERR-TVV-02 (server constraint) |
| M05 | TC_039 | Intercept API/mock tổ chức FK không tồn tại |
| M05 | TC_041 | DB direct query bảng TVV_TO_CHUC để verify N:N |
| M05 | TC_042 | DB direct + notification service để verify trạng thái MOI_DANG_KY + TB CB NV |
| M06 | TC_046/047 | Admin endpoint query AUDIT_LOG + 2 browser context parallel |
| M07 | TC_049/050/051 | Seed TVV isolated (không có VU_VIEC) + VU_VIEC DANG_XU_LY gắn tu_van_vien_id + DB direct verify `is_deleted` |
| M08 | TC_053/054 | Seed >10.000 TVV (WRN-TVV-01) + filter ra 0 để verify file Excel |
| M10 | TC_062-066 | TVV DANG_HOAT_DONG sạch + mock API Cổng PLQG + TVV VO_HIEU_HOA |
| M11 | TC_068-072 | Seed TVV TAM_DUNG + batch UI (app hiện không có checkbox row) + mock API 500/500/201 + TVV đã công khai |
| M12 | TC_074-077 | Fixture file 5MB/20MB + EICAR signature + ClamAV service |
| M13 | TC_078 | DB direct connection (PostgreSQL) để chạy UPDATE/DELETE trên AUDIT_LOG |

## Known limitations / Notes

1. **Data nghèo**: Env test chỉ có 1 TVV cho canbo_tinh (TVV-HNI-001 "Phạm Ngọc Bích"). Các test data-dependent (M7 xoá, M10 status transition, M11 batch) cần seed thêm.
2. **Prototype vs App mismatch**:
   - Prototype có checkbox hàng loạt + cột checkbox; app **không có** — M11 batch không test được qua UI.
   - Prototype nút `[+ Thêm mới]`; app dùng `[Thêm TVV]`.
   - Prototype 5 tab chi tiết; app 6 tab (thêm "HĐ tư vấn").
3. **dn_user không login được CMS**: OTP step không xuất hiện → skip TC_005. Cần account DN có quyền CMS hoặc test API direct.

## Commands

```bash
# Full FR-IV-01 suite
npm run fr-iv-01

# Module riêng (m1..m13)
npm run test:fr-iv-01:m1

# 1 TC cụ thể
npx playwright test --project=fr-iv-01 -g "TC_027"

# Recon UI (developer only)
npm run fr-iv-01-recon
```

## Files Created

```
src/features/fr-iv-01-quan-ly-tvv/
├── _recon/
│   ├── recon-fr-iv-01.spec.ts
│   ├── scr-iv-01-list.png
│   ├── scr-iv-02-form.png
│   └── scr-iv-03-detail.png
├── pages/
│   ├── TuVanVienListPage.ts
│   ├── TuVanVienFormPage.ts
│   └── TuVanVienDetailPage.ts
├── data/
│   └── tvv-data-generator.ts
├── tests/
│   ├── m1-access-permission.spec.ts
│   ├── m2-toolbar-tabs.spec.ts
│   ├── m3-filter-search.spec.ts
│   ├── m4-table-pagination.spec.ts
│   ├── m5-create.spec.ts
│   ├── m6-edit.spec.ts
│   ├── m7-delete.spec.ts
│   ├── m8-export.spec.ts
│   ├── m9-detail.spec.ts
│   ├── m10-status-update.spec.ts
│   ├── m11-publish.spec.ts
│   ├── m12-upload-security.spec.ts
│   └── m13-audit.spec.ts
├── test_report_fr-iv-01.md    (file này)
└── bug_report_fr-iv-01.md
```
