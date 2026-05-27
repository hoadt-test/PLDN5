import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * POM cho FR-II-05 — Tìm kiếm hỏi đáp đã tiếp nhận (UC14).
 *
 * App không có URL riêng — FR-II-05 được implement dưới dạng tab "Đang xử lý"
 * tại /hoi-dap. URL sau click: /hoi-dap?tab=dang-xu-ly&page=1.
 * API: GET /api/v1/hoi-daps?tab=DANG_XU_LY&page=1&pageSize=20.
 *
 * Theo SRS FR-II-05, filter cứng: trang_thai IN (TIEP_NHAN, DA_PHAN_CONG, DANG_XU_LY).
 * App hiện hiển thị label trạng thái tiếng Việt: "Tiếp nhận", "Đã phân công", "Đang xử lý".
 */

export const FR_II_05_ALLOWED_TRANG_THAI = [
  'tiếp nhận',
  'đã phân công',
  'đang xử lý',
  'tiep_nhan',
  'da_phan_cong',
  'dang_xu_ly',
];

export const FR_II_05_FORBIDDEN_TRANG_THAI = [
  'mới',
  'moi',
  'chờ phê duyệt',
  'cho_phe_duyet',
  'đã duyệt',
  'da_duyet',
  'công khai',
  'cong_khai',
  'hoàn thành',
  'hoan_thanh',
  'hủy',
  'huy',
];

export interface HoiDapRowFrII05 {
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

export class TimKiemTiepNhanPage extends BasePage {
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
  readonly tabDangXuLy: Locator;
  readonly tabTatCa: Locator;
  readonly tabs: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly tableEmptyPlaceholder: Locator;
  readonly pagination: Locator;
  readonly pageSizeSelect: Locator;
  readonly paginationInfo: Locator;

  constructor(page: Page) {
    super(page);
    this.navHoiDapButton = page.locator(
      'button.nav-item:has-text("Quản lý hỏi đáp"), button:has-text("Quản lý hỏi đáp pháp lý")'
    );
    this.keywordInput = page.locator('input#keyword, input[placeholder="Nhập từ khóa tìm kiếm..."]');
    this.linhVucSelect = this.selectorByLabel('Lĩnh vực PL');
    this.trangThaiSelect = this.selectorByLabel('Trạng thái');
    this.kenhSelect = this.selectorByLabel('Kênh tiếp nhận');
    this.fromDateInput = page.locator('input[placeholder="Chọn từ ngày"]');
    this.toDateInput = page.locator('input[placeholder="Chọn đến ngày"]');
    this.searchButton = page
      .locator('button')
      .filter({ hasText: /^\s*Tìm kiếm\s*$/i })
      .first();
    this.clearFilterButton = page
      .locator('button')
      .filter({ hasText: /Xóa bộ lọc/i })
      .first();
    this.refreshButton = page
      .locator('button')
      .filter({ hasText: /Làm mới/i })
      .first();
    this.tabDangXuLy = page
      .locator('.ant-tabs-tab, div[role="tab"]')
      .filter({ hasText: /^Đang xử lý/ })
      .first();
    this.tabTatCa = page
      .locator('.ant-tabs-tab, div[role="tab"]')
      .filter({ hasText: /^Tất cả/ })
      .first();
    this.tabs = page.locator('.ant-tabs-tab');
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
    );
    this.tableEmptyPlaceholder = page.locator(
      '.ant-table-tbody .ant-table-placeholder, .ant-empty-description'
    );
    this.pagination = page.locator('.ant-pagination');
    this.pageSizeSelect = page.locator(
      '.ant-pagination .ant-select.ant-pagination-options-size-changer, .ant-pagination-options .ant-select-selector'
    );
    this.paginationInfo = page.locator(
      '.ant-pagination-total-text, .ant-pagination-item-active, .pagination-info'
    );
  }

  private selectorByLabel(label: string): Locator {
    return this.page
      .locator('.ant-form-item, .ant-row')
      .filter({ has: this.page.locator(`label:has-text("${label}")`) })
      .locator('.ant-select')
      .first();
  }

  async navigateViaMenu(): Promise<void> {
    await this.navHoiDapButton.first().click();
    await this.page.waitForURL(/\/hoi-dap/, { timeout: 20_000 });
    await this.waitTableReady();
  }

  async goToTiepNhanTab(): Promise<void> {
    if (!(await this.tabDangXuLy.count())) {
      await this.navigateViaMenu();
    }
    await this.tabDangXuLy.click();
    await this.page
      .waitForURL(/tab=dang-xu-ly|tab=DANG_XU_LY/i, { timeout: 15_000 })
      .catch(() => {});
    await this.waitTableReady();
  }

  async typeKeyword(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
  }

  async pressEnterInKeyword(): Promise<void> {
    await this.keywordInput.press('Enter');
    await this.waitTableReady();
  }

  async clickSearch(): Promise<void> {
    await this.searchButton.click();
    await this.waitTableReady();
  }

  async clickClearFilter(): Promise<void> {
    await this.clearFilterButton.click();
    await this.waitTableReady();
  }

  async selectLinhVuc(text: string): Promise<void> {
    await this.linhVucSelect.click();
    const option = this.page
      .locator('.ant-select-item-option', { hasText: new RegExp(`^${escapeRegex(text)}$`, 'i') })
      .first();
    await option.click();
    await this.page.waitForTimeout(200);
  }

  async selectKenh(text: string): Promise<void> {
    await this.kenhSelect.click();
    const option = this.page
      .locator('.ant-select-item-option', { hasText: new RegExp(`^${escapeRegex(text)}$`, 'i') })
      .first();
    await option.click();
    await this.page.waitForTimeout(200);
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
    const placeholderVisible = await this.tableEmptyPlaceholder
      .first()
      .isVisible()
      .catch(() => false);
    const rows = await this.getRowCount();
    return placeholderVisible || rows === 0;
  }

  async getRowsData(): Promise<HoiDapRowFrII05[]> {
    return this.page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const rows = Array.from(
        document.querySelectorAll(
          '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
        )
      );
      const byIdx = (headerLabel: string, rowTds: HTMLElement[], offset: number) => {
        const i = headers.findIndex((h) => (h.innerText || '').trim() === headerLabel);
        if (i < 0) return '';
        return (rowTds[i + offset]?.innerText || '').trim();
      };
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const linkEl = tr.querySelector('a[href*="/hoi-dap/"]') as HTMLAnchorElement | null;
        return {
          maHd: byIdx('Mã HD', tds, offset),
          tieuDe: byIdx('Tiêu đề / Nội dung', tds, offset),
          linhVuc: byIdx('Lĩnh vực PL', tds, offset),
          nguoiGui: byIdx('Người gửi', tds, offset),
          kenh: byIdx('Kênh', tds, offset),
          trangThai: byIdx('Trạng thái', tds, offset),
          sla: byIdx('SLA / Thời hạn', tds, offset),
          ngayTao: byIdx('Ngày tạo', tds, offset),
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
        document.querySelectorAll(
          '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
        )
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        return (tds[headerIdx + offset]?.innerText || '').trim();
      });
    }, columnLabel);
  }

  async getActiveTabText(): Promise<string> {
    const active = this.page.locator('.ant-tabs-tab.ant-tabs-tab-active').first();
    return (await active.innerText().catch(() => '')).trim();
  }

  async waitTableReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
    await this.page
      .waitForFunction(
        () =>
          !document.querySelector('.ant-spin-spinning') &&
          !document.querySelector('.ant-table-spinning'),
        { timeout: 10_000 }
      )
      .catch(() => {});
  }

  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  async getToastErrors(): Promise<string[]> {
    return this.page
      .locator('.ant-notification-notice-error, .ant-message-error, [role="alert"]')
      .allInnerTexts()
      .catch(() => []);
  }

  async getPaginationTotal(): Promise<number | null> {
    const totalEl = this.page.locator('.ant-pagination-total-text').first();
    if (!(await totalEl.count())) {
      // Fallback: parse generic pagination text
      const genericTotal = this.page.locator('.pagination-info, .ant-pagination').first();
      if (!(await genericTotal.count())) return null;
      const text = (await genericTotal.innerText().catch(() => '')).trim();
      return this.extractTotal(text);
    }
    const text = (await totalEl.innerText().catch(() => '')).trim();
    return this.extractTotal(text);
  }

  private extractTotal(text: string): number | null {
    // Format: "Hiển thị 1-20 / 156 kết quả" — muốn extract `156`
    const range = text.match(/\d[\d\.,]*\s*[-–]\s*\d[\d\.,]*\s*\/\s*(\d[\d\.,]*)/);
    if (range) return parseInt(range[1].replace(/[.,]/g, ''), 10);
    // "Tổng 156 kết quả" / "156 items"
    const m = text.match(/(\d[\d\.,]*)\s*(?:kết quả|items?|records?|dòng|bản ghi)/i);
    if (m) return parseInt(m[1].replace(/[.,]/g, ''), 10);
    // Fallback: last number in text
    const all = text.match(/\d[\d\.,]*/g);
    if (all && all.length) return parseInt(all[all.length - 1].replace(/[.,]/g, ''), 10);
    return null;
  }

  async getCurrentPageSize(): Promise<number | null> {
    const item = this.page.locator('.ant-pagination-options .ant-select-selection-item').first();
    if (!(await item.count())) return null;
    const text = (await item.innerText().catch(() => '')).trim();
    const m = text.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }

  async changePageSize(size: number): Promise<boolean> {
    const trigger = this.page.locator('.ant-pagination-options .ant-select-selector').first();
    if (!(await trigger.count())) return false;
    await trigger.click();
    await this.page
      .waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)', { timeout: 5_000 })
      .catch(() => {});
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

  /** Return only rows that match any allowed trạng thái for FR-II-05 */
  static isAllowedTrangThai(value: string): boolean {
    const v = value.trim().toLowerCase();
    return FR_II_05_ALLOWED_TRANG_THAI.some((a) => v === a || v.startsWith(a));
  }

  static isForbiddenTrangThai(value: string): boolean {
    const v = value.trim().toLowerCase();
    return FR_II_05_FORBIDDEN_TRANG_THAI.some((a) => v === a || v.startsWith(a));
  }
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
