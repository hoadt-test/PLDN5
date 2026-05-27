import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';
import { PhanCongModal } from './PhanCongModal';

/**
 * SCR-II-02 — Chi tiết Hỏi đáp. Chỉ cover phần FR-II-06 cần:
 *  - Nút "Phân công" (ẩn/disabled theo role + trạng thái)
 *  - Trạng thái hiện tại (string)
 */
export class HoiDapDetailPage extends BasePage {
  readonly phanCongButton: Locator;
  readonly statusText: Locator;

  constructor(page: Page) {
    super(page);
    this.phanCongButton = page.locator('button.ant-btn:has(span:text-is("Phân công"))').first();
    this.statusText = page.locator('.ant-tag, .ant-badge').first();
  }

  async gotoByUuid(uuid: string): Promise<void> {
    await this.page.goto(`/hoi-dap/${uuid}`);
    await this.page.waitForLoadState('networkidle');
  }

  async isPhanCongButtonPresent(timeoutMs = 10_000): Promise<boolean> {
    await this.phanCongButton.waitFor({ state: 'attached', timeout: timeoutMs }).catch(() => {});
    return (await this.phanCongButton.count()) > 0;
  }

  async isPhanCongButtonDisabled(): Promise<boolean> {
    if (!(await this.isPhanCongButtonPresent())) return true;
    const dis = await this.phanCongButton.getAttribute('disabled');
    return dis !== null;
  }

  async openPhanCongModal(): Promise<PhanCongModal> {
    await this.phanCongButton.waitFor({ state: 'visible', timeout: 15_000 });
    await this.phanCongButton.scrollIntoViewIfNeeded().catch(() => {});
    await this.phanCongButton.click({ force: true });
    const modal = new PhanCongModal(this.page);
    await modal.waitForOpen();
    return modal;
  }
}
