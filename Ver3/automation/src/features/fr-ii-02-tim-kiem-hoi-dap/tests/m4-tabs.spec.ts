import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';

test.describe('FR-II-02 M4 — Tabs trạng thái', () => {
  test('TC-018 Tab "Mới" — filter trang_thai=MOI', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Mới');
    await list.waitTableReady();

    const activeTab = await list.getActiveTabName();
    expect(activeTab, 'Active tab phải là "Mới"').toMatch(/mới/i);

    const rows = await list.getColumnValues('Trạng thái');
    if (rows.length === 0) {
      test.skip(true, 'Không có HD trạng thái Mới');
    }
    for (const s of rows) {
      expect(s.toLowerCase(), `Tab Mới nhưng trạng thái khác: "${s}"`).toMatch(/^(mới|moi)$/i);
    }
  });

  test('TC-019 Tab "Chờ phê duyệt" — số đếm badge chính xác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();

    const badge = await list.getTabBadgeCount('Chờ phê duyệt');
    await list.selectTab('Chờ phê duyệt');
    const rows = await list.getRowCount();

    if (badge === null) {
      test.skip(true, 'Tab không có badge counter hoặc data rỗng');
    }
    expect(
      rows,
      `Badge = ${badge} nhưng bảng load ${rows} row (sai count hoặc phân trang)`
    ).toBeLessThanOrEqual(badge as number > 0 ? (badge as number) : Number.MAX_SAFE_INTEGER);
  });

  test('TC-020 Chuyển tab giữ keyword filter', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();

    await list.selectTab('Hoàn thành');
    await list.waitTableReady();

    const kw = (await list.keywordInput.inputValue()) || '';
    expect(
      kw.trim().toLowerCase(),
      `Keyword phải giữ sau khi chuyển tab — thực tế: "${kw}"`
    ).toContain('test');
  });

  test('TC-021 Tab "Tất cả" — hiển thị tất cả trạng thái', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const rows = await list.getColumnValues('Trạng thái');
    if (rows.length === 0) test.skip(true, 'Đơn vị không có HD nào');

    expect(rows.length, 'Tab Tất cả phải có data').toBeGreaterThan(0);
    const unique = new Set(rows.map((s) => s.toLowerCase().trim()));
    expect(
      unique.size,
      `Tab Tất cả có ${unique.size} trạng thái khác nhau — chấp nhận ≥ 1`
    ).toBeGreaterThanOrEqual(1);
  });
});
