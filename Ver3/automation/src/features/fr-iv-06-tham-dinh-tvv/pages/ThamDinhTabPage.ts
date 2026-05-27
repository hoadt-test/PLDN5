import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../../../shared/pages/BasePage';

/**
 * SCR-IV-03 — Tab "Thẩm định" (FR-IV-06).
 *
 * App thực tế (sau DOM recon 2026-04-21):
 * - Nhóm 1: radio "Đạt" / "Không đạt" (KHÔNG có 4 checkbox bằng cấp như SRS)
 * - Nhóm 2: input điểm 0-10 (KHÔNG phải 0-100 như SRS) + textarea nhận xét (maxlength 500)
 * - Nhóm 3: checkbox "N/A — TVV mới..." + input điểm 0-10 + textarea
 * - Nhóm 4: checkbox "Có tham gia mạng lưới..." + textarea nhận xét
 * - Kết luận: radio ĐẠT / KHÔNG ĐẠT / YÊU CẦU BỔ SUNG
 * - Actions: Hủy, Lưu nháp, Gửi KQ, Trình duyệt (disabled mặc định)
 */
export class ThamDinhTabPage extends BasePage {
  readonly tabThamDinh: Locator;
  readonly activePane: Locator;

  // Nhóm 1 — Pháp lý
  readonly nhom1RadioDat: Locator;
  readonly nhom1RadioKhongDat: Locator;

  // Nhóm 2 — Năng lực chuyên môn (điểm 0-10)
  readonly nhom2NhanXet: Locator;

  // Nhóm 3 — Hiệu quả & Uy tín
  readonly nhom3NaCheckbox: Locator;
  readonly nhom3NhanXet: Locator;

  // Nhóm 4 — Mạng lưới
  readonly nhom4CoCheckbox: Locator;
  readonly nhom4NhanXet: Locator;

  // Kết luận
  readonly radioDat: Locator;
  readonly radioKhongDat: Locator;
  readonly radioYeuCauBoSung: Locator;

  // Actions
  readonly btnHuy: Locator;
  readonly btnLuuNhap: Locator;
  readonly btnGuiKq: Locator;
  readonly btnTrinhDuyet: Locator;

  constructor(page: Page) {
    super(page);
    this.tabThamDinh = page.locator('.ant-tabs-tab').filter({ hasText: /Thẩm định/i }).first();
    this.activePane = page.locator('.ant-tabs-tabpane-active').first();

    // Nhóm 1: radio (value="DAT" / "KHONG_DAT")
    this.nhom1RadioDat = this.activePane.locator('.ant-radio-wrapper').filter({ hasText: /^Đạt$/ }).first();
    this.nhom1RadioKhongDat = this.activePane.locator('.ant-radio-wrapper').filter({ hasText: /Không đạt/i }).first();

    // Textarea với id đặc thù (từ recon: nhom2NhanXet)
    this.nhom2NhanXet = this.activePane.locator('#nhom2NhanXet');

    // Nhóm 3
    this.nhom3NaCheckbox = this.activePane.locator('.ant-checkbox-wrapper').filter({ hasText: /N\/A.*TVV mới/i }).first();
    this.nhom3NhanXet = this.activePane.locator('#nhom3NhanXet');

    // Nhóm 4
    this.nhom4CoCheckbox = this.activePane.locator('.ant-checkbox-wrapper').filter({ hasText: /Có tham gia mạng lưới/i }).first();
    this.nhom4NhanXet = this.activePane.locator('#nhom4NhanXet');

    // Kết luận: 3 radio UPPERCASE
    this.radioDat = this.activePane.locator('.ant-radio-wrapper').filter({ hasText: /^ĐẠT$/ }).first();
    this.radioKhongDat = this.activePane.locator('.ant-radio-wrapper').filter({ hasText: /^KHÔNG ĐẠT$/ }).first();
    this.radioYeuCauBoSung = this.activePane.locator('.ant-radio-wrapper').filter({ hasText: /^YÊU CẦU BỔ SUNG$/ }).first();

    // Actions
    const scope = this.activePane;
    this.btnHuy = scope.getByRole('button', { name: /^Hủy$/i });
    this.btnLuuNhap = scope.getByRole('button', { name: /^Lưu nháp$/i });
    this.btnGuiKq = scope.getByRole('button', { name: /^Gửi KQ$/i });
    this.btnTrinhDuyet = scope.getByRole('button', { name: /^Trình duyệt$/i });
  }

  async clickTab(): Promise<void> {
    await this.tabThamDinh.click();
    await this.page.waitForTimeout(1000);
    await this.page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
  }

  async tabVisible(): Promise<boolean> {
    return (await this.tabThamDinh.count()) > 0;
  }

  async formVisible(): Promise<boolean> {
    return (await this.radioDat.count()) > 0 && (await this.btnGuiKq.count()) > 0;
  }

  async chooseNhom1(dat: boolean): Promise<void> {
    if (dat) await this.nhom1RadioDat.click();
    else await this.nhom1RadioKhongDat.click();
  }

  /** Handle của slider Nhóm 2 (role=slider, aria-valuenow, keyboard navigable) */
  get nhom2SliderHandle(): Locator {
    return this.activePane.locator('#nhom2Diem [role="slider"]');
  }

  /** Nhóm 2 — điểm 0-10 qua ant-slider. Click handle + arrow keys để chuyển giá trị. */
  async fillNhom2Diem(diem: number): Promise<void> {
    const target = Math.max(0, Math.min(10, Math.round(diem)));
    const handle = this.nhom2SliderHandle;
    await handle.focus();
    await this.page.waitForTimeout(100);
    // App dùng step=0.5 (phát hiện qua test), fast-path cho biên
    if (target === 0) {
      await handle.press('Home');
    } else if (target === 10) {
      await handle.press('End');
    } else {
      const current = Number((await handle.getAttribute('aria-valuenow')) ?? 0);
      const delta = target - current;
      const key = delta > 0 ? 'ArrowRight' : 'ArrowLeft';
      // Step 0.5 ⇒ 2 presses per integer
      const presses = Math.round(Math.abs(delta) / 0.5);
      for (let i = 0; i < presses; i++) {
        await handle.press(key);
        await this.page.waitForTimeout(40);
      }
    }
    await this.page.waitForTimeout(200);
  }

  async getNhom2Diem(): Promise<number> {
    const val = await this.nhom2SliderHandle.getAttribute('aria-valuenow');
    return Number(val ?? 0);
  }

  async getNhom2Bounds(): Promise<{ min: number; max: number }> {
    const min = await this.nhom2SliderHandle.getAttribute('aria-valuemin');
    const max = await this.nhom2SliderHandle.getAttribute('aria-valuemax');
    return { min: Number(min ?? 0), max: Number(max ?? 0) };
  }

  async fillNhom2NhanXet(text: string): Promise<void> {
    await this.nhom2NhanXet.fill(text);
  }

  async toggleNhom3Na(enable = true): Promise<void> {
    const input = this.nhom3NaCheckbox.locator('input[type="checkbox"]');
    const currentlyChecked = await input.isChecked().catch(() => false);
    if (enable !== currentlyChecked) await this.nhom3NaCheckbox.click();
  }

  get nhom3SliderHandle(): Locator {
    return this.activePane.locator('#nhom3Diem [role="slider"]');
  }

  async fillNhom3Diem(diem: number): Promise<void> {
    const target = Math.max(0, Math.min(10, Math.round(diem)));
    const handle = this.nhom3SliderHandle;
    await handle.focus();
    await this.page.waitForTimeout(100);
    // App dùng step=0.5 (phát hiện qua test), fast-path cho biên
    if (target === 0) {
      await handle.press('Home');
    } else if (target === 10) {
      await handle.press('End');
    } else {
      const current = Number((await handle.getAttribute('aria-valuenow')) ?? 0);
      const delta = target - current;
      const key = delta > 0 ? 'ArrowRight' : 'ArrowLeft';
      // Step 0.5 ⇒ 2 presses per integer
      const presses = Math.round(Math.abs(delta) / 0.5);
      for (let i = 0; i < presses; i++) {
        await handle.press(key);
        await this.page.waitForTimeout(40);
      }
    }
    await this.page.waitForTimeout(200);
  }

  async getNhom3Diem(): Promise<number> {
    const val = await this.nhom3SliderHandle.getAttribute('aria-valuenow');
    return Number(val ?? 0);
  }

  async toggleNhom4Co(enable = true): Promise<void> {
    const input = this.nhom4CoCheckbox.locator('input[type="checkbox"]');
    const currentlyChecked = await input.isChecked().catch(() => false);
    if (enable !== currentlyChecked) await this.nhom4CoCheckbox.click();
  }

  async chooseKetLuan(value: 'DAT' | 'KHONG_DAT' | 'YEU_CAU_BO_SUNG'): Promise<void> {
    const map = { DAT: this.radioDat, KHONG_DAT: this.radioKhongDat, YEU_CAU_BO_SUNG: this.radioYeuCauBoSung };
    await map[value].click();
  }

  async trinhDuyetEnabled(): Promise<boolean> {
    const count = await this.btnTrinhDuyet.count();
    if (!count) return false;
    return !(await this.btnTrinhDuyet.isDisabled().catch(() => true));
  }

  async guiKqEnabled(): Promise<boolean> {
    const count = await this.btnGuiKq.count();
    if (!count) return false;
    return !(await this.btnGuiKq.isDisabled().catch(() => true));
  }

  async assertTabListed(): Promise<void> {
    await expect(this.tabThamDinh).toHaveCount(1);
  }
}
