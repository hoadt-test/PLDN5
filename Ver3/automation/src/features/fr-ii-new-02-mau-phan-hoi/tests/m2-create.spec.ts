import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { MauPhanHoiConfigPage } from '../pages/MauPhanHoiConfigPage';
import { MauPhanHoiModal } from '../pages/MauPhanHoiModal';
import { makePayload, string255, string256, stringN } from '../data/mau-phan-hoi-data';

async function openConfigAsCBNV(loggedInAs: any) {
  const { page } = await loggedInAs('canbo_bn');
  const cfg = new MauPhanHoiConfigPage(page);
  const r = await cfg.tryGoto();
  expect(r.ok, r.reason).toBe(true);
  await cfg.assertLoaded();
  return { page, cfg };
}

test.describe('FR-II-NEW-02 · M2 — Tạo mẫu mới', () => {
  test('TC-007 Tạo mẫu mới — Happy path đầy đủ trường', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const payload = makePayload('tc007');
    await modal.fillPayload(payload);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await modal.isClosed(), 'Modal phải đóng sau khi lưu thành công').toBe(true);

    const newRow = await cfg.findRowByTenMau(payload.tenMau);
    expect(newRow, 'Bản ghi mới phải xuất hiện trong bảng').not.toBeNull();
    const rowText = await newRow!.innerText();
    expect(rowText.toLowerCase(), 'Row phải chứa trạng thái KICH_HOAT (mặc định)').toMatch(/kích hoạt|active/);
  });

  test('TC-008 Bỏ trống Tên mẫu → ERR-MPH-01', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.fillPayload(makePayload('tc008', { tenMau: '' }));
    await modal.save();
    await expect(modal.tenMauError, 'Phải hiển thị ERR-MPH-01').toBeVisible({ timeout: 5000 });
    expect(await modal.isClosed()).toBe(false);
  });

  test('TC-009 Bỏ trống Nội dung mẫu → ERR-MPH-02', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    await modal.fillPayload(makePayload('tc009', { noiDungHtml: '' }));
    await modal.save();
    await expect(modal.noiDungError, 'Phải hiển thị ERR-MPH-02').toBeVisible({ timeout: 5000 });
    expect(await modal.isClosed()).toBe(false);
  });

  test('TC-010 Bỏ trống Lĩnh vực PL → validation', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const payload = makePayload('tc010');
    await modal.tenMauInput.fill(payload.tenMau);
    await modal.editorContent.click();
    await page.keyboard.type(payload.noiDungHtml);
    await modal.save();
    await expect(modal.linhVucError).toBeVisible({ timeout: 5000 });
    expect(await modal.isClosed()).toBe(false);
  });

  test('TC-011 BVA — Tên mẫu 255 ký tự hợp lệ', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const p = makePayload('tc011', { tenMau: string255() });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await modal.isClosed(), 'Lưu thành công với tên 255 ký tự').toBe(true);
  });

  test('TC-012 BVA — Tên mẫu 256 ký tự bị reject hoặc cắt', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const p = makePayload('tc012', { tenMau: string256() });
    await modal.fillPayload(p);
    await modal.save();
    const actualTen = await modal.tenMauInput.inputValue().catch(() => '');
    const stillOpen = !(await modal.isClosed());
    expect(
      stillOpen || actualTen.length <= 255,
      'Hoặc modal còn mở (bị reject) hoặc input tự cắt ≤ 255',
    ).toBe(true);
  });

  test('TC-013 BVA — Nội dung 5000 ký tự hợp lệ', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const p = makePayload('tc013', { noiDungHtml: stringN(5000) });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await modal.isClosed()).toBe(true);
  });

  test('TC-014 BVA — Nội dung 5001 ký tự bị reject', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const p = makePayload('tc014', { noiDungHtml: stringN(5001) });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForTimeout(1500);
    const errVisible = await page
      .locator('.ant-form-item-explain-error, [role="alert"]')
      .filter({ hasText: /5000|tối đa|vượt|quá|max/i })
      .first()
      .isVisible({ timeout: 3000 })
      .catch(() => false);
    const stillOpen = !(await modal.isClosed());
    expect(stillOpen || errVisible, 'Phải có lỗi hoặc modal còn mở').toBe(true);
  });

  test('TC-015 Tạo mẫu với loại MAU_CAU_HOI', async ({ loggedInAs }) => {
    const { page, cfg } = await openConfigAsCBNV(loggedInAs);
    await cfg.clickAddNew();
    const modal = new MauPhanHoiModal(page);
    await modal.waitForOpen();
    const p = makePayload('tc015', { loai: 'MAU_CAU_HOI' });
    await modal.fillPayload(p);
    await modal.save();
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await modal.isClosed()).toBe(true);
    const row = await cfg.findRowByTenMau(p.tenMau);
    expect(row, 'Mẫu MAU_CAU_HOI phải hiển thị trong bảng quản lý').not.toBeNull();
  });
});
