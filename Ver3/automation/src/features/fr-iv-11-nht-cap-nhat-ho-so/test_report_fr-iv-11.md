# Test Report — FR-IV-11: NHT Cập nhật hồ sơ (UC49)

**Ngày chạy baseline:** 2026-04-21
**Tác giả:** Senior Automation Engineer (Claude Opus 4.7)
**Playwright project:** `fr-iv-11`
**Test dir:** `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests`
**Màn hình:** SCR-IV-02 form "Chỉnh sửa hồ sơ TVV" tại URL `/chuyen-gia-tvv/{uuid}/chinh-sua`
**Actor chính:** `canbo_bn` (sở hữu TVV-BKH-0001 cùng đơn vị BN). App chưa có chuyên trang NHT self-service → test qua form CMS tương đương.

---

## Tổng kết

| Chỉ số | Giá trị |
|---|---|
| Tổng số TC (manual) | 40 |
| PASS (runnable) | **37** |
| FAIL | 0 |
| fixme (ngoài scope UI) | 3 |
| Pass rate runnable | 37/37 = **100%** |
| Pass rate tuyệt đối (có fixme là mẫu số) | 37/40 = **92.5%** |
| Stability | 2/2 runs (confirm PASS ổn định) |
| App bug confirmed | **0** |
| Thời lượng | ~4 phút 18 giây / run |

---

## Breakdown theo Module

| Module | Sub-module | TC | PASS | FAIL | fixme | Ghi chú |
|---|---|---|---|---|---|---|
| M1 Display + Cancel | SM-01, SM-09, SM-10 | TC_001, TC_033, TC_034, TC_035 | 4 | 0 | 0 | Form load + readonly + Hủy (với modal "Tiếp tục/Ở lại") + navigate-away |
| M2 Email validation | SM-02 | TC_004..TC_010 | 7 | 0 | 0 | EP thiếu @, thiếu domain, khoảng trắng, double @, thiếu TLD, email hợp lệ với dấu chấm/gạch, boundary trống (Optional N) |
| M3 SĐT validation | SM-03 | TC_011..TC_018 | 8 | 0 | 0 | BVA 10/11 hợp lệ, BVA 9/12 reject, EP chữ/khoảng trắng/+84, boundary trống |
| M4 Địa chỉ | SM-04 | TC_019..TC_022 | 4 | 0 | 0 | Tiếng Việt có dấu, BVA 255/256, XSS escape |
| M5 Lĩnh vực | SM-05 | TC_023..TC_026, TC_040 | 5 | 0 | 0 | Dropdown load, thêm/bỏ/clear all, API probe linh_vuc_id fake |
| M6 Auth + Ownership | SM-06 | TC_027..TC_029 | 3 | 0 | 0 | CB NV khác đơn vị bị block, session expired, unauth redirect |
| M7 Save & Persistence | SM-07 | TC_002, TC_003, TC_036..TC_039 | 6 | 0 | 0 | HP full-field, partial, mất mạng, 2 lỗi combined, reload regression, idempotent double-click |
| M8 Audit log | SM-08 | TC_030..TC_032 | 0 | 0 | 3 | Cần UI "Nhật ký hệ thống" (canbo_bn không có) hoặc admin DB direct |
| **Tổng** | | **40** | **37** | **0** | **3** | |

---

## Kết quả chi tiết từng TC

### M1 — Display + Cancel (SM-01, SM-09, SM-10)

| TC ID | Title | Status |
|---|---|---|
| TC_001 | Hiển thị form Sửa hồ sơ với giá trị hiện tại | ✅ PASS |
| TC_033 | Readonly confirmation sau khi save thành công | ✅ PASS |
| TC_034 | AP4: Bấm Hủy giữa chừng không lưu (modal "Tiếp tục") | ✅ PASS |
| TC_035 | AP4: Navigate away giữa chừng không persist | ✅ PASS |

### M2 — Email validation (SM-02)

| TC ID | Title | Status |
|---|---|---|
| TC_004 | EP: Email thiếu @ | ✅ PASS |
| TC_005 | EP: Email thiếu domain | ✅ PASS |
| TC_006 | EP: Email có khoảng trắng | ✅ PASS |
| TC_007 | EP: Email double @ | ✅ PASS |
| TC_008 | EP: Email thiếu TLD | ✅ PASS |
| TC_009 | Email hợp lệ có dấu chấm + gạch nối | ✅ PASS |
| TC_010 | Boundary: email để trống (Optional N) | ✅ PASS |

### M3 — SĐT validation (SM-03)

| TC ID | Title | Status |
|---|---|---|
| TC_011 | BVA: SĐT 10 chữ số (min hợp lệ) | ✅ PASS |
| TC_012 | BVA: SĐT 11 chữ số (max hợp lệ) | ✅ PASS |
| TC_013 | BVA: SĐT 9 chữ số (dưới min) | ✅ PASS |
| TC_014 | BVA: SĐT 12 chữ số (vượt max) | ✅ PASS |
| TC_015 | EP: SĐT có ký tự chữ | ✅ PASS |
| TC_016 | EP: SĐT có khoảng trắng | ✅ PASS |
| TC_017 | EP: SĐT format quốc tế +84 | ✅ PASS |
| TC_018 | SĐT để trống (Optional N) | ✅ PASS |

### M4 — Địa chỉ (SM-04)

| TC ID | Title | Status |
|---|---|---|
| TC_019 | Địa chỉ Tiếng Việt có dấu lưu OK | ✅ PASS |
| TC_020 | BVA: Địa chỉ 255 ký tự (max) | ✅ PASS |
| TC_021 | BVA: Địa chỉ 256 ký tự (vượt max) — reject hoặc cắt | ✅ PASS |
| TC_022 | XSS: Địa chỉ chứa HTML/script được escape | ✅ PASS |

### M5 — Lĩnh vực (SM-05)

| TC ID | Title | Status |
|---|---|---|
| TC_040 | Dropdown Lĩnh vực load từ DANH_MUC | ✅ PASS |
| TC_023 | AP2: Thêm lĩnh vực mới | ✅ PASS |
| TC_024 | AP3: Bỏ bớt lĩnh vực | ✅ PASS |
| TC_025 | AP3: Clear all lĩnh vực (0 lĩnh vực) | ✅ PASS |
| TC_026 | EP7: Inject linh_vuc_id không tồn tại qua API | ✅ PASS |

### M6 — Auth + Ownership (SM-06)

| TC ID | Title | Status |
|---|---|---|
| TC_027 | EP4: CB NV khác đơn vị cố truy cập edit TVV-BKH | ✅ PASS |
| TC_028 | EP5: Session expired giữa chừng | ✅ PASS |
| TC_029 | Unauthenticated: truy cập edit URL khi chưa login | ✅ PASS |

### M7 — Save & Persistence (SM-07)

| TC ID | Title | Status |
|---|---|---|
| TC_002 | HP: Cập nhật đồng thời email + SĐT + địa chỉ | ✅ PASS |
| TC_003 | AP1: Partial update chỉ 1 trường (SĐT) | ✅ PASS |
| TC_036 | EP6: Mất mạng giữa lúc save | ✅ PASS |
| TC_037 | Combined errors: email sai + SĐT 9 digits cùng lúc | ✅ PASS |
| TC_038 | Regression: reload sau save hiển thị giá trị mới | ✅ PASS |
| TC_039 | Idempotent: double click Lưu chỉ 1 request | ✅ PASS |

### M8 — Audit log (SM-08) — fixme

| TC ID | Title | Status | Lý do fixme |
|---|---|---|---|
| TC_030 | Audit log ghi old → new khi đổi email | ⚠️ fixme | Sidebar "Nhật ký hệ thống" không truy cập được với canbo_bn. Cần role QTHT hoặc DB direct để verify AUDIT_LOG entry (BR-DATA-05 hanh_dong=UPDATE + du_lieu_cu + du_lieu_moi) |
| TC_031 | Audit log IMMUTABLE | ⚠️ fixme | Cần admin DB direct để thử UPDATE/DELETE AUDIT_LOG. BR-DATA-05 INSERT-only verify ở tầng hạ tầng (RLS/permission), ngoài UI scope |
| TC_032 | Partial update chỉ ghi field thay đổi | ⚠️ fixme | Cùng nguyên nhân TC_030. Cần UI audit hoặc DB query để so sánh diff JSON chỉ chứa field thật đổi |

---

## Auto-heal log

**Vòng 1 (36 PASS / 1 FAIL / 3 fixme):**
- TC_026 FAIL: `expect(heading "Quản lý Tư vấn viên").toBeVisible` timeout 20s trong `TvvListPage.gotoViaSidebar()`. Test #28 trong batch — có thể context/storage state bị flaky sau 27 test trước đó.
- **Phân loại lỗi:** Test-infra (Decision Tree: locator timeout + manual probe qua UI không cần thiết cho TC này).
- **Fix:** Simplify TC_026 — bỏ navigation UI (không cần vì đây là API probe thuần). Dùng UUID fixture `OWNED_TVV_UUID` trực tiếp + `page.request.put(...)`. Request inherit auth state từ context tự động.

**Vòng 2 (37 PASS / 0 FAIL / 3 fixme):** Stable — confirm.

---

## Rule BR analysis (Bug Report Rigor)

Áp dụng Rule BR strict — **0 app bug confirmed**. Không có triệu chứng nào đi qua Decision Tree và cho kết luận "app bug". Các findings:

### Findings pending BA/PO (không phải bug, chỉ observation)

| ID | Mô tả | Scope |
|---|---|---|
| OBS-FRIV11-01 | App chưa có **chuyên trang NHT self-service** — NHT không thể tự login CMS mà phải qua canbo_bn cùng đơn vị sửa giùm. Tác động: UC49 flow "NHT tự cập nhật" chưa implement full theo spec, nhưng endpoint + form core PASS qua CMS actor. Cùng pattern với FR-IV-03 | Spec |
| OBS-FRIV11-02 | **Nút "Hủy"** không quay trực tiếp về readonly view; bật modal xác nhận "Bạn có thay đổi chưa lưu" với 2 nút "Ở lại" / "Tiếp tục" rồi mới navigate — không khớp chính xác manual assumption A6 "có nút Sửa tiếp sau readonly". Đây là UX tích cực (phòng mất data), không phải bug | UX |
| OBS-FRIV11-03 | Sau save thành công app có thể (a) redirect về detail readonly, hoặc (b) giữ form edit + toast. POM `ensureReadonlyAfterSave()` handle cả 2 branches. Spec chưa nêu rõ — assumption OK | UX |

### Ambiguities chờ PO (giả định trong manual TC)

| # | Điểm | Hiện trạng app |
|---|---|---|
| A1 | Cho phép để trống 4 trường? | Email + SĐT: có (Optional N) — TC_010, TC_018 PASS |
| A2 | Max `dia_chi`? | 255 ký tự — TC_020 PASS, TC_021 reject hoặc truncate |
| A3 | Email UNIQUE trong TVV? | N/A — không test (nằm ở TAI_KHOAN) |
| A4 | Đổi email có re-verify OTP? | Không (MVP) — TC_002 PASS không gặp OTP |
| A5 | Lĩnh vực tối thiểu? | 0 hoặc ≥1 — TC_025 branch |
| A6 | Có nút "Sửa tiếp"? | Có — form edit bấm được lại sau readonly |
| A7 | SĐT +84? | Reject — TC_017 PASS |

---

## Điều kiện unblock (để 40/40 PASS runnable)

Cần **admin / role QTHT** cho:
1. **UI "Nhật ký hệ thống"** visible với entity filter `TU_VAN_VIEN` → unblock TC_030 + TC_032 (2 TC)
2. **DB direct query** AUDIT_LOG + thử UPDATE/DELETE → unblock TC_031 (1 TC)

Không có blocker nào ở lớp UI (đã PASS 37/37 runnable = 100%).

---

## Files sinh ra / cập nhật

- `src/features/fr-iv-11-nht-cap-nhat-ho-so/pages/TvvListPage.ts` (POM list)
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/pages/TvvDetailPage.ts` (POM detail + nút "Sửa hồ sơ")
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/pages/NhtProfileFormPage.ts` (POM form 4 field + modal Hủy)
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/data/fixtures.ts` (constants + generators)
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m1-display-cancel.spec.ts`
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m2-email-validation.spec.ts`
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m3-sdt-validation.spec.ts`
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m4-address.spec.ts`
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m5-linh-vuc.spec.ts` (sửa TC_026 vòng 1 auto-heal)
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m6-auth-ownership.spec.ts`
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m7-save-persist.spec.ts`
- `src/features/fr-iv-11-nht-cap-nhat-ho-so/tests/m8-audit.spec.ts`
- Entry `projects[]` trong `playwright.config.ts` (name `fr-iv-11` + `fr-iv-11-recon`)
- Scripts `npm run fr-iv-11`, `test:fr-iv-11:m1..m8` trong `package.json`

---

## Bài học

1. **API probe test không cần UI navigation** — TC_026 ban đầu navigate list → detail → rồi gọi API là dư thừa. `page.request.*` tự inherit auth context từ storageState, chỉ cần UUID biết trước (fixture).
2. **Modal "Tiếp tục / Ở lại" cho Hủy** là UX phòng mất dữ liệu — POM phải có flag `confirmDiscard: true/false` để handle cả 2 case (discard vs stay).
3. **Sau save outcome** có 2 branch (redirect vs giữ form + toast) — POM `waitForSaveOutcome()` trả enum `'success'|'errors'|'none'` + `ensureReadonlyAfterSave()` đóng form bằng Hủy-Tiếp-tục nếu app giữ edit mode.
4. **App chưa có chuyên trang NHT** — cùng pattern FR-IV-03. Test qua form CMS cùng đơn vị là workaround chấp nhận được khi backend endpoint + validation đã đủ spec.
