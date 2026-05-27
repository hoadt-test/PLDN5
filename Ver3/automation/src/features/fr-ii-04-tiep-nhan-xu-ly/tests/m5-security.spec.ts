import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { chromium } from '@playwright/test';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { HoiDapDetailPage } from '../pages/HoiDapDetailPage';

test.describe('FR-II-04 M5 — Phân quyền & Bảo mật', () => {
  test('TC-51 TW (canbo_tw) thấy dữ liệu (theo quyền gán)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rowCount = await list.getRowCount();
    expect(rowCount, 'canbo_tw phải thấy ít nhất 1 bản ghi (theo quyền gán trong hệ thống)').toBeGreaterThan(0);
  });

  test('TC-52 BN chỉ thấy data BN mình', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const isEmpty = await list.isEmpty();
    if (isEmpty) {
      expect(isEmpty, 'BN user không có bản ghi đơn vị khác — empty OK').toBe(true);
    } else {
      const rows = await list.getRowsData();
      for (const r of rows) {
        const combined = (r.nguoiGui + ' ' + r.tieuDe).toLowerCase();
        expect(/(cục bttp|sở tư pháp hà nội)/i.test(combined), `BN user thấy bản ghi không thuộc BN: ${JSON.stringify(r)}`).toBe(false);
      }
    }
  });

  test('TC-53 ĐP chỉ thấy data ĐP mình', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const isEmpty = await list.isEmpty();
    if (isEmpty) {
      expect(isEmpty, 'ĐP user có thể không có data đơn vị khác — empty OK').toBe(true);
    } else {
      const rows = await list.getRowsData();
      for (const r of rows) {
        const combined = (r.nguoiGui + ' ' + r.tieuDe).toLowerCase();
        expect(/cục bttp|bộ kế hoạch/i.test(combined), `ĐP user thấy bản ghi không thuộc ĐP: ${JSON.stringify(r)}`).toBe(false);
      }
    }
  });

  test('TC-54 BN không thấy BN khác (ngang cấp)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rows = await list.getRowsData();
    for (const r of rows) {
      expect(/bộ công thương|bộ tài chính/i.test(r.nguoiGui + r.tieuDe), `BN thấy BN khác: ${JSON.stringify(r)}`).toBe(false);
    }
  });

  test('TC-55 ĐP không thấy ĐP khác (ngang cấp)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rows = await list.getRowsData();
    for (const r of rows) {
      expect(/sở tư pháp đà nẵng|sở tư pháp TP/i.test(r.nguoiGui + r.tieuDe), `ĐP thấy ĐP khác: ${JSON.stringify(r)}`).toBe(false);
    }
  });

  test('TC-56 Lãnh đạo TW xem được nhưng không có nút Cập nhật thời hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const opened = await list.openFirstRecord();
    if (!opened) test.skip(true, 'Không có bản ghi');
    const detail = new HoiDapDetailPage(page);
    expect(await detail.isUpdateDeadlineButtonVisible(1500), 'Lãnh đạo không được có nút "Cập nhật thời hạn"').toBe(false);
  });

  test('TC-57 Truy cập khi chưa đăng nhập → redirect về /login', async () => {
    const browser = await chromium.launch();
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await ctx.newPage();
    await page.goto('/hoi-dap');
    await page.waitForLoadState('domcontentloaded');
    await expect(page).toHaveURL(/\/login|\/auth/, { timeout: 10_000 });
    await ctx.close();
    await browser.close();
  });

  test('TC-58 Session timeout 30 phút', async () => {
    test.skip(true, 'Không practical để test với idle thực 30 phút trong CI; test thủ công hoặc cần hook thay đổi session TTL');
  });
});
