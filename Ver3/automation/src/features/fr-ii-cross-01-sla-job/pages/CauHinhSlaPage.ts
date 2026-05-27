import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class CauHinhSlaPage extends BasePage {
  readonly url = '/cau-hinh-he-thong';

  readonly tabSla: Locator;
  readonly infoBox: Locator;
  readonly snapshotAlert: Locator;
  readonly saveButton: Locator;

  readonly rowHoiDap: Locator;
  readonly thoiHanInput: Locator;
  readonly muc1Input: Locator;
  readonly muc2Input: Locator;
  readonly quaHanNghiemTrongInput: Locator;
  readonly emailToggle: Locator;
  readonly appToggle: Locator;

  constructor(page: Page) {
    super(page);
    this.tabSla = page.locator('div[role="tab"]', { hasText: /SLA|Thời hạn xử lý/i }).first();
    this.infoBox = page.locator('.ant-alert', { hasText: /Bình thường|Sắp hết hạn|Quá hạn/i }).first();
    this.snapshotAlert = page.locator('.ant-alert', { hasText: /Hồ sơ MỚI áp dụng cấu hình|snapshot/i }).first();
    this.saveButton = page.getByRole('button', { name: /Lưu cấu hình|^Lưu$/ });
    this.rowHoiDap = page.locator('tr', { hasText: /HOI_DAP/i }).first();
    this.thoiHanInput = this.rowHoiDap.locator('input').nth(0);
    this.muc1Input = this.rowHoiDap.locator('input').nth(1);
    this.muc2Input = this.rowHoiDap.locator('input').nth(2);
    this.quaHanNghiemTrongInput = this.rowHoiDap.locator('input').nth(3);
    this.emailToggle = this.rowHoiDap.locator('.ant-switch').nth(0);
    this.appToggle = this.rowHoiDap.locator('.ant-switch').nth(1);
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url);
    await this.page.waitForLoadState('networkidle');
  }

  async selectSlaTab(): Promise<void> {
    if (await this.tabSla.count()) {
      await this.tabSla.click();
      await this.page.waitForLoadState('networkidle');
    }
  }

  async isToggleOn(toggle: Locator): Promise<boolean> {
    const cls = (await toggle.getAttribute('class')) || '';
    return cls.includes('ant-switch-checked');
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getSuccessToastText(timeout = 5000): Promise<string> {
    const toast = this.page.locator('.ant-message-success, .ant-notification-notice-success, [role="alert"]').first();
    await toast.waitFor({ state: 'visible', timeout }).catch(() => {});
    return ((await toast.innerText().catch(() => '')) || '').trim();
  }
}
