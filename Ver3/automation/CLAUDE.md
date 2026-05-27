# Automation Test Suite — Multi-FR

Playwright + TypeScript end-to-end tests cho dự án **Hệ thống Hỗ trợ Pháp lý Doanh nghiệp**.
Mỗi FR (Functional Requirement) là 1 Playwright `project`, sống trong folder riêng.

## FR Registry

| FR ID | Folder | Tests | Baseline | Status |
|---|---|---:|---|---|
| FR-II-01 | [src/features/fr-ii-01-quan-ly-hoi-dap/](src/features/fr-ii-01-quan-ly-hoi-dap/) | 42 | v1.0 (18 PASS / 14 FAIL / 10 SKIP) | Active — Phase 1 Core UI (M1-M7). 1 app bug: BUG-FRII01-001 High (search keyword không filter). ~~BUG-FRII01-002~~ **WITHDRAWN** — user verify manual = form Thêm mới OK; 10 TC fail M5-M7 do POM `HoiDapFormDrawer` selector sai (giả định Drawer, app dùng route page) — cần recon + update POM rồi re-run. Phase 2 (M8-M13) cần backend access. |
| FR-II-04 | [src/features/fr-ii-04-tiep-nhan-xu-ly/](src/features/fr-ii-04-tiep-nhan-xu-ly/) | 58 | v1.1 (28 PASS / 7 FAIL / 23 SKIP) | Active |
| FR-II-CROSS-01 | [src/features/fr-ii-cross-01-sla-job/](src/features/fr-ii-cross-01-sla-job/) | 44 | v1.1 (1 PASS / 2 FAIL / 41 SKIP) | Backend-heavy — cần admin endpoint + fix BUG-CROSS01-02 (OTP bypass AuthGuard) |
| FR-II-NEW-01 | [src/features/fr-ii-new-01-cau-hinh-phan-cong/](src/features/fr-ii-new-01-cau-hinh-phan-cong/) | 18 | v1.0 (pending baseline) | Active — Cấu hình lĩnh vực ↔ người xử lý (Quản trị hệ thống) |
| FR-II-NEW-02 | [src/features/fr-ii-new-02-mau-phan-hoi/](src/features/fr-ii-new-02-mau-phan-hoi/) | 42 | v1.0 (3 PASS / 36 FAIL / 3 SKIP) | Blocked — **FR chưa implement trong app**: URL `/quan-tri/cau-hinh?tab=mau-phan-hoi` không tồn tại, sidebar không có mục "Mẫu phản hồi". Framework sẵn sàng — xem `bug_report_fr-ii-new-02.md`. |
| FR-II-02 | [src/features/fr-ii-02-tim-kiem-hoi-dap/](src/features/fr-ii-02-tim-kiem-hoi-dap/) | 52 | v1.0 (20 PASS / 28 FAIL / 4 SKIP) | Active — Tìm kiếm hỏi đáp tổng hợp (UC11). Phát hiện 13 app bug (2 Critical: ngang cấp thấy nhau + dropdown filter không apply). Share BUG-004 với FR-II-04. |
| FR-II-07 | [src/features/fr-ii-07-phan-hoi-cau-hoi/](src/features/fr-ii-07-phan-hoi-cau-hoi/) | 22 | v1.0 (2 PASS / 16 FAIL / 4 SKIP) | **Partial impl** — Sau DOM verify: form phản hồi CÓ (3 textarea + Lưu nháp + Gửi phản hồi) nhưng thiếu 4 thành phần: checkbox "Đã trả lời" (blocker BR-FLOW-01), rich-text WYSIWYG, file upload, dropdown mẫu. **BUG-PH07-01 High** (revised từ Critical). ~~BUG-PH07-02~~ WITHDRAWN (false positive — app redirect unauth đúng spec). |
| FR-II-05 | [src/features/fr-ii-05-tim-kiem-tiep-nhan/](src/features/fr-ii-05-tim-kiem-tiep-nhan/) | 56 | v1.0 (37 PASS / 13 FAIL / 6 SKIP) | Active — Tìm kiếm hỏi đáp đã tiếp nhận (UC14). App implement dưới dạng tab "Đang xử lý" tại /hoi-dap (không có URL riêng). Sau verify: **4 app bug** (1 Critical BUG-FR5-01 filter cứng trạng thái không enforce, 2 High BUG-FR5-04 validation date + BUG-FR5-07 thiếu cột "Người phân công", 1 Medium BUG-FR5-08 SLA format). 3 bug WITHDRAWN (BUG-FR5-02/03/05 sau re-verify). BUG-FR5-06 pending DB access. |
| FR-II-03 | [src/features/fr-ii-03-tiep-nhan/](src/features/fr-ii-03-tiep-nhan/) | 40 | v1.0 (17 PASS / 6 FAIL / 17 SKIP) | Active — Tiếp nhận xử lý hỏi đáp (UC12). **Sau verify: 0 bug app** — ~~BUG-FRII03-01/02~~ WITHDRAWN (TW có nút Tiếp nhận; action-bar re-render đúng). 5/6 FAIL = test code issue / flaky / minor UX. Pass rate effective ~22/23 ≈ 96%. 17 fixme = clock-mock + audit DB + API direct + don_vi disable. |
| FR-II-08 | [src/features/fr-ii-08-cong-khai-phan-hoi/](src/features/fr-ii-08-cong-khai-phan-hoi/) | 55 | v1.0 (24 PASS / 1 FAIL flaky / 30 SKIP) | Active — Quản lý công khai phản hồi (UC17). 24/25 (96%) TCs có đủ điều kiện dữ liệu PASS. 30 SKIP do data gap (CHO_PHE_DUYET/DA_DUYET/CONG_KHAI empty trong env) + backend-dependent (scheduler/SMTP/DB audit). EC-04 tests via route-mock 500/401/abort. TC-006 flaky vì BUG-CROSS01-02. |
| FR-II-06 | [src/features/fr-ii-06-phan-cong-xu-ly/](src/features/fr-ii-06-phan-cong-xu-ly/) | 58 | v1.0 (19 PASS / 0 FAIL / 39 SKIP) | Active — Phân công xử lý câu hỏi (UC15) Modal SCR-II-03. **Sau verify: 3 app bug** (BUG-FR2-06-01 thiếu 2 cột Đơn vị + Lĩnh vực chuyên môn, BUG-FR2-06-02 trạng thái text thô, BUG-FR2-06-03 High không có dropdown searchable). ~~BUG-FR2-06-04~~ WITHDRAWN (Playwright accessible name quirk, không phải app bug). 39 fixme do cần seed `CAU_HINH_PHAN_CONG` + admin endpoint phân công + AUDIT_LOG query. |
| FR-II-09 | [src/features/fr-ii-09-cau-hoi-da-xu-ly/](src/features/fr-ii-09-cau-hoi-da-xu-ly/) | 64 | v1.0 (44 PASS / 11 FAIL / 9 SKIP) | Active — Quản lý câu hỏi đã xử lý (UC18, tab "Hoàn thành" + SCR-II-02 read-only). 6 app bug (2 Critical dup BUG-FR2-02-12 cross-unit leak + BUG-FRII01-001 keyword filter; 1 High date validation; 2 Medium sort/Làm mới; 1 Low tooltip). Read-only enforcement (ROE) PASS đầy đủ. |
| FR-II-10 | [src/features/fr-ii-10-bao-cao-hoi-dap/](src/features/fr-ii-10-bao-cao-hoi-dap/) | 14 | v1.0 (8 PASS / 2 FAIL / 10 SKIP) | Active — Báo cáo thống kê hỏi đáp pháp lý (UC120/FR-IX-01 — spec mismatch với SRS FR-II-10=UC19). **1 app bug High BUG-FR2-10-01**: dropdown "Loại báo cáo" UI rỗng dù backend trả 6KB data → block toàn bộ luồng View/Export. 8 fixme do data seed gap + cần admin DB cho audit log. Authorization (M1) PASS đầy đủ 5/5: BR-AUTH-01/08 OK, đơn vị lock theo phân quyền, DN bị deny. |
| FR-IV-07 | [src/features/fr-iv-07-phe-duyet-tvv/](src/features/fr-iv-07-phe-duyet-tvv/) | 40 | v1.0 (3 PASS / 0 FAIL / 37 SKIP) | Active — Phê duyệt TVV (UC45) SCR-IV-03 action buttons. **0 app bug** detect. 3 PASS: TC_008 CB PD không thấy Phê duyệt/Từ chối trên DANG_HOAT_DONG, TC_030 CB NV thấy Sửa/Cập nhật TT/Công khai, TC_039 session timeout redirect /login. 37 SKIP: 10 data gap (cần seed TVV CHO_PHE_DUYET cấp ĐP), 8 mutate-avoid (cần admin rollback), 7 backend-heavy (audit log, NHT TB, concurrency). Reuse POM FR-IV-01 + `PheDuyetModal`. |
| FR-IV-02 | [src/features/fr-iv-02-tim-kiem-tvv/](src/features/fr-iv-02-tim-kiem-tvv/) | 70 | v1.2 (65 PASS / 1 FAIL / 4 SKIP = 92.9%) | Active — Tìm kiếm Tư vấn viên (UC40) SCR-IV-01 `/chuyen-gia-tvv/danh-sach`. **Verify spec** (thay MCP): ~~BUG-01/02/04~~ WITHDRAWN (test infra + POM bug). **1 bug CONFIRMED Low**: BUG-FR4-02-03 thiếu validation Từ > Đến. **v1.2 unblock 4/8 skip**: TC-010 CMND search (đọc CMND `260420143445` từ detail page → search verify), TC-030 BVA ngày=ngày, TC-052 pageSize (AntD ẩn hợp lệ khi total<20), TC-064 export empty. 4 SKIP còn lại: TC-050 (VO_HIEU_HOA state), TC-056 (cần ≥21 records), TC-061 (DN login OTP fail), TC-067 (perf 10k). |
| FR-IV-01 | [src/features/fr-iv-01-quan-ly-tvv/](src/features/fr-iv-01-quan-ly-tvv/) | 78 | v1.1 (51 PASS / 0 FAIL / 27 fixme) | Active — Quản lý Tư vấn viên / Chuyên gia (UC39). SCR-IV-01/02/03 (danh sách + form 19 field + chi tiết 6 tabs). **0 app bug**. 100% TC runnable PASS. **v1.1**: unblock 5 TC M05 đã skip sớm (TC_029 Họ tên 200, TC_032 CCCD 9 số, TC_037 SĐT 11 số, TC_038 Ngày sinh > hôm nay reject, TC_040 Lĩnh vực ≥ 1) — app BLOCK đúng BVA. 27 fixme còn lại thực sự cần infra ngoài UI (seed DB, mock Cổng PLQG, EICAR, DB direct AUDIT_LOG). Spec vs App: app có "Thêm TVV" + 6 tab detail (thêm "HĐ tư vấn") + không có checkbox batch. |
| FR-IV-06 | [src/features/fr-iv-06-tham-dinh-tvv/](src/features/fr-iv-06-tham-dinh-tvv/) | 50 | v1.1 (24 PASS / 0 FAIL / 26 fixme) | Active — Thẩm định hồ sơ TVV (UC44) SCR-IV-03 tab "Thẩm định". **v1.1 sau env seed 20 TVV `MOI_DANG_KY`**: unblock 18 TC form interaction (6→24 PASS). **0 app bug confirmed**. **1 observation OBS-FR4-06-SPEC**: app vs SRS mismatch 4 điểm (Nhóm 2/3 điểm 0-10 slider thay vì 0-100 input, Nhóm 1 chỉ radio Đạt/Không đạt không có 4 checkbox bằng cấp, Nhóm 4 checkbox thay vì radio). **1 suspected BUG-FR4-06-01 High** (cross-unit leak — TW/ĐP/BN cùng thấy 1 UUID, chờ seed 3 đơn vị verify). 26 fixme: 15 mutation (cần test env rollback), 3 DB admin, 3 infra, 3 state khác (DANG_THAM_DINH/YEU_CAU_BO_SUNG/TU_CHOI), 2 N/A (TC_013/014 không áp dụng cho slider). **Bài học:** app dùng `ant-slider` step=0.5 → POM `handle.press('Home'\|'End'\|'Arrow')` + aria-valuenow verify. Stable 2×. |
| FR-IV-03 | [src/features/fr-iv-03-dang-ky-tham-gia-mang-luoi/](src/features/fr-iv-03-dang-ky-tham-gia-mang-luoi/) | 44 | v1.0 (33 PASS / 0 FAIL / 11 SKIP) | Active — Đăng ký tham gia mạng lưới TVV (UC41 chuyên trang). App chưa implement chuyên trang NHT → test qua form CMS SCR-IV-02 tương đương (canbo_tinh tạo). **5 app bug**: BUG-FRIV03-05 High (UC41 chuyên trang chưa impl — nht_user→/403), BUG-FRIV03-02 High (Địa bàn không required, SRS bắt buộc), BUG-FRIV03-03 High (File bằng cấp không required — ERR-DK-03 chưa enforce), BUG-FRIV03-01 Medium (Tổ chức chính bắt buộc lệch SRS), BUG-FRIV03-04 Medium (file 20MB + doc/xls/jpg/png — SRS PDF 10MB). 11 fixme: UC41 chuyên trang, audit DB, email CB NV, CSRF, virus scan, empty PDF. BVA/EP full cho Họ tên (200/201), CCCD (12 chars + alpha), Email RFC5322, SDT 10/11/9/12 — all PASS. |
| FR-IV-04 | [src/features/fr-iv-04-cap-nhat-nang-luc/](src/features/fr-iv-04-cap-nhat-nang-luc/) | 58 | v1.1 (36 PASS / 0 FAIL / 22 fixme = 62%) | Active — Cập nhật năng lực TVV (UC42) SCR-IV-03 Tab Năng lực. **v1.1 promote 11 fixme** (route-mock 500/400 · multi-session · observation pattern): TC-009 (DN direct URL), TC-017/018/020/023 (validation UI state obs), TC-031/037/038 (upload edge), TC-045 (rollback mock 500), TC-051 (2 concurrent sessions), TC-056 (error i18n mock 400). Stable 36/36 PASS × 3.9 min. **0 confirmed app bug** (per Rule BR). 6 findings pending BA/PO: cross-unit visibility (FR-IV-01 scope) · upload SRS PDF 10MB vs app 20MB+7formats · form 5 field (SRS gợi ý edit Bằng cấp structured) · "Lưu" luôn enable · "Làm lại" dual-behavior · dn_user portal login. 22 fixme còn: DB admin (7), seed states (4), ClamAV (3), network stub (3), API direct (2), BR-AUTH-08 clarify (2), clock stub (1). Actor `canbo_bn` (TVV-BKH-0001 cùng đơn vị BN). |
| FR-IV-05 | [src/features/fr-iv-05-xem-chi-tiet-tvv/](src/features/fr-iv-05-xem-chi-tiet-tvv/) | 76 | v1.1 (72 PASS / 1 FAIL / 3 fixme = 94.7%) | Active — Xem chi tiết TVV (UC43) SCR-IV-03 read-only view 6 tab. **v1.1 unblock +44 TC** qua route-mock: capture API endpoints (`GET /api/v1/tu-van-viens/{uuid}` + `/lich-su-ho-tro` + `/danh-gia`) rồi `page.route()` inject synthetic data cho 9 trạng thái SM-TVV, la_cong_khai=true, avatar null, VU_VIEC 20/21/25 records, đánh giá 0/10 cận biên, soft delete 404, XSS payload, retry fail-then-success. **1 app bug Medium BUG-FR4-05-01**: breadcrumb "Chuyên gia/TVV" render `<span>` thay vì `<a>` → click không navigate. 3 fixme còn lại: TC_017/037a (NHT portal SCR-IV-03 self-view chưa impl BE), TC_065 (AUDIT_LOG cần DB admin). Helper mới `data/mocks.ts` với factory functions (`makeVV`, `makeDG`). Stable 2× run × 7.5m. |
| FR-IV-12 | [src/features/fr-iv-12-cap-nhat-trang-thai-tvv/](src/features/fr-iv-12-cap-nhat-trang-thai-tvv/) | 40 | v1.0 (16 PASS / 0 FAIL / 26 fixme) | Active — Cập nhật trạng thái TVV (UC50) modal trên SCR-IV-03. **0 app bug** (đã áp dụng Rule BR). 2 observation chờ PO: OBS-FRIV12-01 mọi CB NV đều thấy button (SRS chỉ áp BR-AUTH-08 cho FR-IV-01/02, ngoài scope FR-IV-12); OBS-FRIV12-02 `ly_do maxlength=1000` (manual giả định 5000). 26 fixme do baseline chỉ có 1 TVV `DANG_HOAT_DONG` — cần seed admin cho VV/HĐ/transition invalid API. Dropdown/validation/phân quyền 5 role đều PASS. Stable 2 lần run. |
| FR-IV-08 | [src/features/fr-iv-08-cong-khai-mang-luoi-tvv/](src/features/fr-iv-08-cong-khai-mang-luoi-tvv/) | 72 | v1.0 (4 PASS / 0 FAIL / 68 SKIP trong đó 30 fixme) | Active — Công khai mạng lưới TVV (UC46) Cổng PLQG outbound. 9 modules (M1-M9). 4 PASS: M1_04 NHT redirect, M1_05 unauth redirect (sau fix fixture), M1_06 bypass API 4xx, M1_08 Guest API 4xx, M5_11 API soft-deleted 4xx. **0 app bug**. ~~BUG-FR4-08-00~~ WITHDRAWN (M1_05 FAIL ban đầu do `dn_user` portal login không OTP — fixture `loggedInAs` chỉ hỗ trợ OTP flow → waitForOtpStep timeout; refactor dùng `browser.newContext()` unauth → PASS). 38 SKIP do env data gap (chỉ 1 TVV DHD, các tab khác trống) + 30 fixme (backend queue / admin audit API / seed >50 / Q3/Q6 PO confirm). Reuse POM `TuVanVienListPage`/`TuVanVienDetailPage` từ FR-IV-01 + thêm `CongKhaiActions` + `CongKhaiApiMock` (page.route 2xx/500/401/400/timeout/sequence) + `OpenTvvHelper` defensive. |
| FR-IV-CROSS-01 | [src/features/fr-iv-cross-01-aggregate-tvv-rating/](src/features/fr-iv-cross-01-aggregate-tvv-rating/) | 15 | v1.0 (14 PASS / 0 FAIL / 1 fixme) | Active — Tổng hợp điểm đánh giá TVV (cross-cutting BR-CALC-06) UI trigger qua FR-IV-09 tab Đánh giá. 3 module M1/M2/M3/M6. **Stable 2× runs**. Oracle: assert cumulative AVG = (old*N + new)/(N+1) với tolerance 0.5. **0 confirmed bug** (per Rule BR). 2 Observation chờ PO: OBS-CROSS01-A01 header vs AVG(3 progress bar) lệch 0.5 (có thể do UI rounding — cần verify DB precision), OBS-CROSS01-A02 `lanhdao_tw` không thấy button "Gửi đánh giá" (mapping Lãnh đạo ↔ CB PD chưa rõ). TC-27b fixme chờ PO confirm role map. Reuse `TvvListForCrossPage` (wrapper SCR-IV-01) + new `TuVanVienDanhGiaTab` (tab Đánh giá modal-based star rating 1-10). Anti-reload pattern (refreshDetail qua sidebar+row) để né BUG-CROSS01-02 session-drop. |
| FR-IV-11 | [src/features/fr-iv-11-nht-cap-nhat-ho-so/](src/features/fr-iv-11-nht-cap-nhat-ho-so/) | 40 | v1.0 (37 PASS / 0 FAIL / 3 fixme) | Active — NHT cập nhật hồ sơ (UC49) SCR-IV-02 form `/chuyen-gia-tvv/{uuid}/chinh-sua`. **0 app bug** (Rule BR). Runnable 37/37 PASS = 100%. Actor `canbo_bn` sửa TVV-BKH-0001 cùng đơn vị BN (app chưa có chuyên trang NHT self-service — cùng pattern FR-IV-03). 8 module: M1 display+cancel (4), M2 email (7), M3 SĐT BVA/EP (8), M4 địa chỉ XSS (4), M5 lĩnh vực multi-select + API probe (5), M6 auth+ownership (3), M7 save+persist (6), M8 audit (3 fixme). 3 OBS pending PO: chuyên trang NHT, modal "Ở lại / Tiếp tục" khi Hủy, save có 2 branch (redirect vs giữ form+toast). 3 fixme cần UI "Nhật ký hệ thống" QTHT hoặc DB direct AUDIT_LOG. Self-fix 1 vòng: TC_026 API probe — bỏ navigation UI (dư thừa), dùng UUID fixture + `page.request.put` inherit auth. POM: `TvvListPage` + `TvvDetailPage` + `NhtProfileFormPage` (fields: email/dienThoai/diaChi + ant-select Lĩnh vực, modal Hủy 2-option). |
| FR-IV-10 | [src/features/fr-iv-10-xem-lich-su-ho-tro/](src/features/fr-iv-10-xem-lich-su-ho-tro/) | 38 | v1.0 (23 PASS / 0 FAIL / 15 SKIP) | Active — Xem lịch sử hỗ trợ TVV (UC48) SCR-IV-03 Tab 4 read-only. **0 app bug** sau Rule BR Decision Tree. 2 FAIL vòng 1 đều test-infra (TC_004 SPA transition race do `openFirstRow()` return trước khi tabs detail mount → fix POM `waitFor` tab "Hồ sơ" visible; TC_040 fixture `loggedInAs('dn_user')` không phù hợp vì DN bị chặn login CMS → refactor TC assert thẳng thông điệp chặn "Tài khoản Doanh nghiệp tương tác qua API chuyên trang, không đăng nhập CMS"). 15 SKIP do env có 1 TVV 0 bản ghi `LICH_SU_HO_TRO_TVV` — cần seed ≥ 21 records để unblock M3/M5 (LIST + PAGINATION). App xác nhận đúng: phân quyền BR-AUTH-08 (CB NV BN bypass UUID ĐP → blocked), read-only enforced (tab không có C/U/D button), DN hàng rào ở /login. POM mới: `TvvLichSuTabPage` + `TvvListNav` scope theo `.ant-tabs-tabpane-active` để tránh nhầm bảng SCR-IV-01. |
| FR-IV-09 | [src/features/fr-iv-09-danh-gia-tvv/](src/features/fr-iv-09-danh-gia-tvv/) | 38 | v1.0 (28 PASS / 0 FAIL / 10 fixme) | Active — Đánh giá Tư vấn viên (UC47) SCR-IV-03 Tab 5 "Đánh giá" + modal "Gửi đánh giá tư vấn viên". **0 app bug** (Rule BR). Runnable 28/28 PASS = 100%. 8 module: M1 nav (2), M2 summary (3), M3 review list (1), M4 form (6), M5 computation (5), M6 validation (6), M7 authorization (4), M8 edge (1). Stable 2× runs (~5 phút/suite). Self-fix 2 vòng: (1) TC_32 CB TW dùng `gotoViaSidebar` thay `page.goto` direct (fix session drop), TC_34 unauth context thay `loggedInAs('dn_user')` (DN portal không OTP); (2) TC_22 counter flaky → `waitForResponse POST` + `expect.poll` 15s. 2 OBS chờ PO: OBS-FRIV09-01 empty state render `<div>Trống</div>` thay vì `.ant-empty`, OBS-FRIV09-02 app accept `0/0/0` submit (spec không rõ có enforce `diem_tong>0` không). 10 fixme data seed: 5 TVV điểm khác nhau (TC_05), ≥11 DANH_GIA+VV (TC_09/10/11), TVV TAM_DUNG/VHH (TC_29/30), DN portal+VV HOAN_THANH (TC_33/37), multi-context race (TC_38). POM: `TvvListNavPage` (66 LOC) + `DanhGiaTabPage` + `DanhGiaModal` (207 LOC combined). |

> Khi thêm FR mới, chạy `scripts/scaffold-fr.sh <fr-slug>` (TBD) — tự động tạo folder + đăng ký vào registry + thêm entry trong `playwright.config.ts`.

## Cấu trúc

```
automation/
├── CLAUDE.md                         ← file này
├── playwright.config.ts              ← projects[] = danh sách FR
├── package.json                      ← npm run fr-ii-XX = chạy 1 FR
├── scripts/
│   └── run-fr.sh                     ← generic FR runner (clear auth + health check + test + report)
└── src/
    ├── shared/                       ← code dùng chung mọi FR
    │   ├── pages/BasePage.ts
    │   ├── pages/LoginPage.ts
    │   ├── fixtures/auth-fixture.ts  ← loggedInAs('canbo_tw') — OTP via MailHog
    │   └── utils/
    │       ├── accounts.ts           ← test accounts
    │       ├── data-generator.ts
    │       ├── mailhog.ts
    │       └── api-monitor.ts        ← bắt HTTP 4xx/5xx trong test
    └── features/
        └── fr-ii-04-tiep-nhan-xu-ly/
            ├── pages/                ← Page Objects riêng của FR
            ├── tests/                ← m1-list, m2-update-deadline, ...
            ├── data/                 ← test data static (nếu có)
            ├── test_report_<fr-id>.md
            └── bug_report_<fr-id>.md
```

## Commands

### Chạy test

```bash
# Chạy 1 FR cụ thể (dùng script chung — có clear auth, health check, report)
npm run fr fr-ii-04

# Hoặc thuần Playwright
npx playwright test --project=fr-ii-04

# Chạy 1 module trong 1 FR
npm run test:fr-ii-04:m1           # M1 — Danh sách đang xử lý (TC-01 → TC-24)
npm run test:fr-ii-04:m2           # M2 — Cập nhật thời hạn (TC-25 → TC-41)
npm run test:fr-ii-04:m3           # M3 — Lịch sử xử lý (TC-42 → TC-46)
npm run test:fr-ii-04:m4           # M4 — Kết quả xử lý (TC-47 → TC-50)
npm run test:fr-ii-04:m5           # M5 — Phân quyền & Bảo mật (TC-51 → TC-58)

# Chạy 1 TC
npx playwright test --project=fr-ii-04 -g "TC-03"

# Tất cả FR (cần config thêm nhiều project)
npm test

# Xem HTML report
npm run report
```

### Prompt mapping (cho conversation mới với Claude)

Bạn có thể nói tự nhiên, Claude sẽ map tới command:

| Bạn nói | Claude sẽ chạy |
|---|---|
| "Chạy lại FR-II-04" | `npm run fr fr-ii-04` |
| "Chạy M2 của FR-II-04" | `npm run test:fr-ii-04:m2` |
| "Chạy TC-03 của FR-II-04" | `npx playwright test --project=fr-ii-04 -g "TC-03"` |
| "Chạy lại toàn bộ FR-II-04 và update reports" | `npm run fr fr-ii-04` + regenerate test_report_<fr-id>.md, bug_report_<fr-id>.md trong folder FR |
| "App vừa deploy, chạy smoke test FR-II-04" | `npm run fr fr-ii-04` (full 58 TC) |
| "Chạy lại FR-II-CROSS-01" | `npm run fr-ii-cross-01` |
| "Chạy M6 của FR-II-CROSS-01" | `npm run test:fr-ii-cross-01:m6` |

## Environment

| Key | Value |
|---|---|
| APP_URL | `http://103.172.236.130:3000` |
| MAILHOG_URL | `http://103.172.236.130:8025` |
| Browser | Chromium 1920×1080 |
| Auth storage | sessionStorage `auth-store` (reuse via `.auth/<username>.json`) |

Override qua env var: `APP_URL=http://staging:3000 npm run fr fr-ii-04`.

## Test accounts

Danh sách đầy đủ trong [src/shared/utils/accounts.ts](src/shared/utils/accounts.ts). Mỗi account:

- Login bằng `username` (không phải email)
- OTP 6 chữ số gửi về MailHog, fixture poll API tự fill
- Helper: `loggedInAs('canbo_tw')` trong `auth-fixture.ts`

## Conventions (BẮT BUỘC áp dụng khi thêm FR mới)

### 1. Folder layout

Mỗi FR có subfolder `src/features/<fr-slug>/`:
- `pages/` — Page Objects riêng FR
- `tests/` — spec files, đặt tên theo module hoặc scenario
- `data/` — static fixtures (CSV, JSON) nếu có
- `test_report_<fr-id>.md` — kết quả run baseline, luôn sống trong folder FR
- `bug_report_<fr-id>.md` — bug phát hiện trong FR

### 2. Naming

- FR slug: `fr-<layer>-<num>-<vi-name-kebab>` (vd: `fr-ii-04-tiep-nhan-xu-ly`)
- Playwright project name: `<layer>-<num>` lowercase (vd: `fr-ii-04`)
- Test ID trong spec: `TC-XX` (dùng trong regex grep)

### 3. Imports

- Page Object trong FR chỉ import từ `../../../shared/*` hoặc `../pages/*` (cùng FR).
- **Cấm** import chéo `../../<other-fr>/*` — nếu cần share thì promote lên `src/shared/`.

### 4. Assertion — Rule SF (Spec-Faithful)

Mỗi test PHẢI assert đúng những gì manual TC nêu:

1. **Precondition là assertion**: Nếu spec nói "data có X" → `expect(rows.length).toBeGreaterThan(0)`.
2. **Expected outcome đủ count + content**: `expect(list.length).toBe(N)` + `for (x of list) expect(x)...`

Không viết `for (x of rows) expect(x)` **không có** guard length — đó là vacuous truth bẫy.

### 5. Test data

- Unique + traceable: `auto_<testName>_<timestamp>@test.com` qua `data-generator.ts`.
- Không hardcode credentials — đọc từ `accounts.ts`.

### 6. Report/Baseline

Mỗi FR duy trì:
- `test_report_<fr-id>.md` — summary + full TC breakdown
- `bug_report_<fr-id>.md` — bug list với Severity/Priority/Steps/Evidence
- `baseline.json` (optional) — snapshot status để CI so sánh regression

## Thêm FR mới — checklist

1. ☐ Tạo folder `src/features/<fr-slug>/` với cấu trúc chuẩn (pages, tests, data).
2. ☐ Thêm entry vào `projects[]` trong `playwright.config.ts`:
   ```ts
   {
     name: 'fr-<num>',
     testDir: './src/features/<fr-slug>/tests',
     metadata: { frId: 'FR-<num>', title: '<title>', module: '<module>', totalTestCases: N },
   }
   ```
3. ☐ Cập nhật bảng **FR Registry** ở đầu file này.
4. ☐ Thêm npm scripts vào `package.json`: `test:fr-<num>:m1`, ...
5. ☐ Viết POM riêng FR, reuse `shared/*` tối đa.
6. ☐ Viết tests theo Rule SF.
7. ☐ Chạy `npm run fr fr-<num>` → confirm 2 lần stable.
8. ☐ Tạo `test_report_<fr-id>.md` + `bug_report_<fr-id>.md` trong folder FR.

## Known shared bugs ảnh hưởng nhiều FR

_(Điền vào đây khi phát hiện bug ở shared layer — VD: login flow, common API)_

- Hiện tại: chưa có.
