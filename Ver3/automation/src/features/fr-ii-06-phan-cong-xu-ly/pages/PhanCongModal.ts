import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-II-03 — Modal "Phân công xử lý" (overlay trên SCR-II-02).
 * FR-II-06 (UC15).
 *
 * DOM thực tế (recon 2026-04-19):
 *  - role="dialog" Ant Modal width=800px
 *  - .ant-modal-title = "Phân công xử lý — #{ma_hoi_dap}"
 *  - 4 label read-only: Lĩnh vực PL, Trạng thái, Deadline SLA, Nội dung
 *  - Gợi ý table với cột: radio, Họ tên, Email, Workload, Ưu tiên
 *    (SPEC quy định thêm Đơn vị + Lĩnh vực chuyên môn — actual chỉ 5 cột)
 *  - textarea Ghi chú phân công (placeholder "Nhập ghi chú (tuỳ chọn)")
 *  - ant-picker Thời hạn xử lý (placeholder "Chọn thời hạn (tuỳ chọn)")
 *  - Footer: [Hủy] secondary + [Phân công] primary (disabled when no user picked)
 */
export class PhanCongModal extends BasePage {
  readonly dialog: Locator;
  readonly title: Locator;
  readonly closeX: Locator;

  readonly summaryBlock: Locator;
  readonly linhVucValue: Locator;
  readonly trangThaiValue: Locator;
  readonly deadlineValue: Locator;
  readonly noiDungValue: Locator;

  readonly suggestionLabel: Locator;
  readonly suggestionTable: Locator;
  readonly suggestionHeaderCells: Locator;
  readonly suggestionRows: Locator;
  readonly suggestionEmpty: Locator;

  readonly ghiChuTextarea: Locator;
  readonly thoiHanInput: Locator;

  readonly btnCancel: Locator;
  readonly btnSubmit: Locator;

  constructor(page: Page) {
    super(page);
    this.dialog = page.locator('.ant-modal[role="dialog"]:visible').last();
    this.title = this.dialog.locator('.ant-modal-title');
    this.closeX = this.dialog.locator('.ant-modal-close');

    this.summaryBlock = this.dialog.locator('.ant-modal-body > div').first();
    this.linhVucValue = this.summaryBlock.locator('div:has(span:text-is("Lĩnh vực PL:")) > span').nth(1);
    this.trangThaiValue = this.summaryBlock.locator('div:has(span:text-is("Trạng thái:")) > span').nth(1);
    this.deadlineValue = this.summaryBlock.locator('div:has(span:text-is("Deadline SLA:")) > span').nth(1);
    this.noiDungValue = this.summaryBlock.locator('div:has(span:text-is("Nội dung:")) > span').nth(1);

    this.suggestionLabel = this.dialog.locator('span:has(strong:text-is("Gợi ý phân công"))').first();
    this.suggestionTable = this.dialog.locator('.ant-table-wrapper').first();
    this.suggestionHeaderCells = this.suggestionTable.locator('.ant-table-thead th');
    this.suggestionRows = this.suggestionTable.locator('.ant-table-tbody > tr:not(.ant-table-placeholder):not(.ant-table-measure-row)');
    this.suggestionEmpty = this.suggestionTable.locator('.ant-table-placeholder, .ant-empty-description');

    this.ghiChuTextarea = this.dialog.locator('textarea[placeholder*="Nhập ghi chú"]');
    this.thoiHanInput = this.dialog.locator('input[placeholder*="Chọn thời hạn"]');

    this.btnCancel = this.dialog.locator('.ant-modal-footer button:has(span:text-is("Hủy"))');
    this.btnSubmit = this.dialog.locator('.ant-modal-footer button:has(span:text-is("Phân công"))');
  }

  async waitForOpen(timeout = 15_000): Promise<void> {
    await this.dialog.waitFor({ state: 'visible', timeout });
    await this.title.waitFor({ state: 'visible', timeout });
  }

  async waitForClose(timeout = 10_000): Promise<void> {
    await this.dialog.waitFor({ state: 'hidden', timeout });
  }

  async getTitleText(): Promise<string> {
    return (await this.title.innerText()).trim();
  }

  async getSuggestionColumns(): Promise<string[]> {
    return (await this.suggestionHeaderCells.allInnerTexts()).map((t) => t.trim());
  }

  async getSuggestionRowCount(): Promise<number> {
    return this.suggestionRows.count();
  }

  async isSuggestionEmpty(): Promise<boolean> {
    return this.suggestionEmpty.isVisible().catch(() => false);
  }

  async isSubmitDisabled(): Promise<boolean> {
    const disabled = await this.btnSubmit.getAttribute('disabled');
    const ariaDisabled = await this.btnSubmit.getAttribute('aria-disabled');
    const cls = (await this.btnSubmit.getAttribute('class')) || '';
    return disabled !== null || ariaDisabled === 'true' || cls.includes('ant-btn-disabled');
  }

  async fillGhiChu(text: string): Promise<void> {
    await this.ghiChuTextarea.fill(text);
  }

  async getGhiChuValue(): Promise<string> {
    return this.ghiChuTextarea.inputValue();
  }

  async getThoiHanValue(): Promise<string> {
    return this.thoiHanInput.inputValue();
  }

  async clickCancel(): Promise<void> {
    await this.btnCancel.click();
  }

  async clickCloseX(): Promise<void> {
    await this.closeX.click();
  }

  async pressEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }

  async clickOverlay(): Promise<void> {
    await this.page.locator('.ant-modal-wrap, .ant-modal-mask').first().click({ position: { x: 5, y: 5 }, force: true });
  }

  async pickSuggestionRow(idx: number): Promise<void> {
    const row = this.suggestionRows.nth(idx);
    const radio = row.locator('input[type="radio"], .ant-radio-input').first();
    await radio.click();
  }

  async clickSubmit(): Promise<void> {
    await this.btnSubmit.click();
  }
}
