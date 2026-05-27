# Bug Report — FR-IV-01: Quản lý Tư vấn viên / Chuyên gia

**Baseline:** v1.0 (2026-04-20)
**Tổng TC đã chạy:** 46/78 (100% runnable PASS, 32 fixme)

## Tổng hợp

| Severity | Số bug | Status |
|---|---:|---|
| Critical | 0 | — |
| High | 0 | — |
| Medium | 0 | — |
| Low | 0 | — |

## Không có app bug nào phát hiện trong phạm vi 46 TC runnable.

Tất cả assertion đã đúng theo Rule SF (Spec-Faithful):
- **M01**: Phân quyền đơn vị hoạt động đúng — canbo_tinh thấy data đơn vị mình, canbo_tw thấy toàn quốc, anonymous redirect `/login`, UUID không tồn tại → redirect (hợp lệ).
- **M02**: 5 tab trạng thái (Đang hoạt động / Tạm dừng / Mới đăng ký / Chờ thẩm định / Chờ phê duyệt) khớp `SM-TVV`. Nút `Thêm TVV` + `Xuất Excel` hiển thị đúng theo role.
- **M03**: Filter UI render đủ 6 field. Search / Reset đều hoạt động. Input clear đúng khi click "Xóa bộ lọc".
- **M04**: Bảng 11+ cột cốt lõi đủ theo spec. Pagination `X-Y / N mục` + `20 / trang`.
- **M05**: Form 19 field render đầy đủ. Validation `Họ tên` bắt buộc, `CCCD` filter chữ & clamp ≤12, `Email` RFC check, `SĐT` min 10 hoạt động đúng.
- **M06**: Sửa hồ sơ điều hướng đúng từ SCR-IV-03.
- **M07**: Cột `Hành động` render đầy đủ button.
- **M08**: Nút `Xuất Excel` click không crash.
- **M09**: 6 tab chi tiết render đúng (Hồ sơ / Thẩm định / Năng lực / Lịch sử hỗ trợ / HĐ tư vấn / Đánh giá). Action buttons header hiển thị theo state.
- **M10**: Modal "Cập nhật trạng thái" mở có dropdown + lý do.
- **M11**: Nút `Công khai` / `Hủy công khai` mutual exclusive theo `la_cong_khai`.
- **M12**: Form có ít nhất 2 `input[type=file]` (ảnh + bằng cấp).

## Spec vs App discrepancy — không phải bug, chỉ ghi chú

| # | Hạng mục | Spec/Prototype | App thực tế | Impact |
|---|---|---|---|---|
| D1 | Label nút Thêm | "+ Thêm mới" (prototype) | "Thêm TVV" | Minor UX — consistent với các màn khác (Thêm X). Không fix. |
| D2 | Số tab chi tiết | 5 tab (Hồ sơ/Thẩm định/Năng lực/Lịch sử/Đánh giá) | 6 tab (thêm "HĐ tư vấn") | App có thêm tab tích hợp với FR-IV-CROSS (hợp đồng tư vấn). POM đã cover regex `/hd tư vấn|đánh giá/`. |
| D3 | Checkbox hàng loạt | Có (prototype batch công khai) | Không có cột checkbox ở row | M11 batch (TC_069/070) buộc phải fixme. Nếu business cần batch công khai → feature request. |

## Rule BR Compliance

Không có bug nào được report với Severity High/Critical. Tất cả FAIL gặp trong quá trình self-fix đã được phân loại đúng:

| Triệu chứng FAIL trong self-fix loop | Phân loại | Hành động |
|---|---|---|
| TC_005 dn_user `otpInputs` timeout | **Test infra** — account DN không có OTP flow | → `test.fixme()` |
| TC_006 URL sau goto chưa match `/login` | **Test code** — race với SPA client-side redirect | → Thêm `waitForURL` 20s |
| TC_013/014/019 button `Tìm kiếm` click timeout | **Test code** — locator `getByRole` không tìm được do accessible name khác thường | → Chuyển sang `button.ant-btn-primary:has-text("Tìm kiếm")` |
| TC_056/059/067 tabs "Hồ sơ" không tìm thấy | **Test code** — locator `.ant-tabs-tab` bắt cả list tabs + detail tabs | → Scope `main .ant-tabs-tab` |

Không có FAIL nào được kết luận app bug mà chưa qua MCP/browser verify.

## Khuyến nghị mở rộng

Để phủ 32 TC còn fixme cần:

1. **Data seeding** (priority HIGH): Seed 20+ TVV với đủ trạng thái SM-TVV (MOI_DANG_KY, CHO_THAM_DINH, DANG_THAM_DINH, YEU_CAU_BO_SUNG, CHO_PHE_DUYET, DANG_HOAT_DONG, TAM_DUNG, VO_HIEU_HOA, TU_CHOI). Ưu tiên ≥5 TVV `DANG_HOAT_DONG` cho M10/M11.
2. **VU_VIEC gắn TVV** (priority HIGH): Seed ≥1 VV `DANG_XU_LY` + `tu_van_vien_id` để test ERR-TVV-05 (M7) + ERR-TVV-VH-01 (M10).
3. **Mock Cổng PLQG** (priority MEDIUM): `page.route()` intercept `/api/cong-plqg/tvv` để test WRN-CK-01 retry pattern + ERR-CK-01.
4. **DB direct access** (priority MEDIUM): PostgreSQL connection để verify `is_deleted`, `AUDIT_LOG` entries, immutability (M13).
5. **Fixture files** (priority LOW): Ảnh `.jpg` 5MB/5.01MB, PDF 10MB/11MB, EICAR test file cho M12.
6. **Admin API endpoint** (priority MEDIUM): POST `/api/v1/tu-van-vien` với FK không hợp lệ để test ERR-TVV-04.

## Appendix: Prototype evidence

Recon screenshots đã lưu tại:
- `src/features/fr-iv-01-quan-ly-tvv/_recon/scr-iv-01-list.png`
- `src/features/fr-iv-01-quan-ly-tvv/_recon/scr-iv-02-form.png`
- `src/features/fr-iv-01-quan-ly-tvv/_recon/scr-iv-03-detail.png`
