import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTiepNhanPage } from '../pages/TimKiemTiepNhanPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { todayDdMmYyyy } from '../../../shared/utils/data-generator';

test.describe('FR-II-05 M03 — Filter Bar UI', () => {
  test('TC-013 Filter-bar render đủ 5 input + nút Tìm + Xóa bộ lọc', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await expect(p.keywordInput, 'Từ khóa input visible').toBeVisible();
    await expect(p.linhVucSelect, 'Lĩnh vực select visible').toBeVisible();
    await expect(p.kenhSelect, 'Kênh select visible').toBeVisible();
    await expect(p.fromDateInput, 'Từ ngày input visible').toBeVisible();
    await expect(p.toDateInput, 'Đến ngày input visible').toBeVisible();
    await expect(p.searchButton, 'Nút Tìm kiếm visible').toBeVisible();
    await expect(p.clearFilterButton, 'Nút Xóa bộ lọc visible').toBeVisible();
  });

  test('TC-014 Dropdown Lĩnh vực load options từ DANH_MUC (ít nhất 1 option)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.linhVucSelect.click();
    const opts = page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option');
    await opts.first().waitFor({ timeout: 5_000 }).catch(() => {});
    const count = await opts.count();
    expect(count, 'Dropdown Lĩnh vực phải có ≥1 option').toBeGreaterThan(0);
    await page.keyboard.press('Escape');
  });

  test('TC-015 Dropdown Kênh tiếp nhận có options', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.kenhSelect.click();
    const opts = page.locator('.ant-select-dropdown:not(.ant-select-dropdown-hidden) .ant-select-item-option');
    await opts.first().waitFor({ timeout: 5_000 }).catch(() => {});
    const texts = await opts.allInnerTexts();
    expect(texts.length, 'Dropdown Kênh có ≥1 option').toBeGreaterThan(0);
    await page.keyboard.press('Escape');
  });

  test('TC-016 Datepicker accept format dd/mm/yyyy', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const today = todayDdMmYyyy(0);
    await p.fillFromDate(today);
    const val = await p.fromDateInput.inputValue();
    expect(val, `Từ ngày accepted format dd/mm/yyyy — got "${val}"`).toMatch(/\d{2}\/\d{2}\/\d{4}/);
  });

  test('TC-017 Nút Xóa bộ lọc reset filters', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.typeKeyword('test_keyword');
    await p.fillFromDate(todayDdMmYyyy(-7));
    await p.clickClearFilter();

    const kw = await p.keywordInput.inputValue();
    const fd = await p.fromDateInput.inputValue();
    expect(kw, 'Keyword cleared').toBe('');
    expect(fd, 'From date cleared').toBe('');
  });
});

test.describe('FR-II-05 M04 — Validation Input', () => {
  test('TC-018 ERR-HD-TK-01 — tu_ngay > den_ngay', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fillFromDate(todayDdMmYyyy(5));
    await p.fillToDate(todayDdMmYyyy(-5));

    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();

    // Spec: ERR-HD-TK-01 "Ngày bắt đầu phải trước ngày kết thúc". Form PHẢI không submit → no API call hoặc API 400.
    const errInline = await page
      .locator('.ant-form-item-explain-error, .ant-form-item-has-error')
      .allInnerTexts()
      .catch(() => []);
    const hasErrorMsg = errInline.some((t) => /ngày bắt đầu|ngày kết thúc|nhỏ hơn/i.test(t));
    const apiRejected = api.get4xx().some((e) => e.status === 400 || e.status === 422);

    expect(
      hasErrorMsg || apiRejected,
      `ERR-HD-TK-01 chưa được enforce. Errors inline: ${JSON.stringify(errInline)} / API 4xx: ${JSON.stringify(api.get4xx().map((e) => e.status))}`
    ).toBe(true);
  });

  test('TC-019 BVA — tu_ngay = den_ngay (boundary hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const d = todayDdMmYyyy(0);
    await p.fillFromDate(d);
    await p.fillToDate(d);

    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();

    expect(api.get5xx(), `No 5xx when tu=den:\n${api.summary()}`).toEqual([]);
    const errors = await page.locator('.ant-form-item-explain-error').allInnerTexts().catch(() => []);
    expect(
      errors.filter((e) => /nhỏ hơn|phải trước/i.test(e)),
      `tu=den hợp lệ không được báo lỗi. Errors: ${JSON.stringify(errors)}`
    ).toEqual([]);
  });

  test('TC-020 BVA — keyword 200 ký tự (boundary max)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const long200 = 'a'.repeat(200);
    await p.typeKeyword(long200);
    const actual = await p.keywordInput.inputValue();
    expect(actual.length, `Input accept ≥200 chars — got ${actual.length}`).toBeGreaterThanOrEqual(200);

    const api = new ApiMonitor(page);
    api.start();
    await p.clickSearch();
    api.stop();
    expect(api.get5xx(), `No 5xx with 200-char keyword:\n${api.summary()}`).toEqual([]);
  });

  test('TC-021 BVA — keyword 201 ký tự bị truncate hoặc reject', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    const long201 = 'b'.repeat(201);
    await p.typeKeyword(long201);
    const actual = await p.keywordInput.inputValue();
    // Input có maxlength=200 → phải truncate về 200
    expect(
      actual.length,
      `Input maxlength=200 phải truncate 201 → 200 — got ${actual.length}`
    ).toBeLessThanOrEqual(200);
  });

  test('TC-022 Date sai format bị reject', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const p = new TimKiemTiepNhanPage(page);
    await p.navigateViaMenu();
    await p.goToTiepNhanTab();

    await p.fromDateInput.click();
    await p.fromDateInput.fill('32/13/2026');
    await page.keyboard.press('Escape');

    const val = await p.fromDateInput.inputValue();
    expect(
      val,
      `Input invalid date phải bị clear hoặc giữ placeholder — got "${val}"`
    ).not.toBe('32/13/2026');
  });
});
