import { test, expect } from '@playwright/test';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { ACCOUNTS } from '../../../shared/utils/accounts';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname);

async function dump(page: any, name: string) {
  try {
    await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
    const html = await page.content();
    fs.writeFileSync(path.join(OUT, `${name}.html`), html, 'utf8');
  } catch (e: any) {
    fs.writeFileSync(path.join(OUT, `${name}.ERROR.txt`), String(e.message));
  }
}

test.use({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });

test('debug-login: canbo_bn full login flow', async ({ page }) => {
  test.setTimeout(120_000);
  const login = new LoginPage(page);
  await login.goto();
  await dump(page, 'A-login-page');
  await login.fillCredentials(ACCOUNTS.canbo_bn.username, ACCOUNTS.canbo_bn.password);
  await dump(page, 'A-filled-credentials');
  await login.submitCredentials();
  await page.waitForTimeout(2000);
  await dump(page, 'A-after-submit');
  await login.waitForOtpStep().catch(() => {});
  await dump(page, 'A-otp-step');
  await login.fillOtp(process.env.DEFAULT_OTP || '666666');
  await page.waitForTimeout(3000);
  await dump(page, 'A-after-otp');
  const currentUrl = page.url();
  fs.writeFileSync(path.join(OUT, 'A-post-login-url.txt'), currentUrl);
  await page.waitForLoadState('networkidle').catch(() => {});
  await dump(page, 'A-final-home');

  const nav = await page.locator('a, button').allInnerTexts();
  fs.writeFileSync(path.join(OUT, 'A-nav-after-login.txt'), nav.join('\n'));
});

test('probe-config: after login as qtht_bn, find config screen', async ({ page }) => {
  test.setTimeout(180_000);
  const login = new LoginPage(page);
  await login.loginFull(ACCOUNTS.qtht_bn);
  await dump(page, 'B-qtht_bn-home');
  fs.writeFileSync(path.join(OUT, 'B-qtht_bn-home-url.txt'), page.url());

  const nav = await page.locator('nav a, aside a, [role="menuitem"]').allInnerTexts();
  fs.writeFileSync(path.join(OUT, 'B-qtht_bn-nav.txt'), nav.join('\n'));

  const menuHrefs = await page
    .locator('nav a, aside a, [role="menuitem"] a, .ant-menu a')
    .evaluateAll((nodes) => nodes.map((n) => `${(n as HTMLAnchorElement).href || ''} | ${n.textContent?.trim() || ''}`));
  fs.writeFileSync(path.join(OUT, 'B-qtht_bn-menu-hrefs.txt'), menuHrefs.join('\n'));

  // Click on menu items that look like "Quản trị" or "Cấu hình"
  const keywords = [/quản trị/i, /cấu hình/i, /mẫu phản hồi/i, /hệ thống/i];
  for (const kw of keywords) {
    const link = page.locator('a, [role="menuitem"]').filter({ hasText: kw }).first();
    if (await link.isVisible({ timeout: 2000 }).catch(() => false)) {
      await link.click().catch(() => {});
      await page.waitForLoadState('networkidle').catch(() => {});
      await dump(page, `B-click-${kw.source.replace(/[^a-z]/gi, '')}`);
      fs.appendFileSync(path.join(OUT, 'B-clicked-urls.txt'), `${kw.source}\t${page.url()}\n`);
    }
  }
});

test('probe-hoidap: find a DANG_XU_LY hoi-dap record and inspect dropdown chen mau', async ({ page }) => {
  test.setTimeout(120_000);
  const login = new LoginPage(page);
  await login.loginFull(ACCOUNTS.canbo_bn);
  await page.goto('/hoi-dap');
  await page.waitForLoadState('networkidle');
  await dump(page, 'C-hoi-dap-list');
  fs.writeFileSync(path.join(OUT, 'C-hoi-dap-list-url.txt'), page.url());

  const rows = page.locator('tbody tr');
  const rc = await rows.count();
  fs.writeFileSync(path.join(OUT, 'C-rows-count.txt'), String(rc));

  if (rc > 0) {
    const firstRowText = await rows.first().innerText();
    fs.writeFileSync(path.join(OUT, 'C-first-row-text.txt'), firstRowText);
    const firstCellLinks = await rows.first().locator('a').evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).href));
    fs.writeFileSync(path.join(OUT, 'C-first-row-links.txt'), firstCellLinks.join('\n'));

    // Try to click the row to navigate to detail
    const firstDetailLink = rows.first().locator('a').first();
    if (await firstDetailLink.isVisible()) {
      await firstDetailLink.click();
      await page.waitForLoadState('networkidle');
      await dump(page, 'C-detail-page');
      fs.writeFileSync(path.join(OUT, 'C-detail-url.txt'), page.url());
    }
  }
});
