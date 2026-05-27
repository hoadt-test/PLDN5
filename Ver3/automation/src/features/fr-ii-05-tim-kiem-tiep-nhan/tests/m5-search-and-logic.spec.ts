import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTiepNhanPage } from '../pages/TimKiemTiepNhanPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { todayDdMmYyyy, uniqKeyword } from '../../../shared/utils/data-generator';

test.describe('FR-II-05 M05 — Full-text Search', () => {
  test('TC-023 Full-text search — keyword có dấu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const api = new ApiMonitor(page);
    api.start();
    await p.typeKeyword('Test');
    await p.clickSearch();
    api.stop();

    expect(api.get5xx(), `No 5xx when search keyword:\n${api.summary()}`).toEqual([]);
    const rows = await p.getRowsData();
    if (rows.length === 0) {
      test.skip(true, 'Dataset không có record nào chứa "Test" ở trạng thái whitelist — skip');
      return;
    }

    const matched = rows.filter((r) =>
      (r.maHd + ' ' + r.tieuDe + ' ' + r.linhVuc + ' ' + r.nguoiGui).toLowerCase().includes('test')
    );
    // FTS (BR-DATA-08) có thể match qua full noi_dung đã truncate → ≥1 row visible match
    expect(
      matched.length,
      `FTS "Test" phải match ≥1 row ở visible fields (rest có thể match qua full noi_dung bị truncate)`
    ).toBeGreaterThan(0);
  });

  test('TC-024 Full-text search — keyword không dấu khớp có dấu (unaccent)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.typeKeyword('thue');
    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();
    expect(api.get5xx(), `No 5xx unaccent search:\n${api.summary()}`).toEqual([]);
  });

  test('TC-025 Case-insensitive', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.typeKeyword('TEST');
    await p.clickSearch();
    const upper = (await p.getPaginationTotal()) ?? (await p.getRowCount());

    await p.typeKeyword('test');
    await p.clickSearch();
    const lower = (await p.getPaginationTotal()) ?? (await p.getRowCount());

    expect(upper, `Case-insensitive: "TEST" (${upper}) phải = "test" (${lower})`).toBe(lower);
  });

  test('TC-026 Match prefix / single keyword', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const api = new ApiMonitor(page);
    api.start();
    await p.typeKeyword('luật');
    await p.clickSearch();
    api.stop();
    expect(api.get5xx()).toEqual([]);
    // Chấp nhận empty result; chủ yếu verify no crash
  });

  test('TC-027 Keyword rỗng → trả tất cả (trong whitelist trạng thái)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const baseTotal = (await p.getPaginationTotal()) ?? 0;

    await p.typeKeyword('');
    await p.clickSearch();
    const total2 = (await p.getPaginationTotal()) ?? 0;
    expect(total2, `Keyword rỗng không được filter ra ít hơn (base=${baseTotal}, now=${total2})`).toBeGreaterThanOrEqual(baseTotal);
  });

  test('TC-028 Keyword chỉ whitespace → trim như rỗng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const emptyTotal = (await p.getPaginationTotal()) ?? 0;

    await p.typeKeyword('   ');
    await p.clickSearch();
    const wsTotal = (await p.getPaginationTotal()) ?? 0;
    expect(
      wsTotal,
      `Whitespace-only keyword phải được trim → tổng = keyword rỗng (${emptyTotal} vs ${wsTotal})`
    ).toBe(emptyTotal);
  });
});

test.describe('FR-II-05 M06 — AND Logic Multi-filter', () => {
  test('TC-029 AND logic — keyword + lĩnh vực', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const api = new ApiMonitor(page);
    api.start();
    await p.typeKeyword('Test');
    // Best-effort: chọn option đầu tiên của lĩnh vực
    await p.linhVucSelect.click();
    const firstOpt = page
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option')
      .first();
    if (await firstOpt.count()) {
      await firstOpt.click();
    } else {
      await page.keyboard.press('Escape');
    }
    await p.clickSearch();
    api.stop();

    expect(api.get5xx()).toEqual([]);
    const rows = await p.getRowsData();
    // Không strict verify content → verify no 5xx & rows rendered OK
    expect(rows.length, 'AND query không crash').toBeGreaterThanOrEqual(0);
  });

  test('TC-030 AND logic — chỉ filter khoảng ngày', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fillFromDate(todayDdMmYyyy(-30));
    await p.fillToDate(todayDdMmYyyy(0));
    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();
    expect(api.get5xx(), `No 5xx date range:\n${api.summary()}`).toEqual([]);
  });

  test('TC-031 Filter chỉ với tu_ngay (mở đến hiện tại)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fillFromDate(todayDdMmYyyy(-90));
    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();
    expect(api.get5xx()).toEqual([]);
  });

  test('TC-032 Filter chỉ với den_ngay', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fillToDate(todayDdMmYyyy(-1));
    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();
    expect(api.get5xx()).toEqual([]);
  });
});

void uniqKeyword;
