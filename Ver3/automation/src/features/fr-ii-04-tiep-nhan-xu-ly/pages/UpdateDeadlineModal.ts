import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class UpdateDeadlineModal extends BasePage {
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly dateInput: Locator;
  readonly reasonTextarea: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly closeIcon: Locator;
  readonly validationErrors: Locator;

  constructor(page: Page) {
    super(page);
    this.modal = page.locator('.ant-modal-content').last();
    this.modalTitle = this.modal.locator('.ant-modal-title');
    this.dateInput = this.modal.locator('input.ant-picker-input, input[placeholder*="chọn" i]').first();
    this.reasonTextarea = this.modal.locator('textarea');
    this.saveButton = this.modal.getByRole('button', { name: /^Lưu$/ });
    this.cancelButton = this.modal.getByRole('button', { name: /^Hủy$/ });
    this.closeIcon = this.modal.locator('.ant-modal-close');
    this.validationErrors = this.modal.locator('.ant-form-item-explain-error, .ant-form-item-has-error');
  }

  async waitForOpen(): Promise<void> {
    await expect(this.modal).toBeVisible({ timeout: 10_000 });
  }

  async isOpen(): Promise<boolean> {
    return this.modal.isVisible().catch(() => false);
  }

  async fillDate(ddMmYyyy: string): Promise<void> {
    await this.dateInput.click();
    await this.dateInput.fill(ddMmYyyy);
    await this.page.keyboard.press('Enter');
    await this.page.waitForTimeout(300);
  }

  async fillReason(reason: string): Promise<void> {
    await this.reasonTextarea.fill(reason);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await this.page.waitForTimeout(400);
  }

  async closeByIcon(): Promise<void> {
    await this.closeIcon.click();
    await this.page.waitForTimeout(400);
  }

  async waitForClose(): Promise<void> {
    await expect(this.modal).toBeHidden({ timeout: 10_000 });
  }
}
