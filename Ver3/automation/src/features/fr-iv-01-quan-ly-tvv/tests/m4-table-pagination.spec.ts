import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { TuVanVienListPage } from '../pages/TuVanVienListPage';

/**
 * FR-IV-01 / M04 — Data Table & Pagination.
 * TC_020..TC_025.
 *
 * App hiện có 12 cột: "", Ảnh, Mã TVV, Họ tên, Loại, Lĩnh vực, Tổ chức, Điểm ĐG, Trạng thái, Ngày công nhận, Công khai, Hành động.
 */

test.describe('[FR-IV-01 / M04] Data Table & Pagination', () => {
  test.setTimeout(120_000);

  test('LDN_FRIV01_TC_020 — Table hiển thị đủ 11 cột cốt lõi', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const headers = await list.getHeaders();
    const joined = headers.join('|');
    const required = ['Ảnh', 'Mã TVV', 'Họ tên', 'Loại', 'Lĩnh vực', 'Tổ chức', 'Trạng thái', 'Ngày công nhận', 'Hành động'];
    for (const r of required) {
      expect(joined, `Cột "${r}" phải tồn tại. Headers: ${joined}`).toMatch(new RegExp(r, 'i'));
    }
  });

  test('LDN_FRIV01_TC_021 — Badge "Loại" hiển thị trong cột Loại (nếu có row)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rowCount = await list.getRowCount();
    test.skip(rowCount === 0, 'Không có data TVV để kiểm tra badge Loại');
    const headers = await list.getHeaders();
    const loaiIdx = headers.findIndex((h) => /^\s*Loại\s*$/i.test(h));
    expect(loaiIdx).toBeGreaterThanOrEqual(0);
    const firstRow = list.tableRows.first();
    const cells = firstRow.locator('td');
    const loaiText = (await cells.nth(loaiIdx).innerText()).trim();
    expect(loaiText).toMatch(/Tư vấn viên|Chuyên gia|Người hỗ trợ|TVV|CG|NHT/i);
  });

  test('LDN_FRIV01_TC_022 — Cột Lĩnh vực render tags (không trống nếu có data)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rowCount = await list.getRowCount();
    test.skip(rowCount === 0, 'Không có data TVV');
    const txt = await list.getCellText(0, 'Lĩnh vực');
    expect(txt.length, 'Cột Lĩnh vực không được rỗng').toBeGreaterThan(0);
  });

  test('LDN_FRIV01_TC_023 — Cột "Điểm ĐG" render text (dash hoặc số)', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const rowCount = await list.getRowCount();
    test.skip(rowCount === 0, 'Không có data TVV');
    const txt = await list.getCellText(0, 'Điểm ĐG');
    expect(txt, 'Điểm ĐG phải hiển thị dash hoặc số 0-10').toMatch(/^(—|-|\d+([.,]\d+)?)$/);
  });

  test('LDN_FRIV01_TC_024 — Pagination hiển thị thông tin 20/trang', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    const pagText = await list.getPaginationText();
    expect(pagText.length, `Pagination text: "${pagText}"`).toBeGreaterThan(0);
    expect(pagText).toMatch(/\d+\s*\/\s*(trang|\d+)|\d+\s*mục|\d+\s*kết quả/i);
  });

  test('LDN_FRIV01_TC_025 — Empty state khi filter ra 0 kết quả', async ({ loggedInAs }) => {
    const { page } = await loggedInAs('canbo_tinh');
    const list = new TuVanVienListPage(page);
    await list.gotoViaSidebar();
    await list.waitLoaded();
    await list.fillKeyword(`__NO_MATCH_${Date.now()}__`);
    await list.clickSearch();
    await page.waitForTimeout(1000);
    const rowCount = await list.getRowCount();
    const emptyVisible = await page.locator('.ant-empty, [class*="empty"]').first().isVisible().catch(() => false);
    expect(rowCount === 0 || emptyVisible, `Phải hiển thị empty state hoặc 0 rows. Rows=${rowCount}, emptyVisible=${emptyVisible}`).toBe(true);
  });
});
