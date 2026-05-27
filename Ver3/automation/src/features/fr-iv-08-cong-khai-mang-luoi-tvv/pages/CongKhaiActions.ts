import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Helper POM cho FR-IV-08 — Công khai mạng lưới TVV (UC46).
 *
 * Dùng chung cho 2 điểm entry:
 *   - SCR-IV-01 /chuyen-gia-tvv/danh-sach  → batch action trong action bar (tab "Đang hoạt động")
 *   - SCR-IV-03 /chuyen-gia-tvv/{uuid}     → single action button trong header
 *
 * KHÔNG tự navigate — caller phải đặt page ở đúng màn trước khi gọi method ở đây.
 */
export class CongKhaiActions extends BasePage {
  // ---- Single (SCR-IV-03 header) ----
  readonly btnCongKhaiSingle: Locator;
  readonly btnHuyCongKhaiSingle: Locator;

  // ---- Batch (SCR-IV-01 action bar / bulk menu) ----
  readonly btnCongKhaiBatch: Locator;
  readonly btnHuyCongKhaiBatch: Locator;

  // ---- Table controls ----
  readonly selectAllCheckbox: Locator;
  readonly rowCheckboxes: Locator;

  // ---- Modal confirm ----
  readonly confirmModal: Locator;
  readonly confirmOkBtn: Locator;
  readonly confirmCancelBtn: Locator;

  // ---- Header badge công khai ----
  readonly headerCongKhaiBadge: Locator;

  constructor(page: Page) {
    super(page);

    // Single action — trong header SCR-IV-03. Antd button wraps <span>text</span>.
    this.btnCongKhaiSingle = page
      .getByRole('button', { name: /^Công khai(\s+lên\s+Cổng\s+PLQG)?$/i })
      .first();
    this.btnHuyCongKhaiSingle = page.getByRole('button', { name: /^(Huỷ|Hủy) công khai$/i }).first();

    // Batch action — action bar hoặc bulk menu (nhiều app dùng dropdown "Hành động hàng loạt")
    this.btnCongKhaiBatch = page
      .locator('button, [role="button"], a')
      .filter({ hasText: /Công khai.*(Cổng|hàng loạt|chọn)|Công khai$/i })
      .first();
    this.btnHuyCongKhaiBatch = page
      .locator('button, [role="button"], a')
      .filter({ hasText: /(Huỷ|Hủy)\s*công khai.*(hàng loạt|chọn)|^(Huỷ|Hủy)\s*công khai$/i })
      .first();

    // Checkboxes
    this.selectAllCheckbox = page.locator('.ant-table-thead input[type="checkbox"]').first();
    this.rowCheckboxes = page.locator('.ant-table-tbody tr input[type="checkbox"]');

    // Modal (ant-modal or ant-popover confirm)
    this.confirmModal = page.locator('.ant-modal-root .ant-modal, .ant-popover-content .ant-popconfirm').first();
    this.confirmOkBtn = page.locator('.ant-modal-footer .ant-btn-primary, .ant-popover-buttons .ant-btn-primary').first();
    this.confirmCancelBtn = page.locator('.ant-modal-footer .ant-btn:not(.ant-btn-primary), .ant-popover-buttons .ant-btn:not(.ant-btn-primary)').first();

    // Badge on header card
    this.headerCongKhaiBadge = page
      .locator('.ant-tag, .badge')
      .filter({ hasText: /Đã công khai|Công khai/i })
      .first();
  }

  async isCongKhaiVisible(): Promise<boolean> {
    return (await this.btnCongKhaiSingle.count()) > 0 && (await this.btnCongKhaiSingle.first().isVisible().catch(() => false));
  }

  async isHuyCongKhaiVisible(): Promise<boolean> {
    return (await this.btnHuyCongKhaiSingle.count()) > 0 && (await this.btnHuyCongKhaiSingle.first().isVisible().catch(() => false));
  }

  /** Click nút Công khai single + confirm. */
  async publishSingle(): Promise<void> {
    await this.btnCongKhaiSingle.click();
    await this.confirmAndWait();
  }

  async unpublishSingle(): Promise<void> {
    await this.btnHuyCongKhaiSingle.click();
    await this.confirmAndWait();
  }

  /** Click Công khai single + cancel confirm modal. */
  async publishSingleThenCancel(): Promise<void> {
    await this.btnCongKhaiSingle.click();
    await expect(this.confirmModal).toBeVisible({ timeout: 5000 });
    await this.confirmCancelBtn.click();
  }

  private async confirmAndWait(): Promise<void> {
    // Wait confirm modal
    await this.confirmModal.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    if (await this.confirmOkBtn.count()) {
      await this.confirmOkBtn.click();
    }
    await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  }

  async selectRowByIndex(rowIdx: number): Promise<void> {
    await this.rowCheckboxes.nth(rowIdx).check().catch(async () => {
      await this.rowCheckboxes.nth(rowIdx).click();
    });
  }

  async selectAllVisibleRows(): Promise<void> {
    await this.selectAllCheckbox.click();
  }

  async selectedCount(): Promise<number> {
    return this.page
      .locator('.ant-table-tbody tr input[type="checkbox"]:checked')
      .count();
  }

  async getToastTexts(): Promise<string[]> {
    await this.toasts.first().waitFor({ state: 'visible', timeout: 8_000 }).catch(() => {});
    return this.toasts.allInnerTexts();
  }

  async expectToastMatches(re: RegExp): Promise<void> {
    await expect(this.toasts.first()).toBeVisible({ timeout: 8_000 });
    const texts = await this.toasts.allInnerTexts();
    const joined = texts.join(' | ');
    expect(joined, `Toast texts: ${joined}`).toMatch(re);
  }
}
