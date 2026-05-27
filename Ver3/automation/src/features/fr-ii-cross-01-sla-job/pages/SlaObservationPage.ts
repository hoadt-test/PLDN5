import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface SlaRow {
  maHd: string;
  tieuDe: string;
  trangThai: string;
  slaText: string;
  slaBadgeText: string;
}

export class SlaObservationPage extends BasePage {
  readonly url = '/hoi-dap';

  readonly navMenuHoiDap: Locator;
  readonly tableRows: Locator;
  readonly slaColumnTags: Locator;

  constructor(page: Page) {
    super(page);
    this.navMenuHoiDap = page.locator('button.nav-item:has-text("Quản lý hỏi đáp")');
    this.tableRows = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)',
    );
    this.slaColumnTags = page.locator('.ant-table-tbody .ant-tag');
  }

  async gotoViaMenu(): Promise<void> {
    await this.navMenuHoiDap.click();
    await this.page.waitForURL(/\/hoi-dap/, { timeout: 15_000 });
    await this.page.locator('.ant-pro-table-list-toolbar, .ant-table').first().waitFor({ state: 'visible', timeout: 15_000 });
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async getSlaRows(): Promise<SlaRow[]> {
    return this.page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const indexOf = (label: string) =>
        headers.findIndex((h) => (h.innerText || '').trim().toLowerCase().includes(label.toLowerCase()));
      const iMa = indexOf('mã');
      const iTieuDe = indexOf('tiêu đề');
      const iTrangThai = indexOf('trạng thái');
      const iSla = indexOf('sla');
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'),
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const get = (i: number) => (i < 0 ? '' : (tds[i + offset]?.innerText || '').trim());
        const slaCellTag = tds[iSla + offset]?.querySelector('.ant-tag') as HTMLElement | null;
        return {
          maHd: get(iMa),
          tieuDe: get(iTieuDe),
          trangThai: get(iTrangThai),
          slaText: get(iSla),
          slaBadgeText: slaCellTag ? (slaCellTag.innerText || '').trim() : '',
        };
      });
    });
  }

  async getDistinctSlaBadgeTexts(): Promise<string[]> {
    const rows = await this.getSlaRows();
    const set = new Set<string>();
    for (const r of rows) {
      if (r.slaBadgeText) set.add(r.slaBadgeText);
    }
    return Array.from(set);
  }
}
