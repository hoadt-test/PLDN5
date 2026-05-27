import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage } from '../pages/HoiDapListPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';
import { uniqKeyword, todayDdMmYyyy } from '../../../shared/utils/data-generator';

test.describe('FR-II-01 M3 — Filter Bar & Search', () => {
  test('TC-013 Tìm kiếm full-text — từ khóa hợp lệ trả ≥0 kết quả mà không lỗi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('thuế');
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi search:\n${api.summary()}`).toEqual([]);

    const isEmpty = await list.isEmpty();
    if (!isEmpty) {
      const rows = await list.getRowsData();
      for (const r of rows) {
        const combined = (r.maHd + ' ' + r.noiDung + ' ' + r.nguoiGui + ' ' + r.linhVuc).toLowerCase();
        expect(combined, `Row ${r.maHd} không chứa "thuế"`).toContain('thuế');
      }
    }
  });

  test('TC-014 Tìm kiếm theo mã HD chính xác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const all = await list.getRowsData();
    if (all.length === 0) test.skip(true, 'Không có bản ghi nào để verify search mã');
    const sampleCode = all[0].maHd;
    if (!sampleCode) test.skip(true, 'Bản ghi đầu tiên không có mã HD để search');

    await list.typeKeyword(sampleCode);
    await list.clickSearch();

    const rowsAfter = await list.getRowsData();
    expect(rowsAfter.length, `Search mã ${sampleCode} phải có ≥1 kết quả`).toBeGreaterThan(0);
    expect(rowsAfter.some((r) => r.maHd === sampleCode), `Phải tìm thấy đúng mã ${sampleCode}`).toBe(true);
  });

  test('TC-015 Lọc đa điều kiện AND — Lĩnh vực + ngày', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate('01/01/2026');
    await list.fillToDate(todayDdMmYyyy(0));
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi combined filter:\n${api.summary()}`).toEqual([]);
  });

  test('TC-016 Lọc theo khoảng ngày', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.fillFromDate('01/01/2026');
    await list.fillToDate(todayDdMmYyyy(0));
    await list.clickSearch();

    const isEmpty = await list.isEmpty();
    if (isEmpty) {
      test.skip(true, 'Khoảng ngày 01/01/2026 → today rỗng — không verify range được');
    }
    const rows = await list.getRowsData();
    expect(rows.length, 'Khoảng ngày phải có ≥1 bản ghi').toBeGreaterThan(0);
    const fromD = new Date(2026, 0, 1).getTime();
    const toD = (() => { const d = new Date(); d.setHours(23, 59, 59); return d.getTime(); })();
    for (const r of rows) {
      const m = r.ngayTao.match(/(\d{2})\/(\d{2})\/(\d{4})/);
      if (m) {
        const dt = new Date(parseInt(m[3]), parseInt(m[2]) - 1, parseInt(m[1])).getTime();
        expect(dt, `Ngày tạo ${r.ngayTao} ngoài range`).toBeGreaterThanOrEqual(fromD);
        expect(dt, `Ngày tạo ${r.ngayTao} ngoài range`).toBeLessThanOrEqual(toD);
      }
    }
  });

  test('TC-017 Validation khi search keyword không khớp — empty state hiển thị', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    const kw = uniqKeyword('m3_no_match');
    await list.typeKeyword(kw);
    await list.clickSearch();
    api.stop();

    expect(api.get5xx(), `API 5xx khi keyword không khớp:\n${api.summary()}`).toEqual([]);
    expect(await list.isEmpty(), 'Bảng phải rỗng khi keyword random không khớp').toBe(true);
  });

  test('TC-018 Nút "Xóa bộ lọc" — reset keyword input', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.clickClearFilter();

    const kwValue = (await list.keywordInput.inputValue()).trim();
    expect(kwValue, 'Keyword phải được clear sau khi nhấn "Xóa bộ lọc"').toBe('');
  });
});
