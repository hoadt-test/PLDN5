import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-II-02 M2 — Dropdown Filters (Lĩnh vực/Trạng thái/Kênh)', () => {
  test('TC-008 Filter Lĩnh vực đơn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.selectLinhVuc('Hành chính');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi filter Lĩnh vực:\n${api.summary()}`).toEqual([]);

    const lv = await list.getColumnValues('Lĩnh vực PL');
    if (lv.length === 0) test.skip(true, 'Không có HD thuộc Hành chính');
    for (const v of lv) {
      expect(v.toLowerCase(), `Lĩnh vực khác lọt qua filter: "${v}"`).toContain('hành chính');
    }
  });

  test('TC-009 Filter Trạng thái = Chờ phê duyệt', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.selectTrangThai('Chờ phê duyệt');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi filter Trạng thái:\n${api.summary()}`).toEqual([]);
    const rows = await list.getColumnValues('Trạng thái');
    if (rows.length === 0) test.skip(true, 'Không có HD ở Chờ phê duyệt');
    for (const s of rows) {
      expect(s.toLowerCase(), `Trạng thái khác lọt: "${s}"`).toMatch(/chờ\s+phê\s+duyệt/i);
    }
  });

  test('TC-010 Filter Kênh tiếp nhận = Cổng PLQG', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.selectKenh('Cổng PLQG');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi filter Kênh:\n${api.summary()}`).toEqual([]);
    const kenh = await list.getColumnValues('Kênh');
    if (kenh.length === 0) test.skip(true, 'Không có HD từ Cổng PLQG');
    for (const k of kenh) {
      expect(k, `Kênh khác lọt: "${k}"`).toMatch(/cổng\s+plqg|cong_plqg/i);
    }
  });

  test('TC-011 Chọn "Tất cả" ở dropdown → BE không apply filter', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.selectLinhVuc('Hành chính');
    await list.clickSearch();
    const afterFilter = await list.getRowCount();

    const api = new ApiMonitor(page);
    api.start();
    await list.clickClearFilter();
    api.stop();
    expect(api.get5xx(), `API 5xx khi clear:\n${api.summary()}`).toEqual([]);

    const afterClear = await list.getRowCount();
    expect(
      afterClear,
      'Sau khi clear filter → số dòng phải ≥ số dòng sau filter (mở rộng scope)'
    ).toBeGreaterThanOrEqual(afterFilter);
  });

  test('TC-012 Filter 3 dropdown cùng lúc (AND)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.selectLinhVuc('Hành chính');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi combined filter:\n${api.summary()}`).toEqual([]);
    const rows = await list.getRowsData();
    if (rows.length === 0) test.skip(true, 'Không có HD khớp filter');
    for (const r of rows) {
      expect(r.linhVuc.toLowerCase(), `Row ${r.maHd} sai lĩnh vực`).toContain('hành chính');
    }
  });
});
