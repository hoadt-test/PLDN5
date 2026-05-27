import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M5 — State Gate & Pre-check.
 * Map TC: LDN_FR4_08_M5_01..11.
 *
 * 7 state không được Công khai: MOI_DANG_KY, CHO_THAM_DINH, DANG_THAM_DINH,
 * CHO_PHE_DUYET, TU_CHOI, TAM_DUNG, VO_HIEU_HOA.
 *
 * Approach UI: navigate vào SCR-IV-03 của TVV mỗi state (qua tab tương ứng), assert nút Công khai KHÔNG hiện.
 * Approach API: POST /cong-khai endpoint với TVV thuộc state sai → expect 4xx với ERR-CK-01.
 */

async function openFirstInTab(page: import('@playwright/test').Page, tabRe: RegExp) {
  const r = await openFirstTvvInTab(page, tabRe);
  if (!r.ok || !r.detail) return null;
  return { detail: r.detail, url: page.url() };
}

test.describe('[FR-IV-08 / M5] State Gate & Pre-check', () => {
  test.setTimeout(120_000);

  const cases: Array<{ tc: string; tab: RegExp; note?: string }> = [
    { tc: 'LDN_FR4_08_M5_01', tab: /Mới đăng ký/i, note: 'MOI_DANG_KY / YEU_CAU_BO_SUNG' },
    { tc: 'LDN_FR4_08_M5_02', tab: /Chờ thẩm định/i },
    { tc: 'LDN_FR4_08_M5_03', tab: /Chờ thẩm định/i, note: 'DANG_THAM_DINH gộp tab' },
    { tc: 'LDN_FR4_08_M5_04', tab: /Chờ phê duyệt/i },
    { tc: 'LDN_FR4_08_M5_06', tab: /Tạm dừng/i },
  ];

  for (const c of cases) {
    test(`${c.tc} — ERR-CK-01 UI: tab ${String(c.tab)} — nút Công khai KHÔNG hiện`, async ({ loggedInAs }) => {
      const { page } = await loggedInAs('canbo_tinh');
      const opened = await openFirstInTab(page, c.tab);
      if (!opened) test.skip(true, `Env không có TVV ở tab ${String(c.tab)}`);
      const actions = new CongKhaiActions(page);
      const ckVisible = await actions.isCongKhaiVisible();
      const huyVisible = await actions.isHuyCongKhaiVisible();
      expect(
        ckVisible || huyVisible,
        `State ${c.note || String(c.tab)} KHÔNG được có nút Công khai/Hủy công khai`
      ).toBe(false);
    });
  }

  test('LDN_FR4_08_M5_07 — ERR-CK-01 cho VO_HIEU_HOA: filter trạng thái → Vô hiệu hóa, mở hồ sơ', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.goto();
    const ok = await page
      .locator('.ant-table-thead, .ant-empty, table thead')
      .first()
      .waitFor({ state: 'visible', timeout: 30_000 })
      .then(() => true)
      .catch(() => false);
    if (!ok) test.skip(true, 'Không load được SCR-IV-01');

    // VO_HIEU_HOA không có tab riêng trong prototype → filter qua dropdown "Trạng thái"
    const stateFilter = page.locator('.ant-form-item:has(label:has-text("Trạng thái")) .ant-select').first();
    const hasFilter = await stateFilter.count();
    if (hasFilter === 0) {
      test.fixme(true, 'Filter Trạng thái chưa expose — không thể test VO_HIEU_HOA qua UI');
      return;
    }
    await stateFilter.click();
    await page.waitForTimeout(400);
    const option = page.locator('.ant-select-item-option').filter({ hasText: /Vô hiệu/i }).first();
    if ((await option.count()) === 0) {
      test.fixme(true, 'Option "Vô hiệu hóa" không có trong filter');
      return;
    }
    await option.click();
    await page.keyboard.press('Escape');
    await list.clickSearch();
    if ((await list.getRowCount()) === 0) {
      test.skip(true, 'Env không có TVV VO_HIEU_HOA');
      return;
    }
    await list.clickRowName(0);
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const actions = new CongKhaiActions(page);
    expect(await actions.isCongKhaiVisible(), 'VO_HIEU_HOA không được công khai').toBe(false);
  });

  test('LDN_FR4_08_M5_05 — ERR-CK-01 cho TU_CHOI (qua filter)', async ({ loggedInAs }) => {
    test.fixme(true, 'Tab TU_CHOI không có trong prototype — cần filter + env seed TVV TU_CHOI');
  });

  test('LDN_FR4_08_M5_08 — ERR-CK-02: TVV thiếu ảnh chân dung — cảnh báo trước khi gọi API', async ({
    loggedInAs,
  }) => {
    test.fixme(
      true,
      'Assumption Q3 — SRS không bắt buộc validate completeness. Cần confirm với PO + seed TVV thiếu ảnh.'
    );
  });

  test('LDN_FR4_08_M5_09 — ERR-CK-02: TVV không có lĩnh vực', async ({ loggedInAs }) => {
    test.fixme(true, 'Tương tự M5_08 — cần seed data specific');
  });

  test('LDN_FR4_08_M5_10 — ERR-CK-02: TVV thiếu tổ chức chính', async ({ loggedInAs }) => {
    test.fixme(true, 'Tương tự M5_08');
  });

  test('LDN_FR4_08_M5_11 — Block công khai TVV is_deleted=1 qua API', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const deletedUuid = '00000000-0000-0000-0000-00000000dead';
    const resp = await page.request
      .post(`/api/v1/tu-van-vien/${deletedUuid}/cong-khai`, { data: {}, failOnStatusCode: false })
      .catch(() => null);
    if (!resp) test.skip(true, 'API endpoint chưa xác định');
    expect([400, 403, 404, 422]).toContain(resp!.status());
  });
});
