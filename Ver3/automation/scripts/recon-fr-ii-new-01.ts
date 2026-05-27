/**
 * DOM Recon for FR-II-NEW-01 — SCR-VIII-06 Tab 2 "Phân công mặc định"
 * Dumps page structure, tab names, form fields, table columns, buttons → recon-fr-ii-new-01.json
 *
 * Run: npx ts-node scripts/recon-fr-ii-new-01.ts
 */
import { chromium, Page } from '@playwright/test';
import { LoginPage } from '../src/shared/pages/LoginPage';
import { ACCOUNTS } from '../src/shared/utils/accounts';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-fr-ii-new-01.json');
const APP_URL = process.env.APP_URL || 'http://103.172.236.130:3000';

type Section = Record<string, unknown>;

async function collectVisibleButtons(page: Page): Promise<Array<{ text: string; cls: string }>> {
  return page.evaluate(() => {
    return Array.from(document.querySelectorAll('button'))
      .map((b) => ({
        text: (b as HTMLElement).innerText.trim().slice(0, 80),
        cls: (b as HTMLElement).className.slice(0, 100),
      }))
      .filter((b) => b.text && b.text.length < 80);
  });
}

async function collectFormFields(page: Page): Promise<unknown[]> {
  return page.evaluate(() => {
    return Array.from(document.querySelectorAll('input, select, textarea')).map((el) => {
      const he = el as HTMLInputElement;
      return {
        tag: he.tagName.toLowerCase(),
        type: he.getAttribute('type'),
        name: he.getAttribute('name'),
        id: he.id,
        placeholder: he.getAttribute('placeholder'),
        aria: he.getAttribute('aria-label'),
        role: he.getAttribute('role'),
        cls: he.className.slice(0, 120),
        disabled: he.disabled,
      };
    });
  });
}

async function collectTableStructure(page: Page): Promise<unknown> {
  return page.evaluate(() => {
    const table = document.querySelector('table, [role="table"], .ant-table');
    if (!table) return null;
    const headers = Array.from(table.querySelectorAll('th, [role="columnheader"]')).map((h) =>
      (h as HTMLElement).innerText.trim().slice(0, 60),
    );
    const rows = table.querySelectorAll('tbody tr, [role="row"]');
    return { headers, rowCount: rows.length };
  });
}

async function dumpSection(label: string, page: Page): Promise<Section> {
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  const url = page.url();
  const title = await page.title();
  const h1 = await page.locator('h1, h2').first().innerText().catch(() => '');
  const tabs = await page
    .locator('[role="tab"], .ant-tabs-tab')
    .allInnerTexts()
    .catch(() => []);
  const buttons = await collectVisibleButtons(page);
  const formFields = await collectFormFields(page);
  const table = await collectTableStructure(page);
  const breadcrumb = await page
    .locator('.ant-breadcrumb, nav[aria-label="Breadcrumb"]')
    .first()
    .innerText()
    .catch(() => '');
  return { label, url, title, h1, breadcrumb, tabs, buttons, formFields, table };
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    baseURL: APP_URL,
    locale: 'vi-VN',
  });
  const page = await context.newPage();

  const sections: Section[] = [];

  const login = new LoginPage(page);
  await login.loginFull(ACCOUNTS.qtht_tw);
  sections.push(await dumpSection('after-login', page));

  // Attempt direct navigation to admin config URL
  const adminUrls = ['/quan-tri/cau-hinh', '/admin/cau-hinh', '/quan-tri-he-thong/cau-hinh'];
  for (const u of adminUrls) {
    try {
      await page.goto(u, { waitUntil: 'domcontentloaded', timeout: 15_000 });
      await page.waitForTimeout(1500);
      sections.push(await dumpSection(`direct-${u}`, page));
      if (page.url().includes(u) || page.url().includes('cau-hinh')) break;
    } catch (e) {
      sections.push({ label: `direct-${u}`, error: String(e).slice(0, 200) });
    }
  }

  // Dump sidebar nav items to discover the correct URL
  const navItems = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a, button.nav-item, [role="menuitem"]')).map((a) => ({
      text: (a as HTMLElement).innerText.trim().slice(0, 80),
      href: (a as HTMLAnchorElement).href || '',
      cls: (a as HTMLElement).className.slice(0, 80),
    })).filter((n) => n.text && n.text.length < 80);
  });
  sections.push({ label: 'sidebar-nav-items', items: navItems.slice(0, 80) });

  // Try click "Quản trị hệ thống" if exists
  const adminNav = page.locator('a, button, [role="menuitem"]').filter({ hasText: /quản trị hệ thống/i }).first();
  if (await adminNav.count().catch(() => 0)) {
    await adminNav.click().catch(() => {});
    await page.waitForTimeout(1500);
    sections.push(await dumpSection('after-click-admin-menu', page));

    // Now try finding "Cấu hình hệ thống" item
    const cfgNav = page.locator('a, button, [role="menuitem"]').filter({ hasText: /cấu hình hệ thống|cấu hình/i }).first();
    if (await cfgNav.count().catch(() => 0)) {
      await cfgNav.click().catch(() => {});
      await page.waitForTimeout(1500);
      sections.push(await dumpSection('after-click-cau-hinh', page));
    }

    // Try to locate tab 2 "Phân công mặc định"
    const tab2 = page.locator('[role="tab"], .ant-tabs-tab').filter({ hasText: /phân công mặc định/i }).first();
    if (await tab2.count().catch(() => 0)) {
      await tab2.click().catch(() => {});
      await page.waitForTimeout(1500);
      sections.push(await dumpSection('after-click-tab-phan-cong', page));

      // Try to open "Thêm mapping" modal
      const addBtn = page.locator('button').filter({ hasText: /thêm mapping|thêm cấu hình|\+ thêm/i }).first();
      if (await addBtn.count().catch(() => 0)) {
        await addBtn.click().catch(() => {});
        await page.waitForTimeout(1500);
        sections.push(await dumpSection('modal-them-mapping', page));
        // Dump full form HTML of modal
        const modalHtml = await page
          .locator('.ant-modal-body, [role="dialog"]')
          .first()
          .innerHTML()
          .catch(() => '');
        sections.push({ label: 'modal-inner-html', html: modalHtml.slice(0, 8000) });
      }
    }
  }

  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), appUrl: APP_URL, sections }, null, 2), 'utf-8');
  console.log(`RECON_DONE: ${OUT}`);
  console.log(`SECTIONS: ${sections.length}`);

  await browser.close();
}

main().catch((e) => {
  console.error('RECON_ERROR:', e);
  process.exit(1);
});
