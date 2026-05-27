import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';

const PERF_THRESHOLD_MS = 2000;

test.describe('FR-II-02 M10 — Performance & Loading (PERF-04)', () => {
  test('TC-045 PERF-04 — Danh sách ≤ 2s', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();

    let apiDurationMs = 0;
    page.on('response', (res) => {
      if (/\/api\/hoi-dap|\/api\/search/.test(res.url())) {
        const timing = res.request().timing();
        if (timing && timing.responseEnd > 0) {
          apiDurationMs = Math.max(apiDurationMs, timing.responseEnd);
        }
      }
    });

    await list.selectTab('Tất cả');
    await list.waitTableReady();

    if (apiDurationMs === 0) {
      test.skip(true, 'Không bắt được API timing — có thể cache/service worker');
    }
    expect(
      apiDurationMs,
      `PERF-04 SLA ${PERF_THRESHOLD_MS}ms — thực tế ${apiDurationMs.toFixed(0)}ms`
    ).toBeLessThanOrEqual(PERF_THRESHOLD_MS);
  });

  test('TC-046 Loading skeleton/spinner khi đang query', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    // Intercept API để delay 1s, đảm bảo bắt được spinner
    await page.route('**/api/hoi-dap**', async (route) => {
      await new Promise((r) => setTimeout(r, 1000));
      await route.continue();
    });

    const searchPromise = list.typeKeyword('Test').then(() => list.clickSearch());
    // Kiểm tra spinner xuất hiện trong lúc đang load
    const spinner = page.locator('.ant-spin-spinning, .ant-table-spinning');
    let spinnerSeen = false;
    for (let i = 0; i < 10; i++) {
      if ((await spinner.count()) > 0) {
        spinnerSeen = true;
        break;
      }
      await page.waitForTimeout(100);
    }

    await searchPromise;
    await page.unroute('**/api/hoi-dap**');
    expect(spinnerSeen, 'Spinner/skeleton phải hiện trong lúc loading').toBe(true);
  });

  test('TC-047 Full-text search ≤ 2s', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    let apiDurationMs = 0;
    page.on('response', (res) => {
      if (/\/api\/hoi-dap|\/api\/search/.test(res.url())) {
        const timing = res.request().timing();
        if (timing && timing.responseEnd > 0) {
          apiDurationMs = Math.max(apiDurationMs, timing.responseEnd);
        }
      }
    });

    await list.typeKeyword('Test');
    await list.clickSearch();

    if (apiDurationMs === 0) {
      test.skip(true, 'Không bắt được API timing');
    }
    expect(
      apiDurationMs,
      `Full-text search SLA 2s — thực tế ${apiDurationMs.toFixed(0)}ms`
    ).toBeLessThanOrEqual(PERF_THRESHOLD_MS);
  });
});
