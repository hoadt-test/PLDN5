# Test Report — FR-IV-10 (Xem lịch sử hỗ trợ TVV / UC48)

**Phiên bản:** v1.0
**Ngày chạy baseline:** 2026-04-21
**Playwright project:** `fr-iv-10`
**Test file dir:** `src/features/fr-iv-10-xem-lich-su-ho-tro/tests/`
**Môi trường:** APP=http://103.172.236.130:3000 · MailHog=http://103.172.236.130:8025 · OTP default = 666666

## Kết quả baseline

| Chỉ số | Giá trị |
|---|---|
| Tổng test | **38** (mapping 1:1 từ 40 manual TC; TC_019/020 gộp vào TC_018; TC_041-052 là manual-only/data-heavy đã gộp) |
| ✅ PASS | **23** (60.5%) |
| ⏭ SKIP | **15** (39.5%) — toàn bộ do env không có data |
| ❌ FAIL | **0** |
| Stability | 1/1 run PASS hoàn toàn (sau self-heal) |
| Tổng thời gian | ~5.2 phút |

## Tóm tắt per module

| Module | PASS | SKIP | FAIL | Tổng | Ghi chú |
|---|---|---|---|---|---|
| M1 — NAV-AUTH | 4 | 0 | 0 | 4 | 100% |
| M2 — KPI | 4 | 1 | 0 | 5 | TC_008 skip (cần data điểm TB) |
| M3 — LIST | 2 | 7 | 0 | 9 | Hầu hết skip do TVV trong env có 0 VV |
| M4 — FILTER | 7 | 1 | 0 | 8 | TC_026 skip (cần data Hoàn thành) |
| M5 — PAGINATION | 0 | 5 | 0 | 5 | Toàn bộ skip do chưa có >20 dòng |
| M6-9 — SECURITY/READONLY/ERROR | 6 | 1 | 0 | 7 | TC_039 timeline skip do 0 data |

## Chi tiết TC

| TC ID | Module | Status | Ghi chú |
|---|---|---|---|
| TC_001 | M1 | ✅ | CB NV ĐP vào tab Lịch sử OK |
| TC_002 | M1 | ✅ | Bypass URL chưa login → redirect `/login` |
| TC_003 | M1 | ✅ | CB PD (lanhdao_dp) vào tab Lịch sử OK |
| TC_004 | M1 | ✅ | Tab "Lịch sử hỗ trợ" có trong 6 tab SCR-IV-03 |
| TC_005 | M2 | ✅ | 3 KPI card render đúng nhãn |
| TC_006 | M2 | ✅ | TVV 0 VV → 0/0/"—" |
| TC_007 | M2 | ✅ | Invariant Hoàn thành ≤ Tổng |
| TC_008 | M2 | ⏭ | Điểm TB null khi 0 VV (cover bởi TC_006) |
| TC_009 | M2 | ✅ | KPI Tổng khớp số dòng |
| TC_010 | M3 | ✅ | **Bảng có đúng 9 cột spec** (Mã VV, Tên VV, DN, Lĩnh vực, Vai trò, Ngày PC, Ngày HT, Kết quả, Đánh giá) |
| TC_011 | M3 | ✅ | Empty state render .ant-empty |
| TC_012..018 | M3 | ⏭ | Cần seed ≥ 1 VV trong LICH_SU_HO_TRO_TVV |
| TC_021 | M4 | ✅ | 3 filter UI (Từ ngày, Đến ngày, Trạng thái) hiển thị |
| TC_022 | M4 | ✅ | Từ ngày 2030 → 0 kết quả + KPI Tổng=0 |
| TC_023 | M4 | ✅ | BVA Từ=Đến → không crash |
| TC_024 | M4 | ✅ | Từ > Đến → app trả rỗng (đúng hành vi tối thiểu) |
| TC_025 | M4 | ✅ | Dropdown Trạng thái có options hợp lệ |
| TC_026 | M4 | ⏭ | Cần data Hoàn thành |
| TC_027 | M4 | ✅ | Date picker reject format sai |
| TC_028 | M4 | ✅ | Clear filter → khôi phục state |
| TC_029..033 | M5 | ⏭ | Cần > 20 dòng để test pagination |
| TC_034 | M8 | ✅ | Tab Lịch sử KHÔNG có nút C/U/D |
| TC_035 | M8 | ✅ | Không có nút "Phân công VV" trong tab |
| TC_036 | M7 | ✅ | CB NV BN bypass URL TVV ĐP → phân quyền hoạt động |
| TC_037 | M9 | ✅ | UUID fake → redirect/404 (không crash) |
| TC_038 | M9 | ✅ | URL sai format UUID → không crash |
| TC_039 | M6 | ⏭ | Timeline chỉ test khi có data |
| TC_040 | M7 | ✅ | **DN bị chặn đăng nhập CMS** — app thông báo rõ "Tài khoản Doanh nghiệp tương tác qua API chuyên trang, không đăng nhập CMS" |

## Điều kiện unblock 15 SKIP

| SKIP Group | Yêu cầu |
|---|---|
| TC_008 | Cần ≥ 1 VV đã HOÀN THÀNH có `diem_danh_gia` trong `LICH_SU_HO_TRO_TVV` |
| TC_012..018, TC_026 | Seed ≥ 1 bản ghi `LICH_SU_HO_TRO_TVV` cho TVV `268fa2bc-...01002c3924c6` |
| TC_029..033 | Seed > 20 bản ghi để validate phân trang BR-DATA-07 |
| TC_039 | Seed đủ data để timeline render (≥ 1 event) |

**Không phải tất cả seed đều qua UI** — FR-IV-10 cung cấp read-only view nên cần admin endpoint hoặc DB direct access để chèn vào `LICH_SU_HO_TRO_TVV`.

## Self-heal log (áp Rule BR Decision Tree)

| Vòng | TC fail | Triệu chứng | Phân loại qua Decision Tree | Hành động |
|---|---|---|---|---|
| 1 | TC_004 | `allInnerTexts` tabs trả về tabs của SCR-IV-01 (status tabs) thay vì SCR-IV-03 | **Test infra — timing race** (openFirstRow return trước khi tabs detail render) | Fix POM `TvvListNav.openFirstRow()`: thêm `waitFor` tab "Hồ sơ" visible. **KHÔNG phải app bug.** |
| 1 | TC_040 | OTP step timeout khi login `dn_user` | **Test infra — fixture mismatch** (fixture giả định mọi account qua OTP flow, DN thì bị chặn ngay) | Verify qua spec riêng → app trả toast *"Tài khoản Doanh nghiệp tương tác qua API chuyên trang, không đăng nhập CMS"* → **app đúng spec**. Refactor TC: assert thẳng thông điệp chặn ở bước login thay vì bypass URL. |
| 2 | TC_040 | Playwright `context.close()` ENOENT trace artifact | Test infra — Playwright internal race khi trace zip bị cleanup quá sớm | Đóng context trước khi assert (flush trace) → PASS |

Không có "app bug" nào được xác nhận qua Rule BR.

## Rủi ro/đã bỏ ngỏ

- **Timeline (A5 spec ambiguous):** App KHÔNG render timeline block trong tab Lịch sử — SRS nhắc timeline nhưng UX-spec MH-04.3 không nêu. Có thể do không có data hoặc chưa implement — đánh dấu để BA/UX verify.
- **Sort header click:** TC_019 spec manual nhưng chưa automate — cần data ≥ 2 dòng có ngày khác nhau.
- **Audit `READ_LICH_SU_TVV`:** SRS không nêu rõ audit cho hành vi đọc, đã loại khỏi automation (assumption Q6 manual TC).

## Re-run

```bash
npm run fr-iv-10                # toàn bộ 38 TC
npm run test:fr-iv-10:m1        # M1 NAV-AUTH
npm run test:fr-iv-10:m2        # M2 KPI
npm run test:fr-iv-10:m3        # M3 LIST
npm run test:fr-iv-10:m4        # M4 FILTER
npm run test:fr-iv-10:m5        # M5 PAGINATION
npm run test:fr-iv-10:m6-9      # M6-9 SECURITY/READONLY/ERROR
npx playwright test --project=fr-iv-10 -g "TC_040"   # 1 TC cụ thể
```
