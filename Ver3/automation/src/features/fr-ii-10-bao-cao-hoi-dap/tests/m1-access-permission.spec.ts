import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { BaoCaoStatisticsPage } from '../pages/BaoCaoStatisticsPage';

test.describe('FR-II-10 / M1 — Access & Permission (BR-AUTH-01, BR-AUTH-08)', () => {
  test('TC-040: Chưa đăng nhập → redirect /login (BR-AUTH-01)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await ctx.newPage();
    await page.goto('/bao-cao', { waitUntil: 'domcontentloaded' });
    await page.waitForURL(/\/login/, { timeout: 15_000 });
    expect(page.url()).toMatch(/\/login/);
    await ctx.close();
  });

  test('TC-034: CB TW (canbo_tw) truy cập được trang Báo cáo Thống kê', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();
    await expect(bc.pageHeading).toBeVisible();
    await expect(bc.loaiBaoCaoCombobox).toBeVisible();
    await expect(bc.kyBaoCaoCombobox).toBeVisible();
    await expect(bc.xemBaoCaoButton).toBeVisible();
  });

  test('TC-036: Cán bộ Tỉnh (canbo_tinh) — Đơn vị bị lock theo phân quyền (ĐP)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();
    await expect(bc.pageHeading).toBeVisible();
    await expect(bc.donViInput).toBeDisabled();
    const value = await bc.donViInput.inputValue();
    expect(value.length).toBeGreaterThan(0);
    expect(value).toMatch(/Sở Tư pháp Hà Nội/i);
  });

  test('TC-039: Doanh nghiệp (dn_user) KHÔNG có quyền vào /bao-cao', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('dn_user');
    await page.goto('/bao-cao', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle');
    const url = page.url();
    expect(url).toMatch(/\/(403|login|portal|home|dashboard)/);
    if (url.includes('/bao-cao')) {
      const heading = await page.getByRole('heading', { name: 'Báo cáo Thống kê' }).count();
      expect(heading, 'DN role must NOT see Báo cáo page heading').toBe(0);
    }
  });

  test('TC-038: QTHT (qtht_tw) truy cập được trang Báo cáo', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('qtht_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();
    await expect(bc.pageHeading).toBeVisible();
    await expect(bc.loaiBaoCaoCombobox).toBeVisible();
  });
});
