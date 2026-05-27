import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';

/**
 * FR-IV-01 / M07 — Xoá mềm TVV.
 * TC_048..TC_051.
 *
 * App list hiện tại chỉ có cột "Hành động" — recon chưa quan sát nút Xoá cụ thể. Test adapt.
 */

test.describe('[FR-IV-01 / M07] Xoá mềm TVV', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_048 — Cột "Hành động" có ít nhất 1 action button khi có data', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV để kiểm Hành động');
    const headers = await list.getHeaders();
    const actIdx = headers.findIndex((h) => /Hành động/i.test(h));
    expect(actIdx).toBeGreaterThanOrEqual(0);
    const actionCell = list.tableRows.first().locator('td').nth(actIdx);
    const innerButtons = actionCell.locator('button, a');
    const btnCount = await innerButtons.count();
    expect(btnCount, 'Cột Hành động phải có ít nhất 1 button/link').toBeGreaterThan(0);
  });

  test.fixme('LDN_FRIV01_TC_049 — Xoá mềm happy path (cần seed TVV isolated không có VV)', async () => {});
  test.fixme('LDN_FRIV01_TC_050 — ERR-TVV-05 TVV có VU_VIEC đang xử lý → chặn xoá (cần seed VV)', async () => {});
  test.fixme('LDN_FRIV01_TC_051 — TVV đã xoá không xuất hiện ở mọi tab/filter (cần DB verify)', async () => {});
});
