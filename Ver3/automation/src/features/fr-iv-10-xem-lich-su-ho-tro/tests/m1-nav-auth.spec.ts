import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvLichSuTabPage } from '../pages/TvvLichSuTabPage';

/**
 * FR-IV-10 / M1 — NAV-AUTH.
 * TC_001..004: Truy cập tab "Lịch sử hỗ trợ" + authentication.
 */

test.describe('[FR-IV-10 / M1] NAV-AUTH — Truy cập tab Lịch sử hỗ trợ', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV10_TC_001 — CB NV cùng đơn vị truy cập tab Lịch sử thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    await nav.gotoViaSidebar();
    const rows = await nav.getRowCount();
    test.skip(rows === 0, 'Env: không có TVV trong đơn vị — skip');
    await nav.openFirstRow();

    const tab = new TvvLichSuTabPage(page);
    await tab.assertOnDetailUrl();
    await tab.clickLichSuTab();

    // 3 KPI cards hiển thị
    await expect(tab.kpiTongVV).toBeVisible();
    await expect(tab.kpiHoanThanh).toBeVisible();
    await expect(tab.kpiDiemTB).toBeVisible();
    // Bảng render
    const headers = await tab.getHeaders();
    expect(headers.length).toBeGreaterThan(0);
  });

  test('LDN_FRIV10_TC_002 — User chưa đăng nhập bypass URL tab Lịch sử → redirect /login', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      locale: 'vi-VN',
    });
    const page = await context.newPage();
    await page.goto('/chuyen-gia-tvv/00000000-0000-0000-0000-000000000000#tab-lichsu', {
      waitUntil: 'domcontentloaded',
      timeout: 30_000,
    });
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    // BR-AUTH-01 — redirect về /login hoặc /auth
    await expect(page).toHaveURL(/\/(login|auth)/i);
    await context.close();
  });

  test('LDN_FRIV10_TC_003 — CB PD cùng đơn vị truy cập tab Lịch sử thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const nav = new TvvListNav(page);
    await nav.gotoViaSidebar();
    const rows = await nav.getRowCount();
    test.skip(rows === 0, 'Env: không có TVV trong đơn vị — skip');
    await nav.openFirstRow();

    const tab = new TvvLichSuTabPage(page);
    await tab.assertOnDetailUrl();
    await tab.clickLichSuTab();
    await expect(tab.kpiTongVV).toBeVisible();
    const headers = await tab.getHeaders();
    expect(headers.length).toBeGreaterThan(0);
  });

  test('LDN_FRIV10_TC_004 — Tab "Lịch sử hỗ trợ" có trong bộ tab SCR-IV-03', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    await nav.gotoViaSidebar();
    const rows = await nav.getRowCount();
    test.skip(rows === 0, 'Env: không có TVV — skip');
    await nav.openFirstRow();
    const tab = new TvvLichSuTabPage(page);
    await tab.assertOnDetailUrl();

    const tabNames = [...new Set((await tab.tabs.allInnerTexts()).map((t) => t.trim()))];
    expect(tabNames.some((t) => /Lịch sử/i.test(t))).toBe(true);
  });
});
