import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-01 — Danh sách Tư vấn viên (navigate-only subset cho FR-IV-05).
 * URL: /chuyen-gia-tvv/danh-sach
 */
export class TvvListPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';

  readonly tabs: Locator;
  readonly tableRows: Locator;
  readonly detailLinks: Locator;
  readonly btnXoaBoLoc: Locator;

  constructor(page: Page) {
    super(page);
    this.tabs = page.locator('.ant-tabs-tab');
    this.tableRows = page.locator('.ant-table-tbody > tr.ant-table-row');
    this.detailLinks = page.locator('.ant-table-tbody a[href*="/chuyen-gia-tvv/"]');
    this.btnXoaBoLoc = page.locator('button').filter({ hasText: /^\s*Xóa bộ lọc\s*$/i }).first();
  }

  async gotoViaSidebar(): Promise<void> {
    const sidebar = this.page.locator('.nav-item, aside button, aside a').filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
    await sidebar.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await this.page.waitForSelector('.ant-table-thead, .ant-empty', { timeout: 20_000 });
  }

  async clickTab(name: string | RegExp): Promise<void> {
    await this.tabs.filter({ hasText: name }).first().click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async getDetailHrefByName(ten: string): Promise<string | null> {
    const link = this.page.locator('.ant-table-tbody a').filter({ hasText: ten }).first();
    if ((await link.count()) === 0) return null;
    return link.getAttribute('href');
  }

  async getFirstDetailHref(): Promise<string | null> {
    const cnt = await this.detailLinks.count();
    if (cnt === 0) return null;
    const hrefs = new Set<string>();
    for (let i = 0; i < cnt; i++) {
      const h = await this.detailLinks.nth(i).getAttribute('href');
      if (h && !/chinh-sua/.test(h)) hrefs.add(h);
    }
    return [...hrefs][0] ?? null;
  }

  async clickXemByRow(rowIdx = 0): Promise<void> {
    const row = this.tableRows.nth(rowIdx);
    const btnXem = row.locator('a', { hasText: /^Xem$/ }).first();
    if (await btnXem.count()) {
      await btnXem.click();
    } else {
      await row.locator('a[href*="/chuyen-gia-tvv/"]').first().click();
    }
    await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}$/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async clickNameByRow(rowIdx = 0): Promise<void> {
    const row = this.tableRows.nth(rowIdx);
    const nameLink = row.locator('a[href*="/chuyen-gia-tvv/"]:not([href*="chinh-sua"])').first();
    await nameLink.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}$/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async assertOnList(): Promise<void> {
    await expect(this.page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
  }
}
