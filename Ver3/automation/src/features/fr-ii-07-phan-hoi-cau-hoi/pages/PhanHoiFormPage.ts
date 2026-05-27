import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-II-02 — Chi tiết Hỏi đáp + khối "Nội dung phản hồi" (FR-II-07).
 *
 * Locators từ SRS UX-Spec MH-02.2 (rows 19-26) + mở rộng từ fr-ii-03/HoiDapTiepNhanPage
 * cho các action-bar buttons đã verify.
 */
export class PhanHoiFormPage extends BasePage {
  readonly heading: Locator;
  readonly statusBadges: Locator;
  readonly soanPhanHoiButton: Locator;
  readonly phanCongButton: Locator;

  // Khối soạn phản hồi
  readonly dropdownMau: Locator;
  readonly editorNoiDung: Locator;
  readonly textareaVbpl: Locator;
  readonly textareaGoiY: Locator;
  readonly fileUploadInput: Locator;
  readonly uploadedFileItems: Locator;
  readonly checkboxDaTraLoi: Locator;
  readonly luuNhapButton: Locator;
  readonly guiPhanHoiButton: Locator;
  readonly charCounter: Locator;

  // Dialogs & toast
  readonly anyModal: Locator;
  readonly warnPhanHoiModal: Locator;
  readonly confirmDaTraLoiModal: Locator;
  readonly toastSuccess: Locator;
  readonly toastError: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1, h2, h3, h4, h5, h6').filter({ hasText: /Chi tiết Hỏi đáp/i }).first();
    this.statusBadges = page.locator('.ant-tag');

    this.soanPhanHoiButton = page.getByRole('button', { name: /Soạn phản hồi/i });
    this.phanCongButton = page.getByRole('button', { name: /^Phân công$/ });

    // Dropdown "Chèn mẫu phản hồi" — searchable select
    this.dropdownMau = page
      .locator('.ant-select')
      .filter({ hasText: /chèn mẫu|chọn mẫu|mẫu phản hồi/i })
      .first();

    // Rich-text editor: có thể là contenteditable (antd TextArea / tiptap / quill).
    // Ưu tiên contenteditable, fallback textarea có label "Nội dung phản hồi"
    this.editorNoiDung = page
      .locator('[contenteditable="true"], textarea')
      .filter({ hasNotText: /văn bản|gợi ý|ghi chú|lý do/i })
      .first();

    this.textareaVbpl = page
      .locator('textarea')
      .filter({ hasText: '' })
      .and(page.locator('textarea[placeholder*="pháp luật" i], textarea[placeholder*="VBPL" i]'))
      .first();

    this.textareaGoiY = page.locator('textarea[placeholder*="gợi ý" i], textarea[placeholder*="cho DN" i]').first();

    this.fileUploadInput = page.locator('input[type="file"]').first();
    this.uploadedFileItems = page.locator('.ant-upload-list-item');

    this.checkboxDaTraLoi = page.locator('label').filter({ hasText: /Đã trả lời/i }).locator('input[type="checkbox"]').first();

    this.luuNhapButton = page.getByRole('button', { name: /Lưu nháp/i });
    this.guiPhanHoiButton = page.getByRole('button', { name: /^Gửi phản hồi$/i });

    this.charCounter = page.locator('text=/\\d+\\s*\\/\\s*5000/').first();

    this.anyModal = page.locator('.ant-modal:visible, .ant-popconfirm:visible, .ant-popover:visible').first();
    this.warnPhanHoiModal = page
      .locator('.ant-modal:visible, .ant-popconfirm:visible')
      .filter({ hasText: /không phải người được phân công/i })
      .first();
    this.confirmDaTraLoiModal = page
      .locator('.ant-modal:visible, .ant-popconfirm:visible')
      .filter({ hasText: /chờ phê duyệt|đã trả lời|không thể chỉnh sửa/i })
      .first();

    this.toastSuccess = page.locator('.ant-message-success, .ant-notification-notice-success');
    this.toastError = page.locator('.ant-message-error, .ant-notification-notice-error, .ant-form-item-explain-error');
  }

  async gotoDetail(href: string): Promise<void> {
    await this.page.goto(href);
    await this.page.waitForLoadState('networkidle');
  }

  async waitForLoaded(timeout = 15_000): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout });
  }

  async getStatusTagText(): Promise<string> {
    const candidates = await this.page.locator('.ant-tag').allInnerTexts();
    const statuses = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ phê duyệt', 'Đã duyệt', 'Công khai', 'Hoàn thành', 'Hủy'];
    for (const c of candidates) {
      const t = c.trim();
      if (statuses.includes(t)) return t;
    }
    return (candidates[0] || '').trim();
  }

  async isSoanPhanHoiVisible(timeout = 3000): Promise<boolean> {
    return this.soanPhanHoiButton.isVisible({ timeout }).catch(() => false);
  }

  async clickSoanPhanHoi(): Promise<void> {
    await this.soanPhanHoiButton.click();
  }

  async isWarnPhanHoiModalVisible(timeout = 3000): Promise<boolean> {
    return this.warnPhanHoiModal.isVisible({ timeout }).catch(() => false);
  }

  async confirmWarnPhanHoi(): Promise<void> {
    const btn = this.warnPhanHoiModal
      .locator('button')
      .filter({ hasText: /^(Tiếp tục|Xác nhận|Đồng ý|Có|OK)$/i })
      .first();
    if (await btn.count()) await btn.click();
  }

  /**
   * Fill rich-text editor. Works with contenteditable or plain textarea.
   */
  async fillNoiDung(text: string): Promise<void> {
    const el = this.editorNoiDung;
    await el.waitFor({ state: 'visible', timeout: 10_000 });
    const tag = await el.evaluate((n) => n.tagName.toLowerCase()).catch(() => '');
    if (tag === 'textarea') {
      await el.fill(text);
    } else {
      await el.click();
      await this.page.keyboard.press('Control+A');
      await this.page.keyboard.press('Delete');
      await el.evaluate((n, v) => {
        (n as HTMLElement).innerText = v;
        n.dispatchEvent(new Event('input', { bubbles: true }));
      }, text);
    }
  }

  async getNoiDungText(): Promise<string> {
    return this.editorNoiDung
      .evaluate((n) => ((n as HTMLElement).innerText || (n as HTMLTextAreaElement).value || '').trim())
      .catch(() => '');
  }

  async getNoiDungInnerHTML(): Promise<string> {
    return this.editorNoiDung.evaluate((n) => (n as HTMLElement).innerHTML || '').catch(() => '');
  }

  async getCharCount(): Promise<number> {
    const txt = await this.charCounter.innerText().catch(() => '');
    const m = txt.match(/(\d+)\s*\/\s*5000/);
    return m ? parseInt(m[1], 10) : -1;
  }

  async tickDaTraLoi(): Promise<void> {
    await this.checkboxDaTraLoi.check({ force: true });
  }

  async uncheckDaTraLoi(): Promise<void> {
    await this.checkboxDaTraLoi.uncheck({ force: true });
  }

  async isDaTraLoiChecked(): Promise<boolean> {
    return this.checkboxDaTraLoi.isChecked().catch(() => false);
  }

  async confirmDaTraLoi(): Promise<void> {
    if (await this.confirmDaTraLoiModal.isVisible({ timeout: 2000 }).catch(() => false)) {
      const btn = this.confirmDaTraLoiModal
        .locator('button')
        .filter({ hasText: /^(Xác nhận|Đồng ý|OK|Có)$/i })
        .first();
      if (await btn.count()) await btn.click();
    }
  }

  async cancelDaTraLoi(): Promise<void> {
    if (await this.confirmDaTraLoiModal.isVisible({ timeout: 2000 }).catch(() => false)) {
      const btn = this.confirmDaTraLoiModal
        .locator('button')
        .filter({ hasText: /^(Hủy|Không|Cancel)$/i })
        .first();
      if (await btn.count()) await btn.click();
    }
  }

  async clickLuuNhap(): Promise<void> {
    await this.luuNhapButton.click();
  }

  async clickGuiPhanHoi(): Promise<void> {
    await this.guiPhanHoiButton.click();
  }

  async getToastTextsFiltered(): Promise<{ success: string[]; error: string[] }> {
    const success = await this.toastSuccess.allInnerTexts().catch(() => []);
    const error = await this.toastError.allInnerTexts().catch(() => []);
    return { success: success.map((s) => s.trim()), error: error.map((s) => s.trim()) };
  }

  async getFormFieldErrors(): Promise<string[]> {
    return this.page.locator('.ant-form-item-explain-error').allInnerTexts().catch(() => []);
  }

  async attachFile(filePath: string): Promise<void> {
    await this.fileUploadInput.setInputFiles(filePath);
  }

  async getUploadedFileNames(): Promise<string[]> {
    const items = await this.uploadedFileItems.allInnerTexts().catch(() => []);
    return items.map((i) => i.trim()).filter(Boolean);
  }
}

export const STATUS_LABELS = {
  MOI: 'Mới',
  TIEP_NHAN: 'Tiếp nhận',
  DANG_XU_LY: 'Đang xử lý',
  CHO_PHE_DUYET: 'Chờ phê duyệt',
  DA_DUYET: 'Đã duyệt',
  CONG_KHAI: 'Công khai',
  HOAN_THANH: 'Hoàn thành',
  HUY: 'Hủy',
} as const;
