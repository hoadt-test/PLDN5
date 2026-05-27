import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export class TvvDetailPage extends BasePage {
  readonly heading: Locator;
  readonly editProfileBtn: Locator;
  readonly backToListBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 4 }).first();
    this.editProfileBtn = page.getByRole('button', { name: /^Sửa hồ sơ$/ });
    this.backToListBtn = page.getByRole('button', { name: /Quay lại danh sách/i });
  }

  async waitReady(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 20_000 });
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
  }

  async clickEditProfile(): Promise<void> {
    await this.editProfileBtn.click();
    await this.page.waitForURL(/\/chinh-sua$/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
  }

  getTvvName(): Promise<string> {
    return this.heading.innerText();
  }

  getCurrentUuid(): string {
    const parts = this.page.url().split('/');
    return parts[parts.length - 1];
  }
}
