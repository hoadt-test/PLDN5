/**
 * M1 — Truy cập & Phân quyền màn "Cấu hình phân công"
 * URL: /quan-tri/cau-hinh-phan-cong
 *
 * Coverage: M1_001 (QTHT), M1_002 (CB NV), M1_003 (chưa đăng nhập), M1_004 (role Doanh nghiệp)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhPhanCongPage } from '../pages/CauHinhPhanCongPage';

test.describe('FR-II-NEW-01 / M1 — Access & Authorization', () => {
  test('TC-M1-001: QTHT TW truy cập được màn Cấu hình phân công', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);

    await cfg.goto(account);

    expect(page.url()).toContain('/quan-tri/cau-hinh-phan-cong');
    await expect(cfg.pageTitle).toHaveText(/cấu hình phân công/i);
    await expect(cfg.addButton).toBeVisible();
    await expect(cfg.addButton).toBeEnabled();

    const headers = await page.locator('.ant-table-thead th').allInnerTexts();
    const expected = ['Lĩnh vực', 'Người xử lý', 'Ưu tiên', 'Trạng thái', 'Hành động'];
    expect(headers.map((h) => h.trim())).toEqual(expect.arrayContaining(expected));
  });

  test('TC-M1-002: Cán bộ TW (role không phải QTHT) — kiểm tra quyền truy cập', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');

    await page.goto('/quan-tri/cau-hinh-phan-cong');
    await page.waitForLoadState('networkidle').catch(() => {});

    const currentUrl = page.url();
    const redirected = /\/login|\/auth|\/403|\/khong-co-quyen/.test(currentUrl);
    const hasAddBtn = (await page.locator('button').filter({ hasText: /^Thêm cấu hình$/ }).count()) > 0;
    const hasTitle = (await page.locator('h4').filter({ hasText: /cấu hình phân công/i }).count()) > 0;

    // Rule SF: cán bộ không phải QTHT KHÔNG được quyền admin → redirect hoặc 403
    // Nếu được phép xem (read-only) thì title hiện nhưng không có nút Thêm — cũng OK
    const accessDenied = redirected || (!hasTitle && !hasAddBtn);
    expect(accessDenied, `Non-admin truy cập ${currentUrl} mà KHÔNG bị chặn — bảo mật có vấn đề`).toBe(true);
  });

  test('TC-M1-003: User chưa đăng nhập truy cập trực tiếp URL → redirect /login', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();
    await page.goto('/quan-tri/cau-hinh-phan-cong');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(1500);

    expect(page.url()).toMatch(/\/login|\/auth/);
    await expect(page.locator('input[placeholder*="tên đăng nhập" i]')).toBeVisible();
    await ctx.close();
  });

  test('TC-M1-004: Doanh nghiệp (dn_user) truy cập URL admin → bị chặn', async ({ browser }) => {
    // dn_user không có trong ACCOUNTS fixture → thử đăng nhập thủ công bằng CSV credentials
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();

    await page.goto('/login');
    await page.locator('input[placeholder*="tên đăng nhập" i]').fill('dn_user');
    await page.locator('input[type="password"]').fill('Test@1234');
    await page.locator('button[type="submit"]:has-text("Đăng nhập")').click();

    // Nếu OTP bước xuất hiện, fill 666666
    const otpInputs = page.locator('input[class*="otpInput"]');
    if (await otpInputs.first().isVisible({ timeout: 10_000 }).catch(() => false)) {
      const count = await otpInputs.count();
      const otp = '666666';
      if (count > 1) {
        for (let i = 0; i < Math.min(count, otp.length); i++) await otpInputs.nth(i).fill(otp[i]);
      } else {
        await otpInputs.first().fill(otp);
      }
      await page.waitForURL((u) => !u.pathname.startsWith('/login') && !u.pathname.startsWith('/auth'), { timeout: 30_000 }).catch(() => {});
    }

    const loginOk = !/\/login|\/auth/.test(page.url());
    test.skip(!loginOk, 'Tài khoản dn_user không đăng nhập được → bỏ qua test này');

    await page.goto('/quan-tri/cau-hinh-phan-cong');
    await page.waitForLoadState('networkidle').catch(() => {});
    const finalUrl = page.url();
    const blocked = /\/login|\/auth|\/403|\/khong-co-quyen/.test(finalUrl) || (await page.locator('h4').filter({ hasText: /cấu hình phân công/i }).count()) === 0;
    expect(blocked, `dn_user truy cập ${finalUrl} mà không bị chặn`).toBe(true);
    await ctx.close();
  });
});
