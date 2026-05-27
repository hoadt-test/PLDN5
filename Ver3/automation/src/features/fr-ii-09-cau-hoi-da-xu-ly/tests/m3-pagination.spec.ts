import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';

test.describe('FR-II-09 M3 — Danh sách & Phân trang', () => {
  test('LDN_FR2_09_LST_01 — Default page size = 20', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const pageSize = await list.getCurrentPageSize();
    expect(pageSize, 'Default page size phải là 20').toBe(20);

    const total = await list.getPaginationTotal();
    const rows = await list.getRowCount();
    if (total === null) test.skip(true, 'Pagination total không đọc được');
    const expectedRows = Math.min(20, total!);
    expect(rows, `Số dòng hiển thị (${rows}) phải = min(20, total=${total})`).toBe(expectedRows);
  });

  test('LDN_FR2_09_LST_02 — Total ≤ 20 → không hiển thị page 2', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const total = await list.getPaginationTotal();
    if (total === null || total > 20) {
      test.skip(true, `Dataset > 20 (${total}) — không verify được biên này`);
    }
    const page2 = page.locator('.ant-pagination-item-2');
    expect(await page2.count(), `Total=${total} ≤ 20 → không được có page 2`).toBe(0);
  });

  test('LDN_FR2_09_LST_03 — Chuyển trang 2 load đúng dòng kế tiếp', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const total = await list.getPaginationTotal();
    if (total === null || total <= 20) test.skip(true, `Dataset ≤ 20 (${total}) — không cần test pagination`);

    const p1Rows = await list.getRowsData();
    const p1Ids = p1Rows.map((r) => r.maHd);
    const went = await list.gotoPage(2);
    expect(went, 'Phải chuyển được sang trang 2').toBe(true);
    const p2Rows = await list.getRowsData();
    const p2Ids = p2Rows.map((r) => r.maHd);

    expect(p2Rows.length, 'Page 2 phải có ≥ 1 dòng').toBeGreaterThan(0);
    const overlap = p2Ids.filter((id) => id && p1Ids.includes(id));
    expect(overlap, `Page 2 không được trùng mã HD với page 1: ${overlap.join(', ')}`).toEqual([]);
  });

  test('LDN_FR2_09_LST_04 — Thay đổi page-size 20 → 50', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const total = await list.getPaginationTotal();
    if (total === null) test.skip(true, 'Không đọc được total');

    const changed = await list.changePageSize(50);
    if (!changed) test.skip(true, 'Dropdown page-size không có option 50');
    const ps = await list.getCurrentPageSize();
    expect(ps, 'Page size phải đổi sang 50').toBe(50);
    const rows = await list.getRowCount();
    expect(rows, `Số dòng (${rows}) phải ≤ 50`).toBeLessThanOrEqual(50);
    expect(rows, `Số dòng (${rows}) phải = min(50, total=${total})`).toBe(Math.min(50, total!));
  });

  test('LDN_FR2_09_LST_05 — Page-size 10', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const total = await list.getPaginationTotal();
    if (total === null) test.skip(true, 'Không đọc được total');

    const changed = await list.changePageSize(10);
    if (!changed) test.skip(true, 'Dropdown không có option 10');
    const rows = await list.getRowCount();
    expect(rows, `Số dòng (${rows}) phải = min(10, total=${total})`).toBe(Math.min(10, total!));
  });

  test('LDN_FR2_09_LST_06 — Sort mặc định ngày tạo DESC', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const dates = await list.getColumnValues('Ngày tạo');
    if (dates.length < 2) test.skip(true, 'Dataset < 2 dòng — không verify được sort');

    const parseDate = (s: string): number => {
      // Support "15/01/2026 09:30" or "15/01/2026"
      const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return 0;
      const [, d, mo, y, hh = '00', mm = '00'] = m;
      return new Date(+y, +mo - 1, +d, +hh, +mm).getTime();
    };
    const ts = dates.map(parseDate).filter((x) => x > 0);
    for (let i = 0; i < ts.length - 1; i++) {
      expect(ts[i], `Sort DESC: dòng ${i} (${dates[i]}) phải ≥ dòng ${i + 1} (${dates[i + 1]})`).toBeGreaterThanOrEqual(ts[i + 1]);
    }
  });

  test('LDN_FR2_09_LST_07 — Click header "Ngày tạo" đảo sort ASC', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const datesBefore = await list.getColumnValues('Ngày tạo');
    if (datesBefore.length < 2) test.skip(true, 'Dataset < 2 — không verify sort');

    await list.clickHeaderSort('Ngày tạo');
    const datesAfter = await list.getColumnValues('Ngày tạo');
    expect(datesAfter.length, 'Sau sort vẫn phải có dữ liệu').toBeGreaterThan(0);
    // Either ASC sort (different order) or same (sort not implemented)
    const parseDate = (s: string): number => {
      const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return 0;
      const [, d, mo, y, hh = '00', mm = '00'] = m;
      return new Date(+y, +mo - 1, +d, +hh, +mm).getTime();
    };
    const tsAfter = datesAfter.map(parseDate).filter((x) => x > 0);
    // Check if ASC (each ≤ next)
    let isAsc = true;
    for (let i = 0; i < tsAfter.length - 1; i++) {
      if (tsAfter[i] > tsAfter[i + 1]) {
        isAsc = false;
        break;
      }
    }
    expect(isAsc, `Click header Ngày tạo lần 1 phải chuyển sang ASC. Actual: ${datesAfter.join(' | ')}`).toBe(true);
  });
});
