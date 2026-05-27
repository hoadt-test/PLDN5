import { Page } from '@playwright/test';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { ThamDinhTabPage } from './ThamDinhTabPage';

/**
 * Navigate list → tab "Mới đăng ký" → click TVV thứ N → click Tab Thẩm định.
 * Trả về instance ThamDinhTabPage + URL detail.
 * Dùng TVV khác nhau giữa test để tránh collision.
 */
export async function openThamDinhForm(
  page: Page,
  opts: { rowIndex?: number; tab?: RegExp } = {},
): Promise<{ td: ThamDinhTabPage; detailUrl: string }> {
  const { rowIndex = 0, tab = /Mới đăng ký/i } = opts;
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();
  await list.clickTab(tab);
  await page.waitForTimeout(800);

  const rows = await list.tableRows.count();
  if (rows <= rowIndex) {
    throw new Error(`Tab "${tab}" chỉ có ${rows} record, không thể pick index ${rowIndex}`);
  }
  await list.tableRows.nth(rowIndex).locator('a').first().click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(500);

  const td = new ThamDinhTabPage(page);
  await td.clickTab();
  await page.waitForTimeout(1200);
  return { td, detailUrl: page.url() };
}
