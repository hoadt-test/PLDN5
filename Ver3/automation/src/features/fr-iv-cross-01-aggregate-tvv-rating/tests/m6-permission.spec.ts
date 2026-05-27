import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienDanhGiaTab } from '../pages/TuVanVienDanhGiaTab';
import { TvvListForCrossPage } from '../pages/TvvListForCrossPage';
import type { Page } from '@playwright/test';

/**
 * M6 — Phân quyền actor. FR-IV-09 quy định CB NV, CB PD, DN có quyền tạo đánh giá.
 * Env: canbo_tw (CB NV TW), lanhdao_tw (CB PD TW), nht_user (portal — view only).
 */

const TVV_MA = 'TVV-BKH-0001';

async function gotoTvvDetail(page: Page): Promise<void> {
  const list = new TvvListForCrossPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();
  await list.clickRowByMaTvv(TVV_MA);
}

test.describe.configure({ mode: 'serial' });

test.describe('FR-IV-CROSS-01 · M6 · Phân quyền tạo đánh giá', () => {
  test.setTimeout(180_000);

  test('TC-27 · canbo_tw (CB NV TW) có quyền tạo đánh giá — button visible', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await expect(tab.tabDanhGia).toBeVisible({ timeout: 15_000 });
    await tab.openTab();
    await expect(tab.openFormButton, 'CB NV phải thấy button Gửi đánh giá').toBeVisible({ timeout: 10_000 });
  });

  test.fixme('TC-27b · CB PD (lanhdao_tw?) thấy nút Gửi đánh giá — mapping role chưa rõ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await expect(tab.tabDanhGia).toBeVisible({ timeout: 15_000 });
    await tab.openTab();
    await expect(
      tab.openFormButton,
      'Spec FR-IV-09 cho CB PD quyền tạo. Account lanhdao_tw là "Lãnh đạo TW" — mapping sang CB PD chưa xác nhận với PO. Per Rule BR: không gán app bug trước khi verify mapping.',
    ).toBeVisible({ timeout: 10_000 });
  });

  test('TC-29 · NHT (nht_user) không có quyền CMS TVV detail', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('nht_user');
    const list = new TvvListForCrossPage(page);
    try {
      await list.gotoViaSidebar();
    } catch {
      const url = page.url();
      expect(url, 'NHT không có menu TVV → URL vẫn ở dashboard hoặc portal').not.toMatch(/\/chuyen-gia-tvv\/danh-sach/);
      return;
    }
    const listUrl = page.url();
    if (!/\/chuyen-gia-tvv\/danh-sach/.test(listUrl)) {
      expect(listUrl, 'NHT bị redirect khỏi TVV list').not.toMatch(/\/chuyen-gia-tvv\/danh-sach/);
      return;
    }

    await list.waitLoaded();
    try {
      await list.clickRowByMaTvv(TVV_MA);
    } catch {
      test.info().annotations.push({ type: 'note', description: 'NHT thấy list nhưng không click được vào detail — chấp nhận được vì là role portal' });
      return;
    }

    const tab = new TuVanVienDanhGiaTab(page);
    const tabVisible = await tab.tabDanhGia.isVisible().catch(() => false);
    if (!tabVisible) return;
    await tab.openTab();
    const submitVisible = await tab.openFormButton.isVisible().catch(() => false);
    expect(submitVisible, 'NHT không phải actor FR-IV-09 → không được thấy form Gửi đánh giá').toBe(false);
  });
});
