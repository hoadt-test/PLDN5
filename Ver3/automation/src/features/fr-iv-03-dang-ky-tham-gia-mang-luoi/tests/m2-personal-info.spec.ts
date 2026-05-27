import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';
import { strOfLength, vietnameseStr } from '../data/tvv-data-generator';

test.describe('FR-IV-03 · M2 — Accordion 1: Thông tin cá nhân', () => {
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

  test('TC-04 [Neg] Submit rỗng → nhiều field bắt buộc báo lỗi', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    expect(errors.length, `Phải có ≥7 lỗi validation. Actual: ${JSON.stringify(errors)}`).toBeGreaterThanOrEqual(7);
    const joined = errors.join(' ');
    expect(joined).toMatch(/Họ tên/);
    expect(joined).toMatch(/Email/);
    expect(joined).toMatch(/Giới tính/);
    expect(joined).toMatch(/CCCD|CMND/);
  });

  test('TC-02 [BVA] Họ tên = 200 ký tự — biên hợp lệ', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    const name200 = vietnameseStr(200);
    expect(name200.length).toBe(200);
    await form.hoTenInput.fill(name200);
    await form.hoTenInput.blur();
    const errors = await form.getFieldErrors();
    expect(errors.find((e) => /Họ tên/.test(e) && /tối đa|200/.test(e)), `200 ký tự phải hợp lệ. Actual: ${JSON.stringify(errors)}`).toBeUndefined();
  });

  test('TC-03 [BVA] Họ tên = 201 ký tự — vượt biên', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.hoTenInput.fill(strOfLength(201));
    await form.save();
    const errors = await form.getFieldErrors();
    const tooLong = errors.find((e) => /Họ tên/i.test(e) && /tối đa|200/.test(e));
    expect(tooLong, `Họ tên 201 phải báo max-length. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });

  test('TC-06 [BVA] CMND/CCCD = 12 chữ số hợp lệ', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.cccdInput.fill('012345678901');
    await form.cccdInput.blur();
    const errors = await form.getFieldErrors();
    const cccdErrors = errors.filter((e) => /CCCD|CMND/.test(e) && !/bắt buộc/.test(e));
    expect(cccdErrors, `12 chữ số phải hợp lệ. Actual: ${JSON.stringify(cccdErrors)}`).toHaveLength(0);
  });

  test('TC-10 [EP] CMND/CCCD chứa chữ cái → báo lỗi', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.cccdInput.fill('00108A012345');
    await form.save();
    const errors = await form.getFieldErrors();
    const invalid = errors.find((e) => /CCCD|CMND/i.test(e) && !/bắt buộc/i.test(e));
    expect(invalid, `CCCD có chữ cái phải báo lỗi. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });

  test('TC-12 [EP] Email sai format → báo lỗi', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.emailInput.fill('nht.test.domain.vn');
    await form.save();
    const errors = await form.getFieldErrors();
    const invalid = errors.find((e) => /Email/i.test(e) && !/bắt buộc/i.test(e));
    expect(invalid, `Email không @ phải báo lỗi. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });

  test('TC-11 [EP] Email hợp lệ — không báo lỗi', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.emailInput.fill('nht.test+tag@domain.co.vn');
    await form.emailInput.blur();
    const errors = await form.getFieldErrors();
    const emailErrors = errors.filter((e) => /Email/i.test(e) && !/bắt buộc/i.test(e));
    expect(emailErrors).toHaveLength(0);
  });

  test('TC-15 [BVA] SDT = 10 chữ số hợp lệ', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.sdtInput.fill('0912345678');
    await form.sdtInput.blur();
    const errors = await form.getFieldErrors();
    const sdtErrors = errors.filter((e) => /điện thoại|SDT/i.test(e) && !/bắt buộc/i.test(e));
    expect(sdtErrors).toHaveLength(0);
  });

  test('TC-17 [BVA] SDT = 9 chữ số → báo lỗi', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.sdtInput.fill('091234567');
    await form.save();
    const errors = await form.getFieldErrors();
    const sdtErr = errors.find((e) => /điện thoại/i.test(e) && !/bắt buộc/i.test(e));
    expect(sdtErr, `SDT 9 số phải báo lỗi. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });

  test('TC-18 [BVA] SDT = 12 chữ số → báo lỗi', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.sdtInput.fill('091234567890');
    await form.save();
    const errors = await form.getFieldErrors();
    const sdtErr = errors.find((e) => /điện thoại/i.test(e) && !/bắt buộc/i.test(e));
    expect(sdtErr, `SDT 12 số phải báo lỗi. Actual: ${JSON.stringify(errors)}`).toBeTruthy();
  });
});
