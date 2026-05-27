import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { MauPhanHoiConfigPage } from '../pages/MauPhanHoiConfigPage';
import { MauPhanHoiModal } from '../pages/MauPhanHoiModal';
import { makePayload } from '../data/mau-phan-hoi-data';

test.describe('FR-II-NEW-02 · M5 — Kích hoạt / Vô hiệu hóa', () => {
  test('TC-031 Vô hiệu hóa mẫu qua toggle nhanh (nếu có)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();

    const payload = makePayload('tc031');
    await cfg.clickAddNew();
    const m = new MauPhanHoiModal(page);
    await m.waitForOpen();
    await m.fillPayload(payload);
    await m.save();
    await page.waitForLoadState('networkidle').catch(() => {});

    const row = await cfg.findRowByTenMau(payload.tenMau);
    expect(row).not.toBeNull();
    const toggle = row!.locator('button[role="switch"], .ant-switch').first();
    if (await toggle.isVisible({ timeout: 2000 }).catch(() => false)) {
      await toggle.click();
      await page.waitForLoadState('networkidle').catch(() => {});
      const after = await cfg.findRowByTenMau(payload.tenMau);
      const text = (await after!.innerText()).toLowerCase();
      expect(text).toMatch(/vô hiệu|inactive/);
    } else {
      test.skip(true, 'Quick toggle không có trong UI — dùng modal Edit (TC-023) thay thế');
    }
  });
});
