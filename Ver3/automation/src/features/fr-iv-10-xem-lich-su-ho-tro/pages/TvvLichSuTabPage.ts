import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Tab "Lịch sử hỗ trợ" trên SCR-IV-03 (Hồ sơ chi tiết TVV).
 *
 * DOM đã recon:
 *   - URL: /chuyen-gia-tvv/{uuid}
 *   - 6 tabs: Hồ sơ · Thẩm định · Năng lực · Lịch sử hỗ trợ · HĐ tư vấn · Đánh giá
 *   - KPI cards: "Tổng vụ việc" · "Đã hoàn thành" · "Điểm trung bình"
 *   - Table headers (9): Mã vụ việc, Tên vụ việc, Doanh nghiệp, Lĩnh vực,
 *     Vai trò, Ngày phân công, Ngày hoàn thành, Kết quả, Đánh giá
 *   - Filter: input[placeholder="Từ ngày"], input[placeholder="Đến ngày"],
 *     ant-select "Trạng thái vụ việc"
 *   - Pagination: .ant-pagination (chỉ render khi có data)
 *   - Tab content không chứa nút C/U/D (read-only).
 */
export class TvvLichSuTabPage extends BasePage {
  readonly tabs: Locator;
  readonly tabLichSu: Locator;
  readonly activePane: Locator;

  readonly kpiTongVV: Locator;
  readonly kpiHoanThanh: Locator;
  readonly kpiDiemTB: Locator;

  readonly tuNgayInput: Locator;
  readonly denNgayInput: Locator;
  readonly trangThaiSelect: Locator;

  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly pagination: Locator;
  readonly timelineRoot: Locator;

  constructor(page: Page) {
    super(page);
    this.tabs = page.locator('.ant-tabs-tab');
    this.tabLichSu = this.tabs.filter({ hasText: /Lịch sử hỗ trợ|Lịch sử/i }).first();
    this.activePane = page.locator('.ant-tabs-tabpane-active').first();

    // KPI cards — scope theo active pane để tránh nhầm tab khác
    this.kpiTongVV = this.activePane.locator('.ant-card-body').filter({ hasText: /Tổng vụ việc/i }).first();
    this.kpiHoanThanh = this.activePane.locator('.ant-card-body').filter({ hasText: /(Đã )?[Hh]oàn thành/i }).first();
    this.kpiDiemTB = this.activePane.locator('.ant-card-body').filter({ hasText: /Điểm trung bình|Điểm đánh giá TB/i }).first();

    this.tuNgayInput = this.activePane.locator('input[placeholder="Từ ngày"]').first();
    this.denNgayInput = this.activePane.locator('input[placeholder="Đến ngày"]').first();
    this.trangThaiSelect = this.activePane
      .locator('.ant-select')
      .filter({ hasText: /Trạng thái vụ việc|Trạng thái/i })
      .first();

    this.table = this.activePane.locator('.ant-table').first();
    this.tableHeaders = this.table.locator('thead th');
    this.tableRows = this.table.locator('tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.pagination = this.activePane.locator('.ant-pagination').first();
    this.timelineRoot = this.activePane.locator('.ant-timeline, [class*="timeline"]').first();
  }

  /** URL pattern của SCR-IV-03 */
  static DETAIL_URL_RE = /\/chuyen-gia-tvv\/[0-9a-f-]{8,}/i;

  async clickLichSuTab(): Promise<void> {
    await this.tabLichSu.click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    // Đợi KPI "Tổng vụ việc" xuất hiện trong active pane
    await this.kpiTongVV.waitFor({ state: 'visible', timeout: 10_000 });
  }

  async getHeaders(): Promise<string[]> {
    const all = await this.tableHeaders.allInnerTexts();
    return all.map((s) => s.trim()).filter((s) => s.length > 0);
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  private parseNumberFromCard(text: string): number {
    const m = text.replace(/[^\d-]/g, ' ').trim().match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }

  async readKpiTongVV(): Promise<number> {
    const text = (await this.kpiTongVV.innerText()).trim();
    return this.parseNumberFromCard(text);
  }

  async readKpiHoanThanh(): Promise<number> {
    const text = (await this.kpiHoanThanh.innerText()).trim();
    return this.parseNumberFromCard(text);
  }

  /** Có thể trả NaN nếu giá trị là "—" */
  async readKpiDiemTB(): Promise<number | null> {
    const text = (await this.kpiDiemTB.innerText()).trim();
    const m = text.match(/(\d+([.,]\d+)?)/);
    if (!m) return null;
    return parseFloat(m[1].replace(',', '.'));
  }

  async kpiDiemTbRawText(): Promise<string> {
    return (await this.kpiDiemTB.innerText()).trim();
  }

  async fillTuNgay(date: string): Promise<void> {
    await this.tuNgayInput.fill(date);
    await this.tuNgayInput.press('Enter');
  }

  async fillDenNgay(date: string): Promise<void> {
    await this.denNgayInput.fill(date);
    await this.denNgayInput.press('Enter');
  }

  async clearTuNgay(): Promise<void> {
    await this.tuNgayInput.fill('');
    await this.tuNgayInput.press('Escape').catch(() => {});
  }

  async clearDenNgay(): Promise<void> {
    await this.denNgayInput.fill('');
    await this.denNgayInput.press('Escape').catch(() => {});
  }

  async selectTrangThai(optionText: string | RegExp): Promise<void> {
    await this.trangThaiSelect.click();
    const re = typeof optionText === 'string' ? new RegExp(optionText, 'i') : optionText;
    const option = this.page.locator('.ant-select-item-option').filter({ hasText: re }).first();
    await option.waitFor({ state: 'visible', timeout: 5_000 });
    await option.click();
    await this.page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
  }

  async clearTrangThai(): Promise<void> {
    // Hover to reveal clear icon, or use keyboard
    const clearIcon = this.trangThaiSelect.locator('.ant-select-clear').first();
    if ((await clearIcon.count()) > 0) {
      await this.trangThaiSelect.hover();
      await clearIcon.click({ force: true }).catch(() => {});
    }
  }

  async getColumnValues(headerLabel: string): Promise<string[]> {
    const headers = await this.getHeaders();
    const idx = headers.findIndex((h) => new RegExp(headerLabel, 'i').test(h));
    if (idx < 0) throw new Error(`Header "${headerLabel}" không tồn tại trong ${JSON.stringify(headers)}`);
    const cells = this.tableRows.locator(`td:nth-child(${idx + 1})`);
    const texts = await cells.allInnerTexts();
    return texts.map((t) => t.trim());
  }

  async getCellText(rowIdx: number, headerLabel: string): Promise<string> {
    const headers = await this.getHeaders();
    const idx = headers.findIndex((h) => new RegExp(headerLabel, 'i').test(h));
    if (idx < 0) throw new Error(`Header "${headerLabel}" không tồn tại`);
    return (await this.tableRows.nth(rowIdx).locator('td').nth(idx).innerText()).trim();
  }

  async getFirstRowMaVuViecLink(): Promise<Locator> {
    return this.tableRows.nth(0).locator('td').nth(0).locator('a').first();
  }

  async hasPagination(): Promise<boolean> {
    return (await this.pagination.count()) > 0 && (await this.pagination.isVisible().catch(() => false));
  }

  async paginationText(): Promise<string> {
    return (await this.pagination.innerText().catch(() => '')).trim();
  }

  async countButtonsInsideTab(): Promise<number> {
    return this.activePane.locator('button, a.ant-btn').count();
  }

  async assertOnDetailUrl(): Promise<void> {
    await expect(this.page).toHaveURL(TvvLichSuTabPage.DETAIL_URL_RE);
  }

  /** Lấy uuid TVV từ URL */
  getTvvUuidFromUrl(): string {
    const m = this.page.url().match(/\/chuyen-gia-tvv\/([0-9a-f-]{8,})/i);
    return m ? m[1] : '';
  }
}
