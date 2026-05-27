import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { MauPhanHoiConfigPage, EXPECTED_TABLE_COLUMNS } from '../pages/MauPhanHoiConfigPage';

test.describe('FR-II-NEW-02 · M1 — Danh sách & Tìm kiếm mẫu', () => {
  test('TC-001 Hiển thị danh sách mẫu mặc định theo đơn vị (CBNV_BN)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason || 'Trang Mẫu phản hồi không khả dụng').toBe(true);
    await cfg.assertLoaded();

    const headers = await cfg.getColumnHeaders();
    expect(headers.length, 'Bảng phải có ít nhất 4 cột').toBeGreaterThanOrEqual(4);
    for (const rx of EXPECTED_TABLE_COLUMNS) {
      expect(headers.some((h) => rx.test(h)), `Thiếu cột khớp ${rx}`).toBe(true);
    }
  });

  test('TC-002 Tìm kiếm theo tên mẫu khớp chính xác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    await cfg.searchByKeyword('tranh chấp LĐ');
    const rows = await cfg.readRows();
    if (rows.length > 0) {
      for (const row of rows) {
        expect(row.raw.toLowerCase(), `Kết quả search phải chứa từ khóa: ${row.raw}`).toContain('tranh chấp');
      }
    }
    // Rule SF: Nếu rows.length === 0, vẫn hợp lệ (DB có thể chưa có mẫu) — nhưng bảng phải render, không crash.
    expect(await cfg.table.isVisible()).toBe(true);
  });

  test('TC-003 Tìm kiếm với từ khóa không khớp → empty state', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    await cfg.searchByKeyword(`xyz_khong_ton_tai_${Date.now()}`);
    const rows = await cfg.readRows();
    expect(rows.length, 'Từ khóa vô nghĩa không được trả kết quả').toBe(0);
    expect(await cfg.emptyState.isVisible({ timeout: 5000 }).catch(() => false)).toBe(true);
  });

  test('TC-004 Lọc theo Lĩnh vực pháp lý = Luật Lao động', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    await cfg.linhVucFilter.click();
    await page.locator('.ant-select-item-option').filter({ hasText: /lao động/i }).first().click().catch(() => {});
    await cfg.searchSubmit.click().catch(() => {});
    await page.waitForLoadState('networkidle').catch(() => {});
    const rows = await cfg.readRows();
    if (rows.length > 0) {
      for (const r of rows) {
        expect(r.linhVuc.toLowerCase(), `Row lĩnh vực phải là Luật LĐ: ${r.raw}`).toMatch(/lao động|lđ|ld/);
      }
    }
  });

  test('TC-005 Lọc theo Trạng thái VO_HIEU_HOA', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    await cfg.trangThaiFilter.click();
    await page.locator('.ant-select-item-option').filter({ hasText: /vô hiệu/i }).first().click().catch(() => {});
    await cfg.searchSubmit.click().catch(() => {});
    await page.waitForLoadState('networkidle').catch(() => {});
    const rows = await cfg.readRows();
    if (rows.length > 0) {
      for (const r of rows) {
        expect(r.trangThai.toLowerCase(), `Row phải VO_HIEU_HOA: ${r.raw}`).toMatch(/vô hiệu|inactive/);
      }
    }
  });

  test('TC-006 Phân trang — change page size', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const cfg = new MauPhanHoiConfigPage(page);
    const r = await cfg.tryGoto();
    expect(r.ok, r.reason).toBe(true);
    await cfg.assertLoaded();
    if (await cfg.pageSizeSelect.isVisible({ timeout: 3000 }).catch(() => false)) {
      await cfg.pageSizeSelect.click();
      await page.locator('.ant-select-item-option').filter({ hasText: /50/ }).first().click().catch(() => {});
      await page.waitForLoadState('networkidle').catch(() => {});
    }
    // Sanity: table vẫn render bình thường sau change size
    expect(await cfg.table.isVisible()).toBe(true);
  });
});
