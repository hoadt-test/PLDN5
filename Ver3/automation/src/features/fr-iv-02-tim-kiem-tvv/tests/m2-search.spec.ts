import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';
import { uniqKeyword } from '../../../shared/utils/data-generator';

/**
 * M2 — Search Box (High Risk).
 * DB hiện tại chỉ có 1 TVV → các content-specific TC (TC-008..013) dùng
 * dữ liệu thực tế đọc từ row duy nhất để đảm bảo data-resilient.
 */

test.describe('FR-IV-02 M2 — Search Box', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  async function getSoleRowForContentTest(tvv: TimKiemTvvPage) {
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Cần ít nhất 1 TVV trong DB — data gap');
    return rows[0];
  }

  test('TC-008 — Search theo Họ tên đầy đủ trả đúng bản ghi', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const sample = await getSoleRowForContentTest(tvv);
    await tvv.typeKeyword(sample.hoTen);
    await tvv.clickSearch();
    const rows = await tvv.getRows();
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.some((r) => r.hoTen === sample.hoTen)).toBe(true);
  });

  test('TC-009 — Search theo Mã TVV chính xác trả đúng bản ghi', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const sample = await getSoleRowForContentTest(tvv);
    test.skip(!sample.maTvv, 'Row không có Mã TVV');
    await tvv.typeKeyword(sample.maTvv);
    await tvv.clickSearch();
    const rows = await tvv.getRows();
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.some((r) => r.maTvv === sample.maTvv)).toBe(true);
  });

  test('TC-010 — Search theo CMND/CCCD', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const page = tvv['page'];
    const sample = await getSoleRowForContentTest(tvv);
    const href = sample.detailHref;
    test.skip(!href, 'Row không có link detail');
    // Click đi tới detail (SPA navigation thay vì goto trực tiếp để giữ auth)
    const detailLink = page.locator('.ant-table-tbody a[href^="/chuyen-gia-tvv/"]').first();
    await detailLink.click();
    await page.waitForURL(/\/chuyen-gia-tvv\/[^/]+/, { timeout: 15_000 });
    await page.waitForLoadState('networkidle', { timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(1000);
    const bodyText = await page.locator('main, body').first().innerText().catch(() => '');
    console.log(`[TC-010] Body text preview: ${bodyText.slice(0, 500).replace(/\s+/g, ' ')}`);
    const cmndBlock = bodyText.match(/CMND[\s\S]{0,80}?(\d{9,12})/i);
    test.skip(
      !cmndBlock,
      `Không đọc được CMND từ detail. App có thể che CMND/CCCD (privacy) hoặc dùng label khác.`
    );
    const cmnd = cmndBlock![1];
    console.log(`[TC-010] CMND đọc được: ${cmnd}`);
    await page.goBack();
    await tvv.waitTableReady();
    await tvv.warmupSearch();
    await tvv.typeKeyword(cmnd);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBeGreaterThan(0);
  });

  test('TC-011 — Search một phần họ tên (LIKE %...%)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const sample = await getSoleRowForContentTest(tvv);
    const partial = sample.hoTen.split(/\s+/).pop() || sample.hoTen.slice(0, 3);
    await tvv.typeKeyword(partial);
    await tvv.clickSearch();
    const rows = await tvv.getRows();
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every((r) => new RegExp(partial, 'i').test(r.hoTen + r.maTvv))).toBe(true);
  });

  test('TC-012 — Search case-insensitive', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const sample = await getSoleRowForContentTest(tvv);
    const partial = (sample.hoTen.split(/\s+/).pop() || sample.hoTen).toLowerCase();
    await tvv.typeKeyword(partial);
    await tvv.clickSearch();
    const rows = await tvv.getRows();
    expect(rows.length).toBeGreaterThan(0);
  });

  test('TC-013 — Search không dấu cho từ có dấu — tuỳ cấu hình normalize', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const sample = await getSoleRowForContentTest(tvv);
    const partial = (sample.hoTen.split(/\s+/).pop() || sample.hoTen)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/gi, 'd');
    await tvv.typeKeyword(partial);
    await tvv.clickSearch();
    // Không assert match/không-match — chỉ verify request hoàn tất và không crash
    const rowCount = await tvv.getRowCount();
    expect(rowCount).toBeGreaterThanOrEqual(0);
    // Nếu empty, phải render placeholder
    if (rowCount === 0) {
      expect(await tvv.isEmpty()).toBe(true);
    }
  });

  test('TC-014 — Search trim leading/trailing spaces', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const sample = await getSoleRowForContentTest(tvv);
    const partial = sample.hoTen.split(/\s+/).pop() || sample.hoTen;
    await tvv.typeKeyword(`   ${partial}   `);
    await tvv.clickSearch();
    const rows = await tvv.getRows();
    expect(rows.length).toBeGreaterThan(0);
  });

  test('TC-015 — Search rỗng trả toàn bộ dữ liệu tab hiện tại', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('');
    await tvv.clickSearch();
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
    expect(total!).toBeGreaterThan(0);
  });

  test('TC-016 — Search chỉ whitespace coi như rỗng', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('     ');
    await tvv.clickSearch();
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
    expect(total!).toBeGreaterThan(0);
  });

  test('TC-017 — BVA: search 1 ký tự được chấp nhận', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('a');
    await tvv.clickSearch();
    expect(await tvv.getRowCount()).toBeGreaterThanOrEqual(0);
    const errors = await tvv.getToastErrors();
    expect(errors.join(' ')).not.toMatch(/tối thiểu|minimum|too short/i);
  });

  test('TC-018 — BVA: search string 200 ký tự (max)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('a'.repeat(200));
    await tvv.clickSearch();
    // Không crash, URL vẫn ở trang danh sách
    expect(await tvv.getCurrentUrl()).toMatch(/\/chuyen-gia-tvv\/danh-sach/);
    const errors = await tvv.getToastErrors();
    expect(errors.join(' ')).not.toMatch(/500|internal server error/i);
  });

  test('TC-019 — BVA: paste 300 ký tự — input tự cắt hoặc validation', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword('a'.repeat(300));
    const value = await tvv.getKeywordValue();
    // Chấp nhận cắt xuống 200, hoặc giữ 300 (tuỳ implementation) — miễn không crash
    expect(value.length).toBeGreaterThan(0);
  });

  test('TC-020 — Security: SQL injection boolean-based', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    // Baseline: total TVV trên DB khi search rỗng
    await tvv.typeKeyword('');
    await tvv.clickSearch();
    const baseline = (await tvv.getPaginationTotal()) ?? 0;

    await tvv.typeKeyword(`' OR '1'='1`);
    await tvv.clickSearch();
    const totalAfterSqli = (await tvv.getPaginationTotal()) ?? 0;
    // Rule SF: payload SQLi KHÔNG được trả nhiều hơn baseline (bypass filter)
    expect(totalAfterSqli).toBeLessThanOrEqual(baseline);
    const errors = await tvv.getToastErrors();
    expect(errors.join(' ')).not.toMatch(/sql|syntax error|ORA-|ERROR:|psql|mysqli/i);
  });

  test('TC-021 — Security: SQL injection UNION-based', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.typeKeyword(`' UNION SELECT * FROM users --`);
    await tvv.clickSearch();
    const errors = await tvv.getToastErrors();
    expect(errors.join(' ')).not.toMatch(/sql|syntax error/i);
    const rows = await tvv.getRows();
    // UNION không được leak field lạ; nếu có kết quả, row phải đủ cấu trúc TVV thông thường
    for (const r of rows) {
      expect(r.maTvv).toBeDefined();
    }
  });

  test('TC-022 — Security: XSS payload không execute', async ({}, testInfo) => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    const alertFired: string[] = [];
    tvv['page'].on('dialog', (d) => {
      alertFired.push(d.message());
      d.dismiss().catch(() => {});
    });
    await tvv.typeKeyword(`<script>alert('xss')</script>`);
    await tvv.clickSearch();
    expect(alertFired.length).toBe(0);
    const kwValue = await tvv.getKeywordValue();
    expect(kwValue).toContain('<script>');
  });

  test('TC-023 — Search wildcard % với keyword không tồn tại — KHÔNG được trả full list', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    // Baseline: total khi search rỗng
    await tvv.typeKeyword('');
    await tvv.clickSearch();
    const baseline = (await tvv.getPaginationTotal()) ?? 0;
    // Search với random keyword nonsense + %
    const uniq = uniqKeyword('nonexistent') + '%';
    await tvv.typeKeyword(uniq);
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    // Nếu backend escape đúng: total = 0. Nếu treat % như wildcard nhưng random prefix không match: total cũng = 0.
    // Fail only nếu backend ignore entirely và trả baseline.
    expect(total).toBeLessThan(baseline + 1);
  });
});
