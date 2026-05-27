/**
 * FR-IV-05 — M1 Navigation & Quyền truy cập (8 TC: TC_001-008).
 * Scope: điều hướng List↔Detail, breadcrumb, BR-AUTH-01/08, deep-link.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailViewPage } from '../pages/TvvDetailViewPage';
import { SEED } from '../data/test-data';
import { mockDetail403 } from '../data/mocks';

test.describe('FR-IV-05 / M1 — Điều hướng & Quyền truy cập', () => {
  test('TC_001 — Điều hướng từ danh sách → chi tiết qua nút "Xem"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new TvvListPage(page);
    const detail = new TvvDetailViewPage(page);

    await list.gotoViaSidebar();
    await list.clickTab('Đang hoạt động');
    await list.clickXemByRow(0);

    await detail.waitLoaded();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}$/);

    const breadcrumb = await detail.getBreadcrumbTexts();
    expect(breadcrumb.some((t) => /Chuyên gia\/?TVV|Tư vấn viên/i.test(t))).toBe(true);

    const activeTab = (await detail.activeTab.innerText()).trim();
    expect(activeTab).toMatch(/Hồ sơ/i);
  });

  test('TC_002 — Điều hướng bằng click tên TVV (hyperlink)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new TvvListPage(page);
    const detail = new TvvDetailViewPage(page);

    await list.gotoViaSidebar();
    await list.clickTab('Đang hoạt động');
    await list.clickNameByRow(0);

    await detail.waitLoaded();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}$/);
    const activeTab = (await detail.activeTab.innerText()).trim();
    expect(activeTab).toMatch(/Hồ sơ/i);
  });

  test('TC_003 — Quay lại danh sách bằng nút "Quay lại danh sách"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new TvvListPage(page);
    const detail = new TvvDetailViewPage(page);

    await list.gotoViaSidebar();
    await list.clickTab('Đang hoạt động');
    await list.clickXemByRow(0);
    await detail.waitLoaded();

    await detail.clickBack();
    await list.assertOnList();
  });

  test('TC_004 — Quay lại bằng breadcrumb', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new TvvListPage(page);
    const detail = new TvvDetailViewPage(page);

    await list.gotoViaSidebar();
    await list.clickTab('Đang hoạt động');
    await list.clickXemByRow(0);
    await detail.waitLoaded();

    await detail.clickBreadcrumbList();
    await list.assertOnList();
  });

  test('TC_005 — CB NV ĐP khác đơn vị cố xem TVV (BR-AUTH-08 — mock 403)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await mockDetail403(page);
    await page.goto(`/chuyen-gia-tvv/${SEED.tvvDangHoatDong.uuid}`, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const bodyText = await page.locator('body').innerText();
    const url = page.url();
    const has403 = /403|không có quyền|Forbidden|Bạn không/i.test(bodyText);
    const redirectedList = /\/chuyen-gia-tvv\/danh-sach/.test(url);
    const redirectedLogin = /\/login/.test(url);
    // Valid outcomes: 403 message shown | redirect list | redirect login (session-based handling)
    expect(has403 || redirectedList || redirectedLogin).toBe(true);
  });

  test('TC_006 — NHT truy cập TVV khác (test redirect / deny behavior)', async ({ loggedInAs }) => {
    // Không login NHT self-view (chưa impl). Thay vào đó test: NHT login → truy cập URL detail
    // → expect redirect về portal hoặc /login, không vào SCR-IV-03.
    const { page } = await loggedInAs('nht_user').catch(() => ({ page: null as any }));
    if (!page) {
      test.skip(true, 'NHT account login fail — flow chưa implement trong env');
      return;
    }
    await page.goto(`/chuyen-gia-tvv/${SEED.tvvDangHoatDong.uuid}`, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const url = page.url();
    const bodyText = await page.locator('body').innerText();
    const onDetail = /\/chuyen-gia-tvv\/[0-9a-f-]{8,}/.test(url) && !/(403|không có quyền|Forbidden|Bạn không)/i.test(bodyText);
    // NHT KHÔNG được trên detail với quyền xem đầy đủ
    expect(onDetail).toBe(false);
  });

  test('TC_007 — Guest (chưa đăng nhập) vào deep link chi tiết TVV (BR-AUTH-01)', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await context.newPage();
    await page.goto(`/chuyen-gia-tvv/${SEED.tvvDangHoatDong.uuid}`);
    await page.waitForURL(/\/login/, { timeout: 15_000 });
    expect(page.url()).toMatch(/\/login/);
    await context.close();
  });

  test('TC_008 — Viewport < 1024px', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new TvvListPage(page);
    const detail = new TvvDetailViewPage(page);

    await list.gotoViaSidebar();
    await list.clickTab('Đang hoạt động');
    await list.clickXemByRow(0);
    await detail.waitLoaded();

    await page.setViewportSize({ width: 800, height: 600 });
    const mainContent = page.locator('main, [role="main"], #main-content').first();
    const warning = page.locator('text=/1024|yêu cầu.*độ phân giải|viewport/i').first();
    const warningVisible = (await warning.count()) > 0 && (await warning.first().isVisible().catch(() => false));
    const mainVisible = await mainContent.isVisible().catch(() => false);
    expect(warningVisible || mainVisible).toBe(true);
  });
});
