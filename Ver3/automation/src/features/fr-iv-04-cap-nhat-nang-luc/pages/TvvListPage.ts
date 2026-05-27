import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';
import { TVV_LIST_URL } from '../data/tvv-fixtures';

export class TvvListPage extends BasePage {
  readonly pageTitle: Locator;
  readonly sidebarButton: Locator;
  readonly searchInput: Locator;
  readonly dataTable: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole('heading', { name: /Quản lý Tư vấn viên/i });
    this.sidebarButton = page.getByRole('button', { name: /Quản lý chuyên gia \/ tư vấn viên/i });
    this.searchInput = page.getByPlaceholder(/từ khóa tìm kiếm/i);
    this.dataTable = page.locator('table').first();
    this.tableRows = page.locator('table tbody tr');
  }

  async gotoViaSidebar(): Promise<void> {
    if (!this.page.url().includes(TVV_LIST_URL)) {
      await this.sidebarButton.click();
    }
    await expect(this.pageTitle).toBeVisible({ timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => undefined);
  }

  async openDetailByName(hoTen: string): Promise<void> {
    await this.page.getByRole('link', { name: hoTen, exact: true }).first().click();
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
  }

  async openDetailByViewLink(): Promise<void> {
    await this.page.getByRole('link', { name: 'Xem', exact: true }).first().click();
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
  }
}
