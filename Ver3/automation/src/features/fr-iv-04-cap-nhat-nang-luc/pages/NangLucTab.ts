import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class NangLucTab extends BasePage {
  readonly sectionTitle: Locator;
  readonly updateButton: Locator;

  readonly formTitle: Locator;
  readonly cancelTopBtn: Locator;
  readonly resetBtn: Locator;
  readonly saveBtn: Locator;

  readonly kinhNghiemTextarea: Locator;
  readonly kinhNghiemCounter: Locator;
  readonly chuyenNganhInput: Locator;
  readonly linhVucSelect: Locator;
  readonly linhVucSelectedTags: Locator;
  readonly chungChiListTitle: Locator;
  readonly chungChiEmptyText: Locator;
  readonly uploadDropzone: Locator;
  readonly uploadInput: Locator;
  readonly ghiChuTextarea: Locator;
  readonly ghiChuCounter: Locator;

  constructor(page: Page) {
    super(page);
    this.sectionTitle = page.getByText(/^Năng lực chuyên môn$/).first();
    this.updateButton = page.getByRole('button', { name: /^(edit\s+)?Cập nhật năng lực$/ });

    // Form marker: label "Kinh nghiệm tư vấn" chỉ xuất hiện sau khi mở form inline.
    this.formTitle = page.getByText(/^Kinh nghiệm tư vấn$/).first();
    this.cancelTopBtn = page.getByRole('button', { name: /^Hủy$/ });
    this.resetBtn = page.getByRole('button', { name: /^Làm lại$/ });
    this.saveBtn = page.getByRole('button', { name: /^Lưu$/ });

    const kinhNghiemItem = page.locator('.ant-form-item').filter({
      has: page.getByText(/^Kinh nghiệm tư vấn$/),
    });
    const chuyenNganhItem = page.locator('.ant-form-item').filter({
      has: page.getByText(/^Chuyên ngành$/),
    });
    const linhVucItem = page.locator('.ant-form-item').filter({
      has: page.getByText(/^Lĩnh vực pháp luật$/),
    });
    const ghiChuItem = page.locator('.ant-form-item').filter({
      has: page.getByText(/^Ghi chú cập nhật$/),
    });

    this.kinhNghiemTextarea = kinhNghiemItem.locator('textarea').first();
    this.kinhNghiemCounter = kinhNghiemItem.getByText(/^\d+\s*\/\s*5000$/);
    this.chuyenNganhInput = chuyenNganhItem.locator('input').first();
    this.linhVucSelect = linhVucItem.locator('.ant-select').first();
    this.linhVucSelectedTags = this.linhVucSelect.locator('.ant-select-selection-item-content');
    this.chungChiListTitle = page.getByText(/^Chứng chỉ hiện có$/);
    this.chungChiEmptyText = page.getByText(/^Chưa có chứng chỉ nào\.$/);
    this.uploadDropzone = page.getByText(/Kéo thả hoặc nhấp để chọn tệp/i);
    this.uploadInput = page.locator('input[type="file"]');
    this.ghiChuTextarea = ghiChuItem.locator('textarea').first();
    this.ghiChuCounter = ghiChuItem.getByText(/^\d+\s*\/\s*2000$/);
  }

  async waitTabReady(): Promise<void> {
    await expect(this.sectionTitle).toBeVisible({ timeout: 15_000 });
  }

  async isUpdateButtonVisible(): Promise<boolean> {
    return this.updateButton.isVisible().catch(() => false);
  }

  async openForm(): Promise<void> {
    await this.updateButton.click();
    await expect(this.kinhNghiemTextarea).toBeVisible({ timeout: 30_000 });
    await expect(this.saveBtn).toBeVisible({ timeout: 10_000 });
  }

  async closeFormByCancel(): Promise<void> {
    await this.cancelTopBtn.click();
    await expect(this.formTitle).toBeHidden({ timeout: 10_000 });
  }

  async fillKinhNghiem(text: string): Promise<void> {
    await this.kinhNghiemTextarea.fill(text);
  }

  async fillChuyenNganh(text: string): Promise<void> {
    await this.chuyenNganhInput.fill(text);
  }

  async fillGhiChu(text: string): Promise<void> {
    await this.ghiChuTextarea.fill(text);
  }

  async uploadFiles(paths: string[]): Promise<void> {
    await this.uploadInput.setInputFiles(paths);
  }

  async clickReset(): Promise<void> {
    await this.resetBtn.click();
  }

  async clickSave(): Promise<void> {
    await this.saveBtn.click();
  }

  async getKinhNghiemValue(): Promise<string> {
    return this.kinhNghiemTextarea.inputValue();
  }

  async getChuyenNganhValue(): Promise<string> {
    return this.chuyenNganhInput.inputValue();
  }

  async getGhiChuValue(): Promise<string> {
    return this.ghiChuTextarea.inputValue();
  }

  async getKinhNghiemCounterText(): Promise<string> {
    return (await this.kinhNghiemCounter.innerText()).trim();
  }

  async getGhiChuCounterText(): Promise<string> {
    return (await this.ghiChuCounter.innerText()).trim();
  }

  async getSelectedLinhVuc(): Promise<string[]> {
    const n = await this.linhVucSelectedTags.count();
    const out: string[] = [];
    for (let i = 0; i < n; i++) out.push((await this.linhVucSelectedTags.nth(i).innerText()).trim());
    return out;
  }

  async isSaveDisabled(): Promise<boolean> {
    return this.saveBtn.isDisabled();
  }

  uploadListItem(filename: string): Locator {
    return this.page.locator('.ant-upload-list-item').filter({ hasText: filename });
  }
}
