import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienDanhGiaTab } from '../pages/TuVanVienDanhGiaTab';
import { TvvListForCrossPage } from '../pages/TvvListForCrossPage';
import { uniqText } from '../../../shared/utils/data-generator';
import type { Page } from '@playwright/test';

/**
 * FR-IV-CROSS-01 — Tổng hợp điểm đánh giá TVV (background, trigger bởi FR-IV-09).
 * Module M1 + M3 — Happy path + Sync UI.
 *
 * Env phụ thuộc: 1 TVV "Smoke V2 TVV" (TVV-BKH-0001) trong seed.
 * State cộng dồn: serial mode.
 */

const TVV_MA = 'TVV-BKH-0001';

test.describe.configure({ mode: 'serial' });

async function gotoTvvDetail(page: Page): Promise<void> {
  const list = new TvvListForCrossPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();
  await list.clickRowByMaTvv(TVV_MA);
}

/**
 * Re-enter detail page via list (tránh page.reload() để không bị BUG-CROSS01-02 drop session).
 */
async function refreshDetail(page: Page): Promise<void> {
  const list = new TvvListForCrossPage(page);
  await list.gotoViaSidebar();
  await list.waitLoaded();
  await list.clickRowByMaTvv(TVV_MA);
}

test.describe('FR-IV-CROSS-01 · M1 · Trigger Happy Path', () => {
  test.setTimeout(180_000);

  test('TC-01 · Gửi đánh giá mới → count +1, AVG khớp công thức BR-CALC-06', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();

    const countBefore = await tab.parseCount();
    const scoreBefore = await tab.parseHeaderScore();

    const chuyenMon = 8;
    const thaiDo = 9;
    const dungHan = 7;
    const newTotal = (chuyenMon + thaiDo + dungHan) / 3;

    await tab.submitOneRating(chuyenMon, thaiDo, dungHan, uniqText('TC_01_dgdau'));
    await page.waitForTimeout(1500);
    await refreshDetail(page);
    await tab.openTab();

    const countAfter = await tab.parseCount();
    expect(countAfter, 'Count đánh giá phải +1 sau khi Gửi thành công').toBe(countBefore + 1);

    const scoreAfter = await tab.parseHeaderScore();
    expect(scoreAfter, 'Header score phải đọc được').not.toBeNull();

    const expected =
      countBefore === 0 || scoreBefore === null
        ? newTotal
        : (scoreBefore * countBefore + newTotal) / (countBefore + 1);
    expect(scoreAfter!, `diem_danh_gia_tb mới phải ≈ ${expected.toFixed(2)}`).toBeCloseTo(expected, 0);

    expect(await tab.getRowCount()).toBeGreaterThan(0);
  });

  test('TC-02 · Đánh giá lượt kế tiếp → AVG = AVG(existing + new total)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();

    const countBefore = await tab.parseCount();
    const scoreBefore = await tab.parseHeaderScore();
    expect(countBefore, 'Cần ≥1 đánh giá seed hoặc từ TC-01').toBeGreaterThan(0);
    expect(scoreBefore).not.toBeNull();

    const newTotal = 6.0;
    const expectedAvg = (scoreBefore! * countBefore + newTotal) / (countBefore + 1);

    await tab.submitOneRating(6, 6, 6, uniqText('TC_02_lanKeTiep'));
    await page.waitForTimeout(1500);
    await refreshDetail(page);
    await tab.openTab();

    const countAfter = await tab.parseCount();
    expect(countAfter).toBe(countBefore + 1);

    const scoreAfter = await tab.parseHeaderScore();
    expect(scoreAfter).not.toBeNull();
    expect(scoreAfter!, `Expected ≈ ${expectedAvg.toFixed(2)}, got ${scoreAfter}`).toBeCloseTo(expectedAvg, 0);
  });

  test('TC-04 · Điểm tổng auto-calc hiển thị trên dialog trước Gửi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();
    await tab.openForm();

    await tab.setScores(9, 6, 3);
    const total = await tab.getAutoTotal();
    expect(total, 'Điểm tổng tự tính phải đọc được').not.toBeNull();
    expect(total!).toBeCloseTo((9 + 6 + 3) / 3, 1);

    await tab.cancelForm();
  });

  test('TC-06 · Sync update — reload sau Gửi, header đã mới', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();

    const beforeCount = await tab.parseCount();
    const beforeScore = await tab.parseHeaderScore();

    const startTime = Date.now();
    await tab.submitOneRating(10, 10, 10, uniqText('TC_06_sync'));
    await page.waitForTimeout(1500);
    await refreshDetail(page);
    await tab.openTab();
    const elapsed = Date.now() - startTime;

    expect(elapsed, 'Flow Gửi + reload dưới 60s').toBeLessThan(60_000);

    const afterCount = await tab.parseCount();
    const afterScore = await tab.parseHeaderScore();
    expect(afterCount).toBe(beforeCount + 1);
    expect(afterScore).not.toBeNull();
    if (beforeScore !== null) {
      const expected = (beforeScore * beforeCount + 10) / (beforeCount + 1);
      expect(afterScore!, `Expected ≈ ${expected.toFixed(2)}, got ${afterScore}`).toBeCloseTo(expected, 0);
    }
  });

  test('TC-37 · Đánh giá không gắn vụ việc (vu_viec_id=NULL) vẫn trigger', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();
    const countBefore = await tab.parseCount();
    const scoreBefore = await tab.parseHeaderScore();

    await tab.submitOneRating(8, 8, 8, uniqText('TC_37_novv'));
    await page.waitForTimeout(1500);
    await refreshDetail(page);
    await tab.openTab();

    const countAfter = await tab.parseCount();
    const scoreAfter = await tab.parseHeaderScore();
    expect(countAfter).toBe(countBefore + 1);
    expect(scoreAfter).not.toBeNull();
    if (scoreBefore !== null) {
      const expected = (scoreBefore * countBefore + 8) / (countBefore + 1);
      expect(scoreAfter!, `Expected ≈ ${expected.toFixed(2)}, got ${scoreAfter}`).toBeCloseTo(expected, 0);
    }
  });
});

test.describe('FR-IV-CROSS-01 · M3 · Sync UI đến SCR-IV-01', () => {
  test.setTimeout(180_000);

  test('TC-11 · Cột "Điểm ĐG" trong danh sách khớp diem_danh_gia_tb', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();
    const detailScore = await tab.parseHeaderScore();
    const detailCount = await tab.parseCount();

    const list = new TvvListForCrossPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();

    const listScore = await list.parseDiemDG(TVV_MA);

    if (detailCount === 0) {
      expect(listScore, 'N=0 → danh sách phải "—"').toBeNull();
    } else {
      expect(detailScore).not.toBeNull();
      expect(listScore).not.toBeNull();
      expect(listScore!, `list=${listScore} vs detail=${detailScore}`).toBeCloseTo(detailScore!, 0);
    }
  });

  test('TC-13 · "(N đánh giá)" = tổng pagination (hoặc rowCount nếu không phân trang)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();
    const headerCount = await tab.parseCount();
    const total = await tab.getPaginationTotal();
    const rowCount = await tab.getRowCount();
    const tableTotal = total !== null ? total : rowCount;
    expect(
      tableTotal,
      `Header "${headerCount}" vs tổng bảng ${tableTotal} (pagination=${total}, rowCount=${rowCount})`,
    ).toBe(headerCount);
  });

  test('TC-12 · 3 progress bar hiển thị giá trị trong [0, 10]', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tw');
    await gotoTvvDetail(page);

    const tab = new TuVanVienDanhGiaTab(page);
    await tab.openTab();

    const vals = [
      await tab.getProgressValue(tab.progressChuyenMon),
      await tab.getProgressValue(tab.progressThaiDo),
      await tab.getProgressValue(tab.progressDungHan),
    ];

    for (const v of vals) {
      expect(v, '3 progress bar phải đọc được').not.toBeNull();
      expect(v!).toBeGreaterThanOrEqual(0);
      expect(v!).toBeLessThanOrEqual(10);
    }
  });
});
