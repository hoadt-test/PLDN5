import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage, HD_COLUMNS_APP } from '../pages/HoiDapSearchPage';

test.describe('FR-II-02 M6 — Result Table & Pagination', () => {
  test('TC-026 Bảng hiển thị đủ cột cơ bản', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const headers = await list.getHeaderTexts();
    for (const col of HD_COLUMNS_APP) {
      expect(
        headers.some((h) => h.toLowerCase().includes(col.toLowerCase())),
        `Thiếu cột "${col}". Headers thực tế: ${JSON.stringify(headers)}`
      ).toBe(true);
    }
  });

  test('TC-027 Pagination 20/trang mặc định', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const rows = await list.getRowCount();
    expect(rows, 'Trang 1 mặc định ≤ 20 dòng').toBeLessThanOrEqual(20);

    const size = await list.getCurrentPageSize();
    if (size === null) {
      test.skip(true, 'Page size selector ẩn khi data < ngưỡng');
    } else {
      expect(size, 'Page size mặc định phải là 20').toBe(20);
    }
  });

  test('TC-028 Đổi page size 20 → 50', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const changed = await list.changePageSize(50);
    if (!changed) test.skip(true, 'Page size selector không hiện hoặc option 50 không có');
    const size = await list.getCurrentPageSize();
    expect(size, 'Page size phải đổi được sang 50').toBe(50);
    const rows = await list.getRowCount();
    expect(rows).toBeLessThanOrEqual(50);
  });

  test('TC-029 Page size vượt giới hạn qua URL param', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    await list.gotoUrl('/hoi-dap?page=1&page_size=500');
    await list.waitTableReady();

    const rows = await list.getRowCount();
    expect(
      rows,
      `page_size=500 phải bị clamp về ≤100 — nhận ${rows} rows`
    ).toBeLessThanOrEqual(100);
    expect(jsErrors, `JS error khi page_size=500: ${jsErrors.join('; ')}`).toEqual([]);
  });

  test('TC-030 Sort cột Ngày tạo toggle 2 chiều', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const before = await list.getColumnValues('Ngày tạo');
    if (before.length < 2) test.skip(true, 'Cần ≥ 2 bản ghi');

    await list.clickHeaderSort('Ngày tạo');
    const after = await list.getColumnValues('Ngày tạo');
    expect(
      after.join(','),
      'Click sort phải thay đổi thứ tự — hiện giống như mặc định'
    ).not.toBe(before.join(','));
  });
});
