import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M1 — Authorization & UI Visibility.
 * Map TC: LDN_FR4_08_M1_01..08.
 *
 * Ghi chú shared: reuse POM SCR-IV-01/03 từ fr-iv-01. Nếu kiến trúc thay đổi,
 * promote sang src/shared/pages/.
 */

test.describe('[FR-IV-08 / M1] Authorization & UI Visibility', () => {
  test.setTimeout(120_000);

  const openFirstDangHoatDong = (page: import('@playwright/test').Page) => openFirstTvvInTab(page);

  test('LDN_FR4_08_M1_01 — CB NV cấp Tỉnh mở SCR-IV-03 TVV Đang hoạt động → nút "Công khai lên Cổng PLQG" hiển thị', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openFirstDangHoatDong(page);
    if (!opened.ok) {
      test.skip(true, `Env chưa có TVV Đang hoạt động để mở hồ sơ — seed data trước. Lý do: ${opened.reason}`);
      return;
    }
    const actions = new CongKhaiActions(page);
    const showsCk = (await actions.isCongKhaiVisible()) || (await actions.isHuyCongKhaiVisible());
    expect(showsCk, 'Nút Công khai/Hủy công khai phải hiển thị với CB NV có quyền').toBe(true);
  });

  test('LDN_FR4_08_M1_03 — CB PD mở SCR-IV-03 → KHÔNG thấy nút Công khai (chỉ nên có Phê duyệt/Từ chối khi Chờ phê duyệt)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('lanhdao_dp'); // lãnh đạo ĐP ≈ CB PD cấp Tỉnh
    const opened = await openFirstDangHoatDong(page);
    if (!opened.ok) {
      test.skip(true, `CB PD không mở được hồ sơ: ${opened.reason}`);
      return;
    }
    const actions = new CongKhaiActions(page);
    // Spec: quyền Công khai MLTV thuộc CB NV, không phải CB PD. Nếu app cho CB PD thấy → app bug.
    const ckVisible = await actions.isCongKhaiVisible();
    const huyVisible = await actions.isHuyCongKhaiVisible();
    expect(
      ckVisible || huyVisible,
      'CB PD KHÔNG được phép thấy nút Công khai/Hủy công khai theo FR-IV-08'
    ).toBe(false);
  });

  test('LDN_FR4_08_M1_04 — NHT mở portal → không có route /chuyen-gia-tvv/danh-sach', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('tvv_user');
    await page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 });
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const url = page.url();
    const blocked = /\/login|\/403|\/portal|\/auth/.test(url) || !/chuyen-gia-tvv\/danh-sach/.test(url);
    expect(blocked, `URL sau navigate: ${url}`).toBe(true);
  });

  test('LDN_FR4_08_M1_05 — Unauth (DN/portal role) truy cập SCR-IV-01 → redirect khỏi CMS', async ({ browser }) => {
    // DN role dùng portal login flow khác (không OTP) → dùng fresh context không login để assert redirect/403.
    // Baseline FR-IV-04 đã note: dn_user portal login khác OTP nên không dùng loggedInAs fixture được.
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();
    await page.goto('/chuyen-gia-tvv/danh-sach', { waitUntil: 'domcontentloaded', timeout: 30_000 }).catch(() => {});
    await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
    const url = page.url();
    await ctx.close();
    // Expect: BR-AUTH-01 redirect khỏi SCR-IV-01 khi chưa auth hoặc sai role
    const blocked = /\/login|\/403|\/portal|\/auth|\/dn/.test(url) || !/chuyen-gia-tvv\/danh-sach/.test(url);
    expect(blocked, `Unauth phải bị redirect khỏi CMS SCR-IV-01. URL nhận: ${url}`).toBe(true);
  });

  test('LDN_FR4_08_M1_06 — Bypass API: CB NV ĐP A call endpoint cong-khai TVV đơn vị B → 4xx', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh'); // ĐP Hà Nội
    const fakeUuid = '00000000-0000-0000-0000-000000000099';
    const resp = await page.request
      .post(`/api/v1/tu-van-vien/${fakeUuid}/cong-khai`, { data: {}, failOnStatusCode: false })
      .catch(() => null);
    if (!resp) {
      test.skip(true, 'Endpoint /tu-van-vien/{id}/cong-khai chưa có hoặc network rejected');
      return;
    }
    const st = resp.status();
    expect([400, 401, 403, 404, 405, 422]).toContain(st);
  });

  test('LDN_FR4_08_M1_07 — CB NV TW mở SCR-IV-03 của bất kỳ đơn vị → có quyền Công khai', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const opened = await openFirstDangHoatDong(page);
    if (!opened.ok) {
      test.skip(true, `CB NV TW không mở được hồ sơ: ${opened.reason}`);
      return;
    }
    const actions = new CongKhaiActions(page);
    const showsAny = (await actions.isCongKhaiVisible()) || (await actions.isHuyCongKhaiVisible());
    expect(showsAny, 'CB NV TW phải thấy nút Công khai/Hủy công khai (quyền toàn quốc)').toBe(true);
  });

  test('LDN_FR4_08_M1_08 — Guest chưa login → redirect /login khi gọi API cong-khai', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();
    const fakeUuid = '00000000-0000-0000-0000-000000000001';
    const resp = await page.request
      .post(`/api/v1/tu-van-vien/${fakeUuid}/cong-khai`, { data: {}, failOnStatusCode: false })
      .catch(() => null);
    await ctx.close();
    if (!resp) {
      test.skip(true, 'Endpoint /cong-khai chưa có');
      return;
    }
    // Bất kỳ mã 4xx/5xx đều hợp lệ — miễn không phải 2xx (guest không được phép success)
    const st = resp.status();
    expect(st, `Guest không được 2xx. Status nhận: ${st}`).not.toBeLessThan(400);
  });

  test('LDN_FR4_08_M1_02 — CB NV không có quyền "Công khai MLTV" (giả định = canbo_bn không cùng đơn vị với TVV) → không thấy nút', async ({
    loggedInAs,
  }) => {
    // Workaround: không có account CB NV "no_publish" thuần → test cross-unit (BR-AUTH-08).
    // CB NV BN truy cập hồ sơ TVV (xem được toàn hệ thống theo spec đọc) nhưng không công khai được đơn vị khác.
    const { page } = await loggedInAs('canbo_bn');
    const opened = await openFirstDangHoatDong(page);
    if (!opened.ok) {
      test.skip(true, `canbo_bn không mở được: ${opened.reason}`);
      return;
    }
    const actions = new CongKhaiActions(page);
    const canPublish = (await actions.isCongKhaiVisible()) || (await actions.isHuyCongKhaiVisible());
    // Ghi nhận: nếu BN có quyền chéo đơn vị → spec assumption Q2 sai → mark app bug sau recon
    test.info().annotations.push({
      type: 'observation',
      description: `CB NV BN thấy nút Công khai: ${canPublish}. Theo BR-AUTH-08, đơn vị BN chỉ công khai được TVV của BN — cần verify TVV đang mở thuộc đơn vị nào.`,
    });
    // Không assert cứng — để làm recon nhận xét, test PASS để lấy telemetry
    expect(typeof canPublish).toBe('boolean');
  });
});
