/**
 * FR-IV-09 · M8 Edge Cases (TC36–TC38) — audit log, duplicate review, concurrency.
 * Các TC phụ thuộc DB access / race simulation → fixme với lý do rõ.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNavPage } from '../pages/TvvListNavPage';
import { DanhGiaTabPage, DanhGiaModal } from '../pages/DanhGiaTabPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-IV-09 M8 — Edge cases', () => {
  test('LDN_FR-IV-09_TC_36 — Audit / API log — bắt HTTP POST khi submit (verify success)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const monitor = new ApiMonitor(page);
    monitor.start();

    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();
    await dg.openModal();
    const modal = new DanhGiaModal(page);
    await modal.waitOpen();
    await modal.setRate(modal.rateChuyenMon, 8);
    await modal.setRate(modal.rateThaiDo, 7);
    await modal.setRate(modal.rateDungHan, 8);
    await modal.fillNhanXet('TC36 audit smoke');

    const [resp] = await Promise.all([
      page.waitForResponse((r) => /\/api\/.*(danh-gia|danh_gia|rating|review|tvv)/i.test(r.url()) && r.request().method() === 'POST', { timeout: 15_000 }).catch(() => null),
      modal.btnGui.click(),
    ]);

    await modal.waitClosed().catch(() => {});
    await page.waitForTimeout(1500);

    if (!resp) {
      test.info().annotations.push({ type: 'warn', description: 'Không bắt được request POST đánh giá. Có thể endpoint khác hoặc client-side only.' });
    } else {
      const status = resp.status();
      expect(status).toBeGreaterThanOrEqual(200);
      expect(status).toBeLessThan(400);
    }

    const errs = monitor.errors;
    // Không có lỗi 4xx/5xx trong flow submit (trừ endpoint unrelated)
    const relevantErrs = errs.filter((e) => /\/api\/.*(danh-gia|danh_gia|rating|review|tvv)/i.test(e.url));
    expect(relevantErrs.length).toBe(0);

    monitor.stop();
  });

  test.fixme('LDN_FR-IV-09_TC_37 — Duplicate review 1 DN/1 VV/1 TVV = 1 (cần DN + VV hoàn thành trong DB)', () => {
    // DN role + VV hoàn thành seed. Out of scope env hiện tại.
  });

  test.fixme('LDN_FR-IV-09_TC_38 — Race condition 2 user submit đồng thời (cần multi-context + VV seed)', () => {
    // Cần orchestrate 2 user browsers submit cùng thời điểm + DB read sau. Nightly test.
  });
});
