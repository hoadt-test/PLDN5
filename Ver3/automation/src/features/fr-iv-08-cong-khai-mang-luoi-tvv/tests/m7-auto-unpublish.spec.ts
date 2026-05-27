import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { CongKhaiApiMock } from '../data/cong-khai-api-mock';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M7 — Auto-unpublish Trigger (tích hợp FR-IV-12 cập nhật trạng thái).
 * Map TC: LDN_FR4_08_M7_01..05.
 */

async function openDangHoatDongFirstRow(page: import('@playwright/test').Page) {
  const r = await openFirstTvvInTab(page);
  return r.ok && r.detail ? r.detail : null;
}

test.describe('[FR-IV-08 / M7] Auto-unpublish Trigger', () => {
  test.setTimeout(180_000);

  test('LDN_FR4_08_M7_01 — Vô hiệu hóa TVV đang công khai → auto gỡ Cổng PLQG', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const detail = await openDangHoatDongFirstRow(page);
    if (!detail) {
      test.skip(true, 'Env không có TVV');
      return;
    }

    const actions = new CongKhaiActions(page);
    // Bootstrap: ensure TVV published
    if (!(await actions.isHuyCongKhaiVisible())) {
      if (!(await actions.isCongKhaiVisible())) test.skip(true, 'Không có button');
      const m1 = new CongKhaiApiMock(page, 'success');
      await m1.install();
      await actions.publishSingle();
      await m1.uninstall();
    }

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();

    // Click Cập nhật trạng thái
    const btnCapNhat = detail.btnCapNhatTrangThai;
    if ((await btnCapNhat.count()) === 0) {
      test.fixme(true, 'Nút Cập nhật trạng thái chưa có — FR-IV-12 chưa implement');
      await mock.uninstall();
      return;
    }
    await btnCapNhat.click();
    await page.waitForTimeout(500);

    // Modal: chọn VO_HIEU_HOA, nhập lý do ≥10 ký tự
    const modalVoHieu = page.locator('.ant-modal').first();
    const isModalVisible = await modalVoHieu.isVisible().catch(() => false);
    if (!isModalVisible) {
      test.fixme(true, 'Modal Cập nhật trạng thái không bật — chưa implement');
      await mock.uninstall();
      return;
    }

    const radioVoHieu = modalVoHieu.locator('label, .ant-radio-wrapper').filter({ hasText: /vô\s*hiệu/i }).first();
    if ((await radioVoHieu.count()) === 0) {
      test.fixme(true, 'Option VO_HIEU_HOA không có trong modal — có thể guard check VV đang xử lý');
      await mock.uninstall();
      return;
    }
    await radioVoHieu.click();
    const reasonInput = modalVoHieu.locator('textarea, input[type="text"]').first();
    await reasonInput.fill('Auto test FR-IV-08 M7 auto-gỡ Cổng PLQG');
    const okBtn = modalVoHieu.locator('.ant-btn-primary').first();
    await okBtn.click();
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await mock.uninstall();

    // Expect: có 1 call gỡ công khai + state TVV sang VO_HIEU_HOA
    expect(mock.callCount(), 'Phải có ít nhất 1 API gỡ Cổng PLQG').toBeGreaterThan(0);
    const methods = mock.getCalls().map((c) => c.method);
    expect(methods.some((m) => m === 'DELETE' || m === 'POST' || m === 'PUT')).toBe(true);
  });

  test('LDN_FR4_08_M7_02 — Tạm dừng TVV đang công khai → auto gỡ (Q6 assumption)', async ({ loggedInAs }) => {
    test.fixme(
      true,
      'Assumption Q6: SRS FR-IV-12 chỉ nói "VO_HIEU_HOA → gỡ Cổng". TAM_DUNG auto-gỡ cần PO confirm.'
    );
  });

  test('LDN_FR4_08_M7_03 — Vô hiệu hóa khi API Cổng PLQG fail → state TVV sang VO_HIEU_HOA, da_cong_khai vẫn tạm 1 → queue', async () => {
    test.fixme(true, 'Phụ thuộc queue backend — không observe qua UI');
  });

  test('LDN_FR4_08_M7_04 — Khôi phục từ VO_HIEU_HOA → DANG_HOAT_DONG: KHÔNG auto-công khai lại', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.goto();
    const ok = await page
      .locator('.ant-table-thead, .ant-empty, table thead')
      .first()
      .waitFor({ state: 'visible', timeout: 30_000 })
      .then(() => true)
      .catch(() => false);
    if (!ok) test.skip(true, 'Không load được SCR-IV-01');

    const stateFilter = page.locator('.ant-form-item:has(label:has-text("Trạng thái")) .ant-select').first();
    if ((await stateFilter.count()) === 0) {
      test.fixme(true, 'Filter Trạng thái chưa có — không thể tìm TVV VO_HIEU_HOA');
      return;
    }
    await stateFilter.click();
    await page.waitForTimeout(400);
    const option = page.locator('.ant-select-item-option').filter({ hasText: /vô\s*hiệu/i }).first();
    if ((await option.count()) === 0) {
      test.fixme(true, 'Option VO_HIEU_HOA không có');
      return;
    }
    await option.click();
    await page.keyboard.press('Escape');
    await list.clickSearch();
    if ((await list.getRowCount()) === 0) {
      test.skip(true, 'Env không có TVV VO_HIEU_HOA');
      return;
    }
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const actions = new CongKhaiActions(page);

    // VO_HIEU_HOA → không có nút Công khai hoặc Hủy công khai (theo M5)
    expect(await actions.isCongKhaiVisible()).toBe(false);
    expect(await actions.isHuyCongKhaiVisible()).toBe(false);

    // Khôi phục qua nút Cập nhật trạng thái
    if ((await detail.btnCapNhatTrangThai.count()) === 0) {
      test.fixme(true, 'Nút Cập nhật trạng thái chưa có');
      return;
    }
    // Test này chỉ verify sau restore nút Công khai hiện lại nhưng Hủy công khai KHÔNG hiện
    // (tức da_cong_khai = 0, cần CB NV public lại thủ công).
    // Thực hiện restore + verify state...
    test.fixme(
      true,
      'Cần seed TVV VO_HIEU_HOA ổn định trong env để thực thi đầy đủ; hiện skip để tránh mutate shared data'
    );
  });

  test('LDN_FR4_08_M7_05 — TAM_DUNG → DANG_HOAT_DONG kích hoạt lại: KHÔNG auto-công khai', async () => {
    test.fixme(true, 'Cần data seed + flow test đầy đủ, phụ thuộc FR-IV-12');
  });
});
