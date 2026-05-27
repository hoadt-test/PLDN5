import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { PhanHoiFormPage } from '../pages/PhanHoiFormPage';
import { openFirstWithStatus, freshLoginAndGotoList } from '../pages/helpers';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-II-07 M1 — Truy cập & Phân quyền', () => {
  test('TC-001 CB NV được phân công mở form phản hồi thành công (HOI_DAP DANG_XU_LY)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const api = new ApiMonitor(page);
    api.start();

    const { detail, row } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    expect(row.trangThai, 'Pre-condition: cần hồ sơ DANG_XU_LY').toBe('Đang xử lý');

    expect(
      await detail.isSoanPhanHoiVisible(4000),
      `Nút "Soạn phản hồi" phải hiển thị khi DANG_XU_LY. API: ${api.summary()}`
    ).toBe(true);

    await detail.clickSoanPhanHoi();
    // Sau click, editor phải visible (không WRN-PH-01 vì giả định CB có phân công; nếu có modal WRN vẫn
    // chấp nhận — test sau sẽ chuyên kiểm WRN-PH-01)
    await page
      .locator('[contenteditable="true"], textarea')
      .first()
      .waitFor({ state: 'visible', timeout: 10_000 });

    api.stop();
    expect(api.get5xx(), `Không được có 5xx:\n${api.summary()}`).toEqual([]);
  });

  test('TC-004 Trạng thái DA_DUYET → nút "Soạn phản hồi" KHÔNG hiển thị', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');

    let detail: PhanHoiFormPage;
    try {
      const r = await openFirstWithStatus(page, 'DA_DUYET', account);
      detail = r.detail;
    } catch {
      test.skip(true, 'Không có hồ sơ DA_DUYET trong dataset — cần seed thêm');
      return;
    }

    expect(
      await detail.isSoanPhanHoiVisible(2000),
      'Khi DA_DUYET, nút "Soạn phản hồi" phải ẩn (UX-Spec row 26 conditional)'
    ).toBe(false);
  });

  test('TC-005 Trạng thái CHO_PHE_DUYET → không thể soạn phản hồi mới', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');

    let detail: PhanHoiFormPage;
    try {
      const r = await openFirstWithStatus(page, 'CHO_PHE_DUYET', account);
      detail = r.detail;
    } catch {
      test.skip(true, 'Không có hồ sơ CHO_PHE_DUYET — cần seed thêm');
      return;
    }

    expect(
      await detail.isSoanPhanHoiVisible(2000),
      'Khi CHO_PHE_DUYET, nút "Soạn phản hồi" phải ẩn (ERR-PH-02 chặn trạng thái sai)'
    ).toBe(false);
  });

  test('TC-059 Chưa đăng nhập truy cập trực tiếp URL hỏi đáp → redirect /login (BR-AUTH-01)', async ({
    browser,
  }) => {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await context.newPage();
    try {
      await page.goto('/hoi-dap');
      await page.waitForLoadState('networkidle');
      // SPA auth guard chạy sau networkidle — wait URL match login/auth (hết flake)
      await page.waitForURL(/\/(login|auth)/, { timeout: 10_000 }).catch(() => {});
      const url = page.url();
      expect(url, `Unauth phải redirect về login/auth. Actual: ${url}`).toMatch(/\/(login|auth)/);
    } finally {
      await context.close();
    }
  });

  test('TC-HD-LIST Pre-condition — có rows trong /hoi-dap (chứng minh data seed OK)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tw');
    const list = await freshLoginAndGotoList(page, account);
    const rows = await list.getRows();
    expect(rows.length, `Dataset /hoi-dap phải có ít nhất 1 row. Rows=${rows.length}`).toBeGreaterThan(0);
  });
});
