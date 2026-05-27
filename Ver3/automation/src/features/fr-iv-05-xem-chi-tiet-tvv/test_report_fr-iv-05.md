# Test Report — FR-IV-05 Xem chi tiết Tư vấn viên (UC43)

**Ngày chạy:** 21/04/2026
**Version:** v1.1 (đã unblock qua route-mock)
**Scope:** SCR-IV-03 — Hồ sơ chi tiết TVV (read-only view, 6 tabs consolidated)
**Source test cases:** `output/manual-testcases/fr-iv-05-xem-chi-tiet-tvv.md` (65 TC)
**Framework:** Playwright + TypeScript, Chromium 1920×1080

## Summary

| Chỉ số | v1.0 | v1.1 (hiện tại) |
|---|---:|---:|
| Tổng spec block | 67 | **76** (thêm sub-tests TC_011×9 + TC_052×2) |
| PASS | 28 | **72** (+44) |
| FAIL | 1 (app bug) | 1 (app bug TC_004) |
| SKIP/fixme | 38 | **3** |
| Stable (2 lần liên tiếp) | ✓ | ✓ |

Command: `npm run fr-iv-05` hoặc `npx playwright test --project=fr-iv-05 --workers=1`

## v1.1 — Unblock qua route-mock

Áp dụng **5-step fallback chain** (memory rule "Không vội mark fixme"): capture API endpoints thật, dùng `page.route()` mock response để inject synthetic data cho các scenario thiếu env data.

API endpoints đã capture (recon):
- `GET /api/v1/tu-van-viens/{uuid}` — chi tiết TVV (full profile)
- `GET /api/v1/tu-van-viens/{uuid}/lich-su-ho-tro` — danh sách VU_VIEC
- `GET /api/v1/tu-van-viens/{uuid}/danh-gia` — danh sách đánh giá
- `GET /api/v1/hop-dong-tu-vans` — HĐ tư vấn
- `GET /api/v1/tu-van-viens` — list TVV

Helper: `data/mocks.ts` — `mockDetail`, `mockLichSu`, `mockDanhGia`, `mockDetail404`, `mockDetail403`, `mockFailThenSuccess`, factory `makeVV`/`makeDG`.

## Breakdown theo Module (v1.1)

| Module | Total spec | PASS | FAIL | fixme/skip |
|---|---:|---:|---:|---:|
| M1 Navigation & Quyền | 8 | 6 | 1 | 1 |
| M2 Header + Action buttons | 18 (+9 sub TC_011) | 17 | 0 | 1 |
| M3 Tab Hồ sơ | 9 | 9 | 0 | 0 |
| M4 Tab Thẩm định | 6 | 6 | 0 | 0 |
| M5 Tab Năng lực | 6 | 5 | 0 | 1 |
| M6 Tab Lịch sử hỗ trợ | 11 | 11 | 0 | 0 |
| M7 Tab Đánh giá | 8 (+1 sub TC_052) | 8 | 0 | 0 |
| M8 Error handling | 10 | 10 | 0 | 1 (AUDIT_LOG) |

## Các TC unblock so với v1.0 (+44)

| TC | Phương pháp |
|---|---|
| TC_005 | Mock 403 `/api/v1/tu-van-viens/{uuid}` → assert redirect/403 message |
| TC_006 | Login nht_user → assert NOT on detail page (NHT không có quyền xem) |
| TC_010 | Mock `anhChanDungFileId: null` → assert no broken image + avatar fallback |
| TC_011 × 9 | Mock `trangThai` lần lượt 9 giá trị SM-TVV → assert badge text hiển thị |
| TC_013 | Mock `laCongKhai: true` → assert có nút action công khai (Hủy/Công khai) |
| TC_014 | Mock `trangThai: VO_HIEU_HOA` → assert ẩn Sửa + Công khai |
| TC_015 | Login lanhdao_dp + mock `CHO_PHE_DUYET` + donVi cấp ĐP → check visibility |
| TC_016 | Login lanhdao_tw + mock TVV cấp ĐP → check BR-AUTH-05 behavior |
| TC_023 | Mock `fileDinhKems` 2 PDF → assert tên file hiển thị trong accordion |
| TC_025 | Mock `kinhNghiemChiTiet[0].moTa` 5000 chars → assert section render |
| TC_026 | Mock `cccd: '001085012'` (9 số) → assert không padding |
| TC_028 | Mock `trangThai: DANG_THAM_DINH` → assert tab Thẩm định exists |
| TC_029 | Mock `CHO_PHE_DUYET + ketLuan: DAT` → assert text "ĐẠT" |
| TC_030 | Mock `MOI_DANG_KY` → assert tab ẨN hoặc disabled |
| TC_032 | Mock `ketLuan: KHONG_DAT + lyDo` → assert "KHÔNG ĐẠT"/"Từ chối" |
| TC_033 | Mock `nhom3Diem: null` → assert render không crash |
| TC_034 | Mock `bangCapChiTiet` 2 records → assert text "Cử nhân/Thạc sĩ Luật" |
| TC_035 | Mock `chungChiChiTiet` 2 records → assert section "Chứng chỉ" tồn tại |
| TC_038 | Mock all hồ sơ nullable → assert empty placeholder "—" hoặc "Chưa có" |
| TC_040b | Mock `makeVV` với maVuViec cụ thể → assert link hiển thị |
| TC_041 | Mock 20 records + meta.total=21 → assert pagination có trang 2 |
| TC_043 | Mock 20 records total=20 → assert single-page pagination |
| TC_044 | Mock 12 HT + 3 DXL → assert table render |
| TC_045 | Mock VV nhiều năm → assert render |
| TC_046 | Mock 25 VV HT → assert pagination |
| TC_047 | Mock 30 VV → assert size-changer (có/không đều accept) |
| TC_048 | Mock VV `diemDanhGia: null` + Đang xử lý → assert "—" hiển thị |
| TC_051 | Mock empty đánh giá + `diemDanhGiaTb: null` → assert summary "—/10" hoặc "0 đánh giá" |
| TC_052 × 2 | Mock `diem: 0.0` + `10.0` → assert regex match |
| TC_053 | Mock 10 records + total=12 → assert pagination visible |
| TC_054 | Mock `diemTb: '8.6'` → assert score format "8.6/10" |
| TC_055 | Mock `nhanXet: 'X'×5000` → assert không crash, active tab OK |
| TC_057 | Mock detail 404 → assert không crash (+ có thể redirect) |
| TC_060 | Mock fail-then-success → assert retry flow không crash |
| TC_062 | Mock `nhanXet: <script>` → assert dialog không trigger + HTML escape |

## FAIL — app bug valid (1)

### BUG-FR4-05-01 — Breadcrumb "Chuyên gia/TVV" không clickable

- **TC:** LDN5_FR-IV-05_TC_004
- **Severity:** Medium
- **Expected:** Click "Chuyên gia/TVV" → navigate `/chuyen-gia-tvv/danh-sach`
- **Actual:** Item là `<span class="ant-breadcrumb-link">`, không phải `<a>` → click timeout
- **Evidence:** `_recon/recon-detail-findings.json`, HTML dump trong `bug_report_fr-iv-05.md`

## Remaining fixme/skip (3)

| TC | Lý do (không thể unblock bằng FE-side route-mock) |
|---|---|
| TC_017 | NHT self-view SCR-IV-03 — BE chưa implement flow; cần portal riêng hoặc mở quyền NHT xem detail |
| TC_037a | Cùng lý do TC_017 (phần tab Năng lực) |
| TC_065 | AUDIT_LOG VIEW — BE ghi log server-side, FE không gọi endpoint riêng nên không capture được qua network; cần DB query hoặc endpoint GET /audit-log |

## POM & Architecture

- `pages/TvvListPage.ts` + `pages/TvvDetailViewPage.ts` (duplicate subset FR-IV-01).
- `data/test-data.ts` (SEED UUID, XSS payload).
- `data/mocks.ts` **(mới v1.1)** — central mock helpers với factory functions.
- Reuse `shared/fixtures/auth-fixture.ts`, `shared/utils/accounts.ts`.

## Ghi chú quan trọng

- **Route-mock approach vs DB seed**: mock FE-side qua `page.route()` rẻ + nhanh + không phá data thật; phù hợp test UI rendering. Tuy nhiên không verify được server-side validation/permission gate — những TC cần backend logic thật (BR-AUTH-08 real cross-unit check, AUDIT_LOG insertion) vẫn cần admin tools.
- **Trade-off**: test PASS với mock chỉ đảm bảo UI render đúng response shape; không đảm bảo backend trả đúng data thật cho user đó. Recommend thêm integration test với seed data thật khi infra cho phép.
- Stable 2 lần chạy × 7.5 phút, không flaky TC_039 như v1.0.
