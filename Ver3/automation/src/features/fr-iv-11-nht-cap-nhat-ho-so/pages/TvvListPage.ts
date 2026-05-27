import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class TvvListPage extends BasePage {
  readonly sidebarButton: Locator;
  readonly pageTitle: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebarButton = page.getByRole('button', { name: /Quản lý chuyên gia \/ tư vấn viên/i });
    this.pageTitle = page.getByRole('heading', { name: /Quản lý Tư vấn viên/i });
    this.tableRows = page.locator('table tbody tr');
  }

  async gotoViaSidebar(): Promise<void> {
    // Click sidebar nếu không ở trang danh sách (dù đang ở detail/edit page cùng root).
    const isOnListPage = /\/chuyen-gia-tvv(\/danh-sach)?\/?$/.test(new URL(this.page.url()).pathname);
    if (!isOnListPage) {
      await this.sidebarButton.click();
    }
    await expect(this.pageTitle).toBeVisible({ timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => undefined);
  }

  async openFirstDetail(): Promise<string> {
    const link = this.page.locator('table tbody tr a[href*="/chuyen-gia-tvv/"]').first();
    await link.waitFor({ state: 'visible', timeout: 15_000 });
    await link.click();
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
    const parts = this.page.url().split('/');
    return parts[parts.length - 1];
  }

  async countRows(): Promise<number> {
    return this.tableRows.count();
  }
}
