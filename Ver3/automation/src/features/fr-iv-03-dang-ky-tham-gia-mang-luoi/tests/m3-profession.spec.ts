import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvFormPage } from '../pages/TvvFormPage';
import { strOfLength } from '../data/tvv-data-generator';

test.describe('FR-IV-03 · M3 — Accordion 2: Nghề nghiệp', () => {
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

  test('TC-02 [Neg] Trình độ rỗng khi Submit → báo bắt buộc', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    expect(errors.join(' ')).toMatch(/Trình độ/);
  });

  test('TC-03 [BVA] Kinh nghiệm = 5000 ký tự — biên hợp lệ', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.kinhNghiemInput.fill(strOfLength(5000));
    const currentLength = await form.kinhNghiemInput.inputValue();
    expect(currentLength.length).toBe(5000);
    const errors = await form.getFieldErrors();
    const knErrors = errors.filter((e) => /Kinh nghiệm/i.test(e));
    expect(knErrors, `5000 ký tự phải hợp lệ. Actual: ${JSON.stringify(knErrors)}`).toHaveLength(0);
  });

  test('TC-04 [BVA] Kinh nghiệm = 5001 ký tự — bị giới hạn', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.kinhNghiemInput.fill(strOfLength(5001));
    const actual = await form.kinhNghiemInput.inputValue();
    expect(actual.length).toBeLessThanOrEqual(5000);
  });

  test('TC-06 [HP] Chuyên ngành text tự do OK', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.chungChiInput.fill('Luật Kinh tế');
    expect(await form.chungChiInput.inputValue()).toBe('Luật Kinh tế');
  });

  test('TC-08 [HP] Chứng chỉ + Số thẻ rỗng → không báo bắt buộc', async ({ loggedInAs }) => {
    const { form } = await openForm(loggedInAs);
    await form.save();
    const errors = await form.getFieldErrors();
    const chungChiErr = errors.find((e) => /Chứng chỉ hành nghề/i.test(e));
    const soTheErr = errors.find((e) => /Số thẻ/i.test(e));
    expect(chungChiErr).toBeUndefined();
    expect(soTheErr).toBeUndefined();
  });
});
