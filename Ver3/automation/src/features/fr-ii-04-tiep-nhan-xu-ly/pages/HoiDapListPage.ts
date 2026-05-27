import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export const EXPECTED_COLUMNS_SPEC = [
  'Mã hỏi đáp',
  'Nội dung',
  'Lĩnh vực',
  'Trạng thái',
  'Ngày tạo',
  'Hạn SLA',
  'Mức cảnh báo SLA',
  'Người phân công',
  'Thời hạn',
  'Trạng thái luân chuyển',
];

export const EXPECTED_COLUMNS_APP = [
  'Mã HD',
  'Tiêu đề / Nội dung',
  'Lĩnh vực PL',
  'Người gửi',
  'Kênh',
  'Trạng thái',
  'SLA / Thời hạn',
  'Ngày tạo',
  'Hành động',
];

export interface RowData {
  maHd: string;
  tieuDe: string;
  linhVuc: string;
  nguoiGui: string;
  kenh: string;
  trangThai: string;
  sla: string;
  ngayTao: string;
  detailHref: string | null;
}

export class HoiDapListPage extends BasePage {
  readonly url = '/hoi-dap';

  readonly navHoiDapButton: Locator;
  readonly keywordInput: Locator;
  readonly linhVucSelect: Locator;
  readonly trangThaiSelect: Locator;
  readonly kenhSelect: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly searchButton: Locator;
  readonly clearFilterButton: Locator;
  readonly refreshButton: Locator;
  readonly addNewButton: Locator;
  readonly exportExcelButton: Locator;
  readonly tabs: Locator;
  readonly tabTatCa: Locator;
  readonly tabMoi: Locator;
  readonly tabDangXuLy: Locator;
  readonly tabChoPheDuyet: Locator;
  readonly tabDaDuyet: Locator;
  readonly tabCongKhai: Locator;
  readonly tabHoanThanh: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly tableEmptyPlaceholder: Locator;
  readonly pagination: Locator;
  readonly paginationPageSizeSelect: Locator;
  readonly paginationNextButton: Locator;
  readonly paginationPrevButton: Locator;

  constructor(page: Page) {
    super(page);
    this.navHoiDapButton = page.locator('button.nav-item:has-text("Quản lý hỏi đáp")');
    this.keywordInput = page.locator('input[placeholder="Nhập từ khóa tìm kiếm..."]');
    this.linhVucSelect = this.selectorByLabel('Lĩnh vực PL');
    this.trangThaiSelect = this.selectorByLabel('Trạng thái');
    this.kenhSelect = this.selectorByLabel('Kênh tiếp nhận');
    this.fromDateInput = page.locator('input[placeholder="Chọn từ ngày"]');
    this.toDateInput = page.locator('input[placeholder="Chọn đến ngày"]');
    this.searchButton = page.getByRole('button', { name: 'Tìm kiếm' });
    this.clearFilterButton = page.getByRole('button', { name: /Xóa bộ lọc/i });
    this.refreshButton = page.getByRole('button', { name: /Làm mới/i });
    this.addNewButton = page.getByRole('button', { name: /Thêm mới/i });
    this.exportExcelButton = page.getByRole('button', { name: /Xuất Excel/i });
    this.tabs = page.locator('div[role="tab"]');
    this.tabTatCa = page.locator('div[role="tab"]:has-text("Tất cả")');
    this.tabMoi = page.locator('div[role="tab"]', { hasText: /^Mới$/ });
    this.tabDangXuLy = page.locator('div[role="tab"]:has-text("Đang xử lý")');
    this.tabChoPheDuyet = page.locator('div[role="tab"]:has-text("Chờ phê duyệt")');
    this.tabDaDuyet = page.locator('div[role="tab"]:has-text("Đã duyệt")');
    this.tabCongKhai = page.locator('div[role="tab"]:has-text("Công khai")');
    this.tabHoanThanh = page.locator('div[role="tab"]:has-text("Hoàn thành")');
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.tableEmptyPlaceholder = page.locator('.ant-table-tbody .ant-table-placeholder, .ant-empty-description');
    this.pagination = page.locator('.ant-pagination');
    this.paginationPageSizeSelect = page.locator('.ant-pagination .ant-select.ant-pagination-options-size-changer');
    this.paginationNextButton = page.locator('.ant-pagination-next');
    this.paginationPrevButton = page.locator('.ant-pagination-prev');
  }

  private selectorByLabel(label: string): Locator {
    return this.page
      .locator('.ant-form-item, .ant-row')
      .filter({ has: this.page.locator(`label:has-text("${label}")`) })
      .locator('.ant-select')
      .first();
  }

  async navigateViaMenu(): Promise<void> {
    await this.navHoiDapButton.click();
    await this.page.waitForURL(/\/hoi-dap/);
    await this.page.waitForLoadState('networkidle');
  }

  async gotoDirect(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async selectTab(name: 'Tất cả' | 'Mới' | 'Đang xử lý' | 'Chờ phê duyệt' | 'Đã duyệt' | 'Công khai' | 'Hoàn thành'): Promise<void> {
    const tab = this.page.locator('div[role="tab"]').filter({ hasText: new RegExp(`^${name}$`, 'i') }).first();
    await tab.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForFunction(() => {
      return !document.querySelector('.ant-table-spinning') && !document.querySelector('.ant-spin-spinning');
    }, { timeout: 10_000 }).catch(() => {});
  }

  async typeKeyword(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(500);
  }

  async clickClearFilter(): Promise<void> {
    await this.clearFilterButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(500);
  }

  async clickRefresh(): Promise<void> {
    await this.refreshButton.click();
    await this.page.waitForTimeout(800);
  }

  async selectLinhVuc(text: string): Promise<void> {
    await this.linhVucSelect.click();
    const option = this.page.locator('.ant-select-item-option', { hasText: new RegExp(`^${text}$`, 'i') }).first();
    await option.click();
    await this.page.waitForTimeout(300);
  }

  async fillFromDate(ddMmYyyy: string): Promise<void> {
    await this.fromDateInput.click();
    await this.fromDateInput.fill(ddMmYyyy);
    await this.page.keyboard.press('Escape');
  }

  async fillToDate(ddMmYyyy: string): Promise<void> {
    await this.toDateInput.click();
    await this.toDateInput.fill(ddMmYyyy);
    await this.page.keyboard.press('Escape');
  }

  async getHeaderTexts(): Promise<string[]> {
    return (await this.tableHeaders.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async isEmpty(): Promise<boolean> {
    const placeholderVisible = await this.tableEmptyPlaceholder.first().isVisible().catch(() => false);
    const rows = await this.getRowCount();
    return placeholderVisible || rows === 0;
  }

  async getRowsData(): Promise<RowData[]> {
    return this.page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const byHeader = (label: string) => {
          const i = headers.findIndex((h) => (h.innerText || '').trim() === label);
          if (i < 0) return '';
          return (tds[i + offset]?.innerText || '').trim();
        };
        const linkEl = tr.querySelector('a[href*="/hoi-dap/"]') as HTMLAnchorElement | null;
        return {
          maHd: byHeader('Mã HD'),
          tieuDe: byHeader('Tiêu đề / Nội dung'),
          linhVuc: byHeader('Lĩnh vực PL'),
          nguoiGui: byHeader('Người gửi'),
          kenh: byHeader('Kênh'),
          trangThai: byHeader('Trạng thái'),
          sla: byHeader('SLA / Thời hạn'),
          ngayTao: byHeader('Ngày tạo'),
          detailHref: linkEl ? linkEl.getAttribute('href') : null,
        };
      });
    });
  }

  async getColumnValues(columnLabel: string): Promise<string[]> {
    return this.page.evaluate((label) => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const headerIdx = headers.findIndex((h) => (h.innerText || '').trim() === label);
      if (headerIdx < 0) return [] as string[];
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        if (tds.length === headers.length) return (tds[headerIdx]?.innerText || '').trim();
        const offset = tds.length - headers.length;
        return (tds[headerIdx + offset]?.innerText || '').trim();
      });
    }, columnLabel);
  }

  async openRecordByCode(code: string): Promise<string | null> {
    const link = this.page.locator('.ant-table-tbody a', { hasText: code }).first();
    const href = await link.getAttribute('href');
    await link.click();
    await this.page.waitForLoadState('networkidle');
    return href;
  }

  async openFirstRecord(): Promise<{ href: string; code: string } | null> {
    const firstLink = this.page.locator('.ant-table-tbody a[href*="/hoi-dap/"]').first();
    if (!(await firstLink.count())) return null;
    const href = (await firstLink.getAttribute('href')) || '';
    const code = (await firstLink.textContent())?.trim() || '';
    await firstLink.click();
    await this.page.waitForLoadState('networkidle');
    return { href, code };
  }

  async changePageSize(size: number): Promise<void> {
    const trigger = this.page.locator('.ant-pagination-options .ant-select-selector').first();
    await trigger.click();
    await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)');
    await this.page
      .locator('.ant-select-item-option:not(.ant-select-item-option-disabled)')
      .filter({ hasText: new RegExp(`^${size}\\s*/`) })
      .first()
      .click();
    await this.page.waitForTimeout(500);
  }

  async getCurrentPageSize(): Promise<number | null> {
    const item = this.page.locator('.ant-pagination-options .ant-select-selection-item').first();
    if (!(await item.count())) return null;
    const text = ((await item.innerText()) || '').trim();
    const m = text.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }

  async getPaginationInfoText(): Promise<string> {
    const info = this.page.locator('.ant-pagination-total-text, [class*="pagination-info"]').first();
    if (await info.count()) return (await info.innerText()).trim();
    return '';
  }

  async clickHeaderSort(headerText: string): Promise<void> {
    const header = this.tableHeaders.filter({ hasText: new RegExp(headerText, 'i') }).first();
    await header.click();
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(500);
  }

  async waitTableReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForFunction(() => !document.querySelector('.ant-spin-spinning'), {
      timeout: 10_000,
    }).catch(() => {});
  }

  async getActiveTabName(): Promise<string> {
    const active = this.page.locator('.ant-tabs-tab-active div[role="tab"]').first();
    return ((await active.innerText()) || '').trim();
  }
}
