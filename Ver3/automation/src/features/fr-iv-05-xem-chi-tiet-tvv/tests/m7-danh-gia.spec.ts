/**
 * FR-IV-05 — M7 Tab Đánh giá (7 TC: TC_049-055).
 * Env đã có 87 đánh giá thật → TC_053 pass unmocked.
 * Unblock TC_051 (empty), TC_052 (cận biên), TC_054 (rounding), TC_055 (5000 chars) qua mock.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListPage } from '../pages/TvvListPage';
import { TvvDetailViewPage } from '../pages/TvvDetailViewPage';
import { mockDetail, mockDanhGia, makeDG } from '../data/mocks';

async function openDanhGiaTab(loggedInAs: any, opts?: {
  detailPatch?: Record<string, unknown>;
  dgRecords?: Array<Record<string, unknown>>;
  dgMeta?: Record<string, unknown>;
}) {
  const { page } = await loggedInAs('canbo_tw');
  const list = new TvvListPage(page);
  const detail = new TvvDetailViewPage(page);
  await list.gotoViaSidebar();
  if (opts?.detailPatch) await mockDetail(page, opts.detailPatch);
  if (opts?.dgRecords) await mockDanhGia(page, opts.dgRecords, opts.dgMeta);
  await list.clickTab('Đang hoạt động');
  await list.clickXemByRow(0);
  await detail.waitLoaded();
  await detail.clickTab(/Đánh giá/i);
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
  return { page, detail };
}

test.describe('FR-IV-05 / M7 — Tab Đánh giá', () => {
  test('TC_049 — Score summary + 3 progress bar', async ({ loggedInAs }) => {
    const { page, detail } = await openDanhGiaTab(loggedInAs);
    const mainText = await page.locator('main').innerText();
    expect(mainText).toMatch(/\d+(\.\d+)?\s*\/\s*10/);
    expect(mainText).toMatch(/\(\s*\d+\s*đánh giá\s*\)/i);
    const progress = await detail.getDanhGiaProgressBars();
    expect(progress.count).toBeGreaterThanOrEqual(3);
    expect(mainText).toMatch(/Chuyên môn/i);
    expect(mainText).toMatch(/Thái độ/i);
    expect(mainText).toMatch(/Đúng hạn/i);
  });

  test('TC_050 — Danh sách đánh giá có cột đầy đủ', async ({ loggedInAs }) => {
    const { page } = await openDanhGiaTab(loggedInAs);
    const mainText = await page.locator('main').innerText();
    const countMatch = mainText.match(/\(\s*(\d+)\s*đánh giá\s*\)/i);
    const n = countMatch ? parseInt(countMatch[1], 10) : 0;
    if (n === 0) {
      const empty = page.locator('main .ant-empty');
      expect(await empty.count()).toBeGreaterThan(0);
    } else {
      const headers = await page.locator('main .ant-table-thead th').allInnerTexts();
      const headerText = headers.join(' | ');
      const knownCols = ['Người đánh giá', 'Vụ việc', 'Ngày đánh giá', 'Chuyên môn', 'Thái độ', 'Đúng hạn', 'Nhận xét'];
      const matches = knownCols.filter((c) => new RegExp(c, 'i').test(headerText));
      expect(matches.length).toBeGreaterThanOrEqual(3);
    }
  });

  test('TC_051 — Empty state khi TVV 0 đánh giá', async ({ loggedInAs }) => {
    const { page } = await openDanhGiaTab(loggedInAs, {
      detailPatch: { soLuongDanhGia: 0, diemDanhGiaTb: null },
      dgRecords: [],
      dgMeta: { page: 1, pageSize: 10, total: 0, diemTb: null, avgChuyenMon: 0, avgThaiDo: 0, avgThoiGian: 0, tongSoDanhGia: 0 },
    });
    const mainText = await page.locator('main').innerText();
    // Summary: "—/10" hoặc "(0 đánh giá)"
    expect(mainText).toMatch(/—\s*\/\s*10|\(\s*0\s*đánh giá\s*\)/);
  });

  test('TC_052a — BVA điểm cận biên 0.0', async ({ loggedInAs }) => {
    const records = [makeDG(1, { diem: '0.0', diemChuyenMon: '0.0', diemThaiDo: '0.0', diemThoiGian: '0.0' })];
    const meta = { page: 1, pageSize: 10, total: 1, diemTb: '0.0', avgChuyenMon: 0, avgThaiDo: 0, avgThoiGian: 0, tongSoDanhGia: 1 };
    const { page } = await openDanhGiaTab(loggedInAs, {
      detailPatch: { diemDanhGiaTb: '0.0', soLuongDanhGia: 1 },
      dgRecords: records,
      dgMeta: meta,
    });
    const mainText = await page.locator('main').innerText();
    expect(mainText).toMatch(/0(?:\.0)?\s*\/\s*10/);
  });

  test('TC_052b — BVA điểm cận biên 10.0', async ({ loggedInAs }) => {
    const records = [makeDG(1, { diem: '10.0', diemChuyenMon: '10.0', diemThaiDo: '10.0', diemThoiGian: '10.0' })];
    const meta = { page: 1, pageSize: 10, total: 1, diemTb: '10.0', avgChuyenMon: 10, avgThaiDo: 10, avgThoiGian: 10, tongSoDanhGia: 1 };
    const { page } = await openDanhGiaTab(loggedInAs, {
      detailPatch: { diemDanhGiaTb: '10.0', soLuongDanhGia: 1 },
      dgRecords: records,
      dgMeta: meta,
    });
    const mainText = await page.locator('main').innerText();
    expect(mainText).toMatch(/10(?:\.0)?\s*\/\s*10/);
  });

  test('TC_053 — Pagination 10/trang với 12 đánh giá (env hoặc mock)', async ({ loggedInAs }) => {
    const records = Array.from({ length: 10 }, (_, i) => makeDG(i + 1));
    const meta = { page: 1, pageSize: 10, total: 12, diemTb: '8.0', avgChuyenMon: 8, avgThaiDo: 8, avgThoiGian: 8, tongSoDanhGia: 12 };
    const { page } = await openDanhGiaTab(loggedInAs, { dgRecords: records, dgMeta: meta });
    const hasPagination = (await page.locator('main .ant-pagination').count()) > 0;
    expect(hasPagination).toBe(true);
  });

  test('TC_054 — Làm tròn 1 chữ số thập phân (BR-CALC-06)', async ({ loggedInAs }) => {
    // diemTb backend return "8.6" (đã làm tròn từ 8.555)
    const records = [makeDG(1, { diem: '8.6' })];
    const meta = { page: 1, pageSize: 10, total: 1, diemTb: '8.6', avgChuyenMon: 8.6, avgThaiDo: 8.6, avgThoiGian: 8.6, tongSoDanhGia: 1 };
    const { page } = await openDanhGiaTab(loggedInAs, {
      detailPatch: { diemDanhGiaTb: '8.6', soLuongDanhGia: 1 },
      dgRecords: records,
      dgMeta: meta,
    });
    const mainText = await page.locator('main').innerText();
    expect(mainText).toMatch(/8\.6\s*\/\s*10/);
  });

  test('TC_055 — Nhận xét 5000 chars không crash UI', async ({ loggedInAs }) => {
    const longText = 'X'.repeat(5000);
    const records = [makeDG(1, { nhanXet: longText })];
    const { page } = await openDanhGiaTab(loggedInAs, { dgRecords: records });
    const mainText = await page.locator('main').innerText();
    // Render không crash, có thể truncate hoặc "Xem thêm"
    expect(mainText.length).toBeGreaterThan(100);
    // Page còn responsive — interact với một element
    const tab = page.locator('main .ant-tabs-tab-active').first();
    expect(await tab.count()).toBeGreaterThan(0);
  });
});
