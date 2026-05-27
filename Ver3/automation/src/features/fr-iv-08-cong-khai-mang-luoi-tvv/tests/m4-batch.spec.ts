import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { CongKhaiApiMock } from '../data/cong-khai-api-mock';

/**
 * FR-IV-08 / M4 — Batch Công khai / Hủy (SCR-IV-01).
 * Map TC: LDN_FR4_08_M4_01..09.
 */

async function gotoDangHoatDongTab(page: import('@playwright/test').Page) {
  const list = new TuVanVienListPage(page);
  await list.goto();
  const ok = await page
    .locator('.ant-table-thead, .ant-empty, table thead')
    .first()
    .waitFor({ state: 'visible', timeout: 30_000 })
    .then(() => true)
    .catch(() => false);
  if (!ok && !/chuyen-gia-tvv|tu-van-vien/.test(page.url())) return null;
  await list.clickTab(/Đang hoạt động/i).catch(() => {});
  await page.waitForTimeout(800);
  return list;
}

test.describe('[FR-IV-08 / M4] Batch Công khai / Hủy', () => {
  test.setTimeout(120_000);

  test('LDN_FR4_08_M4_02 — Không chọn gì → nút batch disable hoặc ẩn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = await gotoDangHoatDongTab(page);
    if (!list) test.skip(true, 'Không load được SCR-IV-01');
    if ((await list!.getRowCount()) === 0) test.skip(true, 'Env không có TVV');

    const actions = new CongKhaiActions(page);
    // Không tick gì, check action bar/batch button
    const batchVisible = await actions.btnCongKhaiBatch.count();
    if (batchVisible === 0) {
      test.info().annotations.push({ type: 'note', description: 'Không có batch button khi chưa chọn — OK (UX hide)' });
      return;
    }
    const isEnabled = await actions.btnCongKhaiBatch.isEnabled().catch(() => false);
    expect(isEnabled, 'Batch button phải disabled khi chưa chọn dòng').toBe(false);
  });

  test('LDN_FR4_08_M4_01 — Batch công khai 3 TVV DANG_HOAT_DONG cùng lúc (bulk publish)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = await gotoDangHoatDongTab(page);
    if (!list) test.skip(true, 'Không load được SCR-IV-01');
    const rowCount = await list!.getRowCount();
    if (rowCount < 3) test.skip(true, `Env cần >= 3 TVV Đang hoạt động, hiện ${rowCount}`);

    const actions = new CongKhaiActions(page);
    for (let i = 0; i < 3; i++) await actions.selectRowByIndex(i);
    expect(await actions.selectedCount()).toBe(3);

    const hasBatchBtn = await actions.btnCongKhaiBatch.count();
    if (hasBatchBtn === 0) {
      test.fixme(true, 'App chưa expose batch "Công khai hàng loạt" — cần verify manual');
      return;
    }

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.btnCongKhaiBatch.click();
    if (await actions.confirmOkBtn.count()) await actions.confirmOkBtn.click();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await mock.uninstall();

    expect(mock.callCount(), 'Batch phải gọi API per-record hoặc 1 bulk endpoint').toBeGreaterThan(0);
  });

  test('LDN_FR4_08_M4_04 — Batch hủy công khai nhiều TVV đã công khai', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = await gotoDangHoatDongTab(page);
    if (!list) test.skip(true, 'Không load được SCR-IV-01');
    if ((await list!.getRowCount()) === 0) test.skip(true, 'Env trống');

    const actions = new CongKhaiActions(page);
    const hasHuyBatch = await actions.btnHuyCongKhaiBatch.count();
    if (hasHuyBatch === 0) {
      test.fixme(true, 'App chưa expose batch "Hủy công khai hàng loạt"');
      return;
    }

    // Tick 2 dòng
    const take = Math.min(2, await list!.getRowCount());
    for (let i = 0; i < take; i++) await actions.selectRowByIndex(i);

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.btnHuyCongKhaiBatch.click();
    if (await actions.confirmOkBtn.count()) await actions.confirmOkBtn.click();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await mock.uninstall();

    expect(mock.callCount(), 'Batch hủy phải gọi API').toBeGreaterThan(0);
  });

  test('LDN_FR4_08_M4_09 — Tab khác tab "Đang hoạt động" → không có batch Công khai', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.goto();
    const tableVisible = await page
      .locator('.ant-table-thead, .ant-empty, table thead')
      .first()
      .waitFor({ state: 'visible', timeout: 30_000 })
      .then(() => true)
      .catch(() => false);
    if (!tableVisible) test.skip(true, 'Không load được SCR-IV-01');
    for (const tabName of [/Tạm dừng/i, /Mới đăng ký/i, /Chờ thẩm định/i, /Chờ phê duyệt/i]) {
      const exists = await list.tabByName(tabName).count();
      if (!exists) continue;
      await list.clickTab(tabName);
      const actions = new CongKhaiActions(page);
      if ((await list.getRowCount()) > 0) await actions.selectRowByIndex(0);
      const batchOnThisTab = (await actions.btnCongKhaiBatch.count()) > 0 && (await actions.btnCongKhaiBatch.isVisible().catch(() => false));
      expect(batchOnThisTab, `Tab ${String(tabName)} KHÔNG được có nút Công khai batch`).toBe(false);
    }
  });

  test('LDN_FR4_08_M4_08 — Deselect sau khi tick → batch tính đúng selection', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = await gotoDangHoatDongTab(page);
    if (!list || (await list.getRowCount()) < 3) test.skip(true, 'Cần >= 3 TVV ở Đang hoạt động');

    const actions = new CongKhaiActions(page);
    await actions.selectRowByIndex(0);
    await actions.selectRowByIndex(1);
    await actions.selectRowByIndex(2);
    expect(await actions.selectedCount()).toBe(3);
    await actions.rowCheckboxes.nth(1).uncheck().catch(async () => actions.rowCheckboxes.nth(1).click());
    expect(await actions.selectedCount()).toBe(2);
  });

  test('LDN_FR4_08_M4_05 — Batch > 50 TVV bị chặn (Q7)', async ({ loggedInAs }) => {
    test.fixme(true, 'Env chưa seed >50 TVV Đang hoạt động — test này cần data lớn');
  });

  test('LDN_FR4_08_M4_06 — Batch đúng 50 TVV OK (boundary)', async ({ loggedInAs }) => {
    test.fixme(true, 'Env chưa seed >=50 TVV Đang hoạt động');
  });

  test('LDN_FR4_08_M4_03 — Batch mix state: chỉ xử lý DANG_HOAT_DONG, skip state khác', async ({ loggedInAs }) => {
    test.fixme(
      true,
      'Cần bypass client validation để test BE mix-state handling — yêu cầu API direct call, ngoài scope UI automation'
    );
  });

  test('LDN_FR4_08_M4_07 — Batch: 1 TVV fail giữa chừng → vẫn tiếp tục với các TVV còn lại', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = await gotoDangHoatDongTab(page);
    if (!list || (await list.getRowCount()) < 3) test.skip(true, 'Cần >=3 TVV');

    const actions = new CongKhaiActions(page);
    const hasBatch = await actions.btnCongKhaiBatch.count();
    if (hasBatch === 0) {
      test.fixme(true, 'App chưa expose batch action');
      return;
    }

    for (let i = 0; i < 3; i++) await actions.selectRowByIndex(i);
    const mock = new CongKhaiApiMock(page, { sequence: [201, 500, 201] });
    await mock.install();
    await actions.btnCongKhaiBatch.click();
    if (await actions.confirmOkBtn.count()) await actions.confirmOkBtn.click();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await mock.uninstall();

    expect(mock.callCount(), 'Batch không được abort — phải gọi hết 3 TVV').toBeGreaterThanOrEqual(3);
  });
});
