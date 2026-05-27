import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export type KyBaoCao = 'Tuần' | 'Tháng' | 'Quý' | 'Năm' | 'Khoảng thời gian';

export class BaoCaoStatisticsPage extends BasePage {
  readonly url = '/bao-cao';

  readonly pageHeading: Locator;
  readonly breadcrumbCurrent: Locator;
  readonly refreshButton: Locator;

  readonly loaiBaoCaoCombobox: Locator;
  readonly loaiBaoCaoListbox: Locator;
  readonly loaiBaoCaoEmpty: Locator;
  readonly kyBaoCaoCombobox: Locator;
  readonly thoiGianLabel: Locator;
  readonly donViInput: Locator;

  readonly xemBaoCaoButton: Locator;
  readonly xuatExcelButton: Locator;
  readonly xuatWordButton: Locator;

  readonly kpiCards: Locator;
  readonly chartContainers: Locator;
  readonly dataTable: Locator;
  readonly dataTableRows: Locator;
  readonly dataTableTotalRow: Locator;
  readonly emptyStateMessage: Locator;
  readonly errorToast: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Báo cáo Thống kê', level: 3 });
    this.breadcrumbCurrent = page.locator('nav[aria-label*="Breadcrumb" i], nav').getByText('Báo cáo Thống kê').last();
    this.refreshButton = page.getByRole('button', { name: /Làm mới/i });

    this.loaiBaoCaoCombobox = page.getByRole('combobox', { name: /Loại báo cáo/i });
    this.loaiBaoCaoListbox = page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) [role="listbox"]');
    this.loaiBaoCaoEmpty = page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-empty, .ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-empty');

    this.kyBaoCaoCombobox = page.getByRole('combobox', { name: /Kỳ báo cáo/i });
    this.thoiGianLabel = page.getByText('Thời gian', { exact: true });
    this.donViInput = page.locator('input[disabled][value*="Cục"], input[disabled][value*="Sở"], input[disabled][value*="Bộ"]').first();

    this.xemBaoCaoButton = page.getByRole('button', { name: /Xem báo cáo/i });
    this.xuatExcelButton = page.getByRole('button', { name: /Xuất Excel/i });
    this.xuatWordButton = page.getByRole('button', { name: /Xuất Word/i });

    this.kpiCards = page.locator('.kpi-card, [class*="kpi"], [class*="KpiCard"]');
    this.chartContainers = page.locator('.chart-placeholder, [class*="chart"]');
    this.dataTable = page.locator('table.data-table, table.ant-table, table').first();
    this.dataTableRows = this.dataTable.locator('tbody > tr');
    this.dataTableTotalRow = this.dataTable.locator('tbody > tr').last();
    this.emptyStateMessage = page.getByText(/Không có dữ liệu báo cáo/i);
    this.errorToast = page.locator('.ant-message-error, .ant-notification-notice-error, [class*="error" i]:has-text("ERR-RPT")');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await expect(this.pageHeading).toBeVisible({ timeout: 20_000 });
  }

  async gotoViaSidebar(): Promise<void> {
    const sidebarItem = this.page.getByRole('button', { name: 'Báo cáo thống kê' }).first();
    await sidebarItem.click();
    await this.page.waitForURL(/\/bao-cao(\?|$|\/)/);
    await expect(this.pageHeading).toBeVisible({ timeout: 20_000 });
  }

  async openLoaiBaoCaoDropdown(): Promise<void> {
    await this.loaiBaoCaoCombobox.click();
    await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)', { timeout: 10_000 });
  }

  async getLoaiBaoCaoOptions(): Promise<string[]> {
    const items = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option');
    const count = await items.count();
    if (count === 0) return [];
    return items.allInnerTexts();
  }

  async selectLoaiBaoCao(name: string | RegExp): Promise<void> {
    await this.openLoaiBaoCaoDropdown();
    const opt = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').filter({ hasText: name });
    await opt.first().click();
  }

  async selectKyBaoCao(label: KyBaoCao): Promise<void> {
    await this.kyBaoCaoCombobox.click();
    const opt = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').filter({ hasText: new RegExp(`^${label}$`) });
    await opt.first().click();
  }

  async clickXemBaoCao(): Promise<void> {
    await this.xemBaoCaoButton.click();
  }

  async clickXuatExcel(): Promise<void> {
    await this.xuatExcelButton.click();
  }

  async clickXuatWord(): Promise<void> {
    await this.xuatWordButton.click();
  }

  async expectExportButtonsDisabledBeforeView(): Promise<void> {
    await expect(this.xuatExcelButton).toBeDisabled();
    await expect(this.xuatWordButton).toBeDisabled();
  }

  async fetchLoaiBaoCaoApiResponse(): Promise<{ status: number; bodyChars: number; payload: unknown } | null> {
    return this.page.evaluate(async () => {
      try {
        const resp = await fetch('/api/v1/bao-cao/loai', { credentials: 'include' });
        const text = await resp.text();
        let payload: unknown = text;
        try { payload = JSON.parse(text); } catch {}
        return { status: resp.status, bodyChars: text.length, payload };
      } catch (err) {
        return null;
      }
    });
  }
}
