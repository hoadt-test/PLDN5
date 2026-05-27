import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-03 Tab "Đánh giá" (FR-IV-09) + modal "Gửi đánh giá tư vấn viên".
 *
 * Tab layout (verified via recon 2026-04-20):
 *  - Header: `<h2>—/10</h2>` hoặc `<h2>X.X/10</h2>` + ant-rate (10 sao disabled) + "(N đánh giá)"
 *  - 3 Progress bars: Chuyên môn / Thái độ / Đúng hạn → title="X.X/10"
 *  - Button "Gửi đánh giá" → opens modal
 *  - Table đánh giá: Người đánh giá | Vụ việc | Ngày đánh giá | Chuyên môn | Thái độ | Đúng hạn | Nhận xét
 *
 * Modal form:
 *  - Title: "Gửi đánh giá tư vấn viên"
 *  - 1 searchable select (Vụ việc liên kết)
 *  - 3 ant-rate (10 sao, count=10 mỗi cái — 1 sao = 1 điểm, hỗ trợ half-star giả định)
 *  - Điểm tổng readonly (text hiển thị "X.X / 10")
 *  - Textarea nhận xét maxLength=5000
 *  - 2 buttons: "Hủy", "Gửi đánh giá"
 */
export class DanhGiaTabPage extends BasePage {
  readonly tabDanhGia: Locator;
  readonly activePanel: Locator;

  // Summary area
  readonly headerScore: Locator;
  readonly reviewCountText: Locator;
  readonly progressBars: Locator;

  // Action
  readonly btnGuiDanhGia: Locator;

  // Review table
  readonly reviewTable: Locator;
  readonly reviewRows: Locator;
  readonly emptyHint: Locator;
  readonly pagination: Locator;

  constructor(page: Page) {
    super(page);
    this.tabDanhGia = page.locator('.ant-tabs-tab').filter({ hasText: /^Đánh giá/ }).first();
    this.activePanel = page.locator('.ant-tabs-tabpane-active').first();

    this.headerScore = this.activePanel.locator('h2').first();
    this.reviewCountText = this.activePanel.locator('.ant-typography-secondary').filter({ hasText: /đánh giá/ }).first();
    this.progressBars = this.activePanel.locator('.ant-progress');

    this.btnGuiDanhGia = this.activePanel.locator('button:has-text("Gửi đánh giá")').first();

    this.reviewTable = this.activePanel.locator('.ant-table').first();
    this.reviewRows = this.activePanel.locator('.ant-table-tbody > tr:not(.ant-table-placeholder):not(.ant-table-measure-row)');
    this.emptyHint = this.activePanel.locator('.ant-empty-description');
    this.pagination = this.activePanel.locator('.ant-pagination').first();
  }

  async clickTab(): Promise<void> {
    await this.tabDanhGia.click();
    await this.page.waitForSelector('.ant-tabs-tabpane-active button:has-text("Gửi đánh giá")', { timeout: 15_000 });
    await expect(this.btnGuiDanhGia).toBeVisible({ timeout: 10_000 });
    await this.page.waitForTimeout(500);
  }

  async openModal(): Promise<void> {
    for (let attempt = 1; attempt <= 3; attempt++) {
      await this.btnGuiDanhGia.click();
      const appeared = await this.page
        .locator('.ant-modal-content:has-text("Gửi đánh giá tư vấn viên"), [role="dialog"]:has-text("Gửi đánh giá tư vấn viên")')
        .first()
        .waitFor({ state: 'visible', timeout: 5_000 })
        .then(() => true)
        .catch(() => false);
      if (appeared) return;
      await this.page.waitForTimeout(600);
    }
    throw new Error('Modal "Gửi đánh giá tư vấn viên" không mở sau 3 lần click');
  }

  async getHeaderScoreText(): Promise<string> {
    return (await this.headerScore.innerText()).trim();
  }

  async getReviewCount(): Promise<number | null> {
    const txt = (await this.reviewCountText.innerText().catch(() => '')).trim();
    const m = txt.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }

  /** Trả về text "X.X/10" cho từng progress bar theo thứ tự Chuyên môn / Thái độ / Đúng hạn. */
  async getProgressBarTitles(): Promise<string[]> {
    const titles = await this.progressBars.evaluateAll((els) =>
      els.map((e) => {
        const ind = e.querySelector('.ant-progress-indicator, .ant-progress-text');
        return (ind?.getAttribute('title') || (ind as HTMLElement | null)?.innerText || '').trim();
      })
    );
    return titles;
  }

  async getProgressAriaValues(): Promise<number[]> {
    return this.progressBars.evaluateAll((els) => els.map((e) => parseInt(e.getAttribute('aria-valuenow') || '0', 10)));
  }

  async getTabCountBadge(): Promise<number | null> {
    const text = await this.tabDanhGia.innerText();
    const m = text.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : null;
  }

  async isModalOpen(): Promise<boolean> {
    return (await this.page.locator('.ant-modal-content:has-text("Gửi đánh giá tư vấn viên")').count()) > 0;
  }
}

export class DanhGiaModal extends BasePage {
  readonly root: Locator;
  readonly title: Locator;
  readonly selectVuViec: Locator;
  readonly rates: Locator;
  readonly rateChuyenMon: Locator;
  readonly rateThaiDo: Locator;
  readonly rateDungHan: Locator;
  readonly diemTongText: Locator;
  readonly textareaNhanXet: Locator;
  readonly counterNhanXet: Locator;
  readonly btnHuy: Locator;
  readonly btnGui: Locator;

  constructor(page: Page) {
    super(page);
    this.root = page
      .locator('.ant-modal-content:has-text("Gửi đánh giá tư vấn viên"), [role="dialog"]:has-text("Gửi đánh giá tư vấn viên")')
      .first();
    this.title = this.root.locator('.ant-modal-title, [class*="modal-title"]').first();
    this.selectVuViec = this.root.locator('.ant-form-item').filter({ hasText: 'Vụ việc liên kết' }).locator('.ant-select').first();
    this.rates = this.root.locator('.ant-rate');
    this.rateChuyenMon = this.root.locator('.ant-form-item').filter({ hasText: /^Điểm chuyên môn/ }).locator('.ant-rate').first();
    this.rateThaiDo = this.root.locator('.ant-form-item').filter({ hasText: /^Điểm thái độ/ }).locator('.ant-rate').first();
    this.rateDungHan = this.root.locator('.ant-form-item').filter({ hasText: /^Điểm đúng hạn/ }).locator('.ant-rate').first();
    this.diemTongText = this.root.locator('.ant-form-item').filter({ hasText: /Điểm tổng/ }).first();
    this.textareaNhanXet = this.root.locator('textarea').first();
    this.counterNhanXet = this.root.locator('.ant-form-item').filter({ hasText: /Nhận xét/ }).locator('.ant-input-show-count-suffix, [class*="count"]').first();
    this.btnHuy = this.root.getByRole('button', { name: /^Hủy$/ });
    this.btnGui = this.root.getByRole('button', { name: /^Gửi đánh giá$/ });
  }

  async waitOpen(): Promise<void> {
    await this.root.waitFor({ state: 'visible', timeout: 15_000 });
    await expect(this.title).toBeVisible({ timeout: 5_000 });
  }

  async waitClosed(): Promise<void> {
    await this.root.waitFor({ state: 'hidden', timeout: 15_000 }).catch(async () => {
      await expect(this.root).toHaveCount(0, { timeout: 5_000 });
    });
  }

  /**
   * Set rate (1 sao = 1 điểm). Click sao thứ N = chọn điểm N. Điểm 0 = không chọn gì.
   * @param rate ant-rate locator
   * @param score 0..10 integer
   */
  async setRate(rate: Locator, score: number): Promise<void> {
    if (score < 0 || score > 10) throw new Error(`Score ${score} out of range 0-10`);
    if (score === 0) {
      // Click sao 1 để set 1, rồi click lần 2 để toggle về 0 (Ant Design behavior)
      const star1 = rate.locator('li, .ant-rate-star').first();
      await star1.click();
      await star1.click();
    } else {
      const stars = rate.locator('li, .ant-rate-star');
      // ant-rate: click vào sao thứ N (1-indexed) sẽ set value = N
      await stars.nth(score - 1).click();
    }
    await this.page.waitForTimeout(250);
  }

  /** Lấy giá trị rate hiện tại (đếm số sao có class "ant-rate-star-full" hoặc "ant-rate-star-half"). */
  async getRateValue(rate: Locator): Promise<number> {
    return rate.evaluate((el) => {
      const stars = Array.from(el.querySelectorAll('.ant-rate-star')) as HTMLElement[];
      let val = 0;
      for (const s of stars) {
        if (s.classList.contains('ant-rate-star-full')) val += 1;
        else if (s.classList.contains('ant-rate-star-half')) val += 0.5;
      }
      return val;
    });
  }

  async getDiemTongText(): Promise<string> {
    return (await this.diemTongText.innerText()).trim();
  }

  async fillNhanXet(text: string): Promise<void> {
    await this.textareaNhanXet.fill(text);
  }

  async openVuViecSelect(): Promise<void> {
    await this.selectVuViec.click();
    await this.page.waitForTimeout(400);
  }

  async getVuViecOptionTexts(): Promise<string[]> {
    const items = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option');
    return items.allInnerTexts();
  }
}
