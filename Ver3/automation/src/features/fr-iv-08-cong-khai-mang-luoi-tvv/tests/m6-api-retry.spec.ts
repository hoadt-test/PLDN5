import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { CongKhaiApiMock } from '../data/cong-khai-api-mock';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M6 — API Outbound + Retry (Cổng PLQG).
 * Map TC: LDN_FR4_08_M6_01..13.
 *
 * Các test này phụ thuộc FE có call endpoint publish. Nếu FE chưa ready → fixme.
 * Behavior retry + backoff thuộc về BE (outbound queue) — FE chỉ thấy success/warning toast.
 */

async function openPublishable(page: import('@playwright/test').Page) {
  const r = await openFirstTvvInTab(page);
  return r.ok && r.detail ? r.detail : null;
}

test.describe('[FR-IV-08 / M6] API Outbound + Retry', () => {
  test.setTimeout(180_000);

  test('LDN_FR4_08_M6_01 — API 2xx → commit local state (nút đổi thành Hủy công khai)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai — cần TVV chưa công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingle();
    await mock.uninstall();

    expect(mock.callCount()).toBeGreaterThan(0);
    expect(mock.lastCall()!.status).toBe(201);
    expect(await actions.isHuyCongKhaiVisible(), 'Sau 2xx phải commit state → nút Hủy công khai').toBe(true);
  });

  test('LDN_FR4_08_M6_05 — API 401 (token hết hạn) → không retry + cảnh báo', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'unauthorized-401');
    await mock.install();
    await actions.btnCongKhaiSingle.click();
    if (await actions.confirmOkBtn.count()) await actions.confirmOkBtn.click();
    await page.waitForTimeout(3_000);
    await mock.uninstall();

    // Không retry → chỉ 1 call
    expect(mock.callCount(), '401 phải STOP retry (Q9)').toBe(1);
    const toasts = await actions.getToastTexts();
    const joined = toasts.join(' | ');
    expect(joined, 'Phải có toast cảnh báo lỗi 401').toMatch(/lỗi|thất\s*bại|không\s*có\s*quyền|token/i);
  });

  test('LDN_FR4_08_M6_06 — API 400 (payload sai) → stop retry + log', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'bad-request-400');
    await mock.install();
    await actions.btnCongKhaiSingle.click();
    if (await actions.confirmOkBtn.count()) await actions.confirmOkBtn.click();
    await page.waitForTimeout(3_000);
    await mock.uninstall();

    expect(mock.callCount(), '400 phải STOP retry').toBe(1);
    const toasts = await actions.getToastTexts();
    expect(toasts.join(' | '), 'Phải có toast báo lỗi').toMatch(/lỗi|thất\s*bại|không\s*hợp\s*lệ/i);
  });

  test('LDN_FR4_08_M6_10 — Payload KHÔNG chứa PII (CMND/CCCD, email, SĐT)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingle();
    await mock.uninstall();

    const body = mock.lastCall()?.postData || '';
    test.info().annotations.push({ type: 'payload', description: body.slice(0, 500) });
    expect(body, 'Payload không chứa chuỗi 9-12 chữ số (CMND/CCCD)').not.toMatch(/\b\d{9,12}\b/);
    expect(body, 'Payload không chứa SĐT 10-11 chữ số bắt đầu 0').not.toMatch(/\b0\d{9,10}\b/);
    expect(body, 'Payload không chứa email gmail/yahoo').not.toMatch(/@(gmail|yahoo|outlook|hotmail)\./i);
  });

  test('LDN_FR4_08_M6_09 — Header auth: request gửi đi có credentials từ app (Cookie/Authorization)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    let capturedHeaders: Record<string, string> | null = null;
    await page.route(/\/(api|rest)\/[^/]+\/(tu-van-vien|tvv|chuyen-gia-tvv)\/.+\/cong-khai/i, async (route) => {
      capturedHeaders = await route.request().allHeaders();
      await route.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ success: true }) });
    });
    await actions.publishSingle();
    await page.unroute(/\/(api|rest)\/[^/]+\/(tu-van-vien|tvv|chuyen-gia-tvv)\/.+\/cong-khai/i).catch(() => {});

    expect(capturedHeaders, 'Phải bắt được request').toBeTruthy();
    const headersJson = JSON.stringify(capturedHeaders);
    expect(headersJson, 'Request phải có credential: cookie hoặc authorization hoặc x-user').toMatch(
      /cookie|authorization|x-user|x-token|x-csrf/i
    );
  });

  test('LDN_FR4_08_M6_12 — API hủy công khai 2xx → state update', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);

    // Bootstrap publish
    if (!(await actions.isHuyCongKhaiVisible())) {
      if (!(await actions.isCongKhaiVisible())) test.skip(true, 'Không có button');
      const m1 = new CongKhaiApiMock(page, 'success');
      await m1.install();
      await actions.publishSingle();
      await m1.uninstall();
    }

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.unpublishSingle();
    await mock.uninstall();
    expect(mock.callCount()).toBeGreaterThan(0);
    expect(await actions.isCongKhaiVisible(), 'Sau unpublish, nút phải quay về Công khai').toBe(true);
  });

  // Các test dưới liên quan retry policy backend — UI không quan sát được trực tiếp
  test('LDN_FR4_08_M6_02 — API 500 lần 1 → retry lần 2 OK', async () => {
    test.fixme(true, 'Retry logic thuộc backend queue. UI chỉ thấy final toast. Cần admin queue visibility.');
  });
  test('LDN_FR4_08_M6_03 — API 500 × 3 → WRN-CK-01 + queue reconciliation', async () => {
    test.fixme(true, 'Backend retry queue - không observe qua UI');
  });
  test('LDN_FR4_08_M6_04 — API timeout >30s × 3 attempts', async () => {
    test.fixme(true, 'Backend timeout handling - không observe qua FE mock');
  });
  test('LDN_FR4_08_M6_07 — API network/DNS fail → retry 3 lần', async () => {
    test.fixme(true, 'Backend DNS handling');
  });
  test('LDN_FR4_08_M6_08 — Backoff 1s/5s/15s', async () => {
    test.fixme(true, 'Cần observe queue log - ngoài scope UI');
  });
  test('LDN_FR4_08_M6_11 — Queue reconciliation nightly', async () => {
    test.fixme(true, 'Backend cron job - cần admin API');
  });
  test('LDN_FR4_08_M6_13 — API gỡ 404 (Cổng PLQG không thấy record) → vẫn commit local', async () => {
    test.fixme(true, 'Backend out-of-sync handling - cần admin endpoint');
  });
});
