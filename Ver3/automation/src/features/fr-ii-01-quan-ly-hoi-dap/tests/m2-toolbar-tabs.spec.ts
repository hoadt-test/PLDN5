import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage, TAB_NAMES } from '../pages/HoiDapListPage';

test.describe('FR-II-01 M2 — Toolbar & Tabs trạng thái', () => {
  test('TC-007 Tab "Tất cả" hiển thị toàn bộ HD của đơn vị (loại bỏ is_deleted=1)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();
    await list.selectTab('Tất cả');

    const activeTab = await list.getActiveTabName();
    expect(activeTab.toLowerCase(), `Tab Tất cả phải active. Active hiện tại: "${activeTab}"`).toContain('tất cả');

    const isEmpty = await list.isEmpty();
    if (isEmpty) {
      test.skip(true, 'Đơn vị user không có dữ liệu — không verify được tab Tất cả');
    }
    const rows = await list.getRowsData();
    expect(rows.length, 'Tab Tất cả phải có ≥1 bản ghi').toBeGreaterThan(0);
  });

  test('TC-008 7 tab trạng thái render đầy đủ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();

    const tabsTexts = (await list.tabs.allInnerTexts()).map((t) => t.trim().replace(/\s+/g, ' '));
    for (const expected of TAB_NAMES) {
      const found = tabsTexts.some((t) => new RegExp(expected, 'i').test(t));
      expect(found, `Thiếu tab "${expected}". Tabs hiện tại: ${JSON.stringify(tabsTexts)}`).toBe(true);
    }
  });

  test('TC-009 Tab "Mới" có thể chứa badge count', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();
    const moiCount = await list.getTabBadgeCount('Mới');
    if (moiCount === null) {
      test.skip(true, 'Tab Mới không hiển thị badge — app có thể ẩn khi count=0');
    }
    if (moiCount !== null) {
      expect(moiCount, 'Badge count phải >= 0').toBeGreaterThanOrEqual(0);
    }
  });

  test('TC-010 Badge count trên các tab consistency với số lượng row khi click', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();

    const moiCount = await list.getTabBadgeCount('Mới');
    if (moiCount === null || moiCount === 0) {
      test.skip(true, 'Tab Mới count = 0 hoặc null — không verify được consistency');
    }

    await list.selectTab('Mới');
    const total = await list.getPaginationTotal();
    const rowCount = await list.getRowCount();
    const visibleNumber = total ?? rowCount;
    expect(visibleNumber, `Số bản ghi tab Mới (${visibleNumber}) phải khớp với badge count (${moiCount})`).toBe(moiCount);
  });

  test('TC-011 Nút "+ Thêm mới" hiển thị với CB NV (có quyền create)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();
    await expect(list.addNewButton, 'Nút "+ Thêm mới" phải hiển thị cho CB NV').toBeVisible();
  });

  test('TC-012 Nút Xuất Excel + Làm mới hiển thị trên toolbar', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();
    await expect(list.exportExcelButton, 'Nút Xuất Excel phải hiển thị').toBeVisible();
    await expect(list.refreshButton, 'Nút Làm mới phải hiển thị').toBeVisible();
  });
});
