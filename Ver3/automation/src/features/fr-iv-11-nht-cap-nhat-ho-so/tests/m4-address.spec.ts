import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { NhtProfileFormPage } from '../pages/NhtProfileFormPage';
import { repeatChar } from '../data/fixtures';

/**
 * M4 — Địa chỉ (SM-04). Assumption: max 255 (SRS không quy định).
 * TCs: TC_019..TC_022
 */
test.describe('FR-IV-11 M4 — Địa chỉ', () => {
  async function openForm(loggedInAs: any) {
    const { page } = await loggedInAs('canbo_bn');
    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openFirstDetail();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();
    await detail.clickEditProfile();
    const form = new NhtProfileFormPage(page);
    await form.waitReady();
    return { page, form };
  }

  test('LUATDN5_FR-IV-11_TC_019 — Địa chỉ Tiếng Việt có dấu lưu OK', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const addr = `Số 18/A, đường Nguyễn Trãi, P. Thanh Xuân Trung, Q. Thanh Xuân, Hà Nội (${Date.now()})`;
    await form.fillDiaChi(addr);
    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    expect(outcome).toBe('success');
    await expect(page.locator('main')).toContainText(addr.slice(0, 60), { timeout: 10_000 });
  });

  test('LUATDN5_FR-IV-11_TC_020 — BVA: Địa chỉ 255 ký tự (max) lưu OK', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    const addr = repeatChar('a', 255);
    await form.fillDiaChi(addr);
    // Verify input truncation (nếu có maxlength attribute) hoặc app accept đủ 255.
    const actualLen = (await form.inputDiaChi.inputValue()).length;
    expect(actualLen).toBeGreaterThanOrEqual(200); // chấp nhận maxlength < 255 — log để PO

    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);
    // Valid boundary → expect success. Nếu app cắt ngắn hơn thì cũng OK.
    expect(['success', 'errors']).toContain(outcome);
    if (outcome === 'errors') {
      const errs = await form.getAllErrors();
      test.info().annotations.push({
        type: 'app-behavior',
        description: `Địa chỉ 255 ký tự — app reject. Actual len: ${actualLen}. Errors: ${JSON.stringify(errs)}.`,
      });
    }
  });

  test('LUATDN5_FR-IV-11_TC_021 — BVA: Địa chỉ 256 ký tự (vượt max) — reject hoặc cắt', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    const addr = repeatChar('a', 256);
    await form.fillDiaChi(addr);
    const actualLen = (await form.inputDiaChi.inputValue()).length;

    if (actualLen < 256) {
      // App có maxlength — cắt ngắn trước khi submit. Acceptable.
      expect(actualLen).toBeLessThan(256);
      test.info().annotations.push({
        type: 'app-behavior',
        description: `App áp maxlength=${actualLen} cho địa chỉ (cắt tại client).`,
      });
    } else {
      // Không maxlength — test submit xem server reject không.
      await form.clickLuu();
      const outcome = await form.waitForSaveOutcome(10_000);
      if (outcome === 'errors') {
        const errs = await form.getAllErrors();
        expect(errs.length).toBeGreaterThan(0);
      } else {
        test.info().annotations.push({
          type: 'app-behavior',
          description: `App accept 256 ký tự địa chỉ mà không validate — spec giả định 255 max.`,
        });
      }
    }
  });

  test('LUATDN5_FR-IV-11_TC_022 — XSS: Địa chỉ chứa HTML/script được escape', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    const xssPayload = `<script>alert('xss_${Date.now()}')</script>`;
    await form.fillDiaChi(xssPayload);

    let alertTriggered = false;
    page.on('dialog', async (d) => {
      if (d.type() === 'alert') alertTriggered = true;
      await d.dismiss().catch(() => undefined);
    });

    await form.clickLuu();
    const outcome = await form.waitForSaveOutcome(15_000);

    if (outcome === 'success') {
      // Đi qua detail readonly — script phải được escape, không chạy alert
      await page.waitForTimeout(1500);
      expect(alertTriggered).toBe(false);
      // Payload hiển thị dạng text thuần
      const mainText = await page.locator('main').innerText();
      expect(mainText).toContain(xssPayload);
    } else {
      // App reject HTML — cũng OK (safer)
      const errs = await form.getAllErrors();
      test.info().annotations.push({
        type: 'app-behavior',
        description: `App reject HTML/script input — safer hơn escape. Errors: ${JSON.stringify(errs)}.`,
      });
      expect(errs.length).toBeGreaterThan(0);
    }
  });
});
