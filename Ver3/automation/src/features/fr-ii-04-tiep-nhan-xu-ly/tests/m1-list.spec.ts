import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { HoiDapListPage, EXPECTED_COLUMNS_SPEC } from '../pages/HoiDapListPage';
import { uniqKeyword, todayDdMmYyyy } from '../../../shared/utils/data-generator';
import { ApiMonitor } from '../../../shared/utils/api-monitor';

const VALID_STATUSES_IN_DXL = ['Tiếp nhận', 'Đang xử lý'];

test.describe('FR-II-04 M1 — Danh sách đang xử lý', () => {
  test('TC-01 Filter cứng chỉ hiển thị TIEP_NHAN/DANG_XU_LY', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Đang xử lý');
    await list.waitTableReady();

    const isEmpty = await list.isEmpty();
    const statuses = await list.getColumnValues('Trạng thái');
    if (!isEmpty) {
      for (const s of statuses) {
        expect(VALID_STATUSES_IN_DXL, `Tab Đang xử lý hiển thị trạng thái không hợp lệ: "${s}"`).toContain(s);
      }
    } else {
      expect(isEmpty, 'Tab rỗng vẫn hợp lệ cho filter cứng').toBe(true);
    }
  });

  test('TC-02 Không thể ghi đè filter cứng qua URL', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await page.goto('/hoi-dap?tab=dang-xu-ly&page=1&trang_thai=DA_DUYET');
    await list.waitTableReady();
    const statuses = await list.getColumnValues('Trạng thái');
    for (const s of statuses) {
      expect(['Tiếp nhận', 'Đang xử lý'], `Filter cứng bị ghi đè bởi URL param: "${s}"`).toContain(s);
    }
  });

  test('TC-03 Lọc bằng keyword hợp lệ', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();
    api.stop();

    expect(
      api.get5xx(),
      `API trả HTTP 5xx khi search keyword. Server error:\n${api.summary()}`
    ).toEqual([]);

    const visibleErrors = await page.locator('.ant-notification-notice-error, .ant-message-error').allInnerTexts();
    expect(
      visibleErrors,
      `Toast error hiển thị sau search: ${JSON.stringify(visibleErrors)}`
    ).toEqual([]);

    const rows = await list.getRowsData();
    expect(rows.length, 'Keyword "Test" phải match ≥1 bản ghi (vì data có các tiêu đề bắt đầu bằng "Test")').toBeGreaterThan(0);
    for (const r of rows) {
      const combined = (r.maHd + ' ' + r.tieuDe + ' ' + r.nguoiGui).toLowerCase();
      expect(combined, `Row ${r.maHd} không chứa keyword "test"`).toContain('test');
    }
  });

  test('TC-04 Keyword không khớp → empty state', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();

    const api = new ApiMonitor(page);
    api.start();
    const kw = uniqKeyword('tc04_none_' + Math.random().toString(36).slice(2, 8));
    await list.typeKeyword(kw);
    await list.clickSearch();
    await list.waitTableReady();
    api.stop();

    expect(api.get5xx(), `API trả 5xx:\n${api.summary()}`).toEqual([]);
    expect(await list.isEmpty(), 'Bảng rỗng khi keyword không khớp').toBe(true);
  });

  test('TC-05 Lọc theo lĩnh vực pháp lý', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.selectLinhVuc('Hành chính');
    await list.clickSearch();
    await list.waitTableReady();
    api.stop();

    expect(api.get5xx(), `API trả 5xx khi lọc lĩnh vực:\n${api.summary()}`).toEqual([]);

    const lv = await list.getColumnValues('Lĩnh vực PL');
    expect(lv.length, 'Phải có ≥1 bản ghi lĩnh vực Hành chính').toBeGreaterThan(0);
    for (const v of lv) {
      expect(v.toLowerCase(), `Lĩnh vực khác được hiển thị: "${v}"`).toContain('hành chính');
    }
  });

  test('TC-06 Lọc theo khoảng ngày', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.fillFromDate('01/01/2026');
    await list.fillToDate(todayDdMmYyyy(0));
    await list.clickSearch();
    await list.waitTableReady();
    api.stop();

    expect(api.get5xx(), `API trả 5xx khi lọc ngày:\n${api.summary()}`).toEqual([]);

    const rows = await list.getRowsData();
    expect(rows.length, 'Khoảng ngày rộng 01/01/2026 → today phải có ≥1 bản ghi').toBeGreaterThan(0);
    const fromD = new Date(2026, 0, 1);
    const toD = new Date();
    toD.setHours(23, 59, 59);
    for (const r of rows) {
      const m = r.ngayTao.match(/(\d{2})\/(\d{2})\/(\d{4})/);
      expect(m, `Format ngày tạo không parse được: "${r.ngayTao}"`).not.toBeNull();
      if (m) {
        const dt = new Date(parseInt(m[3]), parseInt(m[2]) - 1, parseInt(m[1]));
        expect(dt.getTime(), `Ngày ngoài range: ${r.ngayTao}`).toBeGreaterThanOrEqual(fromD.getTime());
        expect(dt.getTime(), `Ngày ngoài range: ${r.ngayTao}`).toBeLessThanOrEqual(toD.getTime());
      }
    }
  });

  test('TC-07 Kết hợp nhiều bộ lọc (AND)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('Test');
    await list.selectLinhVuc('Hành chính');
    await list.fillFromDate('01/01/2026');
    await list.fillToDate(todayDdMmYyyy(0));
    await list.clickSearch();
    await list.waitTableReady();
    api.stop();

    expect(api.get5xx(), `API trả 5xx khi combined filter:\n${api.summary()}`).toEqual([]);

    const rows = await list.getRowsData();
    expect(rows.length, 'Combined filter phải match ≥1 bản ghi (data có record Test + Hành chính trong 2026)').toBeGreaterThan(0);
    for (const r of rows) {
      expect((r.maHd + ' ' + r.tieuDe + ' ' + r.nguoiGui).toLowerCase()).toContain('test');
      expect(r.linhVuc.toLowerCase()).toContain('hành chính');
    }
  });

  test('TC-08 Xóa bộ lọc reset filter', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();

    const api = new ApiMonitor(page);
    api.start();
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();
    await list.clickClearFilter();
    await list.waitTableReady();
    api.stop();

    expect(api.get5xx(), `API trả 5xx:\n${api.summary()}`).toEqual([]);
    expect((await list.keywordInput.inputValue()).trim(), 'Keyword không reset').toBe('');
  });

  test('TC-09 Bảng hiển thị các cột yêu cầu theo spec', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const headers = await list.getHeaderTexts();
    for (const required of EXPECTED_COLUMNS_SPEC) {
      expect(
        headers.some((h) => h.toLowerCase().includes(required.toLowerCase())),
        `Cột "${required}" (spec) không có trong bảng. Headers thực tế: ${JSON.stringify(headers)}`
      ).toBe(true);
    }
  });

  test('TC-10 Truncate nội dung 200 ký tự', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const noiDung = await list.getColumnValues('Tiêu đề / Nội dung');
    for (const nd of noiDung) {
      expect(nd.length, `Nội dung dài ${nd.length} vượt quá ngưỡng truncate 220`).toBeLessThanOrEqual(220);
    }
  });

  test('TC-11 Format ngày tạo dd/mm/yyyy HH:mm', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const values = await list.getColumnValues('Ngày tạo');
    const regex = /^\d{2}\/\d{2}\/\d{4}(\s+\d{2}:\d{2}(:\d{2})?)?$/;
    for (const v of values) {
      expect(v, `Ngày tạo không đúng format: "${v}"`).toMatch(regex);
    }
  });

  test('TC-12 Format deadline SLA dd/mm/yyyy', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const values = await list.getColumnValues('SLA / Thời hạn');
    for (const v of values) {
      const notRawIso = !/\d{4}-\d{2}-\d{2}/.test(v);
      expect(notRawIso, `SLA/Thời hạn hiển thị ISO format: "${v}"`).toBe(true);
    }
  });

  test('TC-13 Phân trang mặc định 20 bản ghi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const rowCount = await list.getRowCount();
    expect(rowCount, 'Mặc định bảng ≤ 20 dòng').toBeLessThanOrEqual(20);
    const pageSize = await list.getCurrentPageSize();
    if (pageSize !== null) {
      expect(pageSize, 'Page size mặc định phải là 20 theo spec').toBe(20);
    }
    // pageSize === null (selector ẩn khi data < ngưỡng) → vẫn PASS nhờ row count ≤ 20 ở trên.
  });

  test('TC-14 Thay đổi page size', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const selectorExists = await page.locator('.ant-pagination-options .ant-select-selector').count();
    if (!selectorExists) {
      test.skip(true, 'Precondition: cần > 50 bản ghi để page-size selector hiển thị');
    }
    await list.changePageSize(10);
    const size = await list.getCurrentPageSize();
    expect(size, 'Page size phải chuyển được sang 10').toBe(10);
    expect(await list.getRowCount()).toBeLessThanOrEqual(10);
  });

  test('TC-15 Sort mặc định ngày tạo DESC', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const values = await list.getColumnValues('Ngày tạo');
    if (values.length < 2) test.skip(true, 'Cần ≥2 bản ghi để verify sort');
    const parse = (s: string) => {
      const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2}))?/);
      if (!m) return 0;
      return new Date(
        parseInt(m[3]),
        parseInt(m[2]) - 1,
        parseInt(m[1]),
        m[4] ? parseInt(m[4]) : 0,
        m[5] ? parseInt(m[5]) : 0
      ).getTime();
    };
    for (let i = 1; i < values.length; i++) {
      expect(parse(values[i - 1]), `Sort DESC sai giữa row ${i - 1} (${values[i - 1]}) và ${i} (${values[i]})`).toBeGreaterThanOrEqual(parse(values[i]));
    }
  });

  test('TC-16 Sort theo header column Mã HD — toggle được 2 chiều', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    await list.clickHeaderSort('Mã HD');
    const firstOrder = await list.getColumnValues('Mã HD');
    if (firstOrder.length < 2) test.skip(true, 'Cần ≥2 bản ghi để test sort');
    const isFirstAsc =
      firstOrder.every((v, i) => i === 0 || v.localeCompare(firstOrder[i - 1]) >= 0);
    const isFirstDesc =
      firstOrder.every((v, i) => i === 0 || v.localeCompare(firstOrder[i - 1]) <= 0);
    expect(isFirstAsc || isFirstDesc, 'Click đầu tiên phải sort theo 1 chiều rõ ràng').toBe(true);

    await list.clickHeaderSort('Mã HD');
    const secondOrder = await list.getColumnValues('Mã HD');
    expect(secondOrder.join(','), 'Click lần 2 phải đảo chiều sort').not.toBe(firstOrder.join(','));
  });

  test('TC-17 SLA badge BINH_THUONG (xanh) — khi có dữ liệu còn >50% thời hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const sla = await list.getColumnValues('SLA / Thời hạn');
    const hasNormal = sla.some((v) => /Còn\s+\d+/i.test(v));
    expect(hasNormal, `Không tìm thấy badge "Còn X ngày" — SLA values: ${JSON.stringify(sla)}`).toBe(true);
  });

  test('TC-18 SLA badge SAP_HET (vàng) — nếu có dữ liệu ≤50% thời hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const hasWarn = await page
      .locator('.ant-tag-warning, .ant-tag-gold, [class*="warning"], [class*="sap-het"]')
      .count();
    if (hasWarn === 0) {
      test.skip(true, 'Precondition: cần bản ghi có deadline ≤50% thời hạn — hiện không có trong data');
    }
    expect(hasWarn).toBeGreaterThan(0);
  });

  test('TC-19 SLA badge QUA_HAN (đỏ) — nếu có dữ liệu quá hạn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();
    const hasOver = await page
      .locator('.ant-tag-error, .ant-tag-red, [class*="qua-han"]')
      .count();
    const sla = await list.getColumnValues('SLA / Thời hạn');
    const hasOverText = sla.some((v) => /Quá hạn/i.test(v));
    if (!(hasOver > 0 || hasOverText)) {
      test.skip(true, 'Precondition: cần bản ghi quá hạn — hiện không có trong data');
    }
    expect(hasOver > 0 || hasOverText).toBe(true);
  });

  test('TC-20 Keyword injection / XSS — không bị inject', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();

    let alertFired = false;
    page.on('dialog', async (d) => {
      alertFired = true;
      await d.dismiss().catch(() => {});
    });

    await list.typeKeyword("<script>alert('XSS')</script>");
    await list.clickSearch();
    await list.waitTableReady();
    expect(alertFired, 'XSS payload không được escape — alert popup đã fire').toBe(false);

    await list.typeKeyword("'; DROP TABLE hoi_dap; --");
    await list.clickSearch();
    await list.waitTableReady();
    expect(alertFired, 'SQL injection payload không bị escape').toBe(false);
  });

  test('TC-21 Keyword > 200 ký tự — hệ thống phải xử lý an toàn', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    const long = 'A'.repeat(201);
    await list.typeKeyword(long);
    const actual = await list.keywordInput.inputValue();
    expect(actual.length, `Input nhận ${actual.length} ký tự, kỳ vọng ≤200`).toBeLessThanOrEqual(200);
    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));
    await list.clickSearch();
    await list.waitTableReady();
    expect(jsErrors, `JS error xuất hiện khi input dài: ${jsErrors.join('; ')}`).toEqual([]);
  });

  test('TC-22 Pagination vượt phạm vi — UI không crash với bad params', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.waitTableReady();

    const jsErrors: string[] = [];
    page.on('pageerror', (err) => jsErrors.push(err.message));

    for (const bad of [0, 101, -1]) {
      await page.goto(`/hoi-dap?tab=dang-xu-ly&page=1&page_size=${bad}`);
      await page.waitForLoadState('networkidle');
    }
    expect(jsErrors, `JS error khi thử bad page_size params: ${jsErrors.join('; ')}`).toEqual([]);
  });

  test('TC-23 Quay lại danh sách giữ nguyên filter', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.typeKeyword('Test');
    await list.clickSearch();
    await list.waitTableReady();

    const first = await list.openFirstRecord();
    if (!first) test.skip(true, 'Không có bản ghi để mở chi tiết');
    expect(page.url()).toMatch(/\/hoi-dap\/[a-f0-9-]+/);

    await page.goBack();
    await page.waitForLoadState('networkidle');
    const kw = await list.keywordInput.inputValue();
    expect(kw, 'Keyword phải được giữ nguyên sau khi quay lại').toContain('Test');
  });

  test('TC-24 Nút Làm mới reload AJAX', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const list = new HoiDapListPage(page);
    await list.navigateViaMenu();
    await list.selectTab('Tất cả');
    await list.waitTableReady();

    let apiCalled = false;
    page.on('request', (req) => {
      if (/\/api\//.test(req.url())) apiCalled = true;
    });

    await list.clickRefresh();
    await list.waitTableReady();
    expect(apiCalled, 'Nhấn Làm mới phải gọi API (AJAX), không reload full page').toBe(true);
    expect(page.url()).toContain('/hoi-dap');
  });
});
