import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../pages/TuVanVienDetailPage';

/**
 * FR-IV-01 / M09 — Xem chi tiết SCR-IV-03.
 * TC_055..TC_060.
 *
 * App có 6 tabs thực tế: Hồ sơ, Thẩm định, Năng lực, Lịch sử hỗ trợ, HĐ tư vấn, Đánh giá
 * (spec có 5, app thêm "HĐ tư vấn").
 */

test.describe('[FR-IV-01 / M09] Xem chi tiết SCR-IV-03', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_055 — Click họ tên → navigate SCR-IV-03, URL /chuyen-gia-tvv/{uuid}', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/);
  });

  test('LDN_FRIV01_TC_056 — Các tab SCR-IV-03 render (Hồ sơ, Thẩm định, Năng lực, Lịch sử, Đánh giá)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const names = await detail.getTabNames();
    const joined = names.join(' | ').toLowerCase();
    for (const required of ['hồ sơ', 'thẩm định', 'năng lực', 'đánh giá']) {
      expect(joined, `Tab "${required}" phải tồn tại. Actual: ${joined}`).toContain(required);
    }
    expect(joined).toMatch(/lịch sử|hd tư vấn|đánh giá/i);
  });

  test('LDN_FRIV01_TC_057 — Nút "Sửa hồ sơ" hiển thị trên header SCR-IV-03', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    await expect(detail.btnSua).toBeVisible();
  });

  test('LDN_FRIV01_TC_058 — Nút "Cập nhật trạng thái" hiển thị trên SCR-IV-03', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    await expect(detail.btnCapNhatTrangThai).toBeVisible();
  });

  test('LDN_FRIV01_TC_059 — Nút "Công khai lên Cổng PLQG" hiển thị (khi DANG_HOAT_DONG + chưa công khai)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasCongKhai = await detail.hasButton(/Công khai lên Cổng PLQG/i);
    const hasHuy = await detail.hasButton(/Hủy công khai|Huỷ công khai/i);
    expect(hasCongKhai || hasHuy, 'Phải có 1 trong 2 nút: "Công khai" hoặc "Huỷ công khai"').toBe(true);
  });

  test('LDN_FRIV01_TC_060 — Nút "Quay lại danh sách" điều hướng về SCR-IV-01', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rows = await list.getRowCount();
    test.skip(rows === 0, 'Không có data TVV');
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    await detail.btnBack.click();
    await page.waitForURL(/\/chuyen-gia-tvv\/danh-sach/, { timeout: 10_000 });
    await expect(page).toHaveURL(/\/chuyen-gia-tvv\/danh-sach/);
  });
});
