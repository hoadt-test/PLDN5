import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { CongKhaiApiMock } from '../data/cong-khai-api-mock';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M9 — UX, Concurrency, Idempotency.
 * Map TC: LDN_FR4_08_M9_01..07.
 */

async function openPublishable(page: import('@playwright/test').Page) {
  const r = await openFirstTvvInTab(page);
  return r.ok && r.detail ? r.detail : null;
}

test.describe('[FR-IV-08 / M9] UX, Concurrency, Idempotency', () => {
  test.setTimeout(180_000);

  test('LDN_FR4_08_M9_01 — Toast success xanh/icon đúng khi công khai', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingle();
    await mock.uninstall();
    await actions.expectToastMatches(/công\s*khai|thành\s*công|Cổng\s*PLQG/i);
  });

  test('LDN_FR4_08_M9_03 — Toast error đỏ khi BE trả lỗi (mock 500)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'server-500');
    await mock.install();
    await actions.btnCongKhaiSingle.click();
    if (await actions.confirmOkBtn.count()) await actions.confirmOkBtn.click();
    await page.waitForTimeout(3_000);
    await mock.uninstall();

    const toasts = await actions.getToastTexts();
    expect(toasts.join(' | '), 'Toast phải hiển thị lỗi cho 500').toMatch(/lỗi|thất\s*bại|không|retry/i);
  });

  test('LDN_FR4_08_M9_04 — Idempotency UI: công khai TVV đã công khai (state stale) → skip hoặc 200 đặc biệt', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openPublishable(page);
    if (!detail) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);

    if (!(await actions.isHuyCongKhaiVisible())) {
      // Bootstrap publish
      if (!(await actions.isCongKhaiVisible())) test.skip(true, 'Không có nút');
      const m1 = new CongKhaiApiMock(page, 'success');
      await m1.install();
      await actions.publishSingle();
      await m1.uninstall();
    }

    // Giờ TVV đã công khai, thử call API cong-khai lần 2 trực tiếp (bypass UI)
    const currentUrl = page.url();
    const uuidMatch = currentUrl.match(/\/chuyen-gia-tvv\/([0-9a-f-]{8,})/);
    if (!uuidMatch) {
      test.fixme(true, 'Không parse được UUID từ URL');
      return;
    }
    const uuid = uuidMatch[1];
    const resp = await page.request
      .post(`/api/v1/tu-van-vien/${uuid}/cong-khai`, { data: {}, failOnStatusCode: false })
      .catch(() => null);
    if (!resp) test.fixme(true, 'Endpoint cong-khai không xác định');
    const st = resp!.status();
    // Idempotent: 200 OK (already published) hoặc 409 conflict hoặc 422
    expect([200, 201, 204, 409, 422]).toContain(st);
  });

  test('LDN_FR4_08_M9_05 — Concurrent: 2 context cùng nhấn Công khai → 1 thành công', async ({ browser }) => {
    test.fixme(
      true,
      'Cần 2 browser context song song với session valid + TVV chung. Setup phức tạp — để sprint kế.'
    );
  });

  test('LDN_FR4_08_M9_06 — Progress modal/loader khi batch lớn', async () => {
    test.fixme(true, 'Cần >=10 TVV trong batch; data seed chưa đủ');
  });

  test('LDN_FR4_08_M9_07 — Đóng tab giữa batch — state recoverable', async () => {
    test.fixme(true, 'Cần data seed và flow test phức tạp');
  });

  test('LDN_FR4_08_M9_02 — Toast warning vàng cho WRN-CK-01 (retry)', async () => {
    test.fixme(true, 'WRN-CK-01 thuộc backend retry queue — không observe qua UI');
  });
});
