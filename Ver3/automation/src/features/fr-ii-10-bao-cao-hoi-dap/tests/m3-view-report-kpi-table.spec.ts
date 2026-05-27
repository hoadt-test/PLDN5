import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { BaoCaoStatisticsPage } from '../pages/BaoCaoStatisticsPage';

test.describe('FR-II-10 / M3 — Xem báo cáo + KPI + Table', () => {
  test('TC-014: Sau khi chọn BC hỏi đáp + Xem báo cáo → hiển thị 4 KPI cards', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();

    await bc.openLoaiBaoCaoDropdown();
    const options = await bc.getLoaiBaoCaoOptions();
    test.skip(options.length === 0, 'Blocked: dropdown Loại báo cáo empty — xem BUG-FR2-10-01 (M2)');

    await bc.selectLoaiBaoCao(/hỏi đáp|vướng mắc|UC120/i);
    await bc.clickXemBaoCao();
    await page.waitForLoadState('networkidle');

    const kpiCount = await bc.kpiCards.count();
    expect(kpiCount, 'Phải có ít nhất 4 KPI cards (Tổng / Đã trả lời / Tỷ lệ / TG TB)').toBeGreaterThanOrEqual(4);
  });

  test('TC-020: Data table render với các cột theo đơn vị', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const bc = new BaoCaoStatisticsPage(page);
    await bc.gotoViaSidebar();

    await bc.openLoaiBaoCaoDropdown();
    const options = await bc.getLoaiBaoCaoOptions();
    test.skip(options.length === 0, 'Blocked: dropdown empty');

    await bc.selectLoaiBaoCao(/hỏi đáp|UC120/i);
    await bc.clickXemBaoCao();
    await page.waitForLoadState('networkidle');

    const hasTable = await bc.dataTable.count();
    const hasEmpty = await bc.emptyStateMessage.count();
    expect(hasTable + hasEmpty, 'Phải có bảng dữ liệu HOẶC empty state message').toBeGreaterThan(0);
  });

  test.fixme('TC-027: Xuất Excel Happy Path — cần data sau Xem báo cáo', async () => {});
  test.fixme('TC-015: Công thức tỷ lệ trả lời = da_tra_loi/tong_hoi_dap*100 — cần DB seed', async () => {});
  test.fixme('TC-021: Row Tổng cộng = SUM tất cả đơn vị — cần DB seed', async () => {});
  test.fixme('TC-041: Timeout query > 30s (ERR-RPT-03) — cần mock latency BE', async () => {});
  test.fixme('TC-044: BR-DATA-05 audit log VIEW_REPORT — cần admin DB access', async () => {});
  test.fixme('TC-045: BR-DATA-05 audit log EXPORT_REPORT — cần admin DB access', async () => {});
  test.fixme('TC-029: BR-DATA-06 export > 50K rows (WRN-RPT-01) — cần seed > 50K records', async () => {});
  test.fixme('TC-037: Cross-unit leak regression — cần tampering API + multi-unit seed', async () => {});
});
