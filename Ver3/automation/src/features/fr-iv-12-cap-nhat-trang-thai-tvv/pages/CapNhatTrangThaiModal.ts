import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Modal "Cập nhật trạng thái tư vấn viên" (FR-IV-12 / UC50).
 *
 * DOM đã recon (canbo_tinh, TVV DANG_HOAT_DONG):
 *  - Title: "Cập nhật trạng thái tư vấn viên"
 *  - Form field #1 label="Trạng thái mới" required, AntD Select id="trangThaiMoi"
 *    options khi trạng thái hiện tại = DANG_HOAT_DONG: ["Tạm dừng", "Vô hiệu hóa"]
 *  - Form field #2 label="Lý do thay đổi" required, textarea id="lyDo"
 *    placeholder "Nhập lý do thay đổi trạng thái (tối thiểu 10 ký tự)", maxlength=1000
 *  - Footer buttons: "Hủy" | "Xác nhận"
 */
export class CapNhatTrangThaiModal extends BasePage {
  readonly modal: Locator;
  readonly title: Locator;
  readonly btnClose: Locator;
  readonly labelTrangThaiMoi: Locator;
  readonly labelLyDo: Locator;
  readonly selectTrangThai: Locator;
  readonly selectTrangThaiInput: Locator;
  readonly textareaLyDo: Locator;
  readonly lyDoCounter: Locator;
  readonly btnHuy: Locator;
  readonly btnXacNhan: Locator;
  readonly formItems: Locator;
  readonly errorMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.modal = page.locator('[role="dialog"]:visible').first();
    this.title = this.modal.locator('.ant-modal-title');
    this.btnClose = this.modal.locator('.ant-modal-close');
    this.labelTrangThaiMoi = this.modal.locator('label[for="trangThaiMoi"]');
    this.labelLyDo = this.modal.locator('label[for="lyDo"]');
    this.selectTrangThai = this.modal.locator('.ant-select').first();
    this.selectTrangThaiInput = this.modal.locator('#trangThaiMoi');
    this.textareaLyDo = this.modal.locator('textarea#lyDo');
    this.lyDoCounter = this.modal.locator('.ant-input-data-count');
    this.btnHuy = this.modal.getByRole('button', { name: /^Hủy$|^Huỷ$/i });
    this.btnXacNhan = this.modal.getByRole('button', { name: /^Xác nhận$/i });
    this.formItems = this.modal.locator('.ant-form-item');
    this.errorMessages = this.modal.locator('.ant-form-item-explain-error, [role="alert"]');
  }

  async waitOpen(): Promise<void> {
    await expect(this.modal).toBeVisible({ timeout: 10_000 });
    await expect(this.title).toHaveText(/Cập nhật trạng thái tư vấn viên/i);
  }

  async waitClosed(): Promise<void> {
    await expect(this.modal).toHaveCount(0, { timeout: 10_000 }).catch(async () => {
      await expect(this.modal).toBeHidden({ timeout: 5_000 });
    });
  }

  async openTrangThaiDropdown(): Promise<void> {
    await this.selectTrangThai.click();
    await this.page.waitForTimeout(400);
  }

  async getDropdownOptions(): Promise<string[]> {
    await this.openTrangThaiDropdown();
    const opts = await this.page
      .locator('.ant-select-item-option-content')
      .allInnerTexts();
    return opts.map((s) => s.trim()).filter(Boolean);
  }

  async closeDropdown(): Promise<void> {
    await this.page.keyboard.press('Escape').catch(() => {});
    await this.page.waitForTimeout(200);
  }

  async selectTrangThaiMoi(label: string | RegExp): Promise<void> {
    await this.openTrangThaiDropdown();
    await this.page
      .locator('.ant-select-item-option-content')
      .filter({ hasText: label })
      .first()
      .click();
    await this.page.waitForTimeout(300);
  }

  async fillLyDo(text: string): Promise<void> {
    await this.textareaLyDo.fill(text);
  }

  async clickXacNhan(): Promise<void> {
    await this.btnXacNhan.click();
  }

  async clickHuy(): Promise<void> {
    await this.btnHuy.click();
  }

  async clickCloseX(): Promise<void> {
    await this.btnClose.click();
  }

  async pressEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }

  async getLyDoCounterText(): Promise<string> {
    return (await this.lyDoCounter.innerText().catch(() => '')).trim();
  }

  async getLyDoMaxLength(): Promise<number | null> {
    const v = await this.textareaLyDo.getAttribute('maxlength');
    return v ? parseInt(v, 10) : null;
  }

  async getErrorMessages(): Promise<string[]> {
    return (await this.errorMessages.allInnerTexts()).map((s) => s.trim()).filter(Boolean);
  }

  async getFooterButtonTexts(): Promise<string[]> {
    const btns = await this.modal.locator('.ant-modal-footer button:visible').allInnerTexts();
    return btns.map((s) => s.trim()).filter(Boolean);
  }
}
