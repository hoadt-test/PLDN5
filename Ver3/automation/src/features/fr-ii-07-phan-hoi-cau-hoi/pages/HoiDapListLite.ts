import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface RowSummary {
  maHd: string;
  trangThai: string;
  detailHref: string | null;
}

export class HoiDapListLite extends BasePage {
  readonly url = '/hoi-dap';
  readonly tableRows: Locator;
  readonly navHoiDapButton: Locator;

  constructor(page: Page) {
    super(page);
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.navHoiDapButton = page.locator('button.nav-item:has-text("Quản lý hỏi đáp")');
  }

  async navigateViaMenu(): Promise<void> {
    await this.navHoiDapButton.waitFor({ state: 'visible', timeout: 30_000 });
    await this.navHoiDapButton.click();
    await this.page.waitForURL(/\/hoi-dap/);
    await this.page.waitForLoadState('networkidle');
    await this.waitTableReady();
  }

  async gotoDirect(): Promise<void> {
    // Ưu tiên click menu nếu đã ở trong app (ví dụ /dashboard sau login).
    // Chỉ goto trực tiếp nếu thật sự thoát khỏi UI hoặc đang ở trang khác.
    const currentUrl = this.page.url();
    if (/\/dashboard|\/hoi-dap|\/quan-tri/.test(currentUrl)) {
      try {
        await this.navigateViaMenu();
        return;
      } catch {
        // Fallthrough to direct goto
      }
    }
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
    if (/\/403|\/login/.test(this.page.url())) {
      await this.navigateViaMenu();
      return;
    }
    await this.waitTableReady();
  }

  async waitTableReady(): Promise<void> {
    await this.page
      .waitForFunction(
        () =>
          !!document.querySelector('div[role="tab"]') ||
          !!document.querySelector('.ant-table-tbody tr'),
        { timeout: 15_000 }
      )
      .catch(() => {});
    await this.page
      .waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 10_000 })
      .catch(() => {});
  }

  async selectTab(name: 'Tất cả' | 'Mới' | 'Đang xử lý' | 'Chờ phê duyệt' | 'Đã duyệt'): Promise<void> {
    const tab = this.page
      .locator('div[role="tab"]')
      .filter({ hasText: new RegExp(`^${name}$`, 'i') })
      .first();
    await tab.click();
    await this.waitTableReady();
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
}
