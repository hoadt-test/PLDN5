import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { MauPhanHoiConfigPage } from '../pages/MauPhanHoiConfigPage';
import { MauPhanHoiModal } from '../pages/MauPhanHoiModal';
import { makePayload } from '../data/mau-phan-hoi-data';

async function seed(loggedInAs: any, tc: string) {
  const { page } = await loggedInAs('canbo_bn');
  const cfg = new MauPhanHoiConfigPage(page);
  const r = await cfg.tryGoto();
  expect(r.ok, r.reason).toBe(true);
  await cfg.assertLoaded();
  const p = makePayload(`seed_${tc}`);
  await cfg.clickAddNew();
  const m = new MauPhanHoiModal(page);
  await m.waitForOpen();
  await m.fillPayload(p);
  await m.save();
  await page.waitForLoadState('networkidle').catch(() => {});
  return { page, cfg, seed: p };
}

test.describe('FR-II-NEW-02 · M4 — Xóa mẫu', () => {
  test('TC-027 Xóa mẫu — Happy path soft delete', async ({ loggedInAs }) => {
    const { page, cfg, seed: s } = await seed(loggedInAs, 'tc027');
    const row = await cfg.findRowByTenMau(s.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickDeleteOn(row!);
    await cfg.confirmDialogOk();
    await page.waitForLoadState('networkidle').catch(() => {});
    const after = await cfg.findRowByTenMau(s.tenMau);
    expect(after, 'Row phải biến mất khỏi danh sách sau soft delete').toBeNull();
  });

  test('TC-028 Xóa mẫu — Hủy confirm', async ({ loggedInAs }) => {
    const { page, cfg, seed: s } = await seed(loggedInAs, 'tc028');
    const row = await cfg.findRowByTenMau(s.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickDeleteOn(row!);
    await cfg.confirmDialogCancel();
    await page.waitForTimeout(500);
    const stillThere = await cfg.findRowByTenMau(s.tenMau);
    expect(stillThere, 'Row không bị xóa khi user hủy confirm').not.toBeNull();
  });
});
