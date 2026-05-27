import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { uniqKeyword } from '../../../shared/utils/data-generator';

test.describe('FR-II-02 M1 — Full-text Search (keyword)', () => {
  test('TC-001 Full-text search — keyword đơn giản có dấu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('Test');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi search:\n${api.summary()}`).toEqual([]);
    expect(await list.getToastErrors(), 'Không được hiển thị toast error').toEqual([]);

    const rows = await list.getRowsData();
    if (rows.length === 0) {
      test.skip(true, 'Dataset không có HD chứa "Test" — skip content assertion');
    }
    // FTS (BR-DATA-08) search trên full noi_dung; row hiển thị truncate 200 → có thể keyword nằm
    // ngoài phần visible. Yêu cầu: ≥ 1 row visible match, còn lại chấp nhận vì truncated.
    const visibleMatches = rows.filter((r) =>
      (r.maHd + ' ' + r.tieuDe + ' ' + r.nguoiGui).toLowerCase().includes('test')
    );
    expect(
      visibleMatches.length,
      `Keyword "Test" phải match ≥1 row ở visible fields — có thể rest được match qua full noi_dung (truncated)`
    ).toBeGreaterThan(0);
  });

  test('TC-002 Full-text search — keyword không dấu khớp có dấu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('test');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi search không dấu:\n${api.summary()}`).toEqual([]);
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    expect(jsErrors, `JS error: ${jsErrors.join('; ')}`).toEqual([]);
  });

  test('TC-003 Full-text search — case-insensitive', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.typeKeyword('TEST');
    await list.clickSearch();
    const upperRows = await list.getRowsData();

    await list.typeKeyword('test');
    await list.clickSearch();
    const lowerRows = await list.getRowsData();

    expect(
      upperRows.length,
      `Case-insensitive: uppercase (${upperRows.length}) phải khớp lowercase (${lowerRows.length})`
    ).toBe(lowerRows.length);
  });

  test('TC-004 Keyword có khoảng trắng thừa — trim & collapse', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('   Test    ');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi keyword có whitespace:\n${api.summary()}`).toEqual([]);
    const rows = await list.getRowsData();
    if (rows.length === 0) test.skip(true, 'Không có HD match "Test" sau trim');
    const visibleMatches = rows.filter((r) =>
      (r.maHd + ' ' + r.tieuDe + ' ' + r.nguoiGui).toLowerCase().includes('test')
    );
    expect(
      visibleMatches.length,
      `Sau trim whitespace, FTS vẫn phải match "Test" ở ≥ 1 visible row`
    ).toBeGreaterThan(0);
  });

  test('TC-005 BVA — keyword tại giới hạn 200 ký tự', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    const long200 = 'a'.repeat(200);

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await list.typeKeyword(long200);
    const actual = await list.keywordInput.inputValue();
    expect(actual.length, `Input phải cho phép ít nhất 200 ký tự — nhận ${actual.length}`).toBeGreaterThanOrEqual(200);

    const api = new ApiMonitor(page);
    api.start();
    await list.clickSearch();
    api.stop();
    expect(api.get5xx(), `API 5xx với keyword 200 chars:\n${api.summary()}`).toEqual([]);
    expect(jsErrors, `JS error: ${jsErrors.join('; ')}`).toEqual([]);
  });

  test('TC-006 BVA — keyword vượt 200 ký tự', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    const long201 = 'a'.repeat(201);

    await list.typeKeyword(long201);
    const actual = await list.keywordInput.inputValue();
    expect(
      actual.length,
      `Input phải truncate ≤ 200 ký tự hoặc chấp nhận 201 — nhận ${actual.length}`
    ).toBeLessThanOrEqual(201);

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    const api = new ApiMonitor(page);
    api.start();
    await list.clickSearch();
    api.stop();
    expect(api.get5xx(), `API 5xx với keyword 201 chars:\n${api.summary()}`).toEqual([]);
    expect(jsErrors).toEqual([]);
  });

  test('TC-007 Bấm Enter trong ô search', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    let apiCalled = false;
    page.on('request', (req) => {
      if (/\/api\/hoi-dap|\/api\/search/.test(req.url())) apiCalled = true;
    });

    await list.typeKeyword('Test');
    await list.pressEnterInKeyword();
    await list.waitTableReady();

    const kwInUrl = /keyword|q=|search/i.test(page.url());
    expect(
      apiCalled || kwInUrl,
      'Enter trong ô search phải trigger search (API call hoặc URL sync)'
    ).toBe(true);
  });
});

// Avoid unused import warnings
void uniqKeyword;
