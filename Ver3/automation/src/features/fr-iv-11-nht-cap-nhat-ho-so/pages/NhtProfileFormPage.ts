import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface NhtProfileFields {
  email?: string;
  soDienThoai?: string;
  diaChi?: string;
}

/**
 * Form "Sửa hồ sơ" trên SCR-IV-02 — URL `/chuyen-gia-tvv/{uuid}/chinh-sua`.
 *
 * FR-IV-11 (UC49) — NHT tự cập nhật hồ sơ. SRS quy định 4 field:
 * - dia_chi (N — Optional)
 * - so_dien_thoai (N — 10-11 chữ số)
 * - email (N — RFC 5322)
 * - linh_vuc_ids (N — multi-select từ DANH_MUC loai='LINH_VUC_PL')
 *
 * App chưa có chuyên trang NHT self-service → test qua form CMS (canbo_bn đồng đơn vị).
 */
export class NhtProfileFormPage extends BasePage {
  readonly heading: Locator;

  readonly inputEmail: Locator;
  readonly inputSdt: Locator;
  readonly inputDiaChi: Locator;
  readonly selectLinhVuc: Locator;
  readonly linhVucSelectedTags: Locator;

  readonly btnLuu: Locator;
  readonly btnHuy: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /Chỉnh sửa hồ sơ TVV/i });

    this.inputEmail = page.locator('#email');
    this.inputSdt = page.locator('#dienThoai');
    this.inputDiaChi = page.locator('#diaChi');

    const linhVucItem = page.locator('.ant-form-item').filter({
      has: page.locator('label:has-text("Lĩnh vực pháp luật")'),
    });
    this.selectLinhVuc = linhVucItem.locator('.ant-select').first();
    this.linhVucSelectedTags = this.selectLinhVuc.locator('.ant-select-selection-item-content');

    this.btnLuu = page.getByRole('button', { name: /^Lưu$/ });
    this.btnHuy = page.getByRole('button', { name: /^Hủy$/ });
  }

  async waitReady(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 20_000 });
    await expect(this.inputEmail).toBeVisible({ timeout: 10_000 });
  }

  async getCurrentValues(): Promise<Required<NhtProfileFields>> {
    return {
      email: await this.inputEmail.inputValue(),
      soDienThoai: await this.inputSdt.inputValue(),
      diaChi: await this.inputDiaChi.inputValue(),
    };
  }

  async fillEmail(value: string): Promise<void> {
    await this.inputEmail.fill(value);
  }

  async fillSdt(value: string): Promise<void> {
    await this.inputSdt.fill(value);
  }

  async fillDiaChi(value: string): Promise<void> {
    await this.inputDiaChi.fill(value);
  }

  async fillFields(data: NhtProfileFields): Promise<void> {
    if (data.email !== undefined) await this.fillEmail(data.email);
    if (data.soDienThoai !== undefined) await this.fillSdt(data.soDienThoai);
    if (data.diaChi !== undefined) await this.fillDiaChi(data.diaChi);
  }

  async addLinhVuc(name: string | RegExp): Promise<void> {
    // Mở dropdown nếu chưa mở (tránh click-2-lần làm toggle close).
    const optionsVisible = await this.page
      .locator('.ant-select-item-option, .ant-select-item')
      .first()
      .isVisible()
      .catch(() => false);
    if (!optionsVisible) {
      await this.selectLinhVuc.click();
    }
    const option = this.page
      .locator('.ant-select-item-option:not(.ant-select-item-option-selected), .ant-select-item:not(.ant-select-item-option-selected)')
      .filter({ hasText: name })
      .first();
    await option.waitFor({ state: 'visible', timeout: 10_000 });
    await option.scrollIntoViewIfNeeded().catch(() => undefined);
    await option.click({ force: true });
    await this.page.keyboard.press('Escape').catch(() => undefined);
  }

  async removeLinhVuc(name: string): Promise<void> {
    const tag = this.selectLinhVuc.locator('.ant-select-selection-item').filter({ hasText: name });
    await tag.locator('.ant-select-selection-item-remove, [aria-label="close"]').first().click();
  }

  async clearAllLinhVuc(): Promise<void> {
    const closeButtons = this.selectLinhVuc.locator('.ant-select-selection-item-remove');
    let safety = 20;
    while ((await closeButtons.count()) > 0 && safety-- > 0) {
      await closeButtons.first().click();
    }
  }

  async getSelectedLinhVuc(): Promise<string[]> {
    const n = await this.linhVucSelectedTags.count();
    const out: string[] = [];
    for (let i = 0; i < n; i++) out.push((await this.linhVucSelectedTags.nth(i).innerText()).trim());
    return out;
  }

  async clickLuu(): Promise<void> {
    await this.btnLuu.click();
  }

  /**
   * Click Hủy — app hiển thị modal "Bạn có thay đổi chưa lưu" với 2 nút:
   *   - "Ở lại" (stay) — giữ form + thay đổi
   *   - "Tiếp tục" (confirm discard) — rời form, discard
   */
  async clickHuy(confirmDiscard: boolean = true): Promise<void> {
    await this.btnHuy.click();
    const continueBtn = this.page.getByRole('button', { name: /^Tiếp tục$/ });
    const stayBtn = this.page.getByRole('button', { name: /^Ở lại$/ });
    if (confirmDiscard) {
      await continueBtn.waitFor({ state: 'visible', timeout: 5_000 }).catch(() => undefined);
      if (await continueBtn.isVisible().catch(() => false)) {
        await continueBtn.click();
      }
    } else {
      await stayBtn.waitFor({ state: 'visible', timeout: 5_000 }).catch(() => undefined);
      if (await stayBtn.isVisible().catch(() => false)) {
        await stayBtn.click();
      }
    }
  }

  async isSaveEnabled(): Promise<boolean> {
    return !(await this.btnLuu.isDisabled());
  }

  formItemError(fieldLabel: string): Locator {
    const item = this.page.locator('.ant-form-item').filter({
      has: this.page.locator(`label:has-text("${fieldLabel}")`),
    });
    return item.locator('.ant-form-item-explain-error').first();
  }

  emailError(): Locator {
    return this.formItemError('Email');
  }

  sdtError(): Locator {
    return this.formItemError('Số điện thoại');
  }

  diaChiError(): Locator {
    return this.formItemError('Địa chỉ');
  }

  async countAllErrors(): Promise<number> {
    return this.page.locator('.ant-form-item-explain-error').count();
  }

  async getAllErrors(): Promise<string[]> {
    return this.page.locator('.ant-form-item-explain-error').allInnerTexts();
  }

  async getToastTexts(): Promise<string[]> {
    return this.toasts.allInnerTexts();
  }

  async waitForSaveOutcome(timeoutMs = 10_000): Promise<'success' | 'errors' | 'none'> {
    const started = Date.now();
    while (Date.now() - started < timeoutMs) {
      const [toasts, errs] = await Promise.all([
        this.toasts.count(),
        this.page.locator('.ant-form-item-explain-error').count(),
      ]);
      if (errs > 0) return 'errors';
      if (toasts > 0) return 'success';
      if (!this.page.url().endsWith('/chinh-sua')) return 'success';
      await this.page.waitForTimeout(200);
    }
    return 'none';
  }

  /**
   * Sau save thành công, đảm bảo quay về detail read-only (không còn /chinh-sua).
   * App có thể (a) redirect auto sang detail; (b) giữ form edit + toast.
   * Với (b): click nút "Hủy" và confirm để rời form (data đã được save trước đó).
   */
  async ensureReadonlyAfterSave(): Promise<void> {
    // Đã rời form rồi
    if (!this.page.url().endsWith('/chinh-sua')) return;
    // Strategy: click Hủy + confirm Tiếp tục để quay về detail readonly.
    await this.btnHuy.click().catch(() => undefined);
    const continueBtn = this.page.getByRole('button', { name: /^Tiếp tục$/ });
    if (await continueBtn.isVisible({ timeout: 3_000 }).catch(() => false)) {
      await continueBtn.click().catch(() => undefined);
    }
    await this.page.waitForURL((u) => !u.pathname.endsWith('/chinh-sua'), { timeout: 10_000 }).catch(() => undefined);
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
  }
}
