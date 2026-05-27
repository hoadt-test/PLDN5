import { Page } from '@playwright/test';
import { HoiDapListLite, RowSummary } from './HoiDapListLite';
import { PhanHoiFormPage, STATUS_LABELS } from './PhanHoiFormPage';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { TestAccount } from '../../../shared/utils/accounts';

/**
 * Cache fresh login trong fixture không giữ được session qua navigate /hoi-dap (BUG-CROSS01-02 OTP bypass).
 * Cách làm việc duy nhất: login lại sát trước khi navigate — khớp pattern fr-ii-03.
 */
export async function freshLoginAndGotoList(page: Page, account: TestAccount): Promise<HoiDapListLite> {
  await new LoginPage(page).loginFull(account);
  const list = new HoiDapListLite(page);
  await list.gotoDirect();
  return list;
}

/**
 * Tìm hồ sơ đầu tiên có status (theo SM-HOIDAP) trong tab "Tất cả" và mở detail
 * bằng CLICK vào link trong table — tránh BUG-CROSS01-02 khi goto URL trực tiếp.
 */
export async function openFirstWithStatus(
  page: Page,
  status: keyof typeof STATUS_LABELS,
  account: TestAccount
): Promise<{ detail: PhanHoiFormPage; row: RowSummary }> {
  const list = await freshLoginAndGotoList(page, account);
  await list.selectTab('Tất cả');
  const rows = await list.getRows();
  const expected = STATUS_LABELS[status];
  const row = rows.find((r) => r.trangThai === expected);
  if (!row || !row.detailHref) {
    throw new Error(
      `Không tìm thấy hồ sơ trạng thái "${expected}". Phân bổ: ${JSON.stringify(
        rows.reduce<Record<string, number>>((m, r) => ((m[r.trangThai] = (m[r.trangThai] || 0) + 1), m), {})
      )}`
    );
  }
  // Click link mã HD trong table (tránh goto URL trực tiếp → redirect login bug)
  const link = page.locator('.ant-table-tbody a', { hasText: row.maHd }).first();
  await link.click();
  await page.waitForLoadState('networkidle');
  const detail = new PhanHoiFormPage(page);
  await detail.waitForLoaded();
  return { detail, row };
}

/**
 * Cố gắng mở form phản hồi: click "Soạn phản hồi" nếu còn visible; handle WRN-PH-01 modal.
 */
export async function openSoanPhanHoi(
  detail: PhanHoiFormPage,
  opts: { confirmWarn?: boolean } = { confirmWarn: true }
): Promise<{ warnShown: boolean }> {
  await detail.clickSoanPhanHoi();
  const warnShown = await detail.isWarnPhanHoiModalVisible(2500);
  if (warnShown && opts.confirmWarn) {
    await detail.confirmWarnPhanHoi();
  }
  return { warnShown };
}

export const LONG_STRING = (n: number, ch = 'a'): string => ch.repeat(n);
