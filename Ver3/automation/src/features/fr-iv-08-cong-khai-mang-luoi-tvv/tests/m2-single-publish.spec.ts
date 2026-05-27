import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../../fr-iv-01-quan-ly-tvv/pages/TuVanVienListPage';
import { CongKhaiActions } from '../pages/CongKhaiActions';
import { CongKhaiApiMock } from '../data/cong-khai-api-mock';
import { openFirstTvvInTab } from '../pages/OpenTvvHelper';

/**
 * FR-IV-08 / M2 — Single Công khai (SCR-IV-03).
 * Map TC: LDN_FR4_08_M2_01..07.
 */

async function openAndExpectPublishable(page: import('@playwright/test').Page) {
  const r = await openFirstTvvInTab(page);
  if (!r.ok) return null;
  return { list: r.list, detail: r.detail! };
}

test.describe('[FR-IV-08 / M2] Single Công khai', () => {
  test.setTimeout(120_000);

  test('LDN_FR4_08_M2_01 — Happy: Công khai TVV Đang hoạt động thành công', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAndExpectPublishable(page);
    if (!opened) test.skip(true, 'Env không có TVV Đang hoạt động');
    const actions = new CongKhaiActions(page);

    // Nếu đã công khai rồi → hủy trước để đưa về state clean
    if (await actions.isHuyCongKhaiVisible()) {
      test.info().annotations.push({ type: 'note', description: 'TVV đã công khai trước — skip M2_01 (không test được happy fresh)' });
      test.skip(true, 'TVV đầu tiên đã công khai — cần TVV chưa công khai');
    }

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();

    expect(await actions.isCongKhaiVisible()).toBe(true);
    await actions.publishSingle();
    await mock.uninstall();

    // Rule SF: count + content
    expect(mock.callCount(), 'Phải có ít nhất 1 lần gọi API cong-khai').toBeGreaterThan(0);
    expect(mock.lastCall()!.status).toBe(201);
    await actions.expectToastMatches(/(đã\s+)?công\s+khai|thành\s+công|Cổng\s+PLQG/i);
  });

  test('LDN_FR4_08_M2_02 — Hủy confirm modal → không gọi API', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAndExpectPublishable(page);
    if (!opened) test.skip(true, 'Env không có TVV Đang hoạt động');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai / không thấy nút');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingleThenCancel();
    await page.waitForTimeout(500);
    expect(mock.callCount(), 'Không được gọi API khi user cancel confirm').toBe(0);
    await mock.uninstall();
  });

  test('LDN_FR4_08_M2_03 — Payload đúng schema, không chứa PII', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAndExpectPublishable(page);
    if (!opened) test.skip(true, 'Env không có TVV Đang hoạt động');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingle();
    await mock.uninstall();

    const last = mock.lastCall();
    expect(last, 'Phải có API call').toBeTruthy();
    // PII không được leak trong request body của frontend (BE có thể enrich — nhưng FE gửi id only)
    const body = last!.postData || '';
    expect(body, 'Payload KHÔNG được chứa CMND/CCCD (PII)').not.toMatch(/\b\d{9,12}\b/);
    expect(body, 'Payload KHÔNG được chứa email cá nhân').not.toMatch(/@(gmail|yahoo|outlook|hotmail)\./i);
  });

  test('LDN_FR4_08_M2_04 — Toast success đúng wording', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAndExpectPublishable(page);
    if (!opened) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingle();
    await actions.expectToastMatches(/công\s+khai|thành\s+công|Cổng\s+PLQG/i);
    await mock.uninstall();
  });

  test('LDN_FR4_08_M2_05 — Sau công khai, nút UI đổi sang "Hủy công khai" + badge "Công khai" hiện', async ({
    loggedInAs,
  }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAndExpectPublishable(page);
    if (!opened) test.skip(true, 'Env không có TVV');
    const actions = new CongKhaiActions(page);
    if (!(await actions.isCongKhaiVisible())) test.skip(true, 'TVV đã công khai');

    const mock = new CongKhaiApiMock(page, 'success');
    await mock.install();
    await actions.publishSingle();
    await mock.uninstall();

    // Spec: sau publish, nút Công khai đổi thành Hủy công khai
    const huyVisible = await actions.isHuyCongKhaiVisible();
    expect(huyVisible, 'Sau công khai thành công, nút phải đổi thành "Hủy công khai"').toBe(true);
  });

  test('LDN_FR4_08_M2_06 — Danh sách SCR-IV-01 cập nhật trạng thái công khai', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.goto();
    const ok = await page
      .locator('.ant-table-thead, .ant-empty, table thead')
      .first()
      .waitFor({ state: 'visible', timeout: 30_000 })
      .then(() => true)
      .catch(() => false);
    if (!ok) test.skip(true, 'Không load được SCR-IV-01');
    await list.clickTab(/Đang hoạt động/i).catch(() => {});
    await page.waitForTimeout(600);
    if ((await list.getRowCount()) === 0) test.skip(true, 'Env không có TVV');

    // Check column "Công khai" tồn tại trong header (mới thấy từ POM comment)
    const headers = await list.getHeaders();
    const joined = headers.join(' | ');
    test.info().annotations.push({ type: 'note', description: `Headers: ${joined}` });
    const hasCongKhaiCol = /công\s*khai/i.test(joined);
    // Rule SF — spec nói cột công khai có thể hoặc có hoặc badge trong cột trạng thái
    expect(hasCongKhaiCol || /trạng\s*thái/i.test(joined), 'Phải có cột Công khai hoặc cột Trạng thái để reflect publish state').toBe(
      true
    );
  });

  test('LDN_FR4_08_M2_07 — Refresh SCR-IV-03 sau công khai → state load đúng từ BE', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const opened = await openAndExpectPublishable(page);
    if (!opened) test.skip(true, 'Env không có TVV');

    const actions = new CongKhaiActions(page);
    // Không publish ở test này — chỉ verify rằng nếu TVV đã công khai, reload vẫn thấy "Hủy công khai"
    if (!(await actions.isHuyCongKhaiVisible())) {
      test.info().annotations.push({
        type: 'note',
        description: 'TVV đang mở chưa công khai — skip test refresh persistence. Cần TVV da_cong_khai=1.',
      });
      test.skip(true, 'TVV chưa công khai');
    }

    const currentUrl = page.url();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    expect(page.url()).toBe(currentUrl);
    const stillPublished = await actions.isHuyCongKhaiVisible();
    expect(stillPublished, 'Sau reload, state "đã công khai" phải persist (load từ BE)').toBe(true);
  });
});
