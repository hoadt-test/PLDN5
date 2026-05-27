import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Helper tối giản cho SCR-IV-01 (danh sách TVV) — chỉ phục vụ điều hướng
 * để vào chi tiết TVV, không test CRUD (đã thuộc FR-IV-01).
 *
 * Direct goto `/chuyen-gia-tvv/danh-sach` bị AuthGuard redirect về /login
 * → luôn đi qua sidebar.
 */
export class TvvListNav extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';
  readonly sidebarLink: Locator;
  readonly tableRows: Locator;
  readonly tabs: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebarLink = page
      .locator('.nav-item, aside a, aside button, .ant-menu-item')
      .filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên|Quản lý tư vấn viên|Chuyên gia.*tư vấn/i })
      .first();
    this.tableRows = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
    );
    this.tabs = page.locator('.ant-tabs-tab');
  }

  async gotoViaSidebar(): Promise<void> {
    await this.sidebarLink.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await this.page
      .waitForSelector('.ant-table-thead, .ant-empty', { timeout: 20_000 })
      .catch(() => {});
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async openFirstRow(): Promise<void> {
    const link = this.tableRows.nth(0).locator('a').first();
    if ((await link.count()) > 0) {
      await link.click();
    } else {
      await this.tableRows.nth(0).click();
    }
    await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    // Quan trọng: đợi tabs SCR-IV-03 ("Hồ sơ" là tab đầu tiên) render — SPA transition async,
    // nếu không đợi sẽ đọc trúng tabs cũ của SCR-IV-01.
    await this.page
      .locator('.ant-tabs-tab')
      .filter({ hasText: /^Hồ sơ$/i })
      .first()
      .waitFor({ state: 'visible', timeout: 15_000 });
  }

  async clickStatusTab(label: string | RegExp): Promise<void> {
    const tab = this.tabs.filter({ hasText: label }).first();
    await tab.click();
    await this.page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
    await this.page.waitForTimeout(600);
  }

  async assertOnList(): Promise<void> {
    await expect(this.page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
  }
}
