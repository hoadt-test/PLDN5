import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export const TAB_MAU_PHAN_HOI_URL_CANDIDATES = [
  '/quan-tri/cau-hinh?tab=mau-phan-hoi',
  '/quan-tri-he-thong/cau-hinh?tab=mau-phan-hoi',
  '/quan-tri/mau-phan-hoi',
  '/cau-hinh/mau-phan-hoi',
];

export const EXPECTED_TABLE_COLUMNS = [
  /tên mẫu/i,
  /lĩnh vực/i,
  /loại|trạng thái/i,
  /(SL sử dụng|lần sử dụng|số lần)/i,
  /hành động|thao tác/i,
];

export interface MauRow {
  tenMau: string;
  linhVuc: string;
  loai: string;
  trangThai: string;
  soLanSuDung: number | null;
  raw: string;
}

export class MauPhanHoiConfigPage extends BasePage {
  readonly pageHeading: Locator;
  readonly addButton: Locator;
  readonly searchInput: Locator;
  readonly linhVucFilter: Locator;
  readonly trangThaiFilter: Locator;
  readonly searchSubmit: Locator;
  readonly table: Locator;
  readonly tableRows: Locator;
  readonly emptyState: Locator;
  readonly pageSizeSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1, h2, h3').filter({ hasText: /mẫu phản hồi|mẫu câu hỏi/i }).first();
    this.addButton = page.getByRole('button', { name: /(\+\s*)?thêm\s+mẫu/i });
    this.searchInput = page
      .locator('input[placeholder*="tìm" i], input[placeholder*="search" i], .ant-input[type="text"]')
      .first();
    this.linhVucFilter = page.locator('.ant-select').filter({ hasText: /lĩnh vực/i }).first();
    this.trangThaiFilter = page.locator('.ant-select').filter({ hasText: /trạng thái/i }).first();
    this.searchSubmit = page.getByRole('button', { name: /^tìm kiếm$/i });
    this.table = page.locator('.ant-table, table').first();
    this.tableRows = page.locator('.ant-table-tbody > tr, tbody > tr');
    this.emptyState = page.locator('.ant-empty, [class*="empty"]').filter({
      hasText: /không có|không tìm thấy|trống/i,
    });
    this.pageSizeSelect = page.locator('.ant-pagination-options .ant-select').first();
  }

  async tryGoto(): Promise<{ ok: boolean; url: string; reason?: string }> {
    for (const url of TAB_MAU_PHAN_HOI_URL_CANDIDATES) {
      await this.page.goto(url, { waitUntil: 'domcontentloaded' }).catch(() => {});
      await this.page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
      const final = this.page.url();
      if (/\/login|\/403|\/404/.test(final)) continue;
      const headingVisible = await this.pageHeading.isVisible({ timeout: 3000 }).catch(() => false);
      if (headingVisible) return { ok: true, url: final };
    }
    return { ok: false, url: this.page.url(), reason: 'Không tìm thấy màn hình Mẫu phản hồi qua các URL được SRS quy định' };
  }

  async assertLoaded(): Promise<void> {
    await expect(this.pageHeading, 'Page heading "Mẫu phản hồi" phải hiển thị').toBeVisible({ timeout: 10_000 });
  }

  async getRowCount(): Promise<number> {
    if (!(await this.table.isVisible({ timeout: 3000 }).catch(() => false))) return 0;
    return this.tableRows.count();
  }

  async getColumnHeaders(): Promise<string[]> {
    const heads = this.page.locator('.ant-table-thead th, thead th');
    const texts = await heads.allInnerTexts().catch(() => []);
    return texts.map((t) => t.trim()).filter(Boolean);
  }

  async searchByKeyword(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    if (await this.searchSubmit.isVisible({ timeout: 1000 }).catch(() => false)) {
      await this.searchSubmit.click();
    } else {
      await this.searchInput.press('Enter');
    }
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async readRows(): Promise<MauRow[]> {
    const count = await this.tableRows.count();
    const rows: MauRow[] = [];
    for (let i = 0; i < count; i++) {
      const cells = await this.tableRows.nth(i).locator('td').allInnerTexts();
      if (!cells || cells.length === 0) continue;
      rows.push({
        tenMau: (cells[1] ?? cells[0] ?? '').trim(),
        linhVuc: (cells[2] ?? '').trim(),
        loai: (cells[3] ?? '').trim(),
        trangThai: (cells[4] ?? '').trim(),
        soLanSuDung: Number.parseInt((cells[5] ?? '').replace(/\D+/g, ''), 10) || null,
        raw: cells.join(' | '),
      });
    }
    return rows;
  }

  async clickAddNew(): Promise<void> {
    await expect(this.addButton).toBeVisible({ timeout: 5000 });
    await this.addButton.click();
  }

  async findRowByTenMau(tenMau: string): Promise<Locator | null> {
    const row = this.tableRows.filter({ hasText: tenMau }).first();
    if (await row.isVisible({ timeout: 3000 }).catch(() => false)) return row;
    return null;
  }

  async clickEditOn(row: Locator): Promise<void> {
    const btn = row
      .locator('button, a')
      .filter({ hasText: /sửa|chỉnh sửa|edit/i })
      .first();
    await btn.click();
  }

  async clickDeleteOn(row: Locator): Promise<void> {
    const btn = row
      .locator('button, a')
      .filter({ hasText: /xóa|xoá|delete/i })
      .first();
    await btn.click();
  }

  async confirmDialogOk(): Promise<void> {
    const dialog = this.page.locator('.ant-modal, .ant-popover, [role="dialog"]').last();
    const btn = dialog.locator('button').filter({ hasText: /xác nhận|đồng ý|xóa|ok/i }).first();
    await btn.click();
  }

  async confirmDialogCancel(): Promise<void> {
    const dialog = this.page.locator('.ant-modal, .ant-popover, [role="dialog"]').last();
    const btn = dialog.locator('button').filter({ hasText: /hủy|huỷ|cancel/i }).first();
    await btn.click();
  }
}
