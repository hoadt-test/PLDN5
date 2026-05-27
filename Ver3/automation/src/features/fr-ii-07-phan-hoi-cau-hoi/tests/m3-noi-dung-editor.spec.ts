import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstWithStatus, openSoanPhanHoi, LONG_STRING } from '../pages/helpers';

test.describe('FR-II-07 M3 — Rich-text editor "Nội dung phản hồi"', () => {
  async function openForm(page: any, account: any) {
    const { detail, row } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);
    return { detail, row };
  }

  test('TC-010 Submit nội dung rỗng → ERR-PH-01', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openForm(page, account);

    await detail.fillNoiDung('');
    await detail.clickGuiPhanHoi();
    await page.waitForLoadState('networkidle');

    const errors = await detail.getFormFieldErrors();
    const toasts = await detail.getToastTextsFiltered();
    const all = [...errors, ...toasts.error].join(' | ');
    expect(
      all,
      `Phải có thông báo nội dung bắt buộc (ERR-PH-01). Actual: ${all}`
    ).toMatch(/nội dung|bắt buộc|required|empty|trống/i);
  });

  test('TC-011 Submit nội dung chỉ whitespace → ERR-PH-01', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openForm(page, account);

    await detail.fillNoiDung('   \n\n   ');
    await detail.clickGuiPhanHoi();
    await page.waitForLoadState('networkidle');

    const errors = await detail.getFormFieldErrors();
    const toasts = await detail.getToastTextsFiltered();
    const all = [...errors, ...toasts.error].join(' | ');
    expect(all, `Whitespace-only phải bị trim và báo lỗi. Actual: ${all}`).toMatch(
      /nội dung|bắt buộc|required|trống/i
    );
  });

  test('TC-012 Boundary — nhập đúng 5000 ký tự (max), lưu thành công', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openForm(page, account);

    const content = LONG_STRING(5000, 'a');
    await detail.fillNoiDung(content);
    const stored = await detail.getNoiDungText();
    expect(stored.length, `Editor phải chấp nhận đúng 5000 ký tự. Actual length = ${stored.length}`).toBe(5000);
  });

  test('TC-013 Boundary — paste 5001 ký tự → FE chặn, editor giữ tối đa 5000', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openForm(page, account);

    const content = LONG_STRING(5001, 'b');
    await detail.fillNoiDung(content);
    const stored = await detail.getNoiDungText();
    // Rule SF: Spec nói FE chặn. Nếu stored > 5000 → app bug, expect FAIL.
    expect(
      stored.length,
      `FE phải chặn ≤ 5000 ký tự. Actual length = ${stored.length} (nếu > 5000 = bug ứng dụng)`
    ).toBeLessThanOrEqual(5000);
  });

  test('TC-015 XSS sanitize — payload <script> không execute + lưu text-only', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openForm(page, account);

    let alertFired = false;
    page.on('dialog', (d) => {
      alertFired = true;
      d.dismiss().catch(() => {});
    });

    const payload = `Hello <script>window.__xss_fired=true</script> world`;
    await detail.fillNoiDung(payload);
    await detail.clickLuuNhap().catch(() => {});
    await page.waitForLoadState('networkidle');

    const xssFired = await page.evaluate(() => (window as any).__xss_fired === true);
    expect(xssFired, 'XSS payload không được execute (SEC-06)').toBe(false);
    expect(alertFired, 'KHÔNG được có alert/dialog XSS').toBe(false);

    const html = await detail.getNoiDungInnerHTML();
    expect(
      /<script/i.test(html),
      `Editor phải sanitize thẻ <script>. Actual HTML (head): ${html.slice(0, 200)}`
    ).toBe(false);
  });

  test('TC-016 XSS sanitize — img onerror không execute', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openForm(page, account);

    let alertFired = false;
    page.on('dialog', (d) => {
      alertFired = true;
      d.dismiss().catch(() => {});
    });

    const payload = `<img src=x onerror="window.__xss2=true">`;
    await detail.fillNoiDung(payload);
    await detail.clickLuuNhap().catch(() => {});
    await page.waitForLoadState('networkidle');

    const xss2 = await page.evaluate(() => (window as any).__xss2 === true);
    expect(xss2, 'onerror handler không được execute').toBe(false);
    expect(alertFired, 'Không có dialog XSS').toBe(false);
  });
});
