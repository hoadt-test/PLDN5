import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { BaoCaoStatisticsPage } from '../pages/BaoCaoStatisticsPage';

test.describe('FR-II-10 / M2 — Filter Bar UI', () => {
  test('TC-001: Render đầy đủ control filter (Loại BC, Kỳ BC, Thời gian, Đơn vị)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();

    await expect(bc.loaiBaoCaoCombobox).toBeVisible();
    await expect(bc.kyBaoCaoCombobox).toBeVisible();
    await expect(bc.thoiGianLabel).toBeVisible();
    await expect(bc.donViInput).toBeVisible();

    await expect(bc.xemBaoCaoButton).toBeEnabled();
  });

  test('TC-006: Kỳ báo cáo mặc định = "Tháng"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();

    const text = await bc.kyBaoCaoCombobox.locator('..').innerText();
    expect(text).toMatch(/Tháng/);
  });

  test('TC-033: Nút Xuất Excel/Word disabled trước khi "Xem báo cáo"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();
    await bc.expectExportButtonsDisabledBeforeView();
  });

  test('TC-LBC-01: Dropdown "Loại báo cáo" PHẢI có options khi có data từ API', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();

    const apiResp = await bc.fetchLoaiBaoCaoApiResponse();
    test.info().annotations.push({ type: 'api-loai-baocao', description: JSON.stringify(apiResp) });

    await bc.openLoaiBaoCaoDropdown();
    const options = await bc.getLoaiBaoCaoOptions();

    expect(
      options.length,
      `UI dropdown phải render options khi backend có data. API status=${apiResp?.status} bytes=${apiResp?.bodyChars}. Options visible: ${JSON.stringify(options)}`
    ).toBeGreaterThan(0);
  });

  test('TC-LBC-02: Có option chứa "hỏi đáp" / "vướng mắc" (UC120)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();

    await bc.openLoaiBaoCaoDropdown();
    const options = await bc.getLoaiBaoCaoOptions();

    expect(options.length, 'Dropdown phải có ít nhất 1 option').toBeGreaterThan(0);
    const hasHoiDap = options.some((o) => /hỏi đáp|vướng mắc|UC120/i.test(o));
    expect(hasHoiDap, `Phải có option BC hỏi đáp. Found: ${JSON.stringify(options)}`).toBe(true);
  });
});
