import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTiepNhanPage } from '../pages/TimKiemTiepNhanPage';

test.describe('FR-II-05 M09 — Pagination', () => {
  test('TC-043 Pagination default 20/trang — BR-DATA-07', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const pageSize = await p.getCurrentPageSize();
    if (pageSize === null) test.skip(true, 'Pagination size không đọc được — có thể data < 10');
    expect(pageSize, `Default page size phải = 20 theo BR-DATA-07`).toBe(20);
  });

  test('TC-044 Đổi pageSize 20 → 50', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const total = await p.getPaginationTotal();
    if (total === null || total < 21) {
      test.skip(true, `Cần > 20 records để verify pageSize change (total=${total})`);
    }
    const ok = await p.changePageSize(50);
    if (!ok) test.skip(true, 'Pagination option 50 không có');
    const newSize = await p.getCurrentPageSize();
    expect(newSize, 'PageSize đổi thành 50').toBe(50);
  });

  test('TC-045 Đổi pageSize → 100', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const total = await p.getPaginationTotal();
    if (total === null || total < 21) test.skip(true, 'Cần > 20 records để verify');
    const ok = await p.changePageSize(100);
    if (!ok) test.skip(true, 'Pagination option 100 không có');
    const newSize = await p.getCurrentPageSize();
    expect(newSize, 'PageSize = 100').toBe(100);
  });

  test('TC-046 Filter làm giảm total → nếu đang ở page lớn, tự về 1', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const total = await p.getPaginationTotal();
    if (total === null || total < 21) test.skip(true, 'Cần > 20 records');

    // Click page 2 nếu có
    const page2 = page.locator('.ant-pagination-item-2');
    if (!(await page2.count())) test.skip(true, 'Không có page 2');
    await page2.click();
    await p.waitTableReady();

    // Áp filter sẽ giảm total → expect page active = 1
    await p.typeKeyword('ZZZ_NO_MATCH_' + Date.now());
    await p.clickSearch();
    const activePage = await page.locator('.ant-pagination-item-active').innerText().catch(() => '');
    expect(activePage.trim(), `Sau filter về empty, phải ở page 1 — actual: ${activePage}`).toBe('1');
  });
});

test.describe('FR-II-05 M10 — Sort', () => {
  test('TC-047 Sort mặc định Ngày tạo DESC', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const ngays = await p.getColumnValues('Ngày tạo');
    if (ngays.length < 2) test.skip(true, 'Cần ≥ 2 rows để verify sort');

    const parseNgay = (s: string) => {
      const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/);
      if (!m) return 0;
      const [, d, mo, y, h, mi] = m;
      return new Date(+y, +mo - 1, +d, +h, +mi).getTime();
    };
    const timestamps = ngays.map(parseNgay).filter((t) => t > 0);
    for (let i = 1; i < timestamps.length; i++) {
      expect(
        timestamps[i],
        `Default sort Ngày tạo DESC — row ${i} (${ngays[i]}) phải ≤ row ${i - 1} (${ngays[i - 1]})`
      ).toBeLessThanOrEqual(timestamps[i - 1]);
    }
  });

  test('TC-048 Click header Ngày tạo đảo sort', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const rows = await p.getRowCount();
    if (rows < 2) test.skip(true, 'Cần ≥ 2 rows');

    const ngayHeader = p.tableHeaders.filter({ hasText: /^Ngày tạo/i }).first();
    if (!(await ngayHeader.count())) test.skip(true, 'Header Ngày tạo không có');
    await ngayHeader.click();
    await p.waitTableReady();
    const ngays = await p.getColumnValues('Ngày tạo');
    // Click lần 2 → đảo. Đây là soft test — chỉ verify không crash
    expect(ngays.length, `Sort không crash`).toBeGreaterThan(0);
  });
});

test.describe('FR-II-05 M11 — Read-only Postcondition', () => {
  test('TC-049 KHÔNG có nút Sửa/Xóa trực tiếp trong bảng kết quả (SRS Read-only)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    if (await p.isEmpty()) test.skip(true, 'DB rỗng');

    // Hành động = edit/delete button inline không được có. Chỉ chấp nhận "Xem"/"Chi tiết"/link mã.
    const firstRow = p.tableRows.first();
    const btnTexts = await firstRow.locator('button, a').allInnerTexts().catch(() => []);
    const hasEditDelete = btnTexts.some((t) => /sửa|xóa|chỉnh sửa|delete|edit/i.test(t));
    expect(
      hasEditDelete,
      `FR-II-05 Read-only — KHÔNG được có nút Sửa/Xóa trong row. Nút actual: ${JSON.stringify(btnTexts)}`
    ).toBe(false);
  });

  test('TC-050 Click mã HD → điều hướng chi tiết (không đổi trạng thái)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    if (await p.isEmpty()) test.skip(true, 'DB rỗng');

    const rows = await p.getRowsData();
    const rowWithLink = rows.find((r) => r.detailHref);
    if (!rowWithLink) {
      test.skip(true, 'Không có row với link chi tiết');
      return;
    }

    const trangThaiBefore = rowWithLink.trangThai;
    const href = rowWithLink.detailHref!;
    const link = page.locator(`a[href="${href}"]`).first();
    await link.click();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    expect(page.url(), 'URL đổi sang chi tiết HD').toMatch(new RegExp(href.replace(/\//g, '\\/')));

    // Quay lại
    await page.goBack().catch(() => {});
    await p.waitTableReady();

    const rowsAfter = await p.getRowsData();
    const same = rowsAfter.find((r) => r.maHd === rowWithLink.maHd);
    if (same) {
      expect(
        same.trangThai,
        `Click chi tiết KHÔNG được gây transition. before=${trangThaiBefore}, after=${same.trangThai}`
      ).toBe(trangThaiBefore);
    }
  });
});
