import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import * as fs from 'fs';
import * as path from 'path';

test('PROBE — detail page DOM for breadcrumb + back', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tinh');
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();
  await list.clickTab(/Đang hoạt động/i);
  await page.waitForTimeout(600);
  await list.tableRows.first().locator('a').first().click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(2000);

  const probe = await page.evaluate(() => ({
    url: location.href,
    anchorsInFirst3000: Array.from(document.querySelectorAll('a')).slice(0, 40).map((a: any) => ({
      text: a.innerText?.trim()?.slice(0, 80) || '',
      href: a.getAttribute('href') || '',
      cls: (a.className?.toString?.() || '').slice(0, 100),
    })).filter((a) => a.text),
    buttonsFirst20: Array.from(document.querySelectorAll('button')).slice(0, 40).map((b: any) => ({
      text: b.innerText?.trim()?.slice(0, 60) || '',
      cls: (b.className?.toString?.() || '').slice(0, 80),
    })).filter((b) => b.text),
    breadcrumbs: Array.from(document.querySelectorAll('.ant-breadcrumb, nav, .breadcrumb, [class*="breadcrumb" i]')).map((b: any) => ({
      tag: b.tagName,
      cls: (b.className?.toString?.() || '').slice(0, 120),
      text: b.innerText?.trim()?.slice(0, 200) || '',
    })).slice(0, 10),
    mainHeadings: Array.from(document.querySelectorAll('h1, h2, h3')).map((h: any) => h.innerText?.trim()?.slice(0, 120) || ''),
  }));
  fs.writeFileSync(path.join(__dirname, 'recon-detail-probe.json'), JSON.stringify(probe, null, 2), 'utf-8');
  expect(probe.url).toContain('/chuyen-gia-tvv/');
});
