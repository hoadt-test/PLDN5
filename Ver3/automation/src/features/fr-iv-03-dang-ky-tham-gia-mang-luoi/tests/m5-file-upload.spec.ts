import * as path from 'path';
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';

const FIXTURE_DIR = path.join(__dirname, '..', 'data', 'fixtures');
const F = (name: string) => path.join(FIXTURE_DIR, name);

test.describe('FR-IV-03 · M5 — Accordion 4: File đính kèm', () => {
  test.setTimeout(180_000);

  async function openForm(loggedInAs: any) {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListPage(page);
    const form = new TvvFormPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAdd();
    await form.waitLoaded();
    return { page, form };
  }

  test('TC-01 [HP] Upload PDF 2MB — hiển thị trong danh sách file', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.uploadFileDinhKem(F('bang_cap.pdf'));
    await expect(page.getByText('bang_cap.pdf').first()).toBeVisible({ timeout: 10_000 });
  });

  test('TC-02 [BVA] PDF đúng 10MB — chấp nhận', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.uploadFileDinhKem(F('bang_cap_10mb.pdf'));
    await expect(page.getByText('bang_cap_10mb.pdf').first()).toBeVisible({ timeout: 20_000 });
  });

  test('TC-03 [BVA] PDF 21MB — vượt giới hạn app (20MB) → reject', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.uploadFileDinhKem(F('bang_cap_21mb.pdf'));
    await page.waitForTimeout(2000);
    const fileListed = await page.getByText('bang_cap_21mb.pdf').first().isVisible().catch(() => false);
    const hasErrorToast =
      (await page.locator('.ant-message-error, .ant-notification-notice-error').isVisible().catch(() => false)) ||
      (await page.locator('text=/dung lượng|tối đa|20MB|vượt/i').first().isVisible().catch(() => false));
    expect(hasErrorToast || !fileListed, 'File >20MB phải bị reject (lỗi toast HOẶC không hiển thị trong list)').toBe(true);
  });

  test('TC-04 [SRS-mismatch] File đính kèm KHÔNG bắt buộc trong app (SRS FR-IV-03 ERR-DK-03 nói bắt buộc)', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    const fileErr = errors.find((e) => /File|Bằng cấp|đính kèm/i.test(e));
    expect(fileErr, `App không required file — lệch SRS ERR-DK-03. Actual: ${JSON.stringify(errors)}`).toBeFalsy();
  });

  test('TC-07 [EP] Upload .txt (không whitelist) → reject', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.uploadFileDinhKem(F('not_allowed.txt'));
    await page.waitForTimeout(1500);
    const fileListed = await page.getByText('not_allowed.txt').first().isVisible().catch(() => false);
    const hasError =
      (await page.locator('.ant-message-error, .ant-notification-notice-error').isVisible().catch(() => false)) ||
      (await page.locator('text=/định dạng|chấp nhận|không hợp lệ/i').first().isVisible().catch(() => false));
    expect(hasError || !fileListed, '.txt phải bị reject').toBe(true);
  });

  test('TC-09 [Edge] Upload PDF rỗng (0 byte) → reject', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.uploadFileDinhKem(F('empty.pdf'));
    await page.waitForTimeout(2000);
    const fileListed = await page.getByText('empty.pdf').first().isVisible().catch(() => false);
    const errorToast =
      (await page.locator('.ant-message-error, .ant-notification-notice-error').isVisible().catch(() => false)) ||
      (await page.locator('text=/dung lượng|rỗng|không hợp lệ|0 B/i').first().isVisible().catch(() => false));
    expect(errorToast && !fileListed, 'App phải reject file 0 byte').toBe(true);
  });

  test.fixme('TC-10 [Sec] Upload file EICAR virus — cần ClamAV env verify', async () => {
    // Discovery: upload EICAR .pdf → file not listed + no virus toast → inconclusive.
    // Backend có thể reject do invalid PDF signature hoặc có ClamAV. Cần verify riêng.
  });
});
