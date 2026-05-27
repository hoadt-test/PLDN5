import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface HoiDapFormInput {
  noiDung?: string;
  linhVuc?: string;
  kenhTiepNhan?: 'DVC' | 'Cổng PLQG' | 'Trực tiếp' | 'Hệ thống khác';
  tenNguoiGui?: string;
  emailNguoiGui?: string;
  sdtNguoiGui?: string;
  doanhNghiep?: string;
}

/**
 * Drawer Thêm mới / Chỉnh sửa Hỏi đáp (SCR-II-01 Thành phần 6).
 * App có thể render dạng `.ant-drawer-content` hoặc `.ant-modal-content`.
 */
export class HoiDapFormDrawer extends BasePage {
  readonly drawer: Locator;
  readonly drawerTitle: Locator;
  readonly closeButton: Locator;
  readonly noiDungTextarea: Locator;
  readonly noiDungCounter: Locator;
  readonly maHoiDapInput: Locator;
  readonly linhVucSelect: Locator;
  readonly kenhTiepNhanSelect: Locator;
  readonly tenNguoiGuiInput: Locator;
  readonly emailNguoiGuiInput: Locator;
  readonly sdtNguoiGuiInput: Locator;
  readonly doanhNghiepInput: Locator;
  readonly fileUploadInput: Locator;
  readonly cancelButton: Locator;
  readonly saveButton: Locator;
  readonly errorMessages: Locator;

  constructor(page: Page) {
    super(page);
    // Drawer or Modal — match any visible dialog containing Thêm mới/Chỉnh sửa text.
    this.drawer = page.locator('.ant-drawer-content, .ant-modal-content, [role="dialog"]').filter({
      has: page.locator('text=/Thêm mới|Chỉnh sửa|Cập nhật|Hỏi đáp/i'),
    }).first();
    this.drawerTitle = page.locator('.ant-drawer-title, .ant-modal-title').first();
    this.closeButton = page.locator('.ant-drawer-close, .ant-modal-close').first();

    this.noiDungTextarea = page.locator('.ant-drawer-body textarea, .ant-modal-body textarea').first();
    this.noiDungCounter = page.locator('.ant-drawer-body .ant-input-show-count-suffix, .ant-modal-body .ant-input-show-count-suffix, .ant-drawer-body .ant-input-data-count').first();

    this.maHoiDapInput = this.bodyFieldByLabel(/Mã hỏi đáp/i).locator('input').first();
    this.linhVucSelect = this.bodyFieldByLabel(/Lĩnh vực/i).locator('.ant-select').first();
    this.kenhTiepNhanSelect = this.bodyFieldByLabel(/Kênh tiếp nhận/i).locator('.ant-select').first();
    this.tenNguoiGuiInput = this.bodyFieldByLabel(/Tên người gửi/i).locator('input').first();
    this.emailNguoiGuiInput = this.bodyFieldByLabel(/Email/i).locator('input').first();
    this.sdtNguoiGuiInput = this.bodyFieldByLabel(/Số điện thoại|SĐT/i).locator('input').first();
    this.doanhNghiepInput = this.bodyFieldByLabel(/Doanh nghiệp/i).locator('input').first();
    this.fileUploadInput = page.locator('.ant-drawer-body input[type="file"], .ant-modal-body input[type="file"]').first();

    this.cancelButton = page.locator('.ant-drawer-footer button, .ant-modal-footer button').filter({ hasText: /^H[uủ]y$/i }).first();
    this.saveButton = page.locator('.ant-drawer-footer button, .ant-modal-footer button').filter({ hasText: /^L[uư]u$/i }).first();
    this.errorMessages = page.locator('.ant-drawer-body .ant-form-item-explain, .ant-modal-body .ant-form-item-explain');
  }

  private bodyFieldByLabel(labelPattern: RegExp): Locator {
    // Search in any visible drawer/modal body for ant form-item containing matching label.
    const body = this.page.locator('.ant-drawer-body, .ant-modal-body').first();
    return body
      .locator('.ant-form-item, .ant-row')
      .filter({ has: this.page.locator(`label:text-matches("${labelPattern.source}", "i")`) })
      .first();
  }

  async waitForOpen(): Promise<void> {
    await expect(this.drawer, 'Drawer/Modal Thêm mới phải mở').toBeVisible({ timeout: 10_000 });
    // Wait textarea sẵn sàng (ensure form rendered)
    await expect(this.noiDungTextarea, 'Textarea Nội dung phải hiển thị trong drawer').toBeVisible({ timeout: 5_000 });
  }

  async waitForClosed(): Promise<void> {
    await expect(this.drawer, 'Drawer phải đóng').toBeHidden({ timeout: 10_000 });
  }

  async fill(input: HoiDapFormInput): Promise<void> {
    if (input.noiDung !== undefined) {
      await this.noiDungTextarea.fill(input.noiDung);
    }
    if (input.linhVuc) {
      await this.linhVucSelect.click();
      await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)');
      await this.page.locator('.ant-select-item-option').filter({
        hasText: new RegExp(`^\\s*${input.linhVuc}\\s*$`, 'i'),
      }).first().click();
    }
    if (input.kenhTiepNhan) {
      await this.kenhTiepNhanSelect.click();
      await this.page.waitForSelector('.ant-select-dropdown:not(.ant-select-dropdown-hidden)');
      await this.page.locator('.ant-select-item-option').filter({
        hasText: new RegExp(`^\\s*${input.kenhTiepNhan}\\s*$`, 'i'),
      }).first().click();
    }
    if (input.tenNguoiGui !== undefined && (await this.tenNguoiGuiInput.count())) {
      await this.tenNguoiGuiInput.fill(input.tenNguoiGui);
    }
    if (input.emailNguoiGui !== undefined && (await this.emailNguoiGuiInput.count())) {
      await this.emailNguoiGuiInput.fill(input.emailNguoiGui);
    }
    if (input.sdtNguoiGui !== undefined && (await this.sdtNguoiGuiInput.count())) {
      await this.sdtNguoiGuiInput.fill(input.sdtNguoiGui);
    }
    if (input.doanhNghiep !== undefined && (await this.doanhNghiepInput.count())) {
      await this.doanhNghiepInput.fill(input.doanhNghiep);
    }
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
  }

  async clickCancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async getNoiDungValue(): Promise<string> {
    return (await this.noiDungTextarea.inputValue().catch(() => '')) || '';
  }

  async getCounterText(): Promise<string> {
    if (!(await this.noiDungCounter.count())) return '';
    return ((await this.noiDungCounter.innerText().catch(() => '')) || '').trim();
  }

  async getMaHoiDapValue(): Promise<string> {
    if (!(await this.maHoiDapInput.count())) return '';
    return (await this.maHoiDapInput.inputValue().catch(() => '')) || '';
  }

  async isMaHoiDapReadonly(): Promise<boolean> {
    if (!(await this.maHoiDapInput.count())) return true;
    const isDisabled = await this.maHoiDapInput.isDisabled().catch(() => false);
    const ro = await this.maHoiDapInput.getAttribute('readonly');
    return isDisabled || ro !== null;
  }

  async getErrorMessages(): Promise<string[]> {
    return (await this.errorMessages.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async isOpen(): Promise<boolean> {
    return this.drawer.isVisible({ timeout: 1_000 }).catch(() => false);
  }
}
