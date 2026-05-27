import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Minimal SCR-II-01 list helper — only what FR-II-03 needs:
 *   • navigate to /hoi-dap
 *   • pick a tab
 *   • read rows (mã HD + trạng thái + detail href)
 *   • open a record's detail by mã HD
 *
 * Convention: FRs do not import each other. FR-II-04's full-featured list page
 * is intentionally NOT reused here.
 */
export interface RowSummary {
  maHd: string;
  trangThai: string;
  detailHref: string | null;
}

export class HoiDapListPage extends BasePage {
  readonly url = '/hoi-dap';
  readonly navHoiDapButton: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly tableEmpty: Locator;

  constructor(page: Page) {
    super(page);
    this.navHoiDapButton = page.locator('button.nav-item:has-text("Quản lý hỏi đáp")');
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.tableEmpty = page.locator('.ant-table-tbody .ant-table-placeholder, .ant-empty-description');
  }

  async navigateViaMenu(): Promise<void> {
    await this.navHoiDapButton.waitFor({ state: 'visible', timeout: 30_000 });
    await this.navHoiDapButton.click();
    await this.page.waitForURL(/\/hoi-dap/);
    await this.page.waitForLoadState('networkidle');
    await this.waitTableReady();
  }

  /**
   * Direct goto with retry against /403 redirect after fresh login.
   */
  async gotoDirect(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
    if (/\/403|\/login/.test(this.page.url())) {
      // try via menu instead
      await this.navigateViaMenu();
      return;
    }
    await this.waitTableReady();
  }

  async selectTab(name: 'Tất cả' | 'Mới' | 'Đang xử lý' | 'Chờ phê duyệt' | 'Đã duyệt'): Promise<void> {
    const tab = this.page.locator('div[role="tab"]').filter({ hasText: new RegExp(`^${name}$`, 'i') }).first();
    await tab.click();
    await this.waitTableReady();
  }

  async waitTableReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page
      .waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 10_000 })
      .catch(() => {});
  }

  async getRows(): Promise<RowSummary[]> {
    return this.page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      const idxMa = headers.findIndex((h) => /Mã HD/i.test(h.innerText || ''));
      const idxTt = headers.findIndex((h) => /Trạng thái/i.test(h.innerText || ''));
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const link = tr.querySelector('a[href*="/hoi-dap/"]') as HTMLAnchorElement | null;
        return {
          maHd: idxMa >= 0 ? (tds[idxMa + offset]?.innerText || '').trim() : '',
          trangThai: idxTt >= 0 ? (tds[idxTt + offset]?.innerText || '').trim() : '',
          detailHref: link ? link.getAttribute('href') : null,
        };
      });
    });
  }

  async findRowByStatus(status: string): Promise<RowSummary | null> {
    const rows = await this.getRows();
    return rows.find((r) => r.trangThai === status) || null;
  }

  async isEmpty(): Promise<boolean> {
    const placeholderVisible = await this.tableEmpty.first().isVisible().catch(() => false);
    const rows = await this.tableRows.count();
    return placeholderVisible || rows === 0;
  }

  async openRowByCode(maHd: string): Promise<void> {
    const link = this.page.locator('.ant-table-tbody a', { hasText: maHd }).first();
    await link.click();
    await this.page.waitForLoadState('networkidle');
  }
}
