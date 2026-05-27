import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';
import { LoginPage } from '../../../shared/pages/LoginPage';
import { TestAccount } from '../../../shared/utils/accounts';

/**
 * Page Object cho màn "Quản trị hệ thống > Cấu hình phân công"
 * URL: /quan-tri/cau-hinh-phan-cong
 * Tiêu đề h4: "Cấu hình phân công hỏi đáp"
 *
 * Thành phần:
 *  - Nút "Thêm cấu hình" → mở drawer "Thêm cấu hình phân công"
 *  - Bảng 5 cột: Lĩnh vực | Người xử lý | Ưu tiên | Trạng thái | Hành động
 *  - Mỗi dòng có 3 icon: edit / poweroff / delete
 *  - Xóa & toggle → Popconfirm "Hủy" / "Xóa"
 */
export class CauHinhPhanCongPage extends BasePage {
  readonly url = '/quan-tri/cau-hinh-phan-cong';

  readonly sidebarAdminParent: Locator;
  readonly sidebarCauHinhPhanCong: Locator;

  readonly pageTitle: Locator;
  readonly addButton: Locator;
  readonly table: Locator;
  readonly tableRows: Locator;
  readonly paginationTotal: Locator;

  // Drawer
  readonly drawer: Locator;
  readonly drawerTitle: Locator;
  readonly drawerCloseButton: Locator;
  readonly linhVucSelect: Locator;
  readonly linhVucInput: Locator;
  readonly nguoiXuLySelect: Locator;
  readonly nguoiXuLyInput: Locator;
  readonly uuTienInput: Locator;
  readonly drawerCancelButton: Locator;
  readonly drawerSubmitButton: Locator;

  // Popconfirm (cho xóa + toggle)
  readonly popconfirm: Locator;
  readonly popconfirmConfirmButton: Locator;
  readonly popconfirmCancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.sidebarAdminParent = page.locator('button.nav-item').filter({ hasText: /quản trị hệ thống/i }).first();
    this.sidebarCauHinhPhanCong = page.locator('button.nav-subitem').filter({ hasText: /^Cấu hình phân công$/ }).first();

    this.pageTitle = page.locator('h4.ant-typography').filter({ hasText: /cấu hình phân công/i }).first();
    this.addButton = page.locator('main button, .content button, [role="main"] button').filter({ hasText: 'Thêm cấu hình' }).first();
    this.table = page.locator('.ant-pro-table .ant-table').first();
    this.tableRows = page.locator('tbody.ant-table-tbody tr.ant-table-row');
    this.paginationTotal = page.locator('li.ant-pagination-total-text').first();

    // AntD Drawer root: visible khi không có class .ant-drawer-hidden.
    this.drawer = page.locator('.ant-drawer:not(.ant-drawer-hidden)').first();
    this.drawerTitle = page.locator('.ant-drawer:not(.ant-drawer-hidden) .ant-drawer-title').first();
    this.drawerCloseButton = page.locator('.ant-drawer:not(.ant-drawer-hidden) button.ant-drawer-close').first();
    const drawerScope = page.locator('.ant-drawer:not(.ant-drawer-hidden)').first();
    this.linhVucSelect = drawerScope.locator('#linhVucId').locator('xpath=ancestor::div[contains(@class,"ant-select")][1]').first();
    this.linhVucInput = drawerScope.locator('#linhVucId');
    this.nguoiXuLySelect = drawerScope.locator('#nguoiXuLyId').locator('xpath=ancestor::div[contains(@class,"ant-select")][1]').first();
    this.nguoiXuLyInput = drawerScope.locator('#nguoiXuLyId');
    this.uuTienInput = drawerScope.locator('#uuTien');
    this.drawerCancelButton = drawerScope.locator('.ant-drawer-footer button').filter({ hasText: /^Hủy$/ }).first();
    this.drawerSubmitButton = drawerScope.locator('.ant-drawer-footer button').filter({ hasText: /^Đồng ý$/ }).first();

    this.popconfirm = page.locator('.ant-popconfirm:not(.ant-popover-hidden)').first();
    this.popconfirmConfirmButton = this.popconfirm.locator('button').filter({ hasText: /^Xóa$|^Đồng ý$|^OK$/ }).first();
    this.popconfirmCancelButton = this.popconfirm.locator('button').filter({ hasText: /^Hủy$/ }).first();
  }

  /**
   * Robust navigation.
   * App lưu auth state trong sessionStorage — Playwright storageState không capture sessionStorage
   * → phải luôn force fresh login để đảm bảo in-memory auth state.
   * Sau đó điều hướng qua sidebar (lazy-loaded admin module không mở bằng direct URL).
   */
  async goto(account: TestAccount): Promise<void> {
    const login = new LoginPage(this.page);
    await login.loginFull(account);

    // Wait until sidebar admin menu is rendered
    await this.sidebarAdminParent.waitFor({ state: 'visible', timeout: 15_000 });
    const cls = (await this.sidebarAdminParent.getAttribute('class')) || '';
    if (!cls.includes('expanded')) {
      await this.sidebarAdminParent.click();
      await this.page.waitForTimeout(400);
    }
    await this.sidebarCauHinhPhanCong.waitFor({ state: 'visible', timeout: 10_000 });
    await this.sidebarCauHinhPhanCong.click();
    await this.page.waitForURL(new RegExp(this.url), { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await expect(this.pageTitle).toBeVisible({ timeout: 15_000 });
    await expect(this.addButton).toBeVisible({ timeout: 15_000 });
  }

  async gotoViaSidebar(account: TestAccount): Promise<void> {
    return this.goto(account);
  }

  async gotoDirect(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async getPaginationTotal(): Promise<number> {
    const txt = await this.paginationTotal.innerText().catch(() => '');
    // Format "1-1 / 1 mục" hoặc "0 mục"
    const m = txt.match(/(\d+)\s*mục/);
    return m ? parseInt(m[1], 10) : 0;
  }

  rowByLinhVucAndNguoiXuLy(linhVuc: string, nguoiXuLy: string): Locator {
    return this.tableRows.filter({
      has: this.page.locator('td.ant-table-cell-ellipsis', { hasText: linhVuc }),
    }).filter({
      has: this.page.locator('td.ant-table-cell-ellipsis', { hasText: nguoiXuLy }),
    }).first();
  }

  rowByLinhVuc(linhVuc: string): Locator {
    return this.tableRows.filter({
      has: this.page.locator('td.ant-table-cell-ellipsis', { hasText: new RegExp(`^${linhVuc}$`) }),
    }).first();
  }

  async getRowData(row: Locator): Promise<{ linhVuc: string; nguoiXuLy: string; uuTien: string; trangThai: string }> {
    const cells = row.locator('td.ant-table-cell');
    return {
      linhVuc: (await cells.nth(0).innerText()).trim(),
      nguoiXuLy: (await cells.nth(1).innerText()).trim(),
      uuTien: (await cells.nth(2).innerText()).trim(),
      trangThai: (await cells.nth(3).innerText()).trim(),
    };
  }

  rowEditButton(row: Locator): Locator {
    return row.locator('button:has(span[aria-label="edit"])').first();
  }

  rowPowerOffButton(row: Locator): Locator {
    return row.locator('button:has(span[aria-label="poweroff"])').first();
  }

  rowDeleteButton(row: Locator): Locator {
    return row.locator('button:has(span[aria-label="delete"])').first();
  }

  async openAddDrawer(): Promise<void> {
    await this.addButton.waitFor({ state: 'visible', timeout: 10_000 });
    await this.addButton.click();
    await this.drawer.waitFor({ state: 'visible', timeout: 10_000 });
    await expect(this.drawerTitle).toHaveText(/thêm cấu hình phân công/i);
  }

  async openEditDrawer(row: Locator): Promise<void> {
    await this.rowEditButton(row).click();
    await expect(this.drawer).toBeVisible();
    await expect(this.drawerTitle).toHaveText(/chỉnh sửa cấu hình phân công/i);
  }

  async selectLinhVuc(label: string): Promise<void> {
    await this.linhVucSelect.click();
    const opt = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').filter({ hasText: new RegExp(`^${label}$`) }).first();
    await opt.click();
    // Wait for dropdown close
    await expect(this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)')).toHaveCount(0, { timeout: 5000 }).catch(() => {});
  }

  async selectNguoiXuLy(label: string): Promise<void> {
    await this.nguoiXuLySelect.click();
    const opt = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').filter({ hasText: new RegExp(`^${label}$`) }).first();
    await opt.click();
    await expect(this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)')).toHaveCount(0, { timeout: 5000 }).catch(() => {});
  }

  async setUuTien(value: string): Promise<void> {
    await this.uuTienInput.fill('');
    if (value !== '') await this.uuTienInput.fill(value);
  }

  async getUuTienValue(): Promise<string> {
    return (await this.uuTienInput.inputValue()) ?? '';
  }

  async getSelectedLinhVucText(): Promise<string> {
    return (await this.drawer.locator('#linhVucId').locator('xpath=ancestor::div[contains(@class,"ant-select")][1]').first().innerText()).trim();
  }

  async getSelectedNguoiXuLyText(): Promise<string> {
    return (await this.drawer.locator('#nguoiXuLyId').locator('xpath=ancestor::div[contains(@class,"ant-select")][1]').first().innerText()).trim();
  }

  async submitDrawer(): Promise<void> {
    await this.drawerSubmitButton.click();
  }

  async cancelDrawer(): Promise<void> {
    await this.drawerCancelButton.click();
  }

  async closeDrawerIfOpen(): Promise<void> {
    if (await this.drawer.isVisible().catch(() => false)) {
      const cancel = this.drawerCancelButton;
      if (await cancel.isVisible().catch(() => false)) {
        await cancel.click();
      } else {
        await this.drawerCloseButton.click().catch(() => {});
      }
      await expect(this.drawer).toBeHidden({ timeout: 5000 }).catch(() => {});
    }
  }

  async waitForDrawerClosed(): Promise<void> {
    await expect(this.drawer).toBeHidden({ timeout: 10_000 });
  }

  async confirmPopup(): Promise<void> {
    await this.popconfirmConfirmButton.click();
  }

  async cancelPopup(): Promise<void> {
    await this.popconfirmCancelButton.click();
  }

  async getAllLinhVucOptions(): Promise<string[]> {
    await this.linhVucSelect.click();
    await this.page.waitForTimeout(500);
    const opts = await this.page
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option')
      .allInnerTexts();
    // close
    await this.page.keyboard.press('Escape');
    return opts.map((o) => o.trim()).filter(Boolean);
  }

  async getAllNguoiXuLyOptions(): Promise<string[]> {
    await this.nguoiXuLySelect.click();
    await this.page.waitForTimeout(500);
    const opts = await this.page
      .locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option')
      .allInnerTexts();
    await this.page.keyboard.press('Escape');
    return opts.map((o) => o.trim()).filter(Boolean);
  }

  async addMapping(linhVuc: string, nguoiXuLy: string, uuTien?: string): Promise<void> {
    await this.openAddDrawer();
    await this.selectLinhVuc(linhVuc);
    await this.selectNguoiXuLy(nguoiXuLy);
    if (uuTien !== undefined && uuTien !== null) await this.setUuTien(uuTien);
    await this.submitDrawer();
  }

  async deleteRow(row: Locator): Promise<void> {
    await this.rowDeleteButton(row).click();
    await expect(this.popconfirm).toBeVisible();
    await this.confirmPopup();
  }

  async toggleRowStatus(row: Locator): Promise<void> {
    await this.rowPowerOffButton(row).click();
    // popconfirm có thể xuất hiện hoặc không — tuỳ version
    if (await this.popconfirm.isVisible({ timeout: 1500 }).catch(() => false)) {
      await this.confirmPopup();
    }
  }

  /** Xóa sạch bảng (teardown / reset) — chú ý là KHÔNG xóa bản ghi seed ban đầu */
  async deleteMappingIfExists(linhVuc: string, nguoiXuLy: string): Promise<boolean> {
    const row = this.rowByLinhVucAndNguoiXuLy(linhVuc, nguoiXuLy);
    if (await row.count()) {
      await this.deleteRow(row);
      await this.waitForToast(/xóa|thành công/i, { timeout: 5000 }).catch(() => {});
      return true;
    }
    return false;
  }

  async waitForToast(pattern: RegExp, opts: { timeout?: number } = {}): Promise<string> {
    const toast = this.page.locator('.ant-message, .ant-notification-notice, [role="alert"]').filter({ hasText: pattern }).first();
    await toast.waitFor({ state: 'visible', timeout: opts.timeout ?? 10_000 });
    return (await toast.innerText()).trim();
  }
}
