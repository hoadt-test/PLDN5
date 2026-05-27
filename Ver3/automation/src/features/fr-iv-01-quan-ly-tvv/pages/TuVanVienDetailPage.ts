import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-03 — Hồ sơ chi tiết TVV.
 * URL: /chuyen-gia-tvv/{uuid}
 * 6 Tabs: Hồ sơ, Thẩm định, Năng lực, Lịch sử hỗ trợ, HĐ tư vấn, Đánh giá
 * Action buttons: Quay lại danh sách, Sửa hồ sơ, Cập nhật trạng thái, Công khai lên Cổng PLQG
 */
export class TuVanVienDetailPage extends BasePage {
  readonly breadcrumb: Locator;
  readonly btnBack: Locator;
  readonly btnSua: Locator;
  readonly btnCapNhatTrangThai: Locator;
  readonly btnCongKhai: Locator;
  readonly btnHuyCongKhai: Locator;
  readonly btnPheDuyet: Locator;
  readonly btnTuChoi: Locator;

  readonly tabs: Locator;
  readonly headerCard: Locator;
  readonly headerName: Locator;
  readonly headerBadgeTrangThai: Locator;

  constructor(page: Page) {
    super(page);
    this.breadcrumb = page.locator('.ant-breadcrumb, nav[aria-label*="breadcrumb" i]').first();
    this.btnBack = page.getByRole('button', { name: /Quay lại.*danh sách/i });
    this.btnSua = page.getByRole('button', { name: /Sửa hồ sơ/i });
    this.btnCapNhatTrangThai = page.getByRole('button', { name: /Cập nhật trạng thái/i });
    this.btnCongKhai = page.getByRole('button', { name: /^Công khai lên Cổng PLQG$/i });
    this.btnHuyCongKhai = page.getByRole('button', { name: /Hủy công khai|Huỷ công khai/i });
    this.btnPheDuyet = page.getByRole('button', { name: /^Phê duyệt$/i });
    this.btnTuChoi = page.getByRole('button', { name: /^Từ chối$/i });

    // Scope tabs về content area (không lấy sidebar/list tabs). Detail page có #main-content hoặc .ant-tabs trong card header.
    this.tabs = page.locator('main .ant-tabs-tab, #main-content .ant-tabs-tab, [role="main"] .ant-tabs-tab');
    this.headerCard = page.locator('.ant-card, .page-header').first();
    this.headerName = page.locator('h1, h2, [class*="name"]').first();
    this.headerBadgeTrangThai = page.locator('.ant-tag, .badge').first();
  }

  async waitLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/);
    await this.page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
  }

  async clickTab(name: string | RegExp): Promise<void> {
    await this.tabs.filter({ hasText: name }).first().click();
    await this.page.waitForTimeout(500);
  }

  async getTabNames(): Promise<string[]> {
    const all = await this.tabs.allInnerTexts();
    return [...new Set(all.map((t) => t.trim()))];
  }

  async hasButton(re: RegExp): Promise<boolean> {
    return (await this.page.getByRole('button', { name: re }).count()) > 0;
  }
}
