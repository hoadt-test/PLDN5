import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { CongKhaiApiMock } from '../data/cong-khai-api-mock';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M3 — Single Hủy công khai (SCR-IV-03).
 * Map TC: LDN_FR4_08_M3_01..04.
 */

async function openAnyDangHoatDong(page: import('@playwright/test').Page) {
  const r = await openFirstTvvInTab(page);
  if (!r.ok) return null;
  return { list: r.list, detail: r.detail! };
}

test.describe('[FR-IV-08 / M3] Single Hủy công khai', () => {
  test.setTimeout(120_000);

  test('LDN_FR4_08_M3_01 — Happy: Hủy công khai TVV đang công khai', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAnyDangHoatDong(page);
    if (!opened) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);

    if (!(await actions.isHuyCongKhaiVisible())) {
      // Bootstrap: cần 1 TVV đang công khai → tự public trước bằng mock
      if (!(await actions.isCongKhaiVisible())) test.skip(true, 'Không có nút Công khai/Hủy — role hoặc state sai');
      const bootstrapMock = new CongKhaiApiMock(page, 'success');
      await bootstrapMock.install();
      await actions.publishSingle();
      await bootstrapMock.uninstall();
      await page.waitForTimeout(500);
    }

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.unpublishSingle();
    await mock.uninstall();

    expect(mock.callCount(), 'Phải có call API hủy công khai').toBeGreaterThan(0);
    const method = mock.lastCall()!.method;
    expect(['DELETE', 'POST', 'PUT']).toContain(method);
    await actions.expectToastMatches(/(hủy|huỷ|gỡ)\s*công\s*khai|removed|đã\s*hủy|thành\s*công/i);
    // Nút phải đổi về "Công khai" sau unpublish
    const backToPublish = await actions.isCongKhaiVisible();
    expect(backToPublish, 'Sau hủy công khai, nút phải quay về "Công khai"').toBe(true);
  });

  test('LDN_FR4_08_M3_02 — Hủy confirm modal → không gọi API', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAnyDangHoatDong(page);
    if (!opened) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);

    if (!(await actions.isHuyCongKhaiVisible())) test.skip(true, 'TVV không ở state đã công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.btnHuyCongKhaiSingle.click();
    await expect(actions.confirmModal).toBeVisible({ timeout: 5000 });
    await actions.confirmCancelBtn.click();
    await page.waitForTimeout(500);
    expect(mock.callCount(), 'Không được gọi API khi cancel confirm').toBe(0);
    await mock.uninstall();
  });

  test('LDN_FR4_08_M3_03 — Modal Hủy công khai KHÔNG có textarea lý do (Q4)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAnyDangHoatDong(page);
    if (!opened) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isHuyCongKhaiVisible())) test.skip(true, 'TVV chưa công khai');

    await actions.btnHuyCongKhaiSingle.click();
    await expect(actions.confirmModal).toBeVisible({ timeout: 5000 });
    const textareaCount = await actions.confirmModal.locator('textarea, input[type="text"]').count();
    expect(textareaCount, 'Modal Hủy công khai KHÔNG cần field lý do (Q4)').toBe(0);
    await actions.confirmCancelBtn.click();
  });

  test('LDN_FR4_08_M3_04 — Hủy xong → tái công khai OK (idempotent state machine)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAnyDangHoatDong(page);
    if (!opened) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);

    // Bootstrap to published state
    if (!(await actions.isHuyCongKhaiVisible())) {
      if (!(await actions.isCongKhaiVisible())) test.skip(true, 'Không có nút');
      const bootstrap = new CongKhaiApiMock(page, 'success');
      await bootstrap.install();
      await actions.publishSingle();
      await bootstrap.uninstall();
    }

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.unpublishSingle();
    await page.waitForTimeout(500);
    expect(await actions.isCongKhaiVisible(), 'Sau hủy, nút Công khai phải hiện lại').toBe(true);
    await actions.publishSingle();
    await mock.uninstall();
    expect(mock.callCount(), 'Phải có >=2 calls (1 unpublish + 1 republish)').toBeGreaterThanOrEqual(2);
    expect(await actions.isHuyCongKhaiVisible(), 'Tái công khai → nút quay về Hủy công khai').toBe(true);
  });
});
