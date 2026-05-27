import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvLichSuTabPage } from '../pages/TvvLichSuTabPage';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { ACCOUNTS } from '../../../shared/utils/accounts';

/**
 * Verify 2 fail TCs — apply Rule BR Decision Tree.
 */

test.describe('Verify FR-IV-10 failures', () => {
  test.setTimeout(180_000);

  // TC_004 root cause: tabs race?
  test('R1 — TC_004 tabs listing — check timing', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    await nav.gotoViaSidebar();
    const rows = await nav.getRowCount();
    test.skip(rows === 0, 'Env: no TVV');
    await nav.openFirstRow();
    const tab = new TvvLichSuTabPage(page);

    // Before wait
    console.log('\n[immediately after openFirstRow]');
    console.log('  tabs.count =', await tab.tabs.count());
    console.log('  tabLichSu.count =', await tab.tabLichSu.count());
    const texts1 = await tab.tabs.allInnerTexts();
    console.log('  allInnerTexts =', JSON.stringify(texts1));

    // Wait for tab to be attached
    await tab.tabLichSu.waitFor({ state: 'attached', timeout: 15_000 }).catch((e) => console.log('waitFor failed:', e.message));
    console.log('\n[after tabLichSu waitFor attached]');
    const texts2 = await tab.tabs.allInnerTexts();
    console.log('  allInnerTexts =', JSON.stringify(texts2));
    console.log('  tabLichSu.isVisible =', await tab.tabLichSu.isVisible());

    // Reliable assertion
    expect(await tab.tabLichSu.count()).toBeGreaterThan(0);
    await expect(tab.tabLichSu).toBeVisible();
  });

  // TC_040 root cause: DN login flow?
  test('R2 — DN account login flow investigation', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await context.newPage();
    const acc = ACCOUNTS['dn_user'];
    console.log('\n[DN account]', JSON.stringify(acc));

    await page.goto('/login', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForTimeout(1500);
    console.log('URL sau vào /login:', page.url());

    const login = new LoginPage(page);
    await login.usernameInput.fill(acc.username);
    await login.passwordInput.fill(acc.password);
    await login.submitButton.click();
    await page.waitForTimeout(3000);

    console.log('URL sau submit credentials:', page.url());
    const otpCount = await login.otpInputs.count();
    console.log('OTP inputs count:', otpCount);
    const errorToast = await page.locator('.ant-message-error, [role="alert"]').allInnerTexts().catch(() => []);
    console.log('Error toasts:', JSON.stringify(errorToast));
    const bodyText = await page.locator('body').innerText().catch(() => '');
    console.log('Body snippet (300 chars):', bodyText.slice(0, 300));

    await context.close();
  });
});
