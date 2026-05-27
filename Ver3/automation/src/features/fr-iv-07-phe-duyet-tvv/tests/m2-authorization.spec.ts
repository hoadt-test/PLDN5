import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { TuVanVienDetailPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienDetailPage';

/**
 * FR-IV-07 — Module M2 "Authorization & Button Visibility"
 * TC_003: CB PD cùng cấp thấy 2 nút Phê duyệt + Từ chối
 * TC_004: CB PD KHÁC cấp không thấy 2 nút (BR-AUTH-05)
 * TC_005: CB NV không thấy 2 nút
 * TC_006: NHT/DN truy cập URL → deny/redirect
 * TC_007: State MOI_DANG_KY → ẩn 2 nút
 * TC_008: State DANG_HOAT_DONG → ẩn 2 nút
 * TC_009: State TU_CHOI → ẩn 2 nút
 */

async function gotoFirstOfTab(
  page: import('@playwright/test').Page,
  tabRegex: RegExp,
): Promise<{ hasRecord: boolean }> {
  const list = new TuVanVienListPage(page);
  await list.gotoViaSidebar().catch(async () => {
    await list.goto();
  });
  await list.waitLoaded();
  const tab = list.tabs.filter({ hasText: tabRegex }).first();
  if ((await tab.count()) === 0) return { hasRecord: false };
  await tab.click();
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(800);
  const rowCount = await list.tableRows.count();
  if (rowCount === 0) return { hasRecord: false };
  await list.tableRows.first().locator('a').first().click();
  await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
  await page.waitForLoadState('networkidle').catch(() => {});
  return { hasRecord: true };
}

test.describe('FR-IV-07 M2 — Authorization & Button Visibility', () => {
  test('TC_003 — CB PD cùng cấp (lanhdao_dp) mở TVV Chờ phê duyệt → thấy 2 nút Phê duyệt + Từ chối', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstOfTab(page, /Chờ phê duyệt/i);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: tab "Chờ phê duyệt" ĐP rỗng → cần seed TVV CHO_PHE_DUYET cấp ĐP');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasPheDuyet = await detail.hasButton(/^Phê duyệt$/i);
    const hasTuChoi = await detail.hasButton(/^Từ chối$/i);
    expect(hasPheDuyet, 'Nút Phê duyệt phải hiển thị cho CB PD cùng cấp').toBeTruthy();
    expect(hasTuChoi, 'Nút Từ chối phải hiển thị cho CB PD cùng cấp').toBeTruthy();
  });

  test('TC_004 — CB PD KHÁC cấp (lanhdao_tw) mở TVV cấp ĐP → không thấy 2 nút', async ({ loggedInAs }) => {
    // Log vào lanhdao_dp để lấy UUID TVV CHO_PHE_DUYET cấp ĐP, rồi đổi context TW mở trực tiếp URL
    const seeder = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstOfTab(seeder.page, /Chờ phê duyệt/i);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: không có TVV CHO_PHE_DUYET cấp ĐP để làm test khác cấp');
      return;
    }
    const uuid = seeder.page.url().match(/\/chuyen-gia-tvv\/([0-9a-f-]{8,})/)?.[1];
    expect(uuid, 'UUID TVV phải parse được từ URL').toBeTruthy();

    const other = await loggedInAs('lanhdao_tw');
    await other.page.goto(`/chuyen-gia-tvv/${uuid}`);
    await other.page.waitForLoadState('networkidle').catch(() => {});

    const detailTw = new TuVanVienDetailPage(other.page);
    await detailTw.waitLoaded().catch(() => {});

    // Nếu bị deny (redirect /403/login) → pass (authorize đúng)
    const urlNow = other.page.url();
    if (/\/(403|404|login|auth)/.test(urlNow)) {
      expect(true, 'TW bị deny URL → hợp lệ').toBeTruthy();
      return;
    }

    const hasPheDuyet = await detailTw.hasButton(/^Phê duyệt$/i);
    const hasTuChoi = await detailTw.hasButton(/^Từ chối$/i);
    expect(hasPheDuyet, 'TW KHÔNG được thấy nút Phê duyệt hồ sơ ĐP (BR-AUTH-05)').toBeFalsy();
    expect(hasTuChoi, 'TW KHÔNG được thấy nút Từ chối hồ sơ ĐP (BR-AUTH-05)').toBeFalsy();
  });

  test('TC_005 — CB NV (canbo_tinh) không thấy 2 nút Phê duyệt/Từ chối', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const seed = await gotoFirstOfTab(page, /Chờ phê duyệt/i);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: tab "Chờ phê duyệt" rỗng cho CB NV ĐP');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasPheDuyet = await detail.hasButton(/^Phê duyệt$/i);
    const hasTuChoi = await detail.hasButton(/^Từ chối$/i);
    expect(hasPheDuyet, 'CB NV KHÔNG được thấy nút Phê duyệt').toBeFalsy();
    expect(hasTuChoi, 'CB NV KHÔNG được thấy nút Từ chối').toBeFalsy();
  });

  test('TC_006 — DN (dn_user) truy cập URL TVV → bị deny/redirect', async ({ loggedInAs }) => {
    const seeder = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstOfTab(seeder.page, /Chờ phê duyệt/i);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: không có TVV CHO_PHE_DUYET làm seed');
      return;
    }
    const uuid = seeder.page.url().match(/\/chuyen-gia-tvv\/([0-9a-f-]{8,})/)?.[1];

    const dn = await loggedInAs('dn_user');
    await dn.page.goto(`/chuyen-gia-tvv/${uuid}`);
    await dn.page.waitForLoadState('networkidle').catch(() => {});
    const urlNow = dn.page.url();
    const denied = /\/(403|404|login|auth|home|dashboard)/.test(urlNow) || !urlNow.includes(`/chuyen-gia-tvv/${uuid}`);
    // Nếu vẫn ở URL đó thì ít nhất 2 nút phải ẩn
    if (!denied) {
      const d = new TuVanVienDetailPage(dn.page);
      const hasPheDuyet = await d.hasButton(/^Phê duyệt$/i);
      const hasTuChoi = await d.hasButton(/^Từ chối$/i);
      expect(hasPheDuyet || hasTuChoi, 'DN KHÔNG được thấy action buttons FR-IV-07').toBeFalsy();
    } else {
      expect(denied, 'DN phải bị redirect khỏi URL TVV').toBeTruthy();
    }
  });

  test('TC_007 — State MOI_DANG_KY → ẩn nút Phê duyệt/Từ chối', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstOfTab(page, /Mới đăng ký/i);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: tab "Mới đăng ký" rỗng');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasPheDuyet = await detail.hasButton(/^Phê duyệt$/i);
    const hasTuChoi = await detail.hasButton(/^Từ chối$/i);
    expect(hasPheDuyet, 'State MOI_DANG_KY → KHÔNG có nút Phê duyệt').toBeFalsy();
    expect(hasTuChoi, 'State MOI_DANG_KY → KHÔNG có nút Từ chối').toBeFalsy();
  });

  test('TC_008 — State DANG_HOAT_DONG → ẩn nút Phê duyệt/Từ chối', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    const seed = await gotoFirstOfTab(page, /Đang hoạt động/i);
    if (!seed.hasRecord) {
      test.fixme(true, 'Data gap: tab "Đang hoạt động" rỗng');
      return;
    }
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasPheDuyet = await detail.hasButton(/^Phê duyệt$/i);
    const hasTuChoi = await detail.hasButton(/^Từ chối$/i);
    expect(hasPheDuyet, 'State DANG_HOAT_DONG → KHÔNG có nút Phê duyệt').toBeFalsy();
    expect(hasTuChoi, 'State DANG_HOAT_DONG → KHÔNG có nút Từ chối').toBeFalsy();
  });

  test('TC_009 — State TU_CHOI → ẩn nút Phê duyệt/Từ chối', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('lanhdao_dp');
    // Tab "Từ chối" có thể không tồn tại mặc định → fallback: tìm trong filter
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar().catch(async () => {
      await list.goto();
    });
    await list.waitLoaded();
    const tabTuChoi = list.tabs.filter({ hasText: /Từ chối/i }).first();
    if ((await tabTuChoi.count()) === 0) {
      test.fixme(true, 'Không có tab "Từ chối" mặc định → cần filter state TU_CHOI qua dropdown');
      return;
    }
    await tabTuChoi.click();
    await page.waitForLoadState('networkidle').catch(() => {});
    if ((await list.tableRows.count()) === 0) {
      test.fixme(true, 'Data gap: không có TVV state TU_CHOI');
      return;
    }
    await list.tableRows.first().locator('a').first().click();
    await page.waitForURL(/\/chuyen-gia-tvv\/[0-9a-f-]{8,}/, { timeout: 15_000 });
    const detail = new TuVanVienDetailPage(page);
    await detail.waitLoaded();
    const hasPheDuyet = await detail.hasButton(/^Phê duyệt$/i);
    const hasTuChoi = await detail.hasButton(/^Từ chối$/i);
    expect(hasPheDuyet, 'State TU_CHOI → KHÔNG có nút Phê duyệt').toBeFalsy();
    expect(hasTuChoi, 'State TU_CHOI → KHÔNG có nút Từ chối').toBeFalsy();
  });
});
