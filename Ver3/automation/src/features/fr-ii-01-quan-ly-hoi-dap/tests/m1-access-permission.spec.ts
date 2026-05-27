import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';

test.describe('FR-II-01 M1 — Truy cập & Phân quyền (SCR-II-01)', () => {
  test('TC-001 CB NV truy cập SCR-II-01 — page render đúng + có data hoặc empty state hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();

    await expect(page, 'URL phải là /hoi-dap (không bị redirect login)').toHaveURL(/\/hoi-dap/);
    // Page title có thể nằm trong h1/h2/h3/h4 hoặc breadcrumb — verify ít nhất 1 element chứa text này
    const pageHasTitle = await page.locator('text=/Quản lý hỏi đáp|Hỏi đáp|Quản lý Hỏi đáp/i').first().isVisible().catch(() => false);
    expect(pageHasTitle, 'Page phải có element chứa "Quản lý hỏi đáp" hoặc "Hỏi đáp"').toBe(true);
  });

  test('TC-002 CB NV TW đăng nhập — render đúng + có badge tabs', async ({ loggedInAs }) => {
    const { page: pageTw, account: twAccount } = await loggedInAs('canbo_tw');
    const listTw = new HoiDapListPage(pageTw);
    await listTw.navigateViaMenu();
    await listTw.waitTableReady();

    expect(twAccount.cap, 'Account TW phải có cấp = TW').toBe('TW');
    await expect(pageTw).toHaveURL(/\/hoi-dap/);

    const tabsCount = await listTw.tabs.count();
    expect(tabsCount, 'Page phải có ít nhất các tab trạng thái').toBeGreaterThanOrEqual(7);
  });

  test('TC-006 User chưa đăng nhập truy cập màn — redirect login', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await context.newPage();
    await page.goto('/hoi-dap');
    await page.waitForLoadState('networkidle');
    expect(page.url(), 'Phải redirect về /login khi chưa auth').toMatch(/\/login|\/auth/);
    await context.close();
  });
});
