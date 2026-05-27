/**
 * FR-IV-12 — M1 UI Modal Cập nhật trạng thái (TC_001..TC_005)
 *
 * Pre-condition chung: canbo_tinh điều hướng SPA tới list → tab "Đang hoạt động" → click row đầu → SCR-IV-03.
 * Chiến lược: các TC trong module này KHÔNG submit modal — chỉ mở/đóng/đọc option → an toàn với dữ liệu.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { CapNhatTrangThaiModal } from '../pages/CapNhatTrangThaiModal';

test.describe('FR-IV-12 M1 — UI Modal Cập nhật trạng thái', () => {
  test('TC_001 — Mở modal từ SCR-IV-03 bằng button "Cập nhật trạng thái"', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    const detail = new TvvDetailPage(page);
    const modal = new CapNhatTrangThaiModal(page);

    await nav.navigateToList();
    await nav.clickTab(/Đang hoạt động/);
    expect(await nav.rowCount()).toBeGreaterThan(0);
    await nav.openFirstRow();
    await detail.waitLoaded();

    expect(await detail.hasCapNhatButton()).toBe(true);
    await detail.openCapNhatModal();

    await modal.waitOpen();
    await expect(modal.title).toHaveText(/Cập nhật trạng thái tư vấn viên/i);
    await expect(modal.labelTrangThaiMoi).toBeVisible();
    await expect(modal.labelLyDo).toBeVisible();
    await expect(modal.textareaLyDo).toBeVisible();
    const footer = await modal.getFooterButtonTexts();
    expect(footer).toEqual(expect.arrayContaining(['Hủy', 'Xác nhận']));
  });

  test('TC_002 — Đóng modal bằng nút Hủy — không lưu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    const detail = new TvvDetailPage(page);
    const modal = new CapNhatTrangThaiModal(page);

    await nav.navigateToList();
    await nav.clickTab(/Đang hoạt động/);
    await nav.openFirstRow();
    await detail.waitLoaded();
    await detail.openCapNhatModal();
    await modal.waitOpen();
    await modal.fillLyDo('Thao tác thử — không lưu');
    await modal.clickHuy();

    await modal.waitClosed();
    // Trạng thái hồ sơ không đổi
    const badges = await detail.getBadgeTexts();
    expect(badges.some((t) => /Đang hoạt động/i.test(t))).toBe(true);
  });

  test('TC_003 — Đóng modal bằng nút ✕ (Close icon)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    const detail = new TvvDetailPage(page);
    const modal = new CapNhatTrangThaiModal(page);

    await nav.navigateToList();
    await nav.clickTab(/Đang hoạt động/);
    await nav.openFirstRow();
    await detail.waitLoaded();
    await detail.openCapNhatModal();
    await modal.waitOpen();

    await modal.clickCloseX();
    await modal.waitClosed();
    const badges = await detail.getBadgeTexts();
    expect(badges.some((t) => /Đang hoạt động/i.test(t))).toBe(true);
  });

  test('TC_004 — TVV DANG_HOAT_DONG: dropdown chỉ hiện {Tạm dừng, Vô hiệu hóa}', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const nav = new TvvListNav(page);
    const detail = new TvvDetailPage(page);
    const modal = new CapNhatTrangThaiModal(page);

    await nav.navigateToList();
    await nav.clickTab(/Đang hoạt động/);
    await nav.openFirstRow();
    await detail.waitLoaded();
    expect(await detail.hasTrangThaiDangHoatDong()).toBe(true);
    await detail.openCapNhatModal();
    await modal.waitOpen();

    const options = await modal.getDropdownOptions();
    // Content check — theo SM-TVV: DANG_HOAT_DONG → {TAM_DUNG, VO_HIEU_HOA}
    expect(options.length).toBeGreaterThan(0);
    expect(options.length).toBe(2);
    expect(options).toEqual(expect.arrayContaining(['Tạm dừng', 'Vô hiệu hóa']));
    expect(options.some((o) => /Đang hoạt động/i.test(o))).toBe(false);
    expect(options.some((o) => /Chờ|Thẩm định|Từ chối|Mới đăng ký/i.test(o))).toBe(false);

    await modal.closeDropdown();
    await modal.clickHuy();
  });

  test.fixme('TC_005 — TVV TAM_DUNG: dropdown hiện {Khôi phục, Vô hiệu hóa}', async () => {
    // BLOCK: Tab "Tạm dừng" trong môi trường test không có TVV nào (rowCount=0 recon).
    // Cần seed 1 TVV TAM_DUNG (direct DB hoặc chạy TC_011 Happy DHD→TD trước). Hiện unblock phụ thuộc data.
  });
});
