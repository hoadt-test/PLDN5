import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Modal confirm khi xóa / hủy thay đổi.
 * Ant Design Modal.confirm tạo `.ant-modal-confirm`.
 */
export class ConfirmModal extends BasePage {
  readonly modal: Locator;
  readonly title: Locator;
  readonly content: Locator;
  readonly okButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.modal = page.locator('.ant-modal-confirm, .ant-modal:visible').filter({
      has: page.locator('button').filter({ hasText: /^(OK|Đồng ý|Xóa|Xoá|Có)$/i }),
    }).first();
    this.title = this.modal.locator('.ant-modal-confirm-title, .ant-modal-title').first();
    this.content = this.modal.locator('.ant-modal-confirm-content, .ant-modal-body').first();
    this.okButton = this.modal.locator('button.ant-btn-primary, button.ant-btn-dangerous').last();
    this.cancelButton = this.modal.locator('button').filter({ hasText: /^(Hủy|Huỷ|Cancel|Không)$/i }).first();
  }

  async waitForOpen(): Promise<void> {
    await expect(this.modal).toBeVisible({ timeout: 10_000 });
  }

  async waitForClosed(): Promise<void> {
    await expect(this.modal).toBeHidden({ timeout: 10_000 });
  }

  async getTitleText(): Promise<string> {
    return ((await this.title.innerText().catch(() => '')) || '').trim();
  }

  async getContentText(): Promise<string> {
    return ((await this.content.innerText().catch(() => '')) || '').trim();
  }

  async confirm(): Promise<void> {
    await this.okButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
