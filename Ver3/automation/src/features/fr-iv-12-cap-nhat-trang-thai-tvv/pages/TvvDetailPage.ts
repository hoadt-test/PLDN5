import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-03 — Hồ sơ chi tiết TVV. Focus cho FR-IV-12: button "Cập nhật trạng thái".
 */
export class TvvDetailPage extends BasePage {
  readonly btnBack: Locator;
  readonly btnSua: Locator;
  readonly btnCapNhatTrangThai: Locator;
  readonly btnCongKhai: Locator;
  readonly badges: Locator;

  constructor(page: Page) {
    super(page);
    this.btnBack = page.getByRole('button', { name: /Quay lại.*danh sách/i });
    this.btnSua = page.getByRole('button', { name: /Sửa hồ sơ/i });
    this.btnCapNhatTrangThai = page.getByRole('button', { name: /Cập nhật trạng thái/i });
    this.btnCongKhai = page.getByRole('button', { name: /Công khai lên Cổng PLQG/i });
    this.badges = page.locator('.ant-tag, .ant-badge-status-text');
  }

  async waitLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/);
    await expect(this.btnBack).toBeVisible({ timeout: 20_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async hasCapNhatButton(): Promise<boolean> {
    return (await this.btnCapNhatTrangThai.count()) > 0 && (await this.btnCapNhatTrangThai.isVisible().catch(() => false));
  }

  async openCapNhatModal(): Promise<void> {
    await this.btnCapNhatTrangThai.click();
    await this.page.waitForTimeout(800);
  }

  async getBadgeTexts(): Promise<string[]> {
    return (await this.badges.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async hasTrangThaiDangHoatDong(): Promise<boolean> {
    const texts = await this.getBadgeTexts();
    return texts.some((t) => /Đang hoạt động/i.test(t));
  }
}
