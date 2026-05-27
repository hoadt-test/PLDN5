import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';

test.describe('FR-II-01 M4 — Data Table & Pagination', () => {
  test('TC-019 Sort mặc định theo Ngày tạo DESC', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const values = await list.getColumnValues(/Ng[àa]y t[ạa]o/i);
    if (values.length < 2) test.skip(true, 'Cần ≥2 bản ghi để verify sort');

    const parse = (s: string) => {
      const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return 0;
      return new Date(
        parseInt(m[3]), parseInt(m[2]) - 1, parseInt(m[1]),
        m[4] ? parseInt(m[4]) : 0, m[5] ? parseInt(m[5]) : 0
      ).getTime();
    };
    for (let i = 1; i < values.length; i++) {
      expect(
        parse(values[i - 1]),
        `Sort DESC sai giữa "${values[i - 1]}" và "${values[i]}"`
      ).toBeGreaterThanOrEqual(parse(values[i]));
    }
  });

  test('TC-020 Cột Nội dung truncate hợp lý (≤220 ký tự hiển thị)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const values = await list.getColumnValues(/N[ộo]i dung|Ti[êe]u đ[ềe]/i);
    if (values.length === 0) test.skip(true, 'Không có bản ghi nào để verify truncate');
    for (const v of values) {
      expect(v.length, `Nội dung dài ${v.length} > 220 char (cần truncate)`).toBeLessThanOrEqual(220);
    }
  });

  test('TC-021 Pagination 20/trang là default + total hiển thị', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const rowCount = await list.getRowCount();
    expect(rowCount, 'Page mặc định ≤ 20 dòng').toBeLessThanOrEqual(20);

    const total = await list.getPaginationTotal();
    if (total !== null) {
      expect(total, 'Total bản ghi phải >= rowCount').toBeGreaterThanOrEqual(rowCount);
    }
  });

  test('TC-022 Empty state khi filter không có data', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.typeKeyword('xyz_no_match_keyword_zzz_999');
    await list.clickSearch();

    const isEmpty = await list.isEmpty();
    expect(isEmpty, 'Khi search không match, bảng phải rỗng (empty state)').toBe(true);
  });
});
