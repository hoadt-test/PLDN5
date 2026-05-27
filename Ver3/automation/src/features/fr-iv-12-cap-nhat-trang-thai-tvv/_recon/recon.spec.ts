/**
 * Recon FR-IV-12 — SPA navigation (click sidebar → list → row → detail)
 * Avoids page.goto which drops session (BUG-CROSS01-02).
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import * as fs from 'fs';
import * as path from 'path';

const OUT_MD = path.join(__dirname, 'recon.md');
const OUT_JSON = path.join(__dirname, 'recon.json');
const OUT_ROLES = path.join(__dirname, 'recon_roles.json');

test.setTimeout(240_000);

function append(txt: string): void {
  fs.appendFileSync(OUT_MD, txt + '\n');
}

test.beforeAll(() => {
  fs.writeFileSync(OUT_MD, `# FR-IV-12 DOM Recon — ${new Date().toISOString()}\n\n`);
});

async function navigateToTvvList(page: import('@playwright/test').Page): Promise<void> {
  const topItem = page
    .locator('aside a, aside button, nav a, .ant-menu-item, .ant-menu-submenu-title')
    .filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên|Chuyên gia \/ tư vấn viên/i })
    .first();
  await topItem.click({ timeout: 10_000 });
  await page.waitForURL(/\/chuyen-gia-tvv/, { timeout: 20_000 }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  await page.waitForTimeout(800);
}

async function openFirstActiveTvv(page: import('@playwright/test').Page): Promise<string> {
  // Tab "Đang hoạt động"
  await page
    .locator('.ant-tabs-tab')
    .filter({ hasText: /Đang hoạt động/i })
    .first()
    .click();
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  await page.waitForTimeout(800);
  const row = page
    .locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
    .first();
  await expect(row).toBeVisible({ timeout: 15_000 });
  const link = row.locator('a').first();
  await link.click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  // Wait for detail page to fully render (action buttons appear)
  await expect(page.getByRole('button', { name: /Quay lại.*danh sách/i })).toBeVisible({ timeout: 20_000 });
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  await page.waitForTimeout(500);
  return page.url();
}

test('recon: canbo_tinh mở modal Cập nhật trạng thái', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tinh');
  const findings: Record<string, unknown> = { timestamp: new Date().toISOString(), loginUser: 'canbo_tinh' };

  await navigateToTvvList(page);
  findings.listUrl = page.url();
  append('## 1. List URL: ' + page.url());

  const detailUrl = await openFirstActiveTvv(page);
  findings.detailUrl = detailUrl;
  append('## 2. Detail URL: ' + detailUrl);

  const headings = await page.locator('h1, h2, h3').allInnerTexts().catch(() => []);
  append('## 3. Headings: ' + JSON.stringify(headings.map((s) => s.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 5)));
  findings.headings = headings;

  const sidebarSet = new Set(
    (await page.locator('aside button, aside a, nav button, nav a').allInnerTexts().catch(() => [])).map((t) => t.trim()),
  );
  const mainButtons = (await page.locator('main button:visible, .ant-card button:visible, header button:visible').allInnerTexts().catch(() => []))
    .map((t) => t.replace(/\s+/g, ' ').trim())
    .filter((t) => t && !sidebarSet.has(t));
  append('## 4. Main buttons: ' + JSON.stringify(mainButtons));
  findings.mainButtons = mainButtons;

  const cnBtn = page.getByRole('button', { name: /Cập nhật trạng thái/i });
  const cnCount = await cnBtn.count();
  append('## 5. "Cập nhật trạng thái" button count: ' + cnCount);
  findings.capNhatButtonCount = cnCount;

  if (cnCount === 0) {
    fs.writeFileSync(OUT_JSON, JSON.stringify(findings, null, 2));
    append('⚠️ BLOCK — không có button');
    return;
  }

  await cnBtn.first().click();
  await page.waitForTimeout(2000);

  // Find modal — support both AntD modal and role=dialog
  const modal = page.locator('[role="dialog"]:visible').first();
  const modalCount = await modal.count();
  append('## 6. Dialog count: ' + modalCount);
  findings.modalCount = modalCount;

  if (modalCount === 0) {
    append('⚠️ Không có dialog');
    fs.writeFileSync(OUT_JSON, JSON.stringify(findings, null, 2));
    return;
  }

  const modalTitle =
    (await modal.locator('.ant-modal-title, h2, h3, [class*="title"]').first().innerText().catch(() => '')).trim();
  append('- Modal title: ' + modalTitle);
  findings.modalTitle = modalTitle;

  // Form items
  const formItems = modal.locator('.ant-form-item');
  const formItemCount = await formItems.count();
  findings.formItemCount = formItemCount;
  append('- Form items count: ' + formItemCount);
  const formItemDetails: unknown[] = [];
  for (let i = 0; i < formItemCount; i++) {
    const item = formItems.nth(i);
    const label = (await item.locator('label').first().innerText().catch(() => '')).trim();
    const isRequired = (await item.locator('.ant-form-item-required, [class*="required"]').count()) > 0;
    const hasSelect = (await item.locator('.ant-select').count()) > 0;
    const hasTextarea = (await item.locator('textarea').count()) > 0;
    const hasInput = (await item.locator('input:visible').count()) > 0;
    const hasRadio = (await item.locator('.ant-radio-wrapper').count()) > 0;
    const placeholder =
      (await item.locator('textarea, input:visible').first().getAttribute('placeholder').catch(() => '')) || '';
    formItemDetails.push({ idx: i, label, required: isRequired, hasSelect, hasTextarea, hasInput, hasRadio, placeholder });
    append(
      `  - [${i}] label="${label}" required=${isRequired} select=${hasSelect} textarea=${hasTextarea} input=${hasInput} radio=${hasRadio} ph="${placeholder}"`,
    );
  }
  findings.formItems = formItemDetails;

  const selectCount = await modal.locator('.ant-select').count();
  if (selectCount > 0) {
    await modal.locator('.ant-select').first().click();
    await page.waitForTimeout(1000);
    const options = (await page.locator('.ant-select-item-option-content').allInnerTexts().catch(() => []))
      .map((t) => t.trim())
      .filter(Boolean);
    append('- Select #1 options: ' + JSON.stringify(options));
    findings.selectOptions = options;
    await page.keyboard.press('Escape').catch(() => {});
    await page.waitForTimeout(500);
  }

  const radioLabels = (await modal.locator('.ant-radio-wrapper').allInnerTexts().catch(() => []))
    .map((t) => t.trim())
    .filter(Boolean);
  findings.radioLabels = radioLabels;
  append('- Radio labels: ' + JSON.stringify(radioLabels));

  const modalButtons = (await modal.locator('button:visible').allInnerTexts().catch(() => []))
    .map((t) => t.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
  append('- Modal buttons: ' + JSON.stringify(modalButtons));
  findings.modalButtons = modalButtons;

  const modalHtml = await modal.innerHTML().catch(() => '');
  append('## 7. Modal HTML length: ' + modalHtml.length);
  append('```html\n' + modalHtml.slice(0, 8000) + '\n```');
  findings.modalHtmlFirst8000 = modalHtml.slice(0, 8000);

  fs.writeFileSync(OUT_JSON, JSON.stringify(findings, null, 2));
});

test('recon: các role khác (canbo_tinh, lanhdao_tw, qtht_tw, canbo_bn)', async ({ loggedInAs }) => {
  const report: Record<string, unknown> = { timestamp: new Date().toISOString() };

  const roles: Array<'canbo_tinh' | 'lanhdao_tw' | 'qtht_tw' | 'canbo_bn' | 'dn_user'> = [
    'canbo_tinh',
    'lanhdao_tw',
    'qtht_tw',
    'canbo_bn',
    'dn_user',
  ];

  for (const key of roles) {
    try {
      const { page } = await loggedInAs(key);
      await navigateToTvvList(page).catch(() => {});
      const listUrl = page.url();
      let detailUrl = '';
      let cnCount = 0;
      let tabActiveRows = 0;
      if (/chuyen-gia-tvv/.test(listUrl)) {
        try {
          await page
            .locator('.ant-tabs-tab')
            .filter({ hasText: /Đang hoạt động/i })
            .first()
            .click();
          await page.waitForTimeout(800);
          tabActiveRows = await page
            .locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
            .count();
          if (tabActiveRows > 0) {
            await page.locator('.ant-table-tbody a').first().click();
            await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 10_000 }).catch(() => {});
            await page.waitForTimeout(1500);
            detailUrl = page.url();
            cnCount = await page.getByRole('button', { name: /Cập nhật trạng thái/i }).count();
          }
        } catch (e) {
          report[`${key}_err`] = String(e);
        }
      }
      report[key] = { listUrl, detailUrl, tabActiveRows, capNhatButtonCount: cnCount };
    } catch (e) {
      report[key] = { error: String(e) };
    }
  }
  fs.writeFileSync(OUT_ROLES, JSON.stringify(report, null, 2));
});
