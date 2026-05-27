import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-01 — Danh sách Tư vấn viên.
 * URL: /chuyen-gia-tvv/danh-sach
 * 5 tabs: Đang hoạt động, Tạm dừng, Mới đăng ký, Chờ thẩm định, Chờ phê duyệt
 * Table headers: Ảnh, Mã TVV, Họ tên, Loại, Lĩnh vực, Tổ chức, Điểm ĐG, Trạng thái, Ngày công nhận, Công khai, Hành động
 */
export class TuVanVienListPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';

  readonly pageTitle: Locator;
  readonly btnThemTvv: Locator;
  readonly btnXuatExcel: Locator;
  readonly btnTimKiem: Locator;
  readonly btnXoaBoLoc: Locator;

  readonly inputTuKhoa: Locator;
  readonly selectLinhVuc: Locator;
  readonly selectDiaBan: Locator;
  readonly inputToChuc: Locator;
  readonly dateTuNgayCN: Locator;
  readonly dateDenNgay: Locator;

  readonly tabs: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly pagination: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('h1, .page-title, [class*="title"]').filter({ hasText: /Quản lý.*(chuyên gia|tư vấn viên)/i }).first();
    this.btnThemTvv = page.locator('button').filter({ hasText: /^(?:\+?\s*)?Thêm(?:\s+TVV|\s+mới|\s+tư vấn viên|\s+chuyên gia)$/i }).first();
    this.btnXuatExcel = page.locator('button').filter({ hasText: /^\s*Xuất Excel\s*$/i }).first();
    this.btnTimKiem = page.locator('button.ant-btn-primary').filter({ hasText: /^\s*Tìm kiếm\s*$/i }).first();
    this.btnXoaBoLoc = page.locator('button').filter({ hasText: /^\s*Xóa bộ lọc\s*$/i }).first();

    this.inputTuKhoa = page.locator('input[placeholder*="từ khóa" i]');
    this.selectLinhVuc = page.locator('.ant-form-item:has(label:has-text("Lĩnh vực")) .ant-select').first();
    this.selectDiaBan = page.locator('.ant-form-item:has(label:has-text("Địa bàn")) .ant-select').first();
    this.inputToChuc = page.locator('input[placeholder*="tổ chức" i]');
    this.dateTuNgayCN = page.locator('input[placeholder*="công nhận từ" i]');
    this.dateDenNgay = page.locator('input[placeholder*="đến ngày" i]');

    this.tabs = page.locator('.ant-tabs-tab');
    this.table = page.locator('.ant-table').first();
    this.tableHeaders = page.locator('.ant-table-thead th');
    this.tableRows = page.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');
    this.pagination = page.locator('.ant-pagination').first();
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  }

  async gotoViaSidebar(): Promise<void> {
    const sidebar = this.page.locator('.nav-item, aside button, aside a').filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
    await sidebar.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  }

  async waitLoaded(): Promise<void> {
    await this.page.waitForSelector('.ant-table-thead, .ant-empty', { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  tabByName(name: string | RegExp): Locator {
    return this.tabs.filter({ hasText: name }).first();
  }

  async clickTab(name: string | RegExp): Promise<void> {
    await this.tabByName(name).click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await this.page.waitForTimeout(600);
  }

  async getTabCount(name: string | RegExp): Promise<number | null> {
    const tab = this.tabByName(name);
    const t = await tab.innerText().catch(() => '');
    const m = t.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }

  async getHeaders(): Promise<string[]> {
    const all = await this.tableHeaders.allInnerTexts();
    return all.map((s) => s.trim());
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async fillKeyword(keyword: string): Promise<void> {
    await this.inputTuKhoa.fill(keyword);
  }

  async clickSearch(): Promise<void> {
    // Đảm bảo dropdown/overlay đã đóng trước khi click
    await this.page.keyboard.press('Escape').catch(() => {});
    await this.btnTimKiem.scrollIntoViewIfNeeded().catch(() => {});
    await this.btnTimKiem.click({ timeout: 10_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await this.page.waitForTimeout(500);
  }

  async clickResetFilter(): Promise<void> {
    await this.btnXoaBoLoc.click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async clickAddTvv(): Promise<void> {
    await this.btnThemTvv.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/(tao-moi|them-moi|moi|new)/, { timeout: 15_000 });
  }

  async getCellText(rowIdx: number, header: string): Promise<string> {
    const headers = await this.getHeaders();
    const colIdx = headers.findIndex((h) => new RegExp(header, 'i').test(h));
    if (colIdx < 0) throw new Error(`Header "${header}" không tồn tại. Có: ${headers.join(', ')}`);
    const row = this.tableRows.nth(rowIdx);
    const cells = row.locator('td');
    return (await cells.nth(colIdx).innerText()).trim();
  }

  async clickRowName(rowIdx: number): Promise<void> {
    // Ưu tiên click link điều hướng detail (href khớp /chuyen-gia-tvv/{uuid})
    const row = this.tableRows.nth(rowIdx);
    const detailLink = row.locator('a[href*="/chuyen-gia-tvv/"]').first();
    if (await detailLink.count()) {
      await detailLink.click();
    } else {
      await row.locator('a').first().click();
    }
    await this.page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await this.page.waitForTimeout(800);
  }

  async getPaginationText(): Promise<string> {
    return (await this.pagination.innerText().catch(() => '')).trim();
  }

  async assertOnPage(): Promise<void> {
    await expect(this.page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
  }
}
