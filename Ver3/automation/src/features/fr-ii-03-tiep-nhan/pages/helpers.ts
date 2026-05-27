import { Page, expect } from '@playwright/test';
import { HoiDapListPage, RowSummary } from './HoiDapListPage';
import { HoiDapTiepNhanPage, STATUS_LABELS } from './HoiDapTiepNhanPage';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { TestAccount } from '../../../shared/utils/accounts';

/**
 * Bring the SPA to /hoi-dap reliably.
 *
 * Hard navigations (`page.goto('/hoi-dap')`) trigger a full reload that the app's
 * route guard treats as an unauthenticated visit (sessionStorage's auth-store
 * is lost across reloads). The reliable path: do a fresh credentialed login,
 * then use in-app SPA navigation via the sidebar — this preserves the freshly
 * populated sessionStorage and the SPA renders the list with tabs.
 */
export async function gotoHoiDapList(page: Page, account?: TestAccount): Promise<HoiDapListPage> {
  const list = new HoiDapListPage(page);
  if (account) {
    await new LoginPage(page).loginFull(account);
  } else {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
  }
  // Sidebar nav must be visible right after login — wait for it
  await list.navHoiDapButton.waitFor({ state: 'visible', timeout: 30_000 });
  await list.navHoiDapButton.click();
  await page.waitForURL(/\/hoi-dap/);
  await page.waitForLoadState('networkidle');

  // Wait for tabs or table — proves the list rendered post-SPA-nav
  await page
    .waitForFunction(
      () =>
        !!document.querySelector('div[role="tab"]') ||
        !!document.querySelector('.ant-table'),
      { timeout: 15_000 }
    )
    .catch(() => {});
  await list.waitTableReady();
  return list;
}

/**
 * Find the first row matching a status under the "Tất cả" tab and open its detail.
 * Returns the opened detail page POM. Throws if no row found.
 */
export async function openFirstRecordWithStatus(
  page: Page,
  status: keyof typeof STATUS_LABELS,
  account?: TestAccount
): Promise<{ detail: HoiDapTiepNhanPage; row: RowSummary }> {
  const list = await gotoHoiDapList(page, account);
  await list.selectTab('Tất cả');
  const rows = await list.getRows();
  const expectedLabel = STATUS_LABELS[status];
  const row = rows.find((r) => r.trangThai === expectedLabel);
  if (!row || !row.detailHref) {
    throw new Error(
      `Không tìm thấy hồ sơ trạng thái "${expectedLabel}" trong tab Tất cả. Distribution: ${JSON.stringify(
        countByStatus(rows)
      )}`
    );
  }
  // Use in-app SPA navigation (click row link) — hard `goto(detailHref)` triggers
  // a full reload that drops sessionStorage and bounces back to /login.
  await list.openRowByCode(row.maHd);
  const detail = new HoiDapTiepNhanPage(page);
  await detail.waitForLoaded();
  return { detail, row };
}

export function countByStatus(rows: RowSummary[]): Record<string, number> {
  const m: Record<string, number> = {};
  for (const r of rows) m[r.trangThai] = (m[r.trangThai] || 0) + 1;
  return m;
}

/**
 * Click "Tiếp nhận" and assert UI moved to a TIEP_NHAN-like state (status badge,
 * stepper progression, button visibility). Encapsulates Rule SF post-conditions
 * so each TC reads cleanly.
 */
export async function tiepNhanAndAssertSuccess(detail: HoiDapTiepNhanPage): Promise<void> {
  await detail.clickTiepNhan();
  // Post-condition #1: button "Tiếp nhận" no longer visible
  await expect
    .poll(async () => detail.isTiepNhanVisible(2000), {
      message: 'Sau khi tiếp nhận, nút [Tiếp nhận] phải biến mất',
      timeout: 10_000,
    })
    .toBe(false);
  // Post-condition #2: status badge shows "Tiếp nhận" or progressed beyond
  const status = await detail.getStatusTagText();
  expect(['Tiếp nhận', 'Đang xử lý'], `Trạng thái sau Tiếp nhận: "${status}"`).toContain(status);
}
