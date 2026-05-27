import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class RejectHoiDapModal extends BasePage {
  readonly trigger: Locator;
  readonly modal: Locator;
  readonly reasonInput: Locator;
  readonly confirmButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.trigger = page.getByRole('button', { name: /^Từ chối$/ });
    this.modal = page.locator('.ant-modal-content').filter({
      has: page.locator('.ant-modal-title', { hasText: /Từ chối|Từ chối phê duyệt/i }),
    });
    this.reasonInput = this.modal.locator('textarea, input[placeholder*="lý do" i]').first();
    this.confirmButton = this.modal.getByRole('button', { name: /Xác nhận|Đồng ý|Từ chối/i }).last();
    this.cancelButton = this.modal.getByRole('button', { name: /Hủy|Đóng/i });
  }

  async openRejectModal(): Promise<void> {
    await this.trigger.click();
    await expect(this.modal).toBeVisible({ timeout: 10_000 });
  }

  async fillReason(text: string): Promise<void> {
    await this.reasonInput.fill(text);
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click();
    await this.modal.waitFor({ state: 'hidden', timeout: 15_000 });
    await this.page.waitForLoadState('networkidle');
  }
}
