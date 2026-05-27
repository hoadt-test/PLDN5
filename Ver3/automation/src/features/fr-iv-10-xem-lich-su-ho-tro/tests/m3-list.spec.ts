import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvLichSuTabPage } from '../pages/TvvLichSuTabPage';

/**
 * FR-IV-10 / M3 — LIST (Bảng danh sách vụ việc).
 * TC_010..020: 9 cột bảng đúng spec, link Mã VV, format ngày, empty state.
 * Risk: HIGH — data integrity, cột hiển thị sai → hiểu nhầm nghiệp vụ.
 */

const EXPECTED_HEADERS = [
  'Mã vụ việc',
  'Tên vụ việc',
  'Doanh nghiệp',
  'Lĩnh vực',
  'Vai trò',
  'Ngày phân công',
  'Ngày hoàn thành',
  'Kết quả',
  'Đánh giá',
];

async function openTab(page: import('@playwright/test').Page): Promise<TvvLichSuTabPage | null> {
  const nav = new TvvListNav(page);
  await nav.gotoViaSidebar();
  if ((await nav.getRowCount()) === 0) return null;
  await nav.openFirstRow();
  const tab = new TvvLichSuTabPage(page);
  await tab.clickLichSuTab();
  return tab;
}

test.describe('[FR-IV-10 / M3] LIST — Bảng danh sách vụ việc', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV10_TC_010 — Bảng có đúng 9 cột theo spec FR-IV-10', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const headers = await t.getHeaders();
    for (const req of EXPECTED_HEADERS) {
      expect(
        headers.some((h) => new RegExp(req, 'i').test(h)),
        `Thiếu cột "${req}". Headers thực tế: ${headers.join(' | ')}`
      ).toBe(true);
    }
    expect(headers.length).toBe(EXPECTED_HEADERS.length);
  });

  test('LDN_FRIV10_TC_011 — Empty state: bảng 0 dòng khi TVV chưa có VV', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const tong = await t.readKpiTongVV();
    test.skip(tong > 0, 'TVV test có lịch sử — skip empty state');
    expect(await t.getRowCount()).toBe(0);
    // Empty indicator (ant-empty) hoặc bảng không có dòng
    const empty = page.locator('.ant-tabs-tabpane-active .ant-empty, .ant-tabs-tabpane-active .ant-table-placeholder');
    expect(await empty.count()).toBeGreaterThan(0);
  });

  test('LDN_FRIV10_TC_012 — Cột Mã vụ việc là hyperlink (khi có data)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const n = await t.getRowCount();
    test.skip(n === 0, 'Không có lịch sử — skip');
    const firstLink = await t.getFirstRowMaVuViecLink();
    expect(await firstLink.count()).toBeGreaterThan(0);
    const maVV = (await firstLink.innerText()).trim();
    expect(maVV.length).toBeGreaterThan(0);
  });

  test('LDN_FRIV10_TC_013 — Click Mã vụ việc → điều hướng sang trang chi tiết vụ việc', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.getRowCount()) === 0, 'Không có lịch sử — skip');
    const link = await t.getFirstRowMaVuViecLink();
    const href = await link.getAttribute('href');
    expect(href || '', 'Mã VV phải có href').toBeTruthy();
    // href theo pattern vu-viec hoặc /cau-hoi/ (tuỳ hệ thống routing)
    expect(href!).toMatch(/vu-viec|cau-hoi|hoi-dap/i);
  });

  test('LDN_FRIV10_TC_014 — Cột Ngày phân công format dd/mm/yyyy', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.getRowCount()) === 0, 'Không có lịch sử — skip');
    const vals = await t.getColumnValues('Ngày phân công');
    expect(vals.length).toBeGreaterThan(0);
    for (const v of vals) {
      expect(v, `"${v}" phải theo format dd/mm/yyyy hoặc "—"`).toMatch(/^\d{2}\/\d{2}\/\d{4}$|^[—-]$/);
    }
  });

  test('LDN_FRIV10_TC_015 — Cột Đánh giá = "—" hoặc số 0..10', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.getRowCount()) === 0, 'Không có lịch sử — skip');
    const vals = await t.getColumnValues('Đánh giá');
    expect(vals.length).toBeGreaterThan(0);
    for (const v of vals) {
      if (!/^[—-]$/.test(v)) {
        const n = parseFloat(v.replace(',', '.'));
        expect(n).toBeGreaterThanOrEqual(0);
        expect(n).toBeLessThanOrEqual(10);
      }
    }
  });

  test('LDN_FRIV10_TC_016 — Cột Kết quả chứa badge trạng thái (chữ hợp lệ)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.getRowCount()) === 0, 'Không có lịch sử — skip');
    const vals = await t.getColumnValues('Kết quả');
    expect(vals.length).toBeGreaterThan(0);
    for (const v of vals) {
      expect(v, `Kết quả "${v}" không hợp lệ`).toMatch(/Hoàn thành|Đang xử lý|Mới|Huỷ|Hủy|Từ chối|Chờ|—/i);
    }
  });

  test('LDN_FRIV10_TC_017 — Cột Vai trò thuộc {Tư vấn viên, Người hỗ trợ, Chuyên gia}', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.getRowCount()) === 0, 'Không có lịch sử — skip');
    const vals = await t.getColumnValues('Vai trò');
    expect(vals.length).toBeGreaterThan(0);
    for (const v of vals) {
      expect(v, `Vai trò "${v}" không thuộc tập hợp lệ`).toMatch(/Tư vấn viên|Người hỗ trợ|Chuyên gia|TVV|NHT|CG/i);
    }
  });

  test('LDN_FRIV10_TC_018 — Sort mặc định "Ngày phân công" DESC (giá trị đầu ≥ cuối)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTab(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    test.skip((await t.getRowCount()) < 2, 'Cần ≥ 2 dòng để verify sort — skip');
    const dates = await t.getColumnValues('Ngày phân công');
    const parsed = dates
      .filter((d) => /^\d{2}\/\d{2}\/\d{4}$/.test(d))
      .map((d) => {
        const [dd, mm, yyyy] = d.split('/').map((x) => parseInt(x, 10));
        return yyyy * 10000 + mm * 100 + dd;
      });
    for (let i = 1; i < parsed.length; i++) {
      expect(parsed[i - 1], `Phải DESC: ${dates.join(', ')}`).toBeGreaterThanOrEqual(parsed[i]);
    }
  });
});
