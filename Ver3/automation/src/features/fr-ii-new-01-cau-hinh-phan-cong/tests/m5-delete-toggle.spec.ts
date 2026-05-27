/**
 * M5 — Xóa / Vô hiệu hóa mapping
 * Coverage: M5_001 (xóa confirm OK), M5_002 (xóa confirm cancel), M5_003/004 (toggle trạng thái)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhPhanCongPage } from '../pages/CauHinhPhanCongPage';
import { TC_DATA } from '../data/test-data';

test.describe('FR-II-NEW-01 / M5 — Delete / Toggle status', () => {
  test('TC-M5-001: Xóa mapping — confirm → Xóa', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M5_001;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    await expect(row).toBeVisible();
    const beforeTotal = await cfg.getPaginationTotal();

    await cfg.rowDeleteButton(row).click();
    await expect(cfg.popconfirm).toBeVisible();
    await expect(cfg.popconfirm).toContainText(/xóa cấu hình phân công/i);

    await cfg.confirmPopup();
    await page.waitForTimeout(800);

    await expect(cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy)).toHaveCount(0, { timeout: 5000 });
    const afterTotal = await cfg.getPaginationTotal();
    expect(afterTotal).toBe(beforeTotal - 1);
  });

  test('TC-M5-002: Xóa mapping — confirm → Hủy (không xóa)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M5_002;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    const beforeTotal = await cfg.getPaginationTotal();

    await cfg.rowDeleteButton(row).click();
    await expect(cfg.popconfirm).toBeVisible();
    await cfg.cancelPopup();
    await page.waitForTimeout(500);

    await expect(cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy)).toBeVisible();
    const afterTotal = await cfg.getPaginationTotal();
    expect(afterTotal).toBe(beforeTotal);

    // cleanup
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });

  test('TC-M5-003: Toggle trạng thái Kích hoạt → Vô hiệu hóa (icon power-off)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M5_003;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    let data = await cfg.getRowData(row);
    expect(data.trangThai).toMatch(/kích hoạt/i);

    await cfg.toggleRowStatus(row);
    await page.waitForTimeout(1200);

    data = await cfg.getRowData(cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy));
    expect(data.trangThai, 'Sau khi bấm power-off, trạng thái phải chuyển sang Vô hiệu hóa').toMatch(/vô hiệu hóa|vô hiệu/i);

    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });

  test.fixme('TC-M5-004: Toggle Vô hiệu hóa → Kích hoạt — chưa biết power-off có reversible không, cần verify sau M5-003', async () => {});
});
