import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export const TAB_NAMES = ['Tất cả', 'Mới', 'Đang xử lý', 'Chờ phê duyệt', 'Đã duyệt', 'Công khai', 'Hoàn thành'] as const;
export type TabName = typeof TAB_NAMES[number];

export interface RowData {
  maHd: string;
  noiDung: string;
  linhVuc: string;
  nguoiGui: string;
  kenh: string;
  trangThai: string;
  sla: string;
  ngayTao: string;
  hanXuLy: string;
  detailHref: string | null;
}

export class HoiDapListPage extends BasePage {
  readonly url = '/hoi-dap';

  readonly navHoiDapButton: Locator;
  readonly pageTitle: Locator;

  readonly addNewButton: Locator;
  readonly exportExcelButton: Locator;
  readonly refreshButton: Locator;

  readonly keywordInput: Locator;
  readonly linhVucSelect: Locator;
  readonly trangThaiSelect: Locator;
  readonly kenhSelect: Locator;
  readonly fromDateInput: Locator;
  readonly toDateInput: Locator;
  readonly searchButton: Locator;
  readonly clearFilterButton: Locator;

  readonly tabs: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly tableEmptyPlaceholder: Locator;
  readonly pagination: Locator;
  readonly paginationTotalText: Locator;

  constructor(page: Page) {
    super(page);
    this.navHoiDapButton = page.locator('button.nav-item:has-text("Quản lý hỏi đáp"), a:has-text("Quản lý hỏi đáp")').first();
    this.pageTitle = page.locator('h1, h2, h3').filter({ hasText: /Quản lý hỏi đáp/i }).first();

    this.addNewButton = page.getByRole('button', { name: /Thêm mới/i });
    this.exportExcelButton = page.getByRole('button', { name: /Xuất Excel/i });
    this.refreshButton = page.getByRole('button', { name: /Làm mới/i });

    this.keywordInput = page.locator('input[placeholder*="từ khóa" i], input[placeholder*="tìm kiếm" i]').first();
    this.linhVucSelect = this.selectByLabel('Lĩnh vực');
    this.trangThaiSelect = this.selectByLabel('Trạng thái');
    this.kenhSelect = this.selectByLabel('Kênh');
    this.fromDateInput = page.locator('input[placeholder*="từ ngày" i]');
    this.toDateInput = page.locator('input[placeholder*="đến ngày" i]');
    this.searchButton = page.getByRole('button', { name: 'Tìm kiếm' });
    this.clearFilterButton = page.getByRole('button', { name: /Xóa bộ lọc/i });

    this.tabs = page.locator('div[role="tab"], .ant-tabs-tab');
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.tableEmptyPlaceholder = page.locator('.ant-table-tbody .ant-table-placeholder, .ant-empty-description');
    this.pagination = page.locator('.ant-pagination');
    this.paginationTotalText = page.locator('.ant-pagination-total-text, [class*="pagination-info"]').first();
  }

  private selectByLabel(label: string): Locator {
    return this.page
      .locator('.ant-form-item, .ant-row')
      .filter({ has: this.page.locator(`label:has-text("${label}")`) })
      .locator('.ant-select')
      .first();
  }

  async gotoDirect(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
    if (/\/login|\/auth/.test(this.page.url())) {
      // Direct deep-link bị middleware redirect → fallback click menu nội bộ
      await this.page.goto('/');
      await this.page.waitForLoadState('networkidle');
      if (await this.navHoiDapButton.isVisible({ timeout: 5_000 }).catch(() => false)) {
        await this.navHoiDapButton.click();
        await this.page.waitForURL(/\/hoi-dap/, { timeout: 15_000 }).catch(() => {});
        await this.page.waitForLoadState('networkidle');
      } else {
        await this.page.goto(this.url);
        await this.page.waitForLoadState('networkidle');
      }
    }
  }

  async navigateViaMenu(): Promise<void> {
    await this.navHoiDapButton.click();
    await this.page.waitForURL(/\/hoi-dap/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle');
  }

  async waitTableReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 10_000 }).catch(() => {});
  }

  private tabByName(name: TabName): Locator {
    // Match tab whose text starts with exactly the name (avoid "Tất cả" matching "Tất").
    return this.tabs.filter({
      has: this.page.locator(`xpath=.//*[normalize-space(text())="${name}" or starts-with(normalize-space(text()), "${name}")]`),
    }).first();
  }

  async selectTab(name: TabName): Promise<void> {
    const tab = this.tabByName(name);
    await tab.scrollIntoViewIfNeeded().catch(() => {});
    await tab.click();
    await this.waitTableReady();
  }

  async getActiveTabName(): Promise<string> {
    const active = this.page.locator('.ant-tabs-tab-active').first();
    return ((await active.innerText().catch(() => '')) || '').trim();
  }

  async getTabBadgeCount(name: TabName): Promise<number | null> {
    const tab = this.tabByName(name);
    const text = ((await tab.innerText().catch(() => '')) || '').trim();
    // Strip the tab name prefix to leave just the count
    const remainder = text.replace(new RegExp(`^${name}\\s*`, 'i'), '').trim();
    const m = remainder.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }

  async typeKeyword(keyword: string): Promise<void> {
    await this.keywordInput.fill(keyword);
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

  async clickAddNew(): Promise<void> {
    await this.addNewButton.click();
  }

  async clickExportExcel(): Promise<void> {
    await this.exportExcelButton.click();
  }

  async selectLinhVuc(text: string): Promise<void> {
    await this.linhVucSelect.click();
    await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)');
    const option = this.page.locator('.ant-select-item-option', { hasText: new RegExp(`^\\s*${text}\\s*$`, 'i') }).first();
    await option.click();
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
      const headerText = headers.map((h) => (h.innerText || '').trim());
      const findIdx = (patterns: RegExp[]): number => {
        for (let i = 0; i < headerText.length; i++) {
          for (const p of patterns) if (p.test(headerText[i])) return i;
        }
        return -1;
      };
      const idx = {
        maHd: findIdx([/M[ãa] H[ĐD]/i, /M[ãa] hỏi đáp/i, /M[ãa]/i]),
        noiDung: findIdx([/Nội dung/i, /Tiêu đề/i]),
        linhVuc: findIdx([/Lĩnh vực/i]),
        nguoiGui: findIdx([/Người gửi/i]),
        kenh: findIdx([/Kênh/i]),
        trangThai: findIdx([/Trạng thái/i]),
        sla: findIdx([/SLA/i, /Thời hạn/i]),
        ngayTao: findIdx([/Ngày tạo/i]),
        hanXuLy: findIdx([/Hạn xử lý/i, /Hạn x[ửu] l[ýy]/i]),
      };
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        const cellAt = (i: number) => (i < 0 ? '' : (tds[i + offset]?.innerText || '').trim());
        const linkEl = tr.querySelector('a[href*="/hoi-dap/"]') as HTMLAnchorElement | null;
        return {
          maHd: cellAt(idx.maHd),
          noiDung: cellAt(idx.noiDung),
          linhVuc: cellAt(idx.linhVuc),
          nguoiGui: cellAt(idx.nguoiGui),
          kenh: cellAt(idx.kenh),
          trangThai: cellAt(idx.trangThai),
          sla: cellAt(idx.sla),
          ngayTao: cellAt(idx.ngayTao),
          hanXuLy: cellAt(idx.hanXuLy),
          detailHref: linkEl ? linkEl.getAttribute('href') : null,
        };
      });
    });
  }

  async getColumnValues(headerLabel: RegExp | string): Promise<string[]> {
    const pattern = typeof headerLabel === 'string' ? new RegExp(headerLabel, 'i') : headerLabel;
    return this.page.evaluate(({ source, flags }) => {
      const re = new RegExp(source, flags);
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const idx = headers.findIndex((h) => re.test((h.innerText || '').trim()));
      if (idx < 0) return [];
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headers.length;
        return (tds[idx + offset]?.innerText || '').trim();
      });
    }, { source: pattern.source, flags: pattern.flags });
  }

  async clickEditOnRow(maHd: string): Promise<void> {
    const row = this.page.locator('.ant-table-tbody > tr', { hasText: maHd }).first();
    await row.locator('button, a').filter({ hasText: /Sửa|Chỉnh sửa|Edit/i }).first().click();
  }

  async clickDeleteOnRow(maHd: string): Promise<void> {
    const row = this.page.locator('.ant-table-tbody > tr', { hasText: maHd }).first();
    await row.locator('button, a').filter({ hasText: /^X[óo]a$|Xoá|Delete/i }).first().click();
  }

  async getActionButtonsForRow(maHd: string): Promise<string[]> {
    const row = this.page.locator('.ant-table-tbody > tr', { hasText: maHd }).first();
    const buttons = row.locator('td:last-child button, td:last-child a');
    const texts = await buttons.allInnerTexts();
    return texts.map((t) => t.trim()).filter(Boolean);
  }

  async openDetailByCode(maHd: string): Promise<string | null> {
    const link = this.page.locator('.ant-table-tbody a', { hasText: maHd }).first();
    const href = await link.getAttribute('href');
    await link.click();
    await this.page.waitForLoadState('networkidle');
    return href;
  }

  async expectOnListPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/hoi-dap(\?|$|#)/);
  }

  async getPaginationTotal(): Promise<number | null> {
    const text = ((await this.paginationTotalText.innerText().catch(() => '')) || '').trim();
    const m = text.match(/(\d+)/g);
    return m && m.length ? parseInt(m[m.length - 1], 10) : null;
  }
}
