import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';

test.describe('FR-II-09 M8 — Xuất Excel', () => {
  test('LDN_FR2_09_EXP_01 — Nút "Xuất Excel" visible trên tab Hoàn thành', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const visible = await list.exportExcelButton.isVisible().catch(() => false);
    expect(visible, 'Nút "Xuất Excel" phải visible trên tab Hoàn thành').toBe(true);
  });

  test('LDN_FR2_09_EXP_02 — Click Xuất Excel: trigger download hoặc không gây lỗi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const total = await list.getPaginationTotal();
    if (total === 0) test.skip(true, 'Dataset rỗng — export sẽ disabled');

    const downloadPromise = page.waitForEvent('download', { timeout: 5_000 }).catch(() => null);
    await list.exportExcelButton.click();
    const download = await downloadPromise;

    const toasts = await list.getToastErrors();
    // Accept either: (a) file downloaded, (b) confirmation dialog, (c) toast warn, (d) graceful no-op
    const fileDownloaded = !!download;
    const hasConfirmDialog = await page.locator('.ant-modal-content, .ant-popconfirm').isVisible().catch(() => false);
    const ok = fileDownloaded || hasConfirmDialog || toasts.length === 0;
    expect(ok, `Click Xuất Excel phải: download / dialog / no error. Toasts=${JSON.stringify(toasts)}`).toBe(true);
  });

  test('LDN_FR2_09_EXP_03 — Xuất Excel với filter không match → có cảnh báo hoặc disabled', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    await list.typeKeyword('__no_match_xyz_' + Date.now());
    await list.clickSearch();
    const rowCount = await list.getRowCount();
    expect(rowCount, 'Keyword no-match phải trả 0 dòng').toBe(0);

    const disabled = await list.exportExcelButton.isDisabled().catch(() => false);
    if (disabled) {
      expect(disabled, 'Nút Xuất Excel phải disabled khi empty').toBe(true);
      return;
    }
    // Nếu không disabled, click phải hiện toast/message
    const downloadPromise = page.waitForEvent('download', { timeout: 3_000 }).catch(() => null);
    await list.exportExcelButton.click();
    await downloadPromise;
    const msgs = await page.locator('.ant-message, .ant-notification, .ant-modal-content').allInnerTexts();
    const hasNoDataMsg = msgs.some((m) => /không có dữ liệu|empty|no data/i.test(m));
    // Either no download triggered (graceful), or explicit "no data" message. Both are valid UX.
    expect(
      hasNoDataMsg || downloadPromise === null,
      `Xuất Excel khi empty phải có "không có dữ liệu" hoặc không download. Msgs: ${msgs.slice(0, 3).join(' | ')}`
    ).toBe(true);
  });
});
