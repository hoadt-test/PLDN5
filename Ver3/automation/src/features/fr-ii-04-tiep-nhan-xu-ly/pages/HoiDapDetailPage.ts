import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';
import { UpdateDeadlineModal } from './UpdateDeadlineModal';

export const STEPPER_EXPECTED = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ duyệt', 'Đã duyệt', 'Công khai/HT'];

export class HoiDapDetailPage extends BasePage {
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly statusBadge: Locator;
  readonly slaBadge: Locator;
  readonly updateDeadlineButton: Locator;
  readonly phanCongButton: Locator;
  readonly sửaButton: Locator;
  readonly stepperItems: Locator;
  readonly stepperActive: Locator;
  readonly accordionThongTinCauHoi: Locator;
  readonly accordionThongTinXuLy: Locator;
  readonly accordionDanhSachPhanHoi: Locator;
  readonly accordionLichSu: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1, h2, h3, h4, h5').filter({ hasText: /Chi tiết Hỏi đáp/i }).first();
    this.backButton = page.getByRole('button', { name: /Quay lại/i });
    this.statusBadge = page.locator('.ant-badge-status').first();
    this.slaBadge = page.locator('.ant-tag').first();
    this.updateDeadlineButton = page.getByRole('button', { name: /Cập nhật thời hạn/i });
    this.phanCongButton = page.getByRole('button', { name: /^Phân công$/ });
    this.sửaButton = page.getByRole('button', { name: /^Sửa$/ });
    this.stepperItems = page.locator('.ant-steps-item').filter({
      has: page.locator('.ant-steps-item-title'),
    });
    this.stepperActive = page.locator('.ant-steps-item-active');
    this.accordionThongTinCauHoi = page.locator('.ant-collapse-header', { hasText: /Thông tin câu hỏi/i });
    this.accordionThongTinXuLy = page.locator('.ant-collapse-header', { hasText: /Thông tin xử lý/i });
    this.accordionDanhSachPhanHoi = page.locator('.ant-collapse-header', { hasText: /Danh sách phản hồi/i });
    this.accordionLichSu = page.locator('.ant-collapse-header', { hasText: /Lịch sử xử lý/i });
  }

  async gotoByUuid(uuid: string): Promise<void> {
    await this.page.goto(`/hoi-dap/${uuid}`);
    await this.page.waitForLoadState('networkidle');
  }

  async openUpdateDeadlineModal(): Promise<UpdateDeadlineModal> {
    await this.updateDeadlineButton.click();
    const modal = new UpdateDeadlineModal(this.page);
    await modal.waitForOpen();
    return modal;
  }

  async isUpdateDeadlineButtonVisible(timeout = 3000): Promise<boolean> {
    return this.updateDeadlineButton.isVisible({ timeout }).catch(() => false);
  }

  async getStatusText(): Promise<string> {
    return (await this.statusBadge.innerText()).trim();
  }

  async getSlaBadgeText(): Promise<string> {
    return (await this.slaBadge.innerText()).trim();
  }

  async getSlaBadgeClasses(): Promise<string> {
    return (await this.slaBadge.getAttribute('class')) || '';
  }

  async getStepperTitles(): Promise<string[]> {
    const all = this.page.locator('.ant-steps-item-title');
    await all.first().waitFor({ state: 'visible', timeout: 10_000 }).catch(() => {});
    return (await all.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async getActiveStepTitle(): Promise<string> {
    const active = this.page.locator('.ant-steps-item-active .ant-steps-item-title, .ant-steps-item-process .ant-steps-item-title').first();
    return ((await active.innerText().catch(() => '')) || '').trim();
  }

  async expandAccordion(header: Locator): Promise<void> {
    const parent = header.locator('xpath=ancestor::div[contains(@class, "ant-collapse-item")][1]');
    const cls = (await parent.getAttribute('class')) || '';
    if (!cls.includes('ant-collapse-item-active')) {
      await header.click();
      await this.page.waitForTimeout(500);
    }
  }

  async getAccordionBody(header: Locator): Promise<Locator> {
    const parent = header.locator('xpath=ancestor::div[contains(@class, "ant-collapse-item")][1]');
    return parent.locator('.ant-collapse-content');
  }

  async getTimelineEntries(): Promise<Array<{ text: string }>> {
    const items = this.page.locator('.ant-timeline-item, [class*="timeline-item"]');
    const count = await items.count();
    const out: Array<{ text: string }> = [];
    for (let i = 0; i < count; i++) {
      const t = (await items.nth(i).innerText()).trim();
      if (t) out.push({ text: t });
    }
    return out;
  }
}
