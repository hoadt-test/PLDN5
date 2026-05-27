import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class ConfirmDialog extends BasePage {
  readonly dialog: Locator;
  readonly title: Locator;
  readonly cancelButton: Locator;
  readonly confirmButton: Locator;

  constructor(page: Page, titlePattern: RegExp) {
    super(page);
    this.dialog = page.getByRole('dialog', { name: titlePattern }).first();
    this.title = this.dialog.locator('div').filter({ hasText: titlePattern }).first();
    this.cancelButton = this.dialog.getByRole('button', { name: /^Hủy$/i });
    // Primary button = bất kỳ button không phải "Hủy" (thường dialog AntD có 2 nút)
    this.confirmButton = this.dialog
      .getByRole('button')
      .filter({ hasNotText: /^Hủy$/i })
      .first();
  }

  async waitOpen(): Promise<void> {
    await expect(this.dialog).toBeVisible({ timeout: 10_000 });
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await expect(this.dialog).not.toBeVisible({ timeout: 10_000 });
  }

  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }
}

export class TuChoiModal extends BasePage {
  readonly dialog: Locator;
  readonly reasonTextarea: Locator;
  readonly counter: Locator;
  readonly cancelButton: Locator;
  readonly confirmButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.dialog = page.getByRole('dialog', { name: /Từ chối phản hồi|Từ chối hỏi đáp/i }).first();
    this.reasonTextarea = this.dialog.locator('textarea').first();
    this.counter = this.dialog.locator('text=/\\d+\\s*\\/\\s*1000/');
    this.cancelButton = this.dialog.getByRole('button', { name: /^Hủy$/i });
    this.confirmButton = this.dialog.getByRole('button', { name: /Xác nhận từ chối|Từ chối/i });
    this.errorMessage = this.dialog.locator(
      '.ant-form-item-explain, [class*="error"], .ant-form-item-has-error'
    );
  }

  async waitOpen(): Promise<void> {
    await expect(this.dialog).toBeVisible({ timeout: 10_000 });
  }

  async fillReason(reason: string): Promise<void> {
    await this.reasonTextarea.fill(reason);
  }

  async submit(): Promise<void> {
    await this.confirmButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async getCounterText(): Promise<string> {
    return (await this.counter.first().innerText().catch(() => '')).trim();
  }

  async getReasonMaxLength(): Promise<number> {
    const ml = await this.reasonTextarea.getAttribute('maxlength');
    return ml ? parseInt(ml, 10) : 0;
  }

  async getErrorText(): Promise<string> {
    const count = await this.errorMessage.count();
    if (count === 0) return '';
    return (await this.errorMessage.first().innerText().catch(() => '')).trim();
  }
}
