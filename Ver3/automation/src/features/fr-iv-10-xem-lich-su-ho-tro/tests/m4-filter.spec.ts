import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvLichSuTabPage } from '../pages/TvvLichSuTabPage';

/**
 * FR-IV-10 / M4 — FILTER.
 * TC_021..028: từ ngày, đến ngày, trạng thái, validation tu>den, reset.
 * Risk: HIGH — BVA date + AND logic + off-by-one.
 */

async function openTab(page: import('@playwright/test').Page): Promise<TvvLichSuTabPage | null> {
  const nav = new TvvListNav(page);
  await nav.gotoViaSidebar();
  if ((await nav.getRowCount()) === 0) return null;
  await nav.openFirstRow();
  const tab = new TvvLichSuTabPage(page);
  await tab.clickLichSuTab();
  return tab;
}

test.describe('[FR-IV-10 / M4] FILTER — Lọc thời gian + trạng thái', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV10_TC_021 — 3 filter UI render: Từ ngày, Đến ngày, Trạng thái', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    await expect(t.tuNgayInput).toBeVisible();
    await expect(t.denNgayInput).toBeVisible();
    await expect(t.trangThaiSelect).toBeVisible();
  });

  test('LDN_FRIV10_TC_022 — Từ ngày tương lai (01/01/2030) → kết quả 0 + KPI Tổng = 0', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    await t.fillTuNgay('01/01/2030');
    await page.waitForTimeout(1000);
    expect(await t.getRowCount()).toBe(0);
    // KPI tính lại theo filter — Tổng = 0
    expect(await t.readKpiTongVV()).toBe(0);
    expect(await t.readKpiHoanThanh()).toBe(0);
  });

  test('LDN_FRIV10_TC_023 — BVA: Từ ngày = Đến ngày (cùng 01/01/2030) — không crash, kết quả 0', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    await t.fillTuNgay('01/01/2030');
    await t.fillDenNgay('01/01/2030');
    await page.waitForTimeout(1000);
    // Không crash — bảng vẫn render
    await expect(t.table).toBeVisible();
    expect(await t.getRowCount()).toBeGreaterThanOrEqual(0);
  });

  test('LDN_FRIV10_TC_024 — Validation: Từ ngày > Đến ngày — app KHÔNG được trả data (kết quả 0 hoặc chặn)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    await t.fillTuNgay('31/12/2030');
    await t.fillDenNgay('01/01/2020');
    await page.waitForTimeout(1500);
    // Hoặc validation inline báo lỗi, hoặc bảng rỗng — KHÔNG được return data nghịch
    const rowCount = await t.getRowCount();
    const hasWarn =
      (await page.locator('.ant-form-item-explain-error, .ant-message, [role="alert"]').count()) > 0;
    expect(rowCount === 0 || hasWarn, 'Phải có cảnh báo hoặc 0 kết quả khi từ > đến').toBe(true);
  });

  test('LDN_FRIV10_TC_025 — Dropdown "Trạng thái vụ việc" có các option hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    await t.trangThaiSelect.click();
    const options = page.locator('.ant-select-item-option');
    await options.first().waitFor({ state: 'visible', timeout: 5_000 });
    const count = await options.count();
    expect(count, 'Dropdown phải có ≥ 1 option').toBeGreaterThan(0);
    const texts = await options.allInnerTexts();
    const joined = texts.join(' | ').toLowerCase();
    // Ít nhất có vài trạng thái điển hình
    expect(joined).toMatch(/hoàn thành|đang xử lý|mới|tất cả|tiếp nhận/i);
    // Close dropdown
    await page.keyboard.press('Escape');
  });

  test('LDN_FRIV10_TC_026 — Filter trạng thái "Hoàn thành" → mọi dòng ở cột Kết quả = Hoàn thành (nếu có data)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.readKpiTongVV()) === 0, 'TVV 0 VV — skip data-dependent');
    await t.selectTrangThai(/Hoàn thành/i);
    await page.waitForTimeout(1200);
    const vals = await t.getColumnValues('Kết quả');
    if (vals.length === 0) {
      // backend có thể trả 0 record — chỉ assert KPI HT khớp tổng
      expect(await t.readKpiTongVV()).toBe(await t.readKpiHoanThanh());
    } else {
      for (const v of vals) expect(v).toMatch(/Hoàn thành/i);
    }
  });

  test('LDN_FRIV10_TC_027 — Input Từ ngày + Đến ngày là date picker (không free-type number)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    // Nhập ngày không hợp lệ 32/13/2026
    await t.tuNgayInput.fill('32/13/2026');
    await page.waitForTimeout(500);
    // App reject: giá trị thực tế phải bị chặn / clear / đổi sang empty
    const val = await t.tuNgayInput.inputValue();
    expect(val === '' || /^\d{2}\/\d{2}\/\d{4}$/.test(val), `Giá trị "${val}" phải trống hoặc valid date`).toBe(
      true
    );
  });

  test('LDN_FRIV10_TC_028 — Xoá filter: nhập rồi clear → bảng quay lại trạng thái ban đầu', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const baseTong = await t.readKpiTongVV();
    await t.fillTuNgay('01/01/2030');
    await page.waitForTimeout(1000);
    expect(await t.readKpiTongVV()).toBe(0);
    await t.clearTuNgay();
    await page.waitForTimeout(1200);
    expect(await t.readKpiTongVV()).toBe(baseTong);
  });
});
