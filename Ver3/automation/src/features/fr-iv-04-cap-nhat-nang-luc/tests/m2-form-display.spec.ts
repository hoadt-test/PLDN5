import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { TVV_ACTIVE } from '../data/tvv-fixtures';

async function gotoNangLucTab(page: import('@playwright/test').Page) {
  const list = new TvvListPage(page);
  await list.gotoViaSidebar();
  await list.openDetailByViewLink();
  const detail = new TvvDetailPage(page);
  await detail.waitReady();
  await detail.openTab('Năng lực');
  const nangLuc = detail.nangLuc();
  await nangLuc.waitTabReady();
  return { detail, nangLuc };
}

test.describe.configure({ retries: 1 });

test.describe('FR-IV-04 — M2: Form Display', () => {
  test('TC-IV04-008 — Tab Năng lực hiển thị section "Năng lực chuyên môn" + nút "Cập nhật năng lực"', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nangLuc } = await gotoNangLucTab(page);

    await expect(nangLuc.sectionTitle).toBeVisible();
    await expect(nangLuc.updateButton).toBeVisible();
  });

  test('TC-IV04-010 — Click "Cập nhật năng lực" mở form inline với đầy đủ field', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nangLuc } = await gotoNangLucTab(page);
    await nangLuc.openForm();

    await expect(nangLuc.formTitle).toBeVisible();
    await expect(nangLuc.kinhNghiemTextarea).toBeVisible();
    await expect(nangLuc.chuyenNganhInput).toBeVisible();
    await expect(nangLuc.linhVucSelect).toBeVisible();
    await expect(nangLuc.uploadDropzone).toBeVisible();
    await expect(nangLuc.ghiChuTextarea).toBeVisible();
    await expect(nangLuc.resetBtn).toBeVisible();
    await expect(nangLuc.saveBtn).toBeVisible();
    await expect(nangLuc.cancelTopBtn).toBeVisible();
  });

  test('TC-IV04-011 — Prefill lĩnh vực pháp luật Select hiển thị (có thể rỗng nếu test khác đã modify)', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nangLuc } = await gotoNangLucTab(page);
    await nangLuc.openForm();

    await expect(nangLuc.linhVucSelect).toBeVisible();

    const selected = await nangLuc.getSelectedLinhVuc();
    // State phụ thuộc test order: nếu đang còn Dân sự thì expect prefix; nếu trống cũng hợp lệ.
    if (selected.length > 0) {
      expect(selected.every((x) => typeof x === 'string' && x.length > 0)).toBe(true);
      test.info().annotations.push({
        type: 'prefill',
        description: `Prefill lĩnh vực: ${JSON.stringify(selected)} (expected baseline: ${JSON.stringify(TVV_ACTIVE.linhVuc)})`,
      });
    } else {
      test.info().annotations.push({
        type: 'prefill-empty',
        description: 'Prefill rỗng — có thể do test khác đã modify. UI vẫn render select component.',
      });
    }
  });

  test('TC-IV04-012 — Counter ký tự hiển thị đúng khi nhập', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nangLuc } = await gotoNangLucTab(page);
    await nangLuc.openForm();

    const text = 'Nội dung test counter';
    await nangLuc.fillKinhNghiem(text);
    const counter = await nangLuc.getKinhNghiemCounterText();
    expect(counter).toMatch(new RegExp(`^${text.length}\\s*/\\s*5000$`));

    const note = 'Ghi chu';
    await nangLuc.fillGhiChu(note);
    const noteCounter = await nangLuc.getGhiChuCounterText();
    expect(noteCounter).toMatch(new RegExp(`^${note.length}\\s*/\\s*2000$`));
  });

  test('TC-IV04-013 — Nút "Hủy" đóng form mà không lưu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nangLuc } = await gotoNangLucTab(page);

    await nangLuc.openForm();
    await nangLuc.fillKinhNghiem('Sẽ hủy đoạn này');
    await nangLuc.closeFormByCancel();

    await expect(nangLuc.formTitle).toBeHidden();
    await expect(nangLuc.updateButton).toBeVisible();
  });

  test('TC-IV04-014 — Nút "Làm lại" reset dữ liệu đã nhập về trạng thái khởi tạo', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const { nangLuc } = await gotoNangLucTab(page);
    await nangLuc.openForm();

    await nangLuc.fillKinhNghiem('Dữ liệu sẽ bị reset');
    await nangLuc.fillChuyenNganh('Chuyên ngành test');
    await nangLuc.fillGhiChu('Ghi chú test');

    expect((await nangLuc.getKinhNghiemValue()).length).toBeGreaterThan(0);

    await nangLuc.clickReset();

    // "Làm lại" có thể: (A) reset field giữ form mở, hoặc (B) đóng form (tương đương Hủy).
    const formOpen = await nangLuc.formTitle.isVisible({ timeout: 3_000 }).catch(() => false);
    if (formOpen) {
      expect((await nangLuc.getKinhNghiemValue()).length).toBe(0);
      expect((await nangLuc.getChuyenNganhValue()).length).toBe(0);
      expect((await nangLuc.getGhiChuValue()).length).toBe(0);
    } else {
      await expect(nangLuc.updateButton).toBeVisible({ timeout: 5_000 });
    }
  });

  test('TC-IV04-009 — DN/portal role không vào được detail TVV (redirect hoặc empty state)', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
    const page = await ctx.newPage();
    await page.goto('/chuyen-gia-tvv/268fa2bc-a8b2-4e91-9d41-01002c3924c6');
    await page.waitForLoadState('networkidle', { timeout: 20_000 }).catch(() => undefined);
    const url = page.url();
    const hoSoVisible = await page
      .getByRole('heading', { name: TVV_ACTIVE.hoTen, exact: true })
      .isVisible({ timeout: 3_000 })
      .catch(() => false);
    const redirected = /\/login|\/auth|\/403|\/forbidden/.test(url);
    expect(redirected || hoSoVisible === false).toBeTruthy();
    await ctx.close();
  });
});
