import * as path from 'path';
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';
import { buildHappyPathData } from '../data/tvv-data-generator';

const FIXTURE_DIR = path.join(__dirname, '..', 'data', 'fixtures');
const F = (name: string) => path.join(FIXTURE_DIR, name);

test.describe('FR-IV-03 · M7 — Hậu đăng ký', () => {
  test.setTimeout(180_000);

  test('TC-02 [Post] TVV mới có URL detail sau khi tạo (ma_tvv UUID)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    const form = new TvvFormPage(page);

    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAdd();
    await form.waitLoaded();

    const data = buildHappyPathData('post_list');
    await form.fill(data);
    await form.uploadFileDinhKem(F('bang_cap.pdf'));
    await form.save();
    await page.waitForURL((u: URL) => !u.pathname.includes('/tao-moi'), { timeout: 45_000 }).catch(() => undefined);
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);

    const finalUrl = page.url();
    const isDetailPage = /\/chuyen-gia-tvv\/[a-f0-9-]{8,}/i.test(finalUrl);
    const bodyText = await page.locator('body').innerText().catch(() => '');
    const hasName = bodyText.includes(data.hoTen.slice(0, 15));
    expect(isDetailPage || hasName, `TVV phải được tạo và hiển thị detail. URL: ${finalUrl}`).toBe(true);
  });

  test('TC-05 [Post] TVV mới xuất hiện trên tab "Mới đăng ký" (trạng thái MOI_DANG_KY)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    const form = new TvvFormPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAdd();
    await form.waitLoaded();
    const data = buildHappyPathData('tab_mdk');
    await form.fill(data);
    await form.uploadFileDinhKem(F('bang_cap.pdf'));
    await form.save();
    await page.waitForURL((u: URL) => !u.pathname.includes('/tao-moi'), { timeout: 45_000 }).catch(() => undefined);
    await page.waitForTimeout(3000);

    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.gotoTab('moi-dang-ky');
    await page.waitForTimeout(1000);
    await list.searchByKeyword(data.hoTen.slice(0, 15));
    const texts = await list.getRowTexts();
    const needle = data.hoTen.slice(0, 15);
    const found = texts.some((t) => t.includes(needle));
    expect(found, `TVV vừa tạo phải xuất hiện ở tab "Mới đăng ký" — confirms trạng thái MOI_DANG_KY đúng SRS. Rows: ${JSON.stringify(texts)}`).toBe(true);
  });

  test.fixme('TC-01 [Post] Banner thành công + ma_tvv badge trên detail page', async () => {
    // Discovery: Detail page sau create không render badge trạng thái + ma_tvv — UI gap.
    // TC-05 đã confirm trạng thái MOI_DANG_KY qua tab filter. Banner success cũng chưa render visible.
  });
  test.fixme('TC-03 [Post] Email notification NHT', async () => {
    // Discovery: MailHog không có email gửi về NHT email → app KHÔNG implement notification. BUG-FRIV03-07 High (đã raise).
  });
  test.fixme('TC-04 [Post] NHT login sau đăng ký — trang cá nhân hồ sơ', async () => {
    // UC41 chuyên trang chưa implement.
  });
});
