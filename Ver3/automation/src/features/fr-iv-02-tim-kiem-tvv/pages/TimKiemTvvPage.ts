import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * POM cho FR-IV-02 — Tìm kiếm Tư vấn viên (UC40), SCR-IV-01.
 *
 * URL thực tế: /chuyen-gia-tvv/danh-sach
 * Detail: /chuyen-gia-tvv/{uuid}
 *
 * Tabs (theo SM-TVV): "Đang hoạt động" (default) | "Tạm dừng" | "Mới đăng ký" |
 *                     "Chờ thẩm định" | "Chờ phê duyệt"
 *
 * Filter bar (confirmed via recon):
 *   - Từ khóa            — input text, placeholder "Nhập từ khóa tìm kiếm..."
 *   - Lĩnh vực           — ant-select, placeholder "Chọn lĩnh vực"
 *   - Địa bàn            — ant-select, placeholder "Chọn địa bàn"
 *   - Tổ chức            — input text, placeholder "Nhập tổ chức"   (KHÔNG phải dropdown)
 *   - Ngày công nhận từ  — date-picker input, placeholder "Chọn ngày công nhận từ"
 *   - Đến ngày           — date-picker input, placeholder "Chọn đến ngày"
 *
 * Toolbar: Thêm TVV | Xuất Excel | Tìm kiếm | Xóa bộ lọc
 *
 * Table headers: "", "Ảnh", "Mã TVV", "Họ tên", "Loại", "Lĩnh vực", "Tổ chức",
 *                "Điểm ĐG", "Trạng thái", "Ngày công nhận", "Công khai", "Hành động"
 */

export const FR_IV_02_TABS = [
  'Đang hoạt động',
  'Tạm dừng',
  'Mới đăng ký',
  'Chờ thẩm định',
  'Chờ phê duyệt',
] as const;

export type TvvTabName = typeof FR_IV_02_TABS[number];

export interface TvvRow {
  maTvv: string;
  hoTen: string;
  loai: string;
  linhVuc: string;
  toChuc: string;
  diemDg: string;
  trangThai: string;
  ngayCongNhan: string;
  congKhai: string;
  detailHref: string | null;
}

export class TimKiemTvvPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';

  readonly sidebarNavTvv: Locator;
  readonly pageTitle: Locator;
  readonly addButton: Locator;
  readonly exportExcelButton: Locator;
  readonly searchButton: Locator;
  readonly clearFilterButton: Locator;

  readonly keywordInput: Locator;
  readonly linhVucSelect: Locator;
  readonly diaBanSelect: Locator;
  readonly toChucInput: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;

  readonly tabs: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly tableEmptyPlaceholder: Locator;
  readonly paginationTotalText: Locator;
  readonly paginationItems: Locator;
  readonly paginationPrevButton: Locator;
  readonly paginationNextButton: Locator;
  readonly pageSizeTrigger: Locator;

  constructor(page: Page) {
    super(page);

    this.sidebarNavTvv = page
      .locator('button.nav-item, a.nav-item')
      .filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i })
      .first();
    this.pageTitle = page.locator('h1, h2').filter({ hasText: /Quản lý.*(tư vấn|chuyên gia)/i }).first();

    this.addButton = page.getByRole('button', { name: /Thêm TVV/i }).first();
    this.exportExcelButton = page.getByRole('button', { name: /Xuất Excel/i }).first();
    this.searchButton = page
      .locator('button.ant-btn')
      .filter({ hasText: /^Tìm kiếm$/ })
      .first();
    this.clearFilterButton = page
      .locator('button.ant-btn')
      .filter({ hasText: /^Xóa bộ lọc$/ })
      .first();

    this.keywordInput = page.locator('input[placeholder="Nhập từ khóa tìm kiếm..."]');
    this.linhVucSelect = this.selectByLabel('Lĩnh vực');
    this.diaBanSelect = this.selectByLabel('Địa bàn');
    this.toChucInput = page.locator('input[placeholder="Nhập tổ chức"]');
    this.fromDateInput = page.locator('input[placeholder="Chọn ngày công nhận từ"]');
    this.toDateInput = page.locator('input[placeholder="Chọn đến ngày"]');

    this.tabs = page.locator('.ant-tabs-tab');
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
    );
    this.tableEmptyPlaceholder = page.locator(
      '.ant-table-tbody .ant-table-placeholder, .ant-empty-description'
    );
    this.paginationTotalText = page.locator('.ant-pagination-total-text').first();
    this.paginationItems = page.locator('.ant-pagination-item');
    this.paginationPrevButton = page.locator('.ant-pagination-prev').first();
    this.paginationNextButton = page.locator('.ant-pagination-next').first();
    this.pageSizeTrigger = page.locator('.ant-pagination-options .ant-select-selector').first();
  }

  private selectByLabel(label: string): Locator {
    // Chỉ dùng `.ant-form-item` để không match `.ant-row` bọc toàn filter bar
    // (cũ: .ant-row match wrapper chứa tất cả field → .ant-select.first() lấy nhầm dropdown đầu tiên).
    return this.page
      .locator('.ant-form-item')
      .filter({ has: this.page.locator(`label:text-is("${label}")`) })
      .locator('.ant-select')
      .first();
  }

  async navigateViaSidebar(): Promise<void> {
    await this.sidebarNavTvv.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 }).catch(() => {});
    await this.waitTableReady();
  }

  /**
   * Warm-up sau navigate: click "Tìm kiếm" với filter rỗng để FE fire API + stabilize state.
   * Cần thiết cho các TC assert sau khi filter áp dụng — initial render có thể show cached/SSR data
   * chưa gọi API, khiến assertion false-negative khi check isEmpty() / row count.
   */
  async warmupSearch(): Promise<void> {
    await this.clickSearch();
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
    // Chờ bảng render xong: hoặc có ít nhất 1 row data, hoặc placeholder empty
    await this.page
      .waitForFunction(
        () => {
          const tbody = document.querySelector('.ant-table-tbody');
          if (!tbody) return false;
          const rows = tbody.querySelectorAll(
            'tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
          );
          const placeholder = document.querySelector(
            '.ant-table-tbody .ant-table-placeholder, .ant-empty-description'
          );
          return rows.length > 0 || placeholder !== null;
        },
        { timeout: 10_000 }
      )
      .catch(() => {});
  }

  async getActiveTabText(): Promise<string> {
    const active = this.page.locator('.ant-tabs-tab.ant-tabs-tab-active').first();
    return (await active.innerText().catch(() => '')).trim().replace(/\s+/g, ' ');
  }

  async clickTab(name: TvvTabName): Promise<void> {
    await this.tabs.filter({ hasText: new RegExp(`^${escapeRegex(name)}`) }).first().click();
    await this.waitTableReady();
  }

  async getTabTexts(): Promise<string[]> {
    await this.tabs.first().waitFor({ state: 'visible', timeout: 10_000 }).catch(() => {});
    const txts = await this.tabs.allInnerTexts();
    const seen = new Set<string>();
    const out: string[] = [];
    for (const t of txts) {
      const clean = t.trim().replace(/\s+/g, ' ');
      if (clean && !seen.has(clean)) {
        seen.add(clean);
        out.push(clean);
      }
    }
    return out;
  }

  async typeKeyword(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
  }

  async clickSearch(): Promise<void> {
    // Blur input để Ant Design form commit state
    await this.keywordInput.evaluate((el) => (el as HTMLInputElement).blur()).catch(() => {});
    // Race: click trigger API request + chờ response của /api/v1/tu-van-viens trước khi tiếp tục
    const responsePromise = this.page
      .waitForResponse(
        (resp) => /\/api\/v1\/tu-van-viens(\?|$)/.test(resp.url()) && resp.request().method() === 'GET',
        { timeout: 15_000 }
      )
      .catch(() => null);
    await this.searchButton.click();
    await responsePromise;
    await this.waitTableReady();
    // React cần 1 tick để re-render sau khi fetch resolve
    await this.page.waitForTimeout(400);
  }

  async pressEnterOnKeyword(): Promise<void> {
    await this.keywordInput.press('Enter');
    await this.waitTableReady();
  }

  async clickClearFilter(): Promise<void> {
    await this.clearFilterButton.click();
    await this.waitTableReady();
  }

  async selectLinhVuc(text: string): Promise<void> {
    await this.linhVucSelect.click();
    const option = this.page
      .locator('.ant-select-item-option')
      .filter({ hasText: new RegExp(`^${escapeRegex(text)}$`, 'i') })
      .first();
    await option.click();
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async selectDiaBan(text: string): Promise<void> {
    await this.diaBanSelect.click();
    const option = this.page
      .locator('.ant-select-item-option')
      .filter({ hasText: new RegExp(`^${escapeRegex(text)}$`, 'i') })
      .first();
    await option.click();
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async getLinhVucOptions(): Promise<string[]> {
    await this.linhVucSelect.click();
    const opts = await this.page.locator('.ant-select-item-option').allInnerTexts();
    await this.page.keyboard.press('Escape').catch(() => {});
    return opts.map((s) => s.trim()).filter(Boolean);
  }

  async fillToChuc(text: string): Promise<void> {
    await this.toChucInput.fill(text);
  }

  async fillFromDate(ddMmYyyy: string): Promise<void> {
    await this.fromDateInput.click();
    await this.fromDateInput.fill(ddMmYyyy);
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async fillToDate(ddMmYyyy: string): Promise<void> {
    await this.toDateInput.click();
    await this.toDateInput.fill(ddMmYyyy);
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async getHeaderTexts(): Promise<string[]> {
    await this.tableHeaders.first().waitFor({ state: 'visible', timeout: 10_000 }).catch(() => {});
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

  async getRows(): Promise<TvvRow[]> {
    return this.page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const headerMap: Record<string, number> = {};
      headers.forEach((h, idx) => {
        const txt = (h.innerText || '').trim();
        if (txt) headerMap[txt] = idx;
      });
      const getCell = (tds: HTMLElement[], label: string, offset: number): string => {
        const idx = headerMap[label];
        if (idx === undefined) return '';
        return (tds[idx + offset]?.innerText || '').trim();
      };
      const rows = Array.from(
        document.querySelectorAll(
          '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
        )
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const nameLink = tr.querySelector('a[href*="/chuyen-gia-tvv/"]') as HTMLAnchorElement | null;
        return {
          maTvv: getCell(tds, 'Mã TVV', offset),
          hoTen: getCell(tds, 'Họ tên', offset),
          loai: getCell(tds, 'Loại', offset),
          linhVuc: getCell(tds, 'Lĩnh vực', offset),
          toChuc: getCell(tds, 'Tổ chức', offset),
          diemDg: getCell(tds, 'Điểm ĐG', offset),
          trangThai: getCell(tds, 'Trạng thái', offset),
          ngayCongNhan: getCell(tds, 'Ngày công nhận', offset),
          congKhai: getCell(tds, 'Công khai', offset),
          detailHref: nameLink ? nameLink.getAttribute('href') : null,
        };
      });
    });
  }

  async getPaginationTotal(): Promise<number | null> {
    // Empty state: Ant Design ẩn pagination → infer total = 0 nếu placeholder hiển thị
    const placeholderVisible = await this.tableEmptyPlaceholder.first().isVisible().catch(() => false);
    if (!(await this.paginationTotalText.count())) {
      return placeholderVisible ? 0 : null;
    }
    const text = (await this.paginationTotalText.innerText().catch(() => '')).trim();
    if (!text && placeholderVisible) return 0;
    // "1-1 / 1 mục", "1-20 / 86 kết quả"
    const range = text.match(/\d[\d.,]*\s*[-–]\s*\d[\d.,]*\s*\/\s*(\d[\d.,]*)/);
    if (range) return parseInt(range[1].replace(/[.,]/g, ''), 10);
    const total = text.match(/(\d[\d.,]*)\s*(?:mục|kết quả|items?|bản ghi|dòng)/i);
    if (total) return parseInt(total[1].replace(/[.,]/g, ''), 10);
    return placeholderVisible ? 0 : null;
  }

  async getPaginationTotalText(): Promise<string> {
    if (!(await this.paginationTotalText.count())) return '';
    return (await this.paginationTotalText.innerText().catch(() => '')).trim();
  }

  async isPrevDisabled(): Promise<boolean> {
    return (await this.paginationPrevButton.getAttribute('aria-disabled')) === 'true' ||
      (await this.paginationPrevButton.getAttribute('class'))?.includes('disabled') === true;
  }

  async isNextDisabled(): Promise<boolean> {
    return (await this.paginationNextButton.getAttribute('aria-disabled')) === 'true' ||
      (await this.paginationNextButton.getAttribute('class'))?.includes('disabled') === true;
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

  async getValidationErrors(): Promise<string[]> {
    return this.page.locator('.ant-form-item-explain-error').allInnerTexts().catch(() => []);
  }

  async getKeywordValue(): Promise<string> {
    return (await this.keywordInput.inputValue().catch(() => '')) || '';
  }

  async getFromDateValue(): Promise<string> {
    return (await this.fromDateInput.inputValue().catch(() => '')) || '';
  }

  async getToDateValue(): Promise<string> {
    return (await this.toDateInput.inputValue().catch(() => '')) || '';
  }

  async getToChucValue(): Promise<string> {
    return (await this.toChucInput.inputValue().catch(() => '')) || '';
  }

  async getTabBadgeCount(tabName: TvvTabName): Promise<number | null> {
    const tab = this.tabs.filter({ hasText: new RegExp(`^${escapeRegex(tabName)}`) }).first();
    const text = (await tab.innerText().catch(() => '')).trim();
    const m = text.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
