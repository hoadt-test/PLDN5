import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export const HT_HEADERS = [
  'Mã HD',
  'Tiêu đề / Nội dung',
  'Lĩnh vực PL',
  'Người gửi',
  'Kênh',
  'Trạng thái',
  'SLA / Thời hạn',
  'Ngày tạo',
  'Hành động',
] as const;

export const HT_TAB_STATUSES = ['Đã duyệt', 'Công khai', 'Hoàn thành'] as const;
export type HtStatus = typeof HT_TAB_STATUSES[number];

export interface HtRow {
  maHd: string;
  tieuDe: string;
  linhVuc: string;
  nguoiGui: string;
  kenh: string;
  trangThai: string;
  sla: string;
  ngayTao: string;
  hanhDong: string;
  detailHref: string | null;
}

export class CauHoiDaXuLyPage extends BasePage {
  readonly url = '/hoi-dap';

  readonly navHoiDapButton: Locator;
  readonly pageHeading: Locator;

  readonly keywordInput: Locator;
  readonly linhVucSelect: Locator;
  readonly trangThaiSelect: Locator;
  readonly kenhSelect: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly searchButton: Locator;
  readonly clearFilterButton: Locator;

  readonly addNewButton: Locator;
  readonly exportExcelButton: Locator;
  readonly refreshButton: Locator;

  readonly tabs: Locator;
  readonly tabHoanThanh: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly tableEmptyPlaceholder: Locator;
  readonly pagination: Locator;
  readonly paginationTotalText: Locator;

  constructor(page: Page) {
    super(page);
    this.navHoiDapButton = page.locator('button.nav-item:has-text("Quản lý hỏi đáp"), a:has-text("Quản lý hỏi đáp")').first();
    this.pageHeading = page.locator('h4.ant-typography', { hasText: /Quản lý hỏi đáp/i }).first();

    this.keywordInput = page.locator('input#keyword, input[placeholder*="từ khóa" i]').first();
    this.linhVucSelect = this.selectByLabel('Lĩnh vực PL');
    this.trangThaiSelect = this.selectByLabel('Trạng thái');
    this.kenhSelect = this.selectByLabel('Kênh tiếp nhận');
    this.fromDateInput = page.locator('input[placeholder="Chọn từ ngày"]');
    this.toDateInput = page.locator('input[placeholder="Chọn đến ngày"]');
    this.searchButton = page.getByRole('button', { name: 'Tìm kiếm' });
    this.clearFilterButton = page.getByRole('button', { name: /Xóa bộ lọc/i });

    this.addNewButton = page.getByRole('button', { name: /Thêm mới/i });
    this.exportExcelButton = page.getByRole('button', { name: /Xuất Excel/i });
    this.refreshButton = page.getByRole('button', { name: /Làm mới/i });

    this.tabs = page.locator('.ant-tabs-tab');
    this.tabHoanThanh = this.tabs.filter({ hasText: /^Hoàn thành/i }).first();
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.tableEmptyPlaceholder = page.locator('.ant-table-tbody .ant-table-placeholder, .ant-empty-description');
    this.pagination = page.locator('.ant-pagination');
    this.paginationTotalText = page.locator('.ant-pagination-total-text').first();
  }

  private selectByLabel(label: string): Locator {
    return this.page
      .locator('.ant-form-item, .ant-row')
      .filter({ has: this.page.locator(`label:has-text("${label}")`) })
      .locator('.ant-select')
      .first();
  }

  async navigateViaMenu(): Promise<void> {
    if (await this.navHoiDapButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.navHoiDapButton.click();
      await this.page.waitForURL(/\/hoi-dap/, { timeout: 15_000 });
    } else {
      await this.page.goto(this.url);
    }
    await this.waitTableReady();
  }

  async waitTableReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
    await this.page
      .waitForFunction(() => !document.querySelector('.ant-spin-spinning') && !document.querySelector('.ant-table-spinning'), {
        timeout: 15_000,
      })
      .catch(() => {});
  }

  async selectTabHoanThanh(): Promise<void> {
    await this.tabHoanThanh.scrollIntoViewIfNeeded().catch(() => {});
    await this.tabHoanThanh.click();
    await this.page.waitForURL(/tab=hoan-thanh/, { timeout: 10_000 }).catch(() => {});
    // Wait for the active tab to actually be "Hoàn thành" (URL can update before DOM state)
    await this.page
      .waitForFunction(() => {
        const active = document.querySelector('.ant-tabs-tab-active');
        return !!active && /Hoàn thành/i.test((active as HTMLElement).innerText || '');
      }, { timeout: 10_000 })
      .catch(() => {});
    await this.waitTableReady();
  }

  async getActiveTabName(): Promise<string> {
    const active = this.page.locator('.ant-tabs-tab-active').first();
    return ((await active.innerText().catch(() => '')) || '').trim();
  }

  async typeKeyword(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
  }

  async clearKeyword(): Promise<void> {
    await this.keywordInput.fill('');
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
    await this.waitTableReady();
  }

  async clickClearFilter(): Promise<void> {
    if (await this.clearFilterButton.isVisible().catch(() => false)) {
      await this.clearFilterButton.click();
      await this.waitTableReady();
    }
  }

  async clickRefresh(): Promise<void> {
    await this.refreshButton.click();
    await this.waitTableReady();
  }

  async selectLinhVuc(text: string): Promise<boolean> {
    await this.linhVucSelect.click();
    await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)', { timeout: 5_000 }).catch(() => {});
    const option = this.page
      .locator('.ant-select-item-option:not(.ant-select-item-option-disabled)')
      .filter({ hasText: new RegExp(text, 'i') })
      .first();
    if (!(await option.count())) {
      await this.page.keyboard.press('Escape');
      return false;
    }
    await option.click();
    return true;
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

  async getRowsData(): Promise<HtRow[]> {
    return this.page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      const findByHeader = (label: string): number => headers.findIndex((h) => (h.innerText || '').trim() === label);
      const idx = {
        maHd: findByHeader('Mã HD'),
        tieuDe: findByHeader('Tiêu đề / Nội dung'),
        linhVuc: findByHeader('Lĩnh vực PL'),
        nguoiGui: findByHeader('Người gửi'),
        kenh: findByHeader('Kênh'),
        trangThai: findByHeader('Trạng thái'),
        sla: findByHeader('SLA / Thời hạn'),
        ngayTao: findByHeader('Ngày tạo'),
        hanhDong: findByHeader('Hành động'),
      };
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const cellAt = (i: number) => (i < 0 ? '' : (tds[i + offset]?.innerText || '').trim());
        const linkEl = tr.querySelector('a[href*="/hoi-dap/"]') as HTMLAnchorElement | null;
        return {
          maHd: cellAt(idx.maHd),
          tieuDe: cellAt(idx.tieuDe),
          linhVuc: cellAt(idx.linhVuc),
          nguoiGui: cellAt(idx.nguoiGui),
          kenh: cellAt(idx.kenh),
          trangThai: cellAt(idx.trangThai),
          sla: cellAt(idx.sla),
          ngayTao: cellAt(idx.ngayTao),
          hanhDong: cellAt(idx.hanhDong),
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
        const offset = tds.length - headers.length;
        return (tds[headerIdx + offset]?.innerText || '').trim();
      });
    }, columnLabel);
  }

  async getPaginationTotal(): Promise<number | null> {
    const text = ((await this.paginationTotalText.innerText().catch(() => '')) || '').trim();
    const m = text.match(/\/\s*(\d+)\s*mục/i);
    if (m) return parseInt(m[1], 10);
    // Empty dataset: pagination may be hidden → check empty placeholder
    if (await this.isEmpty()) return 0;
    return null;
  }

  async getPaginationText(): Promise<string> {
    return ((await this.paginationTotalText.innerText().catch(() => '')) || '').trim();
  }

  async changePageSize(size: number): Promise<boolean> {
    const trigger = this.page.locator('.ant-pagination-options .ant-select-selector').first();
    if (!(await trigger.count())) return false;
    await trigger.click();
    await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)', { timeout: 3_000 }).catch(() => {});
    const opt = this.page
      .locator('.ant-select-item-option:not(.ant-select-item-option-disabled)')
      .filter({ hasText: new RegExp(`^${size}\\s*/`) })
      .first();
    if (!(await opt.count())) {
      await this.page.keyboard.press('Escape');
      return false;
    }
    await opt.click();
    await this.waitTableReady();
    return true;
  }

  async getCurrentPageSize(): Promise<number | null> {
    // Strategy 1: ant-select inside pagination-options
    const item = this.page.locator('.ant-pagination-options .ant-select-selection-item').first();
    if (await item.count()) {
      const text = ((await item.innerText()) || '').trim();
      const m = text.match(/(\d+)/);
      if (m) return parseInt(m[1], 10);
    }
    // Strategy 2: read from pagination text "20 / trang"
    const pagerText = ((await this.pagination.innerText().catch(() => '')) || '').trim();
    const m2 = pagerText.match(/(\d+)\s*\/\s*trang/i);
    return m2 ? parseInt(m2[1], 10) : null;
  }

  async gotoPage(n: number): Promise<boolean> {
    const item = this.page.locator(`.ant-pagination-item-${n}`).first();
    if (!(await item.count())) return false;
    await item.click();
    await this.waitTableReady();
    return true;
  }

  async clickHeaderSort(headerLabel: string): Promise<void> {
    const header = this.tableHeaders.filter({ hasText: new RegExp(headerLabel, 'i') }).first();
    await header.click();
    await this.waitTableReady();
  }

  async getToastErrors(): Promise<string[]> {
    return this.page.locator('.ant-notification-notice-error, .ant-message-error').allInnerTexts();
  }

  async getFromDateValidationMessage(): Promise<string> {
    const err = this.page
      .locator('.ant-form-item-has-error .ant-form-item-explain-error, .ant-form-item-explain-error')
      .first();
    return ((await err.innerText().catch(() => '')) || '').trim();
  }

  async clickDetailByIndex(index = 0): Promise<string | null> {
    const link = this.page.locator('.ant-table-tbody a[href*="/hoi-dap/"]').nth(index);
    const href = await link.getAttribute('href');
    await link.click();
    await this.page.waitForURL(/\/hoi-dap\/[^?]+/, { timeout: 15_000 });
    await this.waitTableReady();
    return href;
  }

  async clickDetailByMaHd(maHd: string): Promise<string | null> {
    const link = this.page.locator('.ant-table-tbody a[href*="/hoi-dap/"]', { hasText: maHd }).first();
    if (!(await link.count())) return null;
    const href = await link.getAttribute('href');
    await link.click();
    await this.page.waitForURL(/\/hoi-dap\/[^?]+/, { timeout: 15_000 });
    await this.waitTableReady();
    return href;
  }

  async getActionsCellForRow(index = 0): Promise<string[]> {
    const cell = this.tableRows.nth(index).locator('td').last();
    const buttons = cell.locator('button, a');
    const texts = await buttons.allInnerTexts();
    return texts.map((t) => t.trim()).filter(Boolean);
  }

  async getBatchActionBarTexts(): Promise<string[]> {
    const bar = this.page.locator('.ant-pro-table-alert, .ant-table-selection-column ~ *, [class*="batch-action"]');
    return (await bar.allInnerTexts().catch(() => [])).map((t) => t.trim()).filter(Boolean);
  }
}
