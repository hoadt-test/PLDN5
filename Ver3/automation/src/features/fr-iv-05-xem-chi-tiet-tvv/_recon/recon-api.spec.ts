/**
 * Recon network: capture tất cả API requests khi mở detail + click 6 tabs.
 * Output: danh sách URL + method + response sample để mock trong tests.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailViewPage } from '../pages/TvvDetailViewPage';
import * as fs from 'fs';
import * as path from 'path';

const OUT = path.join(__dirname, 'recon-api-findings.json');
test.setTimeout(240_000);

test('RECON API — capture endpoints', async ({ loggedInAs }) => {
  const { page } = await loggedInAs('canbo_tw');

  const requests: Array<{ url: string; method: string; status?: number; bodyPreview?: string }> = [];
  page.on('response', async (resp) => {
    const url = resp.url();
    if (!/\/api\//.test(url)) return;
    let bodyPreview = '';
    try {
      const text = await resp.text();
      bodyPreview = text.slice(0, 400);
    } catch { /* ignore */ }
    requests.push({ url, method: resp.request().method(), status: resp.status(), bodyPreview });
  });

  const list = new TvvListPage(page);
  const detail = new TvvDetailViewPage(page);
  await list.gotoViaSidebar();
  await list.clickTab('Đang hoạt động');
  await list.clickXemByRow(0);
  await detail.waitLoaded();

  // Click tất cả tab
  for (const tabName of ['Hồ sơ', 'Thẩm định', 'Năng lực', 'Lịch sử hỗ trợ', 'HĐ tư vấn', 'Đánh giá']) {
    await detail.tryClickTab(new RegExp(tabName, 'i'));
    await page.waitForLoadState('networkidle', { timeout: 3000 }).catch(() => {});
  }

  const byPath: Record<string, Array<{ method: string; status?: number; sample: string }>> = {};
  for (const r of requests) {
    const u = new URL(r.url);
    const key = u.pathname.replace(/\/[0-9a-f-]{20,}/g, '/{uuid}').replace(/\/\d+(?!\w)/g, '/{id}');
    byPath[key] = byPath[key] || [];
    byPath[key].push({ method: r.method, status: r.status, sample: r.bodyPreview || '' });
  }

  fs.writeFileSync(OUT, JSON.stringify({ byPath, rawCount: requests.length }, null, 2), 'utf-8');
  expect(requests.length).toBeGreaterThan(0);
});
