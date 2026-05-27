import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export const STATUS_LABEL = {
  MOI: 'Mới',
  TIEP_NHAN: 'Tiếp nhận',
  DANG_XU_LY: 'Đang xử lý',
  CHO_PHE_DUYET: 'Chờ phê duyệt',
  DA_DUYET: 'Đã duyệt',
  CONG_KHAI: 'Công khai',
  HOAN_THANH: 'Hoàn thành',
  HUY: 'Đã hủy',
} as const;

export class ChiTietHoiDapPage extends BasePage {
  readonly backButton: Locator;
  readonly heading: Locator;
  readonly statusBadge: Locator;
  readonly slaBadge: Locator;
  readonly stepperItems: Locator;
  readonly approveButton: Locator;
  readonly rejectButton: Locator;
  readonly publishButton: Locator;
  readonly unpublishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.backButton = page.getByRole('button', { name: /Quay lại/i });
    this.heading = page.getByRole('heading', { name: /Chi tiết Hỏi đáp/i });
    this.statusBadge = page.locator(
      'h5 ~ div, h5 + div + div, [class*="statusBadge"], [class*="status-badge"]'
    );
    this.slaBadge = page.getByRole('generic', { name: /% thời hạn đã dùng/i });
    this.stepperItems = page.locator('[class*="stepper"] > *, [class*="step-"]');

    this.approveButton = page.getByRole('button', { name: /^Phê duyệt$|Phê duyệt phản hồi/i });
    this.rejectButton = page.getByRole('button', { name: /^Từ chối$|Từ chối phản hồi/i });
    this.publishButton = page.getByRole('button', { name: /Công khai lên Cổng PLQG/i });
    this.unpublishButton = page.getByRole('button', { name: /Hủy công khai|Gỡ công khai/i });
  }

  async waitForLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
    await this.page
      .waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 15_000 })
      .catch(() => {});
  }

  async getMaHd(): Promise<string> {
    const txt = (await this.heading.innerText()).trim();
    const m = txt.match(/#(HD-[\d-]+)/);
    return m ? m[1] : '';
  }

  async getCurrentStatus(): Promise<string> {
    const txt = await this.page.evaluate(() => {
      const valid = /^(Mới|Tiếp nhận|Đang xử lý|Chờ phê duyệt|Đã duyệt|Công khai|Hoàn thành|Đã hủy)$/;
      const h5 = document.querySelector('h5');
      if (!h5) return '';
      // Walk up to 3 ancestors of h5 to find a sibling/child with status text
      let node: HTMLElement | null = h5 as HTMLElement;
      for (let depth = 0; depth < 4 && node; depth++) {
        const parent: HTMLElement | null = node.parentElement as HTMLElement | null;
        if (!parent) break;
        const descendants: HTMLElement[] = Array.from(parent.querySelectorAll('*')) as HTMLElement[];
        for (const el of descendants) {
          if (el.children.length > 0) continue; // leaf-like
          const t = (el.innerText || el.textContent || '').trim();
          if (valid.test(t)) return t;
        }
        node = parent;
      }
      return '';
    });
    return txt;
  }

  async isActionVisible(action: 'approve' | 'reject' | 'publish' | 'unpublish'): Promise<boolean> {
    const map = {
      approve: this.approveButton,
      reject: this.rejectButton,
      publish: this.publishButton,
      unpublish: this.unpublishButton,
    };
    const count = await map[action].count();
    if (count === 0) return false;
    return map[action].first().isVisible().catch(() => false);
  }

  async clickPublish(): Promise<void> {
    await this.publishButton.first().click();
  }

  async clickUnpublish(): Promise<void> {
    await this.unpublishButton.first().click();
  }

  async clickApprove(): Promise<void> {
    await this.approveButton.first().click();
  }

  async clickReject(): Promise<void> {
    await this.rejectButton.first().click();
  }
}
