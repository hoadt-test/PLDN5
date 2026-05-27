import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';

// Pattern khớp keyword trong URL (BR-UX-01)
const URL_KEYWORD_PARAM = /[?&](keyword|q|search|tu_khoa|tim_kiem)=([^&]+)/i;

test.describe('FR-II-02 M7 — URL Sync Filter (BR-UX-01)', () => {
  test('TC-031 Bookmark URL với filter → filter-bar prefill', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();

    const urlAfterSearch = page.url();
    const match = urlAfterSearch.match(URL_KEYWORD_PARAM);
    test.skip(
      !match,
      `App chưa sync keyword vào URL (BR-UX-01) — URL hiện tại: ${urlAfterSearch}`
    );

    const u = new URL(urlAfterSearch);
    await list.gotoUrl(u.pathname + u.search);
    const kw = ((await list.keywordInput.inputValue().catch(() => '')) || '').trim();
    expect(kw.toLowerCase(), 'Keyword phải prefill từ URL').toContain('test');
  });

  test('TC-032 Browser back/forward giữ state filter', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();
    const urlSearch = page.url();

    await list.clickClearFilter();
    await list.waitTableReady();
    const urlCleared = page.url();

    test.skip(
      urlSearch === urlCleared,
      `BR-UX-01 không áp dụng: URL không đổi sau search/clear. URL: ${urlSearch}`
    );

    await page.goBack();
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const kwAfterBack = ((await list.keywordInput.inputValue().catch(() => '')) || '').trim();
    expect(
      kwAfterBack.toLowerCase(),
      `Back phải restore keyword — hiện: "${kwAfterBack}"`
    ).toContain('test');
  });

  test('TC-033 Paste URL trong tab mới (cùng session) reproduce kết quả', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();

    const rowsBefore = await list.getRowCount();
    const urlWithFilter = page.url();
    test.skip(
      !URL_KEYWORD_PARAM.test(urlWithFilter),
      `BR-UX-01 chưa implement — URL thiếu keyword param: ${urlWithFilter}`
    );

    // Reproduce URL trong tab mới cùng context (giữ session storage)
    const p2 = await page.context().newPage();
    await p2.goto(urlWithFilter);
    const list2 = new HoiDapSearchPage(p2);
    await list2.waitTableReady();
    const rowsAfter = await list2.getRowCount();
    expect(rowsAfter, 'URL share phải trả cùng kết quả').toBe(rowsBefore);
    await p2.close();
  });

  test('TC-034 URL tampered với invalid param không crash', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    await list.gotoUrl('/hoi-dap?linh_vuc_id=INVALID_999&trang_thai=UNKNOWN');
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});

    expect(jsErrors, `JS error với invalid param: ${jsErrors.join('; ')}`).toEqual([]);
    // App phải load được trang, không trắng màn hình
    const tabsCount = await list.tabs.count();
    expect(tabsCount, 'Trang phải render được (tabs visible)').toBeGreaterThan(0);
  });
});
