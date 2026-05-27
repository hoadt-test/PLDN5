import { test } from '@playwright/test';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { ACCOUNTS } from '../../../shared/utils/accounts';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname);
async function dump(page: any, name: string) {
  await page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true }).catch(() => {});
  const html = await page.content().catch(() => '');
  if (html) fs.writeFileSync(path.join(OUT, `${name}.html`), html, 'utf8');
}

test.use({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });

test('recon-qtht-bn-submenu', async ({ page }) => {
  test.setTimeout(120_000);
  await new LoginPage(page).loginFull(ACCOUNTS.qtht_bn);

  // Click "Quản trị hệ thống" to expand
  const qthtMenu = page.locator('aside, nav').getByText(/^Quản trị hệ thống$/).first();
  if (await qthtMenu.isVisible({ timeout: 5000 })) {
    await qthtMenu.click();
    await page.waitForTimeout(800);
    await dump(page, 'D-qtht-submenu-open');
  }

  const submenuItems = await page.locator('aside a, nav a, .ant-menu-item a').evaluateAll((nodes) =>
    nodes.map((n) => `${(n as HTMLAnchorElement).href || ''} | ${n.textContent?.trim() || ''}`),
  );
  fs.writeFileSync(path.join(OUT, 'D-qtht-submenu-items.txt'), submenuItems.join('\n'));

  // Also list all menu items across all levels
  const allMenuTexts = await page.locator('aside *, nav *').allInnerTexts().catch(() => []);
  fs.writeFileSync(path.join(OUT, 'D-all-menu-text.txt'), allMenuTexts.slice(0, 100).join('\n---\n'));

  // Try likely URLs for mau-phan-hoi
  const urls = [
    '/quan-tri/mau-phan-hoi',
    '/quan-tri-he-thong/mau-phan-hoi',
    '/cau-hinh/mau-phan-hoi',
    '/mau-phan-hoi',
    '/admin/mau-phan-hoi',
    '/quan-tri/cau-hinh?tab=mau-phan-hoi',
    '/quan-tri/cau-hinh?tab=3',
  ];
  for (const u of urls) {
    await page.goto(u, { waitUntil: 'domcontentloaded' }).catch(() => {});
    await page.waitForTimeout(1200);
    const title = (await page.locator('h1,h2,h3').first().textContent().catch(() => '')) || '';
    const final = page.url();
    fs.appendFileSync(path.join(OUT, 'D-url-probe2.txt'), `${u}\t${final}\t${title.trim().slice(0, 80)}\n`);
  }
});

test('recon-canbo-bn-hoidap-detail-dropdown-mau', async ({ page }) => {
  test.setTimeout(120_000);
  await new LoginPage(page).loginFull(ACCOUNTS.canbo_bn);

  await page.goto('/hoi-dap?tab=tat-ca&page=1');
  await page.waitForLoadState('networkidle').catch(() => {});
  await dump(page, 'E-hoidap-tat-ca');
  const rowCount = await page.locator('tbody tr').count();
  fs.writeFileSync(path.join(OUT, 'E-rowcount.txt'), String(rowCount));

  // Try tab=dang-xu-ly (processing)
  await page.goto('/hoi-dap?tab=dang-xu-ly&page=1');
  await page.waitForLoadState('networkidle').catch(() => {});
  await dump(page, 'E-hoidap-dang-xu-ly');
  const rc2 = await page.locator('tbody tr').count();
  fs.writeFileSync(path.join(OUT, 'E-dangxuly-rowcount.txt'), String(rc2));

  // Click first row
  const firstRow = page.locator('tbody tr').first();
  if (await firstRow.isVisible({ timeout: 3000 }).catch(() => false)) {
    const firstRowText = await firstRow.innerText();
    fs.writeFileSync(path.join(OUT, 'E-first-row-text.txt'), firstRowText);
    await firstRow.click();
    await page.waitForTimeout(2000);
    await dump(page, 'E-hoidap-detail');
    fs.writeFileSync(path.join(OUT, 'E-detail-url.txt'), page.url());

    // Search for "Chèn mẫu" / dropdown label
    const chenMauElems = await page
      .locator('label, .ant-form-item-label, button, select')
      .filter({ hasText: /chèn mẫu|mẫu phản hồi|chọn mẫu/i })
      .count();
    fs.writeFileSync(path.join(OUT, 'E-chen-mau-count.txt'), String(chenMauElems));

    // List all labels on detail page
    const labels = await page.locator('label, .ant-form-item-label').allInnerTexts().catch(() => []);
    fs.writeFileSync(path.join(OUT, 'E-detail-labels.txt'), labels.join('\n'));

    // All buttons
    const buttons = await page.locator('button').allInnerTexts().catch(() => []);
    fs.writeFileSync(path.join(OUT, 'E-detail-buttons.txt'), buttons.join('\n'));
  }
});
