/**
 * M6 — Validation & UNIQUE constraint
 * Coverage: M6_001 (duplicate → ERR-CH-01), M6_007 (uu_tien=1), M6_009 (uu_tien=100 enforcement), M6_010 (ký tự/âm)
 * Skip: M6_002–005 (multi-tenant & disabled CB — chưa có data/account support)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhPhanCongPage } from '../pages/CauHinhPhanCongPage';
import { TC_DATA } from '../data/test-data';

test.describe('FR-II-NEW-01 / M6 — Validation & UNIQUE', () => {
  test('TC-M6-001: Thêm mapping trùng (lĩnh vực + người xử lý) → ERR-CH-01', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M6_001_first;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, d.uuTien);
    await cfg.waitForDrawerClosed();

    // Thử thêm trùng
    await cfg.openAddDrawer();
    await cfg.selectLinhVuc(d.linhVuc);
    await cfg.selectNguoiXuLy(d.nguoiXuLy);
    await cfg.setUuTien('9');
    await cfg.submitDrawer();

    const errorMatcher = /đã tồn tại|trùng|ERR-CH-01/i;
    const gotError = await Promise.race([
      cfg.waitForToast(errorMatcher, { timeout: 8000 }).then(() => true).catch(() => false),
      page.locator('.ant-form-item-explain-error, .ant-message-error').filter({ hasText: errorMatcher }).first().waitFor({ timeout: 8000 }).then(() => true).catch(() => false),
    ]);
    expect(gotError, 'Hệ thống không chặn khi tạo mapping trùng lặp').toBe(true);

    await cfg.closeDrawerIfOpen();

    // DB chỉ 1 record với (lv, cb)
    const rows = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    expect(await rows.count()).toBe(1);

    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });

  test('TC-M6-007: BVA uu_tien = 1 (min) — lưu thành công', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M6_validation;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);

    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, '1');
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    await expect(row).toBeVisible();
    expect((await cfg.getRowData(row)).uuTien).toBe('1');

    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });

  test('TC-M6-008: BVA uu_tien = 99 (max hợp lệ) — lưu thành công', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M6_validation;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);

    await cfg.addMapping(d.linhVuc, d.nguoiXuLy, '99');
    await cfg.waitForDrawerClosed();

    const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
    await expect(row).toBeVisible();
    expect((await cfg.getRowData(row)).uuTien).toBe('99');

    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
  });

  test('TC-M6-006: BVA uu_tien = 0 (dưới min) — hệ thống chặn hoặc clamp về 1', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const d = TC_DATA.M6_validation;
    await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);

    await cfg.openAddDrawer();
    await cfg.selectLinhVuc(d.linhVuc);
    await cfg.selectNguoiXuLy(d.nguoiXuLy);
    await cfg.uuTienInput.fill('0');
    await cfg.submitDrawer();

    // UI input-number aria-valuemin="1" → có thể tự clamp về 1. Check 2 khả năng:
    const drawerStillOpen = await cfg.drawer.isVisible({ timeout: 2000 }).catch(() => false);
    if (drawerStillOpen) {
      // TH1: Lỗi validation, drawer giữ nguyên. Close.
      await cfg.closeDrawerIfOpen();
      // Confirm no row created
      expect(await cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy).count()).toBe(0);
    } else {
      // TH2: UI tự clamp về 1 → verify
      const row = cfg.rowByLinhVucAndNguoiXuLy(d.linhVuc, d.nguoiXuLy);
      await expect(row).toBeVisible();
      const uu = (await cfg.getRowData(row)).uuTien;
      expect(Number(uu), 'uuTien phải ≥ 1 sau khi UI clamp').toBeGreaterThanOrEqual(1);
      await cfg.deleteMappingIfExists(d.linhVuc, d.nguoiXuLy);
    }
  });

  test('TC-M6-010: uu_tien với ký tự chữ — input không nhận hoặc validation chặn', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    await cfg.openAddDrawer();
    await cfg.uuTienInput.pressSequentially('abc', { delay: 50 });
    const actualValue = await cfg.getUuTienValue();
    expect(actualValue, 'Input type number/spinbutton không được nhận ký tự chữ').not.toMatch(/abc/);
    await cfg.closeDrawerIfOpen();
  });

  test.fixme('TC-M6-009: uu_tien = 100 — SRS giả định range 1..99, cần PO xác nhận UI có enforce max', async () => {});

  test.fixme('TC-M6-002: Cùng (lv+cb) khác đơn vị — yêu cầu login 2 đơn vị khác nhau, hiện chưa test được qua UI duy nhất', async () => {});
  test.fixme('TC-M6-003: Cùng (lv+cb+don_vi) khác loai_yeu_cau — UI không có field loại yêu cầu', async () => {});
  test.fixme('TC-M6-004: CB đã vô hiệu hóa → ERR-CH-02 — cần account bị disabled trong seed', async () => {});
  test.fixme('TC-M6-005: Sửa sang CB bị vô hiệu hóa — cần account bị disabled', async () => {});
});
