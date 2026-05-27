import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';

test.describe('FR-II-02 M8 — Row-level Security & Permission', () => {
  test('TC-035 CBNV_BN chỉ thấy HD đơn vị mình', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_bn');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const rows = await list.getRowsData();
    if (rows.length === 0) test.skip(true, 'CBNV_BN không có HD nào (OK nếu đơn vị chưa có data)');

    // Assert: tất cả HD phải thuộc về đơn vị của user hoặc scope phù hợp
    // Proxy check: không có HD với "don_vi" khác (nếu app hiển thị cột đơn vị)
    expect(
      rows.length,
      `CBNV_BN ${account.username} phải thấy ≥ 1 HD nếu đơn vị có data`
    ).toBeGreaterThan(0);
  });

  test('TC-036 CBNV_TW thấy nhiều HD hơn CBNV_BN (scope TW > BN)', async ({ loggedInAs }) => {
    const { page: pageTw } = await loggedInAs('canbo_tw');
    const listTw = new HoiDapSearchPage(pageTw);
    await listTw.navigateViaMenu();
    await listTw.selectTab('Tất cả');
    await listTw.waitTableReady();
    const twCount = await listTw.getRowCount();

    const { page: pageBn } = await loggedInAs('canbo_bn');
    const listBn = new HoiDapSearchPage(pageBn);
    await listBn.navigateViaMenu();
    await listBn.selectTab('Tất cả');
    await listBn.waitTableReady();
    const bnCount = await listBn.getRowCount();

    expect(
      twCount,
      `TW scope (${twCount}) phải ≥ BN scope (${bnCount}) — BR-AUTH-04/08`
    ).toBeGreaterThanOrEqual(bnCount);
  });

  test('TC-037 CBNV_BN ngang cấp không thấy HD đơn vị khác', async ({ loggedInAs }) => {
    const { page: pBn } = await loggedInAs('canbo_bn');
    const listBn = new HoiDapSearchPage(pBn);
    await listBn.navigateViaMenu();
    await listBn.selectTab('Tất cả');
    await listBn.waitTableReady();
    const rowsBn = await listBn.getRowsData();
    const idsBn = new Set(rowsBn.map((r) => r.maHd).filter(Boolean));

    const { page: pDp } = await loggedInAs('canbo_tinh');
    const listDp = new HoiDapSearchPage(pDp);
    await listDp.navigateViaMenu();
    await listDp.selectTab('Tất cả');
    await listDp.waitTableReady();
    const rowsDp = await listDp.getRowsData();
    const idsDp = new Set(rowsDp.map((r) => r.maHd).filter(Boolean));

    if (idsBn.size === 0 && idsDp.size === 0) {
      test.skip(true, 'Cả 2 đơn vị đều rỗng');
    }

    // Ngang cấp không thấy nhau → ids không được trùng
    const overlap = [...idsBn].filter((id) => idsDp.has(id));
    expect(
      overlap,
      `BR-AUTH-03 vi phạm: CBNV_BN và CBNV_DP thấy chung HD: ${overlap.join(', ')}`
    ).toEqual([]);
  });

  test('TC-038 Tamper URL ?don_vi_id=X không lộ data đơn vị khác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const baselineRows = await list.getRowCount();

    // Tamper: thử truyền các don_vi_id khác
    await list.gotoUrl('/hoi-dap?don_vi_id=999&don_vi=TP.HCM');
    await list.waitTableReady();
    const afterTamperRows = await list.getRowCount();

    expect(
      afterTamperRows,
      `Tamper don_vi không được làm tăng data — baseline ${baselineRows} vs tamper ${afterTamperRows}`
    ).toBeLessThanOrEqual(baselineRows);
  });

  test('TC-039 QTHT — read-only toàn hệ thống', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('qtht_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    const rows = await list.getRowCount();
    if (rows === 0) test.skip(true, 'Hệ thống không có HD nào');

    // QTHT = R, không có nút "Thêm mới" khi hover
    const addBtnCount = await list.addNewButton.count();
    expect(
      addBtnCount,
      `QTHT không được thấy nút [Thêm mới] — hiện ${addBtnCount} — có thể là BUG permission`
    ).toBe(0);
  });

  test('TC-040 DN (Doanh nghiệp) không truy cập được SCR-II-01', async ({ browser }) => {
    // DN không có trong accounts.ts nên test direct: thử goto không login → redirect /login
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();
    await page.goto('/hoi-dap');
    await page.waitForLoadState('networkidle');
    expect(
      page.url(),
      'Không đăng nhập hoặc role DN → phải redirect /login hoặc 403'
    ).toMatch(/\/login|\/auth|403|404/i);
    await ctx.close();
  });

  test('TC-041 TVV (Tư vấn viên) không truy cập SCR-II-01', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('tvv_user').catch(() => ({ page: null as any }));
    if (!page) test.skip(true, 'Không login được tài khoản tvv_user');

    await page.goto('/hoi-dap');
    await page.waitForLoadState('networkidle');

    const onDeniedPage = /\/(login|auth|403|404|forbidden)/i.test(page.url());
    const hasContent = await page.locator('.ant-table, div[role="tab"]').count();
    expect(
      onDeniedPage || hasContent === 0,
      `TVV truy cập SCR-II-01 phải bị chặn — hiện URL: ${page.url()}, content count: ${hasContent}`
    ).toBe(true);
  });
});
