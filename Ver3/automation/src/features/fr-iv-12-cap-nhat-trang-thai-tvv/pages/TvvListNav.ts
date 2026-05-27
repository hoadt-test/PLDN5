import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Điều hướng SPA-style đến SCR-IV-01 (list) rồi mở chi tiết TVV.
 * Tránh page.goto() vì gây drop session (BUG-CROSS01-02).
 */
export class TvvListNav extends BasePage {
  readonly sidebarQlTvv: Locator;
  readonly tabs: Locator;
  readonly rows: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebarQlTvv = page
      .locator('aside a, aside button, nav a, .ant-menu-item, .ant-menu-submenu-title')
      .filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên|Chuyên gia \/ tư vấn viên/i })
      .first();
    this.tabs = page.locator('.ant-tabs-tab');
    this.rows = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)',
    );
  }

  async navigateToList(): Promise<void> {
    await this.sidebarQlTvv.click({ timeout: 10_000 });
    await this.page.waitForURL(/\/chuyen-gia-tvv/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await this.page.waitForTimeout(500);
  }

  async clickTab(name: string | RegExp): Promise<void> {
    await this.tabs.filter({ hasText: name }).first().click();
    await this.page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    await this.page.waitForTimeout(600);
  }

  async rowCount(): Promise<number> {
    return this.rows.count();
  }

  async openFirstRow(): Promise<string> {
    await expect(this.rows.first()).toBeVisible({ timeout: 15_000 });
    await this.rows.first().locator('a').first().click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    return this.page.url();
  }
}
