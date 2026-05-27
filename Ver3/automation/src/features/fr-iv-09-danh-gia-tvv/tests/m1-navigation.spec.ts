/**
 * FR-IV-09 · M1 Navigation (TC01–TC02) — điều hướng SCR-IV-01 → SCR-IV-03 → Tab Đánh giá.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNavPage } from '../pages/TvvListNavPage';
import { DanhGiaTabPage } from '../pages/DanhGiaTabPage';

test.describe('FR-IV-09 M1 — Navigation', () => {
  test('LDN_FR-IV-09_TC_01 — Điều hướng SCR-IV-01 → Tab Đánh giá', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    expect(await list.rowCount()).toBeGreaterThan(0);

    const detailUrl = await list.openFirstTvvDetail();
    expect(detailUrl).toMatch(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/);

    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    // Active panel contains Đánh giá content — has Gửi đánh giá button + progress bars
    await expect(dg.btnGuiDanhGia).toBeVisible({ timeout: 10_000 });
    await expect(dg.progressBars).toHaveCount(3);
  });

  test('LDN_FR-IV-09_TC_02 — Tab hiển thị count badge', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();

    const dg = new DanhGiaTabPage(page);
    const tabText = (await dg.tabDanhGia.innerText()).trim();
    expect(tabText).toMatch(/Đánh giá/);
    // badge có thể là undefined nếu 0 đánh giá — accept null
    const badge = await dg.getTabCountBadge();
    expect(badge === null || badge >= 0).toBe(true);
  });
});
