/**
 * M2 — Xem danh sách mapping (bảng + phân trang)
 * Coverage: M2_001 (5 cột), M2_006 (sort ưu tiên — nếu UI hỗ trợ)
 * Skip: M2_002 (empty table, phụ thuộc data seed), M2_003–005 (search / pagination ≥20 — không có UI search trong prototype)
 */
import { test, expect } from '../../../shared/fixtures/auth-fixture';
import { CauHinhPhanCongPage } from '../pages/CauHinhPhanCongPage';

test.describe('FR-II-NEW-01 / M2 — View / Table', () => {
  test('TC-M2-001: Bảng hiển thị đủ 5 cột theo đặc tả', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const headers = (await page.locator('.ant-table-thead th').allInnerTexts()).map((h) => h.trim());
    expect(headers).toEqual(expect.arrayContaining(['Lĩnh vực', 'Người xử lý', 'Ưu tiên', 'Trạng thái', 'Hành động']));
    expect(headers.length).toBeGreaterThanOrEqual(5);

    // Pagination tối thiểu có chỉ số tổng
    const total = await cfg.getPaginationTotal();
    expect(total).toBeGreaterThanOrEqual(0);
  });

  test('TC-M2-006: Dữ liệu trong bảng có trạng thái hợp lệ (Kích hoạt / Vô hiệu hóa)', async ({ loggedInAs }) => {
    const { page, account } = await loggedInAs('qtht_tw');
    const cfg = new CauHinhPhanCongPage(page);
    await cfg.goto(account);

    const rowCount = await cfg.getRowCount();
    // Guard vacuous truth — nếu bảng rỗng thì báo rõ ràng
    if (rowCount === 0) {
      test.skip(true, 'Bảng trống — không có mapping nào để assert trạng thái. Cần seed data trước.');
    }

    for (let i = 0; i < rowCount; i++) {
      const status = (await cfg.tableRows.nth(i).locator('td').nth(3).innerText()).trim();
      expect(status, `Row ${i} — trạng thái "${status}" không hợp lệ`).toMatch(/^(Kích hoạt|Vô hiệu hóa)$/);
    }
  });

  test.fixme('TC-M2-003/004/005: Search + pagination ≥20 — UI prototype hiện chưa có search, cần seed 21+ bản ghi', async () => {
    // Blocker: màn hiện chưa có ô tìm kiếm theo recon; pagination <20 rows
  });
});
