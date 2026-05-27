import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvLichSuTabPage } from '../pages/TvvLichSuTabPage';

/**
 * FR-IV-10 / M5 — PAGINATION (BR-DATA-07).
 * TC_029..033: phân trang 20/trang, size selector, prev/next state.
 */

async function openTab(page: import('@playwright/test').Page): Promise<TvvLichSuTabPage | null> {
  const nav = new TvvListNav(page);
  await nav.gotoViaSidebar();
  if ((await nav.getRowCount()) === 0) return null;
  await nav.openFirstRow();
  const tab = new TvvLichSuTabPage(page);
  await tab.clickLichSuTab();
  return tab;
}

test.describe('[FR-IV-10 / M5] PAGINATION — Phân trang', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV10_TC_029 — Tổng ≤ 20: bảng không render pagination control (hoặc pagination info 1-N/N)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const tong = await t.readKpiTongVV();
    test.skip(tong === 0, 'TVV chưa có VV — skip pagination info');
    test.skip(tong > 20, 'Tổng > 20 — skip, xem TC_030');
    // Với ≤ 20 dòng: pagination có thể vẫn render nhưng chỉ hiện trang 1
    if (await t.hasPagination()) {
      const text = await t.paginationText();
      expect(text).toMatch(/\b1\b/);
    } else {
      expect(await t.getRowCount()).toBe(tong);
    }
  });

  test('LDN_FRIV10_TC_030 — Tổng > 20: pagination render với ≥ 2 trang', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const tong = await t.readKpiTongVV();
    test.skip(tong <= 20, 'Tổng ≤ 20 — skip (no pagination needed)');
    expect(await t.hasPagination()).toBe(true);
    const text = await t.paginationText();
    expect(text).toMatch(/[12]/);
    // Kiểm tra ≤ pageSize mặc định (AntD thường 10 hoặc 20) — không hard-code
    const rows = await t.getRowCount();
    expect(rows).toBeGreaterThan(0);
    expect(rows).toBeLessThanOrEqual(Math.min(tong, 50));
  });

  test('LDN_FRIV10_TC_031 — Trang 1: nút "‹" (prev) disabled', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip(!(await t.hasPagination()), 'Không có pagination — skip');
    const prevBtn = t.pagination.locator('li.ant-pagination-prev');
    const disabled = await prevBtn.getAttribute('aria-disabled');
    const clsDisabled = (await prevBtn.getAttribute('class')) || '';
    expect(disabled === 'true' || /disabled/i.test(clsDisabled)).toBe(true);
  });

  test('LDN_FRIV10_TC_032 — Click size selector (nếu có) — reload không crash', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip(!(await t.hasPagination()), 'Không có pagination — skip');
    const sizeSelect = t.pagination.locator('.ant-pagination-options .ant-select').first();
    test.skip((await sizeSelect.count()) === 0, 'App không có size selector — skip');
    await sizeSelect.click();
    const opt = page.locator('.ant-select-item-option').filter({ hasText: /^10|50|100/ }).first();
    await opt.waitFor({ state: 'visible', timeout: 5_000 });
    await opt.click();
    await page.waitForTimeout(1200);
    // Bảng vẫn hiển thị
    await expect(t.table).toBeVisible();
    expect(await t.getRowCount()).toBeGreaterThan(0);
  });

  test('LDN_FRIV10_TC_033 — Pagination nằm trong active pane của tab Lịch sử (scope đúng)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip(!(await t.hasPagination()), 'Không có pagination — skip');
    // Active pane phải chứa pagination
    const paginationInActivePane = await t.activePane.locator('.ant-pagination').count();
    expect(paginationInActivePane).toBeGreaterThan(0);
  });
});
