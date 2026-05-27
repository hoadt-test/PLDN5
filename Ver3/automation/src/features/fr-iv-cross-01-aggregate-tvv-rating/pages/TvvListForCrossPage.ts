import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-01 — danh sách TVV. Sử dụng cho FR-IV-CROSS-01 để verify cột "Điểm ĐG" sync.
 * URL: /chuyen-gia-tvv/danh-sach
 */
export class TvvListForCrossPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';
  readonly pageTitle: Locator;
  readonly tableRows: Locator;
  readonly tableHeaders: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.getByRole('heading', { name: /Quản lý.*Tư vấn viên/i });
    this.tableRows = page.locator('table tbody tr').filter({ hasNot: page.locator('img[alt="Trống"]') });
    this.tableHeaders = page.locator('table thead th');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  }

  async gotoViaSidebar(): Promise<void> {
    const sidebar = this.page.getByRole('button', { name: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
    await sidebar.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async waitLoaded(): Promise<void> {
    await Promise.race([
      this.pageTitle.waitFor({ state: 'visible', timeout: 20_000 }),
      this.page.waitForSelector('.ant-table-thead, .ant-empty', { timeout: 20_000 }),
    ]);
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async clickRowByMaTvv(maTvv: string): Promise<void> {
    const deadline = Date.now() + 20_000;
    while (Date.now() < deadline) {
      const row = await this.findRowByMaTvv(maTvv);
      if (row) {
        await row.locator('td a').first().click();
        await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 20_000 });
        await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
        return;
      }
      await this.page.waitForTimeout(1000);
    }
    throw new Error(`Không tìm thấy TVV ${maTvv} để click sau 20s — table có thể chưa render xong`);
  }

  async getHeaders(): Promise<string[]> {
    return (await this.tableHeaders.allInnerTexts()).map((s) => s.trim());
  }

  async findRowByMaTvv(maTvv: string): Promise<Locator | null> {
    const row = this.tableRows.filter({ hasText: maTvv }).first();
    if ((await row.count()) === 0) return null;
    return row;
  }

  async getDiemDGCell(maTvv: string): Promise<string> {
    const headers = await this.getHeaders();
    const idx = headers.findIndex((h) => /Điểm ĐG/i.test(h));
    if (idx < 0) throw new Error(`Cột "Điểm ĐG" không có trong headers: ${headers.join(', ')}`);
    const row = await this.findRowByMaTvv(maTvv);
    if (!row) throw new Error(`Không tìm thấy TVV ${maTvv} trong danh sách`);
    return (await row.locator('td').nth(idx).innerText()).trim();
  }

  async parseDiemDG(maTvv: string): Promise<number | null> {
    const raw = await this.getDiemDGCell(maTvv);
    const m = raw.match(/(\d+(\.\d+)?)/);
    return m ? parseFloat(m[1]) : null;
  }
}
