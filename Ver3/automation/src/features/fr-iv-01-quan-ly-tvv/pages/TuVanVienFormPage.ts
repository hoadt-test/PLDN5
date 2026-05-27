import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface TvvFormData {
  hoTen?: string;
  ngaySinh?: string; // dd/mm/yyyy
  gioiTinh?: 'Nam' | 'Nữ' | 'Khác';
  cccd?: string;
  email?: string;
  soDienThoai?: string;
  diaChi?: string;
  trinhDo?: 'Cử nhân' | 'Thạc sĩ' | 'Tiến sĩ' | 'Khác';
  chungChi?: string;
  soThe?: string;
  kinhNghiem?: string;
  ghiChu?: string;
}

/**
 * SCR-IV-02 — Form Thêm/Sửa Tư vấn viên.
 * URL: /chuyen-gia-tvv/tao-moi (thêm) hoặc /chuyen-gia-tvv/{uuid}/sua (sửa).
 *
 * Chỉ expose các field text/select cơ bản để automate được. Các field phụ thuộc data
 * (tổ chức chính, lĩnh vực, địa bàn — Ant Select async) được để helper `selectAntOption`.
 */
export class TuVanVienFormPage extends BasePage {
  readonly inputHoTen: Locator;
  readonly inputNgaySinh: Locator;
  readonly selectGioiTinh: Locator;
  readonly inputCccd: Locator;
  readonly inputEmail: Locator;
  readonly inputSdt: Locator;
  readonly inputDiaChi: Locator;
  readonly selectTrinhDo: Locator;
  readonly inputChungChi: Locator;
  readonly inputSoThe: Locator;
  readonly textareaKinhNghiem: Locator;
  readonly textareaGhiChu: Locator;
  readonly selectToChucChinh: Locator;
  readonly selectToChucDoiTac: Locator;
  readonly selectLinhVuc: Locator;
  readonly selectDiaBan: Locator;

  readonly btnLuu: Locator;
  readonly btnHuy: Locator;

  constructor(page: Page) {
    super(page);
    this.inputHoTen = page.locator('input[placeholder*="họ tên" i]');
    this.inputNgaySinh = page.locator('.ant-form-item:has(label:has-text("Ngày sinh")) input').first();
    this.selectGioiTinh = page.locator('.ant-form-item:has(label:has-text("Giới tính")) .ant-select').first();
    this.inputCccd = page.locator('input[placeholder*="9-12 chữ số" i], input[placeholder*="CMND" i], input[placeholder*="CCCD" i]').first();
    this.inputEmail = page.locator('input[placeholder*="email@" i]');
    this.inputSdt = page.locator('input[placeholder*="10-11" i]');
    this.inputDiaChi = page.locator('input[placeholder*="Địa chỉ liên lạc" i]');
    this.selectTrinhDo = page.locator('.ant-form-item:has(label:has-text("Trình độ")) .ant-select').first();
    this.inputChungChi = page.locator('input[placeholder*="Luật dân sự" i], input[placeholder*="Chuyên ngành" i]').first();
    this.inputSoThe = page.locator('input[placeholder*="Số thẻ" i]');
    this.textareaKinhNghiem = page.locator('textarea[placeholder*="kinh nghiệm" i]').first();
    this.textareaGhiChu = page.locator('textarea[placeholder*="bổ sung" i], textarea[placeholder*="Ghi chú" i]').first();
    this.selectToChucChinh = page.locator('.ant-form-item:has(label:has-text("Tổ chức hành nghề chính")) .ant-select').first();
    this.selectToChucDoiTac = page.locator('.ant-form-item:has(label:has-text("Tổ chức đối tác")) .ant-select').first();
    this.selectLinhVuc = page.locator('.ant-form-item:has(label:has-text("Lĩnh vực pháp luật")) .ant-select').first();
    this.selectDiaBan = page.locator('.ant-form-item:has(label:has-text("Địa bàn hoạt động")) .ant-select').first();

    this.btnLuu = page.getByRole('button', { name: /^(Lưu|Thêm mới|Tạo mới|Đăng ký)$/i }).first();
    this.btnHuy = page.getByRole('button', { name: /^(Hủy|Huỷ|Quay lại)$/i }).first();
  }

  async waitLoaded(): Promise<void> {
    await expect(this.inputHoTen).toBeVisible({ timeout: 20_000 });
  }

  async fillBasic(data: TvvFormData): Promise<void> {
    if (data.hoTen !== undefined) await this.inputHoTen.fill(data.hoTen);
    if (data.cccd !== undefined) await this.inputCccd.fill(data.cccd);
    if (data.email !== undefined) await this.inputEmail.fill(data.email);
    if (data.soDienThoai !== undefined) await this.inputSdt.fill(data.soDienThoai);
    if (data.diaChi !== undefined) await this.inputDiaChi.fill(data.diaChi);
    if (data.chungChi !== undefined) await this.inputChungChi.fill(data.chungChi);
    if (data.soThe !== undefined) await this.inputSoThe.fill(data.soThe);
    if (data.kinhNghiem !== undefined) await this.textareaKinhNghiem.fill(data.kinhNghiem);
    if (data.ghiChu !== undefined) await this.textareaGhiChu.fill(data.ghiChu);
  }

  async selectAntOption(antSelect: Locator, optionText: string | RegExp): Promise<void> {
    await antSelect.click();
    await this.page.waitForTimeout(400);
    const option = this.page
      .locator('.ant-select-item-option, .ant-select-item')
      .filter({ hasText: optionText })
      .first();
    await option.waitFor({ state: 'visible', timeout: 10_000 });
    await option.click();
    await this.page.keyboard.press('Escape').catch(() => {});
  }

  async pickGioiTinh(g: 'Nam' | 'Nữ' | 'Khác'): Promise<void> {
    await this.selectAntOption(this.selectGioiTinh, new RegExp(`^${g}$`, 'i'));
  }

  async pickTrinhDo(t: 'Cử nhân' | 'Thạc sĩ' | 'Tiến sĩ' | 'Khác'): Promise<void> {
    await this.selectAntOption(this.selectTrinhDo, new RegExp(t, 'i'));
  }

  async fillNgaySinh(dd_mm_yyyy: string): Promise<void> {
    await this.inputNgaySinh.fill(dd_mm_yyyy);
    await this.page.keyboard.press('Enter').catch(() => {});
  }

  async submit(): Promise<void> {
    await this.btnLuu.click();
  }

  async countErrors(): Promise<number> {
    return this.page.locator('.ant-form-item-explain-error, [role="alert"]').count();
  }

  async getFirstError(): Promise<string> {
    const loc = this.page.locator('.ant-form-item-explain-error').first();
    await loc.waitFor({ state: 'visible', timeout: 5_000 }).catch(() => {});
    return (await loc.innerText().catch(() => '')).trim();
  }

  isHoTenReadonly(): Promise<boolean> {
    const maInput = this.page.locator('.ant-form-item:has(label:has-text("Mã TVV")) input').first();
    return maInput.isDisabled().catch(() => Promise.resolve(false));
  }
}
