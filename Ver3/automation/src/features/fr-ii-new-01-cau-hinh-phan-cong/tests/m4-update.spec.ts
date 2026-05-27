/**
 * M4 — Chỉnh sửa mapping (Update)
 * Coverage: M4_001 edit ưu tiên, M4_002 đổi người xử lý, M4_003 sửa thành trùng → ERR-CH-01, M4_004 không sửa gì
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhPhanCongPage } from '../pages/CauHinhPhanCongPage';
import { TC_DATA } from '../data/test-data';

test.describe('FR-II-NEW-01 / M4 — Update mapping', () => {
  test('TC-M4-001: Chỉnh sửa mức Ưu tiên của mapping có sẵn', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M4_001;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    await expect(row).toBeVisible();

    await cfg.openEditDrawer(row);
    await cfg.setUuTien(TC_DATA.M4_001_new_uu_tien);
    await cfg.submitDrawer();
    await cfg.waitForDrawerClosed();

    await page.waitForTimeout(500);
    const updatedRow = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    const data = await cfg.getRowData(updatedRow);
    expect(data.uuTien).toBe(TC_DATA.M4_001_new_uu_tien);

    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });

  test('TC-M4-002: Đổi Người xử lý sang CB khác', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M4_002;
    const newPerson = TC_DATA.M4_002_new_nguoi_xu_ly;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.deleteMappingIfExists(d.linhVuc, newPerson);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    await cfg.openEditDrawer(row);
    await cfg.selectNguoiXuLy(newPerson);
    await cfg.submitDrawer();
    await cfg.waitForDrawerClosed();

    await expect(cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy)).toHaveCount(0, { timeout: 5000 });
    await expect(cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, newPerson)).toBeVisible();

    await cfg.deleteMappingIfExists(d.linhVuc, newPerson);
  });

  test('TC-M4-003: Sửa mapping thành trùng với record khác → ERR-CH-01', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const A = TC_DATA.M4_003_A; // (Sở hữu trí tuệ, QT Hệ thống TW)
    const B = TC_DATA.M4_003_B; // (Kinh doanh thương mại, QT Hệ thống TW)
    await cfg.deleteMappingIfExists(A.linhVuc, A.nguoiXuLy);
    await cfg.deleteMappingIfExists(B.linhVuc, B.nguoiXuLy);

    await cfg.addMapping(A.linhVuc, A.nguoiXuLy, A.uuTien);
    await cfg.waitForDrawerClosed();
    await cfg.addMapping(B.linhVuc, B.nguoiXuLy, B.uuTien);
    await cfg.waitForDrawerClosed();

    const rowB = cfg.rowByLinhVucAndNguoiXuLy(B.linhVuc, B.nguoiXuLy);
    await cfg.openEditDrawer(rowB);
    // Sửa lĩnh vực B sang A → sẽ trùng (lv=A, cb=QT Hệ thống TW, don_vi same)
    await cfg.selectLinhVuc(A.linhVuc);
    await cfg.submitDrawer();

    // Expect: ERR-CH-01 toast hoặc drawer vẫn mở với thông báo lỗi
    const errorMatcher = /đã tồn tại|ERR-CH-01|trùng/i;
    const gotError = await Promise.race([
      cfg.waitForToast(errorMatcher, { timeout: 8000 }).then(() => true).catch(() => false),
      page.locator('.ant-form-item-explain-error, .ant-message-error').filter({ hasText: errorMatcher }).first().waitFor({ timeout: 8000 }).then(() => true).catch(() => false),
    ]);
    expect(gotError, 'Mong đợi ERR-CH-01 khi tạo mapping trùng nhưng hệ thống không chặn').toBe(true);

    // Drawer vẫn mở → đóng thủ công
    await cfg.closeDrawerIfOpen();

    // DB: record B giữ nguyên lĩnh vực = Kinh doanh thương mại
    const stillB = cfg.rowByLinhVucAndNguoiXuLy(B.linhVuc, B.nguoiXuLy);
    await expect(stillB).toBeVisible({ timeout: 5000 });

    // Cleanup
    await cfg.deleteMappingIfExists(A.linhVuc, A.nguoiXuLy);
    await cfg.deleteMappingIfExists(B.linhVuc, B.nguoiXuLy);
  });

  test('TC-M4-004: Mở edit drawer, không sửa gì, đóng drawer', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M4_001;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    const before = await cfg.getRowData(row);

    await cfg.openEditDrawer(row);
    // Kiểm tra ưu tiên đã được pre-fill
    const uuTienInDrawer = await cfg.getUuTienValue();
    expect(uuTienInDrawer).toBe(d.uuTien);

    await cfg.cancelDrawer();
    await cfg.waitForDrawerClosed();

    const after = await cfg.getRowData(cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy));
    expect(after).toEqual(before);

    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });
});
