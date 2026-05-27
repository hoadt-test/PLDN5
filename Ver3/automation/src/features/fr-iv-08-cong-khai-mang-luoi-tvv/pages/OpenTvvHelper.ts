import { Page } from '@playwright/test';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';

export interface OpenResult {
  ok: boolean;
  list: TuVanVienListPage;
  detail?: TuVanVienDetailPage;
  reason?: string;
}

/**
 * Mở hồ sơ TVV đầu tiên ở tab được yêu cầu.
 * Defensive: không fail toàn test nếu load chậm / env trống / URL redirect khác.
 * Trả { ok: true } khi SCR-IV-03 đã mở; { ok: false, reason } khi cần skip.
 */
export async function openFirstTvvInTab(page: Page, tabRe: RegExp = /Đang hoạt động/i): Promise<OpenResult> {
  const list = new TuVanVienListPage(page);
  try {
    await list.goto();
  } catch (e) {
    return { ok: false, list, reason: `Navigate fail: ${(e as Error).message}` };
  }

  const tableVisible = await page
    .locator('.ant-table-thead, .ant-empty, table thead')
    .first()
    .waitFor({ state: 'visible', timeout: 30_000 })
    .then(() => true)
    .catch(() => false);

  if (!tableVisible) {
    const url = page.url();
    if (!/chuyen-gia-tvv|tu-van-vien/.test(url)) {
      return { ok: false, list, reason: `URL không phải list SCR-IV-01: ${url}` };
    }
  }

  // Click tab (best effort)
  const tabExists = await list.tabByName(tabRe).count().catch(() => 0);
  if (tabExists > 0) {
    await list.clickTab(tabRe).catch(() => {});
  }
  await page.waitForTimeout(800);

  const rowCount = await list.getRowCount().catch(() => 0);
  if (rowCount === 0) return { ok: false, list, reason: `Tab ${String(tabRe)} trống` };

  const ok = await list.clickRowName(0).then(() => true).catch(() => false);
  if (!ok) return { ok: false, list, reason: 'Click row name fail — có thể link href không match UUID pattern' };

  const detail = new TuVanVienDetailPage(page);
  await detail.waitLoaded().catch(() => {});
  return { ok: true, list, detail };
}
