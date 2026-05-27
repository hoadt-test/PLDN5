import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';

/**
 * FR-IV-01 / M02 — Toolbar & 5 Tabs trạng thái.
 * TC_007..TC_011.
 */

test.describe('[FR-IV-01 / M02] Toolbar & Tabs trạng thái', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_007 — 5 tab trạng thái render đúng theo SM-TVV', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const tabTexts = await list.tabs.allInnerTexts();
    const combined = tabTexts.join(' | ').toLowerCase();
    for (const expected of ['đang hoạt động', 'tạm dừng', 'mới đăng ký', 'chờ thẩm định', 'chờ phê duyệt']) {
      expect(combined, `Tab "${expected}" phải tồn tại. Actual: ${combined}`).toContain(expected);
    }
  });

  test('LDN_FRIV01_TC_008 — Click qua từng tab → không báo lỗi, load đúng URL', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const names = ['Tạm dừng', 'Mới đăng ký', 'Chờ thẩm định', 'Chờ phê duyệt', 'Đang hoạt động'];
    for (const n of names) {
      await list.clickTab(new RegExp(n, 'i'));
      await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
      await expect(list.tableHeaders.first()).toBeVisible({ timeout: 10_000 });
    }
  });

  test('LDN_FRIV01_TC_009 — Tab "Mới đăng ký" có count/badge (nếu có data)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const tab = list.tabByName(/Mới đăng ký/i);
    await expect(tab).toBeVisible();
    const t = (await tab.innerText()).trim();
    expect(t).toMatch(/Mới đăng ký/i);
  });

  test('LDN_FRIV01_TC_010 — CB NV có quyền: nút "Thêm TVV" và "Xuất Excel" render', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(list.btnThemTvv).toBeVisible();
    await expect(list.btnXuatExcel).toBeVisible();
  });

  test('LDN_FRIV01_TC_011 — Role QTHT cũng vào được SCR-IV-01 (read/admin)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('qtht_dp');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
    const headers = await list.getHeaders();
    expect(headers.length).toBeGreaterThan(0);
  });
});
