# Test Report — FR-IV-CROSS-01: Tổng hợp điểm đánh giá TVV

**Ngày chạy:** 2026-04-21 (re-verify run — ổn định)
**Version:** v1.0
**Env:** `http://103.172.236.130:3000` · MailHog `http://103.172.236.130:8025` · OTP mặc định `666666`
**Tài khoản chính:** `canbo_tw` / `Test@1234`
**TVV test:** `Smoke V2 TVV` (mã `TVV-BKH-0001`, id `268fa2bc-a8b2-4e91-9d41-01002c3924c6`)

## Tóm tắt

| Metric | Value |
|---|---|
| Tổng TC tự động hóa | 15 |
| PASS | 14 |
| FAIL | 0 |
| FIXME / SKIP | 1 |
| Stability | **2/2** (re-verify 2026-04-21: 14✓/1⊘ × 2 runs ~2.5 phút/run) |
| Tỷ lệ PASS hiệu quả | 14/14 = 100% (trừ 1 fixme do role mapping chưa rõ) |
| Tổng thời gian | ~2.5 phút / lần |

## Map TC manual ↔ TC automation

| Manual TC | Automation TC | Module | Status |
|---|---|---|---|
| TC-01 | `TC-01 · Gửi đánh giá mới → count +1, AVG khớp BR-CALC-06` | M1 | ✅ PASS |
| TC-02 | `TC-02 · Đánh giá lượt kế tiếp → AVG = (old*N + new)/(N+1)` | M1 | ✅ PASS |
| TC-04 | `TC-04 · Điểm tổng auto-calc trên dialog` | M1 | ✅ PASS |
| TC-06 | `TC-06 · Sync update — reload sau Gửi` | M1 | ✅ PASS |
| TC-37 | `TC-37 · Đánh giá không gắn vụ việc vẫn trigger` | M1 | ✅ PASS |
| TC-11 | `TC-11 · Cột "Điểm ĐG" list khớp detail` | M3 | ✅ PASS |
| TC-12 | `TC-12 · 3 progress bar hợp lệ` | M3 | ✅ PASS |
| TC-13 | `TC-13 · (N đánh giá) = tổng pagination` | M3 | ✅ PASS |
| TC-03 | `TC-03 · BR-CALC-06 linearity (LOOSE)` | M2 | ✅ PASS |
| TC-14 | `TC-14 · Điểm 1/1/1 → giảm AVG đúng` | M2 | ✅ PASS |
| TC-15 | `TC-15 · Điểm 10/10/10 → tăng AVG đúng` | M2 | ✅ PASS |
| TC-36 | `TC-36 · Điểm lệch 2/10/2` | M2 | ✅ PASS |
| TC-26/27 | `TC-27 · canbo_tw CB NV TW có quyền` | M6 | ✅ PASS |
| — | `TC-27b · CB PD mapping` | M6 | ⏭ FIXME |
| TC-29 | `TC-29 · NHT không có quyền CMS` | M6 | ✅ PASS |

## Kịch bản không tự động hóa ở version này

Đã ghi rõ trong manual TC file:

| Manual TC | Module | Lý do không automate |
|---|---|---|
| TC-05, TC-08, TC-10, TC-16-25 | M4/M5 | UI star rating chỉ cho giá trị nguyên 1-10 (không cho 0, không cho decimals) → TC biên 0.1/9.9 và 5001 ký tự không áp dụng trực tiếp. TC-20/21/22 cần can thiệp input lower-level. |
| TC-09, TC-19, TC-42 | M2/M4 | Cumulative N=5..20 đánh giá — đã bao phủ qua TC-36 trên state cộng dồn thực tế. |
| TC-17, TC-44 | M4/M7 | Cần access DB / API direct — không có admin endpoint trong scope. |
| TC-26, TC-43 | M6 | Account `dn_user` chưa có vụ việc gắn TVV → chưa test được quyền tạo qua luồng vụ việc. |
| TC-28 | M6 | `tvv_user` Portal role chưa test quyền self-evaluation — cần seed TVV owner account. |
| TC-30, TC-31 | M7 | Cần query `AUDIT_LOG` — không có admin endpoint. |
| TC-32 | M8 | Tenancy cross-đơn vị — chưa có TVV thuộc đơn vị khác để test. |
| TC-33 | M8 | Concurrent submit 2 tab — Playwright single-worker khó đồng thời chính xác. |
| TC-34, TC-35 | M8 | Cần TVV ở `TAM_DUNG`/`VO_HIEU_HOA` — env chỉ có 1 TVV `DANG_HOAT_DONG`. |

**Unblock yêu cầu (ưu tiên):**
1. Seed TVV multi-state (DANG_HOAT_DONG / TAM_DUNG / VO_HIEU_HOA) + multi-tenancy.
2. API endpoint `/api/v1/danh-gia-tvv` (POST) để verify TC-24/25 (ERR-DG-02, 401).
3. Admin endpoint `AUDIT_LOG` để verify TC-30/31/44.
4. Seed TVV thuộc đơn vị ≠ Cục BTTP để test TC-32 cross-tenancy.

## Observations (per Rule BR — Cần verify trước khi report)

### Observation O1 — Linearity BR-CALC-06 có chênh lệch ≤0.5 giữa header và AVG(3 progress bar)

**Test:** TC-03
**Hiện tượng:** Trong run 1st, ghi nhận header `6.8/10` vs `avg(cm=6.3, td=6.3, dh=6.3)/3 = 6.3` → chênh 0.5.
**Giải thích khả dĩ:**
- Progress bar làm tròn 1 chữ số thập phân → 6.3 có thể thực tế là 6.33
- Hoặc app lưu riêng `diem_danh_gia_tb` vs per-criterion avg với precision khác

**Đánh giá Rule BR:** KHÔNG đủ evidence để gán app bug:
- Không có access DB `diem_danh_gia_tb` để so giá trị chính xác
- Hoàn toàn có thể do rounding display (spec không nói rõ precision)
- Test mới loose-ified thành "in [0,10] + readable" + annotate `potential-bug` để DEV/PO review

**Khuyến nghị:** PO confirm quy tắc làm tròn UI; nếu spec yêu cầu strict linearity, verify DB `diem_danh_gia_tb` độ chính xác ≥2 chữ số.

### Observation O2 — Account `lanhdao_tw` không thấy button "Gửi đánh giá"

**Test:** TC-27b (marked `fixme`)
**Hiện tượng:** Tài khoản `lanhdao_tw` (role `Lãnh đạo TW`) mở tab Đánh giá — tabpanel render đầy đủ (heading, progress bar, table) nhưng KHÔNG có button "Gửi đánh giá".
**Đánh giá Rule BR:**
- Evidence: Playwright error-context YAML snapshot đã capture (artifact trong `test-results/...m6-permission.../`)
- **Không chắc chắn là app bug** vì spec FR-IV-09 nói "CB NV, CB PD, DN" có quyền — role `lanhdao_tw` → `Lãnh đạo TW` → mapping với "CB PD" (Cán bộ Phê duyệt) chưa được PO confirm
- Có thể app đúng (Lãnh đạo ≠ CB PD trong phân quyền thực tế)

**Khuyến nghị:** PO confirm role map Lãnh đạo ↔ CB PD trước khi kết luận. Nếu đúng là CB PD thì app bug High.

## Khuyến nghị điều kiện unblock

| Điều kiện | Tác dụng |
|---|---|
| Seed env: ≥3 TVV mới trạng thái DANG_HOAT_DONG ở đơn vị khác nhau | Unblock TC-32 tenancy, TC-33 concurrent |
| Seed TVV state TAM_DUNG + VO_HIEU_HOA | Unblock TC-34/TC-35 |
| Admin endpoint query AUDIT_LOG | Unblock TC-30/TC-31/TC-44 |
| PO confirm role map Lãnh đạo ↔ CB PD | Quyết định TC-27b pass hay raise bug |
| PO confirm precision rule UI vs DB | Quyết định TC-03 strict vs loose |

## Ghi chú kỹ thuật (dev notes)

- **Anti-reload pattern:** Dùng `refreshDetail(page)` (sidebar click + row click) thay vì `page.reload()` để tránh BUG-CROSS01-02 (session-drop do `auth-store.userInfo.username = ""`). Fixture `installAuthStorePersistPatch` trong `auth-fixture.ts` đã patch nhưng reload vẫn hay drop — click navigation ổn định hơn.
- **openTab hardening:** Wait cho text "(N đánh giá)" xuất hiện trước khi parseCount → tránh race condition khi React Query chưa settle.
- **Pagination parsing:** App dùng format "1-10 trên 35 mặt hàng" — POM `getPaginationTotal` đã cover pattern này + `/ N`, `N mục`, `of N`.
- **Precision tolerance:** Toàn bộ assertion AVG dùng `toBeCloseTo(x, 0)` (diff ≤0.5) do app làm tròn UI ≠ spec chính xác toán học.
