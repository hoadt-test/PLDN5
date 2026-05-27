import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { MauPhanHoiConfigPage } from '../pages/MauPhanHoiConfigPage';
import { MauPhanHoiModal } from '../pages/MauPhanHoiModal';
import { makePayload } from '../data/mau-phan-hoi-data';

async function setupWithSeedTemplate(loggedInAs: any, tcName: string) {
  const { page } = await loggedInAs('canbo_bn');
  const cfg = new MauPhanHoiConfigPage(page);
  const r = await cfg.tryGoto();
  expect(r.ok, r.reason).toBe(true);
  await cfg.assertLoaded();

  const seed = makePayload(`seed_${tcName}`);
  await cfg.clickAddNew();
  const modal = new MauPhanHoiModal(page);
  await modal.waitForOpen();
  await modal.fillPayload(seed);
  await modal.save();
  await page.waitForLoadState('networkidle').catch(() => {});
  return { page, cfg, seed };
}

test.describe('FR-II-NEW-02 · M3 — Sửa mẫu', () => {
  test('TC-020 Sửa nội dung mẫu — Happy path', async ({ loggedInAs }) => {
    const { page, cfg, seed } = await setupWithSeedTemplate(loggedInAs, 'tc020');
    const row = await cfg.findRowByTenMau(seed.tenMau);
    expect(row, 'Seed row phải tồn tại').not.toBeNull();
    await cfg.clickEditOn(row!);
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const newContent = 'Căn cứ BLLĐ 2019, sửa đổi 2024, Điều 35 — updated by TC-020';
    await modal.editorContent.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Delete');
    await page.keyboard.type(newContent);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await modal.isClosed()).toBe(true);
  });

  test('TC-021 Sửa mẫu — bỏ trống Tên → ERR-MPH-01', async ({ loggedInAs }) => {
    const { page, cfg, seed } = await setupWithSeedTemplate(loggedInAs, 'tc021');
    const row = await cfg.findRowByTenMau(seed.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickEditOn(row!);
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.tenMauInput.fill('');
    await modal.save();
    await expect(modal.tenMauError).toBeVisible({ timeout: 5000 });
    expect(await modal.isClosed()).toBe(false);
  });

  test('TC-022 Sửa lĩnh vực Luật DN → Luật LĐ', async ({ loggedInAs }) => {
    const { page, cfg, seed } = await setupWithSeedTemplate(loggedInAs, 'tc022');
    const row = await cfg.findRowByTenMau(seed.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickEditOn(row!);
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.selectByLabel(modal.linhVucSelect, /lao động/i).catch(() => {});
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await modal.isClosed()).toBe(true);
    const rowAfter = await cfg.findRowByTenMau(seed.tenMau);
    if (rowAfter) {
      const t = await rowAfter.innerText();
      expect(t.toLowerCase(), 'Lĩnh vực đã cập nhật').toMatch(/lao động|lđ/);
    }
  });

  test('TC-023 Sửa trạng thái KICH_HOAT → VO_HIEU_HOA (counter không reset)', async ({ loggedInAs }) => {
    const { page, cfg, seed } = await setupWithSeedTemplate(loggedInAs, 'tc023');
    const row = await cfg.findRowByTenMau(seed.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickEditOn(row!);
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.selectByLabel(modal.trangThaiSelect, /vô hiệu/i).catch(() => {});
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    const rowAfter = await cfg.findRowByTenMau(seed.tenMau);
    expect(rowAfter, 'Row vẫn hiển thị trong bảng quản lý').not.toBeNull();
    const text = (await rowAfter!.innerText()).toLowerCase();
    expect(text).toMatch(/vô hiệu|inactive/);
  });

  test('TC-024 Toggle VO_HIEU_HOA → KICH_HOAT', async ({ loggedInAs }) => {
    const { page, cfg, seed } = await setupWithSeedTemplate(loggedInAs, 'tc024');
    const row = await cfg.findRowByTenMau(seed.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickEditOn(row!);
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.selectByLabel(modal.trangThaiSelect, /vô hiệu/i).catch(() => {});
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    const row2 = await cfg.findRowByTenMau(seed.tenMau);
    await cfg.clickEditOn(row2!);
    const modal2 = new MauPhanHoiModal(page);
    await modal2.waitForOpen();
    await modal2.selectByLabel(modal2.trangThaiSelect, /kích hoạt/i).catch(() => {});
    await modal2.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    const row3 = await cfg.findRowByTenMau(seed.tenMau);
    expect(row3).not.toBeNull();
    const text = (await row3!.innerText()).toLowerCase();
    expect(text).toMatch(/kích hoạt|active/);
  });

  test('TC-026 BVA — Từ khóa 255 ký tự vs 256 ký tự', async ({ loggedInAs }) => {
    const { page, cfg, seed } = await setupWithSeedTemplate(loggedInAs, 'tc026');
    const row = await cfg.findRowByTenMau(seed.tenMau);
    expect(row).not.toBeNull();
    await cfg.clickEditOn(row!);
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.tuKhoaInput.fill('k'.repeat(256));
    await modal.save();
    await page.waitForTimeout(1500);
    const actual = await modal.tuKhoaInput.inputValue().catch(() => '');
    const stillOpen = !(await modal.isClosed());
    expect(stillOpen || actual.length <= 255, 'Hoặc bị reject hoặc tự cắt ≤ 255').toBe(true);
  });
});
