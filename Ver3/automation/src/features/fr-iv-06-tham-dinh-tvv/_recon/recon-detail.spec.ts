/**
 * Recon FR-IV-06 detail — click từ list để preserve auth session.
 * Probe xem TVV đang hoạt động có Tab Thẩm định không (expect ẩn/read-only).
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import * as fs from 'fs';
import * as path from 'path';

test.setTimeout(180_000);

test('RECON-DETAIL — click row từ list để keep session', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tw');
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();

  await list.clickTab(/Đang hoạt động/i);
  await page.waitForTimeout(800);
  const rowCount = await list.tableRows.count();

  const findings: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    listUrl: page.url(),
    rowCount,
  };

  if (rowCount > 0) {
    // Click link trong row
    const nameLink = list.tableRows.first().locator('a').first();
    const href = await nameLink.getAttribute('href').catch(() => null);
    findings.nameHref = href;
    await nameLink.click();
    await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    findings.detailUrl = page.url();

    findings.detailHeader = await page.evaluate(() => ({
      tabs: Array.from(new Set(Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t: any) => t.innerText.trim()))),
      badges: Array.from(document.querySelectorAll('.ant-tag, .ant-badge-status-text')).map((b: any) => b.innerText.trim()).filter(Boolean).slice(0, 10),
      buttons: Array.from(document.querySelectorAll('button')).map((b: any) => b.innerText.trim()).filter(Boolean).slice(0, 30),
      h1: (document.querySelector('h1, h2') as any)?.innerText?.trim() || '',
    }));

    // Try click Thẩm định tab
    const tdTab = page.locator('.ant-tabs-tab').filter({ hasText: /Thẩm định/i }).first();
    findings.thamDinhTabExists = await tdTab.count();
    if ((await tdTab.count()) > 0) {
      await tdTab.click().catch(() => {});
      await page.waitForTimeout(1500);

      findings.thamDinhForm = await page.evaluate(() => {
        const tdPane = document.querySelector('.ant-tabs-tabpane-active');
        const inputs = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active input, .ant-tabs-tabpane-active textarea, .ant-tabs-tabpane-active select')).map((el: any) => ({
          tag: el.tagName,
          type: el.type || '',
          id: el.id || '',
          placeholder: el.placeholder || '',
          role: el.getAttribute('role') || '',
          ariaLabel: el.getAttribute('aria-label') || '',
          className: (el.className?.toString?.() || '').slice(0, 120),
          value: el.value || '',
          disabled: el.disabled || false,
          checked: 'checked' in el ? el.checked : undefined,
        }));
        const labels = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active label')).map((l: any) => l.innerText.trim()).filter(Boolean);
        const buttons = Array.from(document.querySelectorAll('.ant-tabs-tabpane-active button')).map((b: any) => ({
          text: b.innerText.trim(),
          disabled: b.disabled,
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
        const tdPaneText = tdPane ? (tdPane as any).innerText.slice(0, 4000) : '';
        const paneHTML = tdPane ? (tdPane as any).innerHTML.slice(0, 6000) : '';
        return { inputs, labels, buttons, radios, checkboxes, headings, tdPaneText, paneHTML };
      });
    }

    // Also probe each tab content
    const tabsAvailable = await page.evaluate(() =>
      Array.from(new Set(Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t: any) => t.innerText.trim())))
    );
    findings.availableTabs = tabsAvailable;
  }

  fs.writeFileSync(path.join(__dirname, 'recon-detail.json'), JSON.stringify(findings, null, 2), 'utf-8');
  expect(findings.timestamp).toBeTruthy();
});
