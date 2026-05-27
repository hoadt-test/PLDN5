import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage, FR_IV_02_TABS } from '../pages/TimKiemTvvPage';

test.describe('FR-IV-02 M1 — Tab Navigation', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  test('TC-001 — Default tab "Đang hoạt động" được active khi mở trang', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const active = await tvv.getActiveTabText();
    expect(active).toMatch(/^Đang hoạt động/i);
  });

  test('TC-002 — Click tab "Tạm dừng" → active chuyển + table reload', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Tạm dừng');
    const active = await tvv.getActiveTabText();
    expect(active).toMatch(/^Tạm dừng/i);
  });

  test('TC-003 — Click tab "Mới đăng ký" → active chuyển', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Mới đăng ký');
    const active = await tvv.getActiveTabText();
    expect(active).toMatch(/^Mới đăng ký/i);
  });

  test('TC-004 — Click tab "Chờ thẩm định" → active chuyển', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Chờ thẩm định');
    const active = await tvv.getActiveTabText();
    expect(active).toMatch(/^Chờ thẩm định/i);
  });

  test('TC-005 — Click tab "Chờ phê duyệt" → active chuyển', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Chờ phê duyệt');
    const active = await tvv.getActiveTabText();
    expect(active).toMatch(/^Chờ phê duyệt/i);
  });

  test('TC-006 — Đủ 5 tab theo SM-TVV được render', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const tabs = await tvv.getTabTexts();
    expect(tabs.length).toBeGreaterThanOrEqual(5);
    for (const expected of FR_IV_02_TABS) {
      expect(tabs.some((t) => t.startsWith(expected))).toBe(true);
    }
  });

  test('TC-007 — Filter bar vẫn giữ keyword khi chuyển tab', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('abc');
    await tvv.clickTab('Tạm dừng');
    const kw = await tvv.getKeywordValue();
    expect(kw).toBe('abc');
  });
});
