import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export type TabLabel = 'Tất cả' | 'Mới' | 'Đang xử lý' | 'Chờ phê duyệt' | 'Đã duyệt' | 'Công khai' | 'Hoàn thành';

export interface RowSummary {
  maHd: string;
  trangThai: string;
  detailHref: string | null;
}

export class QuanLyHoiDapListPage extends BasePage {
  readonly url = '/hoi-dap';
  readonly navButton: Locator;
  readonly heading: Locator;
  readonly tablist: Locator;
  readonly reloadButton: Locator;
  readonly selectAllCheckbox: Locator;
  readonly tableRows: Locator;
  readonly emptyPlaceholder: Locator;

  constructor(page: Page) {
    super(page);
    this.navButton = page.getByRole('button', { name: 'Quản lý hỏi đáp pháp lý' });
    this.heading = page.getByRole('heading', { name: 'Quản lý hỏi đáp' });
    this.tablist = page.getByRole('tablist');
    this.reloadButton = page.getByRole('button', { name: /Làm mới/i });
    this.selectAllCheckbox = page.getByRole('checkbox', { name: /Select all/i });
    this.tableRows = page.locator(
      '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
    );
    this.emptyPlaceholder = page.locator('.ant-table-placeholder');
  }

  async gotoViaMenu(): Promise<void> {
    const currentUrl = this.page.url();
    if (!/\/hoi-dap(\?|$)/.test(currentUrl)) {
      await this.navButton.waitFor({ state: 'visible', timeout: 30_000 });
      await this.navButton.click();
      await this.page.waitForURL(/\/hoi-dap/, { timeout: 30_000 });
    }
    await this.waitListReady();
  }

  async waitListReady(): Promise<void> {
    await expect(this.tablist).toBeVisible({ timeout: 30_000 });
    await this.page
      .waitForFunction(() => !document.querySelector('.ant-spin-spinning'), { timeout: 15_000 })
      .catch(() => {});
  }

  async selectTab(label: TabLabel): Promise<void> {
    const tabSlug: Record<TabLabel, string> = {
      'Tất cả': 'tat-ca',
      'Mới': 'moi',
      'Đang xử lý': 'dang-xu-ly',
      'Chờ phê duyệt': 'cho-phe-duyet',
      'Đã duyệt': 'da-duyet',
      'Công khai': 'cong-khai',
      'Hoàn thành': 'hoan-thanh',
    };
    const slug = tabSlug[label];
    const currentUrl = this.page.url();
    const isAlreadyOnTab =
      currentUrl.includes(`tab=${slug}`) ||
      (slug === 'tat-ca' && /\/hoi-dap(\?|$)/.test(currentUrl) && !/tab=/.test(currentUrl));
    if (isAlreadyOnTab) {
      await this.waitListReady();
      return;
    }
    const tab = this.page.getByRole('tab', { name: new RegExp(`^${label}$`, 'i') }).first();
    await tab.waitFor({ state: 'visible', timeout: 15_000 });
    await tab.click();
    // Wait URL contains tab slug (hoặc app không đổi URL cho Tất cả — soft)
    if (slug === 'tat-ca') {
      await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    } else {
      await this.page.waitForURL(new RegExp(`tab=${slug}`), { timeout: 20_000 });
      await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    }
    // Wait until tab becomes [active] selected
    await this.page.waitForFunction(
      (labelText: string) => {
        const activeTab = document.querySelector('[role="tab"][aria-selected="true"]');
        return activeTab?.textContent?.trim() === labelText;
      },
      label,
      { timeout: 10_000 }
    ).catch(() => {});
    await this.waitListReady();
    // Wait for table to reflect tab: either placeholder (empty) or rows có trạng thái khớp label
    if (label !== 'Tất cả') {
      await this.page.waitForFunction(
        (statusLabel: string) => {
          const spin = document.querySelector('.ant-spin-spinning');
          if (spin) return false;
          const placeholder = document.querySelector('.ant-table-placeholder');
          if (placeholder) return true; // tab empty
          const rows = Array.from(
            document.querySelectorAll(
              '.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)'
            )
          );
          if (rows.length === 0) return false;
          const firstRow = (rows[0] as HTMLElement).innerText || '';
          return firstRow.includes(statusLabel);
        },
        label,
        { timeout: 20_000 }
      ).catch(() => {});
    }
  }

  async getActiveTab(): Promise<string> {
    return (await this.page.getByRole('tab', { selected: true }).innerText()).trim();
  }

  async getRows(): Promise<RowSummary[]> {
    return this.page.evaluate(() => {
      const headerCells = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const idxMa = headerCells.findIndex((h) => /Mã HD/i.test(h.innerText || ''));
      const idxTt = headerCells.findIndex((h) => /Trạng thái/i.test(h.innerText || ''));
      const rows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      return rows.map((tr) => {
        const tds = Array.from(tr.querySelectorAll('td')) as HTMLElement[];
        const offset = tds.length - headerCells.length;
        const link = tr.querySelector('a[href*="/hoi-dap/"]') as HTMLAnchorElement | null;
        return {
          maHd: idxMa >= 0 ? (tds[idxMa + offset]?.innerText || '').trim() : '',
          trangThai: idxTt >= 0 ? (tds[idxTt + offset]?.innerText || '').trim() : '',
          detailHref: link ? link.getAttribute('href') : null,
        };
      });
    });
  }

  async isEmpty(): Promise<boolean> {
    return (await this.tableRows.count()) === 0;
  }

  async tickRowByMaHd(maHd: string): Promise<void> {
    const row = this.page
      .locator('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)', {
        hasText: maHd,
      })
      .first();
    await row.locator('input[type="checkbox"]').first().check();
  }

  async tickFirstNRows(n: number): Promise<string[]> {
    const picked: string[] = [];
    const rows = await this.getRows();
    const take = rows.slice(0, n);
    for (const r of take) {
      if (r.maHd) {
        await this.tickRowByMaHd(r.maHd);
        picked.push(r.maHd);
      }
    }
    return picked;
  }

  async tickSelectAll(): Promise<void> {
    const cb = this.selectAllCheckbox.first();
    const disabled = await cb.isDisabled().catch(() => true);
    if (disabled) {
      throw new Error('Select-all checkbox disabled (tab có thể empty)');
    }
    await cb.check();
  }

  async isSelectAllDisabled(): Promise<boolean> {
    return this.selectAllCheckbox.first().isDisabled().catch(() => true);
  }

  async getSelectedCount(): Promise<number> {
    return this.page.evaluate(() => {
      const label = Array.from(document.querySelectorAll('body *')).find(
        (el) => /Đã chọn\s+\d+\s+hồ sơ/i.test((el as HTMLElement).innerText || '')
      ) as HTMLElement | null;
      if (!label) return 0;
      const m = (label.innerText || '').match(/Đã chọn\s+(\d+)\s+hồ sơ/i);
      return m ? parseInt(m[1], 10) : 0;
    });
  }

  async openBatchApproveButton(): Promise<Locator> {
    return this.page.getByRole('button', { name: /Phê duyệt hàng loạt/i });
  }

  async openBatchPublishButton(): Promise<Locator> {
    return this.page.getByRole('button', { name: /Công khai hàng loạt/i });
  }

  async clickEyeByMaHd(maHd: string): Promise<void> {
    const row = this.page.locator('.ant-table-tbody tr', { hasText: maHd }).first();
    const eye = row.locator('button', { has: this.page.locator('[aria-label="eye"]') }).first();
    const link = row.locator('a[href*="/hoi-dap/"]').first();
    if (await eye.count() > 0 && await eye.isVisible().catch(() => false)) {
      await eye.click();
    } else {
      await link.click();
    }
    await this.page.waitForURL(/\/hoi-dap\/[0-9a-f-]{8,}/, { timeout: 30_000 });
  }

  async searchKeyword(kw: string): Promise<void> {
    const input = this.page.getByPlaceholder(/từ khóa tìm kiếm/i);
    await input.fill(kw);
    await this.page.getByRole('button', { name: /^search Tìm kiếm$|^Tìm kiếm$/i }).click();
    await this.waitListReady();
  }

  async clearFilters(): Promise<void> {
    await this.page.getByRole('button', { name: /Xóa bộ lọc/i }).click();
    await this.waitListReady();
  }
}
