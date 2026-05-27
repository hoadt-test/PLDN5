/**
 * Recon v3 — Deep dive: dropdown options, confirm dialog, table row actions
 */
import { test } from '@playwright/test';
import { LoginPage } from '../src/shared/pages/LoginPage';
import { ACCOUNTS } from '../src/shared/utils/accounts';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-fr-ii-new-01-v3.json');

test('Recon v3: dropdowns + row actions + confirm', async ({ browser }) => {
  test.setTimeout(240_000);
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
  const page = await context.newPage();
  const sections: unknown[] = [];

  const login = new LoginPage(page);
  await login.loginFull(ACCOUNTS.qtht_tw);

  // Expand admin menu + click Cấu hình phân công
  await page.locator('button.nav-item').filter({ hasText: /quản trị hệ thống/i }).first().click();
  await page.waitForTimeout(400);
  await page.locator('button.nav-subitem').filter({ hasText: /cấu hình phân công/i }).first().click();
  await page.waitForLoadState('networkidle');

  // A) Open "Thêm cấu hình" drawer and explore dropdowns
  await page.locator('button').filter({ hasText: /^Thêm cấu hình$/ }).first().click();
  await page.waitForTimeout(800);

  // Click Lĩnh vực select to open dropdown
  const linhVucSelect = page.locator('#linhVucId').first();
  await linhVucSelect.click({ force: true });
  await page.waitForTimeout(800);
  const linhVucOpts = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option'))
      .map((x) => (x as HTMLElement).innerText.trim())
      .filter(Boolean);
  });
  sections.push({ label: 'linhVuc-options', options: linhVucOpts });

  // Select first option to close dropdown
  if (linhVucOpts.length) {
    await page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').first().click();
    await page.waitForTimeout(400);
  }

  // Click Người xử lý select
  const nguoiXuLySelect = page.locator('#nguoiXuLyId').first();
  await nguoiXuLySelect.click({ force: true });
  await page.waitForTimeout(1500);
  const nguoiXuLyOpts = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option'))
      .map((x) => (x as HTMLElement).innerText.trim())
      .filter(Boolean);
  });
  sections.push({ label: 'nguoiXuLy-options', options: nguoiXuLyOpts });

  // Close the drawer
  await page.locator('.ant-drawer-footer button').filter({ hasText: /hủy/i }).first().click();
  await page.waitForTimeout(500);

  // B) Click edit icon on row 1
  const rowEditBtn = page.locator('tbody tr.ant-table-row').first().locator('button[aria-label="edit"], button:has(span[aria-label="edit"])').first();
  if (await rowEditBtn.count()) {
    await rowEditBtn.click();
    await page.waitForTimeout(800);
    const editDrawerTitle = await page.locator('.ant-drawer-title').first().innerText().catch(() => '');
    const editFields = await page.evaluate(() => ({
      linhVuc: (document.getElementById('linhVucId') as HTMLInputElement | null)?.value,
      nguoiXuLy: (document.getElementById('nguoiXuLyId') as HTMLInputElement | null)?.value,
      uuTien: (document.getElementById('uuTien') as HTMLInputElement | null)?.value,
      linhVucSelectedText: (document.querySelector('#linhVucId')?.closest('.ant-select') as HTMLElement | null)?.innerText,
    }));
    sections.push({ label: 'edit-drawer', editDrawerTitle, editFields });
    // Close edit
    await page.locator('.ant-drawer-footer button').filter({ hasText: /hủy/i }).first().click();
    await page.waitForTimeout(500);
  } else {
    sections.push({ label: 'edit-btn-missing' });
  }

  // C) Click delete icon → inspect confirm dialog
  const rowDelBtn = page.locator('tbody tr.ant-table-row').first().locator('button[aria-label="delete"], button:has(span[aria-label="delete"])').first();
  if (await rowDelBtn.count()) {
    await rowDelBtn.click();
    await page.waitForTimeout(600);
    const popconfirm = await page.evaluate(() => {
      const el = document.querySelector('.ant-popconfirm, .ant-popover, .ant-modal');
      if (!el) return null;
      return {
        class: el.className,
        text: (el as HTMLElement).innerText.trim().slice(0, 400),
        buttons: Array.from(el.querySelectorAll('button')).map((b) => (b as HTMLElement).innerText.trim()),
      };
    });
    sections.push({ label: 'delete-confirm', popconfirm });
    // Click Hủy if any
    const cancelBtn = page.locator('.ant-popconfirm button, .ant-modal-footer button, .ant-popover button').filter({ hasText: /hủy|không/i }).first();
    if (await cancelBtn.count()) await cancelBtn.click().catch(() => {});
    await page.waitForTimeout(300);
  } else {
    sections.push({ label: 'delete-btn-missing' });
  }

  // D) Click poweroff icon → inspect confirm
  const rowPowerBtn = page.locator('tbody tr.ant-table-row').first().locator('button[aria-label="poweroff"], button:has(span[aria-label="poweroff"])').first();
  if (await rowPowerBtn.count()) {
    await rowPowerBtn.click();
    await page.waitForTimeout(600);
    const popconfirm = await page.evaluate(() => {
      const el = document.querySelector('.ant-popconfirm, .ant-popover, .ant-modal');
      if (!el) return null;
      return {
        class: el.className,
        text: (el as HTMLElement).innerText.trim().slice(0, 400),
        buttons: Array.from(el.querySelectorAll('button')).map((b) => (b as HTMLElement).innerText.trim()),
      };
    });
    sections.push({ label: 'poweroff-confirm', popconfirm });
    const cancelBtn = page.locator('.ant-popconfirm button, .ant-modal-footer button, .ant-popover button').filter({ hasText: /hủy|không/i }).first();
    if (await cancelBtn.count()) await cancelBtn.click().catch(() => {});
    await page.waitForTimeout(300);
  }

  // E) Try canbo_tw access (non-admin) — reuse separate context
  await context.close();
  const ctx2 = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
  const p2 = await ctx2.newPage();
  const lg2 = new LoginPage(p2);
  await lg2.loginFull(ACCOUNTS.canbo_tw);
  await p2.goto('/quan-tri/cau-hinh-phan-cong');
  await p2.waitForTimeout(2000);
  sections.push({
    label: 'canbo_tw-access-admin-url',
    url: p2.url(),
    h1: await p2.locator('h1, h2, h4, .page-title').first().innerText({ timeout: 2000 }).catch(() => ''),
    hasTable: (await p2.locator('.ant-table-row').count()) > 0,
    hasAddBtn: (await p2.locator('button').filter({ hasText: /^Thêm cấu hình$/ }).count()) > 0,
    pageText: (await p2.locator('main, .content').first().innerText({ timeout: 2000 }).catch(() => '')).slice(0, 600),
  });
  await ctx2.close();

  fs.writeFileSync(OUT, JSON.stringify({ generatedAt: new Date().toISOString(), sections }, null, 2), 'utf-8');
  console.log('RECON_V3_DONE:', OUT, '— sections=', sections.length);
});
