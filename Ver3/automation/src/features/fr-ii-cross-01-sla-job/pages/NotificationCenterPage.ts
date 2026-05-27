import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface NotificationEntry {
  title: string;
  body: string;
  time: string;
}

export class NotificationCenterPage extends BasePage {
  readonly bellTrigger: Locator;
  readonly popoverContent: Locator;
  readonly items: Locator;
  readonly unreadBadge: Locator;

  constructor(page: Page) {
    super(page);
    this.bellTrigger = page.locator(
      'header [aria-label*="thông báo" i], header [aria-label*="notification" i], header button:has(svg[data-icon="bell"]), header .ant-badge:has(svg)',
    ).first();
    this.popoverContent = page.locator('.ant-popover-content, .ant-dropdown-menu').first();
    this.items = this.popoverContent.locator(
      '.ant-list-item, .ant-dropdown-menu-item, [class*="notification-item"]',
    );
    this.unreadBadge = page.locator('header .ant-badge-count, header sup[class*="badge"]').first();
  }

  async openBell(): Promise<void> {
    await this.bellTrigger.click();
    await this.popoverContent.waitFor({ state: 'visible' });
  }

  async getUnreadCount(): Promise<number> {
    if (!(await this.unreadBadge.count())) return 0;
    const text = (await this.unreadBadge.innerText().catch(() => '')) || '';
    const m = text.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }

  async readEntries(): Promise<NotificationEntry[]> {
    if (!(await this.popoverContent.count())) return [];
    return this.popoverContent.evaluate((root) => {
      const items = Array.from(
        (root as HTMLElement).querySelectorAll('.ant-list-item, .ant-dropdown-menu-item, [class*="notification-item"]'),
      );
      return items.map((el) => {
        const title = (el.querySelector('[class*="title"], strong, h4, .ant-list-item-meta-title') as HTMLElement | null)?.innerText?.trim() || '';
        const body = (el.querySelector('[class*="desc"], .ant-list-item-meta-description, p') as HTMLElement | null)?.innerText?.trim() || (el as HTMLElement).innerText.trim();
        const time = (el.querySelector('[class*="time"], .time, time') as HTMLElement | null)?.innerText?.trim() || '';
        return { title, body, time };
      });
    });
  }
}
