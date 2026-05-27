import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-03 — Tab "Đánh giá" + Dialog "Gửi đánh giá tư vấn viên".
 * Cross-reference: FR-IV-09 (UC47) = UI trigger cho FR-IV-CROSS-01 (background aggregate).
 *
 * DOM verified via MCP recon 2026-04-20 trên http://103.172.236.130:3000.
 */
export class TuVanVienDanhGiaTab extends BasePage {
  readonly tabDanhGia: Locator;
  readonly headerScore: Locator;
  readonly headerCountText: Locator;
  readonly progressChuyenMon: Locator;
  readonly progressThaiDo: Locator;
  readonly progressDungHan: Locator;
  readonly openFormButton: Locator;
  readonly tableRows: Locator;

  readonly dialog: Locator;
  readonly dialogClose: Locator;
  readonly dialogVuViecSelect: Locator;
  readonly dialogRateChuyenMon: Locator;
  readonly dialogRateThaiDo: Locator;
  readonly dialogRateDungHan: Locator;
  readonly dialogAutoTotal: Locator;
  readonly dialogNhanXet: Locator;
  readonly dialogCharCounter: Locator;
  readonly dialogSubmit: Locator;
  readonly dialogCancel: Locator;

  readonly headerProfileCard: Locator;
  readonly profileAvgText: Locator;

  constructor(page: Page) {
    super(page);
    this.tabDanhGia = page.getByRole('tab', { name: /^Đánh giá$/i });
    const tabPanel = page.getByRole('tabpanel', { name: /Đánh giá/i });
    this.headerScore = tabPanel.getByRole('heading').first();
    this.headerCountText = tabPanel.getByText(/\(\d+\s*đánh giá\)/).first();
    this.progressChuyenMon = tabPanel.locator('div').filter({ has: page.getByText('Chuyên môn', { exact: true }) }).getByRole('progressbar').first();
    this.progressThaiDo = tabPanel.locator('div').filter({ has: page.getByText('Thái độ', { exact: true }) }).getByRole('progressbar').first();
    this.progressDungHan = tabPanel.locator('div').filter({ has: page.getByText('Đúng hạn', { exact: true }) }).getByRole('progressbar').first();
    this.openFormButton = tabPanel.getByRole('button', { name: /^Gửi đánh giá$/i });
    this.tableRows = tabPanel.locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)');

    this.dialog = page.getByRole('dialog', { name: /Gửi đánh giá tư vấn viên/i });
    this.dialogClose = this.dialog.getByRole('button', { name: /Close|Đóng/i });
    this.dialogVuViecSelect = this.dialog.locator('.ant-form-item:has(label:has-text("Vụ việc liên kết")) .ant-select').first();
    this.dialogRateChuyenMon = this.dialog.locator('.ant-form-item:has(label:has-text("Điểm chuyên môn")) .ant-rate').first();
    this.dialogRateThaiDo = this.dialog.locator('.ant-form-item:has(label:has-text("Điểm thái độ")) .ant-rate').first();
    this.dialogRateDungHan = this.dialog.locator('.ant-form-item:has(label:has-text("Điểm đúng hạn")) .ant-rate').first();
    this.dialogAutoTotal = this.dialog.locator('strong:has-text("/ 10")').first();
    this.dialogNhanXet = this.dialog.locator('textarea[placeholder*="Nhập nhận xét"]');
    this.dialogCharCounter = this.dialog.locator(':text-matches("\\d+ / 5000")').first();
    this.dialogSubmit = this.dialog.getByRole('button', { name: /^Gửi đánh giá$/i });
    this.dialogCancel = this.dialog.getByRole('button', { name: /^Hủy$/i });

    this.headerProfileCard = page.locator('main').first();
    this.profileAvgText = this.headerProfileCard.locator(':text-matches("(Chưa có đánh giá|Đánh giá:\\s*\\d|\\d+(\\.\\d+)?\\s*/\\s*10)")').first();
  }

  async openTab(): Promise<void> {
    await this.tabDanhGia.click();
    await expect(this.openFormButton).toBeVisible({ timeout: 15_000 });
    const tabPanel = this.page.getByRole('tabpanel', { name: /Đánh giá/i });
    const deadline = Date.now() + 15_000;
    while (Date.now() < deadline) {
      const txt = await tabPanel.innerText().catch(() => '');
      if (/\(\d+\s*đánh giá\)/.test(txt)) {
        await this.page.waitForTimeout(300);
        return;
      }
      await this.page.waitForTimeout(300);
    }
  }

  async getPaginationTotal(): Promise<number | null> {
    const tabPanel = this.page.getByRole('tabpanel', { name: /Đánh giá/i });
    const text = await tabPanel.innerText().catch(() => '');
    const patterns = [
      /\d+\s*-\s*\d+\s*trên\s*(\d+)/i,
      /\d+\s*-\s*\d+\s*\/\s*(\d+)/,
      /(\d+)\s*(?:mục|mặt hàng|items?|kết quả)/i,
      /\bof\s*(\d+)/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  }

  async getHeaderScoreText(): Promise<string> {
    return (await this.headerScore.innerText()).trim();
  }

  async parseHeaderScore(): Promise<number | null> {
    const text = await this.getHeaderScoreText();
    const m = text.match(/(\d+(\.\d+)?)\s*\/\s*10/);
    return m ? parseFloat(m[1]) : null;
  }

  async getCountText(): Promise<string> {
    return (await this.headerCountText.innerText().catch(() => '')).trim();
  }

  async parseCount(): Promise<number> {
    const t = await this.getCountText();
    const m = t.match(/\((\d+)\s*đánh giá\)/);
    if (m) return parseInt(m[1], 10);
    const tabPanel = this.page.getByRole('tabpanel', { name: /Đánh giá/i });
    const all = await tabPanel.innerText().catch(() => '');
    const m2 = all.match(/\((\d+)\s*đánh giá\)/);
    return m2 ? parseInt(m2[1], 10) : 0;
  }

  async getProgressValue(progress: Locator): Promise<number | null> {
    const inner = await progress.innerText().catch(() => '');
    const m = inner.match(/(\d+(\.\d+)?)\s*\/\s*10/);
    if (m) return parseFloat(m[1]);
    const aria = await progress.getAttribute('aria-valuenow').catch(() => null);
    return aria !== null ? parseFloat(aria) : null;
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  async openForm(): Promise<void> {
    await this.openFormButton.click();
    await expect(this.dialog).toBeVisible({ timeout: 10_000 });
  }

  async clickStar(rate: Locator, n: number): Promise<void> {
    if (n < 1 || n > 10) throw new Error(`Sao n=${n} ngoài [1,10]`);
    const stars = rate.locator('li[role="radio"], li.ant-rate-star, li');
    await stars.nth(n - 1).click();
  }

  async setScores(chuyenMon: number, thaiDo: number, dungHan: number): Promise<void> {
    await this.clickStar(this.dialogRateChuyenMon, chuyenMon);
    await this.clickStar(this.dialogRateThaiDo, thaiDo);
    await this.clickStar(this.dialogRateDungHan, dungHan);
  }

  async getAutoTotal(): Promise<number | null> {
    const txt = (await this.dialogAutoTotal.innerText().catch(() => '')).trim();
    const m = txt.match(/(\d+(\.\d+)?)\s*\/\s*10/);
    return m ? parseFloat(m[1]) : null;
  }

  async fillNhanXet(text: string): Promise<void> {
    await this.dialogNhanXet.fill(text);
  }

  async submitForm(): Promise<void> {
    await this.dialogSubmit.click();
  }

  async cancelForm(): Promise<void> {
    await this.dialogCancel.click();
    await expect(this.dialog).toBeHidden({ timeout: 10_000 });
  }

  async submitOneRating(chuyenMon: number, thaiDo: number, dungHan: number, nhanXet?: string): Promise<void> {
    await this.openForm();
    await this.setScores(chuyenMon, thaiDo, dungHan);
    if (nhanXet !== undefined) await this.fillNhanXet(nhanXet);
    await this.submitForm();
    await expect(this.dialog).toBeHidden({ timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async waitForRowCountAtLeast(min: number, timeoutMs = 15_000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() < deadline) {
      const c = await this.getRowCount();
      if (c >= min) return;
      await this.page.waitForTimeout(500);
    }
    throw new Error(`Đánh giá chưa xuất hiện trong danh sách sau ${timeoutMs}ms — row count = ${await this.getRowCount()}`);
  }
}
