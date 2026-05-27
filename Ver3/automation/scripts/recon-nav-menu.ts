import { chromium } from '@playwright/test';
import { LoginPage } from '../src/shared/pages/LoginPage';
import { ACCOUNTS } from '../src/shared/utils/accounts';

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    baseURL: 'http://103.172.236.130:3000',
    locale: 'vi-VN',
  });
  const page = await context.newPage();

  const login = new LoginPage(page);
  await login.loginFull(ACCOUNTS.canbo_tw);
  await page.locator('button.nav-item:has-text("Quản lý hỏi đáp")').first().click();
  await page.waitForURL(/\/hoi-dap/);
  await page.locator('.ant-table-tbody tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').first().waitFor();

  const firstLink = page.locator('.ant-table-tbody a[href*="/hoi-dap/"]').first();
  await firstLink.click();
  await page.waitForLoadState('networkidle');
  console.log('DETAIL_URL:', page.url());

  const actionButtons = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('button')).map((b) => ({
      text: (b as HTMLElement).innerText.trim(),
    })).filter((b) => b.text && !['Tổng quan', 'Quản lý', 'Báo cáo', 'Thu gọn menu', '99+', 'Danh mục', 'Cấu hình', 'Ngày lễ', 'Tiêu chí', 'Tài khoản', 'Quản trị'].some(p => b.text.includes(p)));
  });
  console.log('DETAIL_BUTTONS:', JSON.stringify(actionButtons, null, 2));

  await browser.close();
}

main().catch((e) => {
  console.error('RECON_ERROR:', e);
  process.exit(1);
});
