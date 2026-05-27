import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapTiepNhanPage, STATUS_LABELS } from '../pages/HoiDapTiepNhanPage';
import { openFirstRecordWithStatus, tiepNhanAndAssertSuccess } from '../pages/helpers';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

test.describe('FR-II-03 M2 — Happy path tiếp nhận + boundary ghi chú', () => {
  test('TC-009 Happy path — Tiếp nhận thành công, state chuyển MOI → TIEP_NHAN', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const api = new ApiMonitor(page);
    api.start();
    const { detail, row } = await openFirstRecordWithStatus(page, 'MOI', account);
    const maHd = row.maHd;
    expect(await detail.getStatusTagText(), 'Pre-condition: state phải = MOI').toBe(STATUS_LABELS.MOI);
    await tiepNhanAndAssertSuccess(detail);
    api.stop();
    expect(api.get5xx(), `API trả 5xx khi tiếp nhận:\n${api.summary()}`).toEqual([]);
    // Reload + verify persisted
    await page.reload();
    await detail.waitForLoaded();
    const reloadedStatus = await detail.getStatusTagText();
    expect(['Tiếp nhận', 'Đang xử lý'], `[${maHd}] Sau reload, state = "${reloadedStatus}"`).toContain(reloadedStatus);
  });

  test('TC-010 Tiếp nhận thành công khi không nhập ghi chú (ghi_chu_tiep_nhan = NULL)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    expect(await detail.getStatusTagText()).toBe(STATUS_LABELS.MOI);
    // POM clickTiepNhan defaults to no ghi_chu — verifies optional behaviour
    await tiepNhanAndAssertSuccess(detail);
  });

  test('TC-011 Tiếp nhận với ghi chú tiếng Việt có dấu (nếu app có textarea trong modal)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    const ghiChu =
      'Hồ sơ ưu tiên — DN trọng điểm, cần phản hồi sớm trong 3 ngày LV. Liên hệ chuyên gia Lao động.';
    await detail.clickTiepNhan({ ghiChu });
    await expect
      .poll(async () => detail.isTiepNhanVisible(2000), { timeout: 10_000 })
      .toBe(false);
    const status = await detail.getStatusTagText();
    expect(['Tiếp nhận', 'Đang xử lý']).toContain(status);
  });

  test('TC-012 CB NV TW (Cục) tiếp nhận hồ sơ thuộc đơn vị khác (BR-AUTH-04 cấp trên thấy toàn quốc)', async ({
    loggedInAs,
  }) => {
    const { page, account } = await loggedInAs('canbo_tw');
    let detail: HoiDapTiepNhanPage;
    try {
      const opened = await openFirstRecordWithStatus(page, 'MOI', account);
      detail = opened.detail;
    } catch (e) {
      test.skip(true, 'TW không thấy HD MOI nào trong DS — cần seed thêm data');
      return;
    }
    expect(await detail.getStatusTagText()).toBe(STATUS_LABELS.MOI);
    // Nếu app cho phép TW tiếp nhận → state chuyển. Nếu app chặn (ngược spec BR-AUTH-04) → giữ nguyên + toast lỗi.
    const apiMon = new ApiMonitor(page);
    apiMon.start();
    await detail.clickTiepNhan();
    apiMon.stop();
    const newStatus = await detail.getStatusTagText();
    if (newStatus === STATUS_LABELS.MOI) {
      // App đã chặn → bug spec violation: BR-AUTH-04 nói TW thấy + thao tác toàn quốc
      const toasts = await detail.getToastTextsFiltered();
      expect.soft(false, `BUG ứng dụng: TW không tiếp nhận được HD đơn vị khác. Toast: ${JSON.stringify(toasts)} | API: ${apiMon.summary()}`).toBe(true);
    } else {
      expect(['Tiếp nhận', 'Đang xử lý']).toContain(newStatus);
    }
  });

  test.fixme('TC-013/014 BVA ghi_chu_tiep_nhan độ dài 1000/1001 ký tự — fixme: detail không có inline form, modal confirm chưa lộ field', async () => {
    // Recon: action bar click "Tiếp nhận" ở MOI có thể trigger 1-click submit hoặc modal.
    // Modal/form thực chứa ghi_chu chưa được phát hiện trong recon. Khi BA xác nhận đường UI,
    // bổ sung TC-013/014 với input mocked chuỗi 1000 / 1001 ký tự.
  });

  test('TC-015 XSS — ghi chú có script không gây thực thi (defensive)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('canbo_tinh');
    const { detail } = await openFirstRecordWithStatus(page, 'MOI', account);
    let alertFired = false;
    page.on('dialog', async (d) => {
      alertFired = true;
      await d.dismiss();
    });
    const xss = `<script>alert(1)</script>`;
    await detail.clickTiepNhan({ ghiChu: xss });
    await page.waitForTimeout(800);
    expect(alertFired, 'XSS payload trong ghi chú không được trigger window.alert').toBe(false);
  });
});
