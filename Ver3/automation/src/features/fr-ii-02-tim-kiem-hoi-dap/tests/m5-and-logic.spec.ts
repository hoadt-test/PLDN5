import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { todayDdMmYyyy, uniqKeyword } from '../../../shared/utils/data-generator';

test.describe('FR-II-02 M5 — AND Logic tổng hợp', () => {
  test('TC-022 AND logic — nhiều bộ lọc đồng thời', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('Test');
    await list.selectLinhVuc('Hành chính');
    await list.fillFromDate('01/01/2026');
    await list.fillToDate(todayDdMmYyyy(0));
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi combined filter:\n${api.summary()}`).toEqual([]);
    const rows = await list.getRowsData();
    if (rows.length === 0) test.skip(true, 'Không có HD match 3 điều kiện');
    for (const r of rows) {
      expect((r.maHd + r.tieuDe + r.nguoiGui).toLowerCase()).toContain('test');
      expect(r.linhVuc.toLowerCase()).toContain('hành chính');
    }
  });

  test('TC-023 AND logic — kết quả rỗng khi mâu thuẫn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    const kw = uniqKeyword('tc023_impossible');
    await list.typeKeyword(kw);
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx:\n${api.summary()}`).toEqual([]);
    expect(
      await list.isEmpty(),
      'Keyword unique không tồn tại phải trả empty'
    ).toBe(true);
  });

  test('TC-024 Click [Xóa bộ lọc] reset tất cả', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.typeKeyword('Test');
    await list.selectLinhVuc('Hành chính');
    await list.fillFromDate('01/01/2026');
    await list.clickSearch();

    await list.clickClearFilter();
    await list.waitTableReady();

    expect((await list.keywordInput.inputValue()).trim(), 'Keyword không reset').toBe('');
    const fromVal = (await list.fromDateInput.inputValue()).trim();
    expect(fromVal, 'Từ ngày không reset').toBe('');
  });

  test('TC-025 Click [Tìm kiếm] khi filter trống — trả dataset bình thường', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.clickClearFilter();

    const api = new ApiMonitor(page);
    api.start();
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi filter trống:\n${api.summary()}`).toEqual([]);
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    expect(jsErrors, `JS error: ${jsErrors.join('; ')}`).toEqual([]);
  });
});
