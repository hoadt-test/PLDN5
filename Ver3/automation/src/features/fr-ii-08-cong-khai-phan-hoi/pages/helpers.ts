import { Page } from '@playwright/test';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { TestAccount } from '../../../shared/utils/accounts';
import { QuanLyHoiDapListPage, TabLabel } from './QuanLyHoiDapListPage';
import { ChiTietHoiDapPage } from './ChiTietHoiDapPage';

/**
 * Cache fresh login trong fixture không giữ được session qua navigate /hoi-dap
 * (BUG-CROSS01-02). Login lại sát trước khi navigate.
 */
export async function freshLoginAndGotoList(
  page: Page,
  account: TestAccount
): Promise<QuanLyHoiDapListPage> {
  await new LoginPage(page).loginFull(account);
  const list = new QuanLyHoiDapListPage(page);
  await list.gotoViaMenu();
  return list;
}

/**
 * Tìm record đầu tiên có trạng thái đúng ở tab. Trả null nếu không có.
 */
export async function findFirstRowInTab(
  list: QuanLyHoiDapListPage,
  tab: TabLabel,
  status?: string
): Promise<{ maHd: string; trangThai: string; detailHref: string | null } | null> {
  await list.selectTab(tab);
  const rows = await list.getRows();
  if (rows.length === 0) return null;
  if (status) {
    return rows.find((r) => r.trangThai === status) || null;
  }
  return rows[0];
}

/**
 * Open detail page bằng cách click eye / link (tránh goto URL trực tiếp sẽ bị auth bug).
 */
export async function openDetail(
  list: QuanLyHoiDapListPage,
  maHd: string
): Promise<ChiTietHoiDapPage> {
  await list.clickEyeByMaHd(maHd);
  const detail = new ChiTietHoiDapPage(list['page']);
  await detail.waitForLoaded();
  return detail;
}

export const LONG_TEXT = (n: number, ch = 'a'): string => ch.repeat(n);

export const VALID_REJECT_REASON = 'Nội dung trả lời chưa đủ căn cứ pháp lý, vui lòng bổ sung Điều 17 Luật DN 2020.';
