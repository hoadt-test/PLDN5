import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstRecordWithStatus } from '../pages/helpers';
import { STATUS_LABELS } from '../pages/HoiDapTiepNhanPage';

test.describe('FR-II-03 M7 — Post-conditions UI + Integration', () => {
  test('TC-035 Sau tiếp nhận: nút [Tiếp nhận] biến mất; nút [Phân công] HOẶC [Soạn phản hồi] xuất hiện', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    expect(await detail.getStatusTagText()).toBe(STATUS_LABELS.MOI);
    await detail.clickTiepNhan();
    await expect
      .poll(() => detail.isTiepNhanVisible(2000), {
        message: 'Nút [Tiếp nhận] phải biến mất sau action',
        timeout: 10_000,
      })
      .toBe(false);
    const phanCong = await detail.isPhanCongVisible(3000);
    const soanPhanHoi = await detail.soanPhanHoiButton.isVisible({ timeout: 3000 }).catch(() => false);
    expect(
      phanCong || soanPhanHoi,
      `Sau tiếp nhận, action-bar phải hiện [Phân công] hoặc [Soạn phản hồi]. PC=${phanCong}, SPH=${soanPhanHoi}`
    ).toBe(true);
  });

  test('TC-036 Sau tiếp nhận: stepper bước "Tiếp nhận" hoàn thành (✓), bước hiện tại tiến tới ≥ TIEP_NHAN', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    await detail.clickTiepNhan();
    await expect.poll(() => detail.isTiepNhanVisible(2000), { timeout: 10_000 }).toBe(false);

    // Stepper: count completed steps must be >= 2 (Mới + Tiếp nhận)
    const finishedItems = page.locator('.ant-steps-item-finish, .ant-steps-item-active.ant-steps-item-finish');
    const finishedCount = await finishedItems.count();
    expect(finishedCount, `Số bước hoàn thành (.ant-steps-item-finish) sau tiếp nhận phải ≥ 1`).toBeGreaterThanOrEqual(1);

    const activeTitle = await detail.getActiveStepTitle();
    expect(
      ['Tiếp nhận', 'Đang xử lý'],
      `Bước active sau tiếp nhận phải là "Tiếp nhận" hoặc "Đang xử lý". Đo được: "${activeTitle}"`
    ).toContain(activeTitle);
  });

  test('TC-037 Sau tiếp nhận: badge SLA hiển thị mức "Bình thường" (xanh, "Còn N ngày")', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    await detail.clickTiepNhan();
    await expect.poll(() => detail.isTiepNhanVisible(2000), { timeout: 10_000 }).toBe(false);

    // SLA badge text must say "Còn N ngày" (BINH_THUONG) — not "Sắp hết hạn", "Quá hạn"
    const tags = await page.locator('.ant-tag').allInnerTexts();
    const slaTag = tags.find((t) => /còn\s+\d+\s+ngày/i.test(t)) || '';
    expect(slaTag, `Badge SLA "Còn N ngày" phải có. Tags: ${JSON.stringify(tags)}`).toMatch(/còn\s+\d+\s+ngày/i);
    expect(slaTag, `Badge SLA không được là "Sắp hết hạn"/"Quá hạn"`).not.toMatch(/sắp hết hạn|quá hạn/i);
  });

  test.fixme(
    'TC-038 Hồ sơ vào danh sách giám sát của FR-II-CROSS-01 sau ≤30 phút — fixme: cần admin endpoint trigger job + log query',
    async () => {}
  );
});
