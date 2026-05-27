import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../pages/TuVanVienDetailPage';

/**
 * FR-IV-01 / M10 — Cập nhật trạng thái (MH-04.7 gộp).
 * TC_061..TC_066.
 */

test.describe('[FR-IV-01 / M10] Cập nhật trạng thái', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_061 — Click "Cập nhật trạng thái" → mở modal với dropdown + lý do', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    await detail.btnCapNhatTrangThai.click();
    await page.waitForTimeout(1200);
    const modal = page.locator('.ant-modal, [role="dialog"]').first();
    await expect(modal).toBeVisible({ timeout: 10_000 });
    const modalText = (await modal.innerText()).toLowerCase();
    expect(modalText).toMatch(/trạng thái|lý do/i);
  });

  test.fixme('LDN_FRIV01_TC_062 — DANG_HOAT_DONG → TAM_DUNG happy path (cần có TVV DANG_HOAT_DONG sạch)', async () => {});
  test.fixme('LDN_FRIV01_TC_063 — Lý do < 10 ký tự → validation (cần mở modal + test input min)', async () => {});
  test.fixme('LDN_FRIV01_TC_064 — ERR-TVV-VH-01: vô hiệu hoá khi có VV đang xử lý (cần seed VV)', async () => {});
  test.fixme('LDN_FRIV01_TC_065 — Vô hiệu hoá + gỡ Cổng PLQG (cần mock API Cổng PLQG)', async () => {});
  test.fixme('LDN_FRIV01_TC_066 — Khôi phục VO_HIEU_HOA → DANG_HOAT_DONG (cần TVV vô hiệu hoá)', async () => {});
});
