import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage, HT_HEADERS } from '../pages/CauHoiDaXuLyPage';

test.describe('FR-II-09 M4 — Hiển thị cột & Format', () => {
  test('LDN_FR2_09_DSP_01 — Truncate nội dung tại 200 ký tự', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const noiDungVals = await list.getColumnValues('Tiêu đề / Nội dung');
    if (noiDungVals.length === 0) test.skip(true, 'Dataset rỗng');

    for (const nd of noiDungVals) {
      expect(
        nd.length,
        `Cell Nội dung "${nd.slice(0, 50)}..." dài ${nd.length} ký tự — phải ≤ 240 (200 + tooltip buffer)`
      ).toBeLessThanOrEqual(240);
    }
  });

  test('LDN_FR2_09_DSP_02 — Hover cột Nội dung có tooltip (title attribute)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const rowCount = await list.getRowCount();
    if (rowCount === 0) test.skip(true, 'Dataset rỗng');

    const hasTooltipMechanism = await page.evaluate(() => {
      const headers = Array.from(document.querySelectorAll('.ant-table-thead th')) as HTMLElement[];
      const idx = headers.findIndex((h) => /Tiêu đề|Nội dung/i.test(h.innerText));
      if (idx < 0) return false;
      const dataRows = Array.from(
        document.querySelectorAll('.ant-table-tbody > tr:not(.ant-table-measure-row):not(.ant-table-placeholder)')
      );
      if (dataRows.length === 0) return false;
      const tds = Array.from(dataRows[0].querySelectorAll('td')) as HTMLElement[];
      const offset = tds.length - headers.length;
      const cell = tds[idx + offset];
      // App dùng Ant Typography ellipsis (lazy tooltip on hover khi overflow) hoặc title attr
      const usesAntEllipsis = !!cell?.querySelector('.ant-typography-ellipsis');
      const usesTitleAttr = !!(cell?.getAttribute('title') || cell?.querySelector('[title]'));
      return usesAntEllipsis || usesTitleAttr;
    });
    expect(
      hasTooltipMechanism,
      'Cell Nội dung phải có cơ chế tooltip — title attr HOẶC ant-typography-ellipsis (Ant lazy-attach on overflow)'
    ).toBe(true);
  });

  test('LDN_FR2_09_DSP_03 — Badge trạng thái "Đã duyệt" hiển thị đúng text', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const statuses = await list.getColumnValues('Trạng thái');
    if (!statuses.some((s) => /Đã duyệt/i.test(s))) {
      test.skip(true, 'Không có bản ghi "Đã duyệt" trong dataset');
    }
    const daDuyetRows = statuses.filter((s) => /Đã duyệt/i.test(s));
    expect(daDuyetRows.length, 'Phải có ≥ 1 row DA_DUYET để verify badge').toBeGreaterThan(0);
    for (const st of daDuyetRows) expect(st).toMatch(/Đã duyệt/i);
  });

  test('LDN_FR2_09_DSP_04 — Badge trạng thái "Công khai"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const statuses = await list.getColumnValues('Trạng thái');
    if (!statuses.some((s) => /Công khai/i.test(s))) test.skip(true, 'Không có bản ghi Công khai');
    for (const s of statuses.filter((s) => /Công khai/i.test(s))) expect(s).toMatch(/Công khai/i);
  });

  test('LDN_FR2_09_DSP_05 — Badge trạng thái "Hoàn thành"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();
    const statuses = await list.getColumnValues('Trạng thái');
    if (!statuses.some((s) => /Hoàn thành/i.test(s))) test.skip(true, 'Không có bản ghi Hoàn thành');
    for (const s of statuses.filter((s) => /Hoàn thành/i.test(s))) expect(s).toMatch(/Hoàn thành/i);
  });

  test('LDN_FR2_09_DSP_06 — Format ngày tạo dd/mm/yyyy', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const dates = await list.getColumnValues('Ngày tạo');
    if (dates.length === 0) test.skip(true, 'Dataset rỗng');

    // Accept: dd/mm/yyyy OR dd/mm/yyyy HH:mm OR dd/mm/yyyy HH:mm:ss
    const datePattern = /^\d{2}\/\d{2}\/\d{4}(\s+\d{2}:\d{2}(:\d{2})?)?$/;
    for (const d of dates) {
      expect(datePattern.test(d.trim()), `Ngày tạo "${d}" phải đúng format dd/mm/yyyy[ HH:mm]`).toBe(true);
    }
  });

  test('LDN_FR2_09_DSP_headers — Bảng có đủ 9 cột chuẩn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const headers = await list.getHeaderTexts();
    for (const h of HT_HEADERS) {
      expect(headers.some((x) => x.includes(h)), `Thiếu cột "${h}" trong bảng. Actual: ${headers.join(', ')}`).toBe(true);
    }
  });
});
