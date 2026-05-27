import { Page, Locator } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export const STEPPER_TITLES = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ duyệt', 'Đã duyệt', 'Công khai/HT'] as const;
export const ACCORDION_HEADERS = [
  'Thông tin câu hỏi',
  'Thông tin xử lý',
  'Danh sách phản hồi',
  'Lịch sử xử lý',
] as const;

export class HoiDapReadOnlyDetailPage extends BasePage {
  readonly heading: Locator;
  readonly breadcrumb: Locator;
  readonly backButton: Locator;
  readonly statusBadge: Locator;
  readonly slaTag: Locator;
  readonly stepperItems: Locator;
  readonly accordionThongTinCauHoi: Locator;
  readonly accordionThongTinXuLy: Locator;
  readonly accordionPhanHoi: Locator;
  readonly accordionLichSu: Locator;
  readonly editButton: Locator;
  readonly deleteButton: Locator;
  readonly updateDeadlineButton: Locator;
  readonly phanCongButton: Locator;
  readonly tiepNhanButton: Locator;
  readonly soanPhanHoiButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h5.ant-typography', { hasText: /Chi tiết Hỏi đáp/i }).first();
    this.breadcrumb = page.locator('.ant-breadcrumb').first();
    this.backButton = page.getByRole('button', { name: /Quay lại/i });
    this.statusBadge = page.locator('.ant-badge-status-text').first();
    this.slaTag = page.locator('.ant-tag').first();
    this.stepperItems = page.locator('.ant-steps-item-title');
    this.accordionThongTinCauHoi = page.locator('.ant-collapse-header', { hasText: /Thông tin câu hỏi/i }).first();
    this.accordionThongTinXuLy = page.locator('.ant-collapse-header', { hasText: /Thông tin xử lý/i }).first();
    this.accordionPhanHoi = page.locator('.ant-collapse-header', { hasText: /Danh sách phản hồi/i }).first();
    this.accordionLichSu = page.locator('.ant-collapse-header', { hasText: /Lịch sử xử lý/i }).first();

    this.editButton = page.getByRole('button', { name: /^Sửa$|Chỉnh sửa/i });
    this.deleteButton = page.getByRole('button', { name: /^Xóa$|^Xoá$|Delete/i });
    this.updateDeadlineButton = page.getByRole('button', { name: /Cập nhật thời hạn/i });
    this.phanCongButton = page.getByRole('button', { name: /^Phân công$/ });
    this.tiepNhanButton = page.getByRole('button', { name: /^Tiếp nhận$/ });
    this.soanPhanHoiButton = page.getByRole('button', { name: /Soạn phản hồi/i });
  }

  async waitReady(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
    await this.page
      .waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 15_000 })
      .catch(() => {});
    await this.heading.waitFor({ state: 'visible', timeout: 10_000 }).catch(() => {});
  }

  async gotoByHrefViaList(href: string): Promise<void> {
    // Direct nav to detail URL redirects to /login (middleware issue). Never use goto().
    // This helper is only for documentation — callers must click the link from the list.
    throw new Error('Direct nav to detail URL causes redirect. Click link from list instead.');
  }

  async getHeadingText(): Promise<string> {
    return ((await this.heading.innerText().catch(() => '')) || '').trim();
  }

  async getStatusText(): Promise<string> {
    return ((await this.statusBadge.innerText().catch(() => '')) || '').trim();
  }

  async getStatusDotColor(): Promise<string> {
    const dot = this.page.locator('.ant-badge-status-dot').first();
    const style = (await dot.getAttribute('style').catch(() => '')) || '';
    return style;
  }

  async getSlaText(): Promise<string> {
    return ((await this.slaTag.innerText().catch(() => '')) || '').trim();
  }

  async getSlaTagClasses(): Promise<string> {
    return ((await this.slaTag.getAttribute('class').catch(() => '')) || '').trim();
  }

  async getStepperTitles(): Promise<string[]> {
    return (await this.stepperItems.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async getActiveStepIndex(): Promise<number> {
    return this.page.evaluate(() => {
      const all = Array.from(document.querySelectorAll('.ant-steps-item')) as HTMLElement[];
      const idx = all.findIndex((i) => /ant-steps-item-active|ant-steps-item-process/.test(i.className));
      return idx;
    });
  }

  async getFinishedStepIndices(): Promise<number[]> {
    return this.page.evaluate(() => {
      const all = Array.from(document.querySelectorAll('.ant-steps-item')) as HTMLElement[];
      const out: number[] = [];
      all.forEach((el, i) => {
        if (/ant-steps-item-finish/.test(el.className)) out.push(i);
      });
      return out;
    });
  }

  async expandAccordion(header: Locator): Promise<void> {
    const itemClass = await header
      .locator('xpath=ancestor::div[contains(@class, "ant-collapse-item")][1]')
      .getAttribute('class')
      .catch(() => '');
    if (!(itemClass || '').includes('ant-collapse-item-active')) {
      await header.click();
      await this.page.waitForTimeout(400);
    }
  }

  async getAccordionPanelText(header: Locator): Promise<string> {
    const panel = header.locator(
      'xpath=following-sibling::*[contains(@class, "ant-collapse-panel") or contains(@class, "ant-collapse-content")][1]'
    );
    return ((await panel.innerText().catch(() => '')) || '').trim();
  }

  async openLichSuAndGetBodyText(): Promise<string> {
    await this.expandAccordion(this.accordionLichSu);
    await this.page.waitForTimeout(500);
    return this.page.evaluate(() => {
      const hdrs = Array.from(document.querySelectorAll('.ant-collapse-header')) as HTMLElement[];
      const h = hdrs.find((x) => /Lịch sử xử lý/i.test(x.innerText));
      if (!h) return '';
      const item = h.closest('.ant-collapse-item');
      if (!item) return '';
      const panel = item.querySelector('.ant-collapse-panel-active, .ant-collapse-content-active, .ant-collapse-panel, .ant-collapse-content');
      return (panel?.textContent || '').trim();
    });
  }

  async getTimelineEntryCount(): Promise<number> {
    return this.page.evaluate(() => {
      const hdrs = Array.from(document.querySelectorAll('.ant-collapse-header')) as HTMLElement[];
      const h = hdrs.find((x) => /Lịch sử xử lý/i.test(x.innerText));
      if (!h) return 0;
      const item = h.closest('.ant-collapse-item');
      if (!item) return 0;
      const body = item.querySelector('.ant-collapse-body, .ant-collapse-content-box');
      if (!body) return 0;
      // Entry = ant-timeline-item OR any direct child block that looks like entry
      const timelineItems = body.querySelectorAll('.ant-timeline-item, [class*="timeline-item"], [class*="history-item"]');
      return timelineItems.length;
    });
  }

  async isTimelineEmpty(): Promise<boolean> {
    const text = await this.openLichSuAndGetBodyText();
    return /Chưa có lịch sử xử lý|Không có lịch sử|No history/i.test(text);
  }

  async listActionButtonsInHeader(): Promise<string[]> {
    return this.page.evaluate(() => {
      const headerBar = document.querySelector('.ant-space')?.parentElement;
      const btns = Array.from(document.querySelectorAll('h5.ant-typography ~ * button, .ant-page-header-heading-extra button, button')) as HTMLButtonElement[];
      const seen = new Set<string>();
      const out: string[] = [];
      for (const b of btns.slice(0, 50)) {
        const t = (b.innerText || '').trim();
        if (!t || seen.has(t)) continue;
        seen.add(t);
        out.push(t);
      }
      return out;
    });
  }

  async hasEditOrDeleteButton(): Promise<boolean> {
    const hasEdit = (await this.editButton.count()) > 0;
    const hasDelete = (await this.deleteButton.count()) > 0;
    return hasEdit || hasDelete;
  }

  async hasWriteActionButtons(): Promise<{ edit: boolean; delete: boolean; updateDeadline: boolean; phanCong: boolean; tiepNhan: boolean; soanPhanHoi: boolean }> {
    return {
      edit: (await this.editButton.count()) > 0 && (await this.editButton.first().isVisible().catch(() => false)),
      delete: (await this.deleteButton.count()) > 0 && (await this.deleteButton.first().isVisible().catch(() => false)),
      updateDeadline:
        (await this.updateDeadlineButton.count()) > 0 && (await this.updateDeadlineButton.first().isVisible().catch(() => false)),
      phanCong: (await this.phanCongButton.count()) > 0 && (await this.phanCongButton.first().isVisible().catch(() => false)),
      tiepNhan: (await this.tiepNhanButton.count()) > 0 && (await this.tiepNhanButton.first().isVisible().catch(() => false)),
      soanPhanHoi:
        (await this.soanPhanHoiButton.count()) > 0 && (await this.soanPhanHoiButton.first().isVisible().catch(() => false)),
    };
  }
}
