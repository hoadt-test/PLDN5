/**
 * Recon FR-IV-05 — dump full detail page DOM (tabs, accordion, KPI, tables, action buttons).
 * Navigate via sidebar → list → first TVV detail link.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-detail-findings.json');

test.setTimeout(180_000);

test('RECON — detail page structure', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tw');

  const findings: Record<string, unknown> = {
    timestamp: new Date().toISOString(),
  };

  // Go to list via sidebar to avoid AuthGuard redirect
  const sidebar = page.locator('.nav-item, aside button, aside a').filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
  await sidebar.click();
  await page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 });
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await page.waitForSelector('.ant-table-thead, .ant-empty', { timeout: 20_000 });

  // Pick first active TVV
  await page.locator('.ant-tabs-tab').filter({ hasText: 'Đang hoạt động' }).first().click();
  await page.waitForTimeout(1500);

  // Give app time to paint data rows (AntD sometimes renders placeholder first)
  await page.waitForTimeout(3000);
  // Dump all rows to find data row (skip measure/placeholder)
  const rowProbe = await page.evaluate(() => {
    const tbody = document.querySelector('.ant-table-tbody');
    if (!tbody) return { hasRow: false, reason: 'no tbody' };
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const rowInfo = rows.map((r, i) => ({
      idx: i,
      cls: r.className,
      text: ((r as HTMLElement).innerText || '').replace(/\s+/g, ' ').slice(0, 100),
      linkCount: r.querySelectorAll('a').length,
      btnCount: r.querySelectorAll('button').length,
    }));
    const firstDataRow = rows.find((r) => !r.className.includes('placeholder') && !r.className.includes('measure-row') && r.querySelectorAll('td').length > 0);
    const links = firstDataRow ? Array.from(firstDataRow.querySelectorAll('a')).map((a) => ({ text: (a as HTMLElement).innerText.trim(), href: (a as HTMLAnchorElement).href })) : [];
    const anyHrefInTable = Array.from(document.querySelectorAll('.ant-table-tbody a')).map((a) => ({ text: (a as HTMLElement).innerText.trim(), href: (a as HTMLAnchorElement).href })).filter((a) => /chuyen-gia-tvv/.test(a.href));
    return { hasRow: !!firstDataRow, rowInfo, links, anyHrefInTable };
  });
  findings.rowProbe = rowProbe;

  // Save findings early in case click fails
  fs.writeFileSync(OUT, JSON.stringify(findings, null, 2), 'utf-8');

  // Click detail link in table (SPA navigation preserves session — goto redirects to /login)
  const tableLinks = page.locator('.ant-table-tbody a[href*="/chuyen-gia-tvv/"]');
  const linkCnt = await tableLinks.count();
  findings.tableLinkCount = linkCnt;
  if (linkCnt === 0) {
    // Fallback — try click tên TVV (first <a> in table)
    const anyLink = page.locator('.ant-table-tbody a').first();
    if (await anyLink.count()) {
      await anyLink.click();
    } else {
      throw new Error('No clickable link in table');
    }
  } else {
    await tableLinks.first().click();
  }
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 20_000 });
  await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  await page.waitForTimeout(3000);

  findings.detailUrl = page.url();

  // Wait for main content area tabs (scope narrower than list)
  await page.waitForSelector('main .ant-tabs-tab, #main-content .ant-tabs-tab, [role="main"] .ant-tabs-tab', { timeout: 10_000 }).catch(() => {});

  const d1 = await page.evaluate(() => {
    const grab = (sel: string) => Array.from(document.querySelectorAll(sel)).map((n) => ((n as HTMLElement).innerText || '').trim()).filter(Boolean);
    const mainContainer = document.querySelector('main') || document.querySelector('[role="main"]') || document.body;
    const mainTabs = Array.from(mainContainer.querySelectorAll('.ant-tabs-tab')).map((t) => (t as HTMLElement).innerText.trim());
    return {
      url: location.href,
      title: document.title,
      h1: grab('h1').slice(0, 3),
      h2: grab('h2').slice(0, 3),
      h3: grab('h3').slice(0, 10),
      breadcrumb: grab('.ant-breadcrumb li, nav[aria-label*="breadcrumb" i] li, nav[aria-label*="breadcrumb" i] a'),
      headerTags: grab('.ant-tag').slice(0, 20),
      headerBadges: grab('.ant-badge-status-text').slice(0, 20),
      allButtons: Array.from(document.querySelectorAll('main button, [role="main"] button, .page-header button')).map((b) => (b as HTMLElement).innerText.trim()).filter(Boolean).slice(0, 30),
      mainTabs,
      allTabs: grab('.ant-tabs-tab'),
      accordionHeaders: grab('.ant-collapse-header'),
      fieldLabels: Array.from(document.querySelectorAll('.ant-descriptions-item-label, .ant-form-item-label, dt, label')).map((a) => (a as HTMLElement).innerText.trim()).filter((t) => t.length > 0 && t.length < 50).slice(0, 50),
      tableHeaders: grab('.ant-table-thead th'),
      pagination: grab('.ant-pagination li'),
      avatars: document.querySelectorAll('.ant-avatar, img[alt*="avatar" i], svg.user-icon').length,
      progressBars: document.querySelectorAll('.ant-progress').length,
      statistics: Array.from(document.querySelectorAll('.ant-statistic-title, .ant-statistic-content')).map((a) => (a as HTMLElement).innerText.trim()).slice(0, 20),
      bodyStart: (document.body.innerText || '').slice(0, 1500),
    };
  });
  findings.initial = d1;

  // Iterate through each tab if found
  const tabList = ['Hồ sơ', 'Thẩm định', 'Năng lực', 'Lịch sử hỗ trợ', 'HĐ tư vấn', 'Đánh giá'];
  const perTab: Record<string, unknown> = {};
  for (const tabName of tabList) {
    const tab = page.locator('main .ant-tabs-tab, #main-content .ant-tabs-tab, [role="main"] .ant-tabs-tab').filter({ hasText: new RegExp(`^\\s*${tabName}\\s*$`, 'i') }).first();
    const cnt = await tab.count();
    if (cnt === 0) {
      perTab[tabName] = { found: false };
      continue;
    }
    await tab.click();
    await page.waitForTimeout(1500);
    const probe = await page.evaluate(() => {
      const grab = (sel: string) => Array.from(document.querySelectorAll(sel)).map((n) => ((n as HTMLElement).innerText || '').trim()).filter(Boolean);
      return {
        activeTab: (document.querySelector('.ant-tabs-tab-active') as HTMLElement | null)?.innerText?.trim() || '',
        accordionHeaders: grab('.ant-collapse-header'),
        fieldLabels: Array.from(document.querySelectorAll('.ant-descriptions-item-label, .ant-form-item-label, dt, label')).map((a) => (a as HTMLElement).innerText.trim()).filter((t) => t.length > 0 && t.length < 50).slice(0, 30),
        tableHeaders: grab('.ant-table-thead th'),
        statistics: Array.from(document.querySelectorAll('.ant-statistic-title, .ant-statistic-content, .kpi-value, .kpi-label')).map((a) => (a as HTMLElement).innerText.trim()).slice(0, 20),
        progressBars: document.querySelectorAll('.ant-progress').length,
        rateStars: document.querySelectorAll('.ant-rate, .ant-rate-star').length,
        emptyState: !!document.querySelector('.ant-empty'),
        rowCount: document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-placeholder):not(.ant-table-measure-row)').length,
        bodySnippet: (document.body.innerText || '').slice(0, 800),
      };
    });
    perTab[tabName] = { found: true, ...probe };
  }
  findings.perTab = perTab;

  fs.writeFileSync(OUT, JSON.stringify(findings, null, 2), 'utf-8');
  expect(typeof findings.initial).toBe('object');
});
