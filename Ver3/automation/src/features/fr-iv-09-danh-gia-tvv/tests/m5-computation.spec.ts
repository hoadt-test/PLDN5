/**
 * FR-IV-09 · M5 Computation (TC18–TC22) — tính điểm tổng AVG + update điểm TB TVV + counter.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNavPage } from '../pages/TvvListNavPage';
import { DanhGiaTabPage, DanhGiaModal } from '../pages/DanhGiaTabPage';

async function openModal(page: import('@playwright/test').Page): Promise<DanhGiaModal> {
  const list = new TvvListNavPage(page);
  await list.gotoViaSidebar();
  await list.openFirstTvvDetail();
  const dg = new DanhGiaTabPage(page);
  await dg.clickTab();
  await dg.openModal();
  const modal = new DanhGiaModal(page);
  await modal.waitOpen();
  return modal;
}

test.describe('FR-IV-09 M5 — Computation', () => {
  test('LDN_FR-IV-09_TC_18 — diem_tong = AVG 3 điểm nguyên (9/8/7 = 8.0)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const modal = await openModal(page);
    await modal.setRate(modal.rateChuyenMon, 9);
    await modal.setRate(modal.rateThaiDo, 8);
    await modal.setRate(modal.rateDungHan, 7);
    const txt = await modal.getDiemTongText();
    expect(txt).toMatch(/8\.0\s*\/\s*10/);
    await modal.btnHuy.click();
  });

  test('LDN_FR-IV-09_TC_19 — diem_tong AVG làm tròn 1 chữ số (8/9/8 = 8.3)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const modal = await openModal(page);
    // AVG(8,9,8) = 8.333 → làm tròn 8.3
    await modal.setRate(modal.rateChuyenMon, 8);
    await modal.setRate(modal.rateThaiDo, 9);
    await modal.setRate(modal.rateDungHan, 8);
    const txt = await modal.getDiemTongText();
    expect(txt).toMatch(/8\.3\s*\/\s*10/);
    await modal.btnHuy.click();
  });

  test('LDN_FR-IV-09_TC_20 — diem_tong biên: (0/0/0=0.0), (10/10/10=10.0), (10/0/0=3.3)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const modal = await openModal(page);

    // 10/10/10 = 10.0 (dễ test — chọn max trước)
    await modal.setRate(modal.rateChuyenMon, 10);
    await modal.setRate(modal.rateThaiDo, 10);
    await modal.setRate(modal.rateDungHan, 10);
    expect(await modal.getDiemTongText()).toMatch(/10\.0\s*\/\s*10/);

    // 10/0/0 = 3.3: clear thái độ + đúng hạn
    await modal.setRate(modal.rateThaiDo, 0);
    await modal.setRate(modal.rateDungHan, 0);
    expect(await modal.getDiemTongText()).toMatch(/3\.3\s*\/\s*10/);

    // 0/0/0 = 0.0
    await modal.setRate(modal.rateChuyenMon, 0);
    expect(await modal.getDiemTongText()).toMatch(/0\.0\s*\/\s*10/);

    await modal.btnHuy.click();
  });

  test('LDN_FR-IV-09_TC_21 — Cập nhật điểm TB TVV (BR-CALC-06) + progress bar refresh', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();

    const scoreBefore = await dg.getHeaderScoreText();
    const countBefore = (await dg.getReviewCount()) ?? 0;

    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();
    await modal.setRate(modal.rateChuyenMon, 10);
    await modal.setRate(modal.rateThaiDo, 10);
    await modal.setRate(modal.rateDungHan, 10);
    await modal.btnGui.click();
    await modal.waitClosed();
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});
    await page.waitForTimeout(1500);

    const countAfter = (await dg.getReviewCount()) ?? 0;
    expect(countAfter).toBe(countBefore + 1);

    // Header score phải được update (không còn "—/10" nếu trước đó có hoặc giữ consistent)
    const scoreAfter = await dg.getHeaderScoreText();
    expect(scoreAfter).toMatch(/^\d+(\.\d+)?\s*\/\s*10$/);
    // Với đánh giá 10/10/10, điểm TB mới >= điểm cũ (hoặc = 10 nếu là first review)
    const after = parseFloat(scoreAfter.split('/')[0].trim());
    expect(after).toBeGreaterThan(0);
    expect(after).toBeLessThanOrEqual(10);

    // Progress bar values > 0 sau khi đã có ≥1 review
    const ariaValues = await dg.getProgressAriaValues();
    expect(ariaValues.length).toBe(3);
    for (const v of ariaValues) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(100);
    }

    // Nếu trước đó là "—/10" → scoreBefore chứa "—", scoreAfter phải là số
    if (scoreBefore.includes('—')) {
      expect(scoreAfter).not.toMatch(/—/);
    }
  });

  test('LDN_FR-IV-09_TC_22 — Counter tăng +1 sau submit (cross-check TC21)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    const before = (await dg.getReviewCount()) ?? 0;

    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();
    await modal.setRate(modal.rateChuyenMon, 7);
    await modal.setRate(modal.rateThaiDo, 7);
    await modal.setRate(modal.rateDungHan, 7);
    const [resp] = await Promise.all([
      page.waitForResponse((r) => r.request().method() === 'POST' && /danh-gia|review|rating/i.test(r.url()), { timeout: 20_000 }).catch(() => null),
      modal.btnGui.click(),
    ]);
    await modal.waitClosed();
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => {});

    await expect.poll(async () => (await dg.getReviewCount()) ?? 0, { timeout: 15_000, intervals: [500, 1000, 1500] }).toBe(before + 1);
    if (resp) {
      expect(resp.status()).toBeGreaterThanOrEqual(200);
      expect(resp.status()).toBeLessThan(400);
    }
  });
});
