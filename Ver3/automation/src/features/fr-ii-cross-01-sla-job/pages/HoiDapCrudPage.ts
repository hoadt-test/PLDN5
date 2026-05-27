import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

export interface CreateHoiDapPayload {
  noiDung: string;
  linhVuc?: string;
  kenh?: 'DVC' | 'Cổng PLQG' | 'Trực tiếp' | 'Hệ thống khác';
}

export class HoiDapCrudPage extends BasePage {
  readonly listUrl = '/hoi-dap';

  readonly navMenuHoiDap: Locator;
  readonly addNewButton: Locator;
  readonly createFormPanel: Locator;
  readonly tieuDeInput: Locator;
  readonly noiDungTextarea: Locator;
  readonly linhVucSelect: Locator;
  readonly kenhSelect: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  readonly tiepNhanButton: Locator;
  readonly capNhatThoiHanButton: Locator;
  readonly deadlineModal: Locator;
  readonly deadlineDateInput: Locator;
  readonly deadlineReasonInput: Locator;
  readonly deadlineSaveButton: Locator;

  readonly rejectButton: Locator;
  readonly rejectModal: Locator;
  readonly rejectReasonInput: Locator;
  readonly rejectConfirmButton: Locator;

  readonly statusBadge: Locator;
  readonly slaBadge: Locator;
  readonly slaValueInCommonFields: Locator;

  constructor(page: Page) {
    super(page);
    this.navMenuHoiDap = page.locator('button.nav-item:has-text("Quản lý hỏi đáp")');
    this.addNewButton = page.locator('.ant-pro-table-list-toolbar button.ant-btn-primary', { hasText: /Thêm mới/i }).first();
    this.createFormPanel = page.locator('.ant-collapse-item-active', { has: page.locator('#noiDung') });
    this.tieuDeInput = page.locator('#tieuDe');
    this.noiDungTextarea = page.locator('#noiDung');
    this.linhVucSelect = page.locator('.ant-drawer .ant-select').nth(0);
    this.kenhSelect = page.locator('.ant-drawer .ant-select').nth(1);
    this.saveButton = page.getByRole('button', { name: /^Lưu$/ }).last();
    this.cancelButton = page.getByRole('button', { name: /^Hủy$/i }).last();

    this.tiepNhanButton = page.getByRole('button', { name: /^Tiếp nhận$/ });
    this.capNhatThoiHanButton = page.getByRole('button', { name: /Cập nhật thời hạn/i });
    this.deadlineModal = page.locator('.ant-modal-content').filter({
      has: page.locator('.ant-modal-title', { hasText: /Cập nhật thời hạn/i }),
    });
    this.deadlineDateInput = this.deadlineModal.locator('input[placeholder*="ngày" i], .ant-picker-input input').first();
    this.deadlineReasonInput = this.deadlineModal.locator('textarea, input[placeholder*="lý do" i]').first();
    this.deadlineSaveButton = this.deadlineModal.getByRole('button', { name: /Lưu|Cập nhật|Xác nhận/i }).last();

    this.rejectButton = page.getByRole('button', { name: /^Từ chối$/ });
    this.rejectModal = page.locator('.ant-modal-content').filter({
      has: page.locator('.ant-modal-title, .ant-modal-header', { hasText: /Từ chối/i }),
    });
    this.rejectReasonInput = this.rejectModal.locator('textarea, input[placeholder*="lý do" i]').first();
    this.rejectConfirmButton = this.rejectModal.getByRole('button', { name: /Xác nhận|Đồng ý|^Từ chối$/i }).last();

    this.statusBadge = page.locator('.ant-badge-status, .ant-tag').first();
    this.slaBadge = page.locator('header .ant-tag, [class*="sla"] .ant-tag').first();
    this.slaValueInCommonFields = page.locator('.ant-collapse-content')
      .filter({ hasText: /thông tin xử lý|common approval|tiếp nhận/i })
      .locator('text=/deadline|thời hạn|SLA/i').first();
  }

  async openListViaMenu(): Promise<void> {
    await this.navMenuHoiDap.click();
    await this.page.waitForURL(/\/hoi-dap/, { timeout: 15_000 });
    await expect(this.addNewButton).toBeVisible({ timeout: 15_000 });
  }

  async openAddNewForm(): Promise<void> {
    await this.addNewButton.click();
    await expect(this.noiDungTextarea).toBeVisible({ timeout: 10_000 });
    await expect(this.linhVucSelect).toBeVisible({ timeout: 10_000 });
    await expect(this.kenhSelect).toBeVisible({ timeout: 10_000 });
  }

  private async pickSelectOption(select: Locator, match?: string): Promise<void> {
    await select.scrollIntoViewIfNeeded();
    await select.click({ force: true });
    const dropdown = this.page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden)').last();
    await dropdown.waitFor({ state: 'visible', timeout: 5000 });
    const option = match
      ? dropdown.locator('.ant-select-item-option', { hasText: new RegExp(match, 'i') }).first()
      : dropdown.locator('.ant-select-item-option:not(.ant-select-item-option-disabled)').first();
    await option.click();
  }

  async fillCreateForm(payload: CreateHoiDapPayload & { tieuDe?: string }): Promise<void> {
    if (payload.tieuDe) {
      await this.tieuDeInput.fill(payload.tieuDe);
    }
    await this.noiDungTextarea.fill(payload.noiDung);
    await this.pickSelectOption(this.linhVucSelect, payload.linhVuc);
    await this.pickSelectOption(this.kenhSelect, payload.kenh);
  }

  async submitCreateForm(): Promise<void> {
    await this.saveButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async createHoiDap(payload: CreateHoiDapPayload & { tieuDe?: string }): Promise<void> {
    await this.openAddNewForm();
    await this.fillCreateForm(payload);
    await this.submitCreateForm();
  }

  async openFirstRowDetail(): Promise<string | null> {
    const firstLink = this.page.locator('.ant-table-tbody a[href*="/hoi-dap/"]').first();
    if (!(await firstLink.count())) return null;
    const href = await firstLink.getAttribute('href');
    await firstLink.click();
    await this.page.waitForLoadState('networkidle');
    return href;
  }

  async openRowByKeyword(keyword: string): Promise<string | null> {
    const row = this.page.locator('.ant-table-tbody tr', { hasText: keyword }).first();
    const link = row.locator('a[href*="/hoi-dap/"]').first();
    if (!(await link.count())) return null;
    const href = await link.getAttribute('href');
    await link.click();
    await this.page.waitForLoadState('networkidle');
    return href;
  }

  async clickTiepNhan(): Promise<void> {
    await this.tiepNhanButton.click();
    const confirmBtn = this.page.getByRole('button', { name: /Xác nhận|Đồng ý|OK/i }).last();
    if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
      await confirmBtn.click();
    }
    await this.page.waitForLoadState('networkidle');
  }

  async openRejectModal(): Promise<void> {
    await this.rejectButton.click();
    await expect(this.rejectModal).toBeVisible({ timeout: 10_000 });
  }

  async fillRejectReason(text: string): Promise<void> {
    await this.rejectReasonInput.fill(text);
  }

  async confirmReject(): Promise<void> {
    await this.rejectConfirmButton.click();
  }

  async getToastText(): Promise<string> {
    const toast = this.page.locator('.ant-message, .ant-notification-notice, [role="alert"]').first();
    if (!(await toast.count())) return '';
    return ((await toast.innerText().catch(() => '')) || '').trim();
  }

  async getStatusText(): Promise<string> {
    return ((await this.statusBadge.innerText().catch(() => '')) || '').trim();
  }
}
