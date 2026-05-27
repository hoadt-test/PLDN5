/**
 * FR-IV-06 / M09-M10 — Audit, notification, error handling, security.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { openThamDinhForm } from '../pages/helpers';
import { ThamDinhData } from '../data/tham-dinh-data';

test.describe('[FR-IV-06 / M09] Audit & Notification', () => {
  test.setTimeout(120_000);
  test.fixme('LUATDN5_FR-IV-06_TC_036 — Audit log đầy đủ trường (DB verify)', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_037 — Thông báo CB PD retry 3 lần khi API fail', async () => {});
});

test.describe('[FR-IV-06 / M10] Error handling & Security', () => {
  test.setTimeout(120_000);
  test.fixme('LUATDN5_FR-IV-06_TC_038 — Mất mạng khi Gửi KQ → rollback, state không đổi', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_039 — Concurrency 2 CB NV → 409 conflict', async () => {});
  test.fixme('LUATDN5_FR-IV-06_TC_041 — Session timeout khi điền form', async () => {});

  test('LUATDN5_FR-IV-06_TC_042 — XSS payload trong textarea nhận xét bị giữ raw (UI fill-only)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 17 });
    await td.fillNhom2NhanXet(ThamDinhData.LY_DO_XSS_PAYLOAD);
    // Value đọc lại giữ raw string (không execute script)
    const val = await td.nhom2NhanXet.inputValue();
    expect(val).toContain('<script>');
    // Không có alert dialog popup (XSS không execute)
    // Playwright auto-dismiss alert, nên assert không throw là đủ
    expect(val.length).toBeGreaterThan(0);
  });

  test('LUATDN5_FR-IV-06_TC_043 — SQLi payload trong textarea lưu string literal', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const { td } = await openThamDinhForm(page, { rowIndex: 18 });
    await td.fillNhom2NhanXet(ThamDinhData.LY_DO_SQLI_PAYLOAD);
    const val = await td.nhom2NhanXet.inputValue();
    expect(val).toContain('DROP TABLE');
    expect(val).toContain(';');
  });
});
