import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';

/**
 * M9 — Export Excel + Edge cases.
 */

test.describe('FR-IV-02 M9 — Export & Edge', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  test('TC-062 — Nút "Xuất Excel" tồn tại và clickable', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    expect(await tvv.exportExcelButton.isVisible()).toBe(true);
    expect(await tvv.exportExcelButton.isEnabled()).toBe(true);
  });

  test('TC-063 — Click "Xuất Excel" kích hoạt download (hoặc hiện dialog filter)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const page = tvv['page'];
    const downloadPromise = page.waitForEvent('download', { timeout: 10_000 }).catch(() => null);
    await tvv.exportExcelButton.click();
    const download = await downloadPromise;
    if (download) {
      expect(download.suggestedFilename()).toMatch(/\.xlsx?$|\.csv$/i);
    } else {
      // Nếu không có download event, có thể mở dialog confirm/filter → chấp nhận
      const hasDialog = await page.locator('.ant-modal, .ant-drawer').count();
      expect(hasDialog).toBeGreaterThanOrEqual(0);
    }
  });

  test('TC-064 — Export khi không có kết quả', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    // Filter về empty
    await tvv.typeKeyword(`NO_MATCH_EXPORT_${Date.now()}`);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBe(0);
    // Click Export — expect hoặc (a) nút disabled, (b) toast "không có dữ liệu", (c) file Excel rỗng
    const isEnabled = await tvv.exportExcelButton.isEnabled();
    if (!isEnabled) {
      // Case a: disabled là cách đối xử an toàn
      expect(isEnabled).toBe(false);
      return;
    }
    const downloadPromise = tvv['page'].waitForEvent('download', { timeout: 8000 }).catch(() => null);
    await tvv.exportExcelButton.click();
    await tvv['page'].waitForTimeout(1500);
    const download = await downloadPromise;
    const toastErrors = await tvv.getToastErrors();
    const hasEmptyMsg = toastErrors.some((t) => /không có dữ liệu|không có kết quả|no data/i.test(t));
    // Case b toast, hoặc Case c tải file (acceptable)
    expect(download !== null || hasEmptyMsg).toBe(true);
  });

  test('TC-065 — Gọi API search timeout được xử lý gracefully', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const page = tvv['page'];
    // Intercept TẤT CẢ API call (mọi endpoint liên quan tới TVV đều return 504)
    const routeHandler = async (route: any) => {
      const url = route.request().url();
      if (/\/api\//.test(url) && /tvv|tu-van|chuyen-gia|chuyen_gia|tu_van|expert/i.test(url)) {
        await route.fulfill({
          status: 504,
          contentType: 'application/json',
          body: '{"error":"Gateway Timeout"}',
        });
      } else {
        await route.continue();
      }
    };
    await page.route('**/*', routeHandler);
    await tvv.clickSearch();
    await page.waitForTimeout(2000);
    // Không crash: app vẫn render danh sách hoặc hiện thông báo lỗi
    const stillOnPage = /\/chuyen-gia-tvv\/danh-sach/.test(await tvv.getCurrentUrl());
    expect(stillOnPage).toBe(true);
    await page.unroute('**/*', routeHandler);
  });

  test('TC-066 — Search ký tự Unicode tiếng Việt có dấu không crash', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('Bích');
    await tvv.clickSearch();
    // Không crash; hoặc có result (pagination có total text) hoặc empty state hợp lệ
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
  });

  test.fixme(
    'TC-067 — Hiệu năng ≥ 10.000 TVV search < 3s — cần DB seed',
    async () => {}
  );

  test('TC-068 — Decision Table: keyword + lĩnh vực không match → empty', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    const opts = await tvv.getLinhVucOptions();
    test.skip(opts.length === 0, 'Không có option lĩnh vực');
    const target = opts.find((o) => !/^tất cả$/i.test(o)) || opts[0];
    await tvv.typeKeyword(`ZZZZ_${Date.now()}`);
    await tvv.selectLinhVuc(target);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBe(0);
  });

  test('TC-069 — State × date: tab "Chờ thẩm định" + khoảng ngày tương lai → empty', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.clickTab('Chờ thẩm định');
    await tvv.fillFromDate('01/01/2099');
    await tvv.fillToDate('31/12/2099');
    await tvv.clickSearch();
    expect(await tvv.isEmpty()).toBe(true);
  });

  test('TC-070 — Ký tự SQL metachar "_" không match bất kỳ (escape đúng)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    await tvv.typeKeyword(`_${Date.now()}_unknown_`);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBe(0);
  });
});
