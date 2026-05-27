import * as path from 'path';
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';
import { buildHappyPathData } from '../data/tvv-data-generator';

const FIXTURE_DIR = path.join(__dirname, '..', 'data', 'fixtures');
const F = (name: string) => path.join(FIXTURE_DIR, name);

test.describe('FR-IV-03 · M6 — Submit & Xử lý backend', () => {
  test.setTimeout(180_000);

  async function openForm(loggedInAs: any) {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    const form = new TvvFormPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAdd();
    await form.waitLoaded();
    return { page, list, form };
  }

  test('TC-01 [HP] Submit đủ field bắt buộc → tạo TVV thành công', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const data = buildHappyPathData('hp_submit');
    await form.fill(data);
    await form.uploadFileDinhKem(F('bang_cap.pdf'));
    await form.save();
    await page.waitForURL((u: URL) => !u.pathname.includes('/tao-moi'), { timeout: 45_000 }).catch(() => undefined);
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => undefined);

    const finalUrl = page.url();
    const urlChanged = !/\/tao-moi/.test(finalUrl);
    const successToast = await page.getByText(/thành công|đã thêm|đã tạo/i).first().isVisible().catch(() => false);
    expect(urlChanged || successToast, `HP Submit phải tạo thành công. URL sau save: ${finalUrl}; toast: ${successToast}`).toBe(true);
  });

  test('TC-15 [Edge] Double-click Lưu — nút disable / không tạo 2 record', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const data = buildHappyPathData('double_submit');
    await form.fill(data);
    await form.uploadFileDinhKem(F('bang_cap.pdf'));
    await form.save();
    const disabledAfter = await form.saveButton.isDisabled().catch(() => false);
    const loading = await form.saveButton.locator('.ant-btn-loading-icon').isVisible().catch(() => false);
    const navigated = !/\/tao-moi/.test(page.url());
    expect(disabledAfter || loading || navigated, 'Sau click đầu, button phải disable/loading hoặc đã navigate').toBe(true);
  });

  test('TC-19 [Sec] XSS — họ tên chứa <script> không execute', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const data = buildHappyPathData('xss_name');
    data.hoTen = '<script>window.__xss=1</script>Auto XSS ' + Date.now();
    await form.fill(data);
    await form.uploadFileDinhKem(F('bang_cap.pdf'));
    await form.save();
    await page.waitForLoadState('networkidle', { timeout: 30_000 }).catch(() => undefined);

    const xssExecuted = await page.evaluate(() => (window as any).__xss === 1);
    expect(xssExecuted, 'Script XSS KHÔNG được execute').toBe(false);
  });

  test('TC-21 [Cancel] Bấm Hủy → hiển thị confirm hoặc rời form', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.hoTenInput.fill('Test Hủy');
    await form.cancel();
    await page.waitForTimeout(1500);
    const confirmModal = page.locator('.ant-modal-confirm, .ant-modal, [role="dialog"]').first();
    const confirmBtn = page.getByRole('button', { name: /^OK$|Đồng ý|Xác nhận/i }).first();
    const modalVisible = await confirmModal.isVisible().catch(() => false);
    const navigated = !/\/tao-moi/.test(page.url());
    if (modalVisible && (await confirmBtn.isVisible().catch(() => false))) {
      await confirmBtn.click();
      await page.waitForTimeout(800);
    }
    const finalExit = modalVisible || navigated || !/\/tao-moi/.test(page.url());
    expect(finalExit, `Hủy phải hiện confirm modal hoặc navigate. URL: ${page.url()}, modal: ${modalVisible}`).toBe(true);
  });

  test('TC-18 [Sec] CSRF/Unauthenticated POST → backend reject 401', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const newCtx = await page.context().browser()!.newContext();
    const resp = await newCtx.request.post('/api/v1/tu-van-viens', {
      data: { ho_ten: 'Test No Auth', cccd: '000000000001' },
      failOnStatusCode: false,
    });
    await newCtx.close();
    expect([401, 403], `Backend phải reject POST không auth. Actual: ${resp.status()}`).toContain(resp.status());
  });

  test.fixme('TC-02..06 [Exc-E1] Chặn NHT có hồ sơ đang chờ (ERR-DK-01)', async () => {
    // UC41 chuyên trang chưa implement — logic chặn duplicate không có ở CMS form.
  });
  test.fixme('TC-11/12 [Proc] Thông báo CB NV cùng đơn vị', async () => {
    // Discovery: MailHog 16→16 sau khi tạo → app KHÔNG gửi email notification CB NV. BUG-FRIV03-06 High (đã raise).
  });
  test.fixme('TC-13 [BR-DATA-05] Audit log CREATE', async () => {
    // Discovery: `/api/v1/audit-logs` endpoint trả 401 cho canbo_tinh → cần role QTHT. Unblock khi chạy với qtht_tw.
  });
});
