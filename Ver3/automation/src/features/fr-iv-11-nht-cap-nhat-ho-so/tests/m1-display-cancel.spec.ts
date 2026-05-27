import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailPage } from '../pages/TvvDetailPage';
import { NhtProfileFormPage } from '../pages/NhtProfileFormPage';
import { uniqAddress } from '../data/fixtures';

/**
 * M1 — Hiển thị form + Readonly confirmation + Hủy (SM-01, SM-09, SM-10)
 * TCs: TC_001, TC_033, TC_034, TC_035
 *
 * Actor: canbo_bn (sở hữu TVV-BKH-0001 "Smoke V2 TVV" đồng đơn vị BKH).
 * UC49 chuyên trang NHT chưa implement → test qua SCR-IV-02 form CMS.
 */
test.describe('FR-IV-11 M1 — Display + Cancel', () => {
  test('LUATDN5_FR-IV-11_TC_001 — Hiển thị form Sửa hồ sơ với giá trị hiện tại', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');

    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    expect(await list.countRows()).toBeGreaterThan(0);

    await list.openFirstDetail();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();
    await expect(detail.editProfileBtn).toBeVisible();

    await detail.clickEditProfile();
    const form = new NhtProfileFormPage(page);
    await form.waitReady();

    // Acceptance #1: 4 trường hiện tại đã có giá trị từ DB (dia_chi, email, sdt hiển thị)
    const values = await form.getCurrentValues();
    expect.soft(values.email.length).toBeGreaterThan(0);
    expect.soft(values.soDienThoai.length).toBeGreaterThan(0);
    expect.soft(values.diaChi.length).toBeGreaterThan(0);

    // Có nút Lưu + Hủy
    await expect(form.btnLuu).toBeVisible();
    await expect(form.btnHuy).toBeVisible();

    // Dropdown Lĩnh vực hiện hữu
    await expect(form.selectLinhVuc).toBeVisible();
  });

  test('LUATDN5_FR-IV-11_TC_033 — Readonly confirmation sau khi save thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');

    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openFirstDetail();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();
    await detail.clickEditProfile();

    const form = new NhtProfileFormPage(page);
    await form.waitReady();

    const newAddress = uniqAddress('TC033');
    await form.fillDiaChi(newAddress);
    await form.clickLuu();

    const outcome = await form.waitForSaveOutcome(15_000);
    expect(outcome).toBe('success');

    // Sau save: URL chuyển về detail (không còn /chinh-sua). UI chuyển về readonly (không còn nút Lưu).
    await expect(detail.editProfileBtn).toBeVisible({ timeout: 20_000 });
    await expect(form.btnLuu).toBeHidden();

    // Giá trị mới hiển thị (readonly) — tìm text dia_chi đã save
    const bodyText = await page.locator('main').innerText();
    expect(bodyText).toContain(newAddress);
  });

  test('LUATDN5_FR-IV-11_TC_034 — AP4: Bấm Hủy giữa chừng không lưu', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');

    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openFirstDetail();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();

    await detail.clickEditProfile();
    const form = new NhtProfileFormPage(page);
    await form.waitReady();

    const originalEmail = (await form.getCurrentValues()).email;
    const throwawayEmail = `throwaway_${Date.now()}@test.vn`;
    await form.fillEmail(throwawayEmail);

    await form.clickHuy();
    await page.waitForLoadState('networkidle').catch(() => undefined);

    // Rời khỏi form → về detail readonly
    await expect(detail.editProfileBtn).toBeVisible({ timeout: 15_000 });

    // Re-enter form để verify email DB vẫn là giá trị gốc
    await detail.clickEditProfile();
    await form.waitReady();
    const afterValues = await form.getCurrentValues();
    expect(afterValues.email).toBe(originalEmail);
    expect(afterValues.email).not.toBe(throwawayEmail);
  });

  test('LUATDN5_FR-IV-11_TC_035 — AP4: Navigate away giữa chừng không persist', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');

    const list = new TvvListPage(page);
    await list.gotoViaSidebar();
    await list.openFirstDetail();
    const detail = new TvvDetailPage(page);
    await detail.waitReady();

    await detail.clickEditProfile();
    const form = new NhtProfileFormPage(page);
    await form.waitReady();
    const originalEmail = (await form.getCurrentValues()).email;

    const ephemeral = `ephemeral_${Date.now()}@test.vn`;
    await form.fillEmail(ephemeral);

    // Navigate đi chỗ khác mà không Save — sidebar Tổng quan. Auto-accept dialog nếu có.
    page.on('dialog', (d) => d.accept().catch(() => undefined));
    await page.getByRole('button', { name: /^Tổng quan$/ }).click();
    // App có thể hiện modal confirm Ở lại/Tiếp tục như Hủy — accept "Tiếp tục"
    const confirmBtn = page.getByRole('button', { name: /^Tiếp tục$/ });
    if (await confirmBtn.isVisible().catch(() => false)) {
      await confirmBtn.click();
    }
    await page.waitForLoadState('networkidle').catch(() => undefined);

    // Quay lại form edit để verify DB — email vẫn là giá trị gốc
    await list.gotoViaSidebar();
    await list.openFirstDetail();
    await detail.waitReady();
    await detail.clickEditProfile();
    await form.waitReady();

    const afterValues = await form.getCurrentValues();
    expect(afterValues.email).toBe(originalEmail);
    expect(afterValues.email).not.toBe(ephemeral);
  });
});
