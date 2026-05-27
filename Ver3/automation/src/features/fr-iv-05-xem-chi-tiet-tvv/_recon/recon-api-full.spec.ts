/**
 * Recon full response body cho detail + danh-gia + lich-su-ho-tro
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailViewPage } from '../pages/TvvDetailViewPage';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-api-full.json');
test.setTimeout(240_000);

test('RECON API FULL — full bodies', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tw');

  const bodies: Record<string, unknown> = {};
  page.on('response', async (resp) => {
    const url = resp.url();
    if (!/\/api\/v1\/(tu-van-viens|hop-dong)/.test(url)) return;
    try {
      const body = await resp.json();
      const key = new URL(url).pathname.replace(/\/[0-9a-f-]{20,}/g, '/{uuid}');
      if (!bodies[key]) bodies[key] = body;
    } catch { /* ignore */ }
  });

  const list = new TvvListPage(page);
  const detail = new TvvDetailViewPage(page);
  await list.gotoViaSidebar();
  await list.clickTab('Đang hoạt động');
  await list.clickXemByRow(0);
  await detail.waitLoaded();

  for (const tab of ['Năng lực', 'Lịch sử hỗ trợ', 'HĐ tư vấn', 'Đánh giá']) {
    await detail.tryClickTab(new RegExp(tab, 'i'));
    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
  }

  fs.writeFileSync(OUT, JSON.stringify(bodies, null, 2), 'utf-8');
  expect(Object.keys(bodies).length).toBeGreaterThan(0);
});
