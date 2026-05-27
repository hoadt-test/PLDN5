import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { NhtProfileFormPage } from '../pages/NhtProfileFormPage';
import { OWNED_TVV_UUID } from '../data/fixtures';

/**
 * M6 — Auth + Ownership (SM-06). BR-AUTH-01 + ERR-CN-02.
 * TCs: TC_027 (cross-user edit), TC_028 (session expired), TC_029 (unauth).
 *
 * LƯU Ý FR-IV-11 CONTEXT: SRS quy định NHT chỉ sửa hồ sơ của chính mình. App chưa có
 * chuyên trang NHT self-service → mọi edit đi qua SCR-IV-02 CMS dành cho CB NV. Do đó
 * "ownership" ở đây test ở lớp đơn vị/cấp (BR-AUTH-08: CB NV chỉ thấy TVV trong đơn vị).
 */
test.describe('FR-IV-11 M6 — Auth + Ownership', () => {
  test('LUATDN5_FR-IV-11_TC_027 — EP4: CB NV khác đơn vị cố truy cập edit TVV-BKH', async ({ loggedInAs }) => {
    // canbo_tinh (Sở Tư pháp HN, cấp ĐP) cố truy cập /chuyen-gia-tvv/{uuid-BKH}/chinh-sua
    const { page } = await loggedInAs('canbo_tinh');

    // Thử direct goto trước (có thể gặp session-drop)
    await page.goto(`/chuyen-gia-tvv/${OWNED_TVV_UUID}/chinh-sua`, { waitUntil: 'domcontentloaded' }).catch(() => undefined);
    await page.waitForLoadState('networkidle').catch(() => undefined);

    const url = page.url();
    // Expect: redirect tới /403 (forbidden) hoặc list page, hoặc form load nhưng save reject.
    const isForbidden = url.includes('/403') || url.includes('/login');
    const isEditForm = url.includes('/chinh-sua');

    if (isForbidden) {
      expect(isForbidden).toBe(true);
    } else if (isEditForm) {
      // App render form — phải verify save bị reject
      const form = new NhtProfileFormPage(page);
      await form.waitReady().catch(() => undefined);
      const saveVisible = await form.btnLuu.isVisible().catch(() => false);
      if (saveVisible) {
        await form.fillDiaChi(`hacked_by_canbo_tinh_${Date.now()}`);
        await form.clickLuu();
        const outcome = await form.waitForSaveOutcome(10_000);
        // Expect errors hoặc toast fail (không phải success)
        if (outcome === 'success') {
          test.info().annotations.push({
            type: 'security-finding',
            description: `canbo_tinh edit được TVV cấp BKH — potential cross-unit ownership leak.`,
          });
        }
        expect(outcome).not.toBe('success');
      } else {
        // Form không có nút Lưu → read-only mode acceptable
        expect(saveVisible).toBe(false);
      }
    } else {
      // URL khác — có thể redirect list
      test.info().annotations.push({
        type: 'app-behavior',
        description: `canbo_tinh truy cập /chinh-sua URL redirect tới: ${url}`,
      });
    }
  });

  test('LUATDN5_FR-IV-11_TC_028 — EP5: Session expired giữa chừng', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openFirstDetail();

    const detail = new TvvDetailPage(page);
    await detail.waitReady();
    await detail.clickEditProfile();

    const form = new NhtProfileFormPage(page);
    await form.waitReady();
    await form.fillDiaChi(`ephemeral_session_${Date.now()}`);

    // Force 401 trên PUT/PATCH để simulate session expired tại thời điểm save.
    // Clear cookies + sessionStorage không đủ vì JWT vẫn cached trong React state.
    await page.route(/\/api\/v1\/tu-van-viens?\//, (route) => {
      if (['PUT', 'PATCH', 'POST'].includes(route.request().method())) {
        return route.fulfill({ status: 401, body: JSON.stringify({ message: 'Session expired' }), contentType: 'application/json' });
      }
      return route.continue();
    });

    await form.clickLuu();
    await page.waitForTimeout(3000);

    // Kết quả: URL vẫn ở form edit (không rời sang detail readonly) vì backend reject 401.
    const stillOnEdit = page.url().endsWith('/chinh-sua');
    const redirectedToLogin = page.url().includes('/login') || page.url().includes('/auth');
    expect(stillOnEdit || redirectedToLogin).toBe(true);

    await page.unroute(/\/api\/v1\/tu-van-viens?\//).catch(() => undefined);
  });

  test('LUATDN5_FR-IV-11_TC_029 — Unauthenticated: truy cập edit URL khi chưa login', async ({ browser }) => {
    // Tạo context mới không dùng loggedInAs → chưa có session
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await ctx.newPage();

    await page.goto(`/chuyen-gia-tvv/${OWNED_TVV_UUID}/chinh-sua`, { waitUntil: 'domcontentloaded' }).catch(() => undefined);
    await page.waitForLoadState('networkidle').catch(() => undefined);

    // Expect: redirect tới /login; không expose form edit
    const url = page.url();
    expect(url).toMatch(/\/login|\/auth/);

    // Form edit không lộ
    const formHeading = await page.getByRole('heading', { name: /Chỉnh sửa hồ sơ TVV/i }).isVisible().catch(() => false);
    expect(formHeading).toBe(false);

    await ctx.close();
  });
});
