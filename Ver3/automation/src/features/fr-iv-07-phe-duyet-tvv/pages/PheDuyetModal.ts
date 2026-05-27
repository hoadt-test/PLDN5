import { Page, Locator, expect } from '@playwright/test';

/**
 * Modal xác nhận Phê duyệt / Từ chối trên SCR-IV-03 (FR-IV-07).
 * Ant Design Modal: `.ant-modal` chứa title, body (textarea lý do / input số QĐ), footer buttons.
 */
export class PheDuyetModal {
  readonly modal: Locator;
  readonly title: Locator;
  readonly textareaLyDo: Locator;
  readonly inputSoQuyetDinh: Locator;
  readonly btnXacNhan: Locator;
  readonly btnHuy: Locator;

  constructor(private page: Page) {
    this.modal = page.locator('.ant-modal:visible, [role="dialog"]:visible').last();
    this.title = this.modal.locator('.ant-modal-title, [role="heading"]').first();
    this.textareaLyDo = this.modal
      .locator('textarea, [role="textbox"]')
      .filter({ hasNot: page.locator('[aria-hidden="true"]') })
      .first();
    this.inputSoQuyetDinh = this.modal
      .locator('input[placeholder*="quyết định" i], input[placeholder*="số QĐ" i]')
      .first();
    this.btnXacNhan = this.modal
      .getByRole('button', { name: /^(Xác nhận|OK|Đồng ý|Phê duyệt|Từ chối|Gửi)$/i })
      .last();
    this.btnHuy = this.modal.getByRole('button', { name: /^(Hủy|Huỷ|Cancel|Thoát)$/i }).first();
  }

  async waitOpened(): Promise<void> {
    await this.modal.waitFor({ state: 'visible', timeout: 10_000 });
  }

  async waitClosed(): Promise<void> {
    await this.modal.waitFor({ state: 'hidden', timeout: 10_000 }).catch(() => {});
  }

  async fillLyDo(text: string): Promise<void> {
    await this.textareaLyDo.fill(text);
  }

  async fillSoQuyetDinh(text: string): Promise<void> {
    const count = await this.inputSoQuyetDinh.count();
    if (count === 0) return;
    await this.inputSoQuyetDinh.fill(text);
  }

  async confirm(): Promise<void> {
    await this.btnXacNhan.click();
  }

  async cancel(): Promise<void> {
    await this.btnHuy.click();
  }

  async hasLyDoField(): Promise<boolean> {
    return (await this.textareaLyDo.count()) > 0;
  }

  async hasSoQuyetDinhField(): Promise<boolean> {
    return (await this.inputSoQuyetDinh.count()) > 0;
  }

  async getErrorText(): Promise<string> {
    const err = this.modal.locator('.ant-form-item-explain-error, [role="alert"]').first();
    await err.waitFor({ state: 'visible', timeout: 3_000 }).catch(() => {});
    return (await err.innerText().catch(() => '')).trim();
  }

  async isConfirmDisabled(): Promise<boolean> {
    return (await this.btnXacNhan.isDisabled().catch(() => false)) === true;
  }
}
