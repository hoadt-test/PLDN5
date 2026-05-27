import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';
import { todayDdMmYyyy, uniqKeyword } from '../../../shared/utils/data-generator';

test.describe('FR-II-09 M7 — Empty State & Error Handling', () => {
  test('LDN_FR2_09_ERR_01 — Validation tu_ngay > den_ngay → ERR-HD-TK-01', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    await list.fillFromDate(todayDdMmYyyy(10));
    await list.fillToDate(todayDdMmYyyy(-10));
    await list.clickSearch();

    const toasts = await list.getToastErrors();
    const inline = await list.getFromDateValidationMessage();
    const hasValidation =
      toasts.some((t) => /ngày/i.test(t)) || /ngày|hợp lệ|trước|kết thúc|bắt đầu/i.test(inline);

    expect(
      hasValidation,
      `Phải có ERR-HD-TK-01 khi tu>den. Toasts=${JSON.stringify(toasts)} inline="${inline}"`
    ).toBe(true);
  });

  test('LDN_FR2_09_ERR_02 — Empty state INF-HD-TK-01 khi filter không match', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    await list.typeKeyword(uniqKeyword('no_match'));
    await list.clickSearch();

    const empty = await list.isEmpty();
    const total = await list.getPaginationTotal();
    expect(empty || total === 0, `Keyword không match phải trả empty state. total=${total}`).toBe(true);
    const empText = (await page.locator('.ant-empty-description, .ant-table-placeholder').allInnerTexts()).join(' ');
    expect(
      /Không|No|trống/i.test(empText) || empty,
      `Phải hiển thị empty state text. Actual: "${empText.slice(0, 100)}"`
    ).toBe(true);
  });

  test('LDN_FR2_09_ERR_03 — Load danh sách: phân trang hoạt động khi network tốt', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const total = await list.getPaginationTotal();
    expect(total !== null, 'Pagination total phải đọc được → không crash khi load').toBe(true);
  });

  test('LDN_FR2_09_ERR_04 — Click Làm mới giữ filter hiện tại', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    // Use keyword likely to produce consistent rows (uses existing data)
    const rowsBefore = await list.getRowsData();
    const sampleKw = rowsBefore.length > 0 ? (rowsBefore[0].maHd.split('-')[0] || 'HD') : 'HD';
    await list.typeKeyword(sampleKw);
    await list.clickSearch();
    const kwInputBefore = await list.keywordInput.inputValue();
    const totalBefore = (await list.getPaginationTotal()) ?? (await list.getRowCount());

    await list.clickRefresh();
    const kwInputAfter = await list.keywordInput.inputValue();
    const totalAfter = (await list.getPaginationTotal()) ?? (await list.getRowCount());

    // SRS Q8: Nút Làm mới giữ filter. Nhưng app có thể clear filter → document as bug.
    const filterPreserved = kwInputBefore === kwInputAfter;
    expect(
      filterPreserved && totalAfter === totalBefore,
      `Làm mới phải giữ filter. kwBefore="${kwInputBefore}" kwAfter="${kwInputAfter}" totalBefore=${totalBefore} totalAfter=${totalAfter}`
    ).toBe(true);
  });

  test('LDN_FR2_09_ERR_05 — Dataset rỗng hoặc có dữ liệu đều không crash', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));

    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    await list.getRowCount();
    await list.getPaginationTotal();
    expect(errors, `Không được có JS error khi load tab Hoàn thành. Errors: ${errors.join(';')}`).toEqual([]);
  });
});
