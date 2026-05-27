import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface MauPhanHoiPayload {
  tenMau: string;
  linhVuc?: string;
  loai?: 'MAU_CAU_HOI' | 'MAU_PHAN_HOI';
  trangThai?: 'KICH_HOAT' | 'VO_HIEU_HOA';
  moTa?: string;
  tuKhoa?: string;
  noiDungHtml: string;
}

export class MauPhanHoiModal extends BasePage {
  readonly modal: Locator;
  readonly title: Locator;
  readonly tenMauInput: Locator;
  readonly linhVucSelect: Locator;
  readonly loaiSelect: Locator;
  readonly trangThaiSelect: Locator;
  readonly moTaInput: Locator;
  readonly tuKhoaInput: Locator;
  readonly editorContent: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly tenMauError: Locator;
  readonly noiDungError: Locator;
  readonly linhVucError: Locator;

  constructor(page: Page) {
    super(page);
    this.modal = page.locator('.ant-modal').last();
    this.title = this.modal.locator('.ant-modal-title, [class*="ModalTitle"]').first();
    this.tenMauInput = this.modal.locator('input').filter({ hasNot: page.locator('[type="password"]') }).first();
    this.linhVucSelect = this.modal.locator('.ant-select').filter({ hasText: /lĩnh vực/i }).first();
    this.loaiSelect = this.modal.locator('.ant-select').filter({ hasText: /loại/i }).first();
    this.trangThaiSelect = this.modal.locator('.ant-select').filter({ hasText: /trạng thái/i }).first();
    this.moTaInput = this.modal.locator('textarea').first();
    this.tuKhoaInput = this.modal.locator('input').nth(1);
    this.editorContent = this.modal.locator('[contenteditable="true"], textarea[name*="noi_dung"], .ql-editor, [class*="editor"]').first();
    this.saveButton = this.modal.getByRole('button', { name: /^(lưu|cập nhật|save)$/i });
    this.cancelButton = this.modal.getByRole('button', { name: /^(hủy|huỷ|cancel)$/i });
    this.tenMauError = this.modal
      .locator('.ant-form-item-explain-error, [role="alert"]')
      .filter({ hasText: /tên mẫu.*bắt buộc|ERR-MPH-01/i })
      .first();
    this.noiDungError = this.modal
      .locator('.ant-form-item-explain-error, [role="alert"]')
      .filter({ hasText: /nội dung.*bắt buộc|ERR-MPH-02/i })
      .first();
    this.linhVucError = this.modal
      .locator('.ant-form-item-explain-error, [role="alert"]')
      .filter({ hasText: /lĩnh vực.*bắt buộc/i })
      .first();
  }

  async waitForOpen(): Promise<void> {
    await expect(this.modal).toBeVisible({ timeout: 10_000 });
  }

  async selectByLabel(select: Locator, optionText: string | RegExp): Promise<void> {
    await select.click();
    const opt = this.page.locator('.ant-select-item-option, [role="option"]').filter({ hasText: optionText }).first();
    await opt.click({ timeout: 5000 });
  }

  async fillPayload(p: MauPhanHoiPayload): Promise<void> {
    if (p.tenMau) {
      await this.tenMauInput.fill(p.tenMau);
    }
    if (p.linhVuc) {
      await this.selectByLabel(this.linhVucSelect, new RegExp(p.linhVuc, 'i')).catch(() => {});
    }
    if (p.loai) {
      const loaiText = p.loai === 'MAU_CAU_HOI' ? /mẫu câu hỏi/i : /mẫu phản hồi/i;
      await this.selectByLabel(this.loaiSelect, loaiText).catch(() => {});
    }
    if (p.trangThai) {
      const text = p.trangThai === 'KICH_HOAT' ? /kích hoạt/i : /vô hiệu hóa|vô hiệu hoá/i;
      await this.selectByLabel(this.trangThaiSelect, text).catch(() => {});
    }
    if (p.moTa !== undefined) {
      await this.moTaInput.fill(p.moTa);
    }
    if (p.tuKhoa !== undefined) {
      await this.tuKhoaInput.fill(p.tuKhoa);
    }
    if (p.noiDungHtml !== undefined) {
      await this.editorContent.click();
      await this.page.keyboard.type(p.noiDungHtml);
    }
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async isClosed(): Promise<boolean> {
    return !(await this.modal.isVisible({ timeout: 3000 }).catch(() => false));
  }
}
