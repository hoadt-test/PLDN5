import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface TvvFormData {
  hoTen?: string;
  ngaySinh?: string;
  gioiTinh?: 'Nam' | 'Nữ' | 'Khác';
  cccd?: string;
  email?: string;
  sdt?: string;
  diaChi?: string;
  trinhDo?: string;
  chungChi?: string;
  soTheHanhNghe?: string;
  kinhNghiem?: string;
  toChucChinh?: string;
  linhVuc?: string[];
  diaBan?: string[];
  ghiChu?: string;
}

export class TvvFormPage extends BasePage {
  readonly url = '/chuyen-gia-tvv/tao-moi';

  readonly heading: Locator;
  readonly hoTenInput: Locator;
  readonly ngaySinhInput: Locator;
  readonly gioiTinhSelect: Locator;
  readonly cccdInput: Locator;
  readonly emailInput: Locator;
  readonly sdtInput: Locator;
  readonly diaChiInput: Locator;
  readonly trinhDoSelect: Locator;
  readonly chungChiInput: Locator;
  readonly soTheHanhNgheInput: Locator;
  readonly kinhNghiemInput: Locator;
  readonly toChucChinhSelect: Locator;
  readonly toChucDoiTacSelect: Locator;
  readonly linhVucSelect: Locator;
  readonly diaBanSelect: Locator;
  readonly ghiChuInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /Thêm mới Tư vấn viên|Chỉnh sửa Tư vấn viên/i });
    this.hoTenInput = page.getByRole('textbox', { name: /^\*\s*Họ tên$/ });
    this.ngaySinhInput = page.getByRole('textbox', { name: /^\*\s*Ngày sinh$/ });
    this.gioiTinhSelect = page.getByRole('combobox', { name: /^\*\s*Giới tính$/ });
    this.cccdInput = page.getByRole('textbox', { name: /Số CMND\/CCCD/ });
    this.emailInput = page.getByRole('textbox', { name: /^\*\s*Email$/ });
    this.sdtInput = page.getByRole('textbox', { name: /Số điện thoại/ });
    this.diaChiInput = page.getByRole('textbox', { name: /^\*\s*Địa chỉ$/ });
    this.trinhDoSelect = page.getByRole('combobox', { name: /Trình độ học vấn/ });
    this.chungChiInput = page.getByRole('textbox', { name: /Chứng chỉ hành nghề/ });
    this.soTheHanhNgheInput = page.getByRole('textbox', { name: 'Số thẻ hành nghề' });
    this.kinhNghiemInput = page.getByRole('textbox', { name: 'Kinh nghiệm tư vấn' });
    this.toChucChinhSelect = page.getByRole('combobox', { name: /Tổ chức hành nghề chính/ });
    this.toChucDoiTacSelect = page.getByRole('combobox', { name: /Tổ chức đối tác/ });
    this.linhVucSelect = page.getByRole('combobox', { name: /Lĩnh vực pháp luật/ });
    this.diaBanSelect = page.getByRole('combobox', { name: /Địa bàn hoạt động/ });
    this.ghiChuInput = page.getByRole('textbox', { name: 'Ghi chú' });
    this.saveButton = page.getByRole('button', { name: /^Lưu$/ });
    this.cancelButton = page.getByRole('button', { name: /^Hủy$/ });
  }

  async goto(): Promise<void> {
    await this.page.goto(this.url, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
  }

  async gotoViaList(): Promise<void> {
    await this.page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
    await this.page.getByRole('button', { name: /Thêm TVV/i }).click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/tao-moi/, { timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);
  }

  async waitLoaded(): Promise<void> {
    await this.hoTenInput.waitFor({ state: 'visible', timeout: 20_000 });
  }

  async fill(data: TvvFormData): Promise<void> {
    if (data.hoTen !== undefined) await this.hoTenInput.fill(data.hoTen);
    if (data.ngaySinh) await this.fillDatePicker(this.ngaySinhInput, data.ngaySinh);
    if (data.gioiTinh) await this.selectFromDropdown(this.gioiTinhSelect, data.gioiTinh);
    if (data.cccd !== undefined) await this.cccdInput.fill(data.cccd);
    if (data.email !== undefined) await this.emailInput.fill(data.email);
    if (data.sdt !== undefined) await this.sdtInput.fill(data.sdt);
    if (data.diaChi !== undefined) await this.diaChiInput.fill(data.diaChi);
    if (data.trinhDo) await this.selectFromDropdown(this.trinhDoSelect, data.trinhDo);
    if (data.chungChi !== undefined) await this.chungChiInput.fill(data.chungChi);
    if (data.soTheHanhNghe !== undefined) await this.soTheHanhNgheInput.fill(data.soTheHanhNghe);
    if (data.kinhNghiem !== undefined) await this.kinhNghiemInput.fill(data.kinhNghiem);
    if (data.toChucChinh) await this.selectFromSearchableDropdown(this.toChucChinhSelect, data.toChucChinh);
    if (data.linhVuc) for (const lv of data.linhVuc) await this.multiSelect(this.linhVucSelect, lv);
    if (data.diaBan) for (const db of data.diaBan) await this.multiSelect(this.diaBanSelect, db);
    if (data.ghiChu !== undefined) await this.ghiChuInput.fill(data.ghiChu);
  }

  private async fillDatePicker(locator: Locator, value: string): Promise<void> {
    await locator.click();
    await locator.fill(value);
    await this.page.keyboard.press('Enter');
  }

  private async selectFromDropdown(select: Locator, optionText: string): Promise<void> {
    await select.click();
    await this.page.locator('.ant-select-item-option', { hasText: new RegExp(`^${escapeRegex(optionText)}$`) }).first().click();
  }

  private async selectFromSearchableDropdown(select: Locator, searchText: string): Promise<void> {
    await select.click();
    await this.page.waitForTimeout(400);
    let option = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').first();
    let found = await option.isVisible().catch(() => false);
    if (!found && searchText) {
      await select.fill(searchText);
      await this.page.waitForTimeout(600);
      option = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').first();
      found = await option.isVisible().catch(() => false);
      if (!found) {
        await select.fill('');
        await this.page.waitForTimeout(400);
        option = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').first();
      }
    }
    await option.waitFor({ state: 'visible', timeout: 10_000 });
    await option.click();
    await this.page.keyboard.press('Escape');
  }

  private async multiSelect(select: Locator, optionText: string): Promise<void> {
    await select.click();
    await this.page.waitForTimeout(400);
    let opt = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option', { hasText: new RegExp(escapeRegex(optionText), 'i') }).first();
    const found = await opt.isVisible().catch(() => false);
    if (!found) {
      opt = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option').first();
    }
    await opt.waitFor({ state: 'visible', timeout: 10_000 });
    await opt.click();
    await this.page.keyboard.press('Escape');
  }

  async uploadFileDinhKem(filePaths: string | string[]): Promise<void> {
    const paths = Array.isArray(filePaths) ? filePaths : [filePaths];
    const fileInput = this.page.locator('input[type="file"]').last();
    await fileInput.setInputFiles(paths);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async getFieldErrors(): Promise<string[]> {
    const texts = await this.page.locator('.ant-form-item-explain-error').allInnerTexts();
    return texts.map((t) => t.trim()).filter(Boolean);
  }

  async getToastText(): Promise<string> {
    const toast = this.page.locator('.ant-message-notice, .ant-notification-notice').first();
    await toast.waitFor({ state: 'visible', timeout: 10_000 }).catch(() => undefined);
    return (await toast.innerText().catch(() => '')).trim();
  }

  async getCharacterCounter(): Promise<string> {
    return (await this.page.locator('text=/\\d+\\s*\\/\\s*5000/').first().innerText()).trim();
  }
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
