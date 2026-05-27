import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../pages/TuVanVienDetailPage';

/**
 * FR-IV-01 / M11 — Công khai Cổng PLQG (MH-04.8 gộp).
 * TC_067..TC_072.
 */

test.describe('[FR-IV-01 / M11] Công khai Cổng PLQG', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_067 — Nút "Công khai" hoặc "Hủy công khai" hiện đúng theo state', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasCongKhai = await detail.hasButton(/^Công khai lên Cổng PLQG$/i);
    const hasHuy = await detail.hasButton(/Hủy công khai|Huỷ công khai/i);
    expect(hasCongKhai !== hasHuy, 'Chỉ 1 trong 2 nút được hiện, không cùng lúc').toBe(true);
  });

  test.fixme('LDN_FRIV01_TC_068 — ERR-CK-01 công khai TVV TAM_DUNG (cần seed TVV TAM_DUNG)', async () => {});
  test.fixme('LDN_FRIV01_TC_069 — Batch công khai 5 TVV (cần seed + prototype có batch UI — app không có checkbox)', async () => {});
  test.fixme('LDN_FRIV01_TC_070 — Batch mix skip + success (cần batch UI + data)', async () => {});
  test.fixme('LDN_FRIV01_TC_071 — WRN-CK-01 retry API 3 lần (cần mock API Cổng PLQG)', async () => {});
  test.fixme('LDN_FRIV01_TC_072 — Huỷ công khai happy path (cần TVV đã công khai)', async () => {});
});
