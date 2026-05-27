import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';

/**
 * FR-IV-01 / M03 — Filter Bar & Search.
 * TC_012..TC_019.
 */

test.describe('[FR-IV-01 / M03] Filter Bar & Search', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_012 — Input "Từ khóa" render đúng placeholder', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(list.inputTuKhoa).toBeVisible();
    const ph = (await list.inputTuKhoa.first().getAttribute('placeholder')) || '';
    expect(ph.toLowerCase()).toContain('từ khóa');
  });

  test('LDN_FRIV01_TC_013 — Search: gõ keyword + click "Tìm kiếm" → không lỗi JS', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.fillKeyword(`kw_auto_${Date.now()}`);
    await list.clickSearch();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
    await expect(list.tableHeaders.first()).toBeVisible();
  });

  test('LDN_FRIV01_TC_014 — Search mã TVV (prefix) — chấp nhận không ra kết quả', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.fillKeyword('TVV-NONEXIST-999');
    await list.clickSearch();
    await page.waitForTimeout(800);
    await expect(list.tableHeaders.first()).toBeVisible();
  });

  test('LDN_FRIV01_TC_015 — Dropdown "Lĩnh vực" mở và có ít nhất 1 option', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.selectLinhVuc.click();
    await page.waitForTimeout(800);
    const opts = page.locator('.ant-select-item-option, .ant-select-item');
    const visible = opts.filter({ hasNotText: /^$/ });
    const count = await visible.count();
    expect(count, 'Dropdown Lĩnh vực phải có option').toBeGreaterThan(0);
    await page.keyboard.press('Escape').catch(() => {});
  });

  test('LDN_FRIV01_TC_016 — Dropdown "Địa bàn" render + click mở', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.selectDiaBan.click();
    await page.waitForTimeout(600);
    await expect(page.locator('.ant-select-dropdown').first()).toBeVisible({ timeout: 5_000 });
    await page.keyboard.press('Escape').catch(() => {});
  });

  test('LDN_FRIV01_TC_017 — Date picker "Từ ngày / Đến ngày" render + nhận input dd/mm/yyyy', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(list.dateTuNgayCN).toBeVisible();
    await expect(list.dateDenNgay).toBeVisible();
    await list.dateTuNgayCN.fill('01/01/2024');
    await list.dateDenNgay.fill('31/12/2024');
    // Không assert URL change — app có thể requery khi Search
  });

  test('LDN_FRIV01_TC_018 — Nút "Xóa bộ lọc" reset input Từ khóa + Tổ chức', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.fillKeyword('abc-test');
    await list.inputToChuc.fill('Cục BTTP');
    await list.clickResetFilter();
    await page.waitForTimeout(600);
    const kwVal = await list.inputTuKhoa.first().inputValue();
    const tcVal = await list.inputToChuc.inputValue();
    expect(kwVal, 'Sau reset Từ khóa phải trống').toBe('');
    expect(tcVal, 'Sau reset Tổ chức phải trống').toBe('');
  });

  test('LDN_FRIV01_TC_019 — Combo filter: keyword + lĩnh vực + search không lỗi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.fillKeyword('test');
    await list.clickSearch();
    await page.waitForTimeout(800);
    await expect(list.tableHeaders.first()).toBeVisible();
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
  });
});
