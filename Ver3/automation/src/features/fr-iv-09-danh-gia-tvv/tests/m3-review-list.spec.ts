/**
 * FR-IV-09 · M3 Review List (TC08–TC11) — danh sách đánh giá + pagination.
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TvvListNavPage } from '../pages/TvvListNavPage';
import { DanhGiaTabPage } from '../pages/DanhGiaTabPage';

test.describe('FR-IV-09 M3 — Review list', () => {
  test('LDN_FR-IV-09_TC_08 — Bảng review cột chuẩn + hiển thị đúng row khi có data', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TvvListNavPage(page);
    await list.gotoViaSidebar();
    await list.openFirstTvvDetail();
    const dg = new DanhGiaTabPage(page);
    await dg.clickTab();

    // Kiểm tra header cột trong table
    const headers = (await dg.activePanel.locator('.ant-table-thead th').allInnerTexts()).map((h) => h.trim());
    const expected = ['Người đánh giá', 'Vụ việc', 'Ngày đánh giá', 'Chuyên môn', 'Thái độ', 'Đúng hạn', 'Nhận xét'];
    for (const col of expected) {
      expect(headers.join(' | ')).toContain(col);
    }

    const rows = await dg.reviewRows.count();
    if (rows === 0) {
      await expect(dg.emptyHint).toBeVisible();
    } else {
      // Row đầu tiên có đủ cell non-empty
      const firstRow = dg.reviewRows.first();
      const cells = await firstRow.locator('td').allInnerTexts();
      expect(cells.length).toBeGreaterThanOrEqual(6);
    }
  });

  test.fixme('LDN_FR-IV-09_TC_09 — Click link vụ việc trong review → điều hướng /vu-viec/... (cần review có vu_viec_id)', () => {
    // Data gap: 0 reviews hiện tại.
  });

  test.fixme('LDN_FR-IV-09_TC_10 — Review không có VV liên kết hiển thị "—" (cần review với vu_viec_id=NULL)', () => {
    // Data gap.
  });

  test.fixme('LDN_FR-IV-09_TC_11 — Pagination 10/trang (cần ≥11 reviews)', () => {
    // Data gap: TVV hiện có 0 đánh giá. Cần seed >= 11 records DANH_GIA_TU_VAN_VIEN.
  });
});
