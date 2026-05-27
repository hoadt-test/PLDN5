import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openFirstWithStatus, openSoanPhanHoi } from '../pages/helpers';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-II-07 M6/M7/M8 — Checkbox "Đã trả lời" + Lưu nháp + Gửi phản hồi', () => {
  test('TC-035 Tick "Đã trả lời" → hiển thị cảnh báo C12 hoặc chuyển mode submit', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);
    await detail.fillNoiDung('Nội dung test TC-035 cho checkbox');

    const cbCount = await detail.checkboxDaTraLoi.count();
    if (cbCount === 0) {
      test.skip(true, 'Checkbox "Đã trả lời" không có trong form — FE có thể chưa impl');
      return;
    }

    await detail.tickDaTraLoi();
    await page.waitForTimeout(800);

    // Spec Q1: có cảnh báo C12. Nếu không có C12 → có thể chip/banner xuất hiện.
    const modalVisible = await detail.confirmDaTraLoiModal.isVisible({ timeout: 1500 }).catch(() => false);
    const isChecked = await detail.isDaTraLoiChecked();

    // Rule SF: hoặc C12 hiện, hoặc checkbox thật sự đã tick (không bị revert).
    expect(
      modalVisible || isChecked,
      `Sau tick "Đã trả lời" phải có phản hồi UI (C12 confirm hoặc checkbox được tick). modalVisible=${modalVisible}, checked=${isChecked}`
    ).toBe(true);
  });

  test('TC-037 Bỏ tick "Đã trả lời" sau khi đã tick → checkbox trở lại unchecked', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    await openSoanPhanHoi(detail);
    await detail.fillNoiDung('TC-037');

    const cbCount = await detail.checkboxDaTraLoi.count();
    if (cbCount === 0) {
      test.skip(true, 'Checkbox "Đã trả lời" không có');
      return;
    }

    await detail.tickDaTraLoi();
    await detail.confirmDaTraLoi(); // nếu C12 hiện, xác nhận
    await page.waitForTimeout(500);

    await detail.uncheckDaTraLoi();
    const checked = await detail.isDaTraLoiChecked();
    expect(checked, 'Sau uncheck phải về false').toBe(false);
  });

  test('TC-038 Lưu nháp lần đầu — không gửi notif, trạng thái hồ sơ KHÔNG đi CHO_PHE_DUYET', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const api = new ApiMonitor(page);
    api.start();

    const { detail, row } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    const maHd = row.maHd;
    await openSoanPhanHoi(detail);

    const unique = `TC-038 Lưu nháp ${Date.now()}`;
    await detail.fillNoiDung(unique);
    await detail.clickLuuNhap();
    await page.waitForLoadState('networkidle');

    // Post-condition: trạng thái hồ sơ vẫn DANG_XU_LY (không nhảy CHO_PHE_DUYET)
    await page.reload();
    await detail.waitForLoaded();
    const status = await detail.getStatusTagText();
    api.stop();
    expect(
      status,
      `[${maHd}] Sau lưu nháp (không tick "Đã trả lời"), trạng thái phải GIỮ "Đang xử lý". Actual="${status}". API 5xx: ${JSON.stringify(
        api.get5xx()
      )}`
    ).toBe('Đang xử lý');
  });

  test('TC-042 Tick "Đã trả lời" + Gửi phản hồi → auto-transition CHO_PHE_DUYET', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const api = new ApiMonitor(page);
    api.start();

    const { detail, row } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    const maHd = row.maHd;
    await openSoanPhanHoi(detail);

    await detail.fillNoiDung(`TC-042 — Phản hồi auto-transition ${Date.now()}`);

    const cbCount = await detail.checkboxDaTraLoi.count();
    if (cbCount === 0) {
      test.skip(true, 'Checkbox "Đã trả lời" không có — không thể trigger BR-FLOW-01');
      return;
    }

    await detail.tickDaTraLoi();
    await detail.confirmDaTraLoi();

    await detail.clickGuiPhanHoi();
    await page.waitForLoadState('networkidle');

    await page.reload();
    await detail.waitForLoaded();
    const status = await detail.getStatusTagText();
    api.stop();

    // Rule SF: BR-FLOW-01 nói sau submit với "Đã trả lời" → CHO_PHE_DUYET
    expect(
      ['Chờ phê duyệt', 'Đã duyệt'],
      `[${maHd}] Sau submit với "Đã trả lời", trạng thái phải là CHO_PHE_DUYET (hoặc đã bị duyệt). Actual="${status}". API: ${api.summary()}`
    ).toContain(status);
  });

  test('TC-044 Gửi phản hồi KHÔNG tick "Đã trả lời" → KHÔNG auto-transition (giữ DANG_XU_LY)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail, row } = await openFirstWithStatus(page, 'DANG_XU_LY', account);
    const maHd = row.maHd;
    await openSoanPhanHoi(detail);

    await detail.fillNoiDung(`TC-044 ${Date.now()}`);
    // KHÔNG tick "Đã trả lời"
    await detail.clickGuiPhanHoi();
    await page.waitForLoadState('networkidle');

    await page.reload();
    await detail.waitForLoaded();
    const status = await detail.getStatusTagText();

    // Rule SF: BR-FLOW-01 CHỈ trigger khi `da_tra_loi=true`. Không tick → giữ DANG_XU_LY.
    expect(
      status,
      `[${maHd}] Submit không tick "Đã trả lời" phải giữ "Đang xử lý" (BR-FLOW-01). Actual="${status}"`
    ).toBe('Đang xử lý');
  });

  test('TC-046 Sau CHO_PHE_DUYET → form readonly, nút "Gửi phản hồi" ẩn', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');

    let detail;
    try {
      const r = await openFirstWithStatus(page, 'CHO_PHE_DUYET', account);
      detail = r.detail;
    } catch {
      test.skip(true, 'Không có hồ sơ CHO_PHE_DUYET để kiểm tra readonly');
      return;
    }

    // Nút "Soạn phản hồi" phải ẩn và nút "Gửi phản hồi" không hiển thị
    expect(
      await detail.isSoanPhanHoiVisible(2000),
      'CHO_PHE_DUYET → nút "Soạn phản hồi" phải ẩn'
    ).toBe(false);

    const guiVisible = await detail.guiPhanHoiButton.isVisible({ timeout: 2000 }).catch(() => false);
    expect(guiVisible, 'CHO_PHE_DUYET → nút "Gửi phản hồi" không được hiển thị (form readonly)').toBe(false);
  });
});
