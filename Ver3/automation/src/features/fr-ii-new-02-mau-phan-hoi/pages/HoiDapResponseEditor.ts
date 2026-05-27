import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * POM cho vùng soạn phản hồi tại SCR-II-02 (Chi tiết hỏi đáp).
 * Tập trung vào **Dropdown chèn mẫu** (SRS item #19) — M6 của FR-II-NEW-02.
 */
export class HoiDapResponseEditor extends BasePage {
  readonly chenMauDropdown: Locator;
  readonly chenMauOptions: Locator;
  readonly chenMauSearchInput: Locator;
  readonly chenMauEmptyState: Locator;
  readonly noiDungEditor: Locator;
  readonly saveDraftButton: Locator;
  readonly submitResponseButton: Locator;
  readonly overwriteConfirmDialog: Locator;

  constructor(page: Page) {
    super(page);
    this.chenMauDropdown = page
      .locator('.ant-select, .ant-form-item')
      .filter({ hasText: /chèn mẫu|chọn mẫu|mẫu phản hồi/i })
      .first();
    this.chenMauOptions = page.locator('.ant-select-item-option, [role="option"]');
    this.chenMauSearchInput = page.locator('.ant-select-dropdown input[type="search"], .ant-select-selection-search-input').last();
    this.chenMauEmptyState = page.locator('.ant-select-empty, .ant-empty').filter({
      hasText: /không có|chưa có mẫu|không tìm thấy/i,
    });
    this.noiDungEditor = page.locator('[contenteditable="true"], .ql-editor, textarea[name*="noi_dung"]').first();
    this.saveDraftButton = page.getByRole('button', { name: /lưu nháp/i });
    this.submitResponseButton = page.getByRole('button', { name: /gửi phản hồi/i });
    this.overwriteConfirmDialog = page.locator('.ant-modal, [role="dialog"]').filter({
      hasText: /sẽ bị thay thế|nội dung hiện tại|overwrite|ghi đè/i,
    });
  }

  async isDropdownPresent(timeout = 3000): Promise<boolean> {
    return this.chenMauDropdown.isVisible({ timeout }).catch(() => false);
  }

  async openDropdown(): Promise<void> {
    await expect(this.chenMauDropdown, 'Dropdown "Chèn mẫu" phải hiển thị khi hỏi đáp đang DANG_XU_LY').toBeVisible({
      timeout: 5000,
    });
    await this.chenMauDropdown.click();
  }

  async getVisibleOptionTexts(): Promise<string[]> {
    await this.chenMauOptions.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    return this.chenMauOptions.allInnerTexts().catch(() => []);
  }

  async searchOption(keyword: string): Promise<void> {
    await this.chenMauSearchInput.fill(keyword);
  }

  async selectOptionByText(textFragment: string | RegExp): Promise<void> {
    const opt = this.chenMauOptions.filter({ hasText: textFragment }).first();
    await expect(opt).toBeVisible({ timeout: 5000 });
    await opt.click();
  }

  async getEditorText(): Promise<string> {
    return (await this.noiDungEditor.innerText().catch(() => '')) ?? '';
  }

  async typeIntoEditor(text: string): Promise<void> {
    await this.noiDungEditor.click();
    await this.page.keyboard.type(text);
  }

  async clearEditor(): Promise<void> {
    await this.noiDungEditor.click();
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.press('Delete');
  }
}
