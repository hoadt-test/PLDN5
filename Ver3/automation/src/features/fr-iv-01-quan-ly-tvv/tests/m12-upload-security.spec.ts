import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';
import { TuVanVienFormPage } from '../pages/TuVanVienFormPage';

/**
 * FR-IV-01 / M12 — Upload File & Security.
 * TC_073..TC_077.
 */

test.describe('[FR-IV-01 / M12] Upload File & Security', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_073 — Field upload ảnh chân dung + file bằng cấp tồn tại trên form', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.clickAddTvv();
    const form = new TuVanVienFormPage(page);
    await form.waitLoaded();
    const fileInputs = page.locator('input[type="file"]');
    const count = await fileInputs.count();
    expect(count, 'Form phải có ít nhất 2 input[type=file] (ảnh + file bằng cấp)').toBeGreaterThanOrEqual(2);
  });

  test.fixme('LDN_FRIV01_TC_074 — BVA ảnh 5MB boundary (cần fixture file 5MB)', async () => {});
  test.fixme('LDN_FRIV01_TC_075 — Ảnh .gif/.svg reject (cần fixture file sai định dạng)', async () => {});
  test.fixme('LDN_FRIV01_TC_076 — Tổng file bằng cấp 50MB boundary (cần fixture)', async () => {});
  test.fixme('LDN_FRIV01_TC_077 — ClamAV EICAR reject + audit (cần EICAR file + ClamAV endpoint)', async () => {});
});
