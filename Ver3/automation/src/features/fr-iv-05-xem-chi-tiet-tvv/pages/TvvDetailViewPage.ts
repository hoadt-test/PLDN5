import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-03 — Xem chi tiết TVV (view-only).
 * URL: /chuyen-gia-tvv/{uuid}
 * 6 tabs: Hồ sơ, Thẩm định, Năng lực, Lịch sử hỗ trợ, HĐ tư vấn, Đánh giá
 * Tab Thẩm định: chỉ hiện khi TT ∈ {DANG_THAM_DINH, CHO_PHE_DUYET, DANG_HOAT_DONG, TU_CHOI, ...} (read-only sau DANG_HOAT_DONG).
 */
export class TvvDetailViewPage extends BasePage {
  readonly main: Locator;
  readonly breadcrumb: Locator;

  readonly btnBack: Locator;
  readonly btnSua: Locator;
  readonly btnCapNhatTrangThai: Locator;
  readonly btnCongKhai: Locator;
  readonly btnHuyCongKhai: Locator;
  readonly btnPheDuyet: Locator;
  readonly btnTuChoi: Locator;
  readonly btnCapNhatNangLuc: Locator;

  readonly headerName: Locator;
  readonly headerBadges: Locator;
  readonly headerTags: Locator;
  readonly headerAvatar: Locator;
  readonly headerScore: Locator;
  readonly headerNgayCongNhan: Locator;
  readonly headerMaTvv: Locator;

  readonly tabs: Locator;
  readonly activeTab: Locator;
  readonly accordionHeaders: Locator;

  constructor(page: Page) {
    super(page);
    this.main = page.locator('main, [role="main"], #main-content').first();
    this.breadcrumb = page.locator('.ant-breadcrumb, nav[aria-label*="breadcrumb" i]').first();

    const mainScope = page.locator('main, [role="main"], #main-content').first();
    this.btnBack = mainScope.getByRole('button', { name: /Quay lại.*danh sách/i });
    this.btnSua = mainScope.getByRole('button', { name: /^Sửa hồ sơ$/i });
    this.btnCapNhatTrangThai = mainScope.getByRole('button', { name: /^Cập nhật trạng thái$/i });
    this.btnCongKhai = mainScope.getByRole('button', { name: /^Công khai lên Cổng PLQG$/i });
    this.btnHuyCongKhai = mainScope.getByRole('button', { name: /Hủy công khai|Huỷ công khai/i });
    this.btnPheDuyet = mainScope.getByRole('button', { name: /^Phê duyệt$/i });
    this.btnTuChoi = mainScope.getByRole('button', { name: /^Từ chối$/i });
    this.btnCapNhatNangLuc = mainScope.getByRole('button', { name: /^Cập nhật năng lực$/i });

    this.headerName = page.locator('main h1, main h2, [role="main"] h1, [role="main"] h2').first();
    this.headerBadges = page.locator('.ant-badge-status-text');
    this.headerTags = page.locator('main .ant-tag, [role="main"] .ant-tag');
    this.headerAvatar = page.locator('.ant-avatar').first();
    this.headerScore = page.locator('main').locator('text=/\\d+(\\.\\d+)?\\s*\\/\\s*10|—\\s*\\/\\s*10/').first();
    this.headerNgayCongNhan = page.locator('text=/Ngày công nhận[:\\s]+\\d{2}\\/\\d{2}\\/\\d{4}/i').first();
    this.headerMaTvv = page.locator('main').locator('text=/TVV-[A-Z]+-\\d+|CG-[A-Z]+-\\d+/').first();

    // Chỉ lấy 6 tab detail, loại bỏ list tabs (Đang hoạt động/Tạm dừng/Mới đăng ký/Chờ thẩm định/Chờ phê duyệt).
    this.tabs = page.locator('main .ant-tabs-tab, [role="main"] .ant-tabs-tab, #main-content .ant-tabs-tab').filter({ hasText: /^\s*(Hồ sơ|Thẩm định|Năng lực|Lịch sử hỗ trợ|HĐ tư vấn|Đánh giá)\s*$/i });
    this.activeTab = page.locator('main .ant-tabs-tab-active, [role="main"] .ant-tabs-tab-active').filter({ hasText: /^\s*(Hồ sơ|Thẩm định|Năng lực|Lịch sử hỗ trợ|HĐ tư vấn|Đánh giá)\s*$/i });
    this.accordionHeaders = page.locator('main .ant-collapse-header, [role="main"] .ant-collapse-header');
  }

  async waitLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}(?:\?.*)?$/);
    await this.page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => {});
    // Chờ tab "Hồ sơ" xuất hiện (detail page đã render, list đã unmount)
    await this.page.locator('main .ant-tabs-tab, [role="main"] .ant-tabs-tab').filter({ hasText: /^\s*Hồ sơ\s*$/i }).first().waitFor({ state: 'visible', timeout: 15_000 });
    // Chờ list table biến mất (đảm bảo không còn list tabs active)
    await this.page.waitForFunction(() => {
      const activeTabs = document.querySelectorAll('main .ant-tabs-tab-active, [role="main"] .ant-tabs-tab-active');
      for (const t of activeTabs) {
        const txt = (t as HTMLElement).innerText.trim();
        if (/^(Hồ sơ|Thẩm định|Năng lực|Lịch sử hỗ trợ|HĐ tư vấn|Đánh giá)$/.test(txt)) return true;
      }
      return false;
    }, null, { timeout: 10_000 }).catch(() => {});
  }

  async getTabNames(): Promise<string[]> {
    const all = await this.tabs.allInnerTexts();
    return [...new Set(all.map((t) => t.trim()).filter(Boolean))];
  }

  async clickTab(name: string | RegExp): Promise<void> {
    const tab = this.tabs.filter({ hasText: name }).first();
    await tab.click();
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    await expect(this.activeTab).toHaveText(typeof name === 'string' ? new RegExp(name) : name, { timeout: 5_000 });
  }

  /** Try click tab, return whether it became active (for tabs that might be disabled). */
  async tryClickTab(name: string | RegExp): Promise<boolean> {
    const tab = this.tabs.filter({ hasText: name }).first();
    if ((await tab.count()) === 0) return false;
    await tab.click().catch(() => {});
    await this.page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});
    const re = typeof name === 'string' ? new RegExp(name, 'i') : name;
    try {
      await expect(this.activeTab).toHaveText(re, { timeout: 2_000 });
      return true;
    } catch {
      return false;
    }
  }

  async tabExists(name: string | RegExp): Promise<boolean> {
    return (await this.tabs.filter({ hasText: name }).count()) > 0;
  }

  async isTabDisabled(name: string | RegExp): Promise<boolean> {
    const tab = this.tabs.filter({ hasText: name }).first();
    if ((await tab.count()) === 0) return true;
    const cls = (await tab.getAttribute('class')) || '';
    return cls.includes('ant-tabs-tab-disabled');
  }

  async getHeaderBadgeTexts(): Promise<string[]> {
    const badges = this.page.locator('main .ant-badge-status-text, [role="main"] .ant-badge-status-text');
    return (await badges.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async getHeaderTagTexts(): Promise<string[]> {
    return (await this.headerTags.allInnerTexts()).map((t) => t.trim()).filter(Boolean);
  }

  async getHeaderName(): Promise<string> {
    const h = (await this.headerName.innerText().catch(() => '')).trim();
    if (h) return h;
    // App không có h1/h2. Name hiển thị giữa avatar và badge trạng thái.
    // Extract từ main text: pattern "{Name}\nTVV-XXX-NNN" hoặc "{Name}\nCG-XXX-NNN".
    const mainText = await this.page.locator('main, [role="main"]').first().innerText().catch(() => '');
    const m = mainText.match(/\n([^\n]{3,80})\n(?:TVV|CG)-[A-Z]+-\d+/);
    return m ? m[1].trim() : '';
  }

  async getBreadcrumbTexts(): Promise<string[]> {
    // Thử nhiều selector — app có thể dùng ant-breadcrumb hoặc nav breadcrumb hoặc custom
    const selectors = ['.ant-breadcrumb li', '.ant-breadcrumb a, .ant-breadcrumb span', 'nav[aria-label*="breadcrumb" i] li, nav[aria-label*="breadcrumb" i] a'];
    for (const sel of selectors) {
      const items = this.page.locator(sel);
      const cnt = await items.count();
      if (cnt > 0) {
        const texts = (await items.allInnerTexts()).map((t) => t.trim().replace(/\s+/g, ' ')).filter(Boolean);
        if (texts.length > 0) return texts;
      }
    }
    // Fallback: tìm text "Trang chủ / Chuyên gia/TVV / …" trong header area
    const headerText = await this.page.locator('main, [role="main"], #main-content').first().innerText().catch(() => '');
    const bc = headerText.split('\n').find((l) => /Trang chủ.*Chuyên gia|Chuyên gia\/TVV|Tư vấn viên/i.test(l));
    return bc ? bc.split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean) : [];
  }

  async clickBack(): Promise<void> {
    await this.btnBack.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 15_000 });
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async clickBreadcrumbList(): Promise<void> {
    const link = this.page.locator('.ant-breadcrumb a, .ant-breadcrumb li').filter({ hasText: /Chuyên gia\/?TVV|Tư vấn viên/i }).first();
    await link.click();
    await this.page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 15_000 });
  }

  async getFieldValue(label: string | RegExp): Promise<string> {
    const labelLoc = this.page.locator('main, [role="main"]').locator(`text=${typeof label === 'string' ? label : label.source}`).first();
    if ((await labelLoc.count()) === 0) return '';
    const row = labelLoc.locator('xpath=ancestor::tr[1]');
    if (await row.count()) {
      const cells = await row.locator('td').allInnerTexts();
      const idx = cells.findIndex((c) => c.trim().replace(/:$/, '') === (typeof label === 'string' ? label : ''));
      if (idx >= 0 && idx + 1 < cells.length) return cells[idx + 1].trim();
    }
    const parent = labelLoc.locator('xpath=..');
    return (await parent.innerText().catch(() => '')).trim().replace(new RegExp(`^${typeof label === 'string' ? label : ''}:?\\s*`, 'i'), '').trim();
  }

  async getAccordionHeaderNames(): Promise<string[]> {
    const all = await this.accordionHeaders.allInnerTexts();
    return all.map((t) => t.trim().replace(/[▲▼]/g, '').trim()).filter(Boolean);
  }

  async expandAccordion(name: string | RegExp): Promise<void> {
    const header = this.accordionHeaders.filter({ hasText: name }).first();
    if ((await header.count()) === 0) throw new Error(`Accordion "${name}" not found`);
    const parent = header.locator('xpath=ancestor::*[contains(@class,"ant-collapse-item")][1]');
    const cls = (await parent.getAttribute('class')) || '';
    if (!cls.includes('ant-collapse-item-active')) {
      await header.click();
      await expect(parent).toHaveClass(/ant-collapse-item-active/, { timeout: 2_000 });
    }
  }

  async collapseAccordion(name: string | RegExp): Promise<void> {
    const header = this.accordionHeaders.filter({ hasText: name }).first();
    const parent = header.locator('xpath=ancestor::*[contains(@class,"ant-collapse-item")][1]');
    const cls = (await parent.getAttribute('class')) || '';
    if (cls.includes('ant-collapse-item-active')) {
      await header.click();
      await expect(parent).not.toHaveClass(/ant-collapse-item-active/, { timeout: 2_000 });
    }
  }

  async isAccordionExpanded(name: string | RegExp): Promise<boolean> {
    const header = this.accordionHeaders.filter({ hasText: name }).first();
    if ((await header.count()) === 0) return false;
    const parent = header.locator('xpath=ancestor::*[contains(@class,"ant-collapse-item")][1]');
    const cls = (await parent.getAttribute('class')) || '';
    return cls.includes('ant-collapse-item-active');
  }

  // Tab Lịch sử — stats + table
  async getLichSuStats(): Promise<{ total: string; done: string; avg: string }> {
    const stats = await this.page.locator('main .ant-statistic').allInnerTexts();
    const total = stats.find((s) => /Tổng vụ việc/i.test(s)) || '';
    const done = stats.find((s) => /hoàn thành/i.test(s)) || '';
    const avg = stats.find((s) => /trung bình|Điểm TB/i.test(s)) || '';
    const pick = (s: string) => s.split(/\n|\s/).filter(Boolean).pop() || '';
    return { total: pick(total), done: pick(done), avg: pick(avg) };
  }

  // Tab Đánh giá — summary + progress bars
  async getDanhGiaSummaryScore(): Promise<string> {
    const scoreEl = this.page.locator('main').locator('text=/^\\s*\\d+(\\.\\d+)?\\s*\\/\\s*10\\s*$|^\\s*—\\s*\\/\\s*10/').first();
    if ((await scoreEl.count()) === 0) {
      return (await this.page.locator('main').locator('text=/\\d+(\\.\\d+)?\\s*\\/\\s*10|—\\s*\\/\\s*10/').first().innerText().catch(() => '')).trim();
    }
    return (await scoreEl.innerText()).trim();
  }

  async getDanhGiaProgressBars(): Promise<{ count: number; values: string[] }> {
    const bars = this.page.locator('main .ant-progress');
    const count = await bars.count();
    const values: string[] = [];
    for (let i = 0; i < count; i++) {
      const text = await bars.nth(i).locator('xpath=..').innerText().catch(() => '');
      values.push(text.trim().slice(0, 100));
    }
    return { count, values };
  }

  async getEvaluationCount(): Promise<string> {
    const el = this.page.locator('main').locator('text=/\\(\\d+ đánh giá\\)|\\(0 đánh giá\\)/i').first();
    return (await el.innerText().catch(() => '')).trim();
  }

  // File download helper
  async downloadFile(filename: string | RegExp): Promise<string | null> {
    const row = this.page.locator('main').locator('text=', { hasText: filename }).first();
    const btn = row.locator('xpath=ancestor::*[self::tr or self::li or self::div][1]').locator('a, button').filter({ hasText: /Tải về|Tải xuống|Download/i }).first();
    const [download] = await Promise.all([
      this.page.waitForEvent('download', { timeout: 10_000 }).catch(() => null),
      btn.click().catch(() => null),
    ]);
    return download ? download.suggestedFilename() : null;
  }
}
