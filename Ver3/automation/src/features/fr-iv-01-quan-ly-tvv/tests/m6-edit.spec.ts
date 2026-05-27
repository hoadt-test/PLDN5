import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../pages/TuVanVienDetailPage';

/**
 * FR-IV-01 / M06 — Chỉnh sửa TVV.
 * TC_044..TC_047.
 */

test.describe('[FR-IV-01 / M06] Chỉnh sửa TVV', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_044 — Nút "Sửa hồ sơ" tồn tại trên SCR-IV-03', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có TVV nào để mở chi tiết');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    await expect(detail.btnSua).toBeVisible();
  });

  test('LDN_FRIV01_TC_045 — Click "Sửa hồ sơ" mở form chỉnh sửa', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có TVV nào để mở chi tiết');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const urlBefore = page.url();
    await detail.btnSua.click();
    await page.waitForTimeout(2000);
    const urlAfter = page.url();
    expect(urlAfter).not.toBe(urlBefore);
    expect(urlAfter).toMatch(/\/chuyen-gia-tvv\/.+(sua|edit|chinh-sua)|\/chuyen-gia-tvv\/[0-9a-f-]{8,}\/?/);
  });

  test.fixme('LDN_FRIV01_TC_046 — Sửa TVV DANG_HOAT_DONG → AUDIT_LOG entry cũ→mới (cần DB direct)', async () => {});
  test.fixme('LDN_FRIV01_TC_047 — Concurrent edit optimistic lock 409 (cần 2 user parallel — infra)', async () => {});
});
