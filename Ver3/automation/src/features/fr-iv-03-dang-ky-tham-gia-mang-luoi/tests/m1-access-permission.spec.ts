import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';

test.describe('FR-IV-03 · M1 — Truy cập & Phân quyền', () => {
  test.setTimeout(120_000);

  test('TC-01 [HP] CB TW mở danh sách TVV thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(list.heading).toBeVisible({ timeout: 10_000 });
    await expect(list.addButton).toBeVisible();
  });

  test('TC-02 [HP] CB TW mở form "Thêm mới TVV"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    const form = new TvvFormPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAdd();
    await form.waitLoaded();
    await expect(form.saveButton).toBeVisible();
  });

  test('TC-03 [Sec] Chưa đăng nhập → redirect /login', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();
    await page.goto('/chuyen-gia-tvv/tao-moi', { waitUntil: 'domcontentloaded' });
    await page.waitForURL(/\/login/, { timeout: 20_000 });
    expect(page.url()).toContain('/login');
    await ctx.close();
  });

  test('TC-04 [Phân quyền] CB_TINH thấy danh sách TVV (không 403)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const url = page.url();
    expect(url, 'URL phải là /chuyen-gia-tvv/danh-sach').toContain('/chuyen-gia-tvv');
    await expect(list.heading).toBeVisible({ timeout: 10_000 });
  });

  test.fixme('TC-05 [UC41] NHT đăng ký qua chuyên trang — chuyên trang chưa implement', async () => {
    // Blocker: nht_user login → /403. Chuyên trang NHT đăng ký TVV (UC41) chưa có route công khai.
    // Nếu/khi implement chuyên trang, enable test này.
  });
});
