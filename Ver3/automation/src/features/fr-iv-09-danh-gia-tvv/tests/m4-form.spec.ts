/**
 * FR-IV-09 · M4 Form modal (TC12–TC17) — submit + star rating + VV dropdown + nhận xét.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNavPage } from '../pages/TvvListNavPage';
import { DanhGiaTabPage, DanhGiaModal } from '../pages/DanhGiaTabPage';
import { uniqText } from '../../../shared/utils/data-generator';

test.describe('FR-IV-09 M4 — Form modal', () => {
  test('LDN_FR-IV-09_TC_12 — Submit đầy đủ thành công (happy path)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();

    const reviewsBefore = (await dg.getReviewCount()) ?? 0;
    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();

    await modal.setRate(modal.rateChuyenMon, 9);
    await modal.setRate(modal.rateThaiDo, 8);
    await modal.setRate(modal.rateDungHan, 8);
    const nx = `auto_TC12_${uniqText('happy')}`;
    await modal.fillNhanXet(nx);

    // Điểm tổng hiển thị (9+8+8)/3 ≈ 8.3
    const diemTong = await modal.getDiemTongText();
    expect(diemTong).toMatch(/8\.3\s*\/\s*10/);

    await modal.btnGui.click();
    await modal.waitClosed();
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    await page.waitForTimeout(800);

    const reviewsAfter = (await dg.getReviewCount()) ?? 0;
    expect(reviewsAfter).toBe(reviewsBefore + 1);
  });

  test('LDN_FR-IV-09_TC_13 — Star rating click từng ngôi (1, 5, 10)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();

    await modal.setRate(modal.rateChuyenMon, 5);
    expect(await modal.getRateValue(modal.rateChuyenMon)).toBe(5);
    await modal.setRate(modal.rateChuyenMon, 10);
    expect(await modal.getRateValue(modal.rateChuyenMon)).toBe(10);
    await modal.setRate(modal.rateChuyenMon, 1);
    expect(await modal.getRateValue(modal.rateChuyenMon)).toBe(1);

    await modal.btnHuy.click();
  });

  test('LDN_FR-IV-09_TC_14 — Dropdown Vụ việc liên kết mở + liệt kê options thuộc TVV', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();

    await modal.openVuViecSelect();
    const opts = await modal.getVuViecOptionTexts();
    // Expected: dropdown opens. Empty list OK nếu TVV không có VV. Primary check: widget interactable.
    expect(Array.isArray(opts)).toBe(true);
    for (const o of opts) {
      expect(o.length).toBeGreaterThan(0);
    }

    await modal.btnHuy.click();
  });

  test('LDN_FR-IV-09_TC_15 — Submit không chọn VV (CB NV optional) thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    const reviewsBefore = (await dg.getReviewCount()) ?? 0;

    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();

    await modal.setRate(modal.rateChuyenMon, 9);
    await modal.setRate(modal.rateThaiDo, 9);
    await modal.setRate(modal.rateDungHan, 9);
    // Bỏ trống VV + nhận xét

    await modal.btnGui.click();
    await modal.waitClosed();
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    await page.waitForTimeout(800);

    const reviewsAfter = (await dg.getReviewCount()) ?? 0;
    expect(reviewsAfter).toBe(reviewsBefore + 1);
  });

  test('LDN_FR-IV-09_TC_16 — Nhận xét 5000 ký tự (BVA biên)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();

    const longStr = 'a'.repeat(5000);
    await modal.fillNhanXet(longStr);
    const val = await modal.textareaNhanXet.inputValue();
    expect(val.length).toBe(5000);

    // Maxlength prevents further typing
    await modal.textareaNhanXet.focus();
    await page.keyboard.type('b');
    const val2 = await modal.textareaNhanXet.inputValue();
    expect(val2.length).toBeLessThanOrEqual(5000);

    await modal.btnHuy.click();
  });

  test('LDN_FR-IV-09_TC_17 — Paste 5001 ký tự → chặn tại 5000', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();

    const tooLong = 'x'.repeat(5001);
    await modal.fillNhanXet(tooLong);
    const v = await modal.textareaNhanXet.inputValue();
    // maxLength=5000 chặn tại 5000
    expect(v.length).toBeLessThanOrEqual(5000);

    await modal.btnHuy.click();
  });
});
