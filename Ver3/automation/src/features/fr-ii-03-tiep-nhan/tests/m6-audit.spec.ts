import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstRecordWithStatus } from '../pages/helpers';
import { STATUS_LABELS } from '../pages/HoiDapTiepNhanPage';

test.describe('FR-II-03 M6 — Audit log (BR-DATA-05)', () => {
  test.fixme(
    'TC-033 Audit log có entry hành động TIEP_NHAN với gia_tri_cu/moi đầy đủ — fixme: cần admin endpoint /api/audit-log query',
    async () => {}
  );

  test.fixme(
    'TC-034 Audit log bất biến — không thể UPDATE/DELETE qua admin SQL — fixme: cần SQL access trong môi trường test',
    async () => {}
  );

  /**
   * UI surrogate: sau khi tiếp nhận, "Lịch sử xử lý" accordion phải có entry mới.
   * Đây là lớp UI của AUDIT_LOG (mặc dù không trực tiếp query DB).
   */
  test('TC-033-ui Sau khi tiếp nhận, accordion "Lịch sử xử lý" có entry mới (UI surrogate cho audit log)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    expect(await detail.getStatusTagText()).toBe(STATUS_LABELS.MOI);

    // Đếm số entry timeline trước khi tiếp nhận
    const timelineSelector = '.ant-timeline-item, [class*="timeline-item"]';
    const beforeCount = await page.locator(timelineSelector).count();
    await detail.clickTiepNhan();
    await expect.poll(() => detail.isTiepNhanVisible(2000), { timeout: 10_000 }).toBe(false);
    // expand "Lịch sử xử lý" accordion if collapsed
    const lichSuHeader = page.locator('.ant-collapse-header, .card-header', { hasText: /Lịch sử xử lý/i }).first();
    if (await lichSuHeader.count()) {
      const parent = lichSuHeader.locator('xpath=ancestor::div[contains(@class,"ant-collapse-item") or contains(@class,"card")][1]');
      const cls = (await parent.getAttribute('class')) || '';
      if (!/active|expanded|open/.test(cls)) {
        await lichSuHeader.click();
        await page.waitForTimeout(500);
      }
    }
    const afterCount = await page.locator(timelineSelector).count();
    expect(afterCount, `Timeline phải tăng sau tiếp nhận (before=${beforeCount}, after=${afterCount})`).toBeGreaterThanOrEqual(
      beforeCount + 1
    );

    // Entry mới nhất phải mention Tiếp nhận hoặc tên user
    const allTexts = await page.locator(timelineSelector).allInnerTexts();
    const mentions = allTexts.some((t) => /tiếp nhận/i.test(t));
    expect(mentions, `Timeline phải có entry "Tiếp nhận". Texts: ${JSON.stringify(allTexts.slice(0, 5))}`).toBe(true);
  });
});
