import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import * as fs from 'fs';
import * as path from 'path';

test.setTimeout(180_000);

test('RECON-FORM — mở TVV Mới đăng ký → Tab Thẩm định, dump form DOM', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tinh');
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();
  await list.clickTab(/Mới đăng ký/i);
  await page.waitForTimeout(800);
  const rows = await list.tableRows.count();
  expect(rows).toBeGreaterThan(0);

  // Lấy name của TVV đầu tiên để có thể reference
  const firstName = await list.tableRows.first().locator('a').first().innerText().catch(() => '');
  const firstHref = await list.tableRows.first().locator('a').first().getAttribute('href').catch(() => '');

  await list.tableRows.first().locator('a').first().click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(1500);

  const out: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    firstName,
    firstHref,
    detailUrl: page.url(),
    beforeTabClick: await page.evaluate(() => ({
      badges: Array.from(document.querySelectorAll('.ant-tag, .ant-badge-status-text')).map((b: any) => b.innerText.trim()).slice(0, 10),
      tabs: Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t: any) => t.innerText.trim()),
    })),
  };

  // Click tab Thẩm định
  const tdTab = page.locator('.ant-tabs-tab').filter({ hasText: /Thẩm định/i }).first();
  await tdTab.click().catch(() => {});
  await page.waitForTimeout(2000);
  await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});

  out.afterTabClick = await page.evaluate(() => ({
    url: location.href,
    badges: Array.from(document.querySelectorAll('.ant-tag, .ant-badge-status-text')).map((b: any) => b.innerText.trim()).slice(0, 10),
  }));

  out.form = await page.evaluate(() => {
    const pane = document.querySelector('.ant-tabs-tabpane-active');
    const paneText = pane ? (pane as HTMLElement).innerText.slice(0, 5000) : '';
    const inputs = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active input, .ant-tabs-tabpane-active textarea, .ant-tabs-tabpane-active select, .ant-tabs-tabpane-active .ant-input-number')).map((el: any) => ({
      tag: el.tagName,
      type: el.type || '',
      id: el.id || '',
      placeholder: el.placeholder || '',
      role: el.getAttribute('role') || '',
      ariaLabel: el.getAttribute('aria-label') || '',
      className: (el.className?.toString?.() || '').slice(0, 150),
      value: el.value || '',
      disabled: el.disabled || false,
      checked: 'checked' in el ? el.checked : undefined,
      min: el.getAttribute('min') || el.getAttribute('aria-valuemin') || '',
      max: el.getAttribute('max') || el.getAttribute('aria-valuemax') || '',
      maxlength: el.maxLength || '',
    }));
    const labels = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active label, .ant-tabs-tabpane-active .ant-form-item-label, .ant-tabs-tabpane-active .ant-descriptions-item-label')).map((l: any) => l.innerText.trim()).filter(Boolean);
    const buttons = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active button')).map((b: any) => ({
      text: b.innerText.trim(),
      disabled: b.disabled,
      cls: (b.className?.toString?.() || '').slice(0, 120),
    })).filter((b: any) => b.text);
    const radios = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active .ant-radio-wrapper')).map((r: any) => ({
      text: r.innerText.trim(),
      checked: !!r.querySelector('input:checked'),
    }));
    const checkboxes = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active .ant-checkbox-wrapper')).map((c: any) => ({
      text: c.innerText.trim(),
      checked: !!c.querySelector('input:checked'),
    }));
    const headings = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active .ant-card-head-title, .ant-tabs-tabpane-active h2, .ant-tabs-tabpane-active h3, .ant-tabs-tabpane-active h4, .ant-tabs-tabpane-active strong')).map((h: any) => h.innerText?.trim() || '').filter((t: string) => t && t.length < 200);
    const paneHTML = pane ? (pane as HTMLElement).innerHTML.slice(0, 10000) : '';
    return { paneText, inputs, labels, buttons, radios, checkboxes, headings, paneHTML };
  });

  fs.writeFileSync(path.join(__dirname, 'recon-form.json'), JSON.stringify(out, null, 2), 'utf-8');
  expect(out.timestamp).toBeTruthy();
});
