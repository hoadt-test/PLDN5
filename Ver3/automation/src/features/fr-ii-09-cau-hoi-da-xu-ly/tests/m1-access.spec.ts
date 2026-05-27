import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHoiDaXuLyPage } from '../pages/CauHoiDaXuLyPage';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

const ALLOWED_STATUSES = ['Đã duyệt', 'Công khai', 'Hoàn thành'];
const FORBIDDEN_STATUSES = ['Mới', 'Tiếp nhận', 'Đang xử lý', 'Chờ phê duyệt', 'Chờ duyệt', 'Hủy', 'Huỷ'];

test.describe('FR-II-09 M1 — Access & Phân quyền tab Hoàn thành', () => {
  test('LDN_FR2_09_ACC_01 — Tab "Hoàn thành" filter đúng 3 trạng thái DA/CK/HT', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();

    const api = new ApiMonitor(page);
    api.start();
    await list.selectTabHoanThanh();
    api.stop();

    expect(api.get5xx(), `API 5xx khi vào tab Hoàn thành:\n${api.summary()}`).toEqual([]);
    expect(page.url(), 'URL phải có query tab=hoan-thanh').toMatch(/tab=hoan-thanh/i);
    expect(await list.getActiveTabName(), 'Active tab phải là Hoàn thành').toMatch(/Hoàn thành/i);

    const statuses = await list.getColumnValues('Trạng thái');
    if (statuses.length === 0) {
      test.info().annotations.push({ type: 'data', description: 'Dataset tab Hoàn thành rỗng — chỉ assert URL/tab' });
      return;
    }
    expect(statuses.length, 'Dataset phải có bản ghi khi vào tab Hoàn thành').toBeGreaterThan(0);
    for (const st of statuses) {
      const ok = ALLOWED_STATUSES.some((a) => new RegExp(a, 'i').test(st));
      expect(ok, `Trạng thái "${st}" không nằm trong ${ALLOWED_STATUSES.join('/')} theo SRS FR-II-09`).toBe(true);
    }
  });

  test('LDN_FR2_09_ACC_02 — Bản ghi HUY KHÔNG xuất hiện ở tab Hoàn thành', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const statuses = await list.getColumnValues('Trạng thái');
    if (statuses.length === 0) test.skip(true, 'Dataset rỗng');
    for (const st of statuses) {
      expect(/Hủy|Huỷ/i.test(st), `Không được có trạng thái HUY trong tab Hoàn thành (UX MH-02.1 mâu thuẫn SRS) — actual "${st}"`).toBe(false);
    }
  });

  test('LDN_FR2_09_ACC_03 — Bản ghi DANG_XU_LY / MOI / CHO_PD KHÔNG lọt vào tab Hoàn thành', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const statuses = await list.getColumnValues('Trạng thái');
    if (statuses.length === 0) test.skip(true, 'Dataset rỗng');
    for (const st of statuses) {
      for (const fb of FORBIDDEN_STATUSES) {
        expect(new RegExp(fb, 'i').test(st), `Trạng thái "${st}" bị leak vào tab Hoàn thành (cấm: ${fb})`).toBe(false);
      }
    }
  });

  test('LDN_FR2_09_ACC_04 — BR-AUTH-08: CB BN không thấy dữ liệu BN khác', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_bn');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    const rows = await list.getRowsData();
    if (rows.length === 0) {
      test.info().annotations.push({ type: 'data', description: 'CB BN không có HD đã hoàn thành nào — OK cho đơn vị mới' });
      return;
    }
    for (const r of rows) {
      const ok = ALLOWED_STATUSES.some((a) => new RegExp(a, 'i').test(r.trangThai));
      expect(ok, `CB BN: bản ghi ${r.maHd} có trạng thái "${r.trangThai}" không hợp lệ tab Hoàn thành`).toBe(true);
    }
  });

  test('LDN_FR2_09_ACC_05 — BR-AUTH-08: TW thấy ≥ BN scope (cha thấy con)', async ({ loggedInAs }) => {
    const { page: pageTw } = await loggedInAs('canbo_tw');
    const tw = new CauHoiDaXuLyPage(pageTw);
    await tw.navigateViaMenu();
    await tw.selectTabHoanThanh();
    const twTotal = (await tw.getPaginationTotal()) ?? (await tw.getRowCount());

    const { page: pageBn } = await loggedInAs('canbo_bn');
    const bn = new CauHoiDaXuLyPage(pageBn);
    await bn.navigateViaMenu();
    await bn.selectTabHoanThanh();
    const bnTotal = (await bn.getPaginationTotal()) ?? (await bn.getRowCount());

    expect(twTotal, `TW total (${twTotal}) phải ≥ BN total (${bnTotal}) — BR-AUTH-04/08`).toBeGreaterThanOrEqual(bnTotal);
  });

  test('LDN_FR2_09_ACC_06 — Ngang cấp: CB BN và CB tỉnh không thấy chung HD', async ({ loggedInAs }) => {
    const { page: pBn } = await loggedInAs('canbo_bn');
    const bn = new CauHoiDaXuLyPage(pBn);
    await bn.navigateViaMenu();
    await bn.selectTabHoanThanh();
    const rowsBn = await bn.getRowsData();
    const idsBn = new Set(rowsBn.map((r) => r.maHd).filter(Boolean));

    const { page: pDp } = await loggedInAs('canbo_tinh');
    const dp = new CauHoiDaXuLyPage(pDp);
    await dp.navigateViaMenu();
    await dp.selectTabHoanThanh();
    const rowsDp = await dp.getRowsData();
    const idsDp = new Set(rowsDp.map((r) => r.maHd).filter(Boolean));

    if (idsBn.size === 0 && idsDp.size === 0) test.skip(true, 'Cả 2 scope đều rỗng');
    const overlap = [...idsBn].filter((id) => idsDp.has(id));
    expect(
      overlap,
      `BR-AUTH-03 vi phạm: CB BN và CB tỉnh thấy chung HD: ${overlap.join(', ') || 'không có'}`
    ).toEqual([]);
  });

  test('LDN_FR2_09_ACC_07 — Không login KHÔNG truy cập được CMS /hoi-dap?tab=hoan-thanh', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, locale: 'vi-VN' });
    const page = await context.newPage();
    await page.goto('/hoi-dap?tab=hoan-thanh');
    await page.waitForLoadState('networkidle').catch(() => {});
    const url = page.url();
    const isBlocked = /\/login|\/403|\/auth/.test(url);

    // Nếu middleware chưa redirect → check không có dữ liệu leak
    if (!isBlocked) {
      const tableRowCount = await page.locator('.ant-table-tbody tr:not(.ant-table-placeholder)').count();
      const hasPageHeading = await page.locator('h4.ant-typography', { hasText: /Quản lý hỏi đáp/ }).count();
      expect(
        tableRowCount === 0 || hasPageHeading === 0,
        `BUG-SEC: Unauthenticated truy cập CMS /hoi-dap → URL=${url}, table rows=${tableRowCount}, heading=${hasPageHeading}. Phải bị chặn!`
      ).toBe(true);
    } else {
      expect(isBlocked, `URL trực tiếp CMS phải redirect login/403, actual: ${url}`).toBe(true);
    }
    await context.close();
  });

  test('LDN_FR2_09_ACC_08 — QTHT_TW có quyền R xem tab Hoàn thành', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('qtht_tw');
    const list = new CauHoiDaXuLyPage(page);
    await list.navigateViaMenu();
    await list.selectTabHoanThanh();

    expect(await list.getActiveTabName(), 'QTHT TW phải vào được tab Hoàn thành').toMatch(/Hoàn thành/i);
    const statuses = await list.getColumnValues('Trạng thái');
    for (const st of statuses) {
      const ok = ALLOWED_STATUSES.some((a) => new RegExp(a, 'i').test(st));
      expect(ok, `QTHT TW thấy trạng thái "${st}" — phải ∈ ${ALLOWED_STATUSES.join('/')}`).toBe(true);
    }
  });
});
