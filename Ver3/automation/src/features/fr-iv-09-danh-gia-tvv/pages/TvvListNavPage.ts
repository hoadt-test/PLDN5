import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Helper navigation sang SCR-IV-01 (danh sách TVV) và open chi tiết đầu tiên.
 * URL: /chuyen-gia-tvv/danh-sach, detail: /chuyen-gia-tvv/{uuid}
 */
export class TvvListNavPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';
  readonly tableRows: Locator;
  readonly tabs: Locator;

  constructor(page: Page) {
    super(page);
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.tabs = page.locator('.ant-tabs-tab');
  }

  async gotoViaSidebar(): Promise<void> {
    const parent = this.page
      .locator('a, button, .ant-menu-item, .ant-menu-submenu-title')
      .filter({ hasText: /Chuyên gia|Tư vấn viên/i })
      .first();
    if (await parent.count()) await parent.click().catch(() => {});
    await this.page.waitForTimeout(800);
    const child = this.page
      .locator('a, .ant-menu-item, button')
      .filter({ hasText: /Quản lý.*(chuyên gia|tư vấn viên)/i })
      .first();
    if (await child.count()) await child.click().catch(() => {});
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 }).catch(() => {});
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await this.waitTable();
  }

  async waitTable(): Promise<void> {
    await this.page.waitForSelector('.ant-table-thead, .ant-empty', { timeout: 20_000 });
    await this.page.waitForTimeout(800);
  }

  async rowCount(): Promise<number> {
    return this.tableRows.count();
  }

  /** Click row đầu tiên (Họ tên link → /chuyen-gia-tvv/{uuid}) + chờ detail load. */
  async openFirstTvvDetail(): Promise<string> {
    const link = this.tableRows.first().locator('td a').first();
    const cnt = await link.count();
    if (cnt > 0) {
      await link.click();
    } else {
      await this.tableRows.first().locator('td').nth(3).click();
    }
    await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 12_000 }).catch(() => {});
    await this.page.waitForSelector('.ant-tabs-tab:has-text("Đánh giá")', { timeout: 20_000 });
    await this.page.waitForTimeout(1200);
    return this.page.url();
  }

  async clickTabByName(name: string | RegExp): Promise<void> {
    await this.page.locator('.ant-tabs-tab').filter({ hasText: name }).first().click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await this.page.waitForTimeout(500);
  }
}
