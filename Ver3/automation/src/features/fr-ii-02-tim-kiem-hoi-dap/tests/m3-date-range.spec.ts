import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapSearchPage } from '../pages/HoiDapSearchPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { todayDdMmYyyy } from '../../../shared/utils/data-generator';

function parseDdMmYyyy(s: string): number {
  const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (!m) return 0;
  return new Date(parseInt(m[3]), parseInt(m[2]) - 1, parseInt(m[1])).getTime();
}

test.describe('FR-II-02 M3 — Date Range (tu_ngay / den_ngay)', () => {
  test('TC-013 DatePicker chọn khoảng ngày hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate('01/01/2026');
    await list.fillToDate(todayDdMmYyyy(0));
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi filter ngày:\n${api.summary()}`).toEqual([]);
    const rows = await list.getRowsData();
    if (rows.length === 0) test.skip(true, 'Không có HD trong khoảng ngày');
    const fromT = new Date(2026, 0, 1).getTime();
    const toT = new Date().setHours(23, 59, 59, 999);
    for (const r of rows) {
      const t = parseDdMmYyyy(r.ngayTao);
      expect(t, `Row ${r.maHd} ngoài khoảng ngày: ${r.ngayTao}`).toBeGreaterThanOrEqual(fromT);
      expect(t).toBeLessThanOrEqual(toT);
    }
  });

  test('TC-014 BVA — tu_ngay = den_ngay (lọc đúng 1 ngày)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    const today = todayDdMmYyyy(0);

    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate(today);
    await list.fillToDate(today);
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi tu=den:\n${api.summary()}`).toEqual([]);
    const rows = await list.getColumnValues('Ngày tạo');
    if (rows.length === 0) test.skip(true, 'Không có HD tạo hôm nay');
    const todayT = new Date();
    todayT.setHours(0, 0, 0, 0);
    const endToday = new Date();
    endToday.setHours(23, 59, 59, 999);
    for (const v of rows) {
      const t = parseDdMmYyyy(v);
      expect(t, `Row ngoài today: ${v}`).toBeGreaterThanOrEqual(todayT.getTime());
      expect(t).toBeLessThanOrEqual(endToday.getTime());
    }
  });

  test('TC-015 tu_ngay > den_ngay → app phải chặn / báo lỗi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate('20/04/2026');
    await list.fillToDate('01/04/2026');
    await list.clickSearch();
    api.stop();

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    expect(jsErrors, `JS error: ${jsErrors.join('; ')}`).toEqual([]);
    expect(api.get5xx(), `API 5xx khi tu>den:\n${api.summary()}`).toEqual([]);

    const toasts = await list.getToastErrors();
    const errText = page.locator('text=/ngày.*(sau|trước)|from.*to|end.*before/i');
    const hasValidation = toasts.length > 0 || (await errText.count()) > 0;
    const rows = await list.getRowCount();
    expect(
      hasValidation || rows === 0,
      'Với tu>den: app phải (a) báo lỗi inline/toast hoặc (b) trả empty — không được trả dataset lớn'
    ).toBe(true);
  });

  test('TC-016 Chỉ nhập tu_ngay, bỏ trống den_ngay', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate('01/01/2026');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx:\n${api.summary()}`).toEqual([]);
    const rows = await list.getRowsData();
    if (rows.length === 0) return;
    const fromT = new Date(2026, 0, 1).getTime();
    for (const r of rows) {
      const t = parseDdMmYyyy(r.ngayTao);
      expect(t, `Row ${r.maHd} trước 01/01/2026: ${r.ngayTao}`).toBeGreaterThanOrEqual(fromT);
    }
  });

  test('TC-017 tu_ngay ở tương lai — trả empty hoặc không crash', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapSearchPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate('31/12/2099');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx:\n${api.summary()}`).toEqual([]);
    expect(jsErrors, `JS error: ${jsErrors.join('; ')}`).toEqual([]);
    const isEmpty = await list.isEmpty();
    expect(isEmpty, 'tu_ngay tương lai phải trả empty — bảng hiện có data là bug').toBe(true);
  });
});
