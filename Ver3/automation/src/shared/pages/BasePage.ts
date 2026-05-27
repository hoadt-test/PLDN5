import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  get toasts(): Locator {
    return this.page.locator('.ant-message, .ant-notification-notice, [role="alert"]');
  }

  async waitForNetworkIdle(timeout = 15_000): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  async getToastTexts(): Promise<string[]> {
    return this.toasts.allInnerTexts();
  }
}
