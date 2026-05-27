import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * Page Object for SCR-II-02 — Chi tiết Hỏi đáp, focused on the FR-II-03
 * "Tiếp nhận" action. The same screen is used by FR-II-04 (Quản lý xử lý);
 * we keep an FR-local POM to avoid coupling FR-III-03's contract to FR-II-04's
 * already-loaded button surface.
 *
 * Recon (canbo_tinh + HD HD-20260419-005, state=MOI) confirmed:
 *   • Heading regex: /Chi tiết Hỏi đáp #HD-/i
 *   • Action-bar buttons (state=MOI): [Quay lại], [Tiếp nhận] primary, [Sửa] primary
 *   • Stepper labels: ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ duyệt', 'Đã duyệt', 'Công khai/HT']
 *   • SLA badge: ".ant-tag" (e.g. "Còn 12 ngày LV")
 *   • No inline ghi_chu_tiep_nhan textarea on detail surface — Q1 ambiguity confirmed:
 *     either field absent in MVP or shown only inside a confirm modal.
 */
export class HoiDapTiepNhanPage extends BasePage {
  readonly heading: Locator;
  readonly backButton: Locator;
  readonly tiepNhanButton: Locator;
  readonly suaButton: Locator;
  readonly phanCongButton: Locator;
  readonly soanPhanHoiButton: Locator;
  readonly capNhatThoiHanButton: Locator;
  readonly stepperTitles: Locator;
  readonly statusBadge: Locator;
  readonly slaBadge: Locator;
  readonly toastSuccess: Locator;
  readonly toastError: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.locator('h1, h2, h3, h4, h5').filter({ hasText: /Chi tiết Hỏi đáp/i }).first();
    this.backButton = page.getByRole('button', { name: /Quay lại/i });
    this.tiepNhanButton = page.locator('button').filter({ hasText: /^Tiếp nhận$/i }).first();
    this.suaButton = page.getByRole('button', { name: /^Sửa$/ });
    this.phanCongButton = page.getByRole('button', { name: /^Phân công$/ });
    this.soanPhanHoiButton = page.getByRole('button', { name: /Soạn phản hồi/i });
    this.capNhatThoiHanButton = page.getByRole('button', { name: /Cập nhật thời hạn/i });
    this.stepperTitles = page.locator('.ant-steps-item-title');
    this.statusBadge = page
      .locator('h1, h2, h3')
      .filter({ hasText: /Chi tiết Hỏi đáp/i })
      .first()
      .locator('xpath=following-sibling::*//span[contains(@class,"ant-tag")] | xpath=following::span[contains(@class,"ant-tag")][1]');
    this.slaBadge = page.locator('.ant-tag').filter({ hasText: /ngày|hết hạn|quá hạn/i }).first();
    this.toastSuccess = page.locator('.ant-message-success, .ant-notification-notice-success');
    this.toastError = page.locator('.ant-message-error, .ant-notification-notice-error');
  }

  async gotoByUuid(uuid: string): Promise<void> {
    await this.page.goto(`/hoi-dap/${uuid}`);
    await this.page.waitForLoadState('networkidle');
  }

  async waitForLoaded(timeout = 25_000): Promise<void> {
    // Either the URL is a detail UUID OR the heading text is present.
    await this.page.waitForFunction(
      () => {
        const onDetail = /\/hoi-dap\/[0-9a-f-]{20,}/i.test(location.pathname);
        const headingHit = !!Array.from(document.querySelectorAll('h1, h2, h3, h4, h5')).find((el) =>
          /Chi tiết Hỏi đáp/i.test((el as HTMLElement).innerText || '')
        );
        return onDetail && headingHit;
      },
      { timeout }
    );
  }

  async getHeadingText(): Promise<string> {
    return (await this.heading.innerText()).trim();
  }

  async getMaHoiDap(): Promise<string> {
    const t = await this.getHeadingText();
    const m = t.match(/HD-\d{8}-\d+/);
    return m ? m[0] : '';
  }

  async getStepperTitles(): Promise<string[]> {
    return (await this.stepperTitles.allInnerTexts()).map((s) => s.trim()).filter(Boolean);
  }

  async getActiveStepTitle(): Promise<string> {
    const active = this.page
      .locator('.ant-steps-item-process .ant-steps-item-title, .ant-steps-item-active .ant-steps-item-title')
      .first();
    return ((await active.innerText().catch(() => '')) || '').trim();
  }

  /**
   * Status badge is a sibling element of the heading inside the page-header
   * row. It is NOT an `.ant-tag` in this app — it's a styled <span>/<div>
   * with one of the allowed status texts. We resolve it by walking siblings
   * of the heading and finding the first node whose text matches.
   *
   * Stepper labels (.ant-steps-item) also contain status texts but are
   * excluded by ancestry check.
   */
  async getStatusTagText(): Promise<string> {
    const allowedStatuses = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ phê duyệt', 'Đã duyệt', 'Công khai', 'Hoàn thành', 'Hủy'];
    return this.page.evaluate((statuses) => {
      const heading = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5')).find((el) =>
        /Chi tiết Hỏi đáp/i.test((el as HTMLElement).innerText || '')
      );
      if (!heading) return '';

      const isStepperOrNav = (el: Element) =>
        !!el.closest('.ant-steps, [class*="stepper"], nav, .ant-breadcrumb');

      // Walk forward through siblings of heading and their descendants
      const headerRow = heading.parentElement;
      if (!headerRow) return '';
      const candidates = Array.from(headerRow.querySelectorAll('*')) as HTMLElement[];
      for (const el of candidates) {
        if (isStepperOrNav(el)) continue;
        const txt = (el.innerText || '').trim();
        if (statuses.includes(txt)) return txt;
      }
      // Fallback: walk one level up
      const grand = headerRow.parentElement;
      if (grand) {
        const more = Array.from(grand.querySelectorAll('*')) as HTMLElement[];
        for (const el of more) {
          if (isStepperOrNav(el)) continue;
          const txt = (el.innerText || '').trim();
          if (statuses.includes(txt)) return txt;
        }
      }
      return '';
    }, allowedStatuses);
  }

  async isTiepNhanVisible(timeout = 3000): Promise<boolean> {
    // Two checks to be robust against locator variants:
    //   a) primary `button` filter set up in the constructor
    //   b) DOM-evaluate scan for any visible button whose normalized text === "Tiếp nhận"
    const a = await this.tiepNhanButton.isVisible({ timeout }).catch(() => false);
    if (a) return true;
    return this.page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('button')) as HTMLElement[];
      return btns.some(
        (b) => b.offsetParent !== null && /^Tiếp nhận$/i.test((b.innerText || '').trim())
      );
    });
  }

  async isPhanCongVisible(timeout = 3000): Promise<boolean> {
    return this.phanCongButton.isVisible({ timeout }).catch(() => false);
  }

  /**
   * Click "Tiếp nhận" button. Detail-page action may either:
   *   (a) submit immediately (1-click) and show a success toast, or
   *   (b) open an AntD confirm modal (popconfirm/Modal.confirm) — we auto-confirm.
   *
   * The method does NOT assert success — caller asserts post-state to keep
   * Rule SF expectations local to each test.
   */
  async clickTiepNhan(opts: { ghiChu?: string } = {}): Promise<void> {
    await this.tiepNhanButton.click();
    // Wait briefly for either a modal/popconfirm or an immediate toast
    await this.page.waitForTimeout(800);
    const modal = this.page.locator('.ant-modal:visible, .ant-popover:visible').first();
    if (await modal.count()) {
      // If a textarea exists inside (ghi chú field), fill it
      const ta = modal.locator('textarea').first();
      if (opts.ghiChu !== undefined && (await ta.count())) {
        await ta.fill(opts.ghiChu);
      }
      // Click confirm button — supports OK / Đồng ý / Xác nhận / Tiếp nhận
      const confirmBtn = modal
        .locator('button')
        .filter({ hasText: /^(OK|Đồng ý|Xác nhận|Tiếp nhận|Có)$/i })
        .first();
      if (await confirmBtn.count()) {
        await confirmBtn.click();
      }
    }
    await this.page.waitForLoadState('networkidle');
  }

  async getToastTextsFiltered(): Promise<{ success: string[]; error: string[] }> {
    const success = await this.toastSuccess.allInnerTexts().catch(() => [] as string[]);
    const error = await this.toastError.allInnerTexts().catch(() => [] as string[]);
    return { success: success.map((s) => s.trim()), error: error.map((s) => s.trim()) };
  }
}

/** Stepper labels we expect on SCR-II-02 — captured from real DOM during recon. */
export const STEPPER_LABELS = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ duyệt', 'Đã duyệt', 'Công khai/HT'];

/** Status text variants the app currently uses. Mirrors SM-HOIDAP. */
export const STATUS_LABELS = {
  MOI: 'Mới',
  TIEP_NHAN: 'Tiếp nhận',
  DANG_XU_LY: 'Đang xử lý',
  CHO_PHE_DUYET: 'Chờ phê duyệt',
  DA_DUYET: 'Đã duyệt',
  CONG_KHAI: 'Công khai',
  HOAN_THANH: 'Hoàn thành',
  HUY: 'Hủy',
} as const;
