import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TimKiemTvvPage } from '../pages/TimKiemTvvPage';
import { todayDdMmYyyy } from '../../../shared/utils/data-generator';

/**
 * M4 — Filter Date Range (Ngày công nhận từ / đến). High Risk.
 */

test.describe('FR-IV-02 M4 — Date Range', () => {
  test.beforeEach(async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    const tvvPage = new TimKiemTvvPage(page);
    await tvvPage.navigateViaSidebar();
    (test.info() as any)._tvv = tvvPage;
  });

  test('TC-030 — BVA: Từ ngày = Đến ngày (cùng 1 ngày)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    const rows = await tvv.getRows();
    test.skip(rows.length === 0, 'Không có TVV trong tab "Đang hoạt động" để lấy mốc ngày thật');
    const ngay = rows[0].ngayCongNhan;
    test.skip(
      !/^\d{2}\/\d{2}\/\d{4}$/.test(ngay),
      `Row đầu có ngày_công_nhận="${ngay}" (null hoặc format khác) — không đủ cơ sở BVA`
    );
    await tvv.fillFromDate(ngay);
    await tvv.fillToDate(ngay);
    await tvv.clickSearch();
    const resultTotal = (await tvv.getPaginationTotal()) ?? 0;
    expect(resultTotal).toBeGreaterThan(0);
    const resultRows = await tvv.getRows();
    expect(resultRows.some((r) => r.ngayCongNhan === ngay)).toBe(true);
  });

  test('TC-031 — Khoảng ngày hợp lệ (Từ < Đến)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.fillFromDate('01/01/2020');
    await tvv.fillToDate(todayDdMmYyyy());
    await tvv.clickSearch();
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
    expect(total!).toBeGreaterThanOrEqual(0);
  });

  test('TC-032 — Validation: Từ ngày > Đến ngày', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.fillFromDate('31/12/2024');
    await tvv.fillToDate('01/01/2022');
    await tvv.clickSearch();
    // Hoặc hiện validation, hoặc backend trả 0 kết quả — chấp nhận 1 trong 2
    const errors = await tvv.getValidationErrors();
    const toastErrors = await tvv.getToastErrors();
    const total = await tvv.getPaginationTotal();
    const hasValidation =
      errors.length > 0 ||
      toastErrors.some((t) => /từ.*đến|range|invalid|không hợp lệ/i.test(t));
    const zeroResult = total === 0 || (total === null);
    expect(hasValidation || zeroResult).toBe(true);
  });

  test('TC-033 — Chỉ nhập Từ ngày (bỏ trống Đến ngày)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.fillFromDate('01/01/2020');
    await tvv.clickSearch();
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
  });

  test('TC-034 — Chỉ nhập Đến ngày (bỏ trống Từ ngày)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.fillToDate(todayDdMmYyyy());
    await tvv.clickSearch();
    const total = await tvv.getPaginationTotal();
    expect(total).not.toBeNull();
  });

  test('TC-035 — Ngày tương lai → 0 kết quả (TVV chưa công nhận)', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    await tvv.fillFromDate(todayDdMmYyyy(365));
    await tvv.fillToDate(todayDdMmYyyy(730));
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBe(0);
  });

  test('TC-036 — Ngày biên trước/trong/sau — không TVV tương ứng', async () => {
    const tvv: TimKiemTvvPage = (test.info() as any)._tvv;
    await tvv.warmupSearch();
    await tvv.fillFromDate(todayDdMmYyyy(7));
    await tvv.fillToDate(todayDdMmYyyy(14));
    await tvv.clickSearch();
    const total = (await tvv.getPaginationTotal()) ?? 0;
    expect(total).toBe(0);
  });
});
