import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';

/**
 * M5 — Action buttons + Empty result.
 */

test.describe('FR-IV-02 M5 — Action buttons', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  test('TC-037 — Click "Tìm kiếm" reload bảng theo bộ lọc', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    const baseline = (await tvv.getPaginationTotal()) ?? 0;
    await tvv.typeKeyword('zzzzz_no_match');
    await tvv.clickSearch();
    const afterTotal = (await tvv.getPaginationTotal()) ?? 0;
    expect(afterTotal).toBeLessThan(Math.max(baseline, 1));
    expect(afterTotal).toBe(0);
  });

  test('TC-038 — Click "Xóa bộ lọc" reset toàn bộ filter', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('abc');
    await tvv.fillToChuc('xyz');
    await tvv.fillFromDate('01/01/2020');
    await tvv.clickSearch();
    await tvv.clickClearFilter();
    expect(await tvv.getKeywordValue()).toBe('');
    expect(await tvv.getToChucValue()).toBe('');
    expect(await tvv.getFromDateValue()).toBe('');
    expect(await tvv.getToDateValue()).toBe('');
  });

  test('TC-039 — "Xóa bộ lọc" không thay đổi tab đang active', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Tạm dừng');
    await tvv.typeKeyword('abc');
    await tvv.clickClearFilter();
    const active = await tvv.getActiveTabText();
    expect(active).toMatch(/^Tạm dừng/i);
  });

  test('TC-040 — Combine filter + search + tab (AND logic — không crash)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Đang hoạt động');
    await tvv.typeKeyword('a');
    await tvv.fillFromDate('01/01/2020');
    await tvv.fillToDate('31/12/2030');
    await tvv.clickSearch();
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
    expect(total!).toBeGreaterThanOrEqual(0);
  });

  test('TC-041 — Không có kết quả — hiển thị empty placeholder', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    await tvv.typeKeyword(`ZZZZZZZ_NO_MATCH_${Date.now()}`);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBe(0);
  });
});
