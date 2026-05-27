/**
 * Recon FR-IV-05 — SPA-navigation-only approach (avoid page.goto to mitigate session drop).
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-findings.json');

test.setTimeout(180_000);

test('RECON — SPA nav list + detail', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tw');

  const findings: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
    loginUser: 'canbo_tw',
    postLoginUrl: page.url(),
  };

  // Do NOT page.goto — stay on /dashboard, dump sidebar from current session
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  const sidebar0 = await page.evaluate(() => ({
    url: location.href,
    sidebar: Array.from(document.querySelectorAll('aside a, aside button, nav a, nav button, .ant-menu-item, .ant-menu-submenu-title, [class*="menu"] a'))
      .map((n) => ({ text: ((n as HTMLElement).innerText || '').trim(), href: (n as HTMLAnchorElement).href || '' }))
      .filter((x) => x.text && x.text.length < 200)
      .slice(0, 80),
    h1: (document.querySelector('h1') as HTMLElement | null)?.innerText?.trim() || '',
    bodyStart: (document.body.innerText || '').slice(0, 400),
  }));
  findings.afterLogin = sidebar0;

  // Try clicking a sidebar item containing "Chuyên gia"/"Tư vấn viên"
  const tvvTop = page.locator('aside a, aside button, nav a, .ant-menu-submenu-title, .ant-menu-item').filter({ hasText: /Chuyên gia|Tư vấn viên|Mạng lưới|TVV/i }).first();
  const topCount = await tvvTop.count();
  findings.tvvTopFound = topCount;
  if (topCount) {
    await tvvTop.click().catch((e: Error) => { findings.topClickErr = String(e); });
    await page.waitForTimeout(1200);
    findings.afterTopClickUrl = page.url();
    // If a submenu opened, click "Quản lý..."
    const sub = page.locator('a, .ant-menu-item, button').filter({ hasText: /Quản lý.*(chuyên gia|tư vấn viên)|Danh sách.*(chuyên gia|tư vấn viên)/i }).first();
    if (await sub.count()) {
      await sub.click().catch(() => {});
      await page.waitForTimeout(1500);
    }
  }

  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  findings.afterNavUrl = page.url();

  const listProbe = await page.evaluate(() => ({
    url: location.href,
    h1: (document.querySelector('h1') as HTMLElement | null)?.innerText?.trim() || '',
    tabs: Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t) => (t as HTMLElement).innerText.trim()),
    hasTable: !!document.querySelector('.ant-table'),
    tableHeaders: Array.from(document.querySelectorAll('.ant-table-thead th')).map((th) => (th as HTMLElement).innerText.trim()),
    rowCount: document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').length,
    firstRow: Array.from(document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-placeholder):first-of-type td'))
      .map((td) => ((td as HTMLElement).innerText || '').trim()),
    firstRowLinks: Array.from(document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-placeholder):first-of-type a'))
      .map((a) => ({ text: (a as HTMLElement).innerText.trim(), href: (a as HTMLAnchorElement).href })),
    actionBtns: Array.from(document.querySelectorAll('.page-header button, header button, main button'))
      .map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 30),
  }));
  findings.list = listProbe;

  // Try each tab to find data
  const tabResults: Record<string, unknown> = {};
  for (const tabName of ['Đang hoạt động', 'Tạm dừng', 'Mới đăng ký', 'Chờ thẩm định', 'Chờ phê duyệt']) {
    const tab = page.locator('.ant-tabs-tab').filter({ hasText: tabName }).first();
    if ((await tab.count()) === 0) continue;
    await tab.click().catch(() => {});
    await page.waitForTimeout(1200);
    const probe = await page.evaluate(() => ({
      rowCount: document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)').length,
      firstLink: (document.querySelector('.ant-table-tbody a') as HTMLAnchorElement | null)?.href || '',
      firstRowCells: Array.from(document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-placeholder):first-of-type td'))
        .map((td) => ((td as HTMLElement).innerText || '').trim()).slice(0, 12),
    }));
    tabResults[tabName] = probe;
  }
  findings.tabResults = tabResults;

  // Find first tab with data
  let dataTab: string | null = null;
  let dataLink: string | null = null;
  for (const [name, probe] of Object.entries(tabResults)) {
    const p = probe as { rowCount: number; firstLink: string };
    if (p.rowCount > 0 && p.firstLink) {
      dataTab = name;
      dataLink = p.firstLink;
      break;
    }
  }
  findings.dataTab = dataTab;
  findings.dataLink = dataLink;

  if (dataTab && dataLink) {
    // Switch back to that tab and click
    await page.locator('.ant-tabs-tab').filter({ hasText: dataTab }).first().click();
    await page.waitForTimeout(800);
    const link = page.locator('.ant-table-tbody a').first();
    await link.click().catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 12_000 }).catch(() => {});
    await page.waitForTimeout(1500);
    findings.detailUrl = page.url();

    const detail = await page.evaluate(() => ({
      url: location.href,
      h1: (document.querySelector('h1') as HTMLElement | null)?.innerText?.trim() || '',
      tabs: Array.from(new Set(Array.from(document.querySelectorAll('.ant-tabs-tab')).map((t) => (t as HTMLElement).innerText.trim()))),
      headerBadges: Array.from(document.querySelectorAll('.ant-tag, .ant-badge-status-text')).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 15),
      actionButtons: Array.from(document.querySelectorAll('button')).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 40),
      breadcrumbItems: Array.from(document.querySelectorAll('.ant-breadcrumb a, .ant-breadcrumb span')).map((a) => (a as HTMLElement).innerText.trim()).filter(Boolean),
      accordionHeaders: Array.from(document.querySelectorAll('.ant-collapse-header')).map((a) => (a as HTMLElement).innerText.trim()).filter(Boolean),
      fieldLabels: Array.from(document.querySelectorAll('.field-label, .ant-descriptions-item-label')).map((a) => (a as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 40),
    }));
    findings.detail = detail;
  }

  fs.writeFileSync(OUT, JSON.stringify(findings, null, 2), 'utf-8');
  // eslint-disable-next-line no-console
  console.log('\nRECON findings:', JSON.stringify(findings, null, 2));
  expect(typeof findings.afterLogin).toBe('object');
});
