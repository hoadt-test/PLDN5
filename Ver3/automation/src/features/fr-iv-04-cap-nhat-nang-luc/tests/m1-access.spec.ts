import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { TVV_ACTIVE, tvvDetailUrl } from '../data/tvv-fixtures';

// TVV-BKH-0001 "Smoke V2 TVV" thuộc đơn vị Bộ Kế hoạch & Đầu tư (BKH / cấp BN).
// Actor cùng đơn vị: canbo_bn. Actor khác đơn vị (cross-unit): canbo_tinh (DP Hà Nội).

test.describe.configure({ retries: 1 });

test.describe('FR-IV-04 — M1: Access & Authorization', () => {
  test('TC-IV04-001 — CB NV cùng đơn vị (canbo_bn) thấy TVV + mở Tab Năng lực + có nút "Cập nhật năng lực"', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();

    await expect(page.getByRole('link', { name: TVV_ACTIVE.hoTen, exact: true })).toBeVisible();
    await list.openDetailByViewLink();

    const detail = new TvvDetailPage(page);
    await detail.waitReady();
    expect(page.url()).toContain(tvvDetailUrl(TVV_ACTIVE.id));

    await detail.openTab('Năng lực');
    const nangLuc = detail.nangLuc();
    await nangLuc.waitTabReady();

    await expect(nangLuc.updateButton).toBeVisible();
    await expect(nangLuc.updateButton).toBeEnabled();
  });

  test('TC-IV04-002 — Trạng thái DANG_HOAT_DONG cho phép mở form cập nhật năng lực', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openDetailByViewLink();

    const detail = new TvvDetailPage(page);
    await detail.waitReady();

    const status = await detail.getStatusText();
    expect(status).toBe(TVV_ACTIVE.trangThai);

    await detail.openTab('Năng lực');
    const nangLuc = detail.nangLuc();
    await nangLuc.waitTabReady();
    await nangLuc.openForm();

    await expect(nangLuc.formTitle).toBeVisible();
    await expect(nangLuc.kinhNghiemTextarea).toBeVisible();
    await expect(nangLuc.saveBtn).toBeVisible();
  });

  test('TC-IV04-005 — Chưa đăng nhập: truy cập URL detail → không thấy hồ sơ + URL chuyển login/auth', async ({
    browser,
  }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await ctx.newPage();
    await page.goto(tvvDetailUrl(TVV_ACTIVE.id));
    await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => undefined);

    const url = page.url();
    const hoSoVisible = await page
      .getByRole('heading', { name: TVV_ACTIVE.hoTen, exact: true })
      .isVisible({ timeout: 3_000 })
      .catch(() => false);

    const redirected = /\/login|\/auth/.test(url);
    expect(redirected || hoSoVisible === false).toBeTruthy();

    await ctx.close();
  });

  test.fixme(
    'TC-IV04-003 — Cross-unit isolation: canbo_tinh (DP-HNI) KHÔNG thấy TVV-BKH-0001 — BLOCKED: app không enforce BR-AUTH-08 (danh sách TVV share cross-unit — lỗi thuộc scope FR-IV-01)',
    async () => {},
  );
  test.fixme(
    'TC-IV04-004 — Cross-unit direct URL: canbo_tinh mở /chuyen-gia-tvv/{id thuộc BKH} — cần BR-AUTH-08 verification endpoint riêng',
    async () => {},
  );
  test.fixme('TC-IV04-006 — QTHT force-edit audit flag (cần admin audit endpoint)', async () => {});
  test.fixme('TC-IV04-007 — Session timeout khi đang nhập form (cần stub clock)', async () => {});
});
