import { Page, Locator } from '@playwright/test';

/**
 * Helper để tìm bản ghi hỏi đáp theo trạng thái, trả về detail URL / UUID.
 * Tối thiểu hoá import chéo vào FR-II-04 (reuse business logic, not pages).
 */
export interface HoiDapRowRef {
  maHoiDap: string;
  trangThai: string;
  detailHref: string;
  uuid: string;
}

export class HoiDapListHelper {
  private readonly navButton: Locator;

  constructor(private readonly page: Page) {
    this.navButton = page.locator('button.nav-item:has-text("Quản lý hỏi đáp")').first();
  }

  async gotoList(): Promise<void> {
    if (await this.navButton.isVisible().catch(() => false)) {
      await this.navButton.click();
      await this.page.waitForURL(/\/hoi-dap/);
    } else {
      await this.page.goto('/hoi-dap');
    }
    await this.page.waitForLoadState('networkidle');
    await Promise.race([
      this.page.locator('.ant-table-tbody > tr').first().waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {}),
      this.page.locator('.ant-empty').waitFor({ state: 'visible', timeout: 20_000 }).catch(() => {}),
    ]);
  }

  async selectTab(tabName: string): Promise<void> {
    const tab = this.page.locator(`div[role="tab"]:has-text("${tabName}"), .ant-tabs-tab:has-text("${tabName}")`).first();
    if (await tab.isVisible().catch(() => false)) {
      await tab.click();
      await this.page.waitForLoadState('networkidle');
      await this.page.waitForTimeout(800);
    }
  }

  async findRowByStatus(statusRegex: RegExp, maxRows = 30): Promise<HoiDapRowRef | null> {
    const rows = this.page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    const count = Math.min(await rows.count(), maxRows);
    for (let i = 0; i < count; i++) {
      const txt = await rows.nth(i).innerText();
      if (statusRegex.test(txt)) {
        const link = rows.nth(i).locator('a').first();
        const href = (await link.getAttribute('href')) || '';
        const maMatch = txt.match(/HD-\d{8}-\d+/);
        const uuidMatch = href.match(/\/hoi-dap\/([0-9a-f-]+)/);
        return {
          maHoiDap: maMatch ? maMatch[0] : '',
          trangThai: (txt.match(/Mới|Tiếp nhận|Đang xử lý|Chờ phê duyệt|Đã duyệt|Công khai|Hoàn thành|Huỷ/) || [''])[0],
          detailHref: href,
          uuid: uuidMatch ? uuidMatch[1] : '',
        };
      }
    }
    return null;
  }

  /**
   * Tìm row theo status rồi click trực tiếp vào link chi tiết (an toàn hơn goto URL
   * vì SPA router có thể không bind href). Trả về ref để assert sau.
   */
  async findAndOpenRowByStatus(statusRegex: RegExp, maxRows = 30): Promise<HoiDapRowRef | null> {
    const rows = this.page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    const count = Math.min(await rows.count(), maxRows);
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const txt = await row.innerText();
      if (statusRegex.test(txt)) {
        const link = row.locator('a').first();
        const href = (await link.getAttribute('href')) || '';
        const maMatch = txt.match(/HD-\d{8}-\d+/);
        const uuidMatch = href.match(/\/hoi-dap\/([0-9a-f-]+)/);
        await link.click();
        await this.page.waitForURL(/\/hoi-dap\/[0-9a-f-]+/, { timeout: 15_000 });
        await this.page.waitForLoadState('networkidle');
        return {
          maHoiDap: maMatch ? maMatch[0] : '',
          trangThai: (txt.match(/Mới|Tiếp nhận|Đang xử lý|Chờ phê duyệt|Đã duyệt|Công khai|Hoàn thành|Huỷ/) || [''])[0],
          detailHref: href,
          uuid: uuidMatch ? uuidMatch[1] : this.extractUuidFromUrl(),
        };
      }
    }
    return null;
  }

  private extractUuidFromUrl(): string {
    const m = this.page.url().match(/\/hoi-dap\/([0-9a-f-]+)/);
    return m ? m[1] : '';
  }
}
