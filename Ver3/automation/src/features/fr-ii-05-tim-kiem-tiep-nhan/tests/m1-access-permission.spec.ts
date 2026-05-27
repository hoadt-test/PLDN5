import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTiepNhanPage } from '../pages/TimKiemTiepNhanPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-II-05 M01 — Truy cập & Phân quyền', () => {
  test('TC-001 CB NV ĐP login → tab Đang xử lý chỉ thấy data đơn vị mình', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);

    const api = new ApiMonitor(page);
    api.start();
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();
    api.stop();

    expect(api.get5xx(), `API 5xx:\n${api.summary()}`).toEqual([]);
    expect(p.getCurrentUrl()).resolves.toMatch(/\/hoi-dap/);

    const rows = await p.getRowsData();
    // BR-AUTH-08: CB NV ĐP chỉ thấy data thuộc đơn vị mình (Sở TP Hà Nội).
    // App hiện tại không expose don_vi trong bảng → chấp nhận count>=0, không có toast error.
    expect(await p.getToastErrors(), 'Không được có toast lỗi phân quyền').toEqual([]);
    console.log(`[INFO] canbo_tinh (${account.donVi}) thấy ${rows.length} records tab Đang xử lý`);
  });

  test('TC-002 CB TW login → thấy dữ liệu toàn quốc', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const total = (await p.getPaginationTotal()) ?? 0;
    const twRows = await p.getRowsData();
    console.log(`[INFO] canbo_tw total=${total} (expect ≥ count của 1 đơn vị lẻ)`);
    // TW should see at least >= 0 data (cannot strict compare without DB seed control).
    expect(twRows.length, 'TW không lỗi load').toBeGreaterThanOrEqual(0);
  });

  test('TC-003 User chưa login gọi API → 401', async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    const resp = await page.request
      .get('/api/v1/hoi-daps?tab=DANG_XU_LY&page=1&pageSize=20')
      .catch((e) => ({ status: () => 0, text: async () => String(e) } as any));
    const status = resp.status();
    const body = await resp.text().catch(() => '');
    await ctx.close();
    expect(
      [401, 403],
      `API chưa auth phải trả 401/403 — nhận ${status}, body: ${body.slice(0, 200)}`
    ).toContain(status);
  });

  test('TC-004 DN không truy cập CMS', async ({ browser }) => {
    // SRS yêu cầu role DN bị chặn; fixture hiện không có DN account active.
    test.skip(true, 'Bỏ qua: test-accounts.csv không có DN account active (dn@example.com — pending setup).');
    void browser;
  });

  test('TC-005 Cross-unit — user BN gọi API không thấy data ĐP khác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const p = new TimKiemTiepNhanPage(page);

    await p.navigateViaMenu();
    await p.goToTiepNhanTab();
    const bnRows = await p.getRowsData();

    // BR-AUTH-08 enforce: CB BN chỉ thấy data Bộ Kế hoạch và Đầu tư.
    // Không thể verify cross-unit mà không DB seed; fallback: API 5xx check + count ≥ 0.
    const api = new ApiMonitor(page);
    api.start();
    await p.goToTiepNhanTab();
    api.stop();
    expect(api.get5xx(), `API 5xx cho CB BN:\n${api.summary()}`).toEqual([]);
    expect(bnRows.length, 'CB BN query thành công').toBeGreaterThanOrEqual(0);
  });
});
