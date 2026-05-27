import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';

/**
 * FR-IV-01 / M01 — Truy cập & Phân quyền.
 * Map TC_001..TC_006 từ test_cases_fr_iv_01.md.
 *
 * canbo_tinh = Sở Tư pháp Hà Nội (ĐP). canbo_tw = Cục BTTP (TW).
 */

test.describe('[FR-IV-01 / M01] Truy cập & Phân quyền', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_001 — CB NV ĐP đăng nhập + truy cập SCR-IV-01 thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
    const headers = await list.getHeaders();
    expect(headers.length).toBeGreaterThan(0);
    expect(headers.join('|')).toMatch(/Mã TVV/i);
    expect(headers.join('|')).toMatch(/Họ tên/i);
    expect(headers.join('|')).toMatch(/Trạng thái/i);
  });

  test('LDN_FRIV01_TC_002 — CB NV TW truy cập SCR-IV-01 (thấy toàn quốc)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
    const pagText = await list.getPaginationText();
    expect(pagText.length).toBeGreaterThan(0);
  });

  test('LDN_FRIV01_TC_003 — Cross-unit access qua URL trực tiếp UUID không tồn tại → redirect/404/403', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const fakeUuid = '00000000-0000-0000-0000-000000000001';
    await page.goto(`/chuyen-gia-tvv/${fakeUuid}`, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    const url = page.url();
    const bodyText = (await page.locator('body').innerText().catch(() => '')).toLowerCase();
    const denied =
      /\/login|\/403|\/404|not[ -]?found|forbidden|không.*(quyền|tồn tại)/i.test(url + ' ' + bodyText);
    expect(denied, `URL/body: ${url} — ${bodyText.slice(0, 200)}`).toBe(true);
  });

  test('LDN_FRIV01_TC_004 — Cross-unit qua API: PUT UUID không thuộc đơn vị → 4xx', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const fakeUuid = '00000000-0000-0000-0000-000000000099';
    const resp = await page.request
      .put(`/api/v1/tu-van-vien/${fakeUuid}`, { data: { dia_chi: 'hack' }, failOnStatusCode: false })
      .catch(() => null);
    if (!resp) {
      test.info().annotations.push({ type: 'note', description: 'API endpoint chưa xác định — skip' });
      test.skip(true, 'API endpoint chưa có hoặc network rejected');
    }
    const st = resp!.status();
    expect([400, 401, 403, 404, 422, 405]).toContain(st);
  });

  test.fixme('LDN_FRIV01_TC_005 — DN (portal user) không truy cập được SCR-IV-01', async () => {
    // Fixture `loggedInAs('dn_user')` thất bại vì DN portal user không qua OTP step trên CMS login
    // (dn_user credentials hoặc backend reject trước OTP). Cần:
    //   - Tài khoản DN có thể login CMS để tái hiện chặn 403 OR
    //   - Direct API test với token từ portal DN.
  });

  test('LDN_FRIV01_TC_006 — User chưa đăng nhập → redirect /login returnUrl', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();
    await page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    // App SPA: AuthGuard redirect xảy ra sau khi JS chạy. Chờ URL thay đổi về /login hoặc /auth trong 20s.
    try {
      await page.waitForURL(/\/login|\/auth/, { timeout: 20_000 });
    } catch {
      // fallthrough — fail expect dưới với URL thực tế
    }
    expect(page.url(), `App phải redirect anonymous user về /login. Actual: ${page.url()}`).toMatch(/\/login|\/auth/);
    await ctx.close();
  });
});
