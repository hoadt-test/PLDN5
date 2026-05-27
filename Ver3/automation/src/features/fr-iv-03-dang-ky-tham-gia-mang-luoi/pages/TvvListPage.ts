import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class TvvListPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/danh-sach';

  readonly heading: Locator;
  readonly addButton: Locator;
  readonly exportButton: Locator;
  readonly tabDangHoatDong: Locator;
  readonly tabTamDung: Locator;
  readonly tabMoiDangKy: Locator;
  readonly tabChoThamDinh: Locator;
  readonly tabChoPheDuyet: Locator;
  readonly searchInput: Locator;
  readonly linhVucSelect: Locator;
  readonly diaBanSelect: Locator;
  readonly toChucInput: Locator;
  readonly dateFromInput: Locator;
  readonly dateToInput: Locator;
  readonly searchButton: Locator;
  readonly clearFilterButton: Locator;
  readonly tableBody: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Quản lý Tư vấn viên' });
    this.addButton = page.getByRole('button', { name: /Thêm TVV/i });
    this.exportButton = page.getByRole('button', { name: /Xuất Excel/i });
    this.tabDangHoatDong = page.getByRole('tab', { name: 'Đang hoạt động' });
    this.tabTamDung = page.getByRole('tab', { name: 'Tạm dừng' });
    this.tabMoiDangKy = page.getByRole('tab', { name: 'Mới đăng ký' });
    this.tabChoThamDinh = page.getByRole('tab', { name: 'Chờ thẩm định' });
    this.tabChoPheDuyet = page.getByRole('tab', { name: 'Chờ phê duyệt' });
    this.searchInput = page.getByRole('textbox', { name: 'Từ khóa' });
    this.linhVucSelect = page.getByRole('combobox', { name: 'Lĩnh vực' });
    this.diaBanSelect = page.getByRole('combobox', { name: 'Địa bàn' });
    this.toChucInput = page.getByRole('textbox', { name: 'Tổ chức' });
    this.dateFromInput = page.getByRole('textbox', { name: /Chọn ngày công nhận từ/i });
    this.dateToInput = page.getByRole('textbox', { name: /Chọn đến ngày/i });
    this.searchButton = page.getByRole('button', { name: /Tìm kiếm/ });
    this.clearFilterButton = page.getByRole('button', { name: /Xóa bộ lọc/ });
    this.tableBody = page.locator('.ant-table-tbody').last();
    this.tableRows = this.tableBody.locator('tr.ant-table-row');
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
  }

  async gotoViaSidebar(): Promise<void> {
    const sidebarBtn = this.page.locator('aside button, aside a').filter({ hasText: /Quản lý chuyên gia \/ tư vấn viên/i }).first();
    await sidebarBtn.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
  }

  async waitLoaded(): Promise<void> {
    await this.page.waitForSelector('.ant-table-thead, .ant-empty, [role="heading"]:has-text("Quản lý Tư vấn viên")', { timeout: 20_000 });
  }

  async clickAdd(): Promise<void> {
    await this.addButton.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/tao-moi/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
  }

  async gotoTab(tab: 'dang-hoat-dong' | 'tam-dung' | 'moi-dang-ky' | 'cho-tham-dinh' | 'cho-phe-duyet'): Promise<void> {
    const map = {
      'dang-hoat-dong': this.tabDangHoatDong,
      'tam-dung': this.tabTamDung,
      'moi-dang-ky': this.tabMoiDangKy,
      'cho-tham-dinh': this.tabChoThamDinh,
      'cho-phe-duyet': this.tabChoPheDuyet,
    };
    await map[tab].click();
    await this.page.waitForLoadState('networkidle');
  }

  async searchByKeyword(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async getRowTexts(): Promise<string[]> {
    const allTexts = await this.tableRows.allInnerTexts().catch(() => []);
    return allTexts.map((t) => t.replace(/\s+/g, ' ').trim());
  }
}
