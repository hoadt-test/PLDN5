# FR-II-04 Automation — Quản lý thông tin tiếp nhận xử lý

Automation test suite cho **FR-II-04 (UC13)** của Hệ thống Hỗ trợ Pháp lý Doanh nghiệp.

## Tech stack

| | |
|---|---|
| Framework | Playwright |
| Ngôn ngữ | TypeScript |
| Runner | `@playwright/test` |
| Reporter | Playwright HTML Reporter + list |
| Browser | Chromium (viewport 1920×1080) |

## Cấu trúc

```
src/
  fixtures/
    auth-fixture.ts         # loggedInAs(accountKey) — login qua OTP MailHog, cache sessionStorage
  pages/                    # Page Object Model
    BasePage.ts
    LoginPage.ts
    HoiDapListPage.ts
    HoiDapDetailPage.ts
    UpdateDeadlineModal.ts
  tests/
    m1-list.spec.ts         # TC-01 → TC-24
    m2-update-deadline.spec.ts   # TC-25 → TC-41
    m3-history.spec.ts      # TC-42 → TC-46
    m4-processing-info.spec.ts   # TC-47 → TC-50
    m5-security.spec.ts     # TC-51 → TC-58
  utils/
    accounts.ts             # Danh sách tài khoản test (username/email/role/đơn vị)
    data-generator.ts       # Unique + traceable test data
    mailhog.ts              # Clear/fetch OTP từ MailHog API
```

## Cài đặt

```bash
npm install
npx playwright install chromium
```

## Chạy tests

```bash
# Toàn bộ 58 TCs
npm test

# Từng module
npm run test:m1   # Danh sách đang xử lý (24 TC)
npm run test:m2   # Cập nhật thời hạn (17 TC)
npm run test:m3   # Xem lịch sử (5 TC)
npm run test:m4   # Kết quả xử lý (4 TC)
npm run test:m5   # Phân quyền & Bảo mật (8 TC)

# Xem HTML report
npm run report
```

## Môi trường

| Thuộc tính | Giá trị |
|---|---|
| APP_URL | `http://103.172.236.130:3000` |
| MAILHOG_URL | `http://103.172.236.130:8025` |

Có thể override qua environment variable `APP_URL`, `MAILHOG_URL`.

## Kết quả hiện tại (baseline)

| Metric | Count |
|---|---|
| Passed | 32 |
| Skipped | 23 (precondition không đủ: thiếu data DANG_XU_LY/SLA badges/>20 records/...) |
| Failed | 3 (app-bug-per-spec, giữ assertion để trace) |
| Tổng | 58 TC |

### Failures là app-bug-per-spec (FAIL hợp lệ)

- **TC-09**: Spec mong 12 cột (Mã hỏi đáp, Nội dung, Lĩnh vực, …). App có 9 cột với tên khác (Mã HD, Tiêu đề / Nội dung, Lĩnh vực PL, Người gửi, Kênh, Trạng thái, SLA / Thời hạn, Ngày tạo, Hành động).
- **TC-16**: Click header "Mã HD" lần 2 không đảo chiều sort; app không toggle.
- **TC-25**: Nút "Cập nhật thời hạn" không hiển thị cho `canbo_tw` xem bản ghi TIEP_NHAN thuộc Cục BTTP. Nguyên nhân có thể do tài khoản `canbo_tw` trong DB có `capDonVi=DP` (không phải TW như tên gợi ý), nên không "cùng đơn vị" với bản ghi.

### Skips là precondition không đủ data

Các TC sau skip do môi trường test hiện tại thiếu data phù hợp:

- TC-13, TC-14: cần > 20 bản ghi để verify pagination mặc định
- TC-18, TC-19: cần bản ghi có SLA SAP_HET (vàng) / QUA_HAN (đỏ)
- TC-26, TC-30–37, TC-44: cần bản ghi trạng thái DANG_XU_LY để hiện modal Cập nhật thời hạn
- TC-39, TC-40, TC-41, TC-58: yêu cầu setup đa context hoặc chờ thời gian dài (30 phút)

## Nguyên tắc đã áp dụng

- **DOM recon thật**: Dùng Playwright headless mở browser thật, inspect DOM lấy locators chính xác trước khi sinh POM. Không đoán selector.
- **POM phân tách rõ**: Page object chứa locators + action methods. Test file chỉ gọi methods, không truy cập DOM trực tiếp.
- **Smart waits**: Chỉ dùng `waitForLoadState`, `expect(locator).toBeVisible`, `waitForURL`. Không dùng `waitForTimeout` (ngoài vài chỗ buffer ngắn sau đóng modal/dropdown).
- **Unique data**: `auto_<testName>_<timestamp>@test.com` qua `data-generator.ts`.
- **OTP tự động**: Fixture login tự clear MailHog, poll API lấy OTP 6-digit, fill vào 6 input riêng (app auto-submit khi đủ 6 ký tự).
- **Session cache**: Sau login, lưu `storageState` vào `.auth/<username>.json` để skip OTP ở lần chạy tiếp theo (trong cùng session).
- **Non-fixed assertions on app bugs**: Tests FAIL do app bug được **giữ nguyên assertion** theo spec để trace về regression.
