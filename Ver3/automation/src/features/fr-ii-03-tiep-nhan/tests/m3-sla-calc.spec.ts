import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstRecordWithStatus } from '../pages/helpers';
import { STATUS_LABELS } from '../pages/HoiDapTiepNhanPage';

test.describe('FR-II-03 M3 — Tính deadline_sla theo BR-CALC-03 + BR-SLA-04', () => {
  /**
   * TC-016..023 yêu cầu manipulate system clock (giả lập T2/T5/T7 + ngày lễ Tết)
   * — không khả thi qua UI E2E. Dùng API/DB seed hoặc unit test backend.
   * Để duy trì traceability với manual TC, ta giữ test.fixme với lý do unblock.
   */
  test.fixme(
    'TC-016 Tiếp nhận T2 → deadline T2 tuần sau (5 ngày LV) — fixme: cần mock server clock',
    async () => {
      // Unblock: Backend cần expose admin endpoint /admin/clock/set hoặc test container
      // chạy với fake clock để pin time về Thứ 2 09:00. Hiện tại không có path UI.
    }
  );
  test.fixme(
    'TC-017 Tiếp nhận T5 → deadline nhảy qua T7+CN — fixme: cần mock server clock',
    async () => {}
  );
  test.fixme(
    'TC-018 Tiếp nhận chiều T6 muộn → deadline T2 tuần sau nữa — fixme: cần mock server clock',
    async () => {}
  );
  test.fixme(
    'TC-019 Tiếp nhận T7/CN → deadline tính từ thời điểm tiếp nhận — fixme: cần mock server clock',
    async () => {}
  );
  test.fixme(
    'TC-020 Tiếp nhận đúng 23:59 T6 → biên thời gian — fixme: cần mock server clock',
    async () => {}
  );
  test.fixme(
    'TC-021 Bỏ qua ngày lễ 01/05 — fixme: cần mock clock + seed NGAY_LE',
    async () => {}
  );
  test.fixme(
    'TC-022 Bỏ qua nghỉ Tết liên tục 7 ngày — fixme: cần mock clock + seed NGAY_LE',
    async () => {}
  );
  test.fixme(
    'TC-023 QTHT đổi cấu hình SLA 5→7 ngày → áp dụng cho HD tiếp nhận sau cấu hình — fixme: cần UC108 admin UI + flush cấu hình',
    async () => {}
  );

  /**
   * Light-weight smoke replacement: sau khi tiếp nhận thành công, deadline phải > today.
   */
  test('TC-016-smoke Sau khi tiếp nhận, hồ sơ phải có badge SLA hợp lệ (≥1 ngày LV còn lại)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    expect(await detail.getStatusTagText()).toBe(STATUS_LABELS.MOI);
    await detail.clickTiepNhan();
    await expect
      .poll(async () => detail.isTiepNhanVisible(2000), { timeout: 10_000 })
      .toBe(false);

    // Search for SLA badge text — should be "Còn N ngày" or similar non-negative
    const allTags = await page.locator('.ant-tag').allInnerTexts();
    const slaTag = allTags.find((t) => /còn\s+\d+\s+ngày/i.test(t.trim()));
    expect(slaTag, `Không tìm thấy badge SLA "Còn N ngày" trong tags: ${JSON.stringify(allTags)}`).toBeTruthy();
    const days = parseInt(slaTag!.match(/(\d+)/)?.[1] || '0', 10);
    expect(days, `Số ngày còn lại của SLA phải ≥ 1 (đo được: ${days})`).toBeGreaterThanOrEqual(1);
  });
});
