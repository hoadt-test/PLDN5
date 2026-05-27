/**
 * FR-IV-12 — M3 SM-TVV Transition (TC_011..TC_019)
 *
 * Strategy:
 * - Executable: TC dựa trên UI read-only (dropdown options) — xác nhận SM-TVV enforce đúng.
 * - fixme: TC cần thực sự submit thay đổi trạng thái → phá data baseline. Đánh dấu lý do.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { CapNhatTrangThaiModal } from '../pages/CapNhatTrangThaiModal';

test.describe('FR-IV-12 M3 — SM-TVV Transition', () => {
  test('TC_016..TC_019 (pre-check) — Dropdown DHD chỉ show transition hợp lệ, CẤM transition sai', async ({
    loggedInAs,
  }) => {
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
    expect(options.length).toBe(2);
    expect(options).toEqual(expect.arrayContaining(['Tạm dừng', 'Vô hiệu hóa']));

    // SM-TVV CẤM: không có MOI_DANG_KY, CHO_THAM_DINH, DANG_THAM_DINH, YEU_CAU_BO_SUNG,
    // CHO_PHE_DUYET, TU_CHOI trong dropdown (những transition không hợp lệ từ DHD)
    for (const forbidden of [
      /Mới đăng ký/i,
      /Chờ thẩm định/i,
      /Đang thẩm định/i,
      /Yêu cầu bổ sung/i,
      /Chờ phê duyệt/i,
      /Từ chối/i,
      /Đang hoạt động/i, // self-transition không có nghĩa
    ]) {
      expect(options.some((o) => forbidden.test(o))).toBe(false);
    }

    await modal.closeDropdown();
    await modal.clickHuy();
  });

  test.fixme('TC_011 — DHD → TAM_DUNG (happy path submit)', async () => {
    // BLOCK: cần phá baseline (chỉ có 1 TVV DANG_HOAT_DONG). Unblock: seed TVV phụ hoặc API rollback.
  });

  test.fixme('TC_012 — TAM_DUNG → DHD (khôi phục)', async () => {
    // BLOCK: env không có TVV trạng thái TAM_DUNG sẵn.
  });

  test.fixme('TC_013 — DHD → VO_HIEU_HOA (no VV/HĐ)', async () => {
    // BLOCK: submit thay đổi state + gỡ Cổng PLQG; cần undo/seed.
  });

  test.fixme('TC_014 — TAM_DUNG → VO_HIEU_HOA (no VV/HĐ)', async () => {
    // BLOCK: env không có TVV TAM_DUNG sẵn.
  });

  test.fixme('TC_015 — VO_HIEU_HOA → DHD (khôi phục)', async () => {
    // BLOCK: env không có TVV VO_HIEU_HOA sẵn.
  });

  test.fixme('TC_016 — API invalid MOI_DANG_KY → TAM_DUNG (ERR-TT-01)', async () => {
    // BLOCK: cần endpoint PATCH /tvv/{id}/status + token bypass để gửi payload trái phép.
    // Unblock: cung cấp API doc + bearer token admin.
  });

  test.fixme('TC_017 — API invalid DANG_THAM_DINH → VO_HIEU_HOA (ERR-TT-01)', async () => {
    // Như TC_016.
  });

  test.fixme('TC_018 — API invalid VO_HIEU_HOA → TAM_DUNG (ERR-TT-01)', async () => {
    // Như TC_016.
  });

  test.fixme('TC_019 — API invalid CHO_PHE_DUYET → TAM_DUNG (ERR-TT-01)', async () => {
    // Như TC_016.
  });
});
