/**
 * Recon v2 — Navigate via sidebar (fresh login → click "Cấu hình phân công" subitem → dump)
 */
import { test } from '@playwright/test';
import { LoginPage } from '../src/shared/pages/LoginPage';
import { ACCOUNTS } from '../src/shared/utils/accounts';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-fr-ii-new-01.json');

test('DOM Recon v2: Cấu hình phân công', async ({ browser }) => {
  test.setTimeout(180_000);
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    locale: 'vi-VN',
  });
  const page = await context.newPage();
  const sections: unknown[] = [];

  const dumpSection = async (label: string) => {
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const url = page.url();
    const title = await page.title();
    const h1 = await page.locator('h1, h2, .page-title').first().innerText({ timeout: 2000 }).catch(() => '');
    const tabs = await page.locator('[role="tab"], .ant-tabs-tab').allInnerTexts().catch(() => []);
    const breadcrumb = await page
      .locator('.ant-breadcrumb, nav[aria-label="Breadcrumb"], .breadcrumb')
      .first()
      .innerText({ timeout: 2000 })
      .catch(() => '');
    const buttons = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('button'))
        .map((b) => ({
          text: (b as HTMLElement).innerText.trim().slice(0, 80),
          cls: (b as HTMLElement).className.slice(0, 120),
          disabled: (b as HTMLButtonElement).disabled,
          ariaLabel: b.getAttribute('aria-label'),
        }))
        .filter((b) => b.text);
    });
    const formFields = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('input, select, textarea, .ant-select')).map((el) => {
        const he = el as HTMLElement;
        return {
          tag: he.tagName.toLowerCase(),
          type: he.getAttribute('type'),
          name: he.getAttribute('name'),
          id: he.id,
          placeholder: he.getAttribute('placeholder'),
          aria: he.getAttribute('aria-label'),
          ariaLabelledBy: he.getAttribute('aria-labelledby'),
          role: he.getAttribute('role'),
          cls: he.className.slice(0, 140),
          disabled: (he as HTMLInputElement).disabled,
          visible: he.getBoundingClientRect().height > 0,
        };
      });
    });
    const table = await page.evaluate(() => {
      const t = document.querySelector('table, [role="table"], .ant-table');
      if (!t) return null;
      const headers = Array.from(t.querySelectorAll('th, [role="columnheader"]')).map((h) => (h as HTMLElement).innerText.trim().slice(0, 80));
      const rows = t.querySelectorAll('tbody tr, [role="row"]');
      return { headers, rowCount: rows.length };
    });
    // Dump all labels near form fields
    const labels = await page.evaluate(() => {
      return Array.from(document.querySelectorAll('label, .ant-form-item-label, .form-label')).map((l) => (l as HTMLElement).innerText.trim()).filter((t) => t && t.length < 80);
    });
    sections.push({ label, url, title, h1, breadcrumb, tabs, buttons, formFields, table, labels });
  };

  // 1) Login fresh
  const login = new LoginPage(page);
  await login.loginFull(ACCOUNTS.qtht_tw);
  await dumpSection('after-login');

  // 2) Click "Quản trị hệ thống" parent to expand sidebar
  const adminParent = page.locator('button.nav-item').filter({ hasText: /quản trị hệ thống/i }).first();
  if (await adminParent.count()) {
    await adminParent.click();
    await page.waitForTimeout(600);
  }

  // 3) Click "Cấu hình phân công" subitem
  const cfgItem = page.locator('button.nav-subitem, a.nav-subitem, [role="menuitem"]').filter({ hasText: /cấu hình phân công/i }).first();
  if (!(await cfgItem.count())) {
    sections.push({ label: 'cfg-subitem-missing', error: 'nav-subitem "Cấu hình phân công" not found' });
  } else {
    await cfgItem.click();
    await page.waitForTimeout(2000);
    await dumpSection('cau-hinh-phan-cong-page');
  }

  // 4) Dump the FULL body outerHTML of .content area (trimmed)
  const contentHtml = await page.locator('main, .content, #main-content, [role="main"]').first().innerHTML().catch(() => '');
  sections.push({ label: 'content-inner-html', html: contentHtml.slice(0, 20_000) });

  // 5) Try "Thêm mapping" / "+ Thêm" / similar button
  const addBtn = page
    .locator('button')
    .filter({ hasText: /thêm mapping|\+ thêm|thêm cấu hình|thêm mới/i })
    .first();
  if (await addBtn.count()) {
    await addBtn.click();
    await page.waitForTimeout(1500);
    await dumpSection('modal-them-mapping');
    const modalHtml = await page.locator('.ant-modal, [role="dialog"]').first().innerHTML().catch(() => '');
    sections.push({ label: 'modal-inner-html', html: modalHtml.slice(0, 20_000) });
  } else {
    sections.push({ label: 'add-btn-missing', error: 'no "Thêm ..." button found' });
  }

  await context.close();
  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), sections }, null, 2), 'utf-8');
  console.log('RECON_DONE:', OUT, '— sections=', sections.length);
});
