/**
 * FR-IV-12 — M2 Validation input (TC_006..TC_010, TC_037, TC_038)
 *
 * Chiến lược: Submit lý do/trạng thái không hợp lệ → expect validation error trong modal.
 * Các TC này KHÔNG làm thay đổi dữ liệu thực tế (server reject hoặc client validation chặn).
 */
import { Page } from '@playwright/test';
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNav } from '../pages/TvvListNav';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { CapNhatTrangThaiModal } from '../pages/CapNhatTrangThaiModal';
import { lyDoUnique, lyDoWithLength } from '../data/test-data';

async function openModalCanboTinh(loggedInAs: (k: 'canbo_tinh') => Promise<{ page: Page }>) {
  const { page } = await loggedInAs('canbo_tinh');
  const nav = new TvvListNav(page);
  const detail = new TvvDetailPage(page);
  const modal = new CapNhatTrangThaiModal(page);
  await nav.navigateToList();
  await nav.clickTab(/Đang hoạt động/);
  await nav.openFirstRow();
  await detail.waitLoaded();
  await detail.openCapNhatModal();
  await modal.waitOpen();
  return { page, detail, modal };
}

test.describe('FR-IV-12 M2 — Validation input', () => {
  test('TC_006 — Lý do rỗng + trạng thái Tạm dừng → báo lỗi bắt buộc', async ({ loggedInAs }) => {
    const { page, modal } = await openModalCanboTinh(loggedInAs);

    await modal.selectTrangThaiMoi('Tạm dừng');
    await modal.textareaLyDo.fill('');
    await modal.clickXacNhan();

    await page.waitForTimeout(800);
    await expect(modal.modal).toBeVisible();
    const errors = await modal.getErrorMessages();
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.join(' | ')).toMatch(/lý do|bắt buộc|nhập/i);

    await modal.clickHuy();
  });

  test('TC_007 — Lý do 9 ký tự (BVA min-1) → báo lỗi min 10', async ({ loggedInAs }) => {
    const { page, modal } = await openModalCanboTinh(loggedInAs);

    await modal.selectTrangThaiMoi('Tạm dừng');
    await modal.fillLyDo('123456789');
    await modal.clickXacNhan();
    await page.waitForTimeout(800);

    await expect(modal.modal).toBeVisible();
    const errors = await modal.getErrorMessages();
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.join(' | ')).toMatch(/10 ký tự|tối thiểu|ít nhất|min/i);

    await modal.clickHuy();
  });

  test('TC_009 — Lý do 11 ký tự hợp lệ (BVA min+1) — không báo lỗi min-length', async ({ loggedInAs }) => {
    const { page, modal } = await openModalCanboTinh(loggedInAs);

    await modal.selectTrangThaiMoi('Tạm dừng');
    const lyDo11 = lyDoWithLength('tc009_bva_min_plus1', 11).slice(0, 11);
    expect(lyDo11.length).toBe(11);
    await modal.fillLyDo(lyDo11);

    // Trigger blur (focus ra ngoài) — không submit
    await modal.selectTrangThai.click();
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(400);

    const errors = await modal.getErrorMessages();
    const minLengthErr = errors.filter((e) => /10 ký tự|tối thiểu|ít nhất|min/i.test(e));
    expect(minLengthErr.length).toBe(0);

    await modal.clickHuy();
  });

  test('TC_010 — Chưa chọn trạng thái mới → báo lỗi bắt buộc', async ({ loggedInAs }) => {
    const { page, modal } = await openModalCanboTinh(loggedInAs);

    await modal.fillLyDo(lyDoUnique('tc010_missing_status'));
    await modal.clickXacNhan();
    await page.waitForTimeout(800);

    await expect(modal.modal).toBeVisible();
    const errors = await modal.getErrorMessages();
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.join(' | ')).toMatch(/trạng thái|bắt buộc|chọn/i);

    await modal.clickHuy();
  });

  test('TC_037 — Lý do chứa HTML/script → textarea giữ dạng plain text (không thực thi)', async ({ loggedInAs }) => {
    const { page, modal } = await openModalCanboTinh(loggedInAs);

    const xss = '<script>alert(1)</script> vi pham dao duc';
    await modal.selectTrangThaiMoi('Tạm dừng');
    await modal.fillLyDo(xss);

    const val = await modal.textareaLyDo.inputValue();
    expect(val).toBe(xss);

    let dialogFired = false;
    page.once('dialog', async (d) => {
      dialogFired = true;
      await d.dismiss();
    });
    await page.waitForTimeout(500);
    expect(dialogFired).toBe(false);

    await modal.clickHuy();
  });

  test('TC_038 — Lý do tại biên 1000 ký tự (maxlength DOM) — UI chặn nhập thêm', async ({ loggedInAs }) => {
    const { modal } = await openModalCanboTinh(loggedInAs);

    const max = await modal.getLyDoMaxLength();
    expect(max).toBe(1000);

    const overfill = 'a'.repeat(1001);
    await modal.textareaLyDo.fill(overfill);
    const actual = await modal.textareaLyDo.inputValue();
    expect(actual.length).toBe(1000);
    const counter = await modal.getLyDoCounterText();
    expect(counter).toMatch(/1000\s*\/\s*1000/);

    await modal.clickHuy();
  });

  test.fixme('TC_008 — Lý do 10 ký tự (biên min hợp lệ) + DHD→TD happy submit', async () => {
    // BLOCK: submit thật sẽ chuyển trạng thái, phá baseline (chỉ 1 TVV DHD).
    // Unblock: seed TVV phụ hoặc API rollback sau test.
  });
});
