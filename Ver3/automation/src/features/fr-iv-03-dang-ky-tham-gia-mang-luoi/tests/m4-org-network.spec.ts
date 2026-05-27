import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';

test.describe('FR-IV-03 · M4 — Accordion 3: Tổ chức & Mạng lưới', () => {
  test.setTimeout(120_000);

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

  test('TC-03 [Neg] Không chọn lĩnh vực → báo "Phải chọn ít nhất 1"', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    const lvErr = errors.find((e) => /lĩnh vực|ít nhất 1/i.test(e));
    expect(lvErr, `Thiếu lĩnh vực phải báo lỗi. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });

  test('TC-01 [HP] Chọn 1 lĩnh vực PL — pass validation', async ({ loggedInAs }) => {
    const { page, form } = await openForm(loggedInAs);
    await form.linhVucSelect.click();
    const firstOption = page.locator('.ant-select-item-option').first();
    await firstOption.waitFor({ state: 'visible', timeout: 10_000 });
    await firstOption.click();
    await page.keyboard.press('Escape');
    await form.save();
    const errors = await form.getFieldErrors();
    const lvErr = errors.find((e) => /lĩnh vực/i.test(e));
    expect(lvErr, `Sau khi chọn lĩnh vực, không được báo lỗi. Actual: ${JSON.stringify(errors)}`).toBeUndefined();
  });

  test('TC-06 [SRS-mismatch] Tổ chức chính bắt buộc trong app (SRS FR-IV-03 nói tùy chọn)', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    const tcErr = errors.find((e) => /Tổ chức chính/i.test(e));
    expect(tcErr, `App bắt buộc Tổ chức chính — lệch SRS FR-IV-03. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });

  test('TC-10 [SRS-mismatch] Địa bàn KHÔNG bắt buộc trong app (SRS nói bắt buộc)', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    const dbErr = errors.find((e) => /Địa bàn/i.test(e));
    expect(dbErr, `App không required địa bàn — lệch SRS M4_10. Actual: ${JSON.stringify(errors)}`).toBeFalsy();
  });
});
