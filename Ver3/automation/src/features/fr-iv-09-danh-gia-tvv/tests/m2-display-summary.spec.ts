/**
 * FR-IV-09 · M2 Display Summary (TC03–TC07) — hiển thị điểm tổng hợp + 3 progress bar.
 *
 * Note: Env chỉ có 1 TVV `DANG_HOAT_DONG` với 0 đánh giá → test empty state path.
 * TC cho TVV có đánh giá sẽ được test sau khi submit (M5 TC21 chain).
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNavPage } from '../pages/TvvListNavPage';
import { DanhGiaTabPage } from '../pages/DanhGiaTabPage';

test.describe('FR-IV-09 M2 — Display summary', () => {
  test('LDN_FR-IV-09_TC_03 — Hiển thị score header (— khi chưa có đánh giá, X.X/10 khi có)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();

    const score = await dg.getHeaderScoreText();
    // Spec: "—/10" khi 0 đánh giá, "X.X/10" khi có. Regex cover cả 2
    expect(score).toMatch(/^(—|\d+(\.\d+)?)\s*\/\s*10$/);

    const count = await dg.getReviewCount();
    expect(count === null || (count >= 0 && count <= 10000)).toBe(true);
  });

  test('LDN_FR-IV-09_TC_04 — TVV chưa có đánh giá hiển thị empty state', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();

    const count = await dg.getReviewCount();
    if (count === 0) {
      const header = await dg.getHeaderScoreText();
      expect(header).toMatch(/^—\s*\/\s*10$/);
      // Empty hint visible on table
      await expect(dg.emptyHint).toBeVisible();
    } else {
      test.info().annotations.push({ type: 'note', description: `TVV đã có ${count} đánh giá — skip empty-state assertion` });
    }
  });

  test.fixme('LDN_FR-IV-09_TC_05 — Map số sao theo điểm (BVA) — cần 5 TVV điểm khác nhau (data gap)', () => {
    // Env hiện chỉ có 1 TVV. Cần seed TVV với diem_danh_gia_tb in {0, 2.0, 5.5, 8.0, 10} để verify star mapping.
  });

  test('LDN_FR-IV-09_TC_06 — 3 progress bar labels + format X.X/10', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();

    await expect(dg.progressBars).toHaveCount(3);
    const titles = await dg.getProgressBarTitles();
    expect(titles.length).toBe(3);
    for (const t of titles) {
      expect(t).toMatch(/\d+(\.\d+)?\s*\/\s*10/);
    }

    // Label Chuyên môn / Thái độ / Đúng hạn xuất hiện trong panel
    const panelText = await dg.activePanel.innerText();
    expect(panelText).toContain('Chuyên môn');
    expect(panelText).toContain('Thái độ');
    expect(panelText).toContain('Đúng hạn');
  });

  test.fixme('LDN_FR-IV-09_TC_07 — Progress bar update sau submit (cover ở M5 TC21)', () => {
    // Duplicate với TC21 — cross-check sau khi submit.
  });
});
