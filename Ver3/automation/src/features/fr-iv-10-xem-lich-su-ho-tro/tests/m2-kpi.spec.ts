import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvLichSuTabPage } from '../pages/TvvLichSuTabPage';

/**
 * FR-IV-10 / M2 — KPI (Thống kê).
 * TC_005..009: Tổng VV, Đã hoàn thành, Điểm trung bình.
 * Risk: HIGH — sai công thức AVG/COUNT ảnh hưởng báo cáo.
 */

test.describe('[FR-IV-10 / M2] KPI — Thống kê 3 thẻ', () => {
  test.setTimeout(120_000);

  test.beforeEach(async () => {});

  async function openTabLichSu(page: import('@playwright/test').Page) {
    const nav = new TvvListNav(page);
    await nav.gotoViaSidebar();
    const rows = await nav.getRowCount();
    if (rows === 0) return null;
    await nav.openFirstRow();
    const tab = new TvvLichSuTabPage(page);
    await tab.clickLichSuTab();
    return tab;
  }

  test('LDN_FRIV10_TC_005 — 3 KPI card render đúng nhãn (Tổng VV / Đã hoàn thành / Điểm trung bình)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTabLichSu(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    await expect(t.kpiTongVV).toContainText(/Tổng vụ việc/i);
    await expect(t.kpiHoanThanh).toContainText(/[Hh]oàn thành/);
    await expect(t.kpiDiemTB).toContainText(/Điểm trung bình|Điểm đánh giá TB/i);
  });

  test('LDN_FRIV10_TC_006 — KPI edge: TVV chưa có VV → Tổng=0, HT=0, Điểm TB="—"', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTabLichSu(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const tong = await t.readKpiTongVV();
    const ht = await t.readKpiHoanThanh();
    test.skip(tong > 0, 'TVV đang test có lịch sử — skip edge 0-data (chạy trên TVV rỗng)');
    expect(tong).toBe(0);
    expect(ht).toBe(0);
    const diemText = await t.kpiDiemTbRawText();
    // Điểm TB hiển thị "—" hoặc giá trị không phải số khi không có mẫu
    expect(diemText).toMatch(/[—-]|N\/A|Chưa/i);
  });

  test('LDN_FRIV10_TC_007 — KPI "Hoàn thành" ≤ Tổng vụ việc (invariant)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTabLichSu(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const tong = await t.readKpiTongVV();
    const ht = await t.readKpiHoanThanh();
    expect(ht).toBeLessThanOrEqual(tong);
    expect(ht).toBeGreaterThanOrEqual(0);
  });

  test('LDN_FRIV10_TC_008 — KPI Điểm TB (nếu có) phải trong [0, 10]', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTabLichSu(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const diem = await t.readKpiDiemTB();
    test.skip(diem === null, 'Chưa có điểm — skip (edge covered by TC_006)');
    expect(diem).toBeGreaterThanOrEqual(0);
    expect(diem).toBeLessThanOrEqual(10);
  });

  test('LDN_FRIV10_TC_009 — KPI Tổng VV khớp số dòng bảng (không filter)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const tab = await openTabLichSu(page);
    test.skip(tab === null, 'Env: không có TVV — skip');
    const t = tab as TvvLichSuTabPage;
    const tong = await t.readKpiTongVV();
    const rowCount = await t.getRowCount();
    // Nếu ≤ pageSize → row count = tong; nếu > → rowCount = pageSize mặc định
    // Assert khớp khi không có pagination; nếu có pagination → rowCount ≤ tong
    if (!(await t.hasPagination())) {
      expect(rowCount).toBe(tong);
    } else {
      expect(rowCount).toBeGreaterThan(0);
      expect(rowCount).toBeLessThanOrEqual(tong);
    }
  });
});
