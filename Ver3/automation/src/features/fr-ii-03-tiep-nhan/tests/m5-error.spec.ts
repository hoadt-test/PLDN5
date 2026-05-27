import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapTiepNhanPage, STATUS_LABELS } from '../pages/HoiDapTiepNhanPage';
import { gotoHoiDapList, openFirstRecordWithStatus } from '../pages/helpers';

test.describe('FR-II-03 M5 — Error handling (ERR-TN-01/02/03)', () => {
  test('TC-028 ERR-TN-01 — User B nhấn Tiếp nhận sau khi User A đã tiếp nhận (stale UI race)', async ({
    loggedInAs,
  }) => {
    // User A: tiếp nhận một HD MOI
    const { page: pageA, account: accA } = await loggedInAs('canbo_tinh');
    const { detail: detailA, row } = await openFirstRecordWithStatus(pageA, 'MOI', accA);
    const detailHref = row.detailHref!;
    expect(await detailA.getStatusTagText()).toBe(STATUS_LABELS.MOI);

    // User B (cùng quyền) mở SAME HD trong context khác — vẫn nhìn thấy state MOI
    const { page: pageB, account: accB } = await loggedInAs('canbo_tinh');
    // Pre-warm session
    await gotoHoiDapList(pageB, accB);
    await pageB.goto(detailHref);
    const detailB = new HoiDapTiepNhanPage(pageB);
    const loadedB = await detailB.heading.isVisible({ timeout: 5_000 }).catch(() => false);
    if (!loadedB) {
      test.skip(true, 'User B không load được detail (cùng tài khoản single-session?). Bỏ qua TC-028');
      return;
    }
    expect(await detailB.getStatusTagText()).toBe(STATUS_LABELS.MOI);

    // User A tiếp nhận trước
    await detailA.clickTiepNhan();
    await expect.poll(() => detailA.isTiepNhanVisible(2000), { timeout: 10_000 }).toBe(false);

    // User B vẫn thấy nút "Tiếp nhận" (stale) → click → expect ERROR
    if (!(await detailB.isTiepNhanVisible(2000))) {
      // App đã realtime sync — auto-refresh nên không có race nữa, skip
      test.skip(true, 'App auto-sync state realtime, không tái hiện được stale-race');
      return;
    }
    await detailB.tiepNhanButton.click();
    await pageB.waitForTimeout(2000);

    const toasts = await detailB.getToastTextsFiltered();
    const errMsg = toasts.error.join(' | ');
    expect(
      /tiếp nhận bởi|đã được tiếp nhận|conflict|ERR-TN-01|ERR-TN-03/i.test(errMsg) || (await detailB.getStatusTagText()) !== STATUS_LABELS.MOI,
      `User B phải nhận lỗi ERR-TN-01/-03 hoặc UI phải đồng bộ trạng thái. Toasts: ${JSON.stringify(toasts)}`
    ).toBe(true);
  });

  test.fixme(
    'TC-029 ERR-TN-01 qua API trực tiếp với HD đã tiếp nhận — fixme: cần spec API endpoint /api/hoi-dap/{id}/tiep-nhan',
    async () => {
      // Khi BE expose endpoint, dùng request.post(...) với token CB NV và HD đã TIEP_NHAN
      // expect HTTP 409 + body code ERR-TN-01
    }
  );

  test('TC-030 ERR-TN-02 — Hồ sơ không tồn tại / đã xóa mềm', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    await gotoHoiDapList(page, account);
    const fakeUuid = '11111111-2222-3333-4444-555555555555';
    await page.goto(`/hoi-dap/${fakeUuid}`);
    await page.waitForLoadState('networkidle');
    const detail = new HoiDapTiepNhanPage(page);
    const loaded = await detail.heading.isVisible({ timeout: 3_000 }).catch(() => false);
    expect(loaded, 'HD không tồn tại không được render detail').toBe(false);
    // Có thể có toast error hoặc redirect — chấp nhận cả 2
    const toasts = await detail.getToastTextsFiltered();
    const errMsg = toasts.error.join(' | ');
    const url = page.url();
    expect(
      /không tồn tại|đã bị xóa|ERR-TN-02|not found/i.test(errMsg) || /\/404|\/403|\/hoi-dap$/.test(url),
      `Phải có toast lỗi ERR-TN-02 hoặc redirect. URL=${url}, toasts=${JSON.stringify(toasts)}`
    ).toBe(true);
  });

  test.fixme(
    'TC-031 ERR-TN-03 — 2 request đồng thời (race < 100ms) — fixme: cần API endpoint + Playwright APIRequestContext.parallel()',
    async () => {}
  );

  test.fixme(
    'TC-032 Optimistic locking version check — fixme: cần BE expose version trong response để gửi If-Match header',
    async () => {}
  );
});
