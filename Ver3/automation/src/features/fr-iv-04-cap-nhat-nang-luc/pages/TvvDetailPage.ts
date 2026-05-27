import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';
import { NangLucTab } from './NangLucTab';

export class TvvDetailPage extends BasePage {
  readonly heading: Locator;
  readonly statusBadge: Locator;
  readonly maTvvText: Locator;
  readonly editProfileBtn: Locator;
  readonly updateStatusBtn: Locator;
  readonly publishBtn: Locator;
  readonly backToListBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { level: 4 }).first();
    this.statusBadge = page.locator('main').getByText(
      /^(Đang hoạt động|Tạm dừng|Chờ phê duyệt|Chờ thẩm định|Đang thẩm định|Mới đăng ký|Yêu cầu bổ sung|Từ chối|Vô hiệu hóa)$/,
    ).first();
    this.maTvvText = page.getByText(/^TVV-[A-Z]{2,4}-\d{3,6}$/).first();
    this.editProfileBtn = page.getByRole('button', { name: /^Sửa hồ sơ$/ });
    this.updateStatusBtn = page.getByRole('button', { name: /^Cập nhật trạng thái$/ });
    this.publishBtn = page.getByRole('button', { name: /Công khai lên Cổng PLQG/i });
    this.backToListBtn = page.getByRole('button', { name: /Quay lại danh sách/i });
  }

  async waitReady(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 20_000 });
    await this.page.waitForLoadState('networkidle').catch(() => undefined);
  }

  tabByName(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  async openTab(name: 'Hồ sơ' | 'Thẩm định' | 'Năng lực' | 'Lịch sử hỗ trợ' | 'HĐ tư vấn' | 'Đánh giá'): Promise<void> {
    const tab = this.tabByName(name);
    await tab.click();
  }

  nangLuc(): NangLucTab {
    return new NangLucTab(this.page);
  }

  async getStatusText(): Promise<string> {
    return (await this.statusBadge.innerText()).trim();
  }
}
