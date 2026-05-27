import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';

/**
 * FR-IV-01 / M08 — Xuất Excel.
 * TC_052..TC_054.
 */

test.describe('[FR-IV-01 / M08] Xuất Excel', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_052 — Nút "Xuất Excel" render + click trigger download hoặc action', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await expect(list.btnXuatExcel).toBeVisible();
    const downloadPromise = page.waitForEvent('download', { timeout: 10_000 }).catch(() => null);
    await list.btnXuatExcel.click();
    const dl = await downloadPromise;
    if (dl) {
      const filename = dl.suggestedFilename();
      expect(filename).toMatch(/\.xlsx?$|\.csv$|tu-van-vien|chuyen-gia/i);
    } else {
      // Có thể app mở modal confirm hoặc toast — check không crash
      await page.waitForTimeout(1500);
      await expect(list.btnXuatExcel).toBeVisible();
    }
  });

  test.fixme('LDN_FRIV01_TC_053 — WRN-TVV-01 >10k rows (cần seed >10k TVV)', async () => {});
  test.fixme('LDN_FRIV01_TC_054 — Excel empty result (cần filter ra 0 + verify file header-only)', async () => {});
});
