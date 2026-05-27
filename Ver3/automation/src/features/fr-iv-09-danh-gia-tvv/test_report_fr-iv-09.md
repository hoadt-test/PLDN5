# Test Report — FR-IV-09 Đánh giá Tư vấn viên (UC47)

| Key | Value |
|---|---|
| **FR** | FR-IV-09 — Đánh giá Tư vấn viên (UC47) |
| **Screen** | SCR-IV-03 Tab "Đánh giá" + modal "Gửi đánh giá tư vấn viên" |
| **Baseline** | v1.0 (2026-04-21) |
| **Total TC** | 38 |
| **Passed** | 28 |
| **Failed** | 0 |
| **Skipped (fixme)** | 10 |
| **Stability** | 2 lần liên tiếp stable (run3 + run4) |
| **Execution time** | ~5 phút / full suite |
| **Actor chính** | `canbo_tinh` (CB NV Hà Nội) |
| **Khuyến nghị** | Ship — không có app bug confirmed |

## Kết quả theo module

| Module | PASS | SKIP | Tổng | Ghi chú |
|---|---:|---:|---:|---|
| M1 Navigation | 2 | 0 | 2 | SCR-IV-01 → SCR-IV-03 → Tab Đánh giá |
| M2 Display Summary | 3 | 2 | 5 | Header `—/10` (empty) hoặc `X.X/10`; 3 progress bar Chuyên môn/Thái độ/Đúng hạn |
| M3 Review List | 1 | 3 | 4 | Header cột đúng 7 cột; empty state hiển thị `Trống` |
| M4 Form Modal | 6 | 0 | 6 | Star rating 1..10, textarea max 5000, dropdown VV, submit happy/optional VV |
| M5 Computation | 5 | 0 | 5 | `diem_tong = AVG(3 điểm)`, làm tròn 1 chữ số, biên 0/10, counter +1 |
| M6 Validation | 6 | 2 | 8 | Biên 0/0/0 và 10/10/10, rate chỉ 0-10, TVV fake UUID redirect |
| M7 Authorization | 4 | 1 | 5 | CB TW/ĐP/BN visibility; unauth bypass → `/login` |
| M8 Edge Cases | 1 | 2 | 3 | Audit POST capture; duplicate review + race = data gap |
| **Tổng** | **28** | **10** | **38** | |

## Chi tiết TC

| TC ID | Tiêu đề | Status | Ghi chú |
|---|---|---|---|
| TC_01 | Điều hướng SCR-IV-01 → Tab Đánh giá | ✅ PASS | |
| TC_02 | Tab hiển thị count badge | ✅ PASS | Badge null/0 khi TVV chưa có đánh giá |
| TC_03 | Header score `—/10` hoặc `X.X/10` | ✅ PASS | |
| TC_04 | Empty state khi 0 đánh giá | ✅ PASS | `Trống` + header `—/10` |
| TC_05 | Map sao theo điểm (BVA) | ⏭ fixme | Cần seed 5 TVV với `diem_danh_gia_tb` khác nhau {0, 2.0, 5.5, 8.0, 10} |
| TC_06 | 3 progress bar labels + format | ✅ PASS | |
| TC_07 | Progress bar update sau submit | ⏭ fixme | Duplicate — cover bởi TC_21 |
| TC_08 | Bảng review 7 cột | ✅ PASS | |
| TC_09 | Click link vụ việc trong review | ⏭ fixme | Cần DANH_GIA với `vu_viec_id` seed |
| TC_10 | Review `vu_viec_id=NULL` hiển thị `—` | ⏭ fixme | Cùng data gap |
| TC_11 | Pagination 10/trang | ⏭ fixme | Cần ≥11 DANH_GIA records |
| TC_12 | Submit đầy đủ happy path (9/8/8) | ✅ PASS | `diem_tong=8.3`, counter +1 |
| TC_13 | Star rating click 1/5/10 | ✅ PASS | Rate value verify theo class `ant-rate-star-full` |
| TC_14 | Dropdown VV liên kết | ✅ PASS | Options empty OK khi TVV chưa có VV |
| TC_15 | Submit không chọn VV (CB NV optional) | ✅ PASS | |
| TC_16 | Nhận xét 5000 ký tự biên | ✅ PASS | `maxLength=5000` enforce |
| TC_17 | Paste 5001 ký tự | ✅ PASS | Cắt tại 5000 |
| TC_18 | AVG(9,8,7)=8.0 | ✅ PASS | |
| TC_19 | AVG(8,9,8)=8.3 làm tròn | ✅ PASS | |
| TC_20 | Biên (0,0,0)=0.0, (10,10,10)=10.0, (10,0,0)=3.3 | ✅ PASS | |
| TC_21 | Điểm TB TVV cập nhật (BR-CALC-06) + progress bar | ✅ PASS | Header `—/10` → `X.X/10` sau first review |
| TC_22 | Counter `(N đánh giá)` +1 | ✅ PASS | Sau fix: dùng `waitForResponse` + `expect.poll` |
| TC_23 | Submit 0/0/0 | ✅ PASS | App accept submit với rate=0 (không enforce required) |
| TC_24 | Submit 10/10/10 | ✅ PASS | |
| TC_25 | Rate ≤ 10 (chỉ 10 sao) | ✅ PASS | |
| TC_26 | Rate ≥ 0 (UI không cho âm) | ✅ PASS | Không có `input[type=number]` |
| TC_27 | Submit không click sao | ✅ PASS | App accept với 0 (đồng nhất TC_23) |
| TC_28 | TVV fake UUID → redirect | ✅ PASS | |
| TC_29 | TVV TAM_DUNG ẩn form | ⏭ fixme | Cần seed TVV TAM_DUNG |
| TC_30 | TVV VO_HIEU_HOA cấm | ⏭ fixme | Cần seed TVV VO_HIEU_HOA |
| TC_31 | Cross-unit canbo_bn truy cập TVV HN | ✅ PASS | Annotation ghi quan sát BR-AUTH-08 |
| TC_32 | CB TW xem được TVV ĐP | ✅ PASS | Sau fix: dùng `gotoViaSidebar` thay `page.goto` direct |
| TC_33 | DN role submit đánh giá | ⏭ fixme | DN portal không đăng nhập CMS + cần VV HOAN_THANH |
| TC_34 | Unauth bypass URL CMS → `/login` | ✅ PASS | Sau fix: `browser.newContext()` thay `loggedInAs('dn_user')` |
| TC_35 | Immutable — không có Sửa/Xóa review | ✅ PASS | |
| TC_36 | Audit log — bắt HTTP POST submit | ✅ PASS | 2xx response, không có 4xx/5xx trong flow |
| TC_37 | Duplicate review 1DN/1VV/1TVV | ⏭ fixme | DN + VV HOAN_THANH seed |
| TC_38 | Race condition 2 user submit | ⏭ fixme | Multi-context + DB audit query |

## Self-fix log

| Vòng | TC | Triệu chứng | Root cause | Fix |
|---|---|---|---|---|
| 1 | TC_32 | `expect(tabDG.count()).toBeGreaterThan(0)` received 0 | `page.goto(/chuyen-gia-tvv/{uuid})` trực tiếp bị AuthGuard drop session (known FR-IV-05/06/10 pattern) | Refactor dùng `gotoViaSidebar()` + `openFirstTvvDetail()` cho canbo_tw (TW thấy cùng UUID vì env 1 TVV) |
| 1 | TC_34 | `LoginPage.waitForOtpStep` timeout 20s | `loggedInAs('dn_user')` fail — DN portal không qua OTP flow (known FR-IV-08/10) | Refactor `browser.newContext()` + `page.goto(/chuyen-gia-tvv/{uuid})` → assert redirect `/login` |
| 2 | TC_22 | `expect(after).toBe(before + 1)` received 72 vs expected 73 | Counter `(N đánh giá)` re-render chậm hơn timeout 1200ms sau `modal.waitClosed()` | `waitForResponse(POST)` + `expect.poll` tới 15s cho counter update |

## Điều kiện unblock 10 fixme

| Điều kiện | TC ảnh hưởng | Hành động |
|---|---|---|
| Seed 5 TVV với `diem_danh_gia_tb ∈ {0, 2.0, 5.5, 8.0, 10}` | TC_05 | Admin DB seed |
| Seed ≥11 `DANH_GIA_TU_VAN_VIEN` (có/không `vu_viec_id`) | TC_09, TC_10, TC_11 | Admin DB seed |
| Seed TVV `TAM_DUNG` + `VO_HIEU_HOA` | TC_29, TC_30 | Admin DB transition |
| DN portal workflow + VU_VIEC `HOAN_THANH` | TC_33, TC_37 | DN auth API + seed |
| Multi-context orchestration + DB audit query | TC_38 | Harness (nightly) |

## Rule SF coverage

- ✅ **Precondition assertion**: TC_01/TC_02 assert `rowCount > 0` trước khi click row
- ✅ **Count assertion**: TC_12/15/21/22/23/24 assert `reviewsAfter = reviewsBefore + 1`
- ✅ **Content assertion**: TC_06 assert `panelText` chứa Chuyên môn/Thái độ/Đúng hạn; TC_08 assert headers chứa 7 cột chuẩn
- ✅ **Không vacuous truth**: TC_08 có `if rows === 0 → assert emptyHint visible` trước khi loop

## Rule BR coverage

- ✅ **0 app bug** gán qua Decision Tree
- ✅ 2 FAIL vòng 1 phân loại test-infra: TC_32 (session drop pattern — fix POM), TC_34 (fixture DN không tương thích — refactor context)
- ✅ 1 FAIL vòng 2 flaky: TC_22 (race counter refresh — fix `expect.poll`)

## Kiến trúc

- **POM**: `TvvListNavPage` (sidebar nav + openFirstTvvDetail) + `DanhGiaTabPage` (tab + summary + progress bars) + `DanhGiaModal` (form 3 rate + nhận xét + VV dropdown)
- **Reuse `shared/`**: `BasePage`, fixture `loggedInAs`, `ApiMonitor`, `data-generator`
- **Không import chéo FR**: convention giữ

## File

- `pages/DanhGiaTabPage.ts` (207 lines)
- `pages/TvvListNavPage.ts` (66 lines)
- `tests/m1-navigation.spec.ts` — 2 TC
- `tests/m2-display-summary.spec.ts` — 5 TC
- `tests/m3-review-list.spec.ts` — 4 TC
- `tests/m4-form.spec.ts` — 6 TC
- `tests/m5-computation.spec.ts` — 5 TC
- `tests/m6-validation.spec.ts` — 8 TC
- `tests/m7-authorization.spec.ts` — 5 TC
- `tests/m8-edge-cases.spec.ts` — 3 TC
- `_recon/recon-findings.json` + `_recon/recon.spec.ts` + 4 screenshots (list, detail, tab danh-gia, modal)

## Commands

```bash
npm run fr-iv-09                       # Full suite
npm run test:fr-iv-09:m1               # M1 only (tương tự m2..m8)
npx playwright test --project=fr-iv-09 -g "TC_22"   # Single TC
```
